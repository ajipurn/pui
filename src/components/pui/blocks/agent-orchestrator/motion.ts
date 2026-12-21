import { createContext, useContext } from "react";

/**
 * A critically damped spring: it settles without overshoot. ω = 25 rad/s settles a transcript or
 * a plan row in roughly 0.3 s.
 */
export const OMEGA = 25;

export const ReducedMotion = createContext(false);
export const useReduced = () => useContext(ReducedMotion);

export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export const EASE_IN = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * One clock, read 20 times a second, for every elapsed time and countdown on the card. Subscribers write their own
 * text, so ticking never re-renders React.
 */
const clockSubscribers = new Set<(now: number) => void>();
let clockId = 0;

export function onClock(fn: (now: number) => void) {
  clockSubscribers.add(fn);
  fn(performance.now());
  if (!clockId) clockId = window.setInterval(() => clockSubscribers.forEach((f) => f(performance.now())), 50);
  return () => {
    clockSubscribers.delete(fn);
    if (!clockSubscribers.size) {
      clearInterval(clockId);
      clockId = 0;
    }
  };
}
