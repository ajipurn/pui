import { useCallback, useEffect, useState } from "react";

/**
 * Critically damped springs, named as the docs name them. ω in rad/s: the smooth spring moves heights
 * and the details, the morph spring moves widths and the filter highlight, the snappy spring rolls counts.
 */
export const SMOOTH = 16;
export const MORPH = 24;
export const SNAPPY = 25;

const DT = 1 / 240;

export class Spring {
  v = 0;
  target: number;
  constructor(
    public x: number,
    private readonly omega: number,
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

/** Springs `from` to `to`, calling `frame` with each value; returns a cancel function. */
export function springTo(from: number, to: number, omega: number, frame: (x: number) => void, done?: () => void) {
  const s = new Spring(from, omega, Math.max(0.01, Math.abs(to - from) * 0.0005));
  s.target = to;
  const ticker = new Ticker((dt) => {
    s.step(dt);
    frame(s.x);
    if (!s.resting) return true;
    done?.();
    return false;
  });
  frame(from);
  ticker.kick();
  return () => ticker.stop();
}

/** cubic-bezier(0.22, 1, 0.36, 1), the block's ease-out, solved for x. */
export function easeOut(x: number) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bx = (t: number) => 3 * 0.22 * t * (1 - t) ** 2 + 3 * 0.36 * t * t * (1 - t) + t ** 3;
  const by = (t: number) => 3 * t * (1 - t) ** 2 + 3 * t * t * (1 - t) + t ** 3;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    if (bx(mid) < x) lo = mid;
    else hi = mid;
  }
  return by((lo + hi) / 2);
}

interface HeightOptions {
  reduced: boolean;
  /** Fade over this many ms instead of following the spring. */
  fadeMs?: number;
  onDone?: () => void;
}

const running = new WeakMap<HTMLElement, () => void>();

/**
 * Opens or closes an element's height (and opacity) on the smooth spring, starting from wherever it is
 * now, so a reversal mid-way never jumps. Open ends at height auto, closed at 0.
 */
export function slideHeight(el: HTMLElement, open: boolean, { reduced, fadeMs, onDone }: HeightOptions) {
  running.get(el)?.();
  const finish = () => {
    el.style.height = open ? "" : "0px";
    el.style.opacity = open ? "" : "0";
    running.delete(el);
    onDone?.();
  };
  if (reduced) {
    finish();
    return;
  }
  const from = el.getBoundingClientRect().height;
  const fromOpacity = Number(getComputedStyle(el).opacity);
  const to = open ? el.scrollHeight : 0;
  const toOpacity = open ? 1 : 0;
  const t0 = performance.now();
  const span = Math.abs(to - from) || 1;
  const cancel = springTo(
    from,
    to,
    SMOOTH,
    (h) => {
      el.style.height = `${Math.max(0, h)}px`;
      const p = fadeMs ? easeOut((performance.now() - t0) / fadeMs) : Math.min(1, Math.abs(h - from) / span);
      el.style.opacity = String(fromOpacity + (toOpacity - fromOpacity) * p);
    },
    finish,
  );
  running.set(el, cancel);
}

export function stopSlide(el: HTMLElement | null) {
  if (el) running.get(el)?.();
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

export interface PresenceEntry<T> {
  key: string;
  item: T;
  exiting: boolean;
}

/**
 * Keeps removed items rendered, in place, until their exit animation reports done. `items` must be
 * referentially stable between renders that do not change it.
 */
export function usePresence<T>(items: T[], keyOf: (item: T) => string) {
  const [state, setState] = useState(() => ({ items, entries: items.map((item) => ({ key: keyOf(item), item, exiting: false })) }));
  let entries = state.entries;
  if (state.items !== items) {
    entries = mergePresence(state.entries, items, keyOf);
    setState({ items, entries });
  }
  const remove = useCallback(
    (key: string) => setState((s) => ({ ...s, entries: s.entries.filter((e) => !(e.key === key && e.exiting)) })),
    [],
  );
  return [entries, remove] as const;
}

function mergePresence<T>(prev: PresenceEntry<T>[], items: T[], keyOf: (item: T) => string): PresenceEntry<T>[] {
  const result: PresenceEntry<T>[] = items.map((item) => ({ key: keyOf(item), item, exiting: false }));
  const live = new Set(result.map((e) => e.key));
  prev.forEach((entry, i) => {
    if (live.has(entry.key)) return;
    let at = 0;
    for (let j = i - 1; j >= 0; j--) {
      const k = result.findIndex((r) => r.key === prev[j].key);
      if (k >= 0) {
        at = k + 1;
        break;
      }
    }
    result.splice(at, 0, { ...entry, exiting: true });
  });
  return result;
}
