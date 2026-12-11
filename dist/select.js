import "./select.css";
import "./pui-foundation.css";
import { jsxs as l, jsx as e } from "react/jsx-runtime";
import { forwardRef as G, useId as J, useState as v } from "react";
import * as i from "@radix-ui/react-select";
import { useReducedMotion as K, AnimatePresence as L, motion as Q } from "motion/react";
import { ChevronDown as I, ChevronUp as X, Check as Z } from "lucide-react";
/* empty css                               */
import { m as r } from "./chunks/motion-tokens-CDoU2NWO.js";
const ee = "_field_9cn3j_3", te = "_trigger_9cn3j_6", ne = "_valueText_9cn3j_11", ie = "_srOnly_9cn3j_14", oe = "_chevron_9cn3j_15", re = "_hint_9cn3j_17", ce = "_content_9cn3j_19", se = "_viewport_9cn3j_24", ae = "_item_9cn3j_25", le = "_indicator_9cn3j_28", de = "_scrollButton_9cn3j_29", ue = "_error_9cn3j_44", _e = "_xs_9cn3j_47", me = "_sm_9cn3j_48", he = "_lg_9cn3j_49", pe = "_described_9cn3j_53", ve = "_optionHint_9cn3j_54", fe = "_quiet_9cn3j_56", t = {
  field: ee,
  trigger: te,
  valueText: ne,
  srOnly: ie,
  chevron: oe,
  hint: re,
  content: ce,
  "select-in": "_select-in_9cn3j_1",
  "select-out": "_select-out_9cn3j_1",
  viewport: se,
  item: ae,
  indicator: le,
  "indicator-in": "_indicator-in_9cn3j_1",
  scrollButton: de,
  "select-fade": "_select-fade_9cn3j_1",
  "select-fade-out": "_select-fade-out_9cn3j_1",
  error: ue,
  xs: _e,
  sm: me,
  lg: he,
  described: pe,
  optionHint: ve,
  quiet: fe
}, B = "__pui-select-empty__", $ = (o) => o === "" ? B : o, je = (o) => o === B ? "" : o, xe = {
  enter: (o) => ({
    opacity: 0,
    y: `${o * 0.35}em`,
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
  exit: (o) => ({
    opacity: 0,
    y: `${o * -0.3}em`,
    filter: `blur(${r.blur.subtle}px)`,
    transition: {
      duration: r.duration.fast,
      ease: [...r.ease.standard]
    }
  })
}, ye = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: r.duration.instant }
  },
  exit: { opacity: 0, transition: { duration: r.duration.instant } }
}, we = G(
  function({
    label: w,
    hideLabel: T = !1,
    description: h,
    error: d,
    size: k = "md",
    variant: S = "default",
    placeholder: f = "Select an option",
    options: u,
    id: O,
    className: P,
    rootClassName: R,
    disabled: V,
    value: q,
    defaultValue: C,
    onValueChange: H,
    name: p,
    ...z
  }, W) {
    const D = J(), s = O ?? D, j = h ? `${s}-description` : void 0, x = d ? `${s}-error` : void 0, M = K(), [U, E] = v(C), y = q ?? U, a = u.findIndex((n) => n.value === y), c = u[a], F = c ? c.label : f, b = u.some((n) => n.value === ""), [g, A] = v(a), [N, Y] = v(1);
    return g !== a && (A(a), Y(a > g ? 1 : -1)), /* @__PURE__ */ l(
      "div",
      {
        className: [t.field, R].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ e(
            "label",
            {
              htmlFor: s,
              className: T ? t.srOnly : void 0,
              children: w
            }
          ),
          /* @__PURE__ */ l(
            i.Root,
            {
              ...z,
              name: b ? void 0 : p,
              value: c ? $(c.value) : "",
              disabled: V,
              onValueChange: (n) => {
                const _ = je(n);
                E(_), H?.(_);
              },
              children: [
                /* @__PURE__ */ l(
                  i.Trigger,
                  {
                    ref: W,
                    id: s,
                    "aria-describedby": [j, x].filter(Boolean).join(" ") || void 0,
                    "aria-invalid": d ? !0 : void 0,
                    className: [
                      t.trigger,
                      t[k],
                      S === "quiet" && t.quiet,
                      P
                    ].filter(Boolean).join(" "),
                    children: [
                      /* @__PURE__ */ e("span", { className: t.srOnly, children: /* @__PURE__ */ e(i.Value, { placeholder: f }) }),
                      /* @__PURE__ */ e("span", { className: t.valueText, "aria-hidden": "true", children: /* @__PURE__ */ e(L, { initial: !1, custom: N, children: /* @__PURE__ */ e(
                        Q.span,
                        {
                          "data-placeholder": c ? void 0 : "",
                          custom: N,
                          variants: M ? ye : xe,
                          initial: "enter",
                          animate: "center",
                          exit: "exit",
                          children: F
                        },
                        c ? `value-${c.value}` : "placeholder"
                      ) }) }),
                      /* @__PURE__ */ e(i.Icon, { className: t.chevron, children: /* @__PURE__ */ e(I, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
                    ]
                  }
                ),
                /* @__PURE__ */ e(i.Portal, { children: /* @__PURE__ */ l(
                  i.Content,
                  {
                    className: t.content,
                    position: "popper",
                    sideOffset: 4,
                    collisionPadding: 12,
                    children: [
                      /* @__PURE__ */ e(i.ScrollUpButton, { className: t.scrollButton, children: /* @__PURE__ */ e(X, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) }),
                      /* @__PURE__ */ e(i.Viewport, { className: t.viewport, children: u.map((n, _) => {
                        const m = n.description ? `${s}-option-${_}-description` : void 0;
                        return /* @__PURE__ */ l(
                          i.Item,
                          {
                            value: $(n.value),
                            disabled: n.disabled,
                            "aria-describedby": m,
                            className: m ? `${t.item} ${t.described}` : t.item,
                            children: [
                              /* @__PURE__ */ e(i.ItemText, { children: n.label }),
                              m && /* @__PURE__ */ e("span", { id: m, className: t.optionHint, children: n.description }),
                              /* @__PURE__ */ e(i.ItemIndicator, { className: t.indicator, children: /* @__PURE__ */ e(Z, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
                            ]
                          },
                          n.value
                        );
                      }) }),
                      /* @__PURE__ */ e(i.ScrollDownButton, { className: t.scrollButton, children: /* @__PURE__ */ e(I, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
                    ]
                  }
                ) })
              ]
            }
          ),
          b && p !== void 0 && /* @__PURE__ */ e("input", { type: "hidden", name: p, value: y ?? "" }),
          h && /* @__PURE__ */ e("span", { id: j, className: t.hint, children: h }),
          d && /* @__PURE__ */ e("span", { id: x, className: t.error, role: "alert", children: d })
        ]
      }
    );
  }
);
export {
  we as Select
};
