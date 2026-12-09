import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Cpu,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  CERTIFICATES,
  EDUCATION,
  ENGINEERING_TOOLS,
  EXPERIENCE,
  HERO_PILL_TAGS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  SkillCategoryId,
  SOFT_SKILLS,
} from './data/portfolio';
import { DisciplineArrowIcon, StarburstMotif } from './components/BrandMotifs';
import { DetailModal, ModalPayload } from './components/DetailModal';
import { IsometricStage } from './components/IsometricStage';
import { Navbar } from './components/Navbar';

export const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');
  const [modalItem, setModalItem] = useState<ModalPayload | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredTools = useMemo(() => {
    if (selectedCategory === 'all') return ENGINEERING_TOOLS;
    return ENGINEERING_TOOLS.filter((tool) => tool.category === selectedCategory);
  }, [selectedCategory]);

  const featuredProject = PROJECTS.find((p) => p.featured);
  const hardwareProjects = PROJECTS.filter((p) => !p.featured);

  const openModal = (payload: ModalPayload, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setModalItem(payload);
  };

  const closeModal = () => {
    setModalItem(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        {/* HERO: Asymmetric editorial split matching visual reference */}
        <section id="hero" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-visual-col">
              <StarburstMotif className="hero-starburst-top" />
              <IsometricStage />
              <StarburstMotif className="hero-starburst-bottom" />

              <ul className="hero-pill-cluster" aria-label="Core engineering protocols and platforms">
                {HERO_PILL_TAGS.map((tag) => (
                  <li
                    key={tag.label}
                    className={`hero-pill ${tag.variant === 'cobalt' ? 'hero-pill-cobalt' : 'hero-pill-ink'}`}
                  >
                    {tag.label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-identity-col">
              <div className="identity-top-row">
                <h1 className="identity-name-pill">{PROFILE.name}</h1>
                <p className="identity-find-me">
                  find me @{' '}
                  <a
                    href={PROFILE.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="identity-site-link"
                  >
                    {PROFILE.websiteLabel}
                  </a>
                </p>
              </div>

              <div className="identity-degree-row">
                <span className="identity-degree-pill">{PROFILE.degreeBadge}</span>
              </div>

              <div className="discipline-stack" aria-label="Primary engineering focus">
                {PROFILE.disciplines.map((discipline) => (
                  <div key={discipline} className="discipline-row">
                    <DisciplineArrowIcon className="discipline-arrow" />
                    <span className="discipline-text">{discipline}</span>
                  </div>
                ))}
              </div>

              <p className="hero-lead">
                {PROFILE.currentRole}. Designing industrial PLC/HMI control systems, embedded ESP32 hardware, and real-time MQTT/Modbus telemetry.
              </p>

              <div className="hero-actions">
                <a href={PROFILE.cvPath} className="btn-primary" download>
                  <Download size={18} aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
                <a href="#projects" className="btn-secondary">
                  <span>Inspect Projects</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT & CAPABILITIES */}
        <section id="about" className="section-block section-about">
          <div className="container">
            <div className="section-header-row">
              <h2 className="section-heading">About &amp; Engineering Stack</h2>
              <p className="section-location">
                <MapPin size={16} aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </p>
            </div>

            <div className="about-layout">
              <div className="about-profile-column">
                <div className="portrait-frame">
                  <img
                    src="/assets/image/profile.webp"
                    alt="Portrait of Muhammad Kholish"
                    width="900"
                    height="900"
                    fetchPriority="high"
                    decoding="async"
                    className="portrait-img"
                  />
                </div>
                <div className="about-bio-box">
                  <h3>{PROFILE.fullName}</h3>
                  <p>{PROFILE.bio}</p>
                </div>
              </div>

              <div className="skills-workbench">
                <div className="workbench-head">
                  <div className="workbench-title-group">
                    <Cpu size={18} aria-hidden="true" />
                    <h3>Hardware, Software &amp; Protocols</h3>
                  </div>
                  <span className="workbench-count">
                    {filteredTools.length} verified tools
                  </span>
                </div>

                <div className="filter-tabs" role="tablist" aria-label="Filter engineering tools by domain">
                  {SKILL_CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`filter-tab ${active ? 'is-active' : ''}`}
                        onClick={() => setSelectedCategory(cat.id)}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <ul className="tools-grid" aria-live="polite">
                  {filteredTools.map((tool) => (
                    <li key={tool.name} className="tool-chip">
                      {tool.name}
                    </li>
                  ))}
                </ul>

                <div className="softskills-block">
                  <h4>Working Style</h4>
                  <ul className="softskills-list">
                    {SOFT_SKILLS.map((skill) => (
                      <li key={skill} className="softskill-item">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION (Asymmetric timeline + academic spotlight) */}
        <section id="experience" className="section-block section-experience">
          <div className="container">
            <div className="section-header-row">
              <h2 className="section-heading">Experience &amp; Education</h2>
            </div>

            <div className="career-grid">
              <div className="timeline-column">
                <div className="column-kicker">
                  <Briefcase size={17} aria-hidden="true" />
                  <span>Career Timeline</span>
                </div>

                <ol className="timeline-list">
                  {EXPERIENCE.map((item) => (
                    <li key={item.id} className="timeline-entry">
                      <div className="timeline-meta">
                        <span className={`period-tag ${item.isCurrent ? 'is-current' : ''}`}>
                          {item.period}
                        </span>
                        {item.location && <span className="timeline-location">{item.location}</span>}
                      </div>
                      <h3 className="timeline-role">{item.role}</h3>
                      <p className="timeline-org">{item.organization}</p>
                      <ul className="timeline-bullets">
                        {item.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>

              <aside className="education-column" aria-label="Academic background">
                <div className="column-kicker">
                  <GraduationCap size={17} aria-hidden="true" />
                  <span>Academic Record</span>
                </div>

                <div className="education-stack">
                  {EDUCATION.map((edu) => (
                    <article key={edu.id} className="education-card">
                      <div className="education-top">
                        <span className="period-tag">{edu.period}</span>
                        <span className="education-metric">{edu.metric}</span>
                      </div>
                      <h3>{edu.institution}</h3>
                      <p className="education-degree">{edu.degree}</p>
                      {edu.details.length > 0 && (
                        <ul className="education-details">
                          {edu.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* PROJECTS: Featured Thesis Spotlight + Interactive Hardware Cards */}
        <section id="projects" className="section-block section-projects">
          <div className="container">
            <div className="section-header-row">
              <h2 className="section-heading">Work &amp; Hardware Projects</h2>
            </div>

            {featuredProject && (
              <article className="featured-project-banner">
                <div className="featured-project-copy">
                  <span className="project-kicker">{featuredProject.kicker}</span>
                  <h3>{featuredProject.title}</h3>
                  <p>{featuredProject.description}</p>
                </div>
                <div className="featured-project-side">
                  <ul className="spec-list" aria-label="Thesis stack">
                    {featuredProject.specs.map((spec) => (
                      <li key={spec} className="spec-chip">
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )}

            <div className="projects-grid">
              {hardwareProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="project-card"
                  onClick={(e) =>
                    openModal(
                      {
                        kicker: project.kicker,
                        title: project.title,
                        description: project.description,
                        specs: project.specs,
                        img: project.fullImg,
                        width: project.width,
                        height: project.height,
                        alt: project.alt,
                      },
                      e.currentTarget
                    )
                  }
                >
                  {project.thumb && (
                    <span className="project-thumb-wrap">
                      <img
                        src={project.thumb}
                        alt={project.alt ?? project.title}
                        width="800"
                        height="600"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                  )}
                  <span className="project-card-body">
                    <span className="project-platform">{project.platform}</span>
                    <span className="project-title">{project.title}</span>
                    <span className="project-summary">{project.summary}</span>
                    <span className="project-inspect-cue">
                      <span>Inspect Hardware Poster</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section id="certificates" className="section-block section-certificates">
          <div className="container">
            <div className="section-header-row">
              <h2 className="section-heading">Verified Certificates</h2>
            </div>

            <div className="certificates-grid">
              {CERTIFICATES.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  className="cert-card"
                  onClick={(e) =>
                    openModal(
                      {
                        kicker: cert.kicker,
                        title: cert.title,
                        description: cert.description,
                        specs: cert.specs,
                        img: cert.img,
                        width: cert.width,
                        height: cert.height,
                        alt: cert.alt,
                        isCertificate: true,
                      },
                      e.currentTarget
                    )
                  }
                >
                  <span className="cert-img-wrap">
                    <img
                      src={cert.img}
                      alt={cert.alt}
                      width={cert.width}
                      height={cert.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="cert-info">
                    <span className="cert-badge-row">
                      <Award size={15} aria-hidden="true" />
                      <span>{cert.kicker}</span>
                    </span>
                    <span className="cert-title">{cert.title}</span>
                    <span className="cert-issuer">{cert.issuer}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section-block section-contact">
          <div className="container contact-shell">
            <div className="contact-intro">
              <h2 className="section-heading">Get In Touch</h2>
              <p>
                Available for industrial automation engineering, PLC/HMI integration, IoT prototyping, and technical workshop speaking.
              </p>
            </div>

            <div className="contact-links-grid">
              <a
                href={`mailto:${PROFILE.email}`}
                className="contact-tile contact-tile-ink"
              >
                <Mail size={22} aria-hidden="true" />
                <span className="contact-tile-text">
                  <strong>Email</strong>
                  <span>{PROFILE.email}</span>
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-tile contact-tile-cobalt"
              >
                <Linkedin size={22} aria-hidden="true" />
                <span className="contact-tile-text">
                  <strong>LinkedIn</strong>
                  <span>/in/muhammad-kholish</span>
                </span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-tile"
              >
                <Github size={22} aria-hidden="true" />
                <span className="contact-tile-text">
                  <strong>GitHub</strong>
                  <span>@Icyrisu</span>
                </span>
              </a>

              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-tile"
              >
                <Instagram size={22} aria-hidden="true" />
                <span className="contact-tile-text">
                  <strong>Instagram</strong>
                  <span>@ri.su___</span>
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>{PROFILE.fullName} &copy; {currentYear}</p>
          <p className="footer-domain">
            <a href={PROFILE.websiteUrl} target="_blank" rel="noopener noreferrer">
              {PROFILE.websiteLabel}
            </a>
          </p>
        </div>
      </footer>

      <DetailModal item={modalItem} onClose={closeModal} />
    </>
  );
};

export default App;
