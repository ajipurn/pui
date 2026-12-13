import "./multi-select.css";
import "./pui-foundation.css";
import { jsxs as y, jsx as a } from "react/jsx-runtime";
import { isComposing as ge, isTypeaheadKey as _e } from "@ui-sdk/core";
import { u as ve } from "./chunks/option-position-GZPTlh7V.js";
import { u as xe } from "./chunks/use-typeahead-16U8VKkU.js";
import { u as ke } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { AnimatePresence as v, motion as h } from "motion/react";
import { ChevronDown as Ne, X as $e } from "lucide-react";
import { useId as Ce, useRef as K, useState as g, useMemo as M, useEffect as De, useCallback as Se } from "react";
import { m as t } from "./chunks/motion-tokens-BnCD0Kfo.js";
import { o as Oe } from "./chunks/overlay-scrollbars-CtsVqs8-.js";
import { u as Me, n as Ie } from "./chunks/use-option-window-BevnTUKg.js";
import { u as Le } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { c as b } from "./chunks/control.module-Cw6XsFy9.js";
const je = "_field_17ewa_3", Ee = "_control_17ewa_4", Pe = "_trigger_17ewa_6", Re = "_hasClear_17ewa_20", Te = "_chevron_17ewa_20", ze = "_value_17ewa_21", Ae = "_placeholder_17ewa_23", Be = "_slot_17ewa_25", Fe = "_more_17ewa_26", We = "_chip_17ewa_27", Ke = "_count_17ewa_47", Ue = "_srOnly_17ewa_49", He = "_clear_17ewa_51", Ve = "_menu_17ewa_76", Xe = "_viewport_17ewa_95", qe = "_option_17ewa_97", Ge = "_check_17ewa_120", Je = "_empty_17ewa_122", i = {
  field: je,
  control: Ee,
  trigger: Pe,
  hasClear: Re,
  chevron: Te,
  value: ze,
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
}, x = t.ease.enter, _ = t.ease.standard, U = {
  hidden: { width: 0, opacity: 0 },
  shown: {
    width: "auto",
    opacity: 1,
    transition: {
      width: t.spring.smooth,
      opacity: { duration: t.duration.fast, ease: x }
    }
  },
  gone: {
    width: 0,
    opacity: 0,
    transition: {
      width: t.spring.smooth,
      opacity: { duration: t.duration.instant, ease: _ }
    }
  }
}, H = {
  hidden: { scale: 0.9, filter: `blur(${t.blur.soft}px)` },
  shown: {
    scale: 1,
    filter: "blur(0px)",
    transition: {
      ...t.spring.snappy,
      filter: { duration: t.duration.standard, ease: x }
    }
  },
  gone: {
    scale: 0.9,
    filter: `blur(${t.blur.subtle}px)`,
    transition: { duration: t.duration.instant, ease: _ }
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
}, f = { duration: 0 }, V = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: f },
  gone: { opacity: 0, transition: f }
}, X = {
  hidden: { opacity: 0 },
  shown: { width: "auto", opacity: 1, transition: f },
  gone: { opacity: 0, transition: f }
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
    transition: { duration: t.duration.standard, ease: x }
  },
  gone: (c) => ({
    opacity: 0,
    y: `${c * -0.5}em`,
    filter: `blur(${t.blur.subtle}px)`,
    transition: { duration: t.duration.instant, ease: _ }
  })
};
function Ze({ reduce: c }) {
  return /* @__PURE__ */ a(
    "svg",
    {
      className: i.check,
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
        h.path,
        {
          d: "M4 12.5 9 17.5 20 6.5",
          initial: c ? !1 : { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          exit: c ? { opacity: 0 } : { pathLength: 0, opacity: 0 },
          transition: c ? f : {
            pathLength: {
              duration: t.duration.standard,
              ease: x
            },
            opacity: { duration: t.duration.instant }
          }
        }
      )
    }
  );
}
function ft({
  label: c,
  options: r,
  value: I,
  defaultValue: G = [],
  onValueChange: J,
  placeholder: L = "Select options",
  description: N,
  emptyMessage: Q = "No options available",
  clearLabel: Y = "Clear selections",
  maxVisible: Z = 2,
  disabled: w = !1,
  className: ee
}) {
  const d = Ce(), j = `${d}-label`, E = `${d}-value`, P = K(null), [te, ae] = g(G), [o, u] = g(!1), { refs: $, floatingStyles: ie, placement: ne } = ve(o, !1), se = xe(o), oe = M(() => r.map((e) => e.disabled ? "" : e.label), [r]), [C, k] = g(-1), p = r[C] && !r[C].disabled ? C : -1, R = (e) => d + "-option-" + e, l = I ?? te, D = M(() => new Set(l), [l]), re = M(() => new Map(r.map((e) => [e.value, e.label])), [r]), T = (e) => re.get(e) ?? e, z = l.slice(0, Z).map((e) => ({ value: e, label: T(e) })), m = Math.max(0, l.length - z.length), [le, ce] = g(o);
  le !== o && (ce(o), o || k(-1));
  const [A, de] = g(m), [B, ue] = g(1);
  A !== m && (de(m), ue(m > A ? 1 : -1)), ke(o, P, () => u(!1)), De(() => {
    w && u(!1);
  }, [w]);
  const F = (e) => {
    I === void 0 && ae(e), J?.(e);
  }, W = (e) => {
    w || e.disabled || F(
      D.has(e.value) ? l.filter((n) => n !== e.value) : [...l, e.value]
    );
  }, pe = () => {
    $.reference.current?.focus({ preventScroll: !0 }), F([]), u(!1);
  }, s = Le(), S = K(null), he = Se((e) => {
    S.current = e;
    const n = Oe(e);
    return () => {
      n?.(), S.current = null;
    };
  }, []), { mapOptions: fe, listStyle: me, pageSize: ye } = Me(S, o ? r.length : 0, p), be = (e) => {
    if (!ge(e) && !w) {
      if (e.key !== " " && _e(e.nativeEvent)) {
        const n = se(e.key, oe, p);
        n >= 0 && (e.preventDefault(), u(!0), k(n));
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && o && p >= 0) {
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
        const n = Ie(r, p, e.key, ye);
        if (n < 0) return;
        e.preventDefault(), u(!0), k(n);
      }
    }
  };
  return /* @__PURE__ */ y(
    "div",
    {
      ref: P,
      className: [b.field, i.field, ee].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ a("label", { id: j, className: b.label, htmlFor: d, children: c }),
        /* @__PURE__ */ y("div", { className: i.control, children: [
          /* @__PURE__ */ y(
            "button",
            {
              type: "button",
              ref: $.setReference,
              id: d,
              "aria-describedby": N ? d + "-hint" : void 0,
              className: [
                b.control,
                b.focus,
                b.input,
                b.md,
                i.trigger,
                l.length > 0 && i.hasClear
              ].filter(Boolean).join(" "),
              disabled: w,
              "aria-labelledby": `${j} ${E}`,
              role: "combobox",
              "aria-haspopup": "listbox",
              "aria-expanded": o,
              "aria-controls": o ? `${d}-listbox` : void 0,
              "aria-activedescendant": o && p >= 0 ? R(p) : void 0,
              onClick: () => u((e) => !e),
              onKeyDown: be,
              children: [
                /* @__PURE__ */ a("span", { id: E, className: i.srOnly, children: l.length ? l.map(T).join(", ") : L }),
                /* @__PURE__ */ a("span", { className: i.value, "aria-hidden": "true", children: /* @__PURE__ */ y(v, { initial: !1, children: [
                  z.map((e) => /* @__PURE__ */ a(
                    h.span,
                    {
                      className: i.slot,
                      variants: s ? X : U,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: /* @__PURE__ */ a(
                        h.span,
                        {
                          className: i.chip,
                          variants: s ? q : H,
                          children: e.label
                        }
                      )
                    },
                    `chip-${e.value}`
                  )),
                  m > 0 && /* @__PURE__ */ a(
                    h.span,
                    {
                      className: i.slot,
                      variants: s ? X : U,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: /* @__PURE__ */ y(
                        h.span,
                        {
                          className: i.more,
                          variants: s ? q : H,
                          children: [
                            "+",
                            /* @__PURE__ */ a("span", { className: i.count, children: /* @__PURE__ */ a(v, { initial: !1, custom: B, children: /* @__PURE__ */ a(
                              h.span,
                              {
                                custom: B,
                                variants: s ? V : Ye,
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
                  !l.length && /* @__PURE__ */ a(
                    h.span,
                    {
                      className: i.placeholder,
                      variants: s ? V : Qe,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: L
                    },
                    "placeholder"
                  )
                ] }) }),
                /* @__PURE__ */ a(
                  Ne,
                  {
                    className: i.chevron,
                    size: 16,
                    "aria-hidden": "true"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ a(v, { initial: !1, children: l.length > 0 && !w && /* @__PURE__ */ a(
            h.button,
            {
              type: "button",
              "aria-label": Y,
              className: i.clear,
              onClick: pe,
              initial: s ? !1 : {
                opacity: 0,
                scale: 0.7,
                filter: `blur(${t.blur.subtle}px)`
              },
              animate: {
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                transition: s ? f : {
                  ...t.spring.snappy,
                  opacity: { duration: t.duration.fast }
                }
              },
              exit: {
                opacity: 0,
                ...s ? {} : {
                  scale: 0.7,
                  filter: `blur(${t.blur.subtle}px)`
                },
                transition: s ? f : { duration: t.duration.instant, ease: _ }
              },
              whileTap: {
                scale: s ? 1 : 0.96,
                transition: {
                  duration: t.duration.instant,
                  ease: _
                }
              },
              children: /* @__PURE__ */ a($e, { size: 14, "aria-hidden": "true" })
            }
          ) }),
          /* @__PURE__ */ a(v, { initial: !1, children: o && /* @__PURE__ */ a(
            h.div,
            {
              id: `${d}-listbox`,
              className: i.menu,
              ref: $.setFloating,
              style: ie,
              "data-side": ne.split("-")[0],
              role: "listbox",
              "aria-label": c,
              "aria-multiselectable": "true",
              initial: s ? !1 : { opacity: 0, y: -6, scale: 0.97 },
              animate: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: s ? f : {
                  ...t.spring.snappy,
                  opacity: {
                    duration: t.duration.fast,
                    ease: x
                  }
                }
              },
              exit: {
                opacity: 0,
                ...s ? {} : { y: -4, scale: 0.98 },
                transition: s ? f : { duration: t.duration.instant, ease: _ }
              },
              children: /* @__PURE__ */ y("div", { ref: he, className: i.viewport, "data-slot": "multi-select-viewport", children: [
                !r.length && /* @__PURE__ */ a("div", { className: i.empty, role: "option", "aria-disabled": "true", "aria-selected": "false", children: Q }),
                /* @__PURE__ */ a("div", { style: me, children: fe(r, (e, n, we) => /* @__PURE__ */ y(
                  "button",
                  {
                    type: "button",
                    role: "option",
                    id: R(n),
                    style: we,
                    tabIndex: -1,
                    "aria-selected": D.has(e.value),
                    "aria-disabled": e.disabled || void 0,
                    "aria-setsize": r.length,
                    "aria-posinset": n + 1,
                    className: i.option,
                    "data-active": p === n,
                    disabled: e.disabled,
                    onMouseDown: (O) => O.preventDefault(),
                    onPointerMove: (O) => {
                      !e.disabled && O.pointerType !== "touch" && p !== n && k(n);
                    },
                    onClick: () => W(e),
                    children: [
                      /* @__PURE__ */ a("span", { children: e.label }),
                      /* @__PURE__ */ a(v, { initial: !1, children: D.has(e.value) && /* @__PURE__ */ a(Ze, { reduce: s }, "check") })
                    ]
                  },
                  e.value
                )) })
              ] })
            }
          ) })
        ] }),
        N && /* @__PURE__ */ a("span", { id: d + "-hint", className: b.message, children: N })
      ]
    }
  );
}
export {
  ft as MultiSelect
};
