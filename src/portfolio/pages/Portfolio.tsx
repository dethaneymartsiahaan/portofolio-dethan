import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Layers,
  Mail,
  Minus,
  Mouse,
  Plus,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";
import { Github, Instagram, Linkedin } from "../components/BrandIcons";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Magnetic,
  ProjectCursor,
  reducedMotion,
  RevealLines,
  usePortfolioMotion,
} from "../components/Motion";
import Lanyard from "../components/InteractiveLanyard";
import Footer from "../components/Footer";
import MorphPortrait from "../components/MorphPortrait";
import Signature from "../components/Signature";
import { EducationSection, FrameworksSection } from "../components/Journey";
import Modal from "../components/Modal";
import type { Content, Navigate, Project } from "../types";

export function ProjectCard({
  project,
  onOpen,
  index = 0,
}: {
  project: Project;
  onOpen: (project: Project) => void;
  index?: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const tilt = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion() || event.pointerType !== "mouse" || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      rotationY: (event.clientX - box.left - box.width / 2) / 160,
      rotationX: -(event.clientY - box.top - box.height / 2) / 180,
      transformPerspective: 1200,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
    });
  };
  return (
    <a
      ref={ref}
      href={project.url || "#projects"}
      className="project-card"
      data-project-cursor
      onClick={(event) => {
        event.preventDefault();
        onOpen(project);
      }}
      onPointerMove={tilt}
      onPointerLeave={() =>
        gsap.to(ref.current, { rotationX: 0, rotationY: 0, duration: 0.8, ease: "power3.out" })
      }
      style={{ animationDelay: `${index * 65}ms` }}
    >
      <div className="project-image" data-image-reveal>
        <img
          src={project.image}
          alt={`${project.title}, ${project.category} concept`}
          loading="lazy"
          decoding="async"
          width="1100"
          height="760"
        />
        <span className="project-image-arrow">
          <ArrowUpRight size={21} />
        </span>
      </div>
      <div className="project-meta">
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>
      <div className="project-title-row">
        <h3>{project.title}</h3>
        <ArrowUpRight size={24} />
      </div>
      <p>{project.summary}</p>
    </a>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <Modal title={project.title} onClose={onClose} className="project-modal">
      <img
        className="project-modal-image"
        src={project.image}
        alt={`Preview ${project.title}`}
        width="1100"
        height="760"
      />
      <div className="project-modal-body">
        <span className="eyebrow">{project.category}</span>
        <h2 id="modal-title">{project.title}</h2>
        <h3 className="project-modal-label">Overview</h3>
        <p>{project.description}</p>
        <h3 className="project-modal-label">Tech stack</h3>
        <ul className="project-modal-tools">
          {project.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        {project.url && (
          <a
            className="button primary"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </Modal>
  );
}

function Projects({ content }: { content: Content }) {
  const [open, setOpen] = useState<Project | null>(null);
  const filtered = content.projects;
  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => clearTimeout(timer);
  }, [content.projects.length]);
  return (
    <section className="projects-section section" id="projects">
      <div className="container">
        <div className="section-heading centered" data-reveal>
          <span className="eyebrow">
            <span className="section-index">03 /</span> {content.copy.projectsEyebrow}
          </span>
          <h2>
            {content.pages.projectsTitle}
            <sup>({String(content.projects.length).padStart(2, "0")})</sup>
          </h2>
          <p>{content.pages.projectsDescription}</p>
        </div>
        <div className="projects-grid" id="projects-panel">
          {filtered.length ? (
            filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} onOpen={setOpen} />
            ))
          ) : (
            <div className="empty-state">{content.copy.projectEmpty}</div>
          )}
        </div>
        {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
        <p className="projects-footnote" data-reveal>
          {content.copy.projectsFootnote}
          <a href="#contact" className="animated-link">
            {content.copy.projectsConversation} <ArrowUpRight size={14} />
          </a>
        </p>
      </div>
    </section>
  );
}

function Services({ content }: { content: Content }) {
  const [expanded, setExpanded] = useState<string | null>(content.skills[0]?.id || null);
  const icons = [Code2, Layers, Sparkles];
  return (
    <section className="services-section section" id="skills">
      <div className="container services-layout">
        <div className="services-intro">
          <span className="eyebrow" data-reveal>
            <span className="section-index">02 /</span> {content.copy.skillsEyebrow}
          </span>
          <h2>
            <RevealLines text={content.pages.skillsTitle} />
          </h2>
          <p data-reveal>{content.copy.skillsDescription}</p>
          <ArrowDownRight
            className="services-arrow"
            size={48}
            strokeWidth={1}
            aria-hidden="true"
            data-reveal
          />
        </div>
        <div className="services-list">
          {content.skills.map((skill, index) => {
            const Icon = icons[index % icons.length] ?? Code2;
            return (
              <article
                className={`service-row ${expanded === skill.id ? "expanded" : ""}`}
                key={skill.id}
                data-reveal
              >
                <button
                  type="button"
                  className="service-heading"
                  aria-expanded={expanded === skill.id}
                  aria-controls={`skill-${skill.id}`}
                  onClick={() => {
                    setExpanded(expanded === skill.id ? null : skill.id);
                    setTimeout(() => ScrollTrigger.refresh(), 450);
                  }}
                >
                  <span className="service-number">0{index + 1}</span>
                  <Icon className="service-icon" size={22} />
                  <h3>{skill.title}</h3>
                  <span className="service-toggle">
                    {expanded === skill.id ? <Minus size={19} /> : <Plus size={19} />}
                  </span>
                </button>
                <div
                  className="service-body"
                  id={`skill-${skill.id}`}
                  inert={expanded !== skill.id}
                >
                  <div>
                    <p>{skill.description}</p>
                    <div className="service-tools">{skill.tools.join("  /  ")}</div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact({ content }: { content: Content }) {
  return (
    <section className="contact-section section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <span className="eyebrow" data-reveal>
            <span className="section-index">04 /</span> {content.copy.contactEyebrow}
          </span>
          <h2>
            <RevealLines text={content.pages.contactTitle} />
          </h2>
          <p data-reveal>{content.pages.contactDescription}</p>
          <a
            className="contact-email animated-link"
            href={`mailto:${content.profile.email}`}
            data-reveal
          >
            <Mail size={18} />
            {content.profile.email}
            <ArrowUpRight size={17} />
          </a>
          <div className="contact-availability" data-reveal>
            <span className={`status-dot ${content.profile.available ? "" : "unavailable"}`} />
            {content.profile.available ? content.copy.contactAvailable : content.copy.contactBusy}
          </div>
        </div>
        <div className="contact-form-wrap contact-links" data-reveal>
          {[
            {
              label: "Email",
              handle: content.profile.email,
              url: `mailto:${content.profile.email}`,
              icon: Mail,
            },
            {
              label: "GitHub",
              handle: "dethaneymartsiahaan",
              url: content.profile.github,
              icon: Github,
            },
            {
              label: "LinkedIn",
              handle: "dethan-eymart-siahaan",
              url: content.profile.linkedin,
              icon: Linkedin,
            },
            {
              label: "Instagram",
              handle: "@thanshn_",
              url: content.profile.instagram,
              icon: Instagram,
            },
          ].map(({ label, handle, url, icon: Icon }) => (
            <a
              key={label}
              className="contact-link-row"
              href={url}
              target={url.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
            >
              <Icon size={20} />
              <span className="contact-link-text">
                <strong>{label}</strong>
                <span>{handle}</span>
              </span>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Portfolio({
  content,
  navigate,
  entranceDelay,
}: {
  content: Content;
  navigate: Navigate;
  entranceDelay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  usePortfolioMotion(ref, entranceDelay);
  const { profile, pages } = content;
  return (
    <div ref={ref} className="portfolio">
      <div className="scroll-progress" aria-hidden="true">
        <span data-scroll-progress />
      </div>
      <ProjectCursor label={content.copy.projectView ?? "VIEW PROJECT"} />
      <main>
        <section className="hero" id="home">
          <div className="hero-stars" aria-hidden="true" />
          <div className="hero-orbit" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-words">
              <div className="hero-eyebrow hero-line">
                <span>
                  <span className="tiny-cross">+</span> {pages.heroEyebrow}
                </span>
              </div>
              <h1>
                <span className="hero-line hero-greeting">
                  <span>
                    {pages.heroGreeting}{" "}
                    <strong>
                      {profile.firstName}
                      <span className="hero-name-dot">.</span>
                    </strong>
                  </span>
                </span>
                <span className="hero-line">
                  <span>{pages.heroLineOne}</span>
                </span>
                <span className="hero-line">
                  <span className="hero-last-line">{pages.heroLineTwo}</span>
                </span>
              </h1>
              <p className="hero-copy">{profile.intro}</p>
              <div className="hero-actions">
                <Magnetic>
                  <a className="button primary" href="#projects">
                    {content.copy.heroExplore} <ArrowUpRight size={17} />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a className="button secondary" href="#contact">
                    {content.copy.heroContact} <ArrowRight size={16} />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
          <Lanyard profile={profile} card={content.card} />
          <div className="container hero-bottom">
            <div className="hero-socials">
              <span>{content.copy.findMe}</span>
              {profile.github && (
                <a
                  href={profile.github}
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={18} />
                </a>
              )}
              {profile.instagram && (
                <a
                  href={profile.instagram}
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram size={18} />
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={18} />
                </a>
              )}
            </div>
            <a href="#about" className="scroll-indicator">
              <Mouse size={17} />
              <span>{content.copy.scrollLabel}</span>
              <ArrowDown size={14} />
            </a>
            <span className="hero-location">
              {content.copy.heroLocationLabel} {profile.location.toUpperCase()}.
            </span>
          </div>
        </section>
        <section className="about-section section" id="about">
          <div className="container">
            <div className="section-heading centered" data-reveal>
              <span className="eyebrow">
                <span className="section-index">01 /</span> {content.copy.aboutEyebrow}
              </span>
              <h2>{pages.aboutTitle}</h2>
            </div>
            <div className="about-layout">
              <div className="about-intro">
                <span className="small-greeting" data-reveal>
                  {content.copy.aboutSmallGreeting}
                </span>
                <h3>
                  <RevealLines text={pages.aboutHeadline} />
                </h3>
                <a href="#contact" className="text-button animated-link" data-reveal>
                  {content.copy.aboutMeet} <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="about-portrait" data-image-reveal>
                <MorphPortrait
                  src={profile.portrait}
                  alternate={profile.portraitHover}
                  alt={`${profile.name}, creative developer`}
                  signature={content.card.signatureText}
                  signatureImage={content.card.signatureImage}
                  parallax
                />
                <span className="portrait-corner tl" />
                <span className="portrait-corner br" />
              </div>
              <div className="about-description">
                <p data-reveal>{profile.about}</p>
                <p data-reveal>{profile.aboutMore}</p>
                <div className="about-signature" data-reveal>
                  <Signature
                    text={content.card.signatureText}
                    image={content.card.signatureImage}
                  />
                  <ArrowUpRight size={27} strokeWidth={1} />
                </div>
              </div>
            </div>
            <div className="about-bottom" data-reveal>
              <span>
                <span className="status-dot" />
                {content.copy.aboutLearning}
              </span>
              <a className="animated-link" href="#skills">
                {content.copy.aboutToolkit} <ChevronDown size={14} />
              </a>
            </div>
          </div>
        </section>
        <EducationSection content={content} />
        <Services content={content} />
        <FrameworksSection content={content} />
        <Projects content={content} />
        <Contact content={content} />
      </main>
      <Footer content={content} navigate={navigate} />
    </div>
  );
}
