import "./date-picker.css";
import { jsxs as m, jsx as t } from "react/jsx-runtime";
import { useId as oe, useState as y, useRef as _, useEffect as L } from "react";
import { useReducedMotion as ie, AnimatePresence as w, motion as u } from "motion/react";
import { CalendarDays as se, ChevronDown as ce } from "lucide-react";
import { Calendar as le } from "./calendar.js";
import { m as g } from "./chunks/pui-foundation-BrmobllZ.js";
const de = "_field_c8rsf_3", ue = "_label_c8rsf_4", pe = "_anchor_c8rsf_5", me = "_trigger_c8rsf_7", fe = "_valueText_c8rsf_13", he = "_value_c8rsf_13", ye = "_part_c8rsf_14", _e = "_partValue_c8rsf_16", we = "_placeholder_c8rsf_17", xe = "_srOnly_c8rsf_18", ve = "_chevron_c8rsf_19", ge = "_popover_c8rsf_22", be = "_footer_c8rsf_25", Te = "_status_c8rsf_27", De = "_description_c8rsf_33", n = {
  field: de,
  label: ue,
  anchor: pe,
  trigger: me,
  valueText: fe,
  value: he,
  part: ye,
  partValue: _e,
  placeholder: we,
  srOnly: xe,
  chevron: ve,
  popover: ge,
  footer: be,
  status: Te,
  description: De
}, j = (a) => new Date(a.getFullYear(), a.getMonth(), 1), { spring: Ne, duration: f, ease: l, blur: v } = g, E = { duration: f.instant }, C = {
  enter: (a) => ({
    opacity: 0,
    y: `${a * 0.35}em`,
    filter: `blur(${v.soft}px)`
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: f.standard, ease: l.enter }
  },
  exit: (a) => ({
    opacity: 0,
    y: `${a * -0.3}em`,
    filter: `blur(${v.subtle}px)`,
    transition: { duration: g.duration.fast, ease: l.standard }
  })
}, x = {
  enter: { opacity: 0 },
  center: { opacity: 1, y: 0, filter: "blur(0px)", transition: E },
  exit: { opacity: 0, transition: E }
}, ke = {
  enter: { opacity: 0, y: "0.3em", filter: `blur(${v.soft}px)` },
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: f.standard, ease: l.enter }
  },
  exit: {
    opacity: 0,
    y: "-0.3em",
    filter: `blur(${v.subtle}px)`,
    transition: { duration: g.duration.fast, ease: l.standard }
  }
};
function Ie({
  label: a,
  value: r,
  onChange: K,
  description: b,
  placeholder: R = "Select a date",
  minDate: z,
  maxDate: A,
  disabledDates: B,
  locale: S = "en-US",
  format: W = { month: "short", day: "numeric", year: "numeric" },
  showToday: q,
  id: U,
  className: Y,
  disabled: G,
  ...H
}) {
  const J = oe(), T = U ?? J, P = b ? `${T}-description` : void 0, [i, h] = y(!1), [Q, I] = y(j(r ?? /* @__PURE__ */ new Date())), D = _(null), M = _(null), N = _(null), s = _(void 0), k = new Intl.DateTimeFormat(S, W), o = ie() ?? !1, c = r?.getTime() ?? null, [$, X] = y(c), [O, Z] = y(1);
  $ !== c && (X(c), Z(
    c === null || $ === null || c >= $ ? 1 : -1
  ));
  const ee = r ? k.format(r) : R, te = r ? k.formatToParts(r) : [], ne = o ? { duration: 0 } : { duration: f.standard, ease: l.enter };
  L(() => {
    const e = (d) => {
      D.current?.contains(d.target) || (window.clearTimeout(s.current), h(!1));
    };
    return document.addEventListener("pointerdown", e), () => {
      document.removeEventListener("pointerdown", e), window.clearTimeout(s.current);
    };
  }, []), L(() => {
    i && N.current?.querySelector(
      '[data-present] [data-date][tabindex="0"]'
    )?.focus({ preventScroll: !0 });
  }, [i]);
  const p = () => {
    window.clearTimeout(s.current), N.current?.contains(document.activeElement) && M.current?.focus(), h(!1);
  }, V = () => {
    window.clearTimeout(s.current), I(j(r ?? /* @__PURE__ */ new Date())), h(!0);
  }, F = (e) => {
    K?.(e), window.clearTimeout(s.current), o || !e ? p() : s.current = window.setTimeout(p, 300);
  }, re = (e) => {
    (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") && !i && (e.preventDefault(), V()), e.key === "Escape" && p();
  }, ae = (e) => {
    const d = e.relatedTarget;
    i && d && !D.current?.contains(d) && (window.clearTimeout(s.current), h(!1));
  };
  return /* @__PURE__ */ m(
    "div",
    {
      className: [n.field, Y].filter(Boolean).join(" "),
      ref: D,
      onBlur: ae,
      children: [
        /* @__PURE__ */ t("label", { className: n.label, htmlFor: T, children: a }),
        /* @__PURE__ */ m("div", { className: n.anchor, children: [
          /* @__PURE__ */ m(
            "button",
            {
              ...H,
              ref: M,
              id: T,
              type: "button",
              disabled: G,
              "aria-haspopup": "dialog",
              "aria-expanded": i,
              "aria-describedby": P,
              className: n.trigger,
              onClick: () => i ? p() : V(),
              onKeyDown: re,
              children: [
                /* @__PURE__ */ t(se, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }),
                /* @__PURE__ */ t("span", { className: n.srOnly, children: ee }),
                /* @__PURE__ */ t("span", { className: n.valueText, "aria-hidden": "true", children: /* @__PURE__ */ t(w, { mode: "popLayout", initial: !1, custom: 1, children: r ? /* @__PURE__ */ t(
                  u.span,
                  {
                    className: n.value,
                    custom: 1,
                    variants: o ? x : C,
                    initial: "enter",
                    animate: "center",
                    exit: "exit",
                    children: te.map((e, d) => /* @__PURE__ */ t(
                      u.span,
                      {
                        className: n.part,
                        layout: "position",
                        layoutDependency: c,
                        transition: ne,
                        children: e.type === "literal" ? /* @__PURE__ */ t("span", { className: n.partValue, children: e.value }) : /* @__PURE__ */ t(
                          w,
                          {
                            mode: "popLayout",
                            initial: !1,
                            custom: O,
                            children: /* @__PURE__ */ t(
                              u.span,
                              {
                                className: n.partValue,
                                custom: O,
                                variants: o ? x : C,
                                initial: "enter",
                                animate: "center",
                                exit: "exit",
                                children: e.value
                              },
                              e.value
                            )
                          }
                        )
                      },
                      `${d}-${e.type}`
                    ))
                  },
                  "value"
                ) : /* @__PURE__ */ t(
                  u.span,
                  {
                    className: n.placeholder,
                    custom: -1,
                    variants: o ? x : C,
                    initial: "enter",
                    animate: "center",
                    exit: "exit",
                    children: R
                  },
                  "placeholder"
                ) }) }),
                /* @__PURE__ */ t(
                  ce,
                  {
                    className: n.chevron,
                    size: 16,
                    strokeWidth: 1.75,
                    "aria-hidden": "true"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ t(w, { children: i && /* @__PURE__ */ m(
            u.div,
            {
              ref: N,
              className: n.popover,
              role: "dialog",
              "aria-label": `${a} calendar`,
              onKeyDown: (e) => {
                e.key === "Escape" && (e.stopPropagation(), p());
              },
              initial: o ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.95 },
              animate: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: o ? E : {
                  ...Ne.snappy,
                  opacity: { duration: f.fast, ease: l.enter }
                }
              },
              exit: {
                opacity: 0,
                ...o ? {} : { y: -6, scale: 0.97 },
                transition: {
                  duration: g.duration.fast,
                  ease: l.standard
                }
              },
              children: [
                /* @__PURE__ */ t(
                  le,
                  {
                    value: r,
                    onChange: F,
                    month: Q,
                    onMonthChange: I,
                    minDate: z,
                    maxDate: A,
                    disabledDates: B,
                    locale: S,
                    showToday: q
                  }
                ),
                /* @__PURE__ */ m("div", { className: n.footer, children: [
                  /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => F(void 0),
                      disabled: !r,
                      children: "Clear"
                    }
                  ),
                  /* @__PURE__ */ t("span", { className: n.status, children: /* @__PURE__ */ t(w, { initial: !1, children: /* @__PURE__ */ t(
                    u.span,
                    {
                      variants: o ? x : ke,
                      initial: "enter",
                      animate: "center",
                      exit: "exit",
                      children: r ? `Selected ${k.format(r)}` : "Choose a day"
                    },
                    c ?? "none"
                  ) }) })
                ] })
              ]
            }
          ) })
        ] }),
        b && /* @__PURE__ */ t("span", { id: P, className: n.description, children: b })
      ]
    }
  );
}
export {
  Ie as DatePicker
};
