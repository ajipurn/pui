import "./checkbox.css";
import "./pui-foundation.css";
import { jsxs as c, jsx as o } from "react/jsx-runtime";
import { forwardRef as j, useId as I, useState as M } from "react";
import * as P from "@radix-ui/react-checkbox";
import { useReducedMotion as R, motion as _ } from "motion/react";
/* empty css                               */
import { m as a } from "./chunks/motion-tokens-CDoU2NWO.js";
const w = "_field_1r0rq_3", B = "_box_1r0rq_4", $ = "_visual_1r0rq_6", F = "_fill_1r0rq_7", S = "_mark_1r0rq_8", T = "_copy_1r0rq_14", e = {
  field: w,
  box: B,
  visual: $,
  fill: F,
  mark: S,
  copy: T
}, W = "M4.25 9.25 L7.25 12.25 L13.75 5.75", z = "M4.75 9 L9 9 L13.25 9", A = j(function({
  label: t,
  description: i,
  id: k,
  className: v,
  checked: l,
  defaultChecked: x,
  onCheckedChange: y,
  indeterminate: d,
  ...m
}, b) {
  const g = I(), s = k ?? g, h = R(), [C, L] = M(
    x ?? !1
  ), p = l ?? C, r = d ? "indeterminate" : p, n = r !== !1, N = (q) => {
    const f = d ? p !== !0 : q;
    l === void 0 && L(f), y?.(f === !0);
  }, u = {
    duration: n ? a.duration.instant : a.duration.fast,
    ease: [...a.ease.standard]
  };
  return /* @__PURE__ */ c("div", { className: e.field, children: [
    /* @__PURE__ */ o(
      P.Root,
      {
        ...m,
        id: s,
        ref: b,
        checked: r,
        onCheckedChange: N,
        className: [e.box, v].filter(Boolean).join(" "),
        "aria-describedby": i ? `${s}-description` : void 0,
        "aria-label": m["aria-label"] ?? (t ? void 0 : "Checkbox"),
        children: /* @__PURE__ */ c("span", { className: e.visual, "aria-hidden": "true", children: [
          /* @__PURE__ */ o(
            _.span,
            {
              className: e.fill,
              initial: !1,
              animate: { opacity: n ? 1 : 0, scale: n ? 1 : 0.6 },
              transition: h ? { duration: 0 } : { scale: a.spring.snappy, opacity: u }
            }
          ),
          /* @__PURE__ */ o(
            "svg",
            {
              className: e.mark,
              viewBox: "0 0 18 18",
              fill: "none",
              focusable: "false",
              children: /* @__PURE__ */ o(
                _.path,
                {
                  initial: !1,
                  animate: {
                    d: r === "indeterminate" ? z : W,
                    pathLength: n ? 1 : 0,
                    opacity: n ? 1 : 0
                  },
                  transition: h ? { duration: 0 } : {
                    d: a.spring.morph,
                    pathLength: a.spring.snappy,
                    opacity: u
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
    t || i ? /* @__PURE__ */ c("div", { className: e.copy, children: [
      t ? /* @__PURE__ */ o("label", { htmlFor: s, children: t }) : null,
      i ? /* @__PURE__ */ o("span", { id: `${s}-description`, children: i }) : null
    ] }) : null
  ] });
});
A.displayName = "Checkbox";
export {
  A as Checkbox
};
