import "./selection-toolbar.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as c } from "react/jsx-runtime";
import { useState as $, useRef as S, useLayoutEffect as O } from "react";
import { useReducedMotion as I, AnimatePresence as h, motion as u, useMotionValue as k, animate as C } from "motion/react";
import { X as j } from "lucide-react";
import { Button as z, IconButton as B } from "./button.js";
import { m as x } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const L = "_bar_1uf07_2", M = "_count_1uf07_19", T = "_countSlot_1uf07_26", A = "_countRow_1uf07_31", E = "_countNumber_1uf07_39", P = "_digits_1uf07_48", V = "_words_1uf07_49", W = "_plural_1uf07_50", X = "_selected_1uf07_51", q = "_divider_1uf07_59", D = "_actions_1uf07_66", F = "_actionIcon_1uf07_73", G = "_clear_1uf07_79", H = "_srOnly_1uf07_83", n = {
  bar: L,
  count: M,
  countSlot: T,
  countRow: A,
  countNumber: E,
  digits: P,
  words: V,
  plural: W,
  selected: X,
  divider: q,
  actions: D,
  actionIcon: F,
  clear: G,
  srOnly: H
}, { duration: l, ease: p, spring: v, blur: J } = x, y = { duration: l.standard, ease: p.enter }, b = { duration: l.fast, ease: p.standard }, s = { duration: l.instant, ease: "easeOut" }, m = `blur(${J.subtle}px)`, K = {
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
    filter: m,
    y: `${0.6 * t}em`
  }),
  center: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { y: v.snappy, opacity: y, filter: y }
  },
  exit: (t) => ({
    opacity: 0,
    filter: m,
    y: `${-0.6 * t}em`,
    transition: b
  })
}, Y = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: s },
  exit: { opacity: 0, transition: s }
}, Z = {
  hidden: { opacity: 0, filter: m },
  shown: { opacity: 1, filter: "blur(0px)", transition: y },
  gone: { opacity: 0, filter: m, transition: b }
}, tt = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, filter: "blur(0px)", transition: s },
  gone: { opacity: 0, transition: s }
};
function lt({
  count: t,
  actions: d,
  onClear: o,
  noun: a = "item",
  className: f
}) {
  const r = I() ?? !1;
  return /* @__PURE__ */ e(h, { initial: !1, children: t > 0 && /* @__PURE__ */ c(
    u.div,
    {
      role: "toolbar",
      "aria-label": "Selection actions",
      className: [n.bar, f].filter(Boolean).join(" "),
      variants: r ? Q : K,
      initial: "hidden",
      animate: "shown",
      exit: "gone",
      children: [
        /* @__PURE__ */ e(et, { count: t, noun: a, reduced: r }),
        /* @__PURE__ */ e("span", { className: n.divider, "aria-hidden": "true" }),
        /* @__PURE__ */ e("div", { className: n.actions, children: d.map((i) => /* @__PURE__ */ c(
          z,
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
          B,
          {
            variant: "ghost",
            size: "sm",
            className: n.clear,
            "aria-label": "Clear selection",
            onClick: o,
            children: /* @__PURE__ */ e(j, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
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
  reduced: o
}) {
  const [a, f] = $({ count: t, direction: 1 });
  a.count !== t && f({ count: t, direction: t > a.count ? 1 : -1 });
  const r = S(null), i = k("auto");
  return O(() => {
    let g = !1, _;
    const w = new ResizeObserver(([R]) => {
      const N = R.contentRect.width;
      if (_?.stop(), !g || o) {
        g = !0, i.jump(N);
        return;
      }
      _ = C(i, N, x.spring.morph);
    });
    return w.observe(r.current), () => {
      w.disconnect(), _?.stop();
    };
  }, [o, i]), /* @__PURE__ */ c("span", { className: n.count, children: [
    /* @__PURE__ */ e(
      u.span,
      {
        className: n.countSlot,
        "aria-hidden": "true",
        style: { width: i },
        children: /* @__PURE__ */ c("span", { ref: r, className: n.countRow, children: [
          /* @__PURE__ */ e("span", { className: n.countNumber, children: /* @__PURE__ */ e(
            h,
            {
              mode: "popLayout",
              initial: !1,
              custom: a.direction,
              children: /* @__PURE__ */ e(
                u.span,
                {
                  className: n.digits,
                  custom: a.direction,
                  variants: o ? Y : U,
                  initial: "enter",
                  animate: "center",
                  exit: "exit",
                  children: t
                },
                t
              )
            }
          ) }),
          /* @__PURE__ */ c("span", { className: n.words, children: [
            ` ${d}`,
            /* @__PURE__ */ e(h, { mode: "popLayout", initial: !1, children: t !== 1 && /* @__PURE__ */ e(
              u.span,
              {
                className: n.plural,
                variants: o ? tt : Z,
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
