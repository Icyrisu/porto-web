# 3D Isometric Automation Floor Guide (v2 Edgeless Fixed-View)

## 1. Visual & Camera Specification

- **Projection**: `THREE.OrthographicCamera` locked permanently at the **top-left ViewCube corner** (`[-0.86, -0.86, 0.70]` looking at `[0.04, 0.02, 0.14]`). `OrbitControls` is intentionally disabled so the diorama stays framed cleanly behind the foreground pixel `PORTFOLIO` typography.
- **Edgeless Style**: Zero `EdgesGeometry` crease lines and zero outer silhouette post-processing passes. Surfaces rely on clean, high-clarity 3-step toon/lambert shading and soft studio directional lighting, keeping GPU cost minimal and frame rates locked at 60 FPS.
- **Fast Freestyle Robot Motion**: The central 4-axis/6-axis desktop robot arm executes rapid, expressive multi-waypoint motion (`Pick -> Lift -> Fast Sweep -> Inspect -> Sort -> Return`) with snappy easing and a clickable Turbo/Freestyle trigger.

## 2. Connected Factory Diorama Elements

All elements are built from lightweight procedural Three.js primitives (< 2,500 triangles total, zero `.glb` or WASM downloads):
1. **High-Speed Robot Arm** (white/slate housings + cobalt accent wrist & LED bar)
2. **Moving Belt Conveyor** (animated slats carrying Safety Orange & Cardboard boxes continuously across the floor)
3. **Photoelectric Sensor Archway** (spans the conveyor and flashes cobalt/amber as each box breaks the beam)
4. **Andon Signal Tower Light** (3-tier industrial stack light reacting to Run / Turbo / E-Stop states)
5. **Stacked Pallet & Crate Zone** (wooden/grey pallet with stacked industrial boxes next to the robot)
6. **PLC Electrical Cabinet + HMI Operator Pedestal** (linked to the cell by floor cable trunking)
7. **Interactive 3-Button Control Box** (clickable directly in 3D to Spawn Box, toggle Turbo Speed, or latch E-Stop Pause)

## 3. Interactivity Without Orbiting

Visitors interact directly via raycasting on the fixed isometric scene and via the bottom poster controls:
- Click the **Robot Arm** -> immediate rapid freestyle sweep combo
- Click the **Conveyor / Boxes** -> spawn an extra parcel onto the belt
- Click the **Control Box** -> toggle Turbo speed or E-Stop pause
- Respects `prefers-reduced-motion: reduce` (starts paused) and exposes a visible Pause/Resume button (R-39).
