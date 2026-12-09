import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Box, Download, Pause, Play, Zap } from 'lucide-react';
import { PROFILE, PROTOCOL_CHIPS } from '../../content/profile';
import { AutomationFloorHandle, mountAutomationFloor } from '../../three/AutomationFloorScene';
import { ViewId } from '../TopIconNav';

interface HomePosterViewProps {
  onNavigate: (view: ViewId) => void;
}

export const HomePosterView: React.FC<HomePosterViewProps> = ({ onNavigate }) => {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const floorRef = useRef<AutomationFloorHandle | null>(null);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [paused, setPaused] = useState<boolean>(prefersReduced);
  const [turbo, setTurbo] = useState<boolean>(false);
  const [boxCount, setBoxCount] = useState<number>(0);
  const [statusText, setStatusText] = useState<string>(
    'Click 3D robot, conveyor, or control box to interact'
  );
  const [webglError, setWebglError] = useState<string | null>(null);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    try {
      const handle = mountAutomationFloor(host, prefersReduced, {
        onStatus: (msg) => setStatusText(msg),
        onBoxCountChange: (count) => setBoxCount(count),
        onTurboChange: (t) => setTurbo(t),
        onPauseChange: (p) => setPaused(p),
      });
      floorRef.current = handle;
      return () => {
        handle.dispose();
        floorRef.current = null;
      };
    } catch {
      setWebglError('WebGL is unavailable in this browser.');
      return undefined;
    }
  }, [prefersReduced]);

  return (
    <section className="view-panel home-poster-view" aria-label="Portfolio opening poster">
      {/* Full-stage Fixed Top-Left Isometric 3D Automation Floor behind PORTFOLIO */}
      <div className="poster-canvas-layer" aria-label="Interactive isometric 3D industrial automation cell">
        <div ref={canvasHostRef} className="poster-canvas-host" />
        {webglError && (
          <div className="poster-webgl-fallback" role="alert">
            <p>{webglError}</p>
          </div>
        )}
      </div>

      {/* Editorial Poster Foreground (pointer-events: none on wrapper so 3D remains clickable) */}
      <div className="poster-overlay">
        <div className="poster-meta-top">
          <div className="poster-year-block">
            <span className="poster-year">2026</span>
            <span className="poster-meta-name">{PROFILE.fullName.toUpperCase()}</span>
          </div>
          <div className="poster-meta-right">
            <span className="poster-role-line">INDUSTRIAL AUTOMATION</span>
            <span className="poster-role-line">&amp; INTERNET OF THINGS</span>
          </div>
        </div>

        <div className="poster-centerpiece">
          <h1 className="pixel-portfolio-title" aria-label="Portfolio">
            PORTFOLIO
          </h1>
          <p className="poster-subtitle">
            {PROFILE.degreeBadge} / {PROFILE.brandTag}
          </p>
        </div>

        <div className="poster-bottom-dock">
          <div className="poster-dock-left">
            <div className="poster-telemetry-bar" aria-live="polite">
              <span className="telemetry-counter">COUNT: {String(boxCount).padStart(2, '0')}</span>
              <span className="telemetry-msg">{statusText}</span>
            </div>

            <div className="poster-3d-controls" role="group" aria-label="3D automation controls">
              <button
                type="button"
                className="poster-ctrl-btn"
                onClick={() => floorRef.current?.spawnBox()}
              >
                <Box size={15} aria-hidden="true" />
                <span>Spawn Box</span>
              </button>

              <button
                type="button"
                className={`poster-ctrl-btn ${turbo ? 'is-active' : ''}`}
                aria-pressed={turbo}
                onClick={() => floorRef.current?.setTurbo(!turbo)}
              >
                <Zap size={15} aria-hidden="true" />
                <span>{turbo ? 'Turbo ON' : 'Turbo'}</span>
              </button>

              <button
                type="button"
                className={`poster-ctrl-btn ${paused ? 'is-active' : ''}`}
                aria-pressed={paused}
                onClick={() => floorRef.current?.setPaused(!paused)}
              >
                {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                <span>{paused ? 'Resume' : 'Pause'}</span>
              </button>
            </div>
          </div>

          <div className="poster-dock-right">
            <ul className="poster-protocol-strip" aria-label="Core protocols">
              {PROTOCOL_CHIPS.slice(0, 6).map((chip) => (
                <li key={chip} className="poster-chip">
                  {chip}
                </li>
              ))}
            </ul>
            <div className="poster-cta-row">
              <a href={PROFILE.cvPath} className="btn-solid-ink" download>
                <Download size={16} aria-hidden="true" />
                <span>Download CV</span>
              </a>
              <button
                type="button"
                className="btn-solid-cobalt"
                onClick={() => onNavigate('projects')}
              >
                <span>Open Projects</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
