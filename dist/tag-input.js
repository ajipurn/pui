import "./tag-input.css";
import "./pui-foundation.css";
import { jsxs as O, jsx as i, Fragment as et } from "react/jsx-runtime";
import { isComposing as nt } from "@ui-sdk/core";
import { useId as it, useState as y, useRef as x, useEffect as X, useLayoutEffect as ot } from "react";
import { u as E } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useAnimate as at, motion as h, AnimatePresence as L } from "motion/react";
import { X as rt } from "lucide-react";
import { m as e } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
import { c as st } from "./chunks/control.module-Cw6XsFy9.js";
const lt = "_field_1onew_6", ct = "_tag_1onew_10", ut = "_control_1onew_13", dt = "_content_1onew_12", ft = "_placeholder_1onew_81", pt = "_ring_1onew_83", ht = "_tagLabel_1onew_85", mt = "_messageSlot_1onew_88", yt = "_hint_1onew_89", gt = "_words_1onew_91", bt = "_word_1onew_91", _t = "_srOnly_1onew_93", r = {
  field: lt,
  tag: ct,
  control: ut,
  content: dt,
  placeholder: ft,
  ring: pt,
  tagLabel: ht,
  messageSlot: mt,
  hint: yt,
  words: gt,
  word: bt,
  srOnly: _t
};
function wt({ text: d }) {
  const s = E(), f = d.split(" ");
  return /* @__PURE__ */ O(et, { children: [
    /* @__PURE__ */ i("span", { className: r.srOnly, children: d }),
    /* @__PURE__ */ i("span", { className: r.words, "aria-hidden": "true", children: /* @__PURE__ */ i(L, { initial: !1, mode: "popLayout", children: f.map((l, p) => /* @__PURE__ */ i(
      h.span,
      {
        className: r.word,
        initial: s ? { opacity: 0 } : {
          opacity: 0,
          y: "0.35em",
          filter: `blur(${e.blur.soft}px)`
        },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: s ? { opacity: 0, transition: { duration: 0 } } : {
          opacity: 0,
          y: "-0.35em",
          filter: `blur(${e.blur.subtle}px)`,
          transition: {
            duration: e.duration.instant,
            ease: [...e.ease.standard]
          }
        },
        transition: s ? { duration: e.duration.instant } : {
          duration: e.duration.standard,
          ease: [...e.ease.enter]
        },
        children: p < f.length - 1 ? `${l} ` : l
      },
      `${p}:${l}`
    )) }) })
  ] });
}
function vt({
  id: d,
  text: s,
  className: f
}) {
  return /* @__PURE__ */ i(L, { initial: !1, children: s ? /* @__PURE__ */ i(xt, { id: d, text: s, className: f }, "message") : null });
}
function xt({
  id: d,
  text: s,
  className: f
}) {
  const l = E(), p = x(null), [$, C] = y("auto");
  return X(() => {
    const m = p.current;
    if (!m || typeof ResizeObserver > "u") return;
    const S = new ResizeObserver(
      ([g]) => C(g?.borderBoxSize?.[0]?.blockSize ?? m.offsetHeight)
    );
    return S.observe(m), () => S.disconnect();
  }, []), /* @__PURE__ */ i(
    h.span,
    {
      className: r.messageSlot,
      initial: l ? !1 : { height: 0, opacity: 0 },
      animate: { height: $, opacity: 1 },
      exit: {
        height: 0,
        opacity: 0,
        transition: l ? { duration: 0 } : {
          height: e.spring.smooth,
          opacity: { duration: e.duration.instant }
        }
      },
      transition: l ? { duration: 0 } : {
        height: e.spring.smooth,
        opacity: { duration: e.duration.fast }
      },
      children: /* @__PURE__ */ i(
        h.span,
        {
          ref: p,
          id: d,
          className: f,
          initial: l ? !1 : { y: "0.35em", filter: `blur(${e.blur.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: l ? 0 : e.duration.standard,
            ease: [...e.ease.enter]
          },
          children: /* @__PURE__ */ i(wt, { text: s })
        }
      )
    }
  );
}
function At({
  label: d,
  value: s,
  defaultValue: f = [],
  onValueChange: l,
  placeholder: p = "Add a tag",
  description: $,
  id: C,
  size: m = "md"
}) {
  const S = it(), g = C ?? S, I = $ ? `${g}-description` : void 0, [G, J] = y(f), [T, B] = y(""), [A, b] = y(null), [Q, U] = y(""), o = E(), [H, N] = at(), z = x(null), R = x(null), M = x(null), _ = x(""), [V, Y] = y("auto"), a = s ?? G, c = A !== null && a.includes(A) ? A : null;
  X(() => {
    const t = z.current;
    if (!t || typeof ResizeObserver > "u") return;
    const n = new ResizeObserver(() => Y(t.offsetHeight));
    return n.observe(t), () => n.disconnect();
  }, []), ot(() => {
    const t = M.current, n = c === null ? null : z.current?.querySelector(
      `[data-tag="${CSS.escape(c)}"]`
    );
    if (!t) return;
    if (!n) {
      _.current && N(t, o ? { opacity: 0 } : { opacity: 0, scale: 0.9 }, {
        duration: o ? 0 : e.duration.instant,
        ease: [...e.ease.standard]
      }), _.current = "";
      return;
    }
    const u = {
      x: n.offsetLeft,
      y: n.offsetTop,
      width: n.offsetWidth,
      height: n.offsetHeight
    }, v = Object.values(u).join(" ");
    v !== _.current && (!o && (_.current || Number(getComputedStyle(t).opacity) > 0.02) ? N(
      t,
      { ...u, opacity: 1, scale: 1 },
      {
        ...e.spring.morph,
        opacity: { duration: e.duration.fast }
      }
    ) : N(
      t,
      { ...u, opacity: [0, 1], scale: [o ? 1 : 0.9, 1] },
      o ? {
        duration: 0,
        opacity: { duration: e.duration.instant }
      } : {
        duration: 0,
        opacity: { duration: e.duration.fast },
        scale: e.spring.snappy
      }
    ), _.current = v);
  });
  function k(t) {
    U(
      (n) => n === t ? `${t} ` : t
    );
  }
  function j(t) {
    s === void 0 && J(t), l?.(t);
  }
  function w(t) {
    b(t), t !== null && k(`${t} selected. Press Backspace to remove it.`);
  }
  function P() {
    const t = T.trim();
    if (!t) return;
    const n = a.find(
      (u) => u.toLowerCase() === t.toLowerCase()
    );
    if (n) {
      const u = H.current?.querySelector(
        `[data-tag="${CSS.escape(n)}"]`
      );
      u && !o && N(
        u,
        { scale: [1, 1.06, 1] },
        {
          duration: e.duration.standard + e.duration.instant,
          ease: [...e.ease.inOut]
        }
      ), k(`${n} is already added`);
      return;
    }
    j([...a, t]), B(""), b(null), k(`Added ${t}`);
  }
  function F(t) {
    j(a.filter((n) => n !== t)), b(null), k(`Removed ${t}`), R.current?.focus();
  }
  function Z(t) {
    if (nt(t)) return;
    const { key: n, currentTarget: u } = t, v = u.selectionStart === 0 && u.selectionEnd === 0, D = c === null ? a.length : a.indexOf(c);
    let W = !0;
    n === "Enter" || n === "," ? P() : (n === "Backspace" || n === "Delete") && c !== null ? F(c) : n === "Backspace" && v && a.length ? w(a[a.length - 1]) : n === "ArrowLeft" && (v || c !== null) && D > 0 ? w(a[D - 1]) : n === "ArrowRight" && c !== null ? w(a[D + 1] ?? null) : n === "Escape" && c !== null ? w(null) : W = !1, W && t.preventDefault();
  }
  function q(t, n) {
    if (!t.target.closest("button")) {
      if (!n) {
        t.preventDefault();
        return;
      }
      w(c === n ? null : n), R.current?.focus();
    }
  }
  const K = o ? { duration: 0 } : e.spring.morph, tt = o ? { duration: 0 } : e.spring.smooth;
  return /* @__PURE__ */ O("div", { className: `${r.field} ${st[m]}`, "data-size": m, children: [
    /* @__PURE__ */ i("label", { htmlFor: g, children: d }),
    /* @__PURE__ */ i(
      h.div,
      {
        ref: H,
        className: r.control,
        initial: !1,
        animate: { height: V },
        transition: tt,
        children: /* @__PURE__ */ O(
          "div",
          {
            ref: z,
            className: r.content,
            onClick: (t) => {
              t.target === t.currentTarget && R.current?.focus();
            },
            children: [
              /* @__PURE__ */ i("span", { ref: M, className: r.ring, "aria-hidden": "true" }),
              /* @__PURE__ */ i(L, { initial: !1, children: !T && !a.length && /* @__PURE__ */ i(
                h.span,
                {
                  className: r.placeholder,
                  "aria-hidden": "true",
                  initial: o ? { opacity: 0 } : {
                    opacity: 0,
                    y: "0.3em",
                    filter: `blur(${e.blur.soft}px)`
                  },
                  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                  exit: { opacity: 0, transition: { duration: 0 } },
                  transition: o ? { duration: e.duration.instant } : {
                    duration: e.duration.standard,
                    ease: [...e.ease.enter]
                  },
                  children: p
                },
                "placeholder"
              ) }),
              /* @__PURE__ */ i(L, { initial: !1, mode: "popLayout", children: a.map((t) => /* @__PURE__ */ O(
                h.span,
                {
                  layout: o ? !1 : "position",
                  className: r.tag,
                  "data-tag": t,
                  "data-picked": t === c || void 0,
                  onMouseDown: (n) => q(n),
                  onClick: (n) => q(n, t),
                  initial: o ? { opacity: 0 } : {
                    opacity: 0,
                    scale: 0.9,
                    filter: `blur(${e.blur.soft}px)`
                  },
                  animate: {
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                    transitionEnd: { filter: "none" }
                  },
                  exit: o ? { opacity: 0, transition: { duration: 0 } } : {
                    opacity: 0,
                    scale: 0.9,
                    filter: `blur(${e.blur.subtle}px)`,
                    transition: {
                      duration: e.duration.instant,
                      ease: [...e.ease.standard]
                    }
                  },
                  transition: o ? { duration: e.duration.instant } : {
                    ...e.spring.morph,
                    layout: K,
                    opacity: {
                      duration: e.duration.fast,
                      ease: [...e.ease.enter]
                    },
                    filter: {
                      duration: e.duration.standard,
                      ease: [...e.ease.enter]
                    }
                  },
                  children: [
                    /* @__PURE__ */ i("span", { className: r.tagLabel, children: t }),
                    /* @__PURE__ */ i(
                      "button",
                      {
                        type: "button",
                        onClick: () => F(t),
                        "aria-label": `Remove ${t}`,
                        children: /* @__PURE__ */ i(rt, { width: 14, height: 14, "aria-hidden": "true" })
                      }
                    )
                  ]
                },
                t
              )) }),
              /* @__PURE__ */ i(
                h.input,
                {
                  layout: o ? !1 : "position",
                  transition: { layout: K },
                  ref: R,
                  id: g,
                  value: T,
                  onChange: (t) => {
                    B(t.currentTarget.value), b(null);
                  },
                  onKeyDown: Z,
                  onBlur: () => {
                    P(), b(null);
                  },
                  placeholder: a.length ? "" : p,
                  "aria-describedby": I
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ i("span", { className: r.srOnly, "aria-live": "polite", children: Q }),
    /* @__PURE__ */ i(vt, { id: I, text: $, className: r.hint })
  ] });
}
export {
  At as TagInput
};
