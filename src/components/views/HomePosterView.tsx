import React, { useEffect, useRef, useState } from 'react';
import { mountAutomationFloor } from '../../three/AutomationFloorScene';

export const HomePosterView: React.FC = () => {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    try {
      const handle = mountAutomationFloor(host, prefersReduced);
      return () => {
        handle.dispose();
      };
    } catch {
      setWebglError('WebGL is unavailable in this browser.');
      return undefined;
    }
  }, [prefersReduced]);

  return (
    <section className="view-panel home-poster-view" aria-label="Portfolio opening poster">
      {/* Layer 1: Separated, auto-moving outlined isometric 3D stations */}
      <div
        className="poster-canvas-layer"
        aria-label="Interactive isometric 3D automation stations"
      >
        <div ref={canvasHostRef} className="poster-canvas-host" />
        {webglError && (
          <div className="poster-webgl-fallback" role="alert">
            <p>{webglError}</p>
          </div>
        )}
      </div>

      {/* Layer 2: Soft translucent readability scrim behind PORTFOLIO */}
      <div className="poster-readability-scrim" aria-hidden="true" />

      {/* Layer 3: Giant Pixel PORTFOLIO centerpiece only */}
      <div className="poster-overlay">
        <div className="poster-centerpiece">
          <h1 className="pixel-portfolio-title" aria-label="Portfolio">
            PORTFOLIO
          </h1>
        </div>
      </div>
    </section>
  );
};
