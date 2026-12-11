import { useSyncExternalStore as r } from "react";
const n = "(prefers-reduced-motion: reduce)", c = () => typeof matchMedia == "function" && matchMedia(n).matches, o = (e) => {
  const t = matchMedia(n);
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
};
function a() {
  return r(o, c, () => !1);
}
export {
  c as p,
  a as u
};
