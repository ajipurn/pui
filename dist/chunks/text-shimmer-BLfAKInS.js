import "../text-shimmer.css";
import { jsx as _ } from "react/jsx-runtime";
import { useRef as j, useEffect as L } from "react";
import { u as R } from "./use-reduced-motion-K9i__c_f.js";
const T = "_shimmer_xutd4_2", q = "_stage_xutd4_18", B = "_label_xutd4_25", b = {
  shimmer: T,
  stage: q,
  label: B
}, D = [
  [-4.4, 0],
  [-3.3, 50],
  [-2.64, 90],
  [-2.2, 100],
  [-1.76, 90],
  [-1.1, 50],
  [0, 0]
];
function I(a, o) {
  const e = (a * 100).toFixed(2), g = a * 4.4, h = (t) => `color-mix(in oklab, var(--ts-highlight) ${(t * o).toFixed(1)}%, var(--ts-base))`;
  return `linear-gradient(90deg, var(--ts-base), ${D.map(([t, c]) => `${h(c)} calc(${e}% + ${(g + t).toFixed(3)}em)`).join(", ")}, var(--ts-base))`;
}
function C({
  children: a,
  className: o,
  active: e = !0,
  truncate: g,
  display: h = "block",
  sweep: s = 1800,
  pause: t = 600,
  delay: c = 160,
  ramp: r = 0,
  reducedTone: M = "plain"
}) {
  const p = j(null), S = R(), v = e && !S;
  L(() => {
    const n = p.current;
    if (!n || !v) return;
    let i = 0, l = -c, m = 0, f = !0;
    const x = s + t, E = (u) => {
      i = 0, m && (l += Math.min(u - m, 64)), m = u;
      const F = (l % x + x) % x, N = r ? Math.min(1, Math.max(0, l) / r) : 1;
      n.style.backgroundImage = I(l < 0 || F > s ? 0 : F / s, N), d();
    }, d = () => {
      !i && f && document.visibilityState === "visible" && (i = requestAnimationFrame(E));
    }, y = () => {
      cancelAnimationFrame(i), i = 0, m = 0;
    }, $ = new IntersectionObserver(
      ([u]) => {
        f = u.isIntersecting, f ? d() : y();
      },
      { rootMargin: "64px" }
    );
    $.observe(n);
    const k = () => document.visibilityState === "visible" ? d() : y();
    return document.addEventListener("visibilitychange", k), n.style.backgroundImage = I(0, r ? 0 : 1), d(), () => {
      y(), $.disconnect(), document.removeEventListener("visibilitychange", k), n.style.backgroundImage = "";
    };
  }, [v, s, t, c, r]);
  const A = v ? "active" : e && M === "muted" ? "muted" : "idle";
  return /* @__PURE__ */ _(
    "span",
    {
      className: o ? `${b.shimmer} ${o}` : b.shimmer,
      "data-state": A,
      "data-display": h,
      "data-truncate": g || void 0,
      "aria-busy": e || void 0,
      children: /* @__PURE__ */ _("span", { className: b.stage, children: /* @__PURE__ */ _("span", { ref: p, className: b.label, children: a }) })
    }
  );
}
export {
  C as T
};
