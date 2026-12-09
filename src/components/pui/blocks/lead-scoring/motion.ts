import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/**
 * One critically damped spring drives every glide: the re-sort, the row height, the breakdown bars,
 * the button width and the sort thumb. ω = 17.5 rad/s settles in about 0.6 s without overshoot,
 * which is what the original's springs measure.
 */
const OMEGA = 17.5;
const K = OMEGA * OMEGA;
const C = 2 * OMEGA;
const DT = 1 / 240;

export class Spring {
  v = 0;
  target: number;
  constructor(
    public x: number,
    private readonly eps = 0.001,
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

/** The ring count's curve: fast start, long settle, done at x = 1. */
export const easeOutExpo = (x: number) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x));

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

/**
 * Slides an absolutely positioned indicator under the selected child of a track. The first placement
 * and every resize snap; a change of selection springs x and width together.
 */
export function useIndicator(
  track: RefObject<HTMLElement | null>,
  indicator: RefObject<HTMLElement | null>,
  selector: string,
  selected: number,
  reduced: boolean,
) {
  const state = useRef<{ x: Spring; w: Spring; ticker: Ticker; placed: boolean } | null>(null);
  const latest = useRef({ selected, reduced });
  latest.current = { selected, reduced };
  if (!state.current) {
    const x = new Spring(0, 0.01);
    const w = new Spring(0, 0.01);
    const ticker = new Ticker((dt) => {
      x.step(dt);
      w.step(dt);
      write();
      return !(x.resting && w.resting);
    });
    state.current = { x, w, ticker, placed: false };
  }
  const write = () => {
    const el = indicator.current;
    const s = state.current!;
    if (!el) return;
    el.style.width = `${s.w.x}px`;
    el.style.transform = s.x.x ? `translateX(${s.x.x}px)` : "none";
  };

  const measure = (animate: boolean) => {
    const { selected, reduced } = latest.current;
    const item = track.current?.querySelectorAll<HTMLElement>(selector)[selected];
    const s = state.current!;
    if (!item) return;
    // Sub-pixel boxes: offsetLeft/offsetWidth round, which shows as a hairline step against the label.
    const ib = item.getBoundingClientRect();
    const tb = track.current!.getBoundingClientRect();
    const x = ib.left - tb.left - track.current!.clientLeft;
    const w = ib.width;
    if (!animate || reduced || !s.placed) {
      s.x.snap(x);
      s.w.snap(w);
      s.placed = true;
      s.ticker.stop();
      write();
      return;
    }
    s.x.target = x;
    s.w.target = w;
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
