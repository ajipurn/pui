import { useEffect, useState } from "react";

const DT = 1 / 240;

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

export class Spring {
  v = 0;
  target: number;
  config: SpringConfig;
  constructor(
    public x: number,
    config: SpringConfig,
    private readonly eps = 0.0005,
  ) {
    this.target = x;
    this.config = config;
  }
  set(target: number, config: SpringConfig) {
    this.target = target;
    this.config = config;
  }
  snap(to = this.target) {
    this.x = this.target = to;
    this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(dt: number) {
    const { omega, zeta } = this.config;
    const k = omega * omega;
    const c = 2 * zeta * omega;
    for (let left = Math.min(dt, 0.064); left > 1e-9; left -= DT) {
      const h = Math.min(DT, left);
      this.v += (-k * (this.x - this.target) - c * this.v) * h;
      this.x += this.v * h;
    }
    if (this.resting) this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}

/** A requestAnimationFrame loop that runs while `frame` returns true. */
export class Ticker {
  private raf = 0;
  private last = 0;
  constructor(private readonly frame: (dt: number, now: number) => boolean) {}
  kick() {
    if (this.raf) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.run);
  }
  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
  private run = (now: number) => {
    const dt = Math.max(0, (now - this.last) / 1000);
    this.last = now;
    this.raf = 0;
    if (this.frame(dt, now)) this.raf = requestAnimationFrame(this.run);
  };
}

const REDUCE = "(prefers-reduced-motion: reduce)";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof matchMedia === "function" && matchMedia(REDUCE).matches);
  useEffect(() => {
    const query = matchMedia(REDUCE);
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduced;
}
