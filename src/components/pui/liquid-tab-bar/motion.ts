import { useEffect, useState } from "react";

const DT = 1 / 240;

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

export class Spring {
  v = 0;
  target: number;
  constructor(
    public x: number,
    public omega: number,
    private readonly eps = 0.001,
  ) {
    this.target = x;
  }
  snap(to = this.target) {
    this.x = this.target = to;
    this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(dt: number, omega = this.omega) {
    const k = omega * omega;
    const c = 2 * omega;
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
  constructor(private readonly frame: (dt: number) => boolean) {}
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
    if (this.frame(dt)) this.raf = requestAnimationFrame(this.run);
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
