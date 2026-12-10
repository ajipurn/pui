import "./tag-input.css";
import { jsxs as O, jsx as i, Fragment as tt } from "react/jsx-runtime";
import { useId as et, useState as y, useRef as w, useEffect as W, useLayoutEffect as nt } from "react";
import { useReducedMotion as E, useAnimate as it, motion as h, AnimatePresence as L } from "motion/react";
import { X as at } from "lucide-react";
import { m as e } from "./chunks/pui-foundation-BrmobllZ.js";
const rt = "_field_12a5d_5", ot = "_control_12a5d_8", st = "_content_12a5d_7", lt = "_tag_12a5d_13", ct = "_placeholder_12a5d_23", dt = "_ring_12a5d_25", ut = "_tagLabel_12a5d_27", ft = "_messageSlot_12a5d_30", pt = "_hint_12a5d_31", ht = "_words_12a5d_33", mt = "_word_12a5d_33", yt = "_srOnly_12a5d_35", o = {
  field: rt,
  control: ot,
  content: st,
  tag: lt,
  placeholder: ct,
  ring: dt,
  tagLabel: ut,
  messageSlot: ft,
  hint: pt,
  words: ht,
  word: mt,
  srOnly: yt
};
function gt({ text: u }) {
  const s = E(), f = u.split(" ");
  return /* @__PURE__ */ O(tt, { children: [
    /* @__PURE__ */ i("span", { className: o.srOnly, children: u }),
    /* @__PURE__ */ i("span", { className: o.words, "aria-hidden": "true", children: /* @__PURE__ */ i(L, { initial: !1, mode: "popLayout", children: f.map((l, p) => /* @__PURE__ */ i(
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
function bt({
  id: u,
  text: s,
  className: f
}) {
  return /* @__PURE__ */ i(L, { initial: !1, children: s ? /* @__PURE__ */ i(_t, { id: u, text: s, className: f }, "message") : null });
}
function _t({
  id: u,
  text: s,
  className: f
}) {
  const l = E(), p = w(null), [$, C] = y("auto");
  return W(() => {
    const g = p.current;
    if (!g || typeof ResizeObserver > "u") return;
    const m = new ResizeObserver(
      ([S]) => C(S?.borderBoxSize?.[0]?.blockSize ?? g.offsetHeight)
    );
    return m.observe(g), () => m.disconnect();
  }, []), /* @__PURE__ */ i(
    h.span,
    {
      className: o.messageSlot,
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
          id: u,
          className: f,
          initial: l ? !1 : { y: "0.35em", filter: `blur(${e.blur.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: l ? 0 : e.duration.standard,
            ease: [...e.ease.enter]
          },
          children: /* @__PURE__ */ i(gt, { text: s })
        }
      )
    }
  );
}
function Nt({
  label: u,
  value: s,
  defaultValue: f = [],
  onValueChange: l,
  placeholder: p = "Add a tag",
  description: $,
  id: C
}) {
  const g = et(), m = C ?? g, S = $ ? `${m}-description` : void 0, [X, G] = y(f), [T, I] = y(""), [A, b] = y(null), [J, Q] = y(""), a = E(), [B, N] = it(), z = w(null), R = w(null), H = w(null), _ = w(""), [U, V] = y("auto"), r = s ?? X, c = A !== null && r.includes(A) ? A : null;
  W(() => {
    const t = z.current;
    if (!t || typeof ResizeObserver > "u") return;
    const n = new ResizeObserver(() => V(t.offsetHeight));
    return n.observe(t), () => n.disconnect();
  }, []), nt(() => {
    const t = H.current, n = c === null ? null : z.current?.querySelector(
      `[data-tag="${CSS.escape(c)}"]`
    );
    if (!t) return;
    if (!n) {
      _.current && N(t, a ? { opacity: 0 } : { opacity: 0, scale: 0.9 }, {
        duration: a ? 0 : e.duration.instant,
        ease: [...e.ease.standard]
      }), _.current = "";
      return;
    }
    const d = {
      x: n.offsetLeft,
      y: n.offsetTop,
      width: n.offsetWidth,
      height: n.offsetHeight
    }, x = Object.values(d).join(" ");
    x !== _.current && (!a && (_.current || Number(getComputedStyle(t).opacity) > 0.02) ? N(
      t,
      { ...d, opacity: 1, scale: 1 },
      {
        ...e.spring.morph,
        opacity: { duration: e.duration.fast }
      }
    ) : N(
      t,
      { ...d, opacity: [0, 1], scale: [a ? 1 : 0.9, 1] },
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
  function k(t) {
    Q(
      (n) => n === t ? `${t} ` : t
    );
  }
  function M(t) {
    s === void 0 && G(t), l?.(t);
  }
  function v(t) {
    b(t), t !== null && k(`${t} selected. Press Backspace to remove it.`);
  }
  function j() {
    const t = T.trim();
    if (!t) return;
    const n = r.find(
      (d) => d.toLowerCase() === t.toLowerCase()
    );
    if (n) {
      const d = B.current?.querySelector(
        `[data-tag="${CSS.escape(n)}"]`
      );
      d && !a && N(
        d,
        { scale: [1, 1.06, 1] },
        {
          duration: e.duration.standard + e.duration.instant,
          ease: [...e.ease.inOut]
        }
      ), k(`${n} is already added`);
      return;
    }
    M([...r, t]), I(""), b(null), k(`Added ${t}`);
  }
  function P(t) {
    M(r.filter((n) => n !== t)), b(null), k(`Removed ${t}`), R.current?.focus();
  }
  function Y(t) {
    const { key: n, currentTarget: d } = t, x = d.selectionStart === 0 && d.selectionEnd === 0, D = c === null ? r.length : r.indexOf(c);
    let K = !0;
    n === "Enter" || n === "," ? j() : (n === "Backspace" || n === "Delete") && c !== null ? P(c) : n === "Backspace" && x && r.length ? v(r[r.length - 1]) : n === "ArrowLeft" && (x || c !== null) && D > 0 ? v(r[D - 1]) : n === "ArrowRight" && c !== null ? v(r[D + 1] ?? null) : n === "Escape" && c !== null ? v(null) : K = !1, K && t.preventDefault();
  }
  function F(t, n) {
    if (!t.target.closest("button")) {
      if (!n) {
        t.preventDefault();
        return;
      }
      v(c === n ? null : n), R.current?.focus();
    }
  }
  const q = a ? { duration: 0 } : e.spring.morph, Z = a ? { duration: 0 } : e.spring.smooth;
  return /* @__PURE__ */ O("div", { className: o.field, children: [
    /* @__PURE__ */ i("label", { htmlFor: m, children: u }),
    /* @__PURE__ */ i(
      h.div,
      {
        ref: B,
        className: o.control,
        initial: !1,
        animate: { height: U },
        transition: Z,
        children: /* @__PURE__ */ O(
          "div",
          {
            ref: z,
            className: o.content,
            onClick: (t) => {
              t.target === t.currentTarget && R.current?.focus();
            },
            children: [
              /* @__PURE__ */ i("span", { ref: H, className: o.ring, "aria-hidden": "true" }),
              /* @__PURE__ */ i(L, { initial: !1, children: !T && !r.length && /* @__PURE__ */ i(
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
              /* @__PURE__ */ i(L, { initial: !1, mode: "popLayout", children: r.map((t) => /* @__PURE__ */ O(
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
                        children: /* @__PURE__ */ i(at, { width: 14, height: 14, "aria-hidden": "true" })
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
                  ref: R,
                  id: m,
                  value: T,
                  onChange: (t) => {
                    I(t.currentTarget.value), b(null);
                  },
                  onKeyDown: Y,
                  onBlur: () => {
                    j(), b(null);
                  },
                  placeholder: r.length ? "" : p,
                  "aria-describedby": S
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ i("span", { className: o.srOnly, "aria-live": "polite", children: J }),
    /* @__PURE__ */ i(bt, { id: S, text: $, className: o.hint })
  ] });
}
export {
  Nt as TagInput
};
