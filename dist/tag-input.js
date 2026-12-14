import "./tag-input.css";
import "./pui-foundation.css";
import { jsxs as O, jsx as i, Fragment as et } from "react/jsx-runtime";
import { isComposing as nt } from "@ui-sdk/core";
import { useId as it, useState as y, useRef as $, useEffect as X, useLayoutEffect as at } from "react";
import { u as D } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useAnimate as rt, motion as m, AnimatePresence as L } from "motion/react";
import { IconX as ot } from "@tabler/icons-react";
import { m as e } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
import { c as st } from "./chunks/control.module-Dnxrmv0v.js";
const lt = "_field_17nm2_6", ct = "_tag_17nm2_10", ut = "_control_17nm2_13", dt = "_content_17nm2_12", ft = "_placeholder_17nm2_81", pt = "_ring_17nm2_83", mt = "_tagLabel_17nm2_85", ht = "_messageSlot_17nm2_88", yt = "_hint_17nm2_89", gt = "_words_17nm2_91", bt = "_word_17nm2_91", _t = "_srOnly_17nm2_93", o = {
  field: lt,
  tag: ct,
  control: ut,
  content: dt,
  placeholder: ft,
  ring: pt,
  tagLabel: mt,
  messageSlot: ht,
  hint: yt,
  words: gt,
  word: bt,
  srOnly: _t
};
function vt({ text: d }) {
  const s = D(), f = d.split(" ");
  return /* @__PURE__ */ O(et, { children: [
    /* @__PURE__ */ i("span", { className: o.srOnly, children: d }),
    /* @__PURE__ */ i("span", { className: o.words, "aria-hidden": "true", children: /* @__PURE__ */ i(L, { initial: !1, mode: "popLayout", children: f.map((l, p) => /* @__PURE__ */ i(
      m.span,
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
function xt({
  id: d,
  text: s,
  className: f
}) {
  return /* @__PURE__ */ i(L, { initial: !1, children: s ? /* @__PURE__ */ i($t, { id: d, text: s, className: f }, "message") : null });
}
function $t({
  id: d,
  text: s,
  className: f
}) {
  const l = D(), p = $(null), [w, C] = y("auto");
  return X(() => {
    const h = p.current;
    if (!h || typeof ResizeObserver > "u") return;
    const S = new ResizeObserver(
      ([g]) => C(g?.borderBoxSize?.[0]?.blockSize ?? h.offsetHeight)
    );
    return S.observe(h), () => S.disconnect();
  }, []), /* @__PURE__ */ i(
    m.span,
    {
      className: o.messageSlot,
      initial: l ? !1 : { height: 0, opacity: 0 },
      animate: { height: w, opacity: 1 },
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
        m.span,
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
          children: /* @__PURE__ */ i(vt, { text: s })
        }
      )
    }
  );
}
function zt({
  label: d,
  value: s,
  defaultValue: f = [],
  onValueChange: l,
  placeholder: p = "Add a tag",
  description: w,
  id: C,
  size: h = "md"
}) {
  const S = it(), g = C ?? S, E = w ? `${g}-description` : void 0, [G, J] = y(f), [T, B] = y(""), [z, b] = y(null), [Q, U] = y(""), a = D(), [H, N] = rt(), A = $(null), R = $(null), M = $(null), _ = $(""), [V, Y] = y("auto"), r = s ?? G, c = z !== null && r.includes(z) ? z : null;
  X(() => {
    const t = A.current;
    if (!t || typeof ResizeObserver > "u") return;
    const n = new ResizeObserver(() => Y(t.offsetHeight));
    return n.observe(t), () => n.disconnect();
  }, []), at(() => {
    const t = M.current, n = c === null ? null : A.current?.querySelector(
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
    const u = {
      x: n.offsetLeft,
      y: n.offsetTop,
      width: n.offsetWidth,
      height: n.offsetHeight
    }, x = Object.values(u).join(" ");
    x !== _.current && (!a && (_.current || Number(getComputedStyle(t).opacity) > 0.02) ? N(
      t,
      { ...u, opacity: 1, scale: 1 },
      {
        ...e.spring.morph,
        opacity: { duration: e.duration.fast }
      }
    ) : N(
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
  function k(t) {
    U(
      (n) => n === t ? `${t} ` : t
    );
  }
  function j(t) {
    s === void 0 && J(t), l?.(t);
  }
  function v(t) {
    b(t), t !== null && k(`${t} selected. Press Backspace to remove it.`);
  }
  function P() {
    const t = T.trim();
    if (!t) return;
    const n = r.find(
      (u) => u.toLowerCase() === t.toLowerCase()
    );
    if (n) {
      const u = H.current?.querySelector(
        `[data-tag="${CSS.escape(n)}"]`
      );
      u && !a && N(
        u,
        { scale: [1, 1.06, 1] },
        {
          duration: e.duration.standard + e.duration.instant,
          ease: [...e.ease.inOut]
        }
      ), k(`${n} is already added`);
      return;
    }
    j([...r, t]), B(""), b(null), k(`Added ${t}`);
  }
  function F(t) {
    j(r.filter((n) => n !== t)), b(null), k(`Removed ${t}`), R.current?.focus();
  }
  function Z(t) {
    if (nt(t)) return;
    const { key: n, currentTarget: u } = t, x = u.selectionStart === 0 && u.selectionEnd === 0, I = c === null ? r.length : r.indexOf(c);
    let W = !0;
    n === "Enter" || n === "," ? P() : (n === "Backspace" || n === "Delete") && c !== null ? F(c) : n === "Backspace" && x && r.length ? v(r[r.length - 1]) : n === "ArrowLeft" && (x || c !== null) && I > 0 ? v(r[I - 1]) : n === "ArrowRight" && c !== null ? v(r[I + 1] ?? null) : n === "Escape" && c !== null ? v(null) : W = !1, W && t.preventDefault();
  }
  function q(t, n) {
    if (!t.target.closest("button")) {
      if (!n) {
        t.preventDefault();
        return;
      }
      v(c === n ? null : n), R.current?.focus();
    }
  }
  const K = a ? { duration: 0 } : e.spring.morph, tt = a ? { duration: 0 } : e.spring.smooth;
  return /* @__PURE__ */ O("div", { className: `${o.field} ${st[h]}`, "data-size": h, children: [
    /* @__PURE__ */ i("label", { htmlFor: g, children: d }),
    /* @__PURE__ */ i(
      m.div,
      {
        ref: H,
        className: o.control,
        initial: !1,
        animate: { height: V },
        transition: tt,
        children: /* @__PURE__ */ O(
          "div",
          {
            ref: A,
            className: o.content,
            onClick: (t) => {
              t.target === t.currentTarget && R.current?.focus();
            },
            children: [
              /* @__PURE__ */ i("span", { ref: M, className: o.ring, "aria-hidden": "true" }),
              /* @__PURE__ */ i(L, { initial: !1, children: !T && !r.length && /* @__PURE__ */ i(
                m.span,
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
                m.span,
                {
                  layout: a ? !1 : "position",
                  className: o.tag,
                  "data-tag": t,
                  "data-picked": t === c || void 0,
                  onMouseDown: (n) => q(n),
                  onClick: (n) => q(n, t),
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
                    /* @__PURE__ */ i("span", { className: o.tagLabel, children: t }),
                    /* @__PURE__ */ i(
                      "button",
                      {
                        type: "button",
                        onClick: () => F(t),
                        "aria-label": `Remove ${t}`,
                        children: /* @__PURE__ */ i(ot, { size: "var(--pui-icon-xs)", "aria-hidden": "true" })
                      }
                    )
                  ]
                },
                t
              )) }),
              /* @__PURE__ */ i(
                m.input,
                {
                  layout: a ? !1 : "position",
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
                  placeholder: r.length ? "" : p,
                  "aria-describedby": E
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ i("span", { className: o.srOnly, "aria-live": "polite", children: Q }),
    /* @__PURE__ */ i(xt, { id: E, text: w, className: o.hint })
  ] });
}
export {
  zt as TagInput
};
