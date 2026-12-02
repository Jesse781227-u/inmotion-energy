/** Shared layout of the seabed and the cutaway block beneath it. */
export const SEABED = -60;
/** Front face of the block (z) and its floor (y) */
export const BLOCK_FRONT = 22;
export const BLOCK_FLOOR = -176;
/** Opening cut back from the front face around the well */
export const NOTCH = { x: 4, z: 18, half: 8, depth: 10 };
/** Bottom of the production casing */
export const WELL_FLOOR = -140;

export const seabedHeight = (x: number, z: number) =>
  SEABED + Math.sin(x * 0.13 + z * 0.1) * 0.5 + Math.sin(x * 0.31 - z * 0.22) * 0.25;

/** GLSL twin of seabedHeight, so the face meets the ground exactly. */
export const seabedGlsl = /* glsl */ `
  float seabedHeight(vec2 p) {
    return ${SEABED.toFixed(1)} + sin(p.x * 0.13 + p.y * 0.1) * 0.5 + sin(p.x * 0.31 - p.y * 0.22) * 0.25;
  }
`;
