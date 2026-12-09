import * as THREE from 'three';

export interface StageInteractionCallbacks {
  onStatusMessage: (message: string) => void;
  onToggleEdges: () => void;
  onTogglePause: (paused: boolean) => void;
}

export interface IsometricModelHandle {
  group: THREE.Group;
  interactables: THREE.Object3D[];
  setHovered: (object: THREE.Object3D | null) => void;
  onPointerDown: (object: THREE.Object3D) => void;
  onPointerUp: () => void;
  setEdgesVisible: (visible: boolean) => void;
  setMotionPaused: (paused: boolean) => void;
  triggerAction?: () => void;
  update: (dt: number, elapsed: number, motionPaused: boolean) => void;
  dispose: () => void;
}

export interface IsometricModelModule {
  id: string;
  name: string;
  subtitle: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  orthoHalfHeight: number;
  load: (
    gradientMap: THREE.DataTexture,
    callbacks: StageInteractionCallbacks
  ) => Promise<IsometricModelHandle>;
}
