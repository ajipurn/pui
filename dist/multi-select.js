import "./multi-select.css";
import "./pui-foundation.css";
import { jsxs as b, jsx as a } from "react/jsx-runtime";
import { isComposing as pt } from "@ui-sdk/core";
import { u as ht } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { AnimatePresence as w, motion as d } from "motion/react";
import { ChevronDown as mt, X as ft } from "lucide-react";
import { useId as yt, useRef as B, useState as g, useMemo as W, useEffect as bt, useCallback as gt } from "react";
import { m as e } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as _t } from "./chunks/overlay-scrollbars-2wFbGt6t.js";
import { u as vt, n as wt } from "./chunks/use-option-window-BevnTUKg.js";
import { u as xt } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { c as f } from "./chunks/control.module-Cw6XsFy9.js";
const kt = "_field_cdmq2_3", Nt = "_control_cdmq2_4", $t = "_trigger_cdmq2_6", qt = "_hasClear_cdmq2_20", Ct = "_chevron_cdmq2_20", Dt = "_value_cdmq2_21", St = "_placeholder_cdmq2_23", Ot = "_slot_cdmq2_25", Mt = "_more_cdmq2_26", It = "_chip_cdmq2_27", Lt = "_count_cdmq2_47", jt = "_srOnly_cdmq2_49", Et = "_clear_cdmq2_51", Pt = "_menu_cdmq2_76", Rt = "_viewport_cdmq2_96", zt = "_option_cdmq2_98", At = "_check_cdmq2_121", n = {
  field: kt,
  control: Nt,
  trigger: $t,
  hasClear: qt,
  chevron: Ct,
  value: Dt,
  placeholder: St,
  slot: Ot,
  more: Mt,
  chip: It,
  count: Lt,
  srOnly: jt,
  clear: Et,
  menu: Pt,
  viewport: Rt,
  option: zt,
  check: At
}, x = e.ease.enter, _ = e.ease.standard, U = {
  hidden: { width: 0, opacity: 0 },
  shown: {
    width: "auto",
    opacity: 1,
    transition: {
      width: e.spring.smooth,
      opacity: { duration: e.duration.fast, ease: x }
    }
  },
  gone: {
    width: 0,
    opacity: 0,
    transition: {
      width: e.spring.smooth,
      opacity: { duration: e.duration.instant, ease: _ }
    }
  }
}, F = {
  hidden: { scale: 0.9, filter: `blur(${e.blur.soft}px)` },
  shown: {
    scale: 1,
    filter: "blur(0px)",
    transition: {
      ...e.spring.snappy,
      filter: { duration: e.duration.standard, ease: x }
    }
  },
  gone: {
    scale: 0.9,
    filter: `blur(${e.blur.subtle}px)`,
    transition: { duration: e.duration.instant, ease: _ }
  }
}, Tt = {
  hidden: { opacity: 0 },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: e.duration.instant }
  },
  gone: { opacity: 0, transition: { duration: e.duration.instant } }
}, u = { duration: 0 }, H = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: u },
  gone: { opacity: 0, transition: u }
}, K = {
  hidden: { opacity: 0 },
  shown: { width: "auto", opacity: 1, transition: u },
  gone: { opacity: 0, transition: u }
}, V = {
  hidden: { scale: 1, filter: "blur(0px)" },
  shown: { scale: 1, filter: "blur(0px)" },
  gone: { scale: 1, filter: "blur(0px)" }
}, Bt = {
  hidden: (l) => ({
    opacity: 0,
    y: `${l * 0.5}em`,
    filter: `blur(${e.blur.subtle}px)`
  }),
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: e.duration.standard, ease: x }
  },
  gone: (l) => ({
    opacity: 0,
    y: `${l * -0.5}em`,
    filter: `blur(${e.blur.subtle}px)`,
    transition: { duration: e.duration.instant, ease: _ }
  })
};
function Wt({ reduce: l }) {
  return /* @__PURE__ */ a(
    "svg",
    {
      className: n.check,
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ a(
        d.path,
        {
          d: "M4 12.5 9 17.5 20 6.5",
          initial: l ? !1 : { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          exit: l ? { opacity: 0 } : { pathLength: 0, opacity: 0 },
          transition: l ? u : {
            pathLength: {
              duration: e.duration.standard,
              ease: x
            },
            opacity: { duration: e.duration.instant }
          }
        }
      )
    }
  );
}
function ee({
  label: l,
  options: c,
  value: D,
  defaultValue: X = [],
  onValueChange: G,
  placeholder: S = "Select options",
  description: O,
  maxVisible: J = 2,
  disabled: y = !1,
  className: Q
}) {
  const v = yt(), M = `${v}-label`, I = `${v}-value`, L = B(null), [Y, Z] = g(X), [s, p] = g(!1), [k, N] = g(-1), h = c[k] && !c[k].disabled ? k : -1, j = (t) => v + "-option-" + t, r = D ?? Y, $ = W(() => new Set(r), [r]), tt = W(() => new Map(c.map((t) => [t.value, t.label])), [c]), E = (t) => tt.get(t) ?? t, P = r.slice(0, J).map((t) => ({ value: t, label: E(t) })), m = Math.max(0, r.length - P.length), [et, at] = g(s);
  et !== s && (at(s), s || N(-1));
  const [R, nt] = g(m), [z, it] = g(1);
  R !== m && (nt(m), it(m > R ? 1 : -1)), ht(s, L, () => p(!1)), bt(() => {
    y && p(!1);
  }, [y]);
  const A = (t) => {
    D === void 0 && Z(t), G?.(t);
  }, T = (t) => {
    y || t.disabled || A(
      $.has(t.value) ? r.filter((o) => o !== t.value) : [...r, t.value]
    );
  }, ot = () => {
    A([]), p(!1);
  }, i = xt(), q = B(null), st = gt((t) => {
    q.current = t;
    const o = _t(t);
    return () => {
      o?.(), q.current = null;
    };
  }, []), { mapOptions: rt, listStyle: lt, pageSize: ct } = vt(q, s ? c.length : 0, h), dt = (t) => {
    if (!pt(t) && !y) {
      if (t.key === "Enter" && s && h >= 0) {
        t.preventDefault(), T(c[h]);
        return;
      }
      if (t.key === "Enter" || t.key === " ") {
        t.preventDefault(), p((o) => !o);
        return;
      }
      if (t.key === "Escape") {
        p(!1);
        return;
      }
      if (t.key === "Tab" && p(!1), ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].includes(t.key)) {
        const o = wt(c, h, t.key, ct);
        if (o < 0) return;
        t.preventDefault(), p(!0), N(o);
      }
    }
  };
  return /* @__PURE__ */ b(
    "div",
    {
      ref: L,
      className: [f.field, n.field, Q].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ a("span", { id: M, className: f.label, children: l }),
        /* @__PURE__ */ b("div", { className: n.control, children: [
          /* @__PURE__ */ b(
            "button",
            {
              type: "button",
              className: [
                f.control,
                f.focus,
                f.input,
                f.md,
                n.trigger,
                r.length > 0 && n.hasClear
              ].filter(Boolean).join(" "),
              disabled: y,
              "aria-labelledby": `${M} ${I}`,
              role: "combobox",
              "aria-haspopup": "listbox",
              "aria-expanded": s,
              "aria-controls": s ? `${v}-listbox` : void 0,
              "aria-activedescendant": s && h >= 0 ? j(h) : void 0,
              onClick: () => p((t) => !t),
              onKeyDown: dt,
              children: [
                /* @__PURE__ */ a("span", { id: I, className: n.srOnly, children: r.length ? r.map(E).join(", ") : S }),
                /* @__PURE__ */ a("span", { className: n.value, "aria-hidden": "true", children: /* @__PURE__ */ b(w, { initial: !1, children: [
                  P.map((t) => /* @__PURE__ */ a(
                    d.span,
                    {
                      className: n.slot,
                      variants: i ? K : U,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: /* @__PURE__ */ a(
                        d.span,
                        {
                          className: n.chip,
                          variants: i ? V : F,
                          children: t.label
                        }
                      )
                    },
                    `chip-${t.value}`
                  )),
                  m > 0 && /* @__PURE__ */ a(
                    d.span,
                    {
                      className: n.slot,
                      variants: i ? K : U,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: /* @__PURE__ */ b(
                        d.span,
                        {
                          className: n.more,
                          variants: i ? V : F,
                          children: [
                            "+",
                            /* @__PURE__ */ a("span", { className: n.count, children: /* @__PURE__ */ a(w, { initial: !1, custom: z, children: /* @__PURE__ */ a(
                              d.span,
                              {
                                custom: z,
                                variants: i ? H : Bt,
                                initial: "hidden",
                                animate: "shown",
                                exit: "gone",
                                children: m
                              },
                              m
                            ) }) })
                          ]
                        }
                      )
                    },
                    "more"
                  ),
                  !r.length && /* @__PURE__ */ a(
                    d.span,
                    {
                      className: n.placeholder,
                      variants: i ? H : Tt,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: S
                    },
                    "placeholder"
                  )
                ] }) }),
                /* @__PURE__ */ a(
                  mt,
                  {
                    className: n.chevron,
                    size: 16,
                    "aria-hidden": "true"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ a(w, { initial: !1, children: r.length > 0 && !y && /* @__PURE__ */ a(
            d.button,
            {
              type: "button",
              "aria-label": "Clear selections",
              className: n.clear,
              onClick: ot,
              initial: i ? !1 : {
                opacity: 0,
                scale: 0.7,
                filter: `blur(${e.blur.subtle}px)`
              },
              animate: {
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                transition: i ? u : {
                  ...e.spring.snappy,
                  opacity: { duration: e.duration.fast }
                }
              },
              exit: {
                opacity: 0,
                ...i ? {} : {
                  scale: 0.7,
                  filter: `blur(${e.blur.subtle}px)`
                },
                transition: i ? u : { duration: e.duration.instant, ease: _ }
              },
              whileTap: {
                scale: i ? 1 : 0.96,
                transition: {
                  duration: e.duration.instant,
                  ease: _
                }
              },
              children: /* @__PURE__ */ a(ft, { size: 14, "aria-hidden": "true" })
            }
          ) }),
          /* @__PURE__ */ a(w, { initial: !1, children: s && /* @__PURE__ */ a(
            d.div,
            {
              id: `${v}-listbox`,
              className: n.menu,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": "true",
              initial: i ? !1 : { opacity: 0, y: -6, scale: 0.97 },
              animate: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: i ? u : {
                  ...e.spring.snappy,
                  opacity: {
                    duration: e.duration.fast,
                    ease: x
                  }
                }
              },
              exit: {
                opacity: 0,
                ...i ? {} : { y: -4, scale: 0.98 },
                transition: i ? u : { duration: e.duration.instant, ease: _ }
              },
              children: /* @__PURE__ */ a("div", { ref: st, className: n.viewport, "data-slot": "multi-select-viewport", children: /* @__PURE__ */ a("div", { style: lt, children: rt(c, (t, o, ut) => /* @__PURE__ */ b(
                "button",
                {
                  type: "button",
                  role: "option",
                  id: j(o),
                  style: ut,
                  tabIndex: -1,
                  "aria-selected": $.has(t.value),
                  "aria-disabled": t.disabled || void 0,
                  "aria-setsize": c.length,
                  "aria-posinset": o + 1,
                  className: n.option,
                  "data-active": h === o,
                  disabled: t.disabled,
                  onMouseDown: (C) => C.preventDefault(),
                  onPointerMove: (C) => {
                    !t.disabled && C.pointerType !== "touch" && h !== o && N(o);
                  },
                  onClick: () => T(t),
                  children: [
                    /* @__PURE__ */ a("span", { children: t.label }),
                    /* @__PURE__ */ a(w, { initial: !1, children: $.has(t.value) && /* @__PURE__ */ a(Wt, { reduce: i }, "check") })
                  ]
                },
                t.value
              )) }) })
            }
          ) })
        ] }),
        O && /* @__PURE__ */ a("span", { className: f.message, children: O })
      ]
    }
  );
}
export {
  ee as MultiSelect
};
