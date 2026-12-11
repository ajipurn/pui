import "./tag-input.css";
import "./pui-foundation.css";
import { jsxs as R, jsx as i, Fragment as tt } from "react/jsx-runtime";
import { useId as et, useState as y, useRef as v, useEffect as W, useLayoutEffect as nt } from "react";
import { useReducedMotion as D, useAnimate as it, motion as h, AnimatePresence as O } from "motion/react";
import { X as at } from "lucide-react";
/* empty css                               */
import { m as e } from "./chunks/motion-tokens-CDoU2NWO.js";
const rt = "_field_xtkxq_6", ot = "_control_xtkxq_9", st = "_content_xtkxq_8", lt = "_tag_xtkxq_15", ct = "_placeholder_xtkxq_25", ut = "_ring_xtkxq_27", dt = "_tagLabel_xtkxq_29", ft = "_messageSlot_xtkxq_32", pt = "_hint_xtkxq_33", ht = "_words_xtkxq_35", mt = "_word_xtkxq_35", yt = "_srOnly_xtkxq_37", o = {
  field: rt,
  control: ot,
  content: st,
  tag: lt,
  placeholder: ct,
  ring: ut,
  tagLabel: dt,
  messageSlot: ft,
  hint: pt,
  words: ht,
  word: mt,
  srOnly: yt
};
function gt({ text: d }) {
  const s = D(), f = d.split(" ");
  return /* @__PURE__ */ R(tt, { children: [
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
function xt({
  id: d,
  text: s,
  className: f
}) {
  return /* @__PURE__ */ i(O, { initial: !1, children: s ? /* @__PURE__ */ i(bt, { id: d, text: s, className: f }, "message") : null });
}
function bt({
  id: d,
  text: s,
  className: f
}) {
  const l = D(), p = v(null), [w, L] = y("auto");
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
          children: /* @__PURE__ */ i(gt, { text: s })
        }
      )
    }
  );
}
function Nt({
  label: d,
  value: s,
  defaultValue: f = [],
  onValueChange: l,
  placeholder: p = "Add a tag",
  description: w,
  id: L
}) {
  const g = et(), m = L ?? g, $ = w ? `${m}-description` : void 0, [X, G] = y(f), [C, E] = y(""), [T, x] = y(null), [J, Q] = y(""), a = D(), [I, S] = it(), A = v(null), N = v(null), B = v(null), b = v(""), [U, V] = y("auto"), r = s ?? X, c = T !== null && r.includes(T) ? T : null;
  W(() => {
    const t = A.current;
    if (!t || typeof ResizeObserver > "u") return;
    const n = new ResizeObserver(() => V(t.offsetHeight));
    return n.observe(t), () => n.disconnect();
  }, []), nt(() => {
    const t = B.current, n = c === null ? null : A.current?.querySelector(
      `[data-tag="${CSS.escape(c)}"]`
    );
    if (!t) return;
    if (!n) {
      b.current && S(t, a ? { opacity: 0 } : { opacity: 0, scale: 0.9 }, {
        duration: a ? 0 : e.duration.instant,
        ease: [...e.ease.standard]
      }), b.current = "";
      return;
    }
    const u = {
      x: n.offsetLeft,
      y: n.offsetTop,
      width: n.offsetWidth,
      height: n.offsetHeight
    }, k = Object.values(u).join(" ");
    k !== b.current && (!a && (b.current || Number(getComputedStyle(t).opacity) > 0.02) ? S(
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
    ), b.current = k);
  });
  function q(t) {
    Q(
      (n) => n === t ? `${t} ` : t
    );
  }
  function H(t) {
    s === void 0 && G(t), l?.(t);
  }
  function _(t) {
    x(t), t !== null && q(`${t} selected. Press Backspace to remove it.`);
  }
  function M() {
    const t = C.trim();
    if (!t) return;
    const n = r.find(
      (u) => u.toLowerCase() === t.toLowerCase()
    );
    if (n) {
      const u = I.current?.querySelector(
        `[data-tag="${CSS.escape(n)}"]`
      );
      u && !a && S(
        u,
        { scale: [1, 1.06, 1] },
        {
          duration: e.duration.standard + e.duration.instant,
          ease: [...e.ease.inOut]
        }
      ), q(`${n} is already added`);
      return;
    }
    H([...r, t]), E(""), x(null), q(`Added ${t}`);
  }
  function j(t) {
    H(r.filter((n) => n !== t)), x(null), q(`Removed ${t}`), N.current?.focus();
  }
  function Y(t) {
    const { key: n, currentTarget: u } = t, k = u.selectionStart === 0 && u.selectionEnd === 0, z = c === null ? r.length : r.indexOf(c);
    let K = !0;
    n === "Enter" || n === "," ? M() : (n === "Backspace" || n === "Delete") && c !== null ? j(c) : n === "Backspace" && k && r.length ? _(r[r.length - 1]) : n === "ArrowLeft" && (k || c !== null) && z > 0 ? _(r[z - 1]) : n === "ArrowRight" && c !== null ? _(r[z + 1] ?? null) : n === "Escape" && c !== null ? _(null) : K = !1, K && t.preventDefault();
  }
  function P(t, n) {
    if (!t.target.closest("button")) {
      if (!n) {
        t.preventDefault();
        return;
      }
      _(c === n ? null : n), N.current?.focus();
    }
  }
  const F = a ? { duration: 0 } : e.spring.morph, Z = a ? { duration: 0 } : e.spring.smooth;
  return /* @__PURE__ */ R("div", { className: o.field, children: [
    /* @__PURE__ */ i("label", { htmlFor: m, children: d }),
    /* @__PURE__ */ i(
      h.div,
      {
        ref: I,
        className: o.control,
        initial: !1,
        animate: { height: U },
        transition: Z,
        children: /* @__PURE__ */ R(
          "div",
          {
            ref: A,
            className: o.content,
            onClick: (t) => {
              t.target === t.currentTarget && N.current?.focus();
            },
            children: [
              /* @__PURE__ */ i("span", { ref: B, className: o.ring, "aria-hidden": "true" }),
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
              /* @__PURE__ */ i(O, { initial: !1, mode: "popLayout", children: r.map((t) => /* @__PURE__ */ R(
                h.span,
                {
                  layout: a ? !1 : "position",
                  className: o.tag,
                  "data-tag": t,
                  "data-picked": t === c || void 0,
                  onMouseDown: (n) => P(n),
                  onClick: (n) => P(n, t),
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
                    layout: F,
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
                        onClick: () => j(t),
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
                  transition: { layout: F },
                  ref: N,
                  id: m,
                  value: C,
                  onChange: (t) => {
                    E(t.currentTarget.value), x(null);
                  },
                  onKeyDown: Y,
                  onBlur: () => {
                    M(), x(null);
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
    /* @__PURE__ */ i(xt, { id: $, text: w, className: o.hint })
  ] });
}
export {
  Nt as TagInput
};
