# 3D Isometric Technical Line-Art Style Guide

This project adopts and modularizes the **Technical Line-Art Isometric** rendering pipeline originally built in `D:\10-Learning\20_REA_Dobot`. All current and future 3D models added to the portfolio must conform to this style so every diorama looks like a unified architectural/engineering illustration.

## 1. Visual Signature

1. **Projection**: `THREE.OrthographicCamera` positioned on a classic isometric diagonal (`Z-up` coordinate system, camera along `[+1, -1, +0.85]` looking at the diorama center) for true parallel lines without perspective distortion.
2. **Surface Shading**: 3-step grayscale cel-shading using `THREE.MeshToonMaterial` with a 3x1 `NearestFilter` `DataTexture` gradient map (`rgb(214,222,232)`, `rgb(238,242,247)`, `rgb(255,255,255)`). No harsh plastic specular highlights.
3. **Material Roles**:
   - `white`: `#FFFFFF` (primary housings, robot covers, enclosures)
   - `accent`: `#DBE2EA` (secondary mechanical plates, joints, trim)
   - `dark`: `#B8C4D0` (structural bases, mounting brackets)
   - `belt`: `#64748B` (cables, belts, rubber feet, screws)
   - `cobalt`: `#4B6BFB` (interactive highlights, indicator caps, portfolio brand accent)
4. **Inner Crease Lines**: `THREE.EdgesGeometry(geometry, 24)` rendered as `THREE.LineSegments` in slate ink (`#64748B`, opacity `0.34`), with `raycast = () => {}` so lines never block pointer clicks.
5. **Uniform Outer Silhouette**: Screen-space 2-pass circular mask dilation shader (`createSilhouetteOverlay`) rendering a crisp, uniform `3.0px` to `3.5px` ink outline (`#0B1220`) around the outer perimeter of all foreground 3D meshes regardless of mesh complexity or zoom level.
6. **Ground Plane**: Subtle dashed architectural floor grid (`createDashedFloorGrid`) plus ultra-soft contact shadow (`opacity: 0.06`).

## 2. Modular Model Registry Architecture

To make adding new 3D models (PLC rack, ESP32 sensor board, HMI panel, smart building module, etc.) effortless, all 3D models implement `IsometricModelModule` in `src/three/models/types.ts` and are registered in `src/three/models/registry.ts`:

```ts
export interface IsometricModelHandle {
  group: THREE.Group;
  interactables: THREE.Object3D[];
  setHovered?: (object: THREE.Object3D | null) => void;
  onPointerDown?: (object: THREE.Object3D) => void;
  onPointerUp?: () => void;
  setEdgesVisible: (visible: boolean) => void;
  update: (dt: number, elapsed: number, motionPaused: boolean) => void;
  dispose: () => void;
}
```

### How to Add a New 3D Model Later
1. Create a new module file in `src/three/models/<ModelName>Model.ts` (either procedural `THREE.BufferGeometry` or `GLTFLoader` + `DRACOLoader` for `.glb` files in `public/models/`).
2. Apply `createTechnicalMaterial(role, gradientMap)` and `createEdgeOverlay(geo, edgeLineMat)` to every mesh so it automatically matches the cel-shading, crease lines, and outer silhouette pass.
3. Register the module entry in `src/three/models/registry.ts` with its `id`, `label`, `category`, `tags`, and `cameraFrustum` framing.
4. The `IsometricStage` viewport automatically exposes it in the model switcher UI and applies the silhouette shader pass around it.

## 3. Initial Diorama (Phase 1)

- **`dobot-workstation`**: Combines a **lightweight procedural DOBOT MG400** 4-axis desktop arm (clean low-poly Three.js primitives, zero heavy CAD mesh downloads or Draco WASM overhead) and the **Interactive 3-Button Industrial Control Box** (cobalt-blue momentary push buttons and latching mushroom E-Stop).
- **Real Interactive Bindings**:
  - **Button 1 (Start/Cycle)**: Triggers/cycles a smooth robot demonstration pose.
  - **Button 2 (Edge Toggle)**: Toggles technical inner crease lines on/off so visitors can inspect the CAD line-art construction.
  - **Mushroom Button (E-Stop / Pause)**: Latches down and pauses/resumes all 3D motion (synchronized with the accessible Pause UI button).
