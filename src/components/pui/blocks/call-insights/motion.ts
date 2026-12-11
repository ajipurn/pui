import { useEffect, useState, type RefObject } from "react";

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
