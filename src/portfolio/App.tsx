import { useCallback, useEffect, useRef, useState } from 'react';
import seed from './shared/content.json';
import type { Content } from './types';
import Header from './components/Header';
import { applyLanguage, effectiveLanguage } from './lib/i18n';
import { PageLoader, reducedMotion } from './components/Motion';
import Portfolio from './pages/Portfolio';

const content = seed as Content;

// Single-page static portfolio: every "navigation" just scrolls within the page.
export default function App() {
  const [loading, setLoading] = useState(true);
  const entranceDelay = useRef(0.82);
  const [visitorLang, setVisitorLang] = useState('');
  const language = effectiveLanguage(content.settings);
  useEffect(() => {
    applyLanguage(language);
  }, [language, visitorLang]);
  const navigate = useCallback((to: string) => {
    const hash = new URL(to, window.location.origin).hash;
    const behavior = reducedMotion() ? 'instant' : 'smooth';
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Lewati ke konten
      </a>
      <Header
        profile={content.profile}
        copy={content.copy}
        isHome
        navigate={navigate}
        {...(content.settings?.languageMode ? { language } : {})}
        onLanguage={setVisitorLang}
      />
      <div id="main-content" tabIndex={-1}>
        <Portfolio content={content} navigate={navigate} entranceDelay={entranceDelay.current} />
      </div>
      {loading && (
        <PageLoader
          brand={content.profile.brand}
          caption={content.copy.loadingCaption ?? ''}
          onComplete={() => setLoading(false)}
        />
      )}
    </>
  );
}
