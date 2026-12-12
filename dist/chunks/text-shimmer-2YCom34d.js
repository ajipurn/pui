import "../text-shimmer.css";
import { jsx as _ } from "react/jsx-runtime";
import { useRef as j, useEffect as L } from "react";
import { u as R } from "./use-reduced-motion-D6botKIT.js";
const T = "_shimmer_1eowg_2", q = "_stage_1eowg_18", w = "_label_1eowg_25", g = {
  shimmer: T,
  stage: q,
  label: w
}, B = [
  [-4.4, 0],
  [-3.3, 50],
  [-2.64, 90],
  [-2.2, 100],
  [-1.76, 90],
  [-1.1, 50],
  [0, 0]
];
function I(a, o) {
  const t = (a * 100).toFixed(2), b = a * 4.4, h = (e) => `color-mix(in oklab, var(--ts-highlight) ${(e * o).toFixed(1)}%, var(--ts-base))`;
  return `linear-gradient(90deg, var(--ts-base), ${B.map(([e, c]) => `${h(c)} calc(${t}% + ${(b + e).toFixed(3)}em)`).join(", ")}, var(--ts-base))`;
}
function z({
  children: a,
  className: o,
  active: t = !0,
  truncate: b,
  display: h = "block",
  sweep: s = 1800,
  pause: e = 600,
  delay: c = 160,
  ramp: r = 0,
  reducedTone: M = "plain"
}) {
  const p = j(null), S = R(), v = t && !S;
  L(() => {
    const n = p.current;
    if (!n || !v) return;
    let i = 0, l = -c, m = 0, f = !0;
    const y = s + e, E = (u) => {
      i = 0, m && (l += Math.min(u - m, 64)), m = u;
      const F = (l % y + y) % y, N = r ? Math.min(1, Math.max(0, l) / r) : 1;
      n.style.backgroundImage = I(l < 0 || F > s ? 0 : F / s, N), d();
    }, d = () => {
      !i && f && document.visibilityState === "visible" && (i = requestAnimationFrame(E));
    }, x = () => {
      cancelAnimationFrame(i), i = 0, m = 0;
    }, $ = new IntersectionObserver(
      ([u]) => {
        f = u.isIntersecting, f ? d() : x();
      },
      { rootMargin: "64px" }
    );
    $.observe(n);
    const k = () => document.visibilityState === "visible" ? d() : x();
    return document.addEventListener("visibilitychange", k), n.style.backgroundImage = I(0, r ? 0 : 1), d(), () => {
      x(), $.disconnect(), document.removeEventListener("visibilitychange", k), n.style.backgroundImage = "";
    };
  }, [v, s, e, c, r]);
  const A = v ? "active" : t && M === "muted" ? "muted" : "idle";
  return /* @__PURE__ */ _(
    "span",
    {
      className: o ? `${g.shimmer} ${o}` : g.shimmer,
      "data-state": A,
      "data-display": h,
      "data-truncate": b || void 0,
      "aria-busy": t || void 0,
      children: /* @__PURE__ */ _("span", { className: g.stage, children: /* @__PURE__ */ _("span", { ref: p, className: g.label, children: a }) })
    }
  );
}
export {
  z as T
};
