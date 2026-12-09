import { useEffect, useState, type RefObject } from "react";

const query = "(prefers-reduced-motion: reduce)";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof matchMedia !== "undefined" && matchMedia(query).matches);
  useEffect(() => {
    const m = matchMedia(query);
    const on = () => setReduced(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Whether the element is on screen; `seen` latches the first time it is. */
export function useInView(ref: RefObject<Element | null>) {
  const [state, setState] = useState({ inView: false, seen: false });
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setState({ inView: true, seen: true });
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setState((s) => ({ inView: entry.isIntersecting, seen: s.seen || entry.isIntersecting })),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return state;
}

/**
 * Drives a critically damped spring from `from` to `to`, calling `frame` with the value each
 * animation frame. Returns a cancel function. ω = 24 settles in about 350ms.
 */
export function springTo(from: number, to: number, frame: (x: number) => void, omega = 24) {
  let x = from;
  let v = 0;
  let last = performance.now();
  let id = requestAnimationFrame(function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    // Semi-implicit Euler in small steps keeps the spring stable at any frame rate.
    for (let t = 0; t < dt; t += 1 / 480) {
      const h = Math.min(1 / 480, dt - t);
      v += (-omega * omega * (x - to) - 2 * omega * v) * h;
      x += v * h;
    }
    if (Math.abs(x - to) < 0.0005 && Math.abs(v) < 0.005) {
      frame(to);
      return;
    }
    frame(x);
    id = requestAnimationFrame(tick);
  });
  return () => cancelAnimationFrame(id);
}
