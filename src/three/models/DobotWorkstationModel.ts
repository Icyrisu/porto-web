import * as THREE from 'three';
import {
  createEdgeOverlay,
  createTechnicalMaterial,
  TECHNICAL_PALETTE,
  TechnicalMaterialRole,
} from '../technicalStyle';
import { ControlButtonId, createControlBoxModel } from './ControlBoxModel';
import { IsometricModelHandle, IsometricModelModule, StageInteractionCallbacks } from './types';

const DEMO_POSES: Array<{ name: string; j1: number; j2: number; j3: number; j4: number }> = [
  { name: 'Pick & Place Ready', j1: 16, j2: 10, j3: 14, j4: 0 },
  { name: 'Inspection Sweep', j1: -28, j2: 20, j3: 6, j4: 40 },
  { name: 'Palletizing Reach', j1: 34, j2: 28, j3: -4, j4: -30 },
  { name: 'Home Calibration', j1: 0, j2: 4, j3: 10, j4: 0 },
];

/**
 * Lightweight procedural DOBOT MG400 + Interactive 3-Button Control Box.
 * Uses clean low-poly primitives (< 1,500 triangles total) with 3-step toon
 * shading and crisp CAD edge overlays for instant load and 60fps performance.
 */
export const DobotWorkstationModel: IsometricModelModule = {
  id: 'dobot-workstation',
  name: 'DOBOT MG400 & Control Box',
  subtitle: '4-Axis Desktop Industrial Arm + Interactive 3-Button Station',
  cameraPosition: [0.76, -0.76, 0.58],
  cameraTarget: [0.05, 0.03, 0.2],
  orthoHalfHeight: 0.41,

  async load(
    gradientMap: THREE.DataTexture,
    callbacks: StageInteractionCallbacks
  ): Promise<IsometricModelHandle> {
    const rootGroup = new THREE.Group();
    const disposables: Array<{ dispose: () => void }> = [];
    const edgeOverlays: THREE.LineSegments[] = [];

    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const edgeLineMat = track(
      new THREE.LineBasicMaterial({
        color: TECHNICAL_PALETTE.edgeLine,
        transparent: true,
        opacity: TECHNICAL_PALETTE.edgeOpacity,
      })
    );

    const roleMaterials: Record<TechnicalMaterialRole, THREE.MeshToonMaterial> = {
      white: track(createTechnicalMaterial('white', gradientMap)),
      accent: track(createTechnicalMaterial('accent', gradientMap)),
      dark: track(createTechnicalMaterial('dark', gradientMap)),
      belt: track(createTechnicalMaterial('belt', gradientMap)),
      cobalt: track(createTechnicalMaterial('cobalt', gradientMap)),
    };

    const makePart = (
      geo: THREE.BufferGeometry,
      role: TechnicalMaterialRole,
      edgeThreshold = 24
    ): THREE.Mesh => {
      track(geo);
      const mesh = new THREE.Mesh(geo, roleMaterials[role]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const edges = createEdgeOverlay(geo, edgeLineMat, edgeThreshold);
      track(edges.geometry);
      mesh.add(edges);
      edgeOverlays.push(edges);
      return mesh;
    };

    let poseIndex = 0;
    let targetPose = { ...DEMO_POSES[0] };
    const currentPose = { ...DEMO_POSES[0] };

    const controlBox = createControlBoxModel(gradientMap, {
      onCyclePose: () => {
        poseIndex = (poseIndex + 1) % DEMO_POSES.length;
        targetPose = { ...DEMO_POSES[poseIndex] };
        callbacks.onStatusMessage(`Pose: ${DEMO_POSES[poseIndex].name}`);
      },
      onToggleEdges: () => {
        callbacks.onToggleEdges();
      },
      onEstopToggle: (latched) => {
        callbacks.onTogglePause(latched);
        callbacks.onStatusMessage(
          latched ? 'E-Stop latched: motion paused' : 'E-Stop released: motion active'
        );
      },
    });
    rootGroup.add(controlBox.group);

    // -------------------------------------------------------------------------
    // Lightweight Procedural DOBOT MG400 (Z-up meters)
    // -------------------------------------------------------------------------
    const robotRoot = new THREE.Group();
    robotRoot.position.set(-0.09, -0.02, 0);
    robotRoot.rotation.z = -0.32;
    rootGroup.add(robotRoot);

    // 1. Base Unit (plinth + main housing + cobalt status strip)
    const basePlinth = makePart(new THREE.BoxGeometry(0.186, 0.186, 0.014), 'dark');
    basePlinth.position.set(0, 0, 0.007);
    robotRoot.add(basePlinth);

    const baseBody = makePart(new THREE.BoxGeometry(0.19, 0.19, 0.088), 'white');
    baseBody.position.set(0, 0, 0.014 + 0.044);
    robotRoot.add(baseBody);

    const baseTopCap = makePart(new THREE.BoxGeometry(0.178, 0.178, 0.01), 'accent');
    baseTopCap.position.set(0, 0, 0.107);
    robotRoot.add(baseTopCap);

    // Front cobalt LED indicator bar
    const ledBar = makePart(new THREE.BoxGeometry(0.006, 0.11, 0.007), 'cobalt');
    ledBar.position.set(0.094, 0, 0.094);
    robotRoot.add(ledBar);

    // 2. J1 Rotating Turret
    const j1Pivot = new THREE.Group();
    j1Pivot.position.set(0, 0, 0.112);
    robotRoot.add(j1Pivot);

    const turretDrumGeo = new THREE.CylinderGeometry(0.062, 0.066, 0.042, 20);
    turretDrumGeo.rotateX(Math.PI / 2);
    const turretDrum = makePart(turretDrumGeo, 'accent');
    turretDrum.position.set(0, 0, 0.021);
    j1Pivot.add(turretDrum);

    const turretBody = makePart(new THREE.BoxGeometry(0.105, 0.092, 0.072), 'white');
    turretBody.position.set(-0.008, 0, 0.062);
    j1Pivot.add(turretBody);

    // Shoulder joint side caps
    const shoulderCapGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.104, 16);
    const shoulderCap = makePart(shoulderCapGeo, 'dark');
    shoulderCap.position.set(0.014, 0, 0.084);
    j1Pivot.add(shoulderCap);

    // 3. J2 Upper Arm (parallel 4-bar silhouette)
    const j2Pivot = new THREE.Group();
    j2Pivot.position.set(0.014, 0, 0.084);
    j1Pivot.add(j2Pivot);

    const upperArmRear = makePart(new THREE.BoxGeometry(0.042, 0.056, 0.175), 'white');
    upperArmRear.position.set(-0.014, 0, 0.0875);
    j2Pivot.add(upperArmRear);

    const upperArmFrontBar = makePart(new THREE.BoxGeometry(0.018, 0.028, 0.175), 'dark');
    upperArmFrontBar.position.set(0.022, 0, 0.0875);
    j2Pivot.add(upperArmFrontBar);

    // 4. Horizontal Elbow Coupler (stays level in world space)
    const elbowCoupler = new THREE.Group();
    elbowCoupler.position.set(0, 0, 0.175);
    j2Pivot.add(elbowCoupler);

    const elbowBlock = makePart(new THREE.BoxGeometry(0.068, 0.064, 0.044), 'accent');
    elbowBlock.position.set(0.005, 0, 0.004);
    elbowCoupler.add(elbowBlock);

    const elbowPinGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.076, 16);
    const elbowPin = makePart(elbowPinGeo, 'dark');
    elbowPin.position.set(0, 0, 0);
    elbowCoupler.add(elbowPin);

    // 5. J3 Forearm
    const j3Pivot = new THREE.Group();
    j3Pivot.position.set(0.01, 0, 0.012);
    elbowCoupler.add(j3Pivot);

    const forearmBody = makePart(new THREE.BoxGeometry(0.175, 0.052, 0.042), 'white');
    forearmBody.position.set(0.0875, 0, 0.01);
    j3Pivot.add(forearmBody);

    const forearmLowerRod = makePart(new THREE.BoxGeometry(0.175, 0.022, 0.016), 'dark');
    forearmLowerRod.position.set(0.0875, 0, -0.018);
    j3Pivot.add(forearmLowerRod);

    // 6. Wrist Carrier (stays vertical in world space) + R-Axis Flange
    const wristPivot = new THREE.Group();
    wristPivot.position.set(0.175, 0, 0);
    j3Pivot.add(wristPivot);

    const wristHousing = makePart(new THREE.BoxGeometry(0.056, 0.048, 0.068), 'white');
    wristHousing.position.set(0.018, 0, -0.006);
    wristPivot.add(wristHousing);

    const wristCap = makePart(new THREE.BoxGeometry(0.058, 0.05, 0.012), 'accent');
    wristCap.position.set(0.018, 0, 0.032);
    wristPivot.add(wristCap);

    const j4Pivot = new THREE.Group();
    j4Pivot.position.set(0.026, 0, -0.04);
    wristPivot.add(j4Pivot);

    const flangeGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.042, 14);
    flangeGeo.rotateX(Math.PI / 2);
    const flangeShaft = makePart(flangeGeo, 'belt');
    flangeShaft.position.set(0, 0, -0.018);
    j4Pivot.add(flangeShaft);

    const toolHead = makePart(new THREE.BoxGeometry(0.028, 0.028, 0.016), 'cobalt');
    toolHead.position.set(0, 0, -0.042);
    j4Pivot.add(toolHead);

    const applyJoints = (j1Deg: number, j2Deg: number, j3Deg: number, j4Deg: number) => {
      const j1Rad = THREE.MathUtils.degToRad(j1Deg);
      const j2Rad = THREE.MathUtils.degToRad(j2Deg) - 0.34;
      const j3Rad = THREE.MathUtils.degToRad(j3Deg);
      const j4Rad = THREE.MathUtils.degToRad(j4Deg);

      j1Pivot.rotation.z = j1Rad;
      j2Pivot.rotation.y = j2Rad;
      elbowCoupler.rotation.y = -j2Rad;
      j3Pivot.rotation.y = j3Rad;
      wristPivot.rotation.y = -j3Rad;
      j4Pivot.rotation.z = j4Rad;
    };

    applyJoints(currentPose.j1, currentPose.j2, currentPose.j3, currentPose.j4);

    return {
      group: rootGroup,
      interactables: controlBox.interactables,
      setHovered: (obj) => {
        const id = (obj?.userData?.controlButtonId as ControlButtonId | undefined) ?? null;
        controlBox.setHovered(id);
      },
      onPointerDown: (obj) => {
        const id = obj?.userData?.controlButtonId as ControlButtonId | undefined;
        if (id) controlBox.pressButton(id);
      },
      onPointerUp: () => {
        controlBox.releaseMomentary();
      },
      setEdgesVisible: (visible) => {
        for (const edge of edgeOverlays) {
          edge.visible = visible;
        }
        controlBox.setEdgesVisible(visible);
      },
      setMotionPaused: (paused) => {
        controlBox.setEstopLatched(paused);
      },
      triggerAction: () => {
        poseIndex = (poseIndex + 1) % DEMO_POSES.length;
        targetPose = { ...DEMO_POSES[poseIndex] };
        callbacks.onStatusMessage(`Pose: ${DEMO_POSES[poseIndex].name}`);
      },
      update: (dt, elapsed, motionPaused) => {
        controlBox.update(dt);
        if (!motionPaused) {
          const lerpRate = Math.min(1, dt * 3.5);
          const gentleSway = Math.sin(elapsed * 0.85) * 6;
          currentPose.j1 += (targetPose.j1 + gentleSway - currentPose.j1) * lerpRate;
          currentPose.j2 += (targetPose.j2 - currentPose.j2) * lerpRate;
          currentPose.j3 += (targetPose.j3 - currentPose.j3) * lerpRate;
          currentPose.j4 += (targetPose.j4 - currentPose.j4) * lerpRate;
          applyJoints(currentPose.j1, currentPose.j2, currentPose.j3, currentPose.j4);
        }
      },
      dispose: () => {
        controlBox.dispose();
        disposables.forEach((d) => d.dispose());
      },
    };
  },
};
