import * as THREE from 'three';

export interface FactoryCallbacks {
  onStatus: (message: string) => void;
  onBoxCountChange: (count: number) => void;
  onTurboChange: (turbo: boolean) => void;
  onPauseChange: (paused: boolean) => void;
}

export interface AutomationFloorHandle {
  spawnBox: () => void;
  triggerRobotFreestyle: () => void;
  setTurbo: (turbo: boolean) => void;
  setPaused: (paused: boolean) => void;
  dispose: () => void;
}

interface ConveyorBox {
  mesh: THREE.Mesh;
  progress: number; // 0..1 along belt
  counted: boolean;
  laneOffset: number;
}

interface RobotWaypoint {
  j1: number;
  j2: number;
  j3: number;
  j4: number;
  hold: number;
}

const FREESTYLE_SEQUENCE: RobotWaypoint[] = [
  { j1: -55, j2: 26, j3: 22, j4: 45, hold: 0.22 },
  { j1: -10, j2: -8, j3: 8, j4: -35, hold: 0.16 },
  { j1: 42, j2: 30, j3: 18, j4: 90, hold: 0.24 },
  { j1: 68, j2: 6, j3: -12, j4: -60, hold: 0.18 },
  { j1: 18, j2: 28, j3: 26, j4: 120, hold: 0.2 },
  { j1: -34, j2: -4, j3: -8, j4: -15, hold: 0.16 },
  { j1: -72, j2: 22, j3: 16, j4: 75, hold: 0.22 },
  { j1: 8, j2: 14, j3: 4, j4: 0, hold: 0.16 },
];

function createSoftToonGradient(): THREE.DataTexture {
  const data = new Uint8Array([
    198, 206, 218, 255,
    228, 234, 242, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Mounts a lightweight, edgeless, fixed top-left isometric 3D industrial automation
 * factory floor behind the foreground pixel PORTFOLIO poster.
 *
 * - Camera is locked at the top-left ViewCube corner (no orbit/rotation).
 * - Zero edge/outline passes for clean modern studio rendering and 60fps performance.
 * - Includes fast freestyle robot arm, moving belt conveyor with travelling boxes,
 *   sensor archway, stacked pallets, PLC cabinet, HMI stand, Andon tower light,
 *   and interactive 3-button control station.
 */
export function mountAutomationFloor(
  container: HTMLElement,
  initialPaused: boolean,
  callbacks: FactoryCallbacks
): AutomationFloorHandle {
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const initW = Math.max(container.clientWidth, 320);
  const initH = Math.max(container.clientHeight, 320);

  renderer.setPixelRatio(dpr);
  renderer.setSize(initW, initH);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Fixed Top-Left Isometric Cube Corner Orthographic Camera (no OrbitControls)
  const ORTHO_HALF_H = 0.92;
  const aspect = initW / initH;
  const camera = new THREE.OrthographicCamera(
    -ORTHO_HALF_H * aspect,
    ORTHO_HALF_H * aspect,
    ORTHO_HALF_H,
    -ORTHO_HALF_H,
    0.1,
    25
  );
  camera.up.set(0, 0, 1);
  // Top-left-front corner of the cube looking down diagonally onto the automation cell
  camera.position.set(-2.3, -2.3, 1.95);
  camera.lookAt(0.05, 0.08, 0.14);

  // Clean studio lighting for crisp edgeless isometric depth
  const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.18);
  hemi.position.set(0, 0, 4);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffffff, 0.95);
  keyLight.position.set(-1.6, -2.4, 3.6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(512, 512);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 10;
  const s = 1.65;
  keyLight.shadow.camera.left = -s;
  keyLight.shadow.camera.right = s;
  keyLight.shadow.camera.top = s;
  keyLight.shadow.camera.bottom = -s;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.42);
  fillLight.position.set(2.4, 1.8, 1.8);
  scene.add(fillLight);

  const grad = track(createSoftToonGradient());
  const mat = (hex: number) =>
    track(
      new THREE.MeshToonMaterial({
        color: hex,
        gradientMap: grad,
      })
    );

  const whiteMat = mat(0xffffff);
  const lightGreyMat = mat(0xe2e8f0);
  const midSlateMat = mat(0x94a3b8);
  const darkSlateMat = mat(0x334155);
  const inkMat = mat(0x0f172a);
  const cobaltMat = mat(0x2f4ce6);
  const brightCobaltMat = mat(0x4b6bfb);
  const orangeMat = mat(0xea580c);
  const cardboardMat = mat(0xd4a373);
  const woodPalletMat = mat(0xb08968);
  const beltMat = mat(0x1e293b);
  const greenLampMat = mat(0x16a34a);
  const amberLampMat = mat(0xf59e0b);
  const redLampMat = mat(0xdc2626);
  const dimLampMat = mat(0x475569);

  // Soft shadow floor + subtle raised factory tile platform
  const shadowFloor = new THREE.Mesh(
    track(new THREE.PlaneGeometry(5, 5)),
    track(new THREE.ShadowMaterial({ opacity: 0.1 }))
  );
  shadowFloor.receiveShadow = true;
  shadowFloor.position.z = -0.002;
  scene.add(shadowFloor);

  const cellBase = new THREE.Mesh(track(new THREE.BoxGeometry(2.35, 1.75, 0.036)), lightGreyMat);
  cellBase.position.set(0.05, 0.05, -0.018);
  cellBase.receiveShadow = true;
  scene.add(cellBase);

  // Floor cable trunking lines connecting PLC -> Robot -> Conveyor
  const trunk1 = new THREE.Mesh(track(new THREE.BoxGeometry(0.95, 0.045, 0.014)), darkSlateMat);
  trunk1.position.set(-0.22, 0.34, 0.007);
  scene.add(trunk1);

  const trunk2 = new THREE.Mesh(track(new THREE.BoxGeometry(0.045, 0.65, 0.014)), darkSlateMat);
  trunk2.position.set(-0.68, 0.04, 0.007);
  scene.add(trunk2);

  const interactables: THREE.Object3D[] = [];
  const tagInteract = (obj: THREE.Object3D, action: string) => {
    obj.traverse((c) => {
      c.userData.factoryAction = action;
      if (c instanceof THREE.Mesh) interactables.push(c);
    });
  };

  const addBox = (
    parent: THREE.Object3D,
    w: number,
    d: number,
    h: number,
    material: THREE.Material,
    x: number,
    y: number,
    z: number
  ) => {
    const mesh = new THREE.Mesh(track(new THREE.BoxGeometry(w, d, h)), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // =========================================================================
  // 1. BELT CONVEYOR LINE (running along X from -1.05 to +1.15 at Y = -0.24)
  // =========================================================================
  const conveyorGroup = new THREE.Group();
  conveyorGroup.position.set(0.05, -0.24, 0);
  scene.add(conveyorGroup);

  const beltLength = 2.15;
  const beltWidth = 0.3;
  const beltTopZ = 0.16;

  // Support legs
  for (const lx of [-0.9, -0.3, 0.3, 0.9]) {
    addBox(conveyorGroup, 0.04, 0.04, beltTopZ - 0.02, darkSlateMat, lx, -0.12, (beltTopZ - 0.02) / 2);
    addBox(conveyorGroup, 0.04, 0.04, beltTopZ - 0.02, darkSlateMat, lx, 0.12, (beltTopZ - 0.02) / 2);
  }
  // Conveyor bed & side rails
  addBox(conveyorGroup, beltLength, beltWidth, 0.045, midSlateMat, 0, 0, beltTopZ - 0.022);
  addBox(conveyorGroup, beltLength + 0.02, 0.022, 0.068, whiteMat, 0, -beltWidth / 2 - 0.01, beltTopZ - 0.006);
  addBox(conveyorGroup, beltLength + 0.02, 0.022, 0.068, whiteMat, 0, beltWidth / 2 + 0.01, beltTopZ - 0.006);
  // Belt surface
  addBox(conveyorGroup, beltLength - 0.02, beltWidth - 0.02, 0.01, beltMat, 0, 0, beltTopZ + 0.004);

  // Moving slats along belt
  const slatCount = 16;
  const slats: THREE.Mesh[] = [];
  const slatGeo = track(new THREE.BoxGeometry(0.018, beltWidth - 0.04, 0.005));
  for (let i = 0; i < slatCount; i++) {
    const slat = new THREE.Mesh(slatGeo, darkSlateMat);
    slat.position.set(-beltLength / 2 + (i / slatCount) * beltLength, 0, beltTopZ + 0.011);
    conveyorGroup.add(slat);
    slats.push(slat);
  }

  // Side drive motor on conveyor
  const motorGeo = track(new THREE.CylinderGeometry(0.048, 0.048, 0.11, 14));
  const motor = new THREE.Mesh(motorGeo, cobaltMat);
  motor.position.set(-0.76, -0.22, beltTopZ - 0.01);
  motor.castShadow = true;
  conveyorGroup.add(motor);

  tagInteract(conveyorGroup, 'spawn');

  // =========================================================================
  // 2. PHOTOELECTRIC SENSOR ARCHWAY (straddles conveyor at X = +0.26)
  // =========================================================================
  const sensorGroup = new THREE.Group();
  sensorGroup.position.set(0.28, -0.24, 0);
  scene.add(sensorGroup);

  addBox(sensorGroup, 0.055, 0.055, 0.38, darkSlateMat, 0, -0.2, 0.19);
  addBox(sensorGroup, 0.055, 0.055, 0.38, darkSlateMat, 0, 0.2, 0.19);
  addBox(sensorGroup, 0.075, 0.46, 0.055, whiteMat, 0, 0, 0.38);
  const sensorBeacon = addBox(sensorGroup, 0.05, 0.14, 0.026, dimLampMat, 0, 0, 0.42);

  // =========================================================================
  // 3. TRAVELLING CONVEYOR BOXES (Safety Orange, Cardboard, Cobalt, White)
  // =========================================================================
  const boxPalette = [orangeMat, cardboardMat, brightCobaltMat, whiteMat];
  const conveyorBoxes: ConveyorBox[] = [];
  let boxCounter = 0;

  const createParcel = (initialProgress: number) => {
    const matChoice = boxPalette[Math.floor(Math.random() * boxPalette.length)];
    const w = 0.11 + Math.random() * 0.05;
    const d = 0.1 + Math.random() * 0.05;
    const h = 0.08 + Math.random() * 0.055;
    const mesh = new THREE.Mesh(track(new THREE.BoxGeometry(w, d, h)), matChoice);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const laneOffset = (Math.random() - 0.5) * 0.06;
    mesh.position.set(
      -beltLength / 2 + initialProgress * beltLength,
      laneOffset,
      beltTopZ + 0.012 + h / 2
    );
    mesh.userData.factoryAction = 'spawn';
    conveyorGroup.add(mesh);
    interactables.push(mesh);
    conveyorBoxes.push({
      mesh,
      progress: initialProgress,
      counted: initialProgress > 0.62,
      laneOffset,
    });
  };

  [0.08, 0.28, 0.5, 0.72, 0.9].forEach((p) => createParcel(p));

  // =========================================================================
  // 4. HIGH-SPEED FREESTYLE ROBOT ARM (center of automation floor)
  // =========================================================================
  const robotRoot = new THREE.Group();
  robotRoot.position.set(-0.18, 0.28, 0);
  robotRoot.rotation.z = -0.35;
  scene.add(robotRoot);

  // Pedestal riser + Base
  addBox(robotRoot, 0.26, 0.26, 0.08, darkSlateMat, 0, 0, 0.04);
  addBox(robotRoot, 0.22, 0.22, 0.11, whiteMat, 0, 0, 0.135);
  addBox(robotRoot, 0.2, 0.2, 0.015, lightGreyMat, 0, 0, 0.195);
  addBox(robotRoot, 0.01, 0.13, 0.012, brightCobaltMat, 0.11, 0, 0.175);

  const j1Pivot = new THREE.Group();
  j1Pivot.position.set(0, 0, 0.205);
  robotRoot.add(j1Pivot);

  const turretDrumGeo = track(new THREE.CylinderGeometry(0.075, 0.08, 0.05, 18));
  turretDrumGeo.rotateX(Math.PI / 2);
  const turretDrum = new THREE.Mesh(turretDrumGeo, lightGreyMat);
  turretDrum.position.set(0, 0, 0.025);
  turretDrum.castShadow = true;
  j1Pivot.add(turretDrum);

  addBox(j1Pivot, 0.125, 0.11, 0.09, whiteMat, -0.01, 0, 0.078);
  const shoulderCylGeo = track(new THREE.CylinderGeometry(0.036, 0.036, 0.13, 14));
  const shoulderCyl = new THREE.Mesh(shoulderCylGeo, darkSlateMat);
  shoulderCyl.position.set(0.018, 0, 0.105);
  shoulderCyl.castShadow = true;
  j1Pivot.add(shoulderCyl);

  const j2Pivot = new THREE.Group();
  j2Pivot.position.set(0.018, 0, 0.105);
  j1Pivot.add(j2Pivot);

  addBox(j2Pivot, 0.052, 0.068, 0.24, whiteMat, -0.016, 0, 0.12);
  addBox(j2Pivot, 0.022, 0.034, 0.24, darkSlateMat, 0.028, 0, 0.12);

  const elbowCoupler = new THREE.Group();
  elbowCoupler.position.set(0, 0, 0.24);
  j2Pivot.add(elbowCoupler);

  addBox(elbowCoupler, 0.085, 0.078, 0.056, lightGreyMat, 0.008, 0, 0.005);
  const elbowPinGeo = track(new THREE.CylinderGeometry(0.026, 0.026, 0.095, 14));
  const elbowPin = new THREE.Mesh(elbowPinGeo, cobaltMat);
  elbowPin.castShadow = true;
  elbowCoupler.add(elbowPin);

  const j3Pivot = new THREE.Group();
  j3Pivot.position.set(0.012, 0, 0.015);
  elbowCoupler.add(j3Pivot);

  addBox(j3Pivot, 0.23, 0.062, 0.05, whiteMat, 0.115, 0, 0.012);
  addBox(j3Pivot, 0.23, 0.026, 0.02, darkSlateMat, 0.115, 0, -0.022);

  const wristPivot = new THREE.Group();
  wristPivot.position.set(0.23, 0, 0);
  j3Pivot.add(wristPivot);

  addBox(wristPivot, 0.068, 0.058, 0.082, whiteMat, 0.02, 0, -0.008);
  addBox(wristPivot, 0.072, 0.062, 0.016, orangeMat, 0.02, 0, 0.04);

  const j4Pivot = new THREE.Group();
  j4Pivot.position.set(0.03, 0, -0.05);
  wristPivot.add(j4Pivot);

  const flangeGeo = track(new THREE.CylinderGeometry(0.015, 0.015, 0.055, 12));
  flangeGeo.rotateX(Math.PI / 2);
  const flange = new THREE.Mesh(flangeGeo, inkMat);
  flange.position.set(0, 0, -0.022);
  j4Pivot.add(flange);
  addBox(j4Pivot, 0.042, 0.042, 0.022, cobaltMat, 0, 0, -0.055);

  tagInteract(robotRoot, 'freestyle');

  // =========================================================================
  // 5. STACKED PALLETS & INDUSTRIAL BOXES (Left & Right Staging Zones)
  // =========================================================================
  const buildPalletStack = (x: number, y: number, rotZ: number) => {
    const pGroup = new THREE.Group();
    pGroup.position.set(x, y, 0);
    pGroup.rotation.z = rotZ;
    scene.add(pGroup);

    // Slatted wooden pallet
    addBox(pGroup, 0.38, 0.34, 0.022, woodPalletMat, 0, 0, 0.038);
    for (const py of [-0.13, 0, 0.13]) {
      addBox(pGroup, 0.38, 0.045, 0.032, woodPalletMat, 0, py, 0.016);
    }

    // Stacked crates
    addBox(pGroup, 0.16, 0.15, 0.14, cardboardMat, -0.085, -0.07, 0.12);
    addBox(pGroup, 0.16, 0.14, 0.12, orangeMat, 0.085, -0.07, 0.11);
    addBox(pGroup, 0.17, 0.15, 0.16, whiteMat, -0.075, 0.085, 0.13);
    addBox(pGroup, 0.14, 0.14, 0.11, cobaltMat, 0.09, 0.08, 0.105);
    addBox(pGroup, 0.15, 0.14, 0.11, cardboardMat, -0.03, 0.01, 0.255);
    return pGroup;
  };

  buildPalletStack(0.54, 0.36, 0.12);
  buildPalletStack(-0.78, -0.66, -0.08);

  // =========================================================================
  // 6. PLC ELECTRICAL CABINET + HMI PEDESTAL + ANDON STACK LIGHT
  // =========================================================================
  const plcGroup = new THREE.Group();
  plcGroup.position.set(-0.78, 0.44, 0);
  scene.add(plcGroup);

  addBox(plcGroup, 0.28, 0.22, 0.52, whiteMat, 0, 0, 0.26);
  addBox(plcGroup, 0.3, 0.24, 0.03, darkSlateMat, 0, 0, 0.015);
  addBox(plcGroup, 0.29, 0.23, 0.025, lightGreyMat, 0, 0, 0.53);
  // Front HMI screen embedded on cabinet
  addBox(plcGroup, 0.14, 0.016, 0.1, inkMat, 0, -0.112, 0.38);
  addBox(plcGroup, 0.115, 0.018, 0.078, brightCobaltMat, 0, -0.114, 0.38);
  // Selector switch & status indicator
  addBox(plcGroup, 0.03, 0.018, 0.03, orangeMat, 0.08, -0.112, 0.27);

  // Andon Signal Tower Light on top of PLC Cabinet
  const poleGeo = track(new THREE.CylinderGeometry(0.01, 0.01, 0.18, 10));
  poleGeo.rotateX(Math.PI / 2);
  const pole = new THREE.Mesh(poleGeo, darkSlateMat);
  pole.position.set(0.08, 0.04, 0.62);
  plcGroup.add(pole);

  const lampGeo = track(new THREE.CylinderGeometry(0.024, 0.024, 0.035, 12));
  lampGeo.rotateX(Math.PI / 2);
  const lampGreen = new THREE.Mesh(lampGeo, greenLampMat);
  lampGreen.position.set(0.08, 0.04, 0.72);
  const lampAmber = new THREE.Mesh(lampGeo, dimLampMat);
  lampAmber.position.set(0.08, 0.04, 0.758);
  const lampRed = new THREE.Mesh(lampGeo, dimLampMat);
  lampRed.position.set(0.08, 0.04, 0.796);
  plcGroup.add(lampGreen, lampAmber, lampRed);

  // Operator HMI Pedestal Stand
  const hmiStand = new THREE.Group();
  hmiStand.position.set(0.95, 0.22, 0);
  scene.add(hmiStand);
  addBox(hmiStand, 0.16, 0.16, 0.02, darkSlateMat, 0, 0, 0.01);
  addBox(hmiStand, 0.035, 0.035, 0.36, midSlateMat, 0, 0, 0.19);
  const hmiHead = addBox(hmiStand, 0.2, 0.032, 0.14, inkMat, 0, 0, 0.39);
  hmiHead.rotation.x = 0.42;
  hmiHead.rotation.z = -0.5;
  const hmiDisplay = addBox(hmiStand, 0.165, 0.036, 0.108, brightCobaltMat, 0, 0, 0.39);
  hmiDisplay.rotation.x = 0.42;
  hmiDisplay.rotation.z = -0.5;

  // =========================================================================
  // 7. INTERACTIVE 3-BUTTON CONTROL STATION (Front-right staging corner)
  // =========================================================================
  const ctrlBox = new THREE.Group();
  ctrlBox.position.set(0.52, -0.68, 0);
  ctrlBox.rotation.z = 0.22;
  scene.add(ctrlBox);

  addBox(ctrlBox, 0.22, 0.11, 0.045, darkSlateMat, 0, 0, 0.0225);
  addBox(ctrlBox, 0.225, 0.115, 0.045, whiteMat, 0, 0, 0.0675);

  const btnGeo = track(new THREE.CylinderGeometry(0.02, 0.022, 0.022, 16));
  btnGeo.rotateX(Math.PI / 2);

  const btnSpawn = new THREE.Mesh(btnGeo, cobaltMat);
  btnSpawn.position.set(-0.065, 0, 0.098);
  btnSpawn.userData.factoryAction = 'spawn';
  ctrlBox.add(btnSpawn);

  const btnTurbo = new THREE.Mesh(btnGeo, orangeMat);
  btnTurbo.position.set(0, 0, 0.098);
  btnTurbo.userData.factoryAction = 'turbo';
  ctrlBox.add(btnTurbo);

  const btnStop = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.028, 0.022, 0.03, 16)).rotateX(Math.PI / 2),
    redLampMat
  );
  btnStop.position.set(0.068, 0, 0.104);
  btnStop.userData.factoryAction = 'pause';
  ctrlBox.add(btnStop);

  interactables.push(btnSpawn, btnTurbo, btnStop);

  // =========================================================================
  // ANIMATION & INTERACTION STATE
  // =========================================================================
  let paused = initialPaused;
  let turbo = false;
  let wpIdx = 0;
  let holdTimer = 0;
  let sensorFlashTimer = 0;

  const cur = { j1: 0, j2: 12, j3: 10, j4: 0 };

  const syncLamps = () => {
    lampGreen.material = !paused && !turbo ? greenLampMat : dimLampMat;
    lampAmber.material = !paused && turbo ? amberLampMat : dimLampMat;
    lampRed.material = paused ? redLampMat : dimLampMat;
  };
  syncLamps();

  const applyJoints = () => {
    const j1Rad = THREE.MathUtils.degToRad(cur.j1);
    const j2Rad = THREE.MathUtils.degToRad(cur.j2) - 0.28;
    const j3Rad = THREE.MathUtils.degToRad(cur.j3);
    const j4Rad = THREE.MathUtils.degToRad(cur.j4);

    j1Pivot.rotation.z = j1Rad;
    j2Pivot.rotation.y = j2Rad;
    elbowCoupler.rotation.y = -j2Rad;
    j3Pivot.rotation.y = j3Rad;
    wristPivot.rotation.y = -j3Rad;
    j4Pivot.rotation.z = j4Rad;
  };
  applyJoints();

  const spawnBox = () => {
    if (conveyorBoxes.length >= 10) {
      const oldest = conveyorBoxes.shift();
      if (oldest) {
        conveyorGroup.remove(oldest.mesh);
        oldest.mesh.geometry.dispose();
      }
    }
    createParcel(0.02);
    callbacks.onStatus('Parcel spawned onto conveyor belt');
  };

  const triggerRobotFreestyle = () => {
    if (paused) {
      paused = false;
      callbacks.onPauseChange(false);
      syncLamps();
    }
    wpIdx = (wpIdx + 2) % FREESTYLE_SEQUENCE.length;
    holdTimer = 0;
    callbacks.onStatus('Robot freestyle sequence triggered');
  };

  const setTurbo = (nextTurbo: boolean) => {
    turbo = nextTurbo;
    callbacks.onTurboChange(turbo);
    syncLamps();
    callbacks.onStatus(turbo ? 'Turbo speed: 1.8x active' : 'Normal factory speed');
  };

  const setPaused = (nextPaused: boolean) => {
    paused = nextPaused;
    callbacks.onPauseChange(paused);
    syncLamps();
    callbacks.onStatus(paused ? 'E-Stop active: automation paused' : 'Automation running');
  };

  // Pointer click interaction (zero camera rotation!)
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  const getHitAction = (e: PointerEvent): string | null => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(interactables, false);
    if (hits.length === 0) return null;
    return (hits[0].object.userData?.factoryAction as string | undefined) ?? null;
  };

  const onPointerMove = (e: PointerEvent) => {
    const action = getHitAction(e);
    renderer.domElement.style.cursor = action ? 'pointer' : 'default';
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const action = getHitAction(e);
    if (action === 'spawn') spawnBox();
    else if (action === 'freestyle') triggerRobotFreestyle();
    else if (action === 'turbo') setTurbo(!turbo);
    else if (action === 'pause') setPaused(!paused);
  };

  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerdown', onPointerDown);

  const resizeObserver = new ResizeObserver((entries) => {
    const entry = entries[0];
    if (!entry) return;
    const w = Math.max(1, Math.floor(entry.contentRect.width));
    const h = Math.max(1, Math.floor(entry.contentRect.height));
    const nextAspect = w / h;
    camera.left = -ORTHO_HALF_H * nextAspect;
    camera.right = ORTHO_HALF_H * nextAspect;
    camera.top = ORTHO_HALF_H;
    camera.bottom = -ORTHO_HALF_H;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  resizeObserver.observe(container);

  const clock = new THREE.Clock();
  let rafId = 0;
  let slatPhase = 0;

  const animate = () => {
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);

    if (!paused) {
      const speedMult = turbo ? 1.85 : 1.0;

      // 1. Fast Freestyle Robot Kinematics
      const target = FREESTYLE_SEQUENCE[wpIdx];
      const lerpFactor = Math.min(1, dt * 8.5 * speedMult);
      cur.j1 += (target.j1 - cur.j1) * lerpFactor;
      cur.j2 += (target.j2 - cur.j2) * lerpFactor;
      cur.j3 += (target.j3 - cur.j3) * lerpFactor;
      cur.j4 += (target.j4 - cur.j4) * lerpFactor;
      applyJoints();

      const err =
        Math.abs(target.j1 - cur.j1) +
        Math.abs(target.j2 - cur.j2) +
        Math.abs(target.j3 - cur.j3);
      if (err < 2.2) {
        holdTimer += dt * speedMult;
        if (holdTimer >= target.hold) {
          holdTimer = 0;
          wpIdx = (wpIdx + 1) % FREESTYLE_SEQUENCE.length;
        }
      }

      // 2. Conveyor Belt Slats
      const beltSpeed = 0.22 * speedMult;
      slatPhase = (slatPhase + dt * beltSpeed * slatCount) % 1;
      for (let i = 0; i < slatCount; i++) {
        const t = ((i + slatPhase) / slatCount) % 1;
        slats[i].position.x = -beltLength / 2 + t * beltLength;
      }

      // 3. Travelling Conveyor Boxes + Sensor Gate Trigger
      for (const item of conveyorBoxes) {
        item.progress += dt * beltSpeed;
        if (item.progress >= 1) {
          item.progress -= 1;
          item.counted = false;
        }
        item.mesh.position.x = -beltLength / 2 + item.progress * beltLength;
        if (!item.counted && item.progress >= 0.59 && item.progress <= 0.65) {
          item.counted = true;
          boxCounter += 1;
          sensorFlashTimer = 0.22;
          callbacks.onBoxCountChange(boxCounter);
        }
      }

      if (sensorFlashTimer > 0) {
        sensorFlashTimer -= dt;
        sensorBeacon.material = sensorFlashTimer > 0 ? brightCobaltMat : dimLampMat;
      }
    }

    renderer.render(scene, camera);
  };
  animate();

  return {
    spawnBox,
    triggerRobotFreestyle,
    setTurbo,
    setPaused,
    dispose: () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
