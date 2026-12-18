import {
  siHtml5,
  siCss,
  siTailwindcss,
  siTypescript,
  siJavascript,
  siVite,
  siReact,
  siSupabase,
  siMysql,
  siNodedotjs,
  siGit,
  siGithub,
  siVercel,
  siNetlify,
  siGooglecolab,
  siFigma,
} from "simple-icons";

const ICONS: Record<string, { path: string; hex: string }> = {
  html5: siHtml5,
  css3: siCss,
  tailwind: siTailwindcss,
  typescript: siTypescript,
  javascript: siJavascript,
  vite: siVite,
  react: siReact,
  supabase: siSupabase,
  mysql: siMysql,
  nodejs: siNodedotjs,
  git: siGit,
  github: siGithub,
  vercel: siVercel,
  netlify: siNetlify,
  colab: siGooglecolab,
  figma: siFigma,
};

export default function TechnologyIcon({
  symbol,
  logo = "",
  name = "",
}: {
  symbol: string;
  logo?: string;
  name?: string;
}) {
  if (logo)
    return (
      <img
        className="technology-icon"
        src={logo}
        alt={`Logo ${name}`}
        width="40"
        height="40"
        loading="lazy"
      />
    );
  const icon = ICONS[symbol];
  if (icon)
    return (
      <svg className="technology-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={icon.path} />
      </svg>
    );
  // Bizagi (BPMN) has no public brand icon: render a clean BPMN flow glyph.
  return (
    <svg
      className="technology-icon"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      aria-hidden="true"
    >
      <circle cx="8" cy="24" r="5" />
      <rect x="17" y="17" width="14" height="14" rx="3" />
      <path d="M40 17L47 24L40 31L33 24Z" />
      <path d="M13 24H17M31 24H33" />
    </svg>
  );
}
