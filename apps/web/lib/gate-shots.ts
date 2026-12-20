import shots from "./gate-shots.json";

export type GateShot = { src: string; name: string; w: number; h: number };

/** Trimmed component cards for the moving wall in the Get Pro popup; made by scripts/gate-shots.py. */
export function gateShots(): GateShot[] {
  return shots as GateShot[];
}
