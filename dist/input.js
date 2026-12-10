import "./input.css";
import { jsxs as _, jsx as i, Fragment as $ } from "react/jsx-runtime";
import { forwardRef as I, useId as R, useRef as S, useState as v, useEffect as O } from "react";
import { AnimatePresence as y, useReducedMotion as b, motion as p } from "motion/react";
import { m as t } from "./chunks/pui-foundation-BrmobllZ.js";
const F = "_field_tz95f_4", j = "_label_tz95f_5", B = "_input_tz95f_7", M = "_messageSlot_tz95f_14", k = "_description_tz95f_15", H = "_error_tz95f_15", L = "_words_tz95f_18", T = "_word_tz95f_18", A = "_column_tz95f_21", E = "_srOnly_tz95f_23", P = "_xs_tz95f_26", q = "_sm_tz95f_27", C = "_lg_tz95f_28", a = {
  field: F,
  label: j,
  input: B,
  messageSlot: M,
  description: k,
  error: H,
  words: L,
  word: T,
  column: A,
  srOnly: E,
  xs: P,
  sm: q,
  lg: C
}, D = {
  enter: (e) => ({
    opacity: 0,
    y: `${e * 0.6}em`,
    filter: `blur(${t.blur.subtle}px)`
  }),
  center: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: (e) => ({
    opacity: 0,
    y: `${e * -0.6}em`,
    filter: `blur(${t.blur.subtle}px)`
  })
}, z = (e) => /^\d[\d.,/:]*%?$/.test(e);
function G({ word: e }) {
  const o = b(), [s, r] = v({ word: e, direction: 1 });
  s.word !== e && r({
    word: e,
    direction: parseFloat(e.replace(/,/g, "")) < parseFloat(s.word.replace(/,/g, "")) ? -1 : 1
  });
  const n = e.split(""), l = o ? { duration: 0 } : {
    y: t.spring.snappy,
    width: t.spring.morph,
    opacity: { duration: t.duration.fast },
    filter: { duration: t.duration.fast }
  };
  return /* @__PURE__ */ i(y, { initial: !1, children: n.map((d, u) => /* @__PURE__ */ i(
    p.span,
    {
      className: a.column,
      initial: { width: 0, opacity: 0 },
      animate: { width: "auto", opacity: 1 },
      exit: { width: 0, opacity: 0 },
      transition: l,
      children: /* @__PURE__ */ i(
        y,
        {
          initial: !1,
          mode: "popLayout",
          custom: s.direction,
          children: /* @__PURE__ */ i(
            p.span,
            {
              custom: s.direction,
              variants: D,
              initial: "enter",
              animate: "center",
              exit: "exit",
              transition: l,
              children: d
            },
            d
          )
        }
      )
    },
    n.length - u
  )) });
}
function J({ text: e }) {
  const o = b(), s = e.split(" ");
  return /* @__PURE__ */ _($, { children: [
    /* @__PURE__ */ i("span", { className: a.srOnly, children: e }),
    /* @__PURE__ */ i("span", { className: a.words, "aria-hidden": "true", children: /* @__PURE__ */ i(y, { initial: !1, mode: "popLayout", children: s.map((r, n) => /* @__PURE__ */ _(
      p.span,
      {
        className: a.word,
        initial: o ? { opacity: 0 } : {
          opacity: 0,
          y: "0.35em",
          filter: `blur(${t.blur.soft}px)`
        },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: o ? { opacity: 0, transition: { duration: 0 } } : {
          opacity: 0,
          y: "-0.35em",
          filter: `blur(${t.blur.subtle}px)`,
          transition: {
            duration: t.duration.exit,
            ease: [...t.ease.standard]
          }
        },
        transition: o ? { duration: t.duration.instant } : {
          duration: t.duration.standard,
          ease: [...t.ease.enter]
        },
        children: [
          z(r) ? /* @__PURE__ */ i(G, { word: r }) : r,
          n < s.length - 1 ? " " : null
        ]
      },
      `${n}:${z(r) ? "#" : r}`
    )) }) })
  ] });
}
function N({
  id: e,
  text: o,
  className: s,
  alert: r
}) {
  return /* @__PURE__ */ i(y, { initial: !1, children: o ? /* @__PURE__ */ i(
    K,
    {
      id: e,
      text: o,
      className: s,
      alert: r
    },
    "message"
  ) : null });
}
function K({
  id: e,
  text: o,
  className: s,
  alert: r
}) {
  const n = b(), l = S(null), [d, u] = v("auto");
  return O(() => {
    const c = l.current;
    if (!c || typeof ResizeObserver > "u") return;
    const f = new ResizeObserver(([m]) => {
      m && u(m.borderBoxSize?.[0]?.blockSize ?? c.offsetHeight);
    });
    return f.observe(c), () => f.disconnect();
  }, []), /* @__PURE__ */ i(
    p.span,
    {
      className: a.messageSlot,
      initial: n ? !1 : { height: 0, opacity: 0 },
      animate: { height: d, opacity: 1 },
      exit: {
        height: 0,
        opacity: 0,
        transition: n ? { duration: 0 } : {
          height: t.spring.smooth,
          opacity: { duration: t.duration.instant }
        }
      },
      transition: n ? { duration: 0 } : {
        height: t.spring.smooth,
        opacity: { duration: t.duration.fast }
      },
      children: /* @__PURE__ */ i(
        p.span,
        {
          ref: l,
          id: e,
          className: s,
          role: r ? "alert" : void 0,
          initial: n ? !1 : { y: "0.35em", filter: `blur(${t.blur.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: n ? 0 : t.duration.standard,
            ease: [...t.ease.enter]
          },
          children: /* @__PURE__ */ i(J, { text: o })
        }
      )
    }
  );
}
const Q = I(function({
  label: o,
  hideLabel: s = !1,
  description: r,
  error: n,
  size: l = "md",
  id: d,
  className: u,
  ...c
}, f) {
  const m = R(), h = d ?? m, g = r ? `${h}-description` : void 0, x = n ? `${h}-error` : void 0, w = [c["aria-describedby"], g, x].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ _("div", { className: a.field, children: [
    /* @__PURE__ */ i(
      "label",
      {
        className: s ? a.srOnly : a.label,
        htmlFor: h,
        children: o
      }
    ),
    /* @__PURE__ */ i(
      "input",
      {
        ...c,
        id: h,
        ref: f,
        className: [a.input, a[l], u].filter(Boolean).join(" "),
        "aria-invalid": n ? !0 : c["aria-invalid"],
        "aria-describedby": w
      }
    ),
    /* @__PURE__ */ i(
      N,
      {
        id: g,
        text: r,
        className: a.description
      }
    ),
    /* @__PURE__ */ i(N, { id: x, text: n, className: a.error, alert: !0 })
  ] });
});
Q.displayName = "Input";
export {
  Q as Input
};
