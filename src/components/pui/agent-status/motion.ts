import { useEffect, useRef, useState } from "react";

const DT = 1 / 240;

/**
 * Two critically damped springs, fitted to the original: the morph spring (ω 26.5 rad/s) carries the pill's width
 * between activities, the smooth spring (ω 17.4 rad/s) opens and closes the panel.
 */
export const MORPH = 26.5;
export const SMOOTH = 17.4;

export class Spring {
  v = 0;
  target: number;
  constructor(
    public x: number,
    public omega: number,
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
  get running() {
    return this.raf !== 0;
  }
  kick() {
    if (this.raf) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.run);
  }
  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
  private run = () => {
    const now = performance.now();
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

export interface SwapItem<T> {
  id: number;
  key: string;
  value: T;
  phase: "rest" | "enter" | "exit";
}

/**
 * Keeps the outgoing value mounted while it leaves. A new key enters while the previous one exits; the same key
 * with a new value updates in place. Exiting items keep the value they showed when they left and call `drop` when
 * their animation ends. Reduced motion swaps at once.
 */
export function useSwap<T>(key: string, value: T, reduced: boolean) {
  const [items, setItems] = useState<SwapItem<T>[]>(() => [{ id: 0, key, value, phase: "rest" }]);
  const previous = useRef(value);
  const current = items[items.length - 1];
  if (current.key !== key) {
    const next: SwapItem<T> = { id: current.id + 1, key, value, phase: reduced ? "rest" : "enter" };
    const leaving = items.filter((i) => i.phase !== "exit").map((i) => ({ ...i, value: i === current ? previous.current : i.value, phase: "exit" as const }));
    setItems(reduced ? [next] : [...leaving, next]);
  }
  previous.current = value;
  const drop = (id: number) => setItems((all) => all.filter((i) => i.id !== id));
  return { items: items.map((i) => (i === current && current.key === key ? { ...i, value } : i)), drop };
}
