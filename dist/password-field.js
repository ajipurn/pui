import "./password-field.css";
import "./pui-foundation.css";
import { jsxs as c, jsx as e, Fragment as $ } from "react/jsx-runtime";
import { forwardRef as N, useId as _, useState as g, useRef as P, useEffect as O } from "react";
import { useReducedMotion as y, motion as h, AnimatePresence as x } from "motion/react";
/* empty css                               */
import { m as t } from "./chunks/motion-tokens-CDoU2NWO.js";
const R = "_field_b2rom_5", F = "_shell_b2rom_9", j = "_input_b2rom_12", z = "_messageSlot_b2rom_25", L = "_hint_b2rom_26", B = "_words_b2rom_28", I = "_word_b2rom_28", H = "_srOnly_b2rom_30", a = {
  field: R,
  shell: F,
  input: j,
  messageSlot: z,
  hint: L,
  words: B,
  word: I,
  srOnly: H
}, T = {
  showPassword: "Show password",
  hidePassword: "Hide password"
};
function A({ slashed: r }) {
  const i = y(), s = `eye-${_().replace(/[^a-zA-Z0-9_-]/g, "")}`, n = { pathLength: r ? 1 : 0, opacity: r ? 1 : 0 }, o = i ? { duration: 0 } : {
    pathLength: {
      duration: t.duration.standard,
      ease: [...t.ease.standard]
    },
    opacity: { duration: t.duration.instant }
  };
  return /* @__PURE__ */ c(
    "svg",
    {
      width: 18,
      height: 18,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.75,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ c(
          "mask",
          {
            id: s,
            maskUnits: "userSpaceOnUse",
            x: "0",
            y: "0",
            width: "24",
            height: "24",
            children: [
              /* @__PURE__ */ e("rect", { width: "24", height: "24", fill: "white", stroke: "none" }),
              /* @__PURE__ */ e(
                h.path,
                {
                  d: "M2 2l20 20",
                  stroke: "black",
                  strokeWidth: 5,
                  initial: !1,
                  animate: n,
                  transition: o
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ c("g", { mask: `url(#${s})`, children: [
          /* @__PURE__ */ e("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }),
          /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "3" })
        ] }),
        /* @__PURE__ */ e(
          h.path,
          {
            d: "M2 2l20 20",
            initial: !1,
            animate: n,
            transition: o
          }
        )
      ]
    }
  );
}
function C({ text: r }) {
  const i = y(), s = r.split(" ");
  return /* @__PURE__ */ c($, { children: [
    /* @__PURE__ */ e("span", { className: a.srOnly, children: r }),
    /* @__PURE__ */ e("span", { className: a.words, "aria-hidden": "true", children: /* @__PURE__ */ e(x, { initial: !1, mode: "popLayout", children: s.map((n, o) => /* @__PURE__ */ e(
      h.span,
      {
        className: a.word,
        initial: i ? { opacity: 0 } : {
          opacity: 0,
          y: "0.35em",
          filter: `blur(${t.blur.soft}px)`
        },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: i ? { opacity: 0, transition: { duration: 0 } } : {
          opacity: 0,
          y: "-0.35em",
          filter: `blur(${t.blur.subtle}px)`,
          transition: {
            duration: t.duration.exit,
            ease: [...t.ease.exit]
          }
        },
        transition: i ? { duration: t.duration.instant } : {
          duration: t.duration.standard,
          ease: [...t.ease.enter]
        },
        children: o < s.length - 1 ? `${n} ` : n
      },
      `${o}:${n}`
    )) }) })
  ] });
}
function E({
  id: r,
  text: i,
  className: s,
  alert: n
}) {
  return /* @__PURE__ */ e(x, { initial: !1, children: i ? /* @__PURE__ */ e(
    U,
    {
      id: r,
      text: i,
      className: s,
      alert: n
    },
    "message"
  ) : null });
}
function U({
  id: r,
  text: i,
  className: s,
  alert: n
}) {
  const o = y(), m = P(null), [p, b] = g("auto");
  return O(() => {
    const d = m.current;
    if (!d || typeof ResizeObserver > "u") return;
    const f = new ResizeObserver(([l]) => {
      l && b(l.borderBoxSize?.[0]?.blockSize ?? d.offsetHeight);
    });
    return f.observe(d), () => f.disconnect();
  }, []), /* @__PURE__ */ e(
    h.span,
    {
      className: a.messageSlot,
      initial: { height: 0, opacity: 0 },
      animate: { height: p, opacity: 1 },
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
      children: /* @__PURE__ */ e(
        h.span,
        {
          ref: m,
          id: r,
          className: s,
          role: n ? "alert" : void 0,
          initial: o ? !1 : { y: "0.35em", filter: `blur(${t.blur.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: o ? 0 : t.duration.standard,
            ease: [...t.ease.enter]
          },
          children: /* @__PURE__ */ e(C, { text: i })
        }
      )
    }
  );
}
const G = N(
  function({ label: i, description: s, messages: n, id: o, className: m, ...p }, b) {
    const d = { ...T, ...n }, f = _(), l = o ?? f, [u, k] = g(!1), [v, M] = g(!1), w = s ? `${l}-description` : void 0;
    return /* @__PURE__ */ c("div", { className: a.field, children: [
      /* @__PURE__ */ e("label", { htmlFor: l, children: i }),
      /* @__PURE__ */ c("div", { className: a.shell, children: [
        /* @__PURE__ */ e(
          "input",
          {
            ...p,
            ref: b,
            id: l,
            type: u ? "text" : "password",
            "data-reveal": v ? u ? "shown" : "hidden" : void 0,
            "aria-describedby": [p["aria-describedby"], w].filter(Boolean).join(" ") || void 0,
            className: [a.input, m].filter(Boolean).join(" ")
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => {
              k((S) => !S), M(!0);
            },
            "aria-label": u ? d.hidePassword : d.showPassword,
            "aria-pressed": u,
            children: /* @__PURE__ */ e(A, { slashed: u })
          }
        )
      ] }),
      /* @__PURE__ */ e(E, { id: w, text: s, className: a.hint })
    ] });
  }
);
export {
  G as PasswordField,
  T as defaultPasswordFieldMessages
};
