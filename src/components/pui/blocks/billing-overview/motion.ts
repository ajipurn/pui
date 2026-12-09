import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/**
 * One spring drives every glide: the regions' heights, the plan and period highlights, the usage fills and the
 * counters. Stiffness 350 and damping 38 (just over critical) were fitted to the original's height and highlight
 * curves; it settles in about 0.6 s without overshoot.
 */
const K = 350;
const C = 38;
const DT = 1 / 240;

export class Spring {
  v = 0;
  target: number;
  constructor(
    public x: number,
    private readonly eps = 0.01,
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
      this.v += (-K * (this.x - this.target) - C * this.v) * h;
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
  private run = (now: number) => {
    const dt = Math.max(0, (now - this.last) / 1000);
    this.last = now;
    this.raf = 0;
    if (this.frame(dt)) this.raf = requestAnimationFrame(this.run);
  };
}

export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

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

/** Latest value in a ref, for callbacks that outlive the render that made them. */
export function useLatest<T>(value: T) {
  const ref = useRef(value);
  ref.current = value;
  return ref;
}

/**
 * Glides an absolutely positioned highlight to the selected child of a track, along x (segmented control) or
 * y (plan list). The first placement and every resize snap; a change of selection springs position and size.
 */
export function useIndicator(
  track: RefObject<HTMLElement | null>,
  indicator: RefObject<HTMLElement | null>,
  selector: string,
  selected: number,
  reduced: boolean,
  axis: "x" | "y" = "x",
) {
  const state = useRef<{ pos: Spring; size: Spring; ticker: Ticker; placed: boolean } | null>(null);
  const latest = useLatest({ selected, reduced });
  if (!state.current) {
    const pos = new Spring(0);
    const size = new Spring(0);
    const ticker = new Ticker((dt) => {
      pos.step(dt);
      size.step(dt);
      write();
      return !(pos.resting && size.resting);
    });
    state.current = { pos, size, ticker, placed: false };
  }
  const write = () => {
    const el = indicator.current;
    const s = state.current!;
    if (!el) return;
    if (axis === "x") {
      el.style.width = `${s.size.x}px`;
      el.style.transform = s.pos.x ? `translateX(${s.pos.x}px)` : "none";
    } else {
      el.style.height = `${s.size.x}px`;
      el.style.transform = s.pos.x ? `translateY(${s.pos.x}px)` : "none";
    }
  };

  const measure = (animate: boolean) => {
    const { selected, reduced } = latest.current;
    const item = track.current?.querySelectorAll<HTMLElement>(selector)[selected];
    const s = state.current!;
    if (!item) return;
    const pos = axis === "x" ? item.offsetLeft : item.offsetTop;
    const size = axis === "x" ? item.offsetWidth : item.offsetHeight;
    if (!animate || reduced || !s.placed) {
      s.pos.snap(pos);
      s.size.snap(size);
      s.placed = true;
      s.ticker.stop();
      write();
      return;
    }
    s.pos.target = pos;
    s.size.target = size;
    s.ticker.kick();
  };

  useLayoutEffect(() => {
    measure(true);
  });

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(() => measure(false));
    ro.observe(el);
    for (const child of el.querySelectorAll(selector)) ro.observe(child);
    return () => {
      ro.disconnect();
      state.current?.ticker.stop();
    };
  }, [track, selector]);
}
