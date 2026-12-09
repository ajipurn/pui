import { useLayoutEffect, useRef, useState, type RefObject } from "react";

/** The smooth spring: critically damped, settles in about 0.44 s. As a CSS easing so WAAPI and transitions share it. */
export const SPRING =
  "linear(0 0%, 0.0213 2.78%, 0.0739 5.56%, 0.1443 8.33%, 0.2235 11.11%, 0.305 13.89%, 0.3849 16.67%, 0.4606 19.44%, 0.5305 22.22%, 0.594 25%, 0.6508 27.78%, 0.7011 30.56%, 0.7452 33.33%, 0.7836 36.11%, 0.8168 38.89%, 0.8454 41.67%, 0.8699 44.44%, 0.8907 47.22%, 0.9084 50%, 0.9234 52.78%, 0.9361 55.56%, 0.9467 58.33%, 0.9557 61.11%, 0.9632 63.89%, 0.9694 66.67%, 0.9747 69.44%, 0.979 72.22%, 0.9826 75%, 0.9857 77.78%, 0.9882 80.56%, 0.9902 83.33%, 0.992 86.11%, 0.9934 88.89%, 0.9946 91.67%, 0.9955 94.44%, 0.9963 97.22%, 1 100%)";
export const SPRING_MS = 440;

/** Ease-out used for steps, fades and the stepper. */
export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const REDUCE = "(prefers-reduced-motion: reduce)";
export const prefersReduced = () => typeof matchMedia === "function" && matchMedia(REDUCE).matches;

interface Options {
  duration?: number;
  delay?: number;
  easing?: string;
}

/**
 * Runs a WAAPI animation that holds its last frame, then commits that frame to inline style so the element
 * stays put once the animation is dropped. Under reduced motion the last frame is applied at once.
 */
export function play(el: Element | null | undefined, frames: Keyframe[], { duration = SPRING_MS, delay = 0, easing = SPRING }: Options = {}) {
  if (!el) return null;
  const last = frames[frames.length - 1];
  const commit = () => {
    const style = (el as HTMLElement).style;
    for (const [k, v] of Object.entries(last)) if (k !== "offset" && k !== "easing" && k !== "composite") style.setProperty(k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`), String(v));
  };
  if (prefersReduced()) {
    commit();
    return null;
  }
  const anim = el.animate(frames, { duration, delay, easing, fill: "both" });
  anim.finished.then(
    () => {
      commit();
      anim.cancel();
    },
    () => {},
  );
  return anim;
}

/** Animates from `from` to the element's own styles; nothing is left behind once it finishes. */
export function enter(el: Element | null | undefined, from: Keyframe, { duration = SPRING_MS, delay = 0, easing = SPRING }: Options = {}) {
  if (!el || prefersReduced()) return null;
  return el.animate([{ ...from, offset: 0 }], { duration, delay, easing, fill: "backwards" });
}

interface PresenceOptions {
  /** Where the element enters from when it mounts after the first render. */
  from?: Keyframe;
  /** Where it goes when it leaves. */
  to: Keyframe;
  /** Lift the leaving element out of flow so its siblings reflow at once. */
  pop?: boolean;
  duration?: number;
  easing?: string;
}

/**
 * Keeps an element mounted while it animates out. Returns whether to render it; the caller renders the
 * element with `ref` while this is true.
 */
export function usePresence(show: boolean, ref: RefObject<HTMLElement | null>, { from, to, pop = false, duration = SPRING_MS, easing = SPRING }: PresenceOptions) {
  const [mounted, setMounted] = useState(show);
  const was = useRef(show);
  if (show && !mounted) setMounted(true);
  useLayoutEffect(() => {
    const el = ref.current;
    const before = was.current;
    was.current = show;
    if (show) {
      if (el) Object.assign(el.style, { position: "", top: "", left: "", width: "", margin: "", pointerEvents: "" });
      if (el && from && !before) enter(el, from, { duration, easing });
      return;
    }
    if (!el || prefersReduced()) {
      setMounted(false);
      return;
    }
    if (pop) {
      const { offsetTop, offsetLeft, offsetWidth } = el;
      Object.assign(el.style, { position: "absolute", top: `${offsetTop}px`, left: `${offsetLeft}px`, width: `${offsetWidth}px`, margin: "0" });
    }
    el.style.pointerEvents = "none";
    const a = el.animate([to], { duration, easing, fill: "forwards" });
    a.finished.then(() => setMounted(false), () => {});
    return () => a.cancel();
  }, [show]); // eslint-disable-line react-hooks/exhaustive-deps
  return mounted;
}
