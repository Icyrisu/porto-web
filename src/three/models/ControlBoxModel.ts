import * as THREE from 'three';
import {
  createEdgeOverlay,
  createTechnicalMaterial,
  TECHNICAL_PALETTE,
} from '../technicalStyle';

export type ControlButtonId = 'cycle' | 'edges' | 'estop';

export interface ControlBoxCallbacks {
  onCyclePose?: () => void;
  onToggleEdges?: () => void;
  onEstopToggle?: (latched: boolean) => void;
}

export interface ControlBoxHandle {
  group: THREE.Group;
  interactables: THREE.Object3D[];
  setHovered: (id: ControlButtonId | null) => void;
  pressButton: (id: ControlButtonId) => void;
  releaseMomentary: () => void;
  setEstopLatched: (latched: boolean) => void;
  setEdgesVisible: (visible: boolean) => void;
  update: (dt: number) => void;
  dispose: () => void;
}

function createCobaltMushroomTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#4B6BFB';
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = 'rgba(11, 18, 32, 0.25)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(128, 128, 108, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 6;
    for (let i = 0; i < 3; i++) {
      const startAngle = (i * 2 * Math.PI) / 3 + 0.35;
      const endAngle = startAngle + 1.15;
      const r = 72;
      ctx.beginPath();
      ctx.arc(128, 128, r, startAngle, endAngle);
      ctx.stroke();

      const ax = 128 + r * Math.cos(endAngle);
      const ay = 128 + r * Math.sin(endAngle);
      const tangent = endAngle + Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(ax + 12 * Math.cos(tangent), ay + 12 * Math.sin(tangent));
      ctx.lineTo(
        ax - 8 * Math.cos(tangent) + 7 * Math.cos(endAngle),
        ay - 8 * Math.sin(tangent) + 7 * Math.sin(endAngle)
      );
      ctx.lineTo(
        ax - 8 * Math.cos(tangent) - 7 * Math.cos(endAngle),
        ay - 8 * Math.sin(tangent) - 7 * Math.sin(endAngle)
      );
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Interactive 3D industrial 3-button control box (Z-up meters) styled in
 * technical line-art with cobalt-blue caps matching the portfolio identity.
 */
export function createControlBoxModel(
  gradientMap: THREE.DataTexture,
  callbacks: ControlBoxCallbacks = {}
): ControlBoxHandle {
  const group = new THREE.Group();
  group.position.set(0.24, 0.16, 0);
  group.rotation.z = -0.35;

  const disposables: Array<{ dispose: () => void }> = [];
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

  const lidMat = track(createTechnicalMaterial('white', gradientMap));
  const baseMat = track(createTechnicalMaterial('accent', gradientMap));
  const metalMat = track(createTechnicalMaterial('dark', gradientMap));
  const screwMat = track(createTechnicalMaterial('belt', gradientMap));
  const cobaltMat = track(createTechnicalMaterial('cobalt', gradientMap));
  const estopTopTex = track(createCobaltMushroomTexture());
  const estopTopMat = track(
    createTechnicalMaterial('white', gradientMap, { map: estopTopTex })
  );
  const hoverRingMat = track(
    new THREE.MeshBasicMaterial({
      color: TECHNICAL_PALETTE.outline,
    })
  );

  const edgeOverlays: THREE.LineSegments[] = [];
  const attachEdges = (mesh: THREE.Mesh, threshold = 25) => {
    const edges = createEdgeOverlay(mesh.geometry, edgeLineMat, threshold);
    track(edges.geometry);
    mesh.add(edges);
    edgeOverlays.push(edges);
  };

  const boxDepthX = 0.074;
  const boxWidthY = 0.156;
  const lowerH = 0.032;
  const upperH = 0.032;
  const topZ = lowerH + upperH;

  const lowerGeo = track(new THREE.BoxGeometry(boxDepthX - 0.002, boxWidthY - 0.002, lowerH));
  const lowerMesh = new THREE.Mesh(lowerGeo, baseMat);
  lowerMesh.position.set(0, 0, lowerH / 2);
  lowerMesh.castShadow = true;
  lowerMesh.receiveShadow = true;
  attachEdges(lowerMesh);
  group.add(lowerMesh);

  const upperGeo = track(new THREE.BoxGeometry(boxDepthX, boxWidthY, upperH));
  const upperMesh = new THREE.Mesh(upperGeo, lidMat);
  upperMesh.position.set(0, 0, lowerH + upperH / 2);
  upperMesh.castShadow = true;
  upperMesh.receiveShadow = true;
  attachEdges(upperMesh);
  group.add(upperMesh);

  const seamGeo = track(new THREE.BoxGeometry(boxDepthX + 0.001, boxWidthY + 0.001, 0.0018));
  const seamMesh = new THREE.Mesh(seamGeo, screwMat);
  seamMesh.position.set(0, 0, lowerH);
  group.add(seamMesh);

  const screwGeo = track(new THREE.CylinderGeometry(0.003, 0.003, 0.0016, 14));
  screwGeo.rotateX(Math.PI / 2);
  const sx = boxDepthX / 2 - 0.0075;
  const sy = boxWidthY / 2 - 0.0075;
  for (const dx of [-sx, sx]) {
    for (const dy of [-sy, sy]) {
      const screw = new THREE.Mesh(screwGeo, screwMat);
      screw.position.set(dx, dy, topZ + 0.0004);
      group.add(screw);
    }
  }

  const interactables: THREE.Object3D[] = [];
  const hoverRings: Record<ControlButtonId, THREE.Mesh> = {} as Record<
    ControlButtonId,
    THREE.Mesh
  >;

  const tagButton = (obj: THREE.Object3D, id: ControlButtonId) => {
    obj.userData.controlButtonId = id;
    obj.traverse((child) => {
      child.userData.controlButtonId = id;
    });
  };

  const makeMomentaryButton = (id: 'cycle' | 'edges', yPos: number) => {
    const btnRoot = new THREE.Group();
    btnRoot.position.set(0, yPos, topZ);
    group.add(btnRoot);

    const bezelGeo = track(new THREE.CylinderGeometry(0.015, 0.016, 0.011, 24));
    bezelGeo.rotateX(Math.PI / 2);
    const bezel = new THREE.Mesh(bezelGeo, metalMat);
    bezel.position.set(0, 0, 0.0055);
    bezel.castShadow = true;
    attachEdges(bezel);
    btnRoot.add(bezel);

    const plunger = new THREE.Group();
    const capGeo = track(new THREE.CylinderGeometry(0.012, 0.0124, 0.0095, 24));
    capGeo.rotateX(Math.PI / 2);
    const cap = new THREE.Mesh(capGeo, cobaltMat);
    cap.position.set(0, 0, 0.0118);
    cap.castShadow = true;
    attachEdges(cap);
    plunger.add(cap);
    btnRoot.add(plunger);

    const ringGeo = track(new THREE.TorusGeometry(0.0165, 0.0016, 10, 32));
    const ring = new THREE.Mesh(ringGeo, hoverRingMat);
    ring.position.set(0, 0, 0.0125);
    ring.visible = false;
    btnRoot.add(ring);
    hoverRings[id] = ring;

    tagButton(btnRoot, id);
    interactables.push(bezel, cap);
    return plunger;
  };

  const cyclePlunger = makeMomentaryButton('cycle', -0.044);
  const edgesPlunger = makeMomentaryButton('edges', 0.0);

  // Mushroom Latching E-Stop / Pause Button
  const estopRoot = new THREE.Group();
  estopRoot.position.set(0, 0.044, topZ);
  group.add(estopRoot);

  const estopCollarGeo = track(new THREE.CylinderGeometry(0.015, 0.0165, 0.012, 24));
  estopCollarGeo.rotateX(Math.PI / 2);
  const estopCollar = new THREE.Mesh(estopCollarGeo, metalMat);
  estopCollar.position.set(0, 0, 0.006);
  estopCollar.castShadow = true;
  attachEdges(estopCollar);
  estopRoot.add(estopCollar);

  const estopPlunger = new THREE.Group();

  const stemGeo = track(new THREE.CylinderGeometry(0.0125, 0.0125, 0.018, 24));
  stemGeo.rotateX(Math.PI / 2);
  const stem = new THREE.Mesh(stemGeo, cobaltMat);
  stem.position.set(0, 0, 0.017);
  stem.castShadow = true;
  estopPlunger.add(stem);

  const headGeo = track(new THREE.CylinderGeometry(0.02, 0.018, 0.01, 28));
  headGeo.rotateX(Math.PI / 2);
  const head = new THREE.Mesh(headGeo, [cobaltMat, estopTopMat, cobaltMat]);
  head.position.set(0, 0, 0.029);
  head.castShadow = true;
  attachEdges(head);
  estopPlunger.add(head);

  const estopRingGeo = track(new THREE.TorusGeometry(0.0215, 0.0017, 10, 36));
  const estopRing = new THREE.Mesh(estopRingGeo, hoverRingMat);
  estopRing.position.set(0, 0, 0.033);
  estopRing.visible = false;
  estopPlunger.add(estopRing);
  hoverRings.estop = estopRing;

  estopRoot.add(estopPlunger);
  tagButton(estopRoot, 'estop');
  interactables.push(estopCollar, stem, head);

  let cyclePressed = false;
  let edgesPressed = false;
  let estopLatched = false;

  let cycleOffset = 0;
  let edgesOffset = 0;
  let estopOffset = 0;
  let estopTwist = 0;

  const setHovered = (id: ControlButtonId | null) => {
    hoverRings.cycle.visible = id === 'cycle';
    hoverRings.edges.visible = id === 'edges';
    hoverRings.estop.visible = id === 'estop';
  };

  const pressButton = (id: ControlButtonId) => {
    if (id === 'cycle') {
      cyclePressed = true;
      callbacks.onCyclePose?.();
    } else if (id === 'edges') {
      edgesPressed = true;
      callbacks.onToggleEdges?.();
    } else if (id === 'estop') {
      estopLatched = !estopLatched;
      callbacks.onEstopToggle?.(estopLatched);
    }
  };

  const releaseMomentary = () => {
    cyclePressed = false;
    edgesPressed = false;
  };

  const setEstopLatched = (latched: boolean) => {
    estopLatched = latched;
  };

  const setEdgesVisible = (visible: boolean) => {
    for (const edge of edgeOverlays) {
      edge.visible = visible;
    }
  };

  const update = (dt: number) => {
    const speed = Math.min(1, dt * 20);
    const targetCycle = cyclePressed ? -0.0045 : 0;
    const targetEdges = edgesPressed ? -0.0045 : 0;
    const targetEstop = estopLatched ? -0.0085 : 0;
    const targetTwist = estopLatched ? -0.35 : 0;

    cycleOffset += (targetCycle - cycleOffset) * speed;
    edgesOffset += (targetEdges - edgesOffset) * speed;
    estopOffset += (targetEstop - estopOffset) * speed;
    estopTwist += (targetTwist - estopTwist) * speed;

    cyclePlunger.position.z = cycleOffset;
    edgesPlunger.position.z = edgesOffset;
    estopPlunger.position.z = estopOffset;
    estopPlunger.rotation.z = estopTwist;
  };

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
  };

  return {
    group,
    interactables,
    setHovered,
    pressButton,
    releaseMomentary,
    setEstopLatched,
    setEdgesVisible,
    update,
    dispose,
  };
}
