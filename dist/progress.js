import "./progress.css";
import { jsxs as p, jsx as t } from "react/jsx-runtime";
import { useEffect as w } from "react";
import { useReducedMotion as O, useMotionValue as T, useTransform as b, animate as z, AnimatePresence as g, motion as u, useIsPresent as A } from "motion/react";
import { Check as B } from "lucide-react";
import { m as e } from "./chunks/pui-foundation-BrmobllZ.js";
const C = "_progress_701qr_2", E = "_meta_701qr_2", F = "_label_701qr_2", R = "_line_701qr_2", S = "_value_701qr_2", V = "_count_701qr_2", W = "_done_701qr_2", D = "_track_701qr_2", G = "_fill_701qr_2", H = "_stripe_701qr_5", a = {
  progress: C,
  meta: E,
  label: F,
  line: R,
  value: S,
  count: V,
  done: W,
  track: D,
  fill: G,
  stripe: H
}, k = { duration: e.duration.fast, ease: [...e.ease.standard] }, J = { opacity: 0, y: "0.3em", filter: `blur(${e.blur.soft}px)` }, K = { opacity: 0, y: "-0.3em", filter: `blur(${e.blur.subtle}px)`, transition: k }, M = { opacity: 0, scale: 0.7, filter: `blur(${e.blur.subtle}px)` }, q = { opacity: 1, y: "0em", scale: 1, filter: "blur(0px)" }, N = { opacity: 0, transition: { duration: e.duration.instant } };
function L(r) {
  const d = A();
  return /* @__PURE__ */ t(u.span, { ...r, "aria-hidden": d ? r["aria-hidden"] : !0 });
}
function tt({ value: r = 0, max: d = 100, label: o, showValue: _ = !1, valueLabel: f, className: $, ...h }) {
  const n = O(), s = r === null, m = d > 0 ? d : 100, x = Math.min(Math.max(r ?? 0, 0), m), i = Math.round(x / m * 100), y = !s && i >= 100, c = T(i), j = b(c, (l) => `${Math.min(Math.max(l, 0), 100) - 100}%`), P = b(c, (l) => `${Math.round(Math.min(Math.max(l, 0), 100))}%`);
  w(() => {
    if (n) {
      c.jump(i);
      return;
    }
    const l = z(c, i, e.spring.smooth);
    return () => l.stop();
  }, [i, c, n]);
  const v = n ? { duration: e.duration.instant } : { duration: e.duration.standard, ease: [...e.ease.enter] }, I = [a.progress, $].filter(Boolean).join(" ");
  return /* @__PURE__ */ p("div", { ...h, className: I, "data-complete": y ? "" : void 0, "data-indeterminate": s ? "" : void 0, role: "progressbar", "aria-label": o ?? h["aria-label"] ?? "Progress", "aria-valuemin": 0, "aria-valuemax": m, "aria-valuenow": s ? void 0 : x, "aria-valuetext": s ? void 0 : f ?? `${i}%`, children: [
    o || _ && !s ? /* @__PURE__ */ p("div", { className: a.meta, children: [
      o ? /* @__PURE__ */ t("span", { className: a.label, children: /* @__PURE__ */ t(g, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(L, { className: a.line, initial: n ? { opacity: 0 } : J, animate: q, exit: n ? N : K, transition: v, children: o }, o) }) }) : /* @__PURE__ */ t("span", {}),
      _ && !s ? /* @__PURE__ */ p("span", { className: a.value, children: [
        /* @__PURE__ */ t(g, { initial: !1, children: y && /* @__PURE__ */ t(u.span, { className: a.done, initial: n ? { opacity: 0 } : M, animate: q, exit: n ? N : { ...M, transition: k }, transition: n ? v : { ...e.spring.snappy, delay: 0.24 }, children: /* @__PURE__ */ t(B, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" }) }, "done") }),
        /* @__PURE__ */ t(u.span, { className: a.count, children: f ?? P })
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ t("div", { className: a.track, children: s ? /* @__PURE__ */ t("span", { className: a.stripe }) : /* @__PURE__ */ t(u.span, { className: a.fill, style: { x: j } }) })
  ] });
}
export {
  tt as Progress,
  tt as default
};
