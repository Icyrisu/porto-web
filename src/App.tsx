import React, { useEffect, useRef, useState } from 'react';
import { DetailModal, ModalPayload } from './components/DetailModal';
import { NAV_TABS, TopIconNav, ViewId } from './components/TopIconNav';
import { CredentialsView } from './components/views/CredentialsView';
import { HomePosterView } from './components/views/HomePosterView';
import { ProfileView } from './components/views/ProfileView';
import { ProjectsView } from './components/views/ProjectsView';
import { TimelineView } from './components/views/TimelineView';

const SECTION_IDS: ViewId[] = NAV_TABS.map((t) => t.id);

export const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [modalItem, setModalItem] = useState<ModalPayload | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  const selectView = (view: ViewId) => {
    setActiveView(view);
    const target = document.getElementById(view);
    if (target) {
      isProgrammaticScrollRef.current = true;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 750);
    }
    if (window.location.hash !== `#${view}`) {
      window.history.replaceState(null, '', `#${view}`);
    }
  };

  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as ViewId;
    if (SECTION_IDS.includes(hash) && hash !== 'home') {
      const el = document.getElementById(hash);
      if (el) {
        setActiveView(hash);
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScrollRef.current) return;
        let bestId: ViewId | null = null;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestId = entry.target.id as ViewId;
          }
        }
        if (bestId) {
          setActiveView(bestId);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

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

  return (
    <div className="app-shell">
      <a href="#main-viewport" className="skip-link">
        Skip to main content
      </a>

      <TopIconNav activeView={activeView} onSelectView={selectView} />

      <main id="main-viewport" className="app-main landing-flow">
        <div id="home" className="landing-section">
          <HomePosterView />
        </div>
        <div id="profile" className="landing-section">
          <ProfileView />
        </div>
        <div id="timeline" className="landing-section">
          <TimelineView />
        </div>
        <div id="projects" className="landing-section">
          <ProjectsView onInspect={openModal} />
        </div>
        <div id="credentials" className="landing-section">
          <CredentialsView onInspect={openModal} />
        </div>
      </main>

      <DetailModal item={modalItem} onClose={closeModal} />
    </div>
  );
};

export default App;
