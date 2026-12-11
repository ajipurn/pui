import "./date-picker.css";
import "./pui-foundation.css";
import { jsxs as y, jsx as t } from "react/jsx-runtime";
import { useId as oe, useState as h, useRef as _, useEffect as F } from "react";
import { useReducedMotion as ie, AnimatePresence as w, motion as u } from "motion/react";
import { CalendarDays as se, ChevronDown as ce } from "lucide-react";
import { Calendar as le } from "./calendar.js";
/* empty css                               */
import { m as g } from "./chunks/motion-tokens-CDoU2NWO.js";
const de = "_field_ziryy_4", ue = "_label_ziryy_5", pe = "_anchor_ziryy_6", ye = "_trigger_ziryy_8", me = "_valueText_ziryy_14", fe = "_value_ziryy_14", he = "_part_ziryy_15", _e = "_partValue_ziryy_17", we = "_placeholder_ziryy_18", xe = "_srOnly_ziryy_19", ve = "_chevron_ziryy_20", ge = "_popover_ziryy_23", be = "_footer_ziryy_26", Te = "_status_ziryy_28", ze = "_description_ziryy_34", n = {
  field: de,
  label: ue,
  anchor: pe,
  trigger: ye,
  valueText: me,
  value: fe,
  part: he,
  partValue: _e,
  placeholder: we,
  srOnly: xe,
  chevron: ve,
  popover: ge,
  footer: be,
  status: Te,
  description: ze
}, L = (a) => new Date(a.getFullYear(), a.getMonth(), 1), { spring: De, duration: m, ease: l, blur: v } = g, C = { duration: m.instant }, $ = {
  enter: (a) => ({
    opacity: 0,
    y: `${a * 0.35}em`,
    filter: `blur(${v.soft}px)`
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: m.standard, ease: l.enter }
  },
  exit: (a) => ({
    opacity: 0,
    y: `${a * -0.3}em`,
    filter: `blur(${v.subtle}px)`,
    transition: { duration: g.duration.fast, ease: l.standard }
  })
}, x = {
  enter: { opacity: 0 },
  center: { opacity: 1, y: 0, filter: "blur(0px)", transition: C },
  exit: { opacity: 0, transition: C }
}, Ne = {
  enter: { opacity: 0, y: "0.3em", filter: `blur(${v.soft}px)` },
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: m.standard, ease: l.enter }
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
  onChange: j,
  description: b,
  placeholder: E = "Select a date",
  minDate: K,
  maxDate: A,
  disabledDates: B,
  locale: R = "en-US",
  format: W = { month: "short", day: "numeric", year: "numeric" },
  showToday: q,
  id: U,
  className: Y,
  disabled: G,
  ...H
}) {
  const J = oe(), T = U ?? J, S = b ? `${T}-description` : void 0, [i, f] = h(!1), [Q, P] = h(L(r ?? /* @__PURE__ */ new Date())), z = _(null), I = _(null), D = _(null), s = _(void 0), N = new Intl.DateTimeFormat(R, W), o = ie() ?? !1, c = r?.getTime() ?? null, [k, X] = h(c), [M, Z] = h(1);
  k !== c && (X(c), Z(
    c === null || k === null || c >= k ? 1 : -1
  ));
  const ee = r ? N.format(r) : E, te = r ? N.formatToParts(r) : [], ne = o ? { duration: 0 } : { duration: m.standard, ease: l.enter };
  F(() => {
    const e = (d) => {
      z.current?.contains(d.target) || (window.clearTimeout(s.current), f(!1));
    };
    return document.addEventListener("pointerdown", e), () => {
      document.removeEventListener("pointerdown", e), window.clearTimeout(s.current);
    };
  }, []), F(() => {
    i && D.current?.querySelector(
      '[data-present] [data-date][tabindex="0"]'
    )?.focus({ preventScroll: !0 });
  }, [i]);
  const p = () => {
    window.clearTimeout(s.current), D.current?.contains(document.activeElement) && I.current?.focus(), f(!1);
  }, O = () => {
    window.clearTimeout(s.current), P(L(r ?? /* @__PURE__ */ new Date())), f(!0);
  }, V = (e) => {
    j?.(e), window.clearTimeout(s.current), o || !e ? p() : s.current = window.setTimeout(p, 300);
  }, re = (e) => {
    (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") && !i && (e.preventDefault(), O()), e.key === "Escape" && p();
  }, ae = (e) => {
    const d = e.relatedTarget;
    i && d && !z.current?.contains(d) && (window.clearTimeout(s.current), f(!1));
  };
  return /* @__PURE__ */ y(
    "div",
    {
      className: [n.field, Y].filter(Boolean).join(" "),
      ref: z,
      onBlur: ae,
      children: [
        /* @__PURE__ */ t("label", { className: n.label, htmlFor: T, children: a }),
        /* @__PURE__ */ y("div", { className: n.anchor, children: [
          /* @__PURE__ */ y(
            "button",
            {
              ...H,
              ref: I,
              id: T,
              type: "button",
              disabled: G,
              "aria-haspopup": "dialog",
              "aria-expanded": i,
              "aria-describedby": S,
              className: n.trigger,
              onClick: () => i ? p() : O(),
              onKeyDown: re,
              children: [
                /* @__PURE__ */ t(se, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }),
                /* @__PURE__ */ t("span", { className: n.srOnly, children: ee }),
                /* @__PURE__ */ t("span", { className: n.valueText, "aria-hidden": "true", children: /* @__PURE__ */ t(w, { mode: "popLayout", initial: !1, custom: 1, children: r ? /* @__PURE__ */ t(
                  u.span,
                  {
                    className: n.value,
                    custom: 1,
                    variants: o ? x : $,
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
                            custom: M,
                            children: /* @__PURE__ */ t(
                              u.span,
                              {
                                className: n.partValue,
                                custom: M,
                                variants: o ? x : $,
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
                    variants: o ? x : $,
                    initial: "enter",
                    animate: "center",
                    exit: "exit",
                    children: E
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
          /* @__PURE__ */ t(w, { children: i && /* @__PURE__ */ y(
            u.div,
            {
              ref: D,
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
                transition: o ? C : {
                  ...De.snappy,
                  opacity: { duration: m.fast, ease: l.enter }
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
                    onChange: V,
                    month: Q,
                    onMonthChange: P,
                    minDate: K,
                    maxDate: A,
                    disabledDates: B,
                    locale: R,
                    showToday: q
                  }
                ),
                /* @__PURE__ */ y("div", { className: n.footer, children: [
                  /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => V(void 0),
                      disabled: !r,
                      children: "Clear"
                    }
                  ),
                  /* @__PURE__ */ t("span", { className: n.status, children: /* @__PURE__ */ t(w, { initial: !1, children: /* @__PURE__ */ t(
                    u.span,
                    {
                      variants: o ? x : Ne,
                      initial: "enter",
                      animate: "center",
                      exit: "exit",
                      children: r ? `Selected ${N.format(r)}` : "Choose a day"
                    },
                    c ?? "none"
                  ) }) })
                ] })
              ]
            }
          ) })
        ] }),
        b && /* @__PURE__ */ t("span", { id: S, className: n.description, children: b })
      ]
    }
  );
}
export {
  Ie as DatePicker
};
