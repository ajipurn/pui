/** A spring's natural frequency (rad/s) and damping ratio. */
export interface SpringConfig {
  omega: number;
  zeta: number;
}

/**
 * Springs fitted to per-frame traces of the original. OPEN (bounce 0.32) carries bubbles out and lets them settle back
 * to rest size; CLOSE (critically damped) pulls them home; PRESS swells and dips a bubble and REST lets it go; TURN
 * rotates the trigger icon.
 */
export const OPEN: SpringConfig = { omega: 11.4, zeta: 0.68 };
export const CLOSE: SpringConfig = { omega: 16.4, zeta: 1 };
export const PRESS: SpringConfig = { omega: 22.4, zeta: 0.8 };
export const REST: SpringConfig = { omega: 10.5, zeta: 0.66 };
export const TURN: SpringConfig = { omega: 14.8, zeta: 0.75 };

/** The morph spring (ω 17.45 rad/s, critically damped) as a 550 ms CSS easing, for WAAPI enters. */
export const MORPH_EASING = (() => {
  const points: string[] = [];
  for (let k = 0; k <= 40; k++) {
    const x = 17.45 * ((0.55 * k) / 40);
    points.push(`${(1 - Math.exp(-x) * (1 + x)).toFixed(4)} ${((100 * k) / 40).toFixed(2)}%`);
  }
  points[40] = "1 100%";
  return `linear(${points.join(", ")})`;
})();

export const EXPO_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

