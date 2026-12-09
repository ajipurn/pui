/**
 * The effect as functions of its progress T (0 to 1). A swallow plays T forward; a release plays the same path
 * backwards. Sizes are CSS px; multiply by the device pixel ratio for the canvas. Curves fitted to the original's
 * per-frame uniforms.
 */

/** Length of a swallow in seconds; the release runs a little faster. */
export const DURATION = 1.3;
export const RELEASE_SPEED = 1 / 0.92;

/** Radius of the hole's core once open, before it grows while eating. */
const CORE = 6.5;
/** The core grows by this much while the items fall in. */
const GROWTH = 0.35;
/** Einstein ring radius relative to the core. */
const LENS = 3.4;
/** Final radius of the shockwave ring. */
const WAVE = 90;
/** Spin of the logarithmic spiral the targets fall along (the mesh turns 0.55 × this many radians per e-fold of radius). */
export const SPIN = 1.6;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** easeOutBack: opens with a slight overshoot. */
function backOut(p: number) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * (p - 1) ** 3 + c1 * (p - 1) ** 2;
}

export interface HoleState {
  core: number;
  lens: number;
  wave: number;
  waveAlpha: number;
}

/** Opens with an overshoot (T 0 to 0.16), grows while eating (0.2 to 0.8), collapses (0.82 to 0.92), then one soft shockwave (0.88 to 1). */
export function holeAt(t: number): HoleState {
  const open = t <= 0 ? 0 : t < 0.16 ? backOut(t / 0.16) : 1;
  const grow = 1 + GROWTH * clamp01((t - 0.2) / 0.6);
  const collapse = 1 - clamp01((t - 0.82) / 0.1) ** 4;
  const core = CORE * open * grow * collapse;
  const s = clamp01((t - 0.88) / 0.12);
  return {
    core,
    lens: LENS * core,
    wave: s > 0 ? WAVE * (1 - (1 - s) ** 3) : 0,
    waveAlpha: s > 0 ? (1 - s) ** 2 : 0,
  };
}
