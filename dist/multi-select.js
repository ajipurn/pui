import "./multi-select.css";
import "./pui-foundation.css";
import { jsxs as y, jsx as a } from "react/jsx-runtime";
import { isComposing as _e, isTypeaheadKey as ve } from "@ui-sdk/core";
import { u as ke } from "./chunks/option-position-GZPTlh7V.js";
import { u as we } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as xe } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { AnimatePresence as k, motion as h } from "motion/react";
import { IconChevronDown as je, IconX as ze } from "@tabler/icons-react";
import { useId as Ne, useRef as K, useState as _, useMemo as S, useEffect as $e, useCallback as Ce } from "react";
import { m as t } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as De } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as Se, n as Oe } from "./chunks/use-option-window-BevnTUKg.js";
import { u as Ie } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { c as b } from "./chunks/control.module-Dnxrmv0v.js";
const Me = "_field_zykoj_3", Le = "_control_zykoj_4", Ee = "_trigger_zykoj_6", Pe = "_hasClear_zykoj_20", Re = "_chevron_zykoj_20", Te = "_value_zykoj_21", Ae = "_placeholder_zykoj_23", Be = "_slot_zykoj_25", Fe = "_more_zykoj_26", We = "_chip_zykoj_27", Ke = "_count_zykoj_47", Ue = "_srOnly_zykoj_49", He = "_clear_zykoj_51", Ve = "_menu_zykoj_76", Xe = "_viewport_zykoj_95", qe = "_option_zykoj_97", Ge = "_check_zykoj_120", Je = "_empty_zykoj_122", i = {
  field: Me,
  control: Le,
  trigger: Ee,
  hasClear: Pe,
  chevron: Re,
  value: Te,
  placeholder: Ae,
  slot: Be,
  more: Fe,
  chip: We,
  count: Ke,
  srOnly: Ue,
  clear: He,
  menu: Ve,
  viewport: Xe,
  option: qe,
  check: Ge,
  empty: Je
}, w = t.ease.enter, v = t.ease.standard, U = {
  hidden: { width: 0, opacity: 0 },
  shown: {
    width: "auto",
    opacity: 1,
    transition: {
      width: t.spring.smooth,
      opacity: { duration: t.duration.fast, ease: w }
    }
  },
  gone: {
    width: 0,
    opacity: 0,
    transition: {
      width: t.spring.smooth,
      opacity: { duration: t.duration.instant, ease: v }
    }
  }
}, H = {
  hidden: { scale: 0.9, filter: `blur(${t.blur.soft}px)` },
  shown: {
    scale: 1,
    filter: "blur(0px)",
    transition: {
      ...t.spring.snappy,
      filter: { duration: t.duration.standard, ease: w }
    }
  },
  gone: {
    scale: 0.9,
    filter: `blur(${t.blur.subtle}px)`,
    transition: { duration: t.duration.instant, ease: v }
  }
}, Qe = {
  hidden: { opacity: 0 },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: t.duration.instant }
  },
  gone: { opacity: 0, transition: { duration: t.duration.instant } }
}, m = { duration: 0 }, V = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: m },
  gone: { opacity: 0, transition: m }
}, X = {
  hidden: { opacity: 0 },
  shown: { width: "auto", opacity: 1, transition: m },
  gone: { opacity: 0, transition: m }
}, q = {
  hidden: { scale: 1, filter: "blur(0px)" },
  shown: { scale: 1, filter: "blur(0px)" },
  gone: { scale: 1, filter: "blur(0px)" }
}, Ye = {
  hidden: (c) => ({
    opacity: 0,
    y: `${c * 0.5}em`,
    filter: `blur(${t.blur.subtle}px)`
  }),
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: t.duration.standard, ease: w }
  },
  gone: (c) => ({
    opacity: 0,
    y: `${c * -0.5}em`,
    filter: `blur(${t.blur.subtle}px)`,
    transition: { duration: t.duration.instant, ease: v }
  })
};
function Ze({ reduce: c }) {
  return /* @__PURE__ */ a(
    "svg",
    {
      className: i.check,
      width: "var(--pui-icon-md)",
      height: "var(--pui-icon-md)",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "var(--pui-icon-stroke, 2)",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ a(
        h.path,
        {
          d: "M4 12.5 9 17.5 20 6.5",
          initial: c ? !1 : { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          exit: c ? { opacity: 0 } : { pathLength: 0, opacity: 0 },
          transition: c ? m : {
            pathLength: {
              duration: t.duration.standard,
              ease: w
            },
            opacity: { duration: t.duration.instant }
          }
        }
      )
    }
  );
}
function mt({
  label: c,
  options: r,
  value: O,
  defaultValue: G = [],
  onValueChange: J,
  placeholder: I = "Select options",
  description: j,
  emptyMessage: Q = "No options available",
  clearLabel: Y = "Clear selections",
  maxVisible: Z = 2,
  disabled: g = !1,
  className: ee
}) {
  const d = Ne(), M = `${d}-label`, L = `${d}-value`, E = K(null), [te, ae] = _(G), [s, u] = _(!1), { refs: z, floatingStyles: ie, placement: ne } = ke(s, !1), oe = we(s), se = S(() => r.map((e) => e.disabled ? "" : e.label), [r]), [N, x] = _(-1), p = r[N] && !r[N].disabled ? N : -1, P = (e) => d + "-option-" + e, l = O ?? te, $ = S(() => new Set(l), [l]), re = S(() => new Map(r.map((e) => [e.value, e.label])), [r]), R = (e) => re.get(e) ?? e, T = l.slice(0, Z).map((e) => ({ value: e, label: R(e) })), f = Math.max(0, l.length - T.length), [le, ce] = _(s);
  le !== s && (ce(s), s || x(-1));
  const [A, de] = _(f), [B, ue] = _(1);
  A !== f && (de(f), ue(f > A ? 1 : -1)), xe(s, E, () => u(!1)), $e(() => {
    g && u(!1);
  }, [g]);
  const F = (e) => {
    O === void 0 && ae(e), J?.(e);
  }, W = (e) => {
    g || e.disabled || F(
      $.has(e.value) ? l.filter((n) => n !== e.value) : [...l, e.value]
    );
  }, pe = () => {
    z.reference.current?.focus({ preventScroll: !0 }), F([]), u(!1);
  }, o = Ie(), C = K(null), he = Ce((e) => {
    C.current = e;
    const n = De(e);
    return () => {
      n?.(), C.current = null;
    };
  }, []), { mapOptions: me, listStyle: fe, pageSize: ye } = Se(C, s ? r.length : 0, p), be = (e) => {
    if (!_e(e) && !g) {
      if (e.key !== " " && ve(e.nativeEvent)) {
        const n = oe(e.key, se, p);
        n >= 0 && (e.preventDefault(), u(!0), x(n));
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && s && p >= 0) {
        e.preventDefault(), W(r[p]);
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault(), u((n) => !n);
        return;
      }
      if (e.key === "Escape") {
        u(!1);
        return;
      }
      if (e.key === "Tab" && u(!1), ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].includes(e.key)) {
        const n = Oe(r, p, e.key, ye);
        if (n < 0) return;
        e.preventDefault(), u(!0), x(n);
      }
    }
  };
  return /* @__PURE__ */ y(
    "div",
    {
      ref: E,
      className: [b.field, i.field, ee].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ a("label", { id: M, className: b.label, htmlFor: d, children: c }),
        /* @__PURE__ */ y("div", { className: i.control, children: [
          /* @__PURE__ */ y(
            "button",
            {
              type: "button",
              ref: z.setReference,
              id: d,
              "aria-describedby": j ? d + "-hint" : void 0,
              className: [
                b.control,
                b.focus,
                b.input,
                b.md,
                i.trigger,
                l.length > 0 && i.hasClear
              ].filter(Boolean).join(" "),
              disabled: g,
              "aria-labelledby": `${M} ${L}`,
              role: "combobox",
              "aria-haspopup": "listbox",
              "aria-expanded": s,
              "aria-controls": s ? `${d}-listbox` : void 0,
              "aria-activedescendant": s && p >= 0 ? P(p) : void 0,
              onClick: () => u((e) => !e),
              onKeyDown: be,
              children: [
                /* @__PURE__ */ a("span", { id: L, className: i.srOnly, children: l.length ? l.map(R).join(", ") : I }),
                /* @__PURE__ */ a("span", { className: i.value, "aria-hidden": "true", children: /* @__PURE__ */ y(k, { initial: !1, children: [
                  T.map((e) => /* @__PURE__ */ a(
                    h.span,
                    {
                      className: i.slot,
                      variants: o ? X : U,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: /* @__PURE__ */ a(
                        h.span,
                        {
                          className: i.chip,
                          variants: o ? q : H,
                          children: e.label
                        }
                      )
                    },
                    `chip-${e.value}`
                  )),
                  f > 0 && /* @__PURE__ */ a(
                    h.span,
                    {
                      className: i.slot,
                      variants: o ? X : U,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: /* @__PURE__ */ y(
                        h.span,
                        {
                          className: i.more,
                          variants: o ? q : H,
                          children: [
                            "+",
                            /* @__PURE__ */ a("span", { className: i.count, children: /* @__PURE__ */ a(k, { initial: !1, custom: B, children: /* @__PURE__ */ a(
                              h.span,
                              {
                                custom: B,
                                variants: o ? V : Ye,
                                initial: "hidden",
                                animate: "shown",
                                exit: "gone",
                                children: f
                              },
                              f
                            ) }) })
                          ]
                        }
                      )
                    },
                    "more"
                  ),
                  !l.length && /* @__PURE__ */ a(
                    h.span,
                    {
                      className: i.placeholder,
                      variants: o ? V : Qe,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: I
                    },
                    "placeholder"
                  )
                ] }) }),
                /* @__PURE__ */ a(
                  je,
                  {
                    className: i.chevron,
                    size: "var(--pui-icon-md)",
                    "aria-hidden": "true"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ a(k, { initial: !1, children: l.length > 0 && !g && /* @__PURE__ */ a(
            h.button,
            {
              type: "button",
              "aria-label": Y,
              className: i.clear,
              onClick: pe,
              initial: o ? !1 : {
                opacity: 0,
                scale: 0.7,
                filter: `blur(${t.blur.subtle}px)`
              },
              animate: {
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                transition: o ? m : {
                  ...t.spring.snappy,
                  opacity: { duration: t.duration.fast }
                }
              },
              exit: {
                opacity: 0,
                ...o ? {} : {
                  scale: 0.7,
                  filter: `blur(${t.blur.subtle}px)`
                },
                transition: o ? m : { duration: t.duration.instant, ease: v }
              },
              whileTap: {
                scale: o ? 1 : 0.96,
                transition: {
                  duration: t.duration.instant,
                  ease: v
                }
              },
              children: /* @__PURE__ */ a(ze, { size: "var(--pui-icon-xs)", "aria-hidden": "true" })
            }
          ) }),
          /* @__PURE__ */ a(k, { initial: !1, children: s && /* @__PURE__ */ a(
            h.div,
            {
              id: `${d}-listbox`,
              className: i.menu,
              ref: z.setFloating,
              style: ie,
              "data-side": ne.split("-")[0],
              role: "listbox",
              "aria-label": c,
              "aria-multiselectable": "true",
              initial: o ? !1 : { opacity: 0, y: -6, scale: 0.97 },
              animate: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: o ? m : {
                  ...t.spring.snappy,
                  opacity: {
                    duration: t.duration.fast,
                    ease: w
                  }
                }
              },
              exit: {
                opacity: 0,
                ...o ? {} : { y: -4, scale: 0.98 },
                transition: o ? m : { duration: t.duration.instant, ease: v }
              },
              children: /* @__PURE__ */ y("div", { ref: he, className: i.viewport, "data-slot": "multi-select-viewport", children: [
                !r.length && /* @__PURE__ */ a("div", { className: i.empty, role: "option", "aria-disabled": "true", "aria-selected": "false", children: Q }),
                /* @__PURE__ */ a("div", { style: fe, children: me(r, (e, n, ge) => /* @__PURE__ */ y(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    id: P(n),
                    style: ge,
                    tabIndex: -1,
                    "aria-selected": $.has(e.value),
                    "aria-disabled": e.disabled || void 0,
                    "aria-setsize": r.length,
                    "aria-posinset": n + 1,
                    className: i.option,
                    "data-active": p === n,
                    disabled: e.disabled,
                    onMouseDown: (D) => D.preventDefault(),
                    onPointerMove: (D) => {
                      !e.disabled && D.pointerType !== "touch" && p !== n && x(n);
                    },
                    onClick: () => W(e),
                    children: [
                      /* @__PURE__ */ a("span", { children: e.label }),
                      /* @__PURE__ */ a(k, { initial: !1, children: $.has(e.value) && /* @__PURE__ */ a(Ze, { reduce: o }, "check") })
                    ]
                  },
                  e.value
                )) })
              ] })
            }
          ) })
        ] }),
        j && /* @__PURE__ */ a("span", { id: d + "-hint", className: b.message, children: j })
      ]
    }
  );
}
export {
  mt as MultiSelect
};
