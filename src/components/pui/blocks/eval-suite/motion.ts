import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/**
 * Every spring in the card is critically damped: heights, the filter highlight, the run pill's width and the
 * counting numbers. Fixed 240 Hz substeps keep the motion identical at any frame rate.
 */
const DT = 1 / 240;

export class Spring {
  v = 0;
  target: number;
  constructor(
    public x: number,
    private readonly omega = 17.4,
    private readonly eps = 0.15,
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

/** Mirrors a value into a ref so long-lived callbacks read the latest one. */
export function useLatest<T>(value: T) {
  const ref = useRef(value);
  ref.current = value;
  return ref;
}

const FADE_IN = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)";
const FADE_OUT = "opacity 100ms ease-out";

/**
 * Opens and closes an element's height on the spring while it fades. At rest an open element is `height: auto`
 * and a closed one `height: 0px`, so content can change freely. `appear` animates the first open from zero.
 */
export function useCollapse<T extends HTMLElement>(open: boolean, opts: { appear?: boolean; onClosed?: () => void } = {}) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const latest = useLatest({ open, onClosed: opts.onClosed });
  const anim = useRef<{ spring: Spring; ticker: Ticker; mounted: boolean } | null>(null);
  const settle = (el: HTMLElement, isOpen: boolean) => {
    el.style.height = isOpen ? "auto" : "0px";
    if (!isOpen) latest.current.onClosed?.();
  };
  if (!anim.current) {
    const spring = new Spring(0);
    const ticker = new Ticker((dt) => {
      const el = ref.current;
      if (!el) return false;
      if (latest.current.open) spring.target = el.scrollHeight;
      spring.step(dt);
      if (spring.resting) {
        settle(el, latest.current.open);
        return false;
      }
      el.style.height = `${Math.max(0, spring.x)}px`;
      return true;
    });
    anim.current = { spring, ticker, mounted: false };
  }

  useLayoutEffect(() => {
    const el = ref.current;
    const a = anim.current!;
    if (!el) return;
    const first = !a.mounted;
    a.mounted = true;
    if ((first && !(open && opts.appear)) || reduced) {
      a.ticker.stop();
      el.style.transition = "";
      el.style.opacity = open ? "1" : "0";
      a.spring.snap(open ? el.scrollHeight : 0);
      settle(el, open);
      return;
    }
    if (!a.ticker.running) a.spring.x = first ? 0 : el.getBoundingClientRect().height;
    a.spring.target = open ? el.scrollHeight : 0;
    el.style.height = `${a.spring.x}px`;
    if (first) {
      el.style.opacity = "0";
      void el.offsetHeight;
    }
    el.style.transition = open ? FADE_IN : FADE_OUT;
    el.style.opacity = open ? "1" : "0";
    a.ticker.kick();
  }, [open, reduced]);

  useEffect(() => () => anim.current?.ticker.stop(), []);
  return ref;
}

/** Keeps `outer` as tall as `inner`, following changes on the spring. */
export function useAutoHeight(outer: RefObject<HTMLElement | null>, inner: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();
  const reducedRef = useLatest(reduced);
  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const measure = () => Math.ceil(i.getBoundingClientRect().height - 0.01);
    const spring = new Spring(measure());
    o.style.height = `${spring.x}px`;
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      o.style.height = `${spring.x}px`;
      return !spring.resting;
    });
    const ro = new ResizeObserver(() => {
      const h = measure();
      if (Math.abs(h - spring.target) < 0.5) return;
      if (reducedRef.current) {
        spring.snap(h);
        o.style.height = `${h}px`;
        return;
      }
      spring.target = h;
      ticker.kick();
    });
    ro.observe(i);
    return () => {
      ro.disconnect();
      ticker.stop();
    };
  }, [outer, inner]);
}

/**
 * Springs `el`'s width to the width of `content`, which is measured as it changes. The first placement snaps.
 */
export function useWidthFollow(el: RefObject<HTMLElement | null>, content: RefObject<HTMLElement | null>, key: unknown) {
  const reduced = useReducedMotion();
  const state = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  useLayoutEffect(() => {
    const box = el.current;
    const c = content.current;
    if (!box || !c) return;
    const w = Math.round(c.getBoundingClientRect().width);
    if (!state.current) {
      const spring = new Spring(w, 17.4, 0.2);
      const ticker = new Ticker((dt) => {
        spring.step(dt);
        if (el.current) el.current.style.width = `${spring.x}px`;
        return !spring.resting;
      });
      state.current = { spring, ticker };
      box.style.width = `${w}px`;
      return;
    }
    const s = state.current;
    if (reduced) {
      s.ticker.stop();
      s.spring.snap(w);
      box.style.width = `${w}px`;
      return;
    }
    s.spring.target = w;
    s.ticker.kick();
  }, [key, reduced]);
  useEffect(() => () => state.current?.ticker.stop(), []);
}

/**
 * Slides an absolutely positioned indicator under the selected child of a track. The first placement and every
 * resize snap; a change of selection springs x and width together.
 */
export function useIndicator(
  track: RefObject<HTMLElement | null>,
  indicator: RefObject<HTMLElement | null>,
  selector: string,
  selected: number,
) {
  const reduced = useReducedMotion();
  const latest = useLatest({ selected, reduced });
  const state = useRef<{ x: Spring; w: Spring; ticker: Ticker; placed: boolean } | null>(null);
  const write = () => {
    const el = indicator.current;
    const s = state.current;
    if (!el || !s) return;
    el.style.width = `${s.w.x}px`;
    el.style.transform = `translateX(${s.x.x}px)`;
  };
  if (!state.current) {
    const x = new Spring(0, 17.4, 0.01);
    const w = new Spring(0, 17.4, 0.01);
    const ticker = new Ticker((dt) => {
      x.step(dt);
      w.step(dt);
      write();
      return !(x.resting && w.resting);
    });
    state.current = { x, w, ticker, placed: false };
  }
  const measure = (animate: boolean) => {
    const s = state.current!;
    const item = track.current?.querySelectorAll<HTMLElement>(selector)[latest.current.selected];
    if (!item) return;
    const box = track.current!.getBoundingClientRect();
    const rect = item.getBoundingClientRect();
    const x = rect.left - box.left - track.current!.clientLeft + track.current!.scrollLeft;
    const w = rect.width;
    if (!animate || latest.current.reduced || !s.placed) {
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
  useLayoutEffect(() => measure(true));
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
