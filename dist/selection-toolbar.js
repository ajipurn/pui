import "./selection-toolbar.css";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { useState as $, useRef as S, useLayoutEffect as O } from "react";
import { useReducedMotion as k, AnimatePresence as y, motion as p, useMotionValue as C, animate as I } from "motion/react";
import { X as j } from "lucide-react";
import { m as x } from "./chunks/pui-foundation-BrmobllZ.js";
const L = "_bar_93f6d_1", z = "_count_93f6d_16", M = "_countSlot_93f6d_24", T = "_countRow_93f6d_29", A = "_countNumber_93f6d_37", E = "_digits_93f6d_46", P = "_words_93f6d_47", V = "_plural_93f6d_48", W = "_selected_93f6d_49", X = "_divider_93f6d_57", q = "_actions_93f6d_64", B = "_clear_93f6d_72", D = "_actionIcon_93f6d_113", F = "_destructive_93f6d_125", G = "_srOnly_93f6d_146", e = {
  bar: L,
  count: z,
  countSlot: M,
  countRow: T,
  countNumber: A,
  digits: E,
  words: P,
  plural: V,
  selected: W,
  divider: X,
  actions: q,
  clear: B,
  actionIcon: D,
  destructive: F,
  srOnly: G
}, { duration: c, ease: m, spring: g, blur: H } = x, h = { duration: c.standard, ease: m.enter }, b = { duration: c.fast, ease: m.standard }, a = { duration: c.instant, ease: "easeOut" }, f = `blur(${H.subtle}px)`, J = {
  hidden: { opacity: 0, y: 10, scale: 0.97 },
  shown: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      ...g.smooth,
      opacity: { duration: c.fast, ease: m.enter }
    }
  },
  // Leaves faster than it arrives: a short tween instead of the spring.
  gone: {
    opacity: 0,
    y: 6,
    scale: 0.98,
    transition: {
      ...b,
      opacity: { duration: c.exit, ease: m.standard }
    }
  }
}, K = {
  hidden: { opacity: 0, y: 0, scale: 1 },
  shown: { opacity: 1, y: 0, scale: 1, transition: a },
  gone: { opacity: 0, transition: a }
}, Q = {
  enter: (t) => ({
    opacity: 0,
    filter: f,
    y: `${0.6 * t}em`
  }),
  center: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { y: g.snappy, opacity: h, filter: h }
  },
  exit: (t) => ({
    opacity: 0,
    filter: f,
    y: `${-0.6 * t}em`,
    transition: b
  })
}, U = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: a },
  exit: { opacity: 0, transition: a }
}, Y = {
  hidden: { opacity: 0, filter: f },
  shown: { opacity: 1, filter: "blur(0px)", transition: h },
  gone: { opacity: 0, filter: f, transition: b }
}, Z = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, filter: "blur(0px)", transition: a },
  gone: { opacity: 0, transition: a }
};
function at({
  count: t,
  actions: l,
  onClear: s,
  noun: o = "item"
}) {
  const d = k() ?? !1;
  return /* @__PURE__ */ n(y, { initial: !1, children: t > 0 && /* @__PURE__ */ r(
    p.div,
    {
      role: "toolbar",
      "aria-label": "Selection actions",
      className: e.bar,
      variants: d ? K : J,
      initial: "hidden",
      animate: "shown",
      exit: "gone",
      children: [
        /* @__PURE__ */ n(tt, { count: t, noun: o, reduced: d }),
        /* @__PURE__ */ n("span", { className: e.divider, "aria-hidden": "true" }),
        /* @__PURE__ */ n("div", { className: e.actions, children: l.map((i) => /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            className: i.destructive ? e.destructive : void 0,
            onClick: i.onClick,
            children: [
              i.icon && /* @__PURE__ */ n("span", { className: e.actionIcon, "aria-hidden": "true", children: i.icon }),
              i.label
            ]
          },
          i.label
        )) }),
        /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: e.clear,
            "aria-label": "Clear selection",
            onClick: s,
            children: /* @__PURE__ */ n(j, { size: 15, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    },
    "bar"
  ) });
}
function tt({
  count: t,
  noun: l,
  reduced: s
}) {
  const [o, d] = $({ count: t, direction: 1 });
  o.count !== t && d({ count: t, direction: t > o.count ? 1 : -1 });
  const i = S(null), u = C("auto");
  return O(() => {
    let v = !1, _;
    const N = new ResizeObserver(([R]) => {
      const w = R.contentRect.width;
      if (_?.stop(), !v || s) {
        v = !0, u.jump(w);
        return;
      }
      _ = I(u, w, x.spring.morph);
    });
    return N.observe(i.current), () => {
      N.disconnect(), _?.stop();
    };
  }, [s, u]), /* @__PURE__ */ r("span", { className: e.count, children: [
    /* @__PURE__ */ n(
      p.span,
      {
        className: e.countSlot,
        "aria-hidden": "true",
        style: { width: u },
        children: /* @__PURE__ */ r("span", { ref: i, className: e.countRow, children: [
          /* @__PURE__ */ n("span", { className: e.countNumber, children: /* @__PURE__ */ n(
            y,
            {
              mode: "popLayout",
              initial: !1,
              custom: o.direction,
              children: /* @__PURE__ */ n(
                p.span,
                {
                  className: e.digits,
                  custom: o.direction,
                  variants: s ? U : Q,
                  initial: "enter",
                  animate: "center",
                  exit: "exit",
                  children: t
                },
                t
              )
            }
          ) }),
          /* @__PURE__ */ r("span", { className: e.words, children: [
            ` ${l}`,
            /* @__PURE__ */ n(y, { mode: "popLayout", initial: !1, children: t !== 1 && /* @__PURE__ */ n(
              p.span,
              {
                className: e.plural,
                variants: s ? Z : Y,
                initial: "hidden",
                animate: "shown",
                exit: "gone",
                children: "s"
              },
              "plural"
            ) }),
            /* @__PURE__ */ n("span", { className: e.selected, children: " selected" })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ n("span", { className: e.srOnly, "aria-live": "polite", children: `${t} ${l}${t === 1 ? "" : "s"} selected` })
  ] });
}
export {
  at as SelectionToolbar
};
