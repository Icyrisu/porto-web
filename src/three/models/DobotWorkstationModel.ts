import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import {
  createEdgeOverlay,
  createTechnicalMaterial,
  TECHNICAL_PALETTE,
  TechnicalMaterialRole,
} from '../technicalStyle';
import { ControlButtonId, createControlBoxModel } from './ControlBoxModel';
import { IsometricModelHandle, IsometricModelModule, StageInteractionCallbacks } from './types';

function centerObjectInPlace(obj: THREE.Object3D): THREE.Box3 {
  const box = new THREE.Box3().setFromObject(obj);
  const center = new THREE.Vector3();
  box.getCenter(center);
  obj.position.sub(center);
  return box;
}

function stripBaseBrandingTriangles(geometry: THREE.BufferGeometry): void {
  const posAttr = geometry.getAttribute('position');
  const idxAttr = geometry.getIndex();
  if (!posAttr || !idxAttr) return;

  const kept: number[] = [];
  for (let i = 0; i < idxAttr.count; i += 3) {
    const a = idxAttr.getX(i);
    const b = idxAttr.getX(i + 1);
    const c = idxAttr.getX(i + 2);
    const cx = (posAttr.getX(a) + posAttr.getX(b) + posAttr.getX(c)) / 3;
    const cy = (posAttr.getY(a) + posAttr.getY(b) + posAttr.getY(c)) / 3;
    const cz = (posAttr.getZ(a) + posAttr.getZ(b) + posAttr.getZ(c)) / 3;
    if (cx <= 220.0 || (cy > -195.0 && cz < -79.8)) continue;
    kept.push(a, b, c);
  }
  geometry.setIndex(kept);
}

function classifyRole(mat: THREE.MeshStandardMaterial, partIndex: number): TechnicalMaterialRole {
  const name = (mat.name || '').toLowerCase();
  const col = mat.color;
  if (
    (partIndex === 2 && name.includes('ux-plastic')) ||
    name.includes('05:54:48:48') ||
    (col && col.r < 0.22 && col.g < 0.22 && col.b < 0.22)
  ) {
    return 'dark';
  }
  if (
    name.includes('aluminum rough #7') ||
    name.includes('aluminum rough #5') ||
    name.includes('aluminum rough #4')
  ) {
    return 'white';
  }
  if (col && col.r < 0.78 && col.g < 0.78 && col.b < 0.78) {
    return 'accent';
  }
  return 'white';
}

const DEMO_POSES: Array<{ name: string; j1: number; j2: number; j3: number; j4: number }> = [
  { name: 'Pick & Place Ready', j1: 18, j2: 12, j3: 24, j4: 0 },
  { name: 'Inspection Sweep', j1: -26, j2: 24, j3: 10, j4: 35 },
  { name: 'Palletizing Reach', j1: 36, j2: 32, j3: 4, j4: -25 },
  { name: 'Home Calibration', j1: 0, j2: 5, j3: 18, j4: 0 },
];

export const DobotWorkstationModel: IsometricModelModule = {
  id: 'dobot-workstation',
  name: 'DOBOT MG400 & Control Box',
  subtitle: '4-Axis Desktop Industrial Arm + Interactive 3-Button Station',
  cameraPosition: [0.68, -0.68, 0.52],
  cameraTarget: [0.06, 0.04, 0.16],
  orthoHalfHeight: 0.34,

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

    // Load 5-part Draco GLB DOBOT MG400
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    const loadPart = (idx: number): Promise<THREE.Group> =>
      new Promise((resolve, reject) => {
        gltfLoader.load(
          `/models/mg400_glb/${idx}Draco.glb`,
          (gltf) => resolve(gltf.scene),
          undefined,
          (err) => reject(err)
        );
      });

    const [j1Mesh, j2Mesh, j3Mesh, j4Mesh, j5Mesh] = await Promise.all([
      loadPart(1),
      loadPart(2),
      loadPart(3),
      loadPart(4),
      loadPart(5),
    ]);
    dracoLoader.dispose();

    const applyTechnicalToPart = (part: THREE.Object3D, partIndex: number) => {
      part.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const srcMat = child.material as THREE.MeshStandardMaterial | undefined;
        if (srcMat) {
          const name = (srcMat.name || '').toLowerCase();
          const col = srcMat.color;
          const isLedRing =
            partIndex === 1 &&
            (name.includes('09:0:255:255') || (col && col.b > 0.8 && col.g > 0.5 && col.r < 0.25));
          const isBlueBranding = !isLedRing && col && col.b > 0.45 && col.r < 0.25;

          if (partIndex === 1 && isBlueBranding) {
            stripBaseBrandingTriangles(child.geometry);
          }

          const role: TechnicalMaterialRole = isLedRing
            ? 'cobalt'
            : classifyRole(srcMat, partIndex);
          srcMat.dispose();
          child.material = roleMaterials[role];
        } else {
          child.material = roleMaterials.white;
        }
        child.castShadow = true;
        child.receiveShadow = true;
        track(child.geometry);

        const edges = createEdgeOverlay(child.geometry, edgeLineMat, 26);
        track(edges.geometry);
        child.add(edges);
        edgeOverlays.push(edges);
      });
    };

    applyTechnicalToPart(j1Mesh, 1);
    applyTechnicalToPart(j2Mesh, 2);
    applyTechnicalToPart(j3Mesh, 3);
    applyTechnicalToPart(j4Mesh, 4);
    applyTechnicalToPart(j5Mesh, 5);

    const baseBox = centerObjectInPlace(j1Mesh);
    const baseHalfHeightM = (baseBox.max.y - baseBox.min.y) * 0.5 * 0.001;

    const robotRoot = new THREE.Group();
    robotRoot.scale.set(0.001, 0.001, 0.001);
    robotRoot.rotation.order = 'ZYX';
    robotRoot.rotation.set(Math.PI / 2, 0, Math.PI * 0.88);
    robotRoot.position.set(-0.08, -0.02, baseHalfHeightM);

    const axisHelp1 = new THREE.Object3D();
    axisHelp1.add(j1Mesh);
    robotRoot.add(axisHelp1);

    const axisHelp2 = new THREE.Object3D();
    j2Mesh.position.set(-139.05, -56.5, 209.1);
    axisHelp1.add(axisHelp2);
    axisHelp2.add(j2Mesh);

    const axisHelp3 = new THREE.Object3D();
    axisHelp3.position.set(-43.64, 171.5, 0);
    axisHelp3.rotation.z = (-45 * Math.PI) / 180;
    axisHelp2.add(axisHelp3);

    const j3Holder = new THREE.Group();
    j3Holder.position.set(-95.41, -228.0, 209.1);
    j3Holder.add(j3Mesh);
    axisHelp3.add(j3Holder);

    const elbowCoupler = new THREE.Object3D();
    elbowCoupler.position.set(-123.74, 123.74, 0);
    elbowCoupler.rotation.z = (45 * Math.PI) / 180;
    axisHelp3.add(elbowCoupler);

    const axisHelp4 = new THREE.Object3D();
    axisHelp4.rotation.z = (-45 * Math.PI) / 180;
    elbowCoupler.add(axisHelp4);

    const j4Holder = new THREE.Group();
    j4Holder.position.set(28.33, -351.74, 209.1);
    j4Holder.add(j4Mesh);
    axisHelp4.add(j4Holder);

    const axisHelp6 = new THREE.Object3D();
    axisHelp6.position.set(-123.74, -123.74, 0);
    axisHelp6.rotation.z = (45 * Math.PI) / 180;
    axisHelp4.add(axisHelp6);

    const j5Holder = new THREE.Group();
    j5Holder.position.set(152.07, -228.0, 209.1);
    j5Holder.add(j5Mesh);
    axisHelp6.add(j5Holder);

    rootGroup.add(robotRoot);

    const applyJoints = (j1Deg: number, j2Deg: number, j3Deg: number) => {
      const j1Rad = THREE.MathUtils.degToRad(j1Deg);
      const j2Rad = THREE.MathUtils.degToRad(j2Deg);
      const j3Rad = THREE.MathUtils.degToRad(j3Deg);

      axisHelp2.rotation.y = j1Rad;
      axisHelp3.rotation.z = (-45 * Math.PI) / 180 + j2Rad;
      elbowCoupler.rotation.z = (45 * Math.PI) / 180 - j2Rad;
      axisHelp4.rotation.z = (-45 * Math.PI) / 180 - j3Rad;
      axisHelp6.rotation.z = (45 * Math.PI) / 180 + j3Rad;
    };

    applyJoints(currentPose.j1, currentPose.j2, currentPose.j3);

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
          applyJoints(currentPose.j1, currentPose.j2, currentPose.j3);
        }
      },
      dispose: () => {
        controlBox.dispose();
        disposables.forEach((d) => d.dispose());
      },
    };
  },
};
