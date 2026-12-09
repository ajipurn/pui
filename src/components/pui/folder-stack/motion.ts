import { useEffect, useState } from "react";

/** A spring's natural frequency (rad/s) and damping ratio. */
export interface SpringConfig {
  omega: number;
  zeta: number;
}

/**
 * Springs fitted to per-frame traces of the original. FAN raises the files into the hand and moves them on hover;
 * TUCK puts them back into the folder; MORPH flies a file to and from the preview; FLAP and BACK open the folder.
 * All are critically damped: the traces show no overshoot.
 */
export const FAN: SpringConfig = { omega: 14.6, zeta: 1 };
export const TUCK: SpringConfig = { omega: 17.8, zeta: 1 };
export const MORPH: SpringConfig = { omega: 17.3, zeta: 1 };
export const FLAP: SpringConfig = { omega: 17.6, zeta: 1 };
export const BACK: SpringConfig = { omega: 25.3, zeta: 1 };

/**
 * Rest thresholds, as Motion picks them: a move of under 5 units settles to within 0.005, a longer one to within 0.5,
 * and then snaps to its target. Units are px, degrees or scale, per second for speed.
 */
const restFor = (travel: number) => (Math.abs(travel) < 5 ? { delta: 0.005, speed: 0.01 } : { delta: 0.5, speed: 2 });

export class Spring {
  v = 0;
  target: number;
  private rest = restFor(0);
  constructor(
    public x: number,
    public config: SpringConfig,
  ) {
    this.target = x;
  }
  set(target: number, config: SpringConfig) {
    if (target !== this.target) this.rest = restFor(target - this.x);
    this.target = target;
    this.config = config;
  }
  snap(to = this.target) {
    this.x = this.target = to;
    this.v = 0;
  }
  /** The closed-form solution, so the motion is exact at any frame rate. A long frame is capped at 64 ms. */
  step(dt: number) {
    const { omega: w, zeta: z } = this.config;
    const t = Math.min(dt, 0.064);
    const x0 = this.x - this.target;
    const v0 = this.v;
    let x: number;
    let v: number;
    if (z === 1) {
      const e = Math.exp(-w * t);
      const b = v0 + w * x0;
      x = (x0 + b * t) * e;
      v = (v0 - w * b * t) * e;
    } else if (z < 1) {
      const wd = w * Math.sqrt(1 - z * z);
      const e = Math.exp(-z * w * t);
      const cos = Math.cos(wd * t);
      const sin = Math.sin(wd * t);
      const b = (v0 + z * w * x0) / wd;
      x = e * (x0 * cos + b * sin);
      v = -z * w * x + e * (-x0 * wd * sin + b * wd * cos);
    } else {
      const s = w * Math.sqrt(z * z - 1);
      const r1 = -z * w + s;
      const r2 = -z * w - s;
      const c2 = (v0 - r1 * x0) / (r2 - r1);
      const c1 = x0 - c2;
      x = c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
      v = c1 * r1 * Math.exp(r1 * t) + c2 * r2 * Math.exp(r2 * t);
    }
    this.x = this.target + x;
    this.v = v;
    if (this.resting) this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) <= this.rest.delta && Math.abs(this.v) <= this.rest.speed;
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

/** The scrim and preview fades: the site's quint ease-out in, an expo ease-in out. */
export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export const EASE_IN = "cubic-bezier(0.7, 0, 0.84, 0)";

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
