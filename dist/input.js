import "./input.css";
import "./pui-foundation.css";
import { jsxs as y, jsx as e, Fragment as R } from "react/jsx-runtime";
import { forwardRef as S, useId as O, useRef as j, useState as w, useEffect as B } from "react";
import { AnimatePresence as h, useReducedMotion as _, motion as m } from "motion/react";
/* empty css                               */
import { m as t } from "./chunks/motion-tokens-CDoU2NWO.js";
const F = "_field_gi414_5", z = "_label_gi414_6", M = "_input_gi414_8", k = "_messageSlot_gi414_15", H = "_description_gi414_16", L = "_error_gi414_16", T = "_words_gi414_19", A = "_word_gi414_19", E = "_column_gi414_22", P = "_srOnly_gi414_24", q = "_xs_gi414_27", C = "_sm_gi414_28", D = "_lg_gi414_29", a = {
  field: F,
  label: z,
  input: M,
  messageSlot: k,
  description: H,
  error: L,
  words: T,
  word: A,
  column: E,
  srOnly: P,
  xs: q,
  sm: C,
  lg: D
}, G = {
  enter: (i) => ({
    opacity: 0,
    y: `${i * 0.6}em`,
    filter: `blur(${t.blur.subtle}px)`
  }),
  center: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: (i) => ({
    opacity: 0,
    y: `${i * -0.6}em`,
    filter: `blur(${t.blur.subtle}px)`
  })
}, N = (i) => /^\d[\d.,/:]*%?$/.test(i);
function J({ word: i }) {
  const s = _(), [r, o] = w({ word: i, direction: 1 });
  r.word !== i && o({
    word: i,
    direction: parseFloat(i.replace(/,/g, "")) < parseFloat(r.word.replace(/,/g, "")) ? -1 : 1
  });
  const n = i.split(""), l = s ? { duration: 0 } : {
    y: t.spring.snappy,
    width: t.spring.morph,
    opacity: { duration: t.duration.fast },
    filter: { duration: t.duration.fast }
  };
  return /* @__PURE__ */ e(h, { initial: !1, children: n.map((c, u) => /* @__PURE__ */ e(
    m.span,
    {
      className: a.column,
      initial: { width: 0, opacity: 0 },
      animate: { width: "auto", opacity: 1 },
      exit: { width: 0, opacity: 0 },
      transition: l,
      children: /* @__PURE__ */ e(
        h,
        {
          initial: !1,
          mode: "popLayout",
          custom: r.direction,
          children: /* @__PURE__ */ e(
            m.span,
            {
              custom: r.direction,
              variants: G,
              initial: "enter",
              animate: "center",
              exit: "exit",
              transition: l,
              children: c
            },
            c
          )
        }
      )
    },
    n.length - u
  )) });
}
function K({ text: i }) {
  const s = _(), r = i.split(" ");
  return /* @__PURE__ */ y(R, { children: [
    /* @__PURE__ */ e("span", { className: a.srOnly, children: i }),
    /* @__PURE__ */ e("span", { className: a.words, "aria-hidden": "true", children: /* @__PURE__ */ e(h, { initial: !1, mode: "popLayout", children: r.map((o, n) => /* @__PURE__ */ y(
      m.span,
      {
        className: a.word,
        initial: s ? { opacity: 0 } : {
          opacity: 0,
          y: "0.35em",
          filter: `blur(${t.blur.soft}px)`
        },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: s ? { opacity: 0, transition: { duration: 0 } } : {
          opacity: 0,
          y: "-0.35em",
          filter: `blur(${t.blur.subtle}px)`,
          transition: {
            duration: t.duration.exit,
            ease: [...t.ease.standard]
          }
        },
        transition: s ? { duration: t.duration.instant } : {
          duration: t.duration.standard,
          ease: [...t.ease.enter]
        },
        children: [
          N(o) ? /* @__PURE__ */ e(J, { word: o }) : o,
          n < r.length - 1 ? " " : null
        ]
      },
      `${n}:${N(o) ? "#" : o}`
    )) }) })
  ] });
}
function v({
  id: i,
  text: s,
  className: r,
  alert: o
}) {
  return /* @__PURE__ */ e(h, { initial: !1, children: s ? /* @__PURE__ */ e(
    Q,
    {
      id: i,
      text: s,
      className: r,
      alert: o
    },
    "message"
  ) : null });
}
function Q({
  id: i,
  text: s,
  className: r,
  alert: o
}) {
  const n = _(), l = j(null), [c, u] = w("auto");
  return B(() => {
    const p = l.current;
    if (!p || typeof ResizeObserver > "u") return;
    const d = new ResizeObserver(([f]) => {
      f && u(f.borderBoxSize?.[0]?.blockSize ?? p.offsetHeight);
    });
    return d.observe(p), () => d.disconnect();
  }, []), /* @__PURE__ */ e(
    m.span,
    {
      className: a.messageSlot,
      initial: n ? !1 : { height: 0, opacity: 0 },
      animate: { height: c, opacity: 1 },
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
      children: /* @__PURE__ */ e(
        m.span,
        {
          ref: l,
          id: i,
          className: r,
          role: o ? "alert" : void 0,
          initial: n ? !1 : { y: "0.35em", filter: `blur(${t.blur.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: n ? 0 : t.duration.standard,
            ease: [...t.ease.enter]
          },
          children: /* @__PURE__ */ e(K, { text: s })
        }
      )
    }
  );
}
const U = S(function({
  label: s,
  hideLabel: r = !1,
  description: o,
  error: n,
  size: l = "md",
  id: c,
  className: u,
  rootClassName: p,
  ...d
}, f) {
  const $ = O(), g = c ?? $, b = o ? `${g}-description` : void 0, x = n ? `${g}-error` : void 0, I = [d["aria-describedby"], b, x].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ y("div", { className: [a.field, p].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ e(
      "label",
      {
        className: r ? a.srOnly : a.label,
        htmlFor: g,
        children: s
      }
    ),
    /* @__PURE__ */ e(
      "input",
      {
        ...d,
        id: g,
        ref: f,
        className: [a.input, a[l], u].filter(Boolean).join(" "),
        "aria-invalid": n ? !0 : d["aria-invalid"],
        "aria-describedby": I
      }
    ),
    /* @__PURE__ */ e(
      v,
      {
        id: b,
        text: o,
        className: a.description
      }
    ),
    /* @__PURE__ */ e(v, { id: x, text: n, className: a.error, alert: !0 })
  ] });
});
U.displayName = "Input";
export {
  U as Input
};
