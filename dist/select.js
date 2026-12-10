import "./select.css";
import { jsxs as a, jsx as e } from "react/jsx-runtime";
import { forwardRef as D, useId as P, useState as p } from "react";
import * as i from "@radix-ui/react-select";
import { useReducedMotion as U, AnimatePresence as F, motion as M } from "motion/react";
import { ChevronDown as g, ChevronUp as A, Check as q } from "lucide-react";
import { m as s } from "./chunks/pui-foundation-BrmobllZ.js";
const E = "_field_shli4_2", G = "_trigger_shli4_5", J = "_valueText_shli4_10", K = "_srOnly_shli4_13", L = "_chevron_shli4_14", Q = "_hint_shli4_16", X = "_content_shli4_18", Y = "_viewport_shli4_23", Z = "_item_shli4_24", ee = "_indicator_shli4_27", te = "_scrollButton_shli4_28", ie = "_error_shli4_43", ne = "_xs_shli4_46", se = "_sm_shli4_47", re = "_lg_shli4_48", oe = "_described_shli4_52", le = "_optionHint_shli4_53", t = {
  field: E,
  trigger: G,
  valueText: J,
  srOnly: K,
  chevron: L,
  hint: Q,
  content: X,
  "select-in": "_select-in_shli4_1",
  "select-out": "_select-out_shli4_1",
  viewport: Y,
  item: Z,
  indicator: ee,
  "indicator-in": "_indicator-in_shli4_1",
  scrollButton: te,
  "select-fade": "_select-fade_shli4_1",
  "select-fade-out": "_select-fade-out_shli4_1",
  error: ie,
  xs: ne,
  sm: se,
  lg: re,
  described: oe,
  optionHint: le
}, ae = {
  enter: (c) => ({
    opacity: 0,
    y: `${c * 0.35}em`,
    filter: `blur(${s.blur.soft}px)`
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: s.duration.standard,
      ease: [...s.ease.enter]
    }
  },
  exit: (c) => ({
    opacity: 0,
    y: `${c * -0.3}em`,
    filter: `blur(${s.blur.subtle}px)`,
    transition: {
      duration: s.duration.fast,
      ease: [...s.ease.standard]
    }
  })
}, ce = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: s.duration.instant }
  },
  exit: { opacity: 0, transition: { duration: s.duration.instant } }
}, pe = D(
  function({
    label: N,
    hideLabel: I = !1,
    description: _,
    error: d,
    size: $ = "md",
    placeholder: v = "Select an option",
    options: u,
    id: w,
    className: B,
    disabled: S,
    onValueChange: T,
    ...m
  }, V) {
    const k = P(), r = w ?? k, f = _ ? `${r}-description` : void 0, x = d ? `${r}-error` : void 0, O = U(), [C, H] = p(
      m.defaultValue ?? ""
    ), o = m.value ?? C, l = u.findIndex((n) => n.value === o), j = o ? u[l]?.label ?? "" : v, [b, z] = p(l), [y, R] = p(1);
    return b !== l && (z(l), R(l > b ? 1 : -1)), /* @__PURE__ */ a("div", { className: t.field, children: [
      /* @__PURE__ */ e(
        "label",
        {
          htmlFor: r,
          className: I ? t.srOnly : void 0,
          children: N
        }
      ),
      /* @__PURE__ */ a(
        i.Root,
        {
          ...m,
          disabled: S,
          onValueChange: (n) => {
            H(n), T?.(n);
          },
          children: [
            /* @__PURE__ */ a(
              i.Trigger,
              {
                ref: V,
                id: r,
                "aria-describedby": [f, x].filter(Boolean).join(" ") || void 0,
                "aria-invalid": d ? !0 : void 0,
                className: [t.trigger, t[$], B].filter(Boolean).join(" "),
                children: [
                  /* @__PURE__ */ e("span", { className: t.srOnly, children: /* @__PURE__ */ e(i.Value, { placeholder: v }) }),
                  /* @__PURE__ */ e("span", { className: t.valueText, "aria-hidden": "true", children: /* @__PURE__ */ e(F, { initial: !1, custom: y, children: /* @__PURE__ */ e(
                    M.span,
                    {
                      "data-placeholder": o ? void 0 : "",
                      custom: y,
                      variants: O ? ce : ae,
                      initial: "enter",
                      animate: "center",
                      exit: "exit",
                      children: j
                    },
                    o ? `value-${o}` : "placeholder"
                  ) }) }),
                  /* @__PURE__ */ e(i.Icon, { className: t.chevron, children: /* @__PURE__ */ e(g, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
                ]
              }
            ),
            /* @__PURE__ */ e(i.Portal, { children: /* @__PURE__ */ a(
              i.Content,
              {
                className: t.content,
                position: "popper",
                sideOffset: 4,
                collisionPadding: 12,
                children: [
                  /* @__PURE__ */ e(i.ScrollUpButton, { className: t.scrollButton, children: /* @__PURE__ */ e(A, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) }),
                  /* @__PURE__ */ e(i.Viewport, { className: t.viewport, children: u.map((n, W) => {
                    const h = n.description ? `${r}-option-${W}-description` : void 0;
                    return /* @__PURE__ */ a(
                      i.Item,
                      {
                        value: n.value,
                        disabled: n.disabled,
                        "aria-describedby": h,
                        className: h ? `${t.item} ${t.described}` : t.item,
                        children: [
                          /* @__PURE__ */ e(i.ItemText, { children: n.label }),
                          h && /* @__PURE__ */ e("span", { id: h, className: t.optionHint, children: n.description }),
                          /* @__PURE__ */ e(i.ItemIndicator, { className: t.indicator, children: /* @__PURE__ */ e(q, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
                        ]
                      },
                      n.value
                    );
                  }) }),
                  /* @__PURE__ */ e(i.ScrollDownButton, { className: t.scrollButton, children: /* @__PURE__ */ e(g, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
                ]
              }
            ) })
          ]
        }
      ),
      _ && /* @__PURE__ */ e("span", { id: f, className: t.hint, children: _ }),
      d && /* @__PURE__ */ e("span", { id: x, className: t.error, role: "alert", children: d })
    ] });
  }
);
export {
  pe as Select
};
