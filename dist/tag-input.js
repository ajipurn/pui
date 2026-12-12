import "./tag-input.css";
import "./pui-foundation.css";
import { jsxs as k, jsx as i, Fragment as tt } from "react/jsx-runtime";
import { isComposing as et } from "@ui-sdk/core";
import { useId as nt, useState as y, useRef as w, useEffect as W, useLayoutEffect as it } from "react";
import { useReducedMotion as E, useAnimate as at, motion as h, AnimatePresence as O } from "motion/react";
import { X as rt } from "lucide-react";
import { m as e } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const ot = "_field_6uh5z_6", st = "_control_6uh5z_9", lt = "_content_6uh5z_8", ct = "_tag_6uh5z_36", ut = "_placeholder_6uh5z_77", dt = "_ring_6uh5z_79", ft = "_tagLabel_6uh5z_81", pt = "_messageSlot_6uh5z_84", ht = "_hint_6uh5z_85", mt = "_words_6uh5z_87", yt = "_word_6uh5z_87", gt = "_srOnly_6uh5z_89", o = {
  field: ot,
  control: st,
  content: lt,
  tag: ct,
  placeholder: ut,
  ring: dt,
  tagLabel: ft,
  messageSlot: pt,
  hint: ht,
  words: mt,
  word: yt,
  srOnly: gt
};
function bt({ text: d }) {
  const s = E(), f = d.split(" ");
  return /* @__PURE__ */ k(tt, { children: [
    /* @__PURE__ */ i("span", { className: o.srOnly, children: d }),
    /* @__PURE__ */ i("span", { className: o.words, "aria-hidden": "true", children: /* @__PURE__ */ i(O, { initial: !1, mode: "popLayout", children: f.map((l, p) => /* @__PURE__ */ i(
      h.span,
      {
        className: o.word,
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
function _t({
  id: d,
  text: s,
  className: f
}) {
  return /* @__PURE__ */ i(O, { initial: !1, children: s ? /* @__PURE__ */ i(vt, { id: d, text: s, className: f }, "message") : null });
}
function vt({
  id: d,
  text: s,
  className: f
}) {
  const l = E(), p = w(null), [z, L] = y("auto");
  return W(() => {
    const g = p.current;
    if (!g || typeof ResizeObserver > "u") return;
    const m = new ResizeObserver(
      ([$]) => L($?.borderBoxSize?.[0]?.blockSize ?? g.offsetHeight)
    );
    return m.observe(g), () => m.disconnect();
  }, []), /* @__PURE__ */ i(
    h.span,
    {
      className: o.messageSlot,
      initial: l ? !1 : { height: 0, opacity: 0 },
      animate: { height: z, opacity: 1 },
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
          children: /* @__PURE__ */ i(bt, { text: s })
        }
      )
    }
  );
}
function kt({
  label: d,
  value: s,
  defaultValue: f = [],
  onValueChange: l,
  placeholder: p = "Add a tag",
  description: z,
  id: L
}) {
  const g = nt(), m = L ?? g, $ = z ? `${m}-description` : void 0, [X, G] = y(f), [C, I] = y(""), [T, b] = y(null), [J, Q] = y(""), a = E(), [B, S] = at(), A = w(null), N = w(null), H = w(null), _ = w(""), [U, V] = y("auto"), r = s ?? X, c = T !== null && r.includes(T) ? T : null;
  W(() => {
    const t = A.current;
    if (!t || typeof ResizeObserver > "u") return;
    const n = new ResizeObserver(() => V(t.offsetHeight));
    return n.observe(t), () => n.disconnect();
  }, []), it(() => {
    const t = H.current, n = c === null ? null : A.current?.querySelector(
      `[data-tag="${CSS.escape(c)}"]`
    );
    if (!t) return;
    if (!n) {
      _.current && S(t, a ? { opacity: 0 } : { opacity: 0, scale: 0.9 }, {
        duration: a ? 0 : e.duration.instant,
        ease: [...e.ease.standard]
      }), _.current = "";
      return;
    }
    const u = {
      x: n.offsetLeft,
      y: n.offsetTop,
      width: n.offsetWidth,
      height: n.offsetHeight
    }, x = Object.values(u).join(" ");
    x !== _.current && (!a && (_.current || Number(getComputedStyle(t).opacity) > 0.02) ? S(
      t,
      { ...u, opacity: 1, scale: 1 },
      {
        ...e.spring.morph,
        opacity: { duration: e.duration.fast }
      }
    ) : S(
      t,
      { ...u, opacity: [0, 1], scale: [a ? 1 : 0.9, 1] },
      a ? {
        duration: 0,
        opacity: { duration: e.duration.instant }
      } : {
        duration: 0,
        opacity: { duration: e.duration.fast },
        scale: e.spring.snappy
      }
    ), _.current = x);
  });
  function R(t) {
    Q(
      (n) => n === t ? `${t} ` : t
    );
  }
  function M(t) {
    s === void 0 && G(t), l?.(t);
  }
  function v(t) {
    b(t), t !== null && R(`${t} selected. Press Backspace to remove it.`);
  }
  function j() {
    const t = C.trim();
    if (!t) return;
    const n = r.find(
      (u) => u.toLowerCase() === t.toLowerCase()
    );
    if (n) {
      const u = B.current?.querySelector(
        `[data-tag="${CSS.escape(n)}"]`
      );
      u && !a && S(
        u,
        { scale: [1, 1.06, 1] },
        {
          duration: e.duration.standard + e.duration.instant,
          ease: [...e.ease.inOut]
        }
      ), R(`${n} is already added`);
      return;
    }
    M([...r, t]), I(""), b(null), R(`Added ${t}`);
  }
  function P(t) {
    M(r.filter((n) => n !== t)), b(null), R(`Removed ${t}`), N.current?.focus();
  }
  function Y(t) {
    if (et(t)) return;
    const { key: n, currentTarget: u } = t, x = u.selectionStart === 0 && u.selectionEnd === 0, D = c === null ? r.length : r.indexOf(c);
    let K = !0;
    n === "Enter" || n === "," ? j() : (n === "Backspace" || n === "Delete") && c !== null ? P(c) : n === "Backspace" && x && r.length ? v(r[r.length - 1]) : n === "ArrowLeft" && (x || c !== null) && D > 0 ? v(r[D - 1]) : n === "ArrowRight" && c !== null ? v(r[D + 1] ?? null) : n === "Escape" && c !== null ? v(null) : K = !1, K && t.preventDefault();
  }
  function F(t, n) {
    if (!t.target.closest("button")) {
      if (!n) {
        t.preventDefault();
        return;
      }
      v(c === n ? null : n), N.current?.focus();
    }
  }
  const q = a ? { duration: 0 } : e.spring.morph, Z = a ? { duration: 0 } : e.spring.smooth;
  return /* @__PURE__ */ k("div", { className: o.field, children: [
    /* @__PURE__ */ i("label", { htmlFor: m, children: d }),
    /* @__PURE__ */ i(
      h.div,
      {
        ref: B,
        className: o.control,
        initial: !1,
        animate: { height: U },
        transition: Z,
        children: /* @__PURE__ */ k(
          "div",
          {
            ref: A,
            className: o.content,
            onClick: (t) => {
              t.target === t.currentTarget && N.current?.focus();
            },
            children: [
              /* @__PURE__ */ i("span", { ref: H, className: o.ring, "aria-hidden": "true" }),
              /* @__PURE__ */ i(O, { initial: !1, children: !C && !r.length && /* @__PURE__ */ i(
                h.span,
                {
                  className: o.placeholder,
                  "aria-hidden": "true",
                  initial: a ? { opacity: 0 } : {
                    opacity: 0,
                    y: "0.3em",
                    filter: `blur(${e.blur.soft}px)`
                  },
                  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                  exit: { opacity: 0, transition: { duration: 0 } },
                  transition: a ? { duration: e.duration.instant } : {
                    duration: e.duration.standard,
                    ease: [...e.ease.enter]
                  },
                  children: p
                },
                "placeholder"
              ) }),
              /* @__PURE__ */ i(O, { initial: !1, mode: "popLayout", children: r.map((t) => /* @__PURE__ */ k(
                h.span,
                {
                  layout: a ? !1 : "position",
                  className: o.tag,
                  "data-tag": t,
                  "data-picked": t === c || void 0,
                  onMouseDown: (n) => F(n),
                  onClick: (n) => F(n, t),
                  initial: a ? { opacity: 0 } : {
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
                  exit: a ? { opacity: 0, transition: { duration: 0 } } : {
                    opacity: 0,
                    scale: 0.9,
                    filter: `blur(${e.blur.subtle}px)`,
                    transition: {
                      duration: e.duration.instant,
                      ease: [...e.ease.standard]
                    }
                  },
                  transition: a ? { duration: e.duration.instant } : {
                    ...e.spring.morph,
                    layout: q,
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
                    /* @__PURE__ */ i("span", { className: o.tagLabel, children: t }),
                    /* @__PURE__ */ i(
                      "button",
                      {
                        type: "button",
                        onClick: () => P(t),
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
                  layout: a ? !1 : "position",
                  transition: { layout: q },
                  ref: N,
                  id: m,
                  value: C,
                  onChange: (t) => {
                    I(t.currentTarget.value), b(null);
                  },
                  onKeyDown: Y,
                  onBlur: () => {
                    j(), b(null);
                  },
                  placeholder: r.length ? "" : p,
                  "aria-describedby": $
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ i("span", { className: o.srOnly, "aria-live": "polite", children: J }),
    /* @__PURE__ */ i(_t, { id: $, text: z, className: o.hint })
  ] });
}
export {
  kt as TagInput
};
