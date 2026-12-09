/**
 * Motion helpers fitted to per-frame traces of the original: a critically damped spring for widths and layout
 * shifts, the same spring as a CSS `linear()` easing for WAAPI enters, and the curves of the short exits.
 */

/** Critically damped spring position from 0 to 1 at time t (s) for natural frequency omega (rad/s). */
const critical = (omega: number, t: number) => 1 - Math.exp(-omega * t) * (1 + omega * t);

/** A critically damped spring sampled into a CSS easing; returns the easing and its settle duration in ms. */
export function springEasing(omega: number): { easing: string; duration: number } {
  let seconds = 0.05;
  while (critical(omega, seconds) < 0.999 && seconds < 3) seconds += 0.01;
  const steps = 40;
  const points: string[] = [];
  for (let k = 0; k <= steps; k++) points.push(`${critical(omega, (seconds * k) / steps).toFixed(4)} ${((100 * k) / steps).toFixed(1)}%`);
  points[steps] = "1 100%";
  return { easing: `linear(${points.join(", ")})`, duration: Math.round(seconds * 1000) };
}

/** An exponential settle with time constant tau (ms) over duration (ms), as a CSS easing. */
export function settleEasing(tau: number, duration: number) {
  const steps = 30;
  const end = 1 - Math.exp(-duration / tau);
  const points: string[] = [];
  for (let k = 0; k <= steps; k++) points.push(`${((1 - Math.exp(-(duration * k) / steps / tau)) / end).toFixed(4)} ${((100 * k) / steps).toFixed(1)}%`);
  return `linear(${points.join(", ")})`;
}

/** Line and status enters: the spring the original settles with (ω ≈ 16 rad/s). */
export const ENTER = springEasing(16);
/** Controls width and transcript layout shifts (ω ≈ 15 to 17.5 rad/s). */
export const WIDTH_OMEGA = 15;
export const LAYOUT = springEasing(17.5);
/** Words settle from blur over about 300 ms with a 40 ms time constant. */
export const WORD = { easing: settleEasing(40, 300), duration: 300 };
/** Short exits. */
export const EXIT = { easing: "cubic-bezier(0.3, 0.7, 0.5, 1)", duration: 110 };

export const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A critically damped spring stepped by frame time, for values written straight to the DOM. */
export class Spring {
  v = 0;
  constructor(
    public x: number,
    public omega: number,
  ) {}
  step(target: number, dt: number) {
    const n = Math.max(1, Math.ceil(dt / (1 / 240)));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      const a = this.omega * this.omega * (target - this.x) - 2 * this.omega * this.v;
      this.v += a * h;
      this.x += this.v * h;
    }
    return Math.abs(target - this.x) < 0.01 && Math.abs(this.v) < 0.01;
  }
}
