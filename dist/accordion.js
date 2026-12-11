import "./accordion.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as _ } from "react/jsx-runtime";
import { useState as f } from "react";
import * as r from "@radix-ui/react-accordion";
import { ChevronDown as V } from "lucide-react";
import { useReducedMotion as j, motion as u } from "motion/react";
/* empty css                               */
import { m as n } from "./chunks/motion-tokens-CDoU2NWO.js";
const w = "_accordion_1s1pp_2", x = "_item_1s1pp_3", M = "_header_1s1pp_4", R = "_trigger_1s1pp_5", E = "_icon_1s1pp_6", T = "_panel_1s1pp_10", $ = "_panelInner_1s1pp_11", A = "_lg_1s1pp_12", B = "_disclosure_1s1pp_24", D = "_title_1s1pp_24", e = {
  accordion: w,
  item: x,
  header: M,
  trigger: R,
  icon: E,
  panel: T,
  panelInner: $,
  lg: A,
  disclosure: B,
  title: D
}, v = { height: "auto", opacity: 1, visibility: "visible" }, y = { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }, N = { y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }, b = { y: -6, filter: `blur(${n.blur.subtle}px)` }, O = {
  open: { ...v, transition: { height: n.spring.smooth, opacity: { duration: n.duration.standard, ease: [...n.ease.enter] } } },
  closed: { ...y, transition: { height: n.spring.smooth, opacity: { duration: n.duration.fast, ease: [...n.ease.standard] } } }
}, k = {
  open: { ...N, transition: { y: n.spring.smooth, filter: { duration: n.duration.standard, ease: [...n.ease.enter] } } },
  closed: { ...b, transition: { duration: n.duration.fast, ease: [...n.ease.standard] } }
}, H = { open: { ...v, transition: { duration: 0 } }, closed: { ...y, transition: { duration: 0 } } }, P = { open: { ...N, transition: { duration: 0 } }, closed: { ...b, transition: { duration: 0 } } };
function C({ value: a, title: i, open: s, children: l }) {
  const o = j();
  return /* @__PURE__ */ _(r.Item, { className: e.item, value: a, children: [
    /* @__PURE__ */ t(r.Header, { className: e.header, children: /* @__PURE__ */ _(r.Trigger, { className: e.trigger, children: [
      /* @__PURE__ */ t("span", { className: e.title, children: i }),
      /* @__PURE__ */ t(u.span, { className: e.icon, initial: !1, animate: { rotate: s ? 180 : 0 }, transition: o ? { duration: 0 } : n.spring.snappy, children: /* @__PURE__ */ t(V, { width: 17, height: 17, "aria-hidden": "true" }) })
    ] }) }),
    /* @__PURE__ */ t(r.Content, { forceMount: !0, asChild: !0, children: /* @__PURE__ */ t(u.div, { className: e.panel, initial: !1, animate: s ? "open" : "closed", variants: o ? H : O, children: /* @__PURE__ */ t(u.div, { className: e.panelInner, variants: o ? P : k, children: l }) }) })
  ] });
}
function L({ items: a, defaultOpen: i = 0, size: s = "md" }) {
  const l = i >= 0 && i < a.length ? String(i) : "", [o, p] = f(l);
  return /* @__PURE__ */ t(r.Root, { className: [e.accordion, s === "lg" ? e.lg : ""].filter(Boolean).join(" "), type: "single", collapsible: !0, value: o, onValueChange: p, children: a.map((c, d) => /* @__PURE__ */ t(C, { value: String(d), title: c.title, open: o === String(d), children: c.content }, `${c.title}-${d}`)) });
}
const h = "section";
function Q({ title: a, children: i, open: s, defaultOpen: l = !1, onOpenChange: o, className: p }) {
  const [c, d] = f(l), m = s ?? c;
  function I(S) {
    const g = S === h;
    s === void 0 && d(g), o?.(g);
  }
  return /* @__PURE__ */ t(r.Root, { className: [e.accordion, e.disclosure, p].filter(Boolean).join(" "), type: "single", collapsible: !0, value: m ? h : "", onValueChange: I, children: /* @__PURE__ */ t(C, { value: h, title: a, open: m, children: i }) });
}
export {
  L as Accordion,
  Q as Disclosure,
  L as default
};
