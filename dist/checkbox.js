import "./checkbox.css";
import { jsxs as c, jsx as t } from "react/jsx-runtime";
import { forwardRef as I, useId as M, useState as P } from "react";
import * as R from "@radix-ui/react-checkbox";
import { useReducedMotion as w, motion as b } from "motion/react";
import { m as n } from "./chunks/pui-foundation-BrmobllZ.js";
const B = "_field_btnt6_3", $ = "_box_btnt6_4", F = "_visual_btnt6_6", S = "_fill_btnt6_7", T = "_mark_btnt6_8", W = "_copy_btnt6_14", o = {
  field: B,
  box: $,
  visual: F,
  fill: S,
  mark: T,
  copy: W
}, q = "M4.25 9.25 L7.25 12.25 L13.75 5.75", z = "M4.75 9 L9 9 L13.25 9", A = I(function({
  label: e,
  description: i,
  id: _,
  className: k,
  checked: l,
  defaultChecked: v,
  onCheckedChange: x,
  indeterminate: d,
  ...m
}, y) {
  const g = M(), s = _ ?? g, h = w(), [C, L] = P(
    v ?? !1
  ), u = l ?? C, r = d ? "indeterminate" : u, a = r !== !1, N = (j) => {
    const p = d ? u !== !0 : j;
    l === void 0 && L(p), x?.(p === !0);
  }, f = {
    duration: a ? n.duration.instant : n.duration.fast,
    ease: [...n.ease.standard]
  };
  return /* @__PURE__ */ c("div", { className: o.field, children: [
    /* @__PURE__ */ t(
      R.Root,
      {
        ...m,
        id: s,
        ref: y,
        checked: r,
        onCheckedChange: N,
        className: [o.box, k].filter(Boolean).join(" "),
        "aria-describedby": i ? `${s}-description` : void 0,
        "aria-label": m["aria-label"] ?? (e ? void 0 : "Checkbox"),
        children: /* @__PURE__ */ c("span", { className: o.visual, "aria-hidden": "true", children: [
          /* @__PURE__ */ t(
            b.span,
            {
              className: o.fill,
              initial: !1,
              animate: { opacity: a ? 1 : 0, scale: a ? 1 : 0.6 },
              transition: h ? { duration: 0 } : { scale: n.spring.snappy, opacity: f }
            }
          ),
          /* @__PURE__ */ t(
            "svg",
            {
              className: o.mark,
              viewBox: "0 0 18 18",
              fill: "none",
              focusable: "false",
              children: /* @__PURE__ */ t(
                b.path,
                {
                  initial: !1,
                  animate: {
                    d: r === "indeterminate" ? z : q,
                    pathLength: a ? 1 : 0,
                    opacity: a ? 1 : 0
                  },
                  transition: h ? { duration: 0 } : {
                    d: n.spring.morph,
                    pathLength: n.spring.snappy,
                    opacity: f
                  },
                  stroke: "currentColor",
                  strokeWidth: 1.75,
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              )
            }
          )
        ] })
      }
    ),
    e || i ? /* @__PURE__ */ c("div", { className: o.copy, children: [
      e ? /* @__PURE__ */ t("label", { htmlFor: s, children: e }) : null,
      i ? /* @__PURE__ */ t("span", { id: `${s}-description`, children: i }) : null
    ] }) : null
  ] });
});
A.displayName = "Checkbox";
export {
  A as Checkbox
};
