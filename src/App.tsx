import React, { useEffect, useRef, useState } from 'react';
import { DetailModal, ModalPayload } from './components/DetailModal';
import { NAV_TABS, TopIconNav, ViewId } from './components/TopIconNav';
import { CredentialsView } from './components/views/CredentialsView';
import { HomePosterView } from './components/views/HomePosterView';
import { ProfileView } from './components/views/ProfileView';
import { ProjectsView } from './components/views/ProjectsView';
import { TimelineView } from './components/views/TimelineView';

const VALID_VIEWS = new Set<ViewId>(NAV_TABS.map((t) => t.id));

function readInitialView(): ViewId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as ViewId;
  return VALID_VIEWS.has(hash) ? hash : 'home';
}

export const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewId>(readInitialView);
  const [modalItem, setModalItem] = useState<ModalPayload | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const selectView = (view: ViewId) => {
    setActiveView(view);
    if (window.location.hash !== `#${view}`) {
      window.history.replaceState(null, '', `#${view}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const onHashChange = () => {
      const next = readInitialView();
      setActiveView(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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

      <main id="main-viewport" className="app-main" role="tabpanel">
        <div key={activeView} className="view-transition-stage">
          {activeView === 'home' && <HomePosterView />}
          {activeView === 'profile' && <ProfileView />}
          {activeView === 'timeline' && <TimelineView />}
          {activeView === 'projects' && <ProjectsView onInspect={openModal} />}
          {activeView === 'credentials' && <CredentialsView onInspect={openModal} />}
        </div>
      </main>

      <DetailModal item={modalItem} onClose={closeModal} />
    </div>
  );
};

export default App;
