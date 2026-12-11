import { useEffect, useRef, useState } from "react";

const DT = 1 / 240;

/** Critically damped, by angular frequency: the smooth spring (heights, the Production marker), the
 * highlight spring (tabs and segmented controls) and the fast one (label widths). */
export const SMOOTH = 17.5;
export const FAST = 25;

/** A critically damped spring stepped at a fixed 240 Hz, so it moves the same at any frame rate. */
export class Spring {
  v = 0;
  target: number;
  constructor(
    public x: number,
    private readonly omega = SMOOTH,
    private readonly eps = 0.01,
  ) {
    this.target = x;
  }
  snap(to = this.target) {
    this.x = this.target = to;
    this.v = 0;
  }
  step(dt: number) {
    const k = this.omega * this.omega;
    const c = 2 * this.omega;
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

/** One spring per value, written to the DOM on every frame by `write`. */
export function useSprings(count: number, omega: number, write: (x: number[]) => void) {
  const ref = useRef<{ springs: Spring[]; ticker: Ticker } | null>(null);
  const writer = useRef(write);
  writer.current = write;
  if (!ref.current) {
    const springs = Array.from({ length: count }, () => new Spring(0, omega, 0.01));
    const ticker = new Ticker((dt) => {
      for (const s of springs) s.step(dt);
      writer.current(springs.map((s) => s.x));
      return !springs.every((s) => s.resting);
    });
    ref.current = { springs, ticker };
  }
  useEffect(() => () => ref.current?.ticker.stop(), []);
  const s = ref.current;
  return {
    /** Moves to `to`, or jumps there when `animate` is false. */
    set(to: number[], animate: boolean) {
      to.forEach((v, i) => (animate ? (s.springs[i].target = v) : s.springs[i].snap(v)));
      if (animate) s.ticker.kick();
      else {
        s.ticker.stop();
        writer.current(s.springs.map((sp) => sp.x));
      }
    },
    get value() {
      return s.springs.map((sp) => sp.x);
    },
    get target() {
      return s.springs.map((sp) => sp.target);
    },
  };
}
