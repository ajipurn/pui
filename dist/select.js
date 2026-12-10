import "./select.css";
import { jsxs as l, jsx as e } from "react/jsx-runtime";
import { forwardRef as O, useId as z, useState as h } from "react";
import * as t from "@radix-ui/react-select";
import { useReducedMotion as R, AnimatePresence as W, motion as j } from "motion/react";
import { ChevronDown as f, ChevronUp as D, Check as P } from "lucide-react";
import { m as r } from "./chunks/pui-foundation-BrmobllZ.js";
const U = "_field_1uy0m_2", F = "_trigger_1uy0m_5", M = "_valueText_1uy0m_10", A = "_srOnly_1uy0m_13", q = "_chevron_1uy0m_14", E = "_hint_1uy0m_16", G = "_content_1uy0m_18", H = "_viewport_1uy0m_23", J = "_item_1uy0m_24", K = "_indicator_1uy0m_27", L = "_scrollButton_1uy0m_28", n = {
  field: U,
  trigger: F,
  valueText: M,
  srOnly: A,
  chevron: q,
  hint: E,
  content: G,
  viewport: H,
  item: J,
  indicator: K,
  scrollButton: L
}, Q = {
  enter: (s) => ({
    opacity: 0,
    y: `${s * 0.35}em`,
    filter: `blur(${r.blur.soft}px)`
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: r.duration.standard,
      ease: [...r.ease.enter]
    }
  },
  exit: (s) => ({
    opacity: 0,
    y: `${s * -0.3}em`,
    filter: `blur(${r.blur.subtle}px)`,
    transition: {
      duration: r.duration.fast,
      ease: [...r.ease.standard]
    }
  })
}, X = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: r.duration.instant }
  },
  exit: { opacity: 0, transition: { duration: r.duration.instant } }
}, ie = O(
  function({
    label: x,
    description: c,
    placeholder: _ = "Select an option",
    options: d,
    id: b,
    className: g,
    disabled: I,
    onValueChange: N,
    ...u
  }, w) {
    const B = z(), m = b ?? B, v = c ? `${m}-description` : void 0, S = R(), [T, V] = h(
      u.defaultValue ?? ""
    ), o = u.value ?? T, a = d.findIndex((i) => i.value === o), k = o ? d[a]?.label ?? "" : _, [p, $] = h(a), [y, C] = h(1);
    return p !== a && ($(a), C(a > p ? 1 : -1)), /* @__PURE__ */ l("div", { className: n.field, children: [
      /* @__PURE__ */ e("label", { htmlFor: m, children: x }),
      /* @__PURE__ */ l(
        t.Root,
        {
          ...u,
          disabled: I,
          onValueChange: (i) => {
            V(i), N?.(i);
          },
          children: [
            /* @__PURE__ */ l(
              t.Trigger,
              {
                ref: w,
                id: m,
                "aria-describedby": v,
                className: [n.trigger, g].filter(Boolean).join(" "),
                children: [
                  /* @__PURE__ */ e("span", { className: n.srOnly, children: /* @__PURE__ */ e(t.Value, { placeholder: _ }) }),
                  /* @__PURE__ */ e("span", { className: n.valueText, "aria-hidden": "true", children: /* @__PURE__ */ e(W, { initial: !1, custom: y, children: /* @__PURE__ */ e(
                    j.span,
                    {
                      "data-placeholder": o ? void 0 : "",
                      custom: y,
                      variants: S ? X : Q,
                      initial: "enter",
                      animate: "center",
                      exit: "exit",
                      children: k
                    },
                    o ? `value-${o}` : "placeholder"
                  ) }) }),
                  /* @__PURE__ */ e(t.Icon, { className: n.chevron, children: /* @__PURE__ */ e(f, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
                ]
              }
            ),
            /* @__PURE__ */ e(t.Portal, { children: /* @__PURE__ */ l(
              t.Content,
              {
                className: n.content,
                position: "popper",
                sideOffset: 4,
                collisionPadding: 12,
                children: [
                  /* @__PURE__ */ e(t.ScrollUpButton, { className: n.scrollButton, children: /* @__PURE__ */ e(D, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) }),
                  /* @__PURE__ */ e(t.Viewport, { className: n.viewport, children: d.map((i) => /* @__PURE__ */ l(
                    t.Item,
                    {
                      value: i.value,
                      disabled: i.disabled,
                      className: n.item,
                      children: [
                        /* @__PURE__ */ e(t.ItemText, { children: i.label }),
                        /* @__PURE__ */ e(t.ItemIndicator, { className: n.indicator, children: /* @__PURE__ */ e(P, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
                      ]
                    },
                    i.value
                  )) }),
                  /* @__PURE__ */ e(t.ScrollDownButton, { className: n.scrollButton, children: /* @__PURE__ */ e(f, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
                ]
              }
            ) })
          ]
        }
      ),
      c && /* @__PURE__ */ e("span", { id: v, className: n.hint, children: c })
    ] });
  }
);
export {
  ie as Select
};
