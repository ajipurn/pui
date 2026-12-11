import "./selection-toolbar.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as r } from "react/jsx-runtime";
import { useState as R, useRef as $, useLayoutEffect as S } from "react";
import { useReducedMotion as O, AnimatePresence as y, motion as u, useMotionValue as I, animate as k } from "motion/react";
import { X as C } from "lucide-react";
import { Button as j, IconButton as z } from "./button.js";
/* empty css                               */
import { m as x } from "./chunks/motion-tokens-CDoU2NWO.js";
const B = "_bar_1hcaq_1", L = "_count_1hcaq_15", M = "_countSlot_1hcaq_23", T = "_countRow_1hcaq_28", A = "_countNumber_1hcaq_36", E = "_digits_1hcaq_45", P = "_words_1hcaq_46", V = "_plural_1hcaq_47", W = "_selected_1hcaq_48", X = "_divider_1hcaq_56", D = "_actions_1hcaq_63", F = "_actionIcon_1hcaq_70", G = "_clear_1hcaq_76", H = "_srOnly_1hcaq_80", n = {
  bar: B,
  count: L,
  countSlot: M,
  countRow: T,
  countNumber: A,
  digits: E,
  words: P,
  plural: V,
  selected: W,
  divider: X,
  actions: D,
  actionIcon: F,
  clear: G,
  srOnly: H
}, { duration: l, ease: p, spring: v, blur: J } = x, f = { duration: l.standard, ease: p.enter }, b = { duration: l.fast, ease: p.standard }, s = { duration: l.instant, ease: "easeOut" }, h = `blur(${J.subtle}px)`, K = {
  hidden: { opacity: 0, y: 10, scale: 0.97 },
  shown: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      ...v.smooth,
      opacity: { duration: l.fast, ease: p.enter }
    }
  },
  // Leaves faster than it arrives: a short tween instead of the spring.
  gone: {
    opacity: 0,
    y: 6,
    scale: 0.98,
    transition: {
      ...b,
      opacity: { duration: l.exit, ease: p.standard }
    }
  }
}, Q = {
  hidden: { opacity: 0, y: 0, scale: 1 },
  shown: { opacity: 1, y: 0, scale: 1, transition: s },
  gone: { opacity: 0, transition: s }
}, U = {
  enter: (t) => ({
    opacity: 0,
    filter: h,
    y: `${0.6 * t}em`
  }),
  center: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { y: v.snappy, opacity: f, filter: f }
  },
  exit: (t) => ({
    opacity: 0,
    filter: h,
    y: `${-0.6 * t}em`,
    transition: b
  })
}, Y = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: s },
  exit: { opacity: 0, transition: s }
}, Z = {
  hidden: { opacity: 0, filter: h },
  shown: { opacity: 1, filter: "blur(0px)", transition: f },
  gone: { opacity: 0, filter: h, transition: b }
}, tt = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, filter: "blur(0px)", transition: s },
  gone: { opacity: 0, transition: s }
};
function lt({
  count: t,
  actions: d,
  onClear: a,
  noun: o = "item",
  className: m
}) {
  const c = O() ?? !1;
  return /* @__PURE__ */ e(y, { initial: !1, children: t > 0 && /* @__PURE__ */ r(
    u.div,
    {
      role: "toolbar",
      "aria-label": "Selection actions",
      className: [n.bar, m].filter(Boolean).join(" "),
      variants: c ? Q : K,
      initial: "hidden",
      animate: "shown",
      exit: "gone",
      children: [
        /* @__PURE__ */ e(et, { count: t, noun: o, reduced: c }),
        /* @__PURE__ */ e("span", { className: n.divider, "aria-hidden": "true" }),
        /* @__PURE__ */ e("div", { className: n.actions, children: d.map((i) => /* @__PURE__ */ r(
          j,
          {
            variant: i.destructive ? "ghost-danger" : "ghost",
            size: "sm",
            onClick: i.onClick,
            children: [
              i.icon && /* @__PURE__ */ e("span", { className: n.actionIcon, "aria-hidden": "true", children: i.icon }),
              i.label
            ]
          },
          i.label
        )) }),
        /* @__PURE__ */ e(
          z,
          {
            variant: "ghost",
            size: "sm",
            className: n.clear,
            "aria-label": "Clear selection",
            onClick: a,
            children: /* @__PURE__ */ e(C, { size: 15, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    },
    "bar"
  ) });
}
function et({
  count: t,
  noun: d,
  reduced: a
}) {
  const [o, m] = R({ count: t, direction: 1 });
  o.count !== t && m({ count: t, direction: t > o.count ? 1 : -1 });
  const c = $(null), i = I("auto");
  return S(() => {
    let g = !1, _;
    const w = new ResizeObserver(([q]) => {
      const N = q.contentRect.width;
      if (_?.stop(), !g || a) {
        g = !0, i.jump(N);
        return;
      }
      _ = k(i, N, x.spring.morph);
    });
    return w.observe(c.current), () => {
      w.disconnect(), _?.stop();
    };
  }, [a, i]), /* @__PURE__ */ r("span", { className: n.count, children: [
    /* @__PURE__ */ e(
      u.span,
      {
        className: n.countSlot,
        "aria-hidden": "true",
        style: { width: i },
        children: /* @__PURE__ */ r("span", { ref: c, className: n.countRow, children: [
          /* @__PURE__ */ e("span", { className: n.countNumber, children: /* @__PURE__ */ e(
            y,
            {
              mode: "popLayout",
              initial: !1,
              custom: o.direction,
              children: /* @__PURE__ */ e(
                u.span,
                {
                  className: n.digits,
                  custom: o.direction,
                  variants: a ? Y : U,
                  initial: "enter",
                  animate: "center",
                  exit: "exit",
                  children: t
                },
                t
              )
            }
          ) }),
          /* @__PURE__ */ r("span", { className: n.words, children: [
            ` ${d}`,
            /* @__PURE__ */ e(y, { mode: "popLayout", initial: !1, children: t !== 1 && /* @__PURE__ */ e(
              u.span,
              {
                className: n.plural,
                variants: a ? tt : Z,
                initial: "hidden",
                animate: "shown",
                exit: "gone",
                children: "s"
              },
              "plural"
            ) }),
            /* @__PURE__ */ e("span", { className: n.selected, children: " selected" })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e("span", { className: n.srOnly, "aria-live": "polite", children: `${t} ${d}${t === 1 ? "" : "s"} selected` })
  ] });
}
export {
  lt as SelectionToolbar
};
