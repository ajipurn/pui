import "./textarea.css";
import { jsxs as y, jsx as i, Fragment as v } from "react/jsx-runtime";
import { forwardRef as $, useId as N, useRef as R, useState as x, useEffect as S } from "react";
import { AnimatePresence as h, useReducedMotion as b, motion as f } from "motion/react";
import { m as t } from "./chunks/pui-foundation-BrmobllZ.js";
const O = "_field_wn0uu_4", F = "_control_wn0uu_7", I = "_messageSlot_wn0uu_16", j = "_hint_wn0uu_17", z = "_error_wn0uu_17", M = "_words_wn0uu_20", T = "_word_wn0uu_20", B = "_column_wn0uu_23", k = "_srOnly_wn0uu_25", s = {
  field: O,
  control: F,
  messageSlot: I,
  hint: j,
  error: z,
  words: M,
  word: T,
  column: B,
  srOnly: k
}, H = {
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
function L({ word: e }) {
  const a = b(), [r, n] = x({ word: e, direction: 1 });
  r.word !== e && n({
    word: e,
    direction: parseFloat(e.replace(/,/g, "")) < parseFloat(r.word.replace(/,/g, "")) ? -1 : 1
  });
  const o = e.split(""), c = a ? { duration: 0 } : {
    y: t.spring.snappy,
    width: t.spring.morph,
    opacity: { duration: t.duration.fast },
    filter: { duration: t.duration.fast }
  };
  return /* @__PURE__ */ i(h, { initial: !1, children: o.map((l, u) => /* @__PURE__ */ i(
    f.span,
    {
      className: s.column,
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
              variants: H,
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
    o.length - u
  )) });
}
function A({ text: e }) {
  const a = b(), r = e.split(" ");
  return /* @__PURE__ */ y(v, { children: [
    /* @__PURE__ */ i("span", { className: s.srOnly, children: e }),
    /* @__PURE__ */ i("span", { className: s.words, "aria-hidden": "true", children: /* @__PURE__ */ i(h, { initial: !1, mode: "popLayout", children: r.map((n, o) => /* @__PURE__ */ y(
      f.span,
      {
        className: s.word,
        initial: a ? { opacity: 0 } : {
          opacity: 0,
          y: "0.35em",
          filter: `blur(${t.blur.soft}px)`
        },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: a ? { opacity: 0, transition: { duration: 0 } } : {
          opacity: 0,
          y: "-0.35em",
          filter: `blur(${t.blur.subtle}px)`,
          transition: {
            duration: t.duration.fast,
            ease: [...t.ease.standard]
          }
        },
        transition: a ? { duration: t.duration.instant } : {
          duration: t.duration.standard,
          ease: [...t.ease.enter]
        },
        children: [
          g(n) ? /* @__PURE__ */ i(L, { word: n }) : n,
          o < r.length - 1 ? " " : null
        ]
      },
      `${o}:${g(n) ? "#" : n}`
    )) }) })
  ] });
}
function w({
  id: e,
  text: a,
  className: r,
  alert: n
}) {
  return /* @__PURE__ */ i(h, { initial: !1, children: a ? /* @__PURE__ */ i(
    E,
    {
      id: e,
      text: a,
      className: r,
      alert: n
    },
    "message"
  ) : null });
}
function E({
  id: e,
  text: a,
  className: r,
  alert: n
}) {
  const o = b(), c = R(null), [l, u] = x("auto");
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
      className: s.messageSlot,
      initial: o ? !1 : { height: 0, opacity: 0 },
      animate: { height: l, opacity: 1 },
      exit: {
        height: 0,
        opacity: 0,
        transition: o ? { duration: 0 } : {
          height: t.spring.smooth,
          opacity: { duration: t.duration.instant }
        }
      },
      transition: o ? { duration: 0 } : {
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
          initial: o ? !1 : { y: "0.35em", filter: `blur(${t.blur.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: o ? 0 : t.duration.standard,
            ease: [...t.ease.enter]
          },
          children: /* @__PURE__ */ i(A, { text: a })
        }
      )
    }
  );
}
const G = $(
  function({ label: a, description: r, error: n, id: o, className: c, ...l }, u) {
    const p = N(), d = o ?? p, m = r ? `${d}-description` : void 0, _ = n ? `${d}-error` : void 0;
    return /* @__PURE__ */ y("div", { className: s.field, children: [
      /* @__PURE__ */ i("label", { htmlFor: d, children: a }),
      /* @__PURE__ */ i(
        "textarea",
        {
          ...l,
          id: d,
          ref: u,
          className: [s.control, c].filter(Boolean).join(" "),
          "aria-invalid": n ? !0 : l["aria-invalid"],
          "aria-describedby": [l["aria-describedby"], m, _].filter(Boolean).join(" ") || void 0
        }
      ),
      /* @__PURE__ */ i(w, { id: m, text: r, className: s.hint }),
      /* @__PURE__ */ i(
        w,
        {
          id: _,
          text: n,
          className: s.error,
          alert: !0
        }
      )
    ] });
  }
);
export {
  G as Textarea
};
