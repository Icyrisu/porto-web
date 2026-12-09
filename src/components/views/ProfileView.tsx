import React, { useMemo, useState } from 'react';
import { Cpu, Download, MapPin } from 'lucide-react';
import {
  ENGINEERING_TOOLS,
  PROFILE,
  SKILL_CATEGORIES,
  SkillCategoryId,
  SOFT_SKILLS,
} from '../../content/profile';
import { DisciplineArrowIcon } from '../BrandMotifs';

export const ProfileView: React.FC = () => {
  const [category, setCategory] = useState<SkillCategoryId>('all');

  const filteredTools = useMemo(() => {
    if (category === 'all') return ENGINEERING_TOOLS;
    return ENGINEERING_TOOLS.filter((item) => item.category === category);
  }, [category]);

  return (
    <section className="view-panel content-view profile-view" aria-labelledby="profile-heading">
      <div className="view-container">
        <div className="editorial-top-bar">
          <div>
            <span className="editorial-index">01 / PROFILE</span>
            <h2 id="profile-heading" className="editorial-heading">
              Hello, I&apos;m {PROFILE.name}.
            </h2>
          </div>
          <div className="editorial-top-meta">
            <span className="meta-loc">
              <MapPin size={15} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
            <a href={PROFILE.cvPath} className="btn-solid-cobalt" download>
              <Download size={16} aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>

        <div className="profile-editorial-grid">
          {/* Left: Clean Cutout Portrait + Free-Standing 3D Low-Poly Character */}
          <div className="profile-portrait-col">
            <div className="cutout-stage drafting-corners">
              <span className="cutout-badge">{PROFILE.brandTag}</span>
              <img
                src={PROFILE.portraitCutout}
                alt="Portrait of Muhammad Kholish"
                width="745"
                height="875"
                fetchPriority="high"
                decoding="async"
                className="cutout-photo"
              />
              <img
                src={PROFILE.characters.wave}
                alt="3D low-poly character of Muhammad Kholish waving"
                width="520"
                height="720"
                loading="lazy"
                decoding="async"
                className="floating-lowpoly-wave"
              />
            </div>
          </div>

          {/* Right: Editorial Bio + Discipline Lines + Interactive Tools Matrix */}
          <div className="profile-details-col">
            <div className="bio-editorial-card">
              <p className="bio-role-kicker">{PROFILE.currentRole}</p>
              <p className="bio-paragraph">{PROFILE.bio}</p>

              <div className="mini-disciplines">
                {['Engineer', 'Automation', 'Internet of Things'].map((item) => (
                  <div key={item} className="mini-discipline-row">
                    <DisciplineArrowIcon className="mini-arrow" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="skills-panel">
              <div className="skills-panel-head">
                <div className="skills-title-group">
                  <Cpu size={18} aria-hidden="true" />
                  <h3>Skills &amp; Industrial Tools</h3>
                </div>
                <span className="skills-count">{filteredTools.length} tools</span>
              </div>

              <div className="filter-row" role="tablist" aria-label="Filter tools by domain">
                {SKILL_CATEGORIES.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`filter-pill ${active ? 'is-active' : ''}`}
                      onClick={() => setCategory(cat.id)}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <ul className="tools-chip-grid" aria-live="polite">
                {filteredTools.map((tool) => (
                  <li key={tool.name} className="tool-tag">
                    {tool.name}
                  </li>
                ))}
              </ul>

              <div className="soft-skills-row">
                <span className="soft-skills-label">SOFT SKILLS</span>
                <ul className="soft-skills-list">
                  {SOFT_SKILLS.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
