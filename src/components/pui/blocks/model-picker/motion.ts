import { useEffect, useState } from "react";

/** The snappy spring of the highlight and the pill width, fitted to the original: settles in about 0.25 s. */
export const SNAPPY = { omega: 23.5, zeta: 0.94 };
/** The softer spring of the menu height between phone pages. */
export const SOFT = { omega: 18, zeta: 1 };

/** A damped spring stepped at a fixed 240 Hz, so it moves the same at any frame rate. */
export class Spring {
  v = 0;
  target: number;
  private readonly omega: number;
  private readonly zeta: number;
  constructor(
    public x: number,
    { omega, zeta }: { omega: number; zeta: number },
    private readonly eps = 0.01,
  ) {
    this.target = x;
    this.omega = omega;
    this.zeta = zeta;
  }
  snap(to = this.target) {
    this.x = this.target = to;
    this.v = 0;
  }
  step(dt: number) {
    const k = this.omega * this.omega;
    const c = 2 * this.zeta * this.omega;
    for (let left = Math.min(dt, 0.064); left > 1e-9; left -= 1 / 240) {
      const h = Math.min(1 / 240, left);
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

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => typeof matchMedia === "function" && matchMedia(query).matches);
  useEffect(() => {
    const list = matchMedia(query);
    const sync = () => setMatches(list.matches);
    sync();
    list.addEventListener("change", sync);
    return () => list.removeEventListener("change", sync);
  }, [query]);
  return matches;
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
