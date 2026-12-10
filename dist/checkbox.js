import "./checkbox.css";
import { jsxs as c, jsx as t } from "react/jsx-runtime";
import { forwardRef as L, useId as N, useState as j } from "react";
import * as I from "@radix-ui/react-checkbox";
import { useReducedMotion as M, motion as p } from "motion/react";
import { m as n } from "./chunks/pui-foundation-BrmobllZ.js";
const P = "_field_btnt6_3", R = "_box_btnt6_4", w = "_visual_btnt6_6", B = "_fill_btnt6_7", $ = "_mark_btnt6_8", F = "_copy_btnt6_14", a = {
  field: P,
  box: R,
  visual: w,
  fill: B,
  mark: $,
  copy: F
}, S = "M4.25 9.25 L7.25 12.25 L13.75 5.75", T = "M4.75 9 L9 9 L13.25 9", W = L(function({
  label: e,
  description: i,
  id: u,
  className: b,
  checked: l,
  defaultChecked: _,
  onCheckedChange: k,
  ...d
}, y) {
  const v = N(), s = u ?? v, m = M(), [x, g] = j(
    _ ?? !1
  ), r = l ?? x, o = r !== !1, C = (f) => {
    l === void 0 && g(f), k?.(f);
  }, h = {
    duration: o ? n.duration.instant : n.duration.fast,
    ease: [...n.ease.standard]
  };
  return /* @__PURE__ */ c("div", { className: a.field, children: [
    /* @__PURE__ */ t(
      I.Root,
      {
        ...d,
        id: s,
        ref: y,
        checked: r,
        onCheckedChange: C,
        className: [a.box, b].filter(Boolean).join(" "),
        "aria-describedby": i ? `${s}-description` : void 0,
        "aria-label": d["aria-label"] ?? (e ? void 0 : "Checkbox"),
        children: /* @__PURE__ */ c("span", { className: a.visual, "aria-hidden": "true", children: [
          /* @__PURE__ */ t(
            p.span,
            {
              className: a.fill,
              initial: !1,
              animate: { opacity: o ? 1 : 0, scale: o ? 1 : 0.6 },
              transition: m ? { duration: 0 } : { scale: n.spring.snappy, opacity: h }
            }
          ),
          /* @__PURE__ */ t(
            "svg",
            {
              className: a.mark,
              viewBox: "0 0 18 18",
              fill: "none",
              focusable: "false",
              children: /* @__PURE__ */ t(
                p.path,
                {
                  initial: !1,
                  animate: {
                    d: r === "indeterminate" ? T : S,
                    pathLength: o ? 1 : 0,
                    opacity: o ? 1 : 0
                  },
                  transition: m ? { duration: 0 } : {
                    d: n.spring.morph,
                    pathLength: n.spring.snappy,
                    opacity: h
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
    e || i ? /* @__PURE__ */ c("div", { className: a.copy, children: [
      e ? /* @__PURE__ */ t("label", { htmlFor: s, children: e }) : null,
      i ? /* @__PURE__ */ t("span", { id: `${s}-description`, children: i }) : null
    ] }) : null
  ] });
});
W.displayName = "Checkbox";
export {
  W as Checkbox
};
