import "./progress.css";
import "./pui-foundation.css";
import { jsxs as m, jsx as t } from "react/jsx-runtime";
import { useEffect as T } from "react";
import { useReducedMotion as w, useMotionValue as z, useTransform as b, animate as A, AnimatePresence as g, motion as d } from "motion/react";
import { Check as B } from "lucide-react";
import { P as C } from "./chunks/presence-AaJzQ7op.js";
/* empty css                               */
import { m as e } from "./chunks/motion-tokens-CDoU2NWO.js";
const E = "_progress_12xs2_2", F = "_meta_12xs2_2", R = "_label_12xs2_2", S = "_line_12xs2_2", V = "_value_12xs2_2", W = "_count_12xs2_2", q = "_done_12xs2_2", D = "_track_12xs2_2", G = "_fill_12xs2_2", H = "_stripe_12xs2_5", a = {
  progress: E,
  meta: F,
  label: R,
  line: S,
  value: V,
  count: W,
  done: q,
  track: D,
  fill: G,
  stripe: H
}, $ = { duration: e.duration.fast, ease: [...e.ease.standard] }, J = { opacity: 0, y: "0.3em", filter: `blur(${e.blur.soft}px)` }, K = { opacity: 0, y: "-0.3em", filter: `blur(${e.blur.subtle}px)`, transition: $ }, M = { opacity: 0, scale: 0.7, filter: `blur(${e.blur.subtle}px)` }, N = { opacity: 1, y: "0em", scale: 1, filter: "blur(0px)" }, k = { opacity: 0, transition: { duration: e.duration.instant } };
function et({ value: u = 0, max: p = 100, label: o, showValue: _ = !1, valueLabel: f, className: P, ...x }) {
  const s = w(), n = u === null, c = p > 0 ? p : 100, h = Math.min(Math.max(u ?? 0, 0), c), i = Math.round(h / c * 100), y = !n && i >= 100, r = z(i), j = b(r, (l) => `${Math.min(Math.max(l, 0), 100) - 100}%`), I = b(r, (l) => `${Math.round(Math.min(Math.max(l, 0), 100))}%`);
  T(() => {
    if (s) {
      r.jump(i);
      return;
    }
    const l = A(r, i, e.spring.smooth);
    return () => l.stop();
  }, [i, r, s]);
  const v = s ? { duration: e.duration.instant } : { duration: e.duration.standard, ease: [...e.ease.enter] }, O = [a.progress, P].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("div", { ...x, className: O, "data-complete": y ? "" : void 0, "data-indeterminate": n ? "" : void 0, role: "progressbar", "aria-label": o ?? x["aria-label"] ?? "Progress", "aria-valuemin": 0, "aria-valuemax": c, "aria-valuenow": n ? void 0 : h, "aria-valuetext": n ? void 0 : f ?? `${i}%`, children: [
    o || _ && !n ? /* @__PURE__ */ m("div", { className: a.meta, children: [
      o ? /* @__PURE__ */ t("span", { className: a.label, children: /* @__PURE__ */ t(g, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ t(C, { className: a.line, initial: s ? { opacity: 0 } : J, animate: N, exit: s ? k : K, transition: v, children: o }, o) }) }) : /* @__PURE__ */ t("span", {}),
      _ && !n ? /* @__PURE__ */ m("span", { className: a.value, children: [
        /* @__PURE__ */ t(g, { initial: !1, children: y && /* @__PURE__ */ t(d.span, { className: a.done, initial: s ? { opacity: 0 } : M, animate: N, exit: s ? k : { ...M, transition: $ }, transition: s ? v : { ...e.spring.snappy, delay: 0.24 }, children: /* @__PURE__ */ t(B, { size: 14, strokeWidth: 1.75, "aria-hidden": "true" }) }, "done") }),
        /* @__PURE__ */ t(d.span, { className: a.count, children: f ?? I })
      ] }) : null
    ] }) : null,
    /* @__PURE__ */ t("div", { className: a.track, children: n ? /* @__PURE__ */ t("span", { className: a.stripe }) : /* @__PURE__ */ t(d.span, { className: a.fill, style: { x: j } }) })
  ] });
}
export {
  et as Progress,
  et as default
};
