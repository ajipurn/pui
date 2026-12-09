import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/**
 * Every height in the card moves on one critically damped spring. ω = 17.4 rad/s was fitted to the original's
 * row heights; it settles in about 0.45 s without overshoot.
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
  // performance.now(), not the frame timestamp: a loop kicked mid-frame would otherwise lose its first step.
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

const FADE_IN = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)";
const FADE_OUT = "opacity 100ms ease-out";

/**
 * Opens and closes an element's height on the spring while it fades. At rest an open element is `height: auto`
 * and a closed one `height: 0px`, so content can change freely. `appear` animates the first open from zero.
 */
export function useCollapse<T extends HTMLElement>(open: boolean, opts: { appear?: boolean; onClosed?: () => void } = {}) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const latest = useRef({ open, onClosed: opts.onClosed });
  latest.current = { open, onClosed: opts.onClosed };
  const anim = useRef<{ spring: Spring; ticker: Ticker; mounted: boolean } | null>(null);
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
  const settle = (el: HTMLElement, isOpen: boolean) => {
    el.style.height = isOpen ? "auto" : "0px";
    if (!isOpen) latest.current.onClosed?.();
  };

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
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const spring = new Spring(i.offsetHeight);
    o.style.height = `${spring.x}px`;
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      o.style.height = `${spring.x}px`;
      return !spring.resting;
    });
    const ro = new ResizeObserver(() => {
      const h = i.offsetHeight;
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
