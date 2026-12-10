import "./input.css";
import { jsxs as y, jsx as i, Fragment as v } from "react/jsx-runtime";
import { forwardRef as $, useId as I, useRef as R, useState as x, useEffect as S } from "react";
import { AnimatePresence as h, useReducedMotion as b, motion as f } from "motion/react";
import { m as t } from "./chunks/pui-foundation-BrmobllZ.js";
const O = "_field_125sw_4", F = "_label_125sw_5", j = "_input_125sw_7", z = "_messageSlot_125sw_14", B = "_description_125sw_15", M = "_error_125sw_15", k = "_words_125sw_18", H = "_word_125sw_18", L = "_column_125sw_21", T = "_srOnly_125sw_23", a = {
  field: O,
  label: F,
  input: j,
  messageSlot: z,
  description: B,
  error: M,
  words: k,
  word: H,
  column: L,
  srOnly: T
}, A = {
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
}, g = (e) => /^\d[\d.,/:]*%?$/.test(e);
function E({ word: e }) {
  const o = b(), [r, n] = x({ word: e, direction: 1 });
  r.word !== e && n({
    word: e,
    direction: parseFloat(e.replace(/,/g, "")) < parseFloat(r.word.replace(/,/g, "")) ? -1 : 1
  });
  const s = e.split(""), c = o ? { duration: 0 } : {
    y: t.spring.snappy,
    width: t.spring.morph,
    opacity: { duration: t.duration.fast },
    filter: { duration: t.duration.fast }
  };
  return /* @__PURE__ */ i(h, { initial: !1, children: s.map((l, u) => /* @__PURE__ */ i(
    f.span,
    {
      className: a.column,
      initial: { width: 0, opacity: 0 },
      animate: { width: "auto", opacity: 1 },
      exit: { width: 0, opacity: 0 },
      transition: c,
      children: /* @__PURE__ */ i(
        h,
        {
          initial: !1,
          mode: "popLayout",
          custom: r.direction,
          children: /* @__PURE__ */ i(
            f.span,
            {
              custom: r.direction,
              variants: A,
              initial: "enter",
              animate: "center",
              exit: "exit",
              transition: c,
              children: l
            },
            l
          )
        }
      )
    },
    s.length - u
  )) });
}
function P({ text: e }) {
  const o = b(), r = e.split(" ");
  return /* @__PURE__ */ y(v, { children: [
    /* @__PURE__ */ i("span", { className: a.srOnly, children: e }),
    /* @__PURE__ */ i("span", { className: a.words, "aria-hidden": "true", children: /* @__PURE__ */ i(h, { initial: !1, mode: "popLayout", children: r.map((n, s) => /* @__PURE__ */ y(
      f.span,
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
          g(n) ? /* @__PURE__ */ i(E, { word: n }) : n,
          s < r.length - 1 ? " " : null
        ]
      },
      `${s}:${g(n) ? "#" : n}`
    )) }) })
  ] });
}
function w({
  id: e,
  text: o,
  className: r,
  alert: n
}) {
  return /* @__PURE__ */ i(h, { initial: !1, children: o ? /* @__PURE__ */ i(
    q,
    {
      id: e,
      text: o,
      className: r,
      alert: n
    },
    "message"
  ) : null });
}
function q({
  id: e,
  text: o,
  className: r,
  alert: n
}) {
  const s = b(), c = R(null), [l, u] = x("auto");
  return S(() => {
    const p = c.current;
    if (!p || typeof ResizeObserver > "u") return;
    const d = new ResizeObserver(([m]) => {
      m && u(m.borderBoxSize?.[0]?.blockSize ?? p.offsetHeight);
    });
    return d.observe(p), () => d.disconnect();
  }, []), /* @__PURE__ */ i(
    f.span,
    {
      className: a.messageSlot,
      initial: s ? !1 : { height: 0, opacity: 0 },
      animate: { height: l, opacity: 1 },
      exit: {
        height: 0,
        opacity: 0,
        transition: s ? { duration: 0 } : {
          height: t.spring.smooth,
          opacity: { duration: t.duration.instant }
        }
      },
      transition: s ? { duration: 0 } : {
        height: t.spring.smooth,
        opacity: { duration: t.duration.fast }
      },
      children: /* @__PURE__ */ i(
        f.span,
        {
          ref: c,
          id: e,
          className: r,
          role: n ? "alert" : void 0,
          initial: s ? !1 : { y: "0.35em", filter: `blur(${t.blur.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: s ? 0 : t.duration.standard,
            ease: [...t.ease.enter]
          },
          children: /* @__PURE__ */ i(P, { text: o })
        }
      )
    }
  );
}
const C = $(function({ label: o, description: r, error: n, id: s, className: c, ...l }, u) {
  const p = I(), d = s ?? p, m = r ? `${d}-description` : void 0, _ = n ? `${d}-error` : void 0, N = [l["aria-describedby"], m, _].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ y("div", { className: a.field, children: [
    /* @__PURE__ */ i("label", { className: a.label, htmlFor: d, children: o }),
    /* @__PURE__ */ i(
      "input",
      {
        ...l,
        id: d,
        ref: u,
        className: [a.input, c].filter(Boolean).join(" "),
        "aria-invalid": n ? !0 : l["aria-invalid"],
        "aria-describedby": N
      }
    ),
    /* @__PURE__ */ i(
      w,
      {
        id: m,
        text: r,
        className: a.description
      }
    ),
    /* @__PURE__ */ i(w, { id: _, text: n, className: a.error, alert: !0 })
  ] });
});
C.displayName = "Input";
export {
  C as Input
};
