export type Ease = (t: number) => number;

/** A CSS cubic-bezier as a function of progress, solved by bisection. */
export function bezier(x1: number, y1: number, x2: number, y2: number): Ease {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sx = (s: number) => ((ax * s + bx) * s + cx) * s;
  const sy = (s: number) => ((ay * s + by) * s + cy) * s;
  return (t) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      if (sx(mid) < t) lo = mid;
      else hi = mid;
    }
    return sy((lo + hi) / 2);
  };
}

/** Fitted to the original's per-frame traces. */
export const EASE_OUT = bezier(0, 0, 0.58, 1);
export const EASE_KICK = bezier(0.22, 1, 0.36, 1);
export const EASE_FADE = bezier(0.5, 1, 0.89, 1);
export const EASE_PRESS = bezier(0.32, 0.72, 0, 1);

/** Critically damped spring from `from` to 0 with no initial velocity, sampled at t seconds. */
export function settle(from: number, omega: number, t: number) {
  if (t <= 0) return from;
  const wt = omega * t;
  return from * (1 + wt) * Math.exp(-wt);
}

