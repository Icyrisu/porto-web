import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  ProjectCategory,
  PROJECTS,
} from '../../content/projects';
import { ModalPayload } from '../DetailModal';

interface ProjectsViewProps {
  onInspect: (payload: ModalPayload, trigger: HTMLButtonElement) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onInspect }) => {
  const [category, setCategory] = useState<ProjectCategory>('all');

  const visibleProjects = useMemo(() => {
    if (category === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <section className="view-panel content-view projects-view" aria-labelledby="projects-heading">
      <div className="view-container">
        <div className="editorial-top-bar">
          <div>
            <span className="editorial-index">03 / CONTENT &amp; WORK</span>
            <h2 id="projects-heading" className="editorial-heading">
              Engineering Projects
            </h2>
          </div>

          <div className="filter-row" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                className={`filter-pill ${category === cat.id ? 'is-active' : ''}`}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="empty-state-box" role="status">
            <p>No projects in this category yet. Select &ldquo;All Projects&rdquo; to view all hardware and IoT builds.</p>
          </div>
        ) : (
          /* Editorial numbered strip inspired by Ref 1 CONTENT (01, 02, 03, 04) */
          <div className="editorial-projects-strip drafting-corners">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                className={`editorial-project-item ${project.featured ? 'is-featured' : ''}`}
                onClick={(e) =>
                  onInspect(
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
                <div className="ep-head">
                  <span className="ep-number">{project.number}</span>
                  <span className="ep-year">{project.year}</span>
                </div>

                {project.thumb ? (
                  <span className="ep-media">
                    <img
                      src={project.thumb}
                      alt={project.alt ?? project.title}
                      width="800"
                      height="600"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                ) : (
                  <span className="ep-media ep-media-thesis">
                    <Layers size={34} aria-hidden="true" />
                    <span className="ep-thesis-label">MQTT / REAL-TIME SYSTEM</span>
                  </span>
                )}

                <span className="ep-body">
                  <span className="ep-platform">{project.platform}</span>
                  <span className="ep-title">{project.title}</span>
                  <span className="ep-summary">{project.summary}</span>
                  <span className="ep-action">
                    <span>Inspect Details</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
