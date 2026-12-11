/**
 * Critically damped springs, fitted to per-frame traces of the original. MORPH (ω 17.45 rad/s) moves the lens,
 * opens labels and glides the segmented control; SNAP (ω 26.2 rad/s) leans the lens and presses it. While the lens
 * is dragged its leading edge follows the pointer on DRAG_LEAD and its trailing edge on DRAG_TRAIL; once thrown, the
 * trailing edge settles on THROWN_TRAIL.
 */
export const MORPH = 17.45;
export const SNAP = 26.2;
export const DRAG_LEAD = 58;
export const DRAG_TRAIL = 23;
export const THROWN_TRAIL = 14;

/** The morph spring as a CSS easing over 550 ms, for WAAPI fades. */
export const MORPH_EASING = (() => {
  const steps = 40;
  const points: string[] = [];
  for (let k = 0; k <= steps; k++) {
    const t = (0.55 * k) / steps;
    const x = MORPH * t;
    points.push(`${(1 - Math.exp(-x) * (1 + x)).toFixed(4)} ${((100 * k) / steps).toFixed(2)}%`);
  }
  points[steps] = "1 100%";
  return `linear(${points.join(", ")})`;
})();

