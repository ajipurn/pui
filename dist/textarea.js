import "./textarea.css";
import "./pui-foundation.css";
import { jsxs as y, jsx as i, Fragment as w } from "react/jsx-runtime";
import { forwardRef as N, useId as $, useRef as k, useState as v, useEffect as R } from "react";
import { AnimatePresence as h, useReducedMotion as b, motion as p } from "motion/react";
/* empty css                               */
import { m as t } from "./chunks/motion-tokens-CDoU2NWO.js";
const S = "_field_16kjt_5", O = "_control_16kjt_8", F = "_messageSlot_16kjt_17", I = "_hint_16kjt_18", z = "_error_16kjt_18", M = "_words_16kjt_21", T = "_word_16kjt_21", B = "_column_16kjt_24", H = "_srOnly_16kjt_26", s = {
  field: S,
  control: O,
  messageSlot: F,
  hint: I,
  error: z,
  words: M,
  word: T,
  column: B,
  srOnly: H
}, L = {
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
}, x = (e) => /^\d[\d.,/:]*%?$/.test(e);
function A({ word: e }) {
  const a = b(), [o, r] = v({ word: e, direction: 1 });
  o.word !== e && r({
    word: e,
    direction: parseFloat(e.replace(/,/g, "")) < parseFloat(o.word.replace(/,/g, "")) ? -1 : 1
  });
  const n = e.split(""), l = a ? { duration: 0 } : {
    y: t.spring.snappy,
    width: t.spring.morph,
    opacity: { duration: t.duration.fast },
    filter: { duration: t.duration.fast }
  };
  return /* @__PURE__ */ i(h, { initial: !1, children: n.map((u, c) => /* @__PURE__ */ i(
    p.span,
    {
      className: s.column,
      initial: { width: 0, opacity: 0 },
      animate: { width: "auto", opacity: 1 },
      exit: { width: 0, opacity: 0 },
      transition: l,
      children: /* @__PURE__ */ i(
        h,
        {
          initial: !1,
          mode: "popLayout",
          custom: o.direction,
          children: /* @__PURE__ */ i(
            p.span,
            {
              custom: o.direction,
              variants: L,
              initial: "enter",
              animate: "center",
              exit: "exit",
              transition: l,
              children: u
            },
            u
          )
        }
      )
    },
    n.length - c
  )) });
}
function E({ text: e }) {
  const a = b(), o = e.split(" ");
  return /* @__PURE__ */ y(w, { children: [
    /* @__PURE__ */ i("span", { className: s.srOnly, children: e }),
    /* @__PURE__ */ i("span", { className: s.words, "aria-hidden": "true", children: /* @__PURE__ */ i(h, { initial: !1, mode: "popLayout", children: o.map((r, n) => /* @__PURE__ */ y(
      p.span,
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
          x(r) ? /* @__PURE__ */ i(A, { word: r }) : r,
          n < o.length - 1 ? " " : null
        ]
      },
      `${n}:${x(r) ? "#" : r}`
    )) }) })
  ] });
}
function j({
  id: e,
  text: a,
  className: o,
  alert: r
}) {
  return /* @__PURE__ */ i(h, { initial: !1, children: a ? /* @__PURE__ */ i(
    P,
    {
      id: e,
      text: a,
      className: o,
      alert: r
    },
    "message"
  ) : null });
}
function P({
  id: e,
  text: a,
  className: o,
  alert: r
}) {
  const n = b(), l = k(null), [u, c] = v("auto");
  return R(() => {
    const m = l.current;
    if (!m || typeof ResizeObserver > "u") return;
    const f = new ResizeObserver(([d]) => {
      d && c(d.borderBoxSize?.[0]?.blockSize ?? m.offsetHeight);
    });
    return f.observe(m), () => f.disconnect();
  }, []), /* @__PURE__ */ i(
    p.span,
    {
      className: s.messageSlot,
      initial: n ? !1 : { height: 0, opacity: 0 },
      animate: { height: u, opacity: 1 },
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
          className: o,
          role: r ? "alert" : void 0,
          initial: n ? !1 : { y: "0.35em", filter: `blur(${t.blur.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: n ? 0 : t.duration.standard,
            ease: [...t.ease.enter]
          },
          children: /* @__PURE__ */ i(E, { text: a })
        }
      )
    }
  );
}
const K = N(
  function({ label: a, hideLabel: o = !1, description: r, error: n, id: l, className: u, ...c }, m) {
    const f = $(), d = l ?? f, _ = r ? `${d}-description` : void 0, g = n ? `${d}-error` : void 0;
    return /* @__PURE__ */ y("div", { className: s.field, children: [
      /* @__PURE__ */ i(
        "label",
        {
          htmlFor: d,
          className: o ? s.srOnly : void 0,
          children: a
        }
      ),
      /* @__PURE__ */ i(
        "textarea",
        {
          ...c,
          id: d,
          ref: m,
          className: [s.control, u].filter(Boolean).join(" "),
          "aria-invalid": n ? !0 : c["aria-invalid"],
          "aria-describedby": [c["aria-describedby"], _, g].filter(Boolean).join(" ") || void 0
        }
      ),
      /* @__PURE__ */ i(j, { id: _, text: r, className: s.hint }),
      /* @__PURE__ */ i(
        j,
        {
          id: g,
          text: n,
          className: s.error,
          alert: !0
        }
      )
    ] });
  }
);
export {
  K as Textarea
};
