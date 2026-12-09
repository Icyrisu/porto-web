import React, { useMemo, useRef, useState } from 'react';
import { Briefcase, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import { TIMELINE_ITEMS } from '../../content/profile';

type TimelineFilter = 'all' | 'experience' | 'academic';

export const TimelineView: React.FC = () => {
  const [filter, setFilter] = useState<TimelineFilter>('all');
  const railRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo(() => {
    if (filter === 'all') return TIMELINE_ITEMS;
    return TIMELINE_ITEMS.filter((item) => item.kind === filter);
  }, [filter]);

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * 380, behavior: 'smooth' });
  };

  return (
    <section className="view-panel content-view timeline-view" aria-labelledby="timeline-heading">
      <div className="view-container">
        <div className="editorial-top-bar">
          <div>
            <span className="editorial-index">02 / EXPERIENCE &amp; ACADEMIC</span>
            <h2 id="timeline-heading" className="editorial-heading">
              Career &amp; Academic Timeline
            </h2>
          </div>

          <div className="timeline-toolbar">
            <div className="filter-row" role="tablist" aria-label="Filter timeline track">
              {([
                { id: 'all', label: 'All (2018 - Present)' },
                { id: 'experience', label: 'Experience' },
                { id: 'academic', label: 'Academic' },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`filter-pill ${filter === tab.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="rail-nav-arrows" aria-label="Scroll horizontal timeline">
              <button
                type="button"
                className="rail-arrow-btn"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll timeline left"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="rail-arrow-btn"
                onClick={() => scrollRail(1)}
                aria-label="Scroll timeline right"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Left-to-Right Timeline on Desktop; clean Vertical Reflow on Tablet/Mobile */}
        <div
          ref={railRef}
          className="horizontal-timeline-rail"
          tabIndex={0}
          aria-label="Chronological horizontal timeline of academic and work milestones"
        >
          <ol className="h-timeline-track">
            {items.map((item) => (
              <li
                key={item.id}
                className={`h-timeline-node ${item.kind === 'academic' ? 'is-academic' : 'is-experience'} ${item.isCurrent ? 'is-current' : ''}`}
              >
                <div className="h-node-timebar">
                  <span className="h-node-year">{item.yearMark}</span>
                  <span className="h-node-period">{item.period}</span>
                </div>

                <div className="h-node-axis" aria-hidden="true">
                  <span className="h-node-marker" />
                  <span className="h-node-line" />
                </div>

                <article className="h-node-card">
                  <div className="h-node-card-top">
                    <span className="h-kind-badge">
                      {item.kind === 'academic' ? (
                        <GraduationCap size={14} aria-hidden="true" />
                      ) : (
                        <Briefcase size={14} aria-hidden="true" />
                      )}
                      <span>{item.kind === 'academic' ? 'Academic' : 'Experience'}</span>
                    </span>
                    {item.metric && <span className="h-node-metric">{item.metric}</span>}
                  </div>

                  <h3>{item.title}</h3>
                  <p className="h-node-org">
                    {item.organization} &middot; {item.location}
                  </p>

                  <ul className="h-node-highlights">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
