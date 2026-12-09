import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Layers, Pause, Play, RefreshCw, RotateCcw } from 'lucide-react';
import {
  createDashedFloorGrid,
  createSilhouetteOverlay,
  createToonGradientMap,
  TECHNICAL_PALETTE,
} from '../three/technicalStyle';
import { MODEL_REGISTRY } from '../three/models/registry';
import { IsometricModelHandle } from '../three/models/types';

type StageStatus = 'loading' | 'ready' | 'error';

export const IsometricStage: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modelHandleRef = useRef<IsometricModelHandle | null>(null);
  const resetViewRef = useRef<(() => void) | null>(null);

  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const [stageStatus, setStageStatus] = useState<StageStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [motionPaused, setMotionPaused] = useState<boolean>(prefersReduced);
  const [edgesVisible, setEdgesVisible] = useState<boolean>(true);
  const [statusMessage, setStatusMessage] = useState<string>(
    'Drag to orbit, click 3D cobalt buttons'
  );

  const motionPausedRef = useRef(motionPaused);
  motionPausedRef.current = motionPaused;

  const edgesVisibleRef = useRef(edgesVisible);
  edgesVisibleRef.current = edgesVisible;

  const activeModel = MODEL_REGISTRY[activeModelIdx] ?? MODEL_REGISTRY[0];

  const handleTogglePause = useCallback((nextPaused?: boolean) => {
    setMotionPaused((prev) => {
      const target = typeof nextPaused === 'boolean' ? nextPaused : !prev;
      modelHandleRef.current?.setMotionPaused(target);
      return target;
    });
  }, []);

  const handleToggleEdges = useCallback(() => {
    setEdgesVisible((prev) => {
      const next = !prev;
      modelHandleRef.current?.setEdgesVisible(next);
      setStatusMessage(next ? 'CAD crease lines: ON' : 'CAD crease lines: OFF');
      return next;
    });
  }, []);

  const handleCyclePose = useCallback(() => {
    modelHandleRef.current?.triggerAction?.();
  }, []);

  const handleResetView = useCallback(() => {
    resetViewRef.current?.();
    setStatusMessage('Camera reset to isometric view');
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    setStageStatus('loading');
    setErrorMessage(null);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setStageStatus('error');
      setErrorMessage('WebGL is unavailable in this browser. Enable hardware acceleration to view the 3D scene.');
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const initW = Math.max(container.clientWidth, 300);
    const initH = Math.max(container.clientHeight, 300);

    renderer.setPixelRatio(dpr);
    renderer.setSize(initW, initH);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(TECHNICAL_PALETTE.background);

    const aspect = initW / initH;
    const halfH = activeModel.orthoHalfHeight;
    const camera = new THREE.OrthographicCamera(
      -halfH * aspect,
      halfH * aspect,
      halfH,
      -halfH,
      0.01,
      20
    );
    camera.up.set(0, 0, 1);
    camera.position.set(...activeModel.cameraPosition);
    camera.lookAt(...activeModel.cameraTarget);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...activeModel.cameraTarget);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minZoom = 0.65;
    controls.maxZoom = 2.4;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.update();

    resetViewRef.current = () => {
      camera.position.set(...activeModel.cameraPosition);
      camera.zoom = 1;
      camera.updateProjectionMatrix();
      controls.target.set(...activeModel.cameraTarget);
      controls.update();
    };

    // Soft architectural lighting for 3-step toon shading
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xdbe2ea, 1.15);
    hemiLight.position.set(0, 0, 2);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.72);
    keyLight.position.set(1.4, -1.6, 2.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.2;
    keyLight.shadow.camera.far = 6;
    const s = 0.7;
    keyLight.shadow.camera.left = -s;
    keyLight.shadow.camera.right = s;
    keyLight.shadow.camera.top = s;
    keyLight.shadow.camera.bottom = -s;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.35);
    fillLight.position.set(-1.5, 1.2, 1.4);
    scene.add(fillLight);

    // Subtle ground shadow + dashed drafting grid
    const shadowFloorGeo = new THREE.PlaneGeometry(1.4, 1.4);
    const shadowFloorMat = new THREE.ShadowMaterial({
      opacity: TECHNICAL_PALETTE.shadowOpacity,
    });
    const shadowFloor = new THREE.Mesh(shadowFloorGeo, shadowFloorMat);
    shadowFloor.receiveShadow = true;
    shadowFloor.position.z = -0.001;
    scene.add(shadowFloor);

    const floorGrid = createDashedFloorGrid(0.9, 18);
    scene.add(floorGrid);

    const silhouette = createSilhouetteOverlay(initW, initH, dpr, 3.0);
    const gradientMap = createToonGradientMap();

    let modelHandle: IsometricModelHandle | null = null;
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownActive = false;

    const hitModel = (clientX: number, clientY: number): THREE.Object3D | null => {
      if (!modelHandle || modelHandle.interactables.length === 0) return null;
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(modelHandle.interactables, false);
      return hits.length > 0 ? hits[0].object : null;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointerDownActive || !modelHandle) return;
      const hit = hitModel(e.clientX, e.clientY);
      modelHandle.setHovered(hit);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || !modelHandle) return;
      const hit = hitModel(e.clientX, e.clientY);
      if (hit) {
        pointerDownActive = true;
        controls.enabled = false;
        modelHandle.setHovered(hit);
        modelHandle.onPointerDown(hit);
      } else {
        renderer.domElement.style.cursor = 'grabbing';
      }
    };

    const onWindowPointerUp = () => {
      if (pointerDownActive && modelHandle) {
        pointerDownActive = false;
        modelHandle.onPointerUp();
        controls.enabled = true;
      }
      renderer.domElement.style.cursor = 'grab';
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onWindowPointerUp);

    activeModel
      .load(gradientMap, {
        onStatusMessage: (msg) => {
          if (!disposed) setStatusMessage(msg);
        },
        onToggleEdges: () => {
          if (!disposed) {
            setEdgesVisible((prev) => {
              const next = !prev;
              modelHandleRef.current?.setEdgesVisible(next);
              setStatusMessage(next ? 'CAD crease lines: ON' : 'CAD crease lines: OFF');
              return next;
            });
          }
        },
        onTogglePause: (paused) => {
          if (!disposed) setMotionPaused(paused);
        },
      })
      .then((handle) => {
        if (disposed) {
          handle.dispose();
          return;
        }
        modelHandle = handle;
        modelHandleRef.current = handle;
        handle.setEdgesVisible(edgesVisibleRef.current);
        handle.setMotionPaused(motionPausedRef.current);
        scene.add(handle.group);
        setStageStatus('ready');
      })
      .catch(() => {
        if (!disposed) {
          setStageStatus('error');
          setErrorMessage('Could not load the 3D workstation model assets. Try reloading the viewport.');
        }
      });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, Math.floor(entry.contentRect.width));
      const h = Math.max(1, Math.floor(entry.contentRect.height));
      const nextAspect = w / h;
      camera.left = -halfH * nextAspect;
      camera.right = halfH * nextAspect;
      camera.top = halfH;
      camera.bottom = -halfH;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      silhouette.setSize(w, h, dpr);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      controls.update();
      modelHandle?.update(dt, elapsed, motionPausedRef.current);

      renderer.render(scene, camera);

      if (modelHandle) {
        const hiddenForMask: THREE.Object3D[] = [floorGrid, shadowFloor];
        modelHandle.group.traverse((obj) => {
          if (obj.userData?.isTechnicalOverlay && obj.visible) {
            hiddenForMask.push(obj);
          }
        });
        silhouette.render(
          renderer,
          scene,
          camera,
          () => {
            hiddenForMask.forEach((o) => {
              o.visible = false;
            });
          },
          () => {
            hiddenForMask.forEach((o) => {
              o.visible = true;
            });
          }
        );
      }
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onWindowPointerUp);
      controls.dispose();
      modelHandle?.dispose();
      modelHandleRef.current = null;
      resetViewRef.current = null;
      silhouette.dispose();
      gradientMap.dispose();
      shadowFloorGeo.dispose();
      shadowFloorMat.dispose();
      floorGrid.traverse((c) => {
        if (c instanceof THREE.LineSegments) {
          c.geometry.dispose();
          if (Array.isArray(c.material)) c.material.forEach((m) => m.dispose());
          else c.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [activeModel, reloadNonce]);

  return (
    <div className="stage-shell">
      <div
        className="stage-viewport"
        role="region"
        aria-label={`Interactive 3D isometric model: ${activeModel.name}`}
      >
        <div ref={mountRef} className="stage-canvas-host" />

        {stageStatus === 'loading' && (
          <div className="stage-overlay" role="status" aria-live="polite">
            <span className="stage-spinner" aria-hidden="true" />
            <p className="stage-overlay-title">Loading 3D isometric workstation</p>
            <p className="stage-overlay-sub">Preparing Draco CAD meshes and technical outline shader...</p>
          </div>
        )}

        {stageStatus === 'error' && (
          <div className="stage-overlay stage-overlay-error" role="alert">
            <p className="stage-overlay-title">3D Viewport Unavailable</p>
            <p className="stage-overlay-sub">{errorMessage}</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setReloadNonce((n) => n + 1)}
            >
              <RefreshCw size={16} aria-hidden="true" />
              <span>Retry Viewport</span>
            </button>
          </div>
        )}
      </div>

      <div className="stage-toolbar">
        <div className="stage-meta">
          <span className="stage-model-label">{activeModel.name}</span>
          <span className="stage-status-readout" aria-live="polite">
            {statusMessage}
          </span>
        </div>

        <div className="stage-controls" role="group" aria-label="3D viewport controls">
          {MODEL_REGISTRY.length > 1 && (
            <div className="stage-model-switcher">
              {MODEL_REGISTRY.map((model, idx) => (
                <button
                  key={model.id}
                  type="button"
                  className={`stage-ctrl-btn ${idx === activeModelIdx ? 'is-active' : ''}`}
                  onClick={() => setActiveModelIdx(idx)}
                  aria-pressed={idx === activeModelIdx}
                >
                  {model.name}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            className="stage-ctrl-btn"
            onClick={handleCyclePose}
            aria-label="Cycle robot demonstration pose"
          >
            <RefreshCw size={15} aria-hidden="true" />
            <span>Cycle Pose</span>
          </button>

          <button
            type="button"
            className={`stage-ctrl-btn ${edgesVisible ? 'is-active' : ''}`}
            onClick={handleToggleEdges}
            aria-pressed={edgesVisible}
            aria-label="Toggle CAD crease lines"
          >
            <Layers size={15} aria-hidden="true" />
            <span>Edges</span>
          </button>

          <button
            type="button"
            className={`stage-ctrl-btn ${motionPaused ? 'is-active' : ''}`}
            onClick={() => handleTogglePause()}
            aria-pressed={motionPaused}
            aria-label={motionPaused ? 'Resume 3D motion' : 'Pause 3D motion'}
          >
            {motionPaused ? (
              <Play size={15} aria-hidden="true" />
            ) : (
              <Pause size={15} aria-hidden="true" />
            )}
            <span>{motionPaused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            type="button"
            className="stage-ctrl-btn"
            onClick={handleResetView}
            aria-label="Reset isometric camera view"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};
