import { useSyncExternalStore as r } from "react";
import { usePuiTheme as n } from "../theme.js";
const t = typeof matchMedia == "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null, o = () => t?.matches ?? !1, s = (e) => (t?.addEventListener("change", e), () => t?.removeEventListener("change", e));
function a() {
  const e = r(s, o, () => !1);
  return n().motion === "reduced" || e;
}
export {
  o as p,
  a as u
};
