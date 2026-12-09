import { useEffect, useState } from "react";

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

/**
 * A mass-1 spring solved in closed form, so it can be retargeted mid-flight without losing velocity. Like Motion,
 * small moves (under 5px) settle to a finer threshold than large ones.
 */
export class Spring {
  v = 0;
  target: number;
  private restDelta = 0.5;
  private restSpeed = 2;
  constructor(
    public x: number,
    private readonly k: number,
    private readonly c: number,
  ) {
    this.target = x;
  }
  snap(to = this.target) {
    this.x = this.target = to;
    this.v = 0;
  }
  retarget(to: number) {
    const fine = Math.abs(to - this.x) < 5;
    this.restDelta = fine ? 0.005 : 0.5;
    this.restSpeed = fine ? 0.01 : 2;
    this.target = to;
  }
  step(dt: number) {
    const w0 = Math.sqrt(this.k);
    const z = this.c / (2 * w0);
    const x0 = this.x - this.target;
    const v0 = this.v;
    let x: number;
    let v: number;
    if (z < 1) {
      const wd = w0 * Math.sqrt(1 - z * z);
      const e = Math.exp(-z * w0 * dt);
      const b = (v0 + z * w0 * x0) / wd;
      const cos = Math.cos(wd * dt);
      const sin = Math.sin(wd * dt);
      x = e * (x0 * cos + b * sin);
      v = e * (-z * w0 * (x0 * cos + b * sin) + wd * (b * cos - x0 * sin));
    } else if (z === 1) {
      const e = Math.exp(-w0 * dt);
      const b = v0 + w0 * x0;
      x = e * (x0 + b * dt);
      v = e * (b - w0 * (x0 + b * dt));
    } else {
      const root = w0 * Math.sqrt(z * z - 1);
      const r1 = -z * w0 + root;
      const r2 = -z * w0 - root;
      const c2 = (v0 - r1 * x0) / (r2 - r1);
      const c1 = x0 - c2;
      x = c1 * Math.exp(r1 * dt) + c2 * Math.exp(r2 * dt);
      v = c1 * r1 * Math.exp(r1 * dt) + c2 * r2 * Math.exp(r2 * dt);
    }
    this.x = this.target + x;
    this.v = v;
    if (Math.abs(x) < this.restDelta && Math.abs(v) < this.restSpeed) this.snap();
  }
}

/** A requestAnimationFrame loop, fed the frame time, that runs while `frame` returns true. */
export class Ticker {
  private raf = 0;
  constructor(private readonly frame: (now: number) => boolean) {}
  kick() {
    if (!this.raf) this.raf = requestAnimationFrame(this.run);
  }
  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
  private run = (now: number) => {
    this.raf = 0;
    if (this.frame(now)) this.raf = requestAnimationFrame(this.run);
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
