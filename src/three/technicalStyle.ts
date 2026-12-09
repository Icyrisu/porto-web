import * as THREE from 'three';

export type TechnicalMaterialRole = 'white' | 'accent' | 'dark' | 'belt' | 'cobalt';

export interface TechnicalPalette {
  background: number;
  gridMajor: number;
  gridMinor: number;
  shadowOpacity: number;
  outline: number;
  edgeLine: number;
  edgeOpacity: number;
  whiteSurface: number;
  accentSurface: number;
  darkSurface: number;
  beltSurface: number;
  cobaltSurface: number;
}

export const TECHNICAL_PALETTE: TechnicalPalette = {
  background: 0xfafafa,
  gridMajor: 0xcbd5e1,
  gridMinor: 0xe2e8f0,
  shadowOpacity: 0.06,
  outline: 0x0b1220,
  edgeLine: 0x64748b,
  edgeOpacity: 0.34,
  whiteSurface: 0xffffff,
  accentSurface: 0xdbe2ea,
  darkSurface: 0xb8c4d0,
  beltSurface: 0x475569,
  cobaltSurface: 0x4b6bfb,
};

/**
 * 3-step cool grayscale gradient map for clean architectural / technical cel shading
 * without harsh specular highlights.
 */
export function createToonGradientMap(): THREE.DataTexture {
  const data = new Uint8Array([
    212, 220, 232, 255, // shadow step
    238, 242, 248, 255, // mid step
    255, 255, 255, 255, // lit step
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export function getTechnicalRoleColor(role: TechnicalMaterialRole): number {
  switch (role) {
    case 'white':
      return TECHNICAL_PALETTE.whiteSurface;
    case 'accent':
      return TECHNICAL_PALETTE.accentSurface;
    case 'dark':
      return TECHNICAL_PALETTE.darkSurface;
    case 'belt':
      return TECHNICAL_PALETTE.beltSurface;
    case 'cobalt':
      return TECHNICAL_PALETTE.cobaltSurface;
  }
}

export function createTechnicalMaterial(
  role: TechnicalMaterialRole,
  gradientMap: THREE.DataTexture,
  options?: { doubleSide?: boolean; map?: THREE.Texture | null }
): THREE.MeshToonMaterial {
  return new THREE.MeshToonMaterial({
    color: getTechnicalRoleColor(role),
    gradientMap,
    map: options?.map ?? null,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
    side: options?.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
}

export function createEdgeOverlay(
  geometry: THREE.BufferGeometry,
  lineMaterial: THREE.LineBasicMaterial,
  thresholdAngle = 24
): THREE.LineSegments {
  const edgesGeo = new THREE.EdgesGeometry(geometry, thresholdAngle);
  const lines = new THREE.LineSegments(edgesGeo, lineMaterial);
  lines.renderOrder = 1;
  lines.userData.isTechnicalOverlay = true;
  lines.raycast = () => {};
  return lines;
}

export interface SilhouetteOverlayHandle {
  render: (
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.Camera,
    prepareMask: () => void,
    restoreMask: () => void
  ) => void;
  setSize: (cssWidth: number, cssHeight: number, pixelRatio: number) => void;
  dispose: () => void;
}

/**
 * Screen-space circular mask dilation overlay.
 * Produces uniform ink outline thickness around foreground 3D objects
 * regardless of aspect ratio, orthographic zoom, or mesh complexity.
 */
export function createSilhouetteOverlay(
  cssWidth: number,
  cssHeight: number,
  pixelRatio: number,
  widthCssPx = 3.0
): SilhouetteOverlayHandle {
  const bufW = Math.max(1, Math.round(cssWidth * pixelRatio));
  const bufH = Math.max(1, Math.round(cssHeight * pixelRatio));

  const maskTarget = new THREE.WebGLRenderTarget(bufW, bufH, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    depthBuffer: true,
    stencilBuffer: false,
  });

  const maskMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    side: THREE.DoubleSide,
  });

  const quadMaterial = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uMask: { value: maskTarget.texture },
      uResolution: { value: new THREE.Vector2(bufW, bufH) },
      uRadiusPx: { value: widthCssPx * pixelRatio },
      uColor: { value: new THREE.Color(TECHNICAL_PALETTE.outline) },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMask;
      uniform vec2 uResolution;
      uniform float uRadiusPx;
      uniform vec3 uColor;
      varying vec2 vUv;

      void main() {
        float center = texture2D(uMask, vUv).r;
        if (center > 0.5) discard;

        vec2 texel = 1.0 / uResolution;
        float maxSample = 0.0;

        const int OUTER_TAPS = 16;
        for (int i = 0; i < OUTER_TAPS; i++) {
          float angle = float(i) * (6.28318530718 / float(OUTER_TAPS));
          vec2 dir = vec2(cos(angle), sin(angle));
          maxSample = max(maxSample, texture2D(uMask, vUv + dir * uRadiusPx * texel).r);
        }

        const int INNER_TAPS = 8;
        float innerR = uRadiusPx * 0.52;
        for (int i = 0; i < INNER_TAPS; i++) {
          float angle = float(i) * (6.28318530718 / float(INNER_TAPS)) + 0.392699;
          vec2 dir = vec2(cos(angle), sin(angle));
          maxSample = max(maxSample, texture2D(uMask, vUv + dir * innerR * texel).r);
        }

        float alpha = smoothstep(0.18, 0.72, maxSample);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });

  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const quadMesh = new THREE.Mesh(quadGeo, quadMaterial);
  const outlineScene = new THREE.Scene();
  outlineScene.add(quadMesh);
  const outlineCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const prevClearColor = new THREE.Color();

  const render: SilhouetteOverlayHandle['render'] = (
    renderer,
    scene,
    camera,
    prepareMask,
    restoreMask
  ) => {
    const prevAutoClear = renderer.autoClear;
    const prevClearAlpha = renderer.getClearAlpha();
    renderer.getClearColor(prevClearColor);
    const prevBackground = scene.background;
    const prevOverride = scene.overrideMaterial;

    prepareMask();
    scene.background = null;
    scene.overrideMaterial = maskMaterial;
    renderer.setRenderTarget(maskTarget);
    renderer.setClearColor(0x000000, 0);
    renderer.clear(true, true, false);
    renderer.render(scene, camera);

    scene.background = prevBackground;
    scene.overrideMaterial = prevOverride;
    restoreMask();

    renderer.setRenderTarget(null);
    renderer.autoClear = false;
    renderer.render(outlineScene, outlineCamera);
    renderer.autoClear = prevAutoClear;
    renderer.setClearColor(prevClearColor, prevClearAlpha);
  };

  const setSize = (w: number, h: number, dpr: number) => {
    const nextW = Math.max(1, Math.round(w * dpr));
    const nextH = Math.max(1, Math.round(h * dpr));
    maskTarget.setSize(nextW, nextH);
    quadMaterial.uniforms.uResolution.value.set(nextW, nextH);
    quadMaterial.uniforms.uRadiusPx.value = widthCssPx * dpr;
  };

  const dispose = () => {
    maskTarget.dispose();
    maskMaterial.dispose();
    quadGeo.dispose();
    quadMaterial.dispose();
  };

  return { render, setSize, dispose };
}

/**
 * Z-up XY-plane dashed architectural floor grid.
 */
export function createDashedFloorGrid(size: number, divisions: number): THREE.Group {
  const group = new THREE.Group();
  const half = size / 2;
  const step = size / divisions;
  const centerIdx = divisions / 2;

  const majorVerts: number[] = [];
  const minorVerts: number[] = [];

  for (let i = 0; i <= divisions; i++) {
    const coord = -half + i * step;
    const target = i === centerIdx ? majorVerts : minorVerts;
    target.push(-half, coord, 0, half, coord, 0);
    target.push(coord, -half, 0, coord, half, 0);
  }

  const addDashedLayer = (verts: number[], color: number, opacity: number) => {
    if (verts.length === 0) return;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    const mat = new THREE.LineDashedMaterial({
      color,
      dashSize: 0.012,
      gapSize: 0.009,
      transparent: true,
      opacity,
    });
    const lines = new THREE.LineSegments(geo, mat);
    lines.computeLineDistances();
    group.add(lines);
  };

  addDashedLayer(minorVerts, TECHNICAL_PALETTE.gridMinor, 0.7);
  addDashedLayer(majorVerts, TECHNICAL_PALETTE.gridMajor, 0.85);
  return group;
}
