import React from 'react';
import { Award, FolderKanban, GitCommitHorizontal, Home, LucideIcon, User } from 'lucide-react';

export type ViewId = 'home' | 'profile' | 'timeline' | 'projects' | 'credentials';

interface NavTabDef {
  id: ViewId;
  label: string;
  Icon: LucideIcon;
}

export const NAV_TABS: NavTabDef[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'profile', label: 'Profile', Icon: User },
  { id: 'timeline', label: 'Timeline', Icon: GitCommitHorizontal },
  { id: 'projects', label: 'Projects', Icon: FolderKanban },
  { id: 'credentials', label: 'Credentials', Icon: Award },
];

interface TopIconNavProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
}

export const TopIconNav: React.FC<TopIconNavProps> = ({ activeView, onSelectView }) => {
  return (
    <header className="app-header">
      <div className="header-bar">
        <button
          type="button"
          className="brand-btn"
          onClick={() => onSelectView('home')}
          aria-label="Return to Home poster"
        >
          <span className="brand-word">KHOLISH</span>
          <span className="brand-dot" aria-hidden="true">/</span>
          <span className="brand-sub">icyris.my.id</span>
        </button>

        <nav aria-label="Portfolio sections" className="icon-nav">
          <ul className="icon-nav-list" role="tablist">
            {NAV_TABS.map(({ id, label, Icon }) => {
              const isActive = activeView === id;
              return (
                <li key={id} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={label}
                    title={label}
                    className={`icon-tab ${isActive ? 'is-active' : 'is-inactive'}`}
                    onClick={() => onSelectView(id)}
                  >
                    <Icon size={18} aria-hidden={true} />
                    <span className="icon-tab-label" aria-hidden={!isActive}>
                      {label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};
