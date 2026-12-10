import { useSyncExternalStore as s, useMemo as a } from "react";
const c = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, d = (e) => {
  const [t = 1970, n = 1, o = 1] = e.split("-").map(Number);
  return new Date(t, n - 1, o);
}, u = (e) => {
  let t = 0;
  const n = () => {
    const i = /* @__PURE__ */ new Date(), r = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 1);
    t = window.setTimeout(() => {
      e(), n();
    }, r.getTime() - i.getTime() + 1e3);
  }, o = () => {
    document.visibilityState === "visible" && e();
  };
  return n(), document.addEventListener("visibilitychange", o), window.addEventListener("focus", e), () => {
    window.clearTimeout(t), document.removeEventListener("visibilitychange", o), window.removeEventListener("focus", e);
  };
}, m = () => c(/* @__PURE__ */ new Date()), l = () => "";
function w() {
  const e = s(u, m, l);
  return a(() => e ? d(e) : void 0, [e]);
}
export {
  w as u
};
