import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** Whether the viewer asks for reduced motion right now; false where there is no window. */
export const prefersReducedMotion = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;

const subscribe = (notify: () => void) => {
  const query = matchMedia(QUERY);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

/** The viewer's reduced-motion preference, kept current. False on the server and during hydration. */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, prefersReducedMotion, () => false);
}
