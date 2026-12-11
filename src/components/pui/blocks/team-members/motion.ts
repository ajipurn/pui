import { useRef } from "react";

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
/** A sent address flying from its chip into the pending list. */
export const FLIGHT = springEase(11);

/**
 * One critically damped spring for the counters: ω = 17.5 rad/s settles in about 0.6 s without overshoot.
 */
export const OMEGA = 17.5;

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
