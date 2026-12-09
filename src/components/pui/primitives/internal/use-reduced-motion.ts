import { useEffect, useState } from "react";

const REDUCE = "(prefers-reduced-motion: reduce)";

const prefersReducedMotion = () => typeof matchMedia === "function" && matchMedia(REDUCE).matches;

/** Whether the user asks for reduced motion, kept in sync when the setting changes. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    const query = matchMedia(REDUCE);
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduced;
}
