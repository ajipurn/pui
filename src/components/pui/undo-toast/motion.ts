import { useEffect, useState } from "react";

/**
 * A small DOM motion engine: named numeric values per element, driven by springs or tweens on one shared
 * requestAnimationFrame loop. Every retarget starts from the current value and velocity, so motion is
 * interruptible, and each frame writes the element's style once through its render callback.
 */

export interface SpringOptions {
  type: "spring";
  stiffness: number;
  damping: number;
  /** Seconds before the value starts moving. */
  delay?: number;
  /** Added to the current velocity, in units per second. */
  velocity?: number;
}

export interface TweenOptions {
  type: "tween";
  /** Seconds. */
  duration: number;
  ease: (t: number) => number;
  delay?: number;
}

export type Transition = SpringOptions | TweenOptions;

/** Springs measured from the original, named as its docs name them. */
export const SMOOTH: SpringOptions = { type: "spring", stiffness: 330, damping: 37 };
export const MORPH: SpringOptions = { type: "spring", stiffness: 330, damping: 37 };
export const SNAPPY: SpringOptions = { type: "spring", stiffness: 650, damping: 50 };

export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (at(x1, x2, mid) < x) lo = mid;
      else hi = mid;
    }
    return at(y1, y2, (lo + hi) / 2);
  };
}

export const EASE_ENTER = cubicBezier(0.16, 1, 0.3, 1);
export const EASE_EXIT = cubicBezier(0.7, 0, 0.84, 0);
export const EASE_STANDARD = cubicBezier(0.22, 1, 0.36, 1);
/** CSS ease-out, which the original's blur tweens follow. */
export const EASE_OUT = cubicBezier(0, 0, 0.58, 1);
export const LINEAR = (t: number) => t;

export const tween = (duration: number, ease: (t: number) => number, delay = 0): TweenOptions => ({ type: "tween", duration, ease, delay });

/** Blur clears or gathers on a short tween while the transforms ride their spring. */
export const blurTween = (delay = 0) => tween(0.2, EASE_OUT, delay);

interface Run {
  transition: Transition;
  startAt: number;
  from: number;
  /** Tweens only: velocity carried in, so a retarget mid-flight stays smooth. */
  lastTime: number;
  done: (finished: boolean) => void;
}

const SUBSTEP = 1 / 1000;

class Track {
  v = 0;
  target: number;
  run: Run | null = null;
  constructor(public x: number) {
    this.target = x;
  }

  /** Advances to `now`; returns true while still moving. */
  step(now: number) {
    const run = this.run;
    if (!run) return false;
    const t = run.transition;
    const delay = (t.delay ?? 0) * 1000;
    if (now < run.startAt + delay) {
      run.lastTime = now;
      return true;
    }
    if (t.type === "tween") {
      const p = Math.min(1, (now - run.startAt - delay) / (t.duration * 1000));
      const x = run.from + (this.target - run.from) * t.ease(p);
      const dt = Math.max(1e-3, (now - run.lastTime) / 1000);
      this.v = (x - this.x) / dt;
      this.x = x;
      run.lastTime = now;
      if (p >= 1) return this.finish();
      return true;
    }
    const from = Math.max(run.lastTime, run.startAt + delay);
    let left = Math.min(0.064, (now - from) / 1000);
    run.lastTime = now;
    while (left > 1e-9) {
      const h = Math.min(SUBSTEP, left);
      this.v += (-t.stiffness * (this.x - this.target) - t.damping * this.v) * h;
      this.x += this.v * h;
      left -= h;
    }
    const range = Math.max(Math.abs(this.target - run.from), 1e-3);
    const restDelta = Math.max(1e-4, range * 5e-4);
    if (Math.abs(this.x - this.target) < restDelta && Math.abs(this.v) < restDelta * 20) return this.finish();
    return true;
  }

  private finish() {
    const run = this.run;
    this.x = this.target;
    this.v = 0;
    this.run = null;
    run?.done(true);
    return false;
  }

  start(target: number, transition: Transition, now: number, done: (finished: boolean) => void) {
    this.run?.done(false);
    this.target = target;
    if (transition.type === "spring" && transition.velocity) this.v += transition.velocity;
    if (transition.type === "tween" && transition.duration <= 0) {
      this.x = target;
      this.v = 0;
      this.run = null;
      done(true);
      return;
    }
    this.run = { transition, startAt: now, from: this.x, lastTime: now, done };
  }

  jump(x: number) {
    this.run?.done(false);
    this.run = null;
    this.x = this.target = x;
    this.v = 0;
  }
}

const active = new Set<Animator<string>>();
let raf = 0;

function frame(now: number) {
  raf = 0;
  for (const a of [...active]) if (!a.tick(now)) active.delete(a);
  if (active.size) raf = requestAnimationFrame(frame);
}

function schedule(a: Animator<string>) {
  active.add(a);
  if (!raf) raf = requestAnimationFrame(frame);
}

export type Values<K extends string> = Record<K, number>;

/** A group of values that render together onto one element. */
export class Animator<K extends string> {
  private tracks: Record<K, Track>;
  constructor(
    initial: Values<K>,
    private readonly render: (v: Values<K>) => void,
  ) {
    this.tracks = Object.fromEntries(Object.entries(initial).map(([k, x]) => [k, new Track(x as number)])) as Record<K, Track>;
  }

  get(key: K) {
    return this.tracks[key].x;
  }

  values(): Values<K> {
    return Object.fromEntries(Object.entries(this.tracks).map(([k, t]) => [k, (t as Track).x])) as Values<K>;
  }

  /** Jumps to values with no motion and renders once. */
  set(values: Partial<Values<K>>) {
    for (const [k, x] of Object.entries(values) as [K, number][]) this.tracks[k].jump(x);
    this.render(this.values());
  }

  /** Animates to values; resolves true when every value arrives, false when any was retargeted first. */
  to(values: Partial<Values<K>>, transition: Transition | Partial<Record<K, Transition>>): Promise<boolean> {
    const now = performance.now();
    const entries = Object.entries(values) as [K, number][];
    if (!entries.length) return Promise.resolve(true);
    return new Promise((resolve) => {
      let left = entries.length;
      let ok = true;
      for (const [k, x] of entries) {
        const t = "type" in transition ? (transition as Transition) : (transition as Partial<Record<K, Transition>>)[k];
        if (!t) {
          this.tracks[k].jump(x);
          if (--left === 0) resolve(ok);
          continue;
        }
        this.tracks[k].start(x, t, now, (finished) => {
          ok &&= finished;
          if (--left === 0) resolve(ok);
        });
      }
      schedule(this as Animator<string>);
      if (left === 0) this.render(this.values());
    });
  }

  stop() {
    for (const t of Object.values(this.tracks) as Track[]) {
      t.run?.done(false);
      t.run = null;
      t.v = 0;
      t.target = t.x;
    }
    active.delete(this as Animator<string>);
  }

  /** @internal Steps every track; returns true while any is moving. */
  tick(now: number) {
    let moving = false;
    for (const t of Object.values(this.tracks) as Track[]) if (t.step(now)) moving = true;
    this.render(this.values());
    return moving;
  }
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

/** A blur filter value, with "blur(0px)" kept as the original writes it. */
export const blur = (px: number) => `blur(${Math.max(0, Math.round(px * 1000) / 1000)}px)`;
