import { createContext, useContext, useEffect, useState } from "react";

/**
 * A critically damped spring: it settles without overshoot. ω = 25 rad/s settles a transcript or
 * a plan row in roughly 0.3 s.
 */
const OMEGA = 25;
const DT = 1 / 240;

export class Spring {
  v = 0;
  target: number;
  constructor(
    public x: number,
    private readonly eps = 0.3,
  ) {
    this.target = x;
  }
  snap(to = this.target) {
    this.x = this.target = to;
    this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(dt: number) {
    for (let left = Math.min(dt, 0.064); left > 1e-9; left -= DT) {
      const h = Math.min(DT, left);
      this.v += (-OMEGA * OMEGA * (this.x - this.target) - 2 * OMEGA * this.v) * h;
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

export const ReducedMotion = createContext(false);
export const useReduced = () => useContext(ReducedMotion);

export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export const EASE_IN = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * One 10 Hz clock for every elapsed time and countdown on the card. Subscribers write their own
 * text, so ticking never re-renders React.
 */
const clockSubscribers = new Set<(now: number) => void>();
let clockId = 0;

export function onClock(fn: (now: number) => void) {
  clockSubscribers.add(fn);
  fn(performance.now());
  if (!clockId) clockId = window.setInterval(() => clockSubscribers.forEach((f) => f(performance.now())), 50);
  return () => {
    clockSubscribers.delete(fn);
    if (!clockSubscribers.size) {
      clearInterval(clockId);
      clockId = 0;
    }
  };
}
