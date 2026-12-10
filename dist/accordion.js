import "./accordion.css";
import { jsx as t, jsxs as f } from "react/jsx-runtime";
import { useState as _ } from "react";
import * as r from "@radix-ui/react-accordion";
import { ChevronDown as V } from "lucide-react";
import { useReducedMotion as j, motion as p } from "motion/react";
import { m as n } from "./chunks/pui-foundation-BrmobllZ.js";
const w = "_accordion_1n00f_2", x = "_item_1n00f_3", M = "_header_1n00f_4", R = "_trigger_1n00f_5", E = "_icon_1n00f_6", T = "_panel_1n00f_10", $ = "_panelInner_1n00f_11", A = "_lg_1n00f_12", B = "_disclosure_1n00f_24", D = "_title_1n00f_24", e = {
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
function C({ value: s, title: i, open: a, children: l }) {
  const o = j();
  return /* @__PURE__ */ f(r.Item, { className: e.item, value: s, children: [
    /* @__PURE__ */ t(r.Header, { className: e.header, children: /* @__PURE__ */ f(r.Trigger, { className: e.trigger, children: [
      /* @__PURE__ */ t("span", { className: e.title, children: i }),
      /* @__PURE__ */ t(p.span, { className: e.icon, initial: !1, animate: { rotate: a ? 180 : 0 }, transition: o ? { duration: 0 } : n.spring.snappy, children: /* @__PURE__ */ t(V, { width: 17, height: 17, "aria-hidden": "true" }) })
    ] }) }),
    /* @__PURE__ */ t(r.Content, { forceMount: !0, asChild: !0, children: /* @__PURE__ */ t(p.div, { className: e.panel, initial: !1, animate: a ? "open" : "closed", variants: o ? H : O, children: /* @__PURE__ */ t(p.div, { className: e.panelInner, variants: o ? P : k, children: l }) }) })
  ] });
}
function K({ items: s, defaultOpen: i = 0, size: a = "md" }) {
  const l = i >= 0 && i < s.length ? String(i) : "", [o, u] = _(l);
  return /* @__PURE__ */ t(r.Root, { className: [e.accordion, a === "lg" ? e.lg : ""].filter(Boolean).join(" "), type: "single", collapsible: !0, value: o, onValueChange: u, children: s.map((c, d) => /* @__PURE__ */ t(C, { value: String(d), title: c.title, open: o === String(d), children: c.content }, `${c.title}-${d}`)) });
}
const h = "section";
function L({ title: s, children: i, open: a, defaultOpen: l = !1, onOpenChange: o, className: u }) {
  const [c, d] = _(l), m = a ?? c;
  function I(S) {
    const g = S === h;
    a === void 0 && d(g), o?.(g);
  }
  return /* @__PURE__ */ t(r.Root, { className: [e.accordion, e.disclosure, u].filter(Boolean).join(" "), type: "single", collapsible: !0, value: m ? h : "", onValueChange: I, children: /* @__PURE__ */ t(C, { value: h, title: s, open: m, children: i }) });
}
export {
  K as Accordion,
  L as Disclosure,
  K as default
};
