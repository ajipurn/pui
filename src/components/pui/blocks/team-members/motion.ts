import { useEffect, useRef, useState } from "react";

export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * A critically damped spring of angular frequency ω, written out as a CSS `linear()` easing so WAAPI can run it
 * off the main thread. Each ω below was fitted to the original's per-frame curves.
 */
export function springEase(omega: number) {
  const settle = 7.5 / omega;
  const points: string[] = [];
  const n = 48;
  for (let i = 0; i <= n; i++) {
    const t = (settle * i) / n;
    const x = i === n ? 1 : 1 - (1 + omega * t) * Math.exp(-omega * t);
    points.push(x.toFixed(4));
  }
  return { easing: `linear(${points.join(", ")})`, duration: Math.round(settle * 1000) };
}

/** Rows folding shut, the seat fill, slides and height morphs. */
export const SPRING = springEase(17);
/** Rows opening and a view rising into place: a touch softer. */
export const ENTER = springEase(16);
/** The spinner popping in. */
export const POP = springEase(20);
/** A sent address flying from its chip into the pending list. */
export const FLIGHT = springEase(11);

/**
 * One critically damped spring for the counters: ω = 17.5 rad/s settles in about 0.6 s without overshoot.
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
 * Plays a swap entrance: opacity and blur ease out quickly. Text rises just as fast; a whole view (the confirm
 * row) rises on the softer spring instead, so it settles a beat after it appears.
 */
export function swapIn(el: Element, rise = 6, settle: "ease" | "spring" = "ease") {
  const from = { opacity: 0, filter: "blur(4px)" };
  const to = { opacity: 1, filter: "blur(0px)" };
  if (settle === "ease") {
    el.animate([{ ...from, transform: `translateY(${rise}px)` }, { ...to, transform: "none" }], { duration: 150, easing: EASE_OUT });
    return;
  }
  el.animate([from, to], { duration: 130, easing: EASE_OUT });
  el.animate([{ transform: `translateY(${rise}px)` }, { transform: "none" }], ENTER);
}

/** Plays a swap exit and resolves when it is done. */
export function swapOut(el: Element, fall = -4, blur = 4) {
  return el.animate(
    [
      { opacity: 1, filter: "blur(0px)", transform: "none" },
      { opacity: 0, filter: `blur(${blur}px)`, transform: `translateY(${fall}px)` },
    ],
    { duration: 120, easing: EASE_OUT, fill: "forwards" },
  ).finished;
}
