import { DobotWorkstationModel } from './DobotWorkstationModel';
import { IsometricModelModule } from './types';

/**
 * Central registry for isometric 3D technical models displayed in the hero stage.
 * Add new hardware modules (PLC cabinet, ESP32 node, HMI panel, smart building diorama)
 * here so they automatically inherit cel-shading, crease lines, and silhouette outlines.
 */
export const MODEL_REGISTRY: IsometricModelModule[] = [
  DobotWorkstationModel,
];
