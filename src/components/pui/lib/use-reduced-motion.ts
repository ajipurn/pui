import { useSyncExternalStore } from "react";
import { usePuiTheme } from "../theme/theme";

const QUERY = "(prefers-reduced-motion: reduce)";

/** Whether the viewer asks for reduced motion right now; false where there is no window. */
export const prefersReducedMotion = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;

const subscribe = (notify: () => void) => {
  if (typeof matchMedia !== "function") return () => {};
  const query = matchMedia(QUERY);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

/** Respect both the nearest theme and the live system preference. */
export function useReducedMotion() {
  const system = useSyncExternalStore(subscribe, prefersReducedMotion, () => false);
  return usePuiTheme().motion === "reduced" || system;
}
