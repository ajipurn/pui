import "./multi-select.css";
import { jsxs as h, jsx as e } from "react/jsx-runtime";
import { useReducedMotion as tt, AnimatePresence as y, motion as l } from "motion/react";
import { ChevronDown as nt, X as et } from "lucide-react";
import { useId as at, useRef as it, useState as f, useMemo as ot, useEffect as st } from "react";
import { m as n } from "./chunks/pui-foundation-BrmobllZ.js";
const rt = "_field_upg76_3", lt = "_control_upg76_4", ct = "_label_upg76_5", dt = "_trigger_upg76_7", ut = "_hasClear_upg76_12", pt = "_chevron_upg76_12", ht = "_value_upg76_13", ft = "_placeholder_upg76_14", mt = "_description_upg76_14", gt = "_slot_upg76_18", yt = "_more_upg76_19", bt = "_chip_upg76_20", _t = "_count_upg76_24", vt = "_srOnly_upg76_26", wt = "_clear_upg76_27", xt = "_menu_upg76_32", kt = "_option_upg76_34", $t = "_check_upg76_38", a = {
  field: rt,
  control: lt,
  label: ct,
  trigger: dt,
  hasClear: ut,
  chevron: pt,
  value: ht,
  placeholder: ft,
  description: mt,
  slot: gt,
  more: yt,
  chip: bt,
  count: _t,
  srOnly: vt,
  clear: wt,
  menu: xt,
  option: kt,
  check: $t
}, b = n.ease.enter, m = n.ease.standard, R = {
  hidden: { width: 0, opacity: 0 },
  shown: {
    width: "auto",
    opacity: 1,
    transition: {
      width: n.spring.smooth,
      opacity: { duration: n.duration.fast, ease: b }
    }
  },
  gone: {
    width: 0,
    opacity: 0,
    transition: {
      width: n.spring.smooth,
      opacity: { duration: n.duration.instant, ease: m }
    }
  }
}, P = {
  hidden: { scale: 0.9, filter: `blur(${n.blur.soft}px)` },
  shown: {
    scale: 1,
    filter: "blur(0px)",
    transition: {
      ...n.spring.snappy,
      filter: { duration: n.duration.standard, ease: b }
    }
  },
  gone: {
    scale: 0.9,
    filter: `blur(${n.blur.subtle}px)`,
    transition: { duration: n.duration.instant, ease: m }
  }
}, z = {
  hidden: { opacity: 0 },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: n.duration.instant }
  },
  gone: { opacity: 0, transition: { duration: n.duration.instant } }
}, B = {
  hidden: { opacity: 0 },
  shown: {
    width: "auto",
    opacity: 1,
    transition: { duration: n.duration.instant }
  },
  gone: { opacity: 0, transition: { duration: n.duration.instant } }
}, F = {
  hidden: { scale: 1, filter: "blur(0px)" },
  shown: { scale: 1, filter: "blur(0px)" },
  gone: { scale: 1, filter: "blur(0px)" }
}, Nt = {
  hidden: (r) => ({
    opacity: 0,
    y: `${r * 0.5}em`,
    filter: `blur(${n.blur.subtle}px)`
  }),
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: n.duration.standard, ease: b }
  },
  gone: (r) => ({
    opacity: 0,
    y: `${r * -0.5}em`,
    filter: `blur(${n.blur.subtle}px)`,
    transition: { duration: n.duration.instant, ease: m }
  })
};
function Ct({ reduce: r }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      className: a.check,
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ e(
        l.path,
        {
          d: "M4 12.5 9 17.5 20 6.5",
          initial: r ? { opacity: 0 } : { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          exit: r ? { opacity: 0 } : { pathLength: 0, opacity: 0 },
          transition: r ? { duration: n.duration.instant } : {
            pathLength: {
              duration: n.duration.standard,
              ease: b
            },
            opacity: { duration: n.duration.instant }
          }
        }
      )
    }
  );
}
function Et({
  label: r,
  options: _,
  value: $,
  defaultValue: T = [],
  onValueChange: W,
  placeholder: N = "Select options",
  description: C,
  maxVisible: K = 2,
  disabled: v = !1,
  className: U
}) {
  const w = at(), D = `${w}-label`, L = `${w}-value`, O = it(null), [X, q] = f(T), [c, p] = f(!1), [g, x] = f(-1), s = $ ?? X, k = ot(() => new Set(s), [s]), M = (t) => _.find((i) => i.value === t)?.label ?? t, A = s.slice(0, K).map((t) => ({ value: t, label: M(t) })), d = Math.max(0, s.length - A.length), [G, H] = f(c);
  G !== c && (H(c), c || x(-1));
  const [E, J] = f(d), [I, Q] = f(1);
  E !== d && (J(d), Q(d > E ? 1 : -1)), st(() => {
    const t = (i) => {
      O.current?.contains(i.target) || p(!1);
    };
    return document.addEventListener("pointerdown", t), () => document.removeEventListener("pointerdown", t);
  }, []);
  const S = (t) => {
    $ === void 0 && q(t), W?.(t);
  }, j = (t) => {
    v || t.disabled || S(
      k.has(t.value) ? s.filter((i) => i !== t.value) : [...s, t.value]
    );
  }, V = () => {
    S([]), p(!1);
  }, u = _.map((t, i) => t.disabled ? -1 : i).filter((t) => t >= 0), Y = (t) => {
    if (!v) {
      if (t.key === "Enter" && c && g >= 0) {
        t.preventDefault(), j(_[g]);
        return;
      }
      if (t.key === "Enter" || t.key === " ") {
        t.preventDefault(), p((i) => !i);
        return;
      }
      if (t.key === "Escape") {
        p(!1);
        return;
      }
      if ((t.key === "ArrowDown" || t.key === "ArrowUp") && u.length) {
        t.preventDefault(), p(!0);
        const i = u.indexOf(g), Z = i < 0 ? t.key === "ArrowDown" ? 0 : u.length - 1 : t.key === "ArrowDown" ? (i + 1) % u.length : (i - 1 + u.length) % u.length;
        x(u[Z]);
      }
    }
  }, o = tt();
  return /* @__PURE__ */ h(
    "div",
    {
      ref: O,
      className: [a.field, U].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ e("span", { id: D, className: a.label, children: r }),
        /* @__PURE__ */ h("div", { className: a.control, children: [
          /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              className: `${a.trigger} ${s.length ? a.hasClear : ""}`,
              disabled: v,
              "aria-labelledby": `${D} ${L}`,
              "aria-haspopup": "listbox",
              "aria-expanded": c,
              "aria-controls": `${w}-listbox`,
              onClick: () => p((t) => !t),
              onKeyDown: Y,
              children: [
                /* @__PURE__ */ e("span", { id: L, className: a.srOnly, children: s.length ? s.map(M).join(", ") : N }),
                /* @__PURE__ */ e("span", { className: a.value, "aria-hidden": "true", children: /* @__PURE__ */ h(y, { initial: !1, children: [
                  A.map((t) => /* @__PURE__ */ e(
                    l.span,
                    {
                      className: a.slot,
                      variants: o ? B : R,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: /* @__PURE__ */ e(
                        l.span,
                        {
                          className: a.chip,
                          variants: o ? F : P,
                          children: t.label
                        }
                      )
                    },
                    `chip-${t.value}`
                  )),
                  d > 0 && /* @__PURE__ */ e(
                    l.span,
                    {
                      className: a.slot,
                      variants: o ? B : R,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: /* @__PURE__ */ h(
                        l.span,
                        {
                          className: a.more,
                          variants: o ? F : P,
                          children: [
                            "+",
                            /* @__PURE__ */ e("span", { className: a.count, children: /* @__PURE__ */ e(y, { initial: !1, custom: I, children: /* @__PURE__ */ e(
                              l.span,
                              {
                                custom: I,
                                variants: o ? z : Nt,
                                initial: "hidden",
                                animate: "shown",
                                exit: "gone",
                                children: d
                              },
                              d
                            ) }) })
                          ]
                        }
                      )
                    },
                    "more"
                  ),
                  !s.length && /* @__PURE__ */ e(
                    l.span,
                    {
                      className: a.placeholder,
                      variants: z,
                      initial: "hidden",
                      animate: "shown",
                      exit: "gone",
                      children: N
                    },
                    "placeholder"
                  )
                ] }) }),
                /* @__PURE__ */ e(
                  nt,
                  {
                    className: a.chevron,
                    size: 16,
                    "aria-hidden": "true"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e(y, { initial: !1, children: s.length > 0 && !v && /* @__PURE__ */ e(
            l.button,
            {
              type: "button",
              "aria-label": "Clear selections",
              className: a.clear,
              onClick: V,
              initial: o ? { opacity: 0 } : {
                opacity: 0,
                scale: 0.7,
                filter: `blur(${n.blur.subtle}px)`
              },
              animate: {
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                transition: o ? { duration: n.duration.instant } : {
                  ...n.spring.snappy,
                  opacity: { duration: n.duration.fast }
                }
              },
              exit: {
                opacity: 0,
                ...o ? {} : {
                  scale: 0.7,
                  filter: `blur(${n.blur.subtle}px)`
                },
                transition: {
                  duration: n.duration.instant,
                  ease: m
                }
              },
              whileTap: {
                scale: o ? 1 : 0.96,
                transition: {
                  duration: n.duration.instant,
                  ease: m
                }
              },
              children: /* @__PURE__ */ e(et, { size: 14, "aria-hidden": "true" })
            }
          ) }),
          /* @__PURE__ */ e(y, { initial: !1, children: c && /* @__PURE__ */ e(
            l.div,
            {
              id: `${w}-listbox`,
              className: a.menu,
              role: "listbox",
              "aria-label": r,
              "aria-multiselectable": "true",
              initial: o ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 },
              animate: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: o ? { duration: n.duration.instant } : {
                  ...n.spring.snappy,
                  opacity: {
                    duration: n.duration.fast,
                    ease: b
                  }
                }
              },
              exit: {
                opacity: 0,
                ...o ? {} : { y: -4, scale: 0.98 },
                transition: {
                  duration: n.duration.instant,
                  ease: m
                }
              },
              children: _.map((t, i) => /* @__PURE__ */ h(
                "button",
                {
                  type: "button",
                  role: "option",
                  "aria-selected": k.has(t.value),
                  "aria-disabled": t.disabled || void 0,
                  className: a.option,
                  "data-active": g === i,
                  disabled: t.disabled,
                  onPointerMove: () => {
                    g !== i && x(i);
                  },
                  onClick: () => j(t),
                  children: [
                    /* @__PURE__ */ e("span", { children: t.label }),
                    /* @__PURE__ */ e(y, { initial: !1, children: k.has(t.value) && /* @__PURE__ */ e(Ct, { reduce: o }, "check") })
                  ]
                },
                t.value
              ))
            }
          ) })
        ] }),
        C && /* @__PURE__ */ e("span", { className: a.description, children: C })
      ]
    }
  );
}
export {
  Et as MultiSelect
};
