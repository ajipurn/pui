import "./chip-group.css";
import "./pui-foundation.css";
import { jsx as s, jsxs as H } from "react/jsx-runtime";
import { f as K } from "./chunks/keyboard-CWo-RCLL.js";
import { useLayoutEffect as O, useId as J, useState as A, useRef as k, useEffect as z } from "react";
import { u as Q } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useIsPresent as I, useMotionValue as S, motion as j, LayoutGroup as U, AnimatePresence as E, animate as B, useTransform as M } from "motion/react";
import { m } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
function X({ follow: n, style: t, ...g }) {
  const e = I(), i = S(0);
  return O(() => {
    !e && n && i.jump(n.get());
  }, [e, n, i]), /* @__PURE__ */ s(j.span, { ...g, style: n ? { ...t, x: e ? n : i } : t, "aria-hidden": e ? g["aria-hidden"] : !0 });
}
const Y = "_frame_1oeqo_5", Z = "_content_1oeqo_8", V = "_group_1oeqo_11", ee = "_chip_1oeqo_20", te = "_body_1oeqo_39", ne = "_surface_1oeqo_56", oe = "_check_1oeqo_71", re = "_slot_1oeqo_86", se = "_label_1oeqo_93", ae = "_more_1oeqo_121", ie = "_moreText_1oeqo_131", ce = "_moreLine_1oeqo_137", h = {
  frame: Y,
  content: Z,
  group: V,
  chip: ee,
  body: te,
  surface: ne,
  check: oe,
  slot: re,
  label: se,
  more: ae,
  moreText: ie,
  moreLine: ce
}, $ = "\0more", T = [...m.ease.standard], ue = [...m.ease.enter], le = {
  duration: m.duration.fast,
  ease: T
}, F = {
  duration: m.duration.fast,
  ease: T
}, de = {
  duration: m.duration.fast,
  ease: T
}, me = {
  opacity: 1,
  y: "0em",
  scale: 1,
  filter: "blur(0px)"
}, pe = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${m.blur.soft}px)`
}, fe = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${m.blur.subtle}px)`,
  transition: de
};
function P(n, t, g) {
  const e = S(0), i = k(null);
  return O(() => {
    const o = n.current;
    if (!o) return;
    const p = o.offsetWidth, f = i.current;
    if (i.current = p, f === null || f === p) return;
    if (g) {
      e.jump(0);
      return;
    }
    const u = e.getVelocity();
    e.jump(e.get() + f - p), B(e, 0, { ...m.spring.morph, velocity: u });
  }, [t, e, n, g]), z(() => {
    const o = n.current;
    if (!o || typeof ResizeObserver > "u") return;
    const p = new ResizeObserver(() => {
      i.current = o.offsetWidth;
    });
    return p.observe(o), () => p.disconnect();
  }, [n]), e;
}
function he({
  morphKey: n,
  reduce: t,
  children: g
}) {
  const e = k(null), i = k(null), o = S("auto"), p = k(0), f = k(void 0), u = k(!1);
  return O(() => {
    p.current = performance.now();
    const r = e.current;
    if (t || !r || f.current === void 0) return;
    const l = o.get(), y = typeof l == "number" ? l : f.current;
    o.jump(y), Object.assign(r.style, {
      overflow: "clip",
      height: `${y}px`,
      minHeight: `${y}px`
    });
    let c = 0;
    const b = requestAnimationFrame(() => {
      c = requestAnimationFrame(() => {
        u.current || (o.jump("auto"), e.current && Object.assign(e.current.style, {
          overflow: "",
          height: "auto",
          minHeight: ""
        }));
      });
    });
    return () => {
      cancelAnimationFrame(b), cancelAnimationFrame(c);
    };
  }, [n, t, o]), z(() => {
    const r = i.current;
    if (!r || typeof ResizeObserver > "u") return;
    let l;
    const y = () => {
      u.current = !1, o.jump("auto"), e.current && Object.assign(e.current.style, {
        overflow: "",
        height: "auto",
        minHeight: ""
      });
    }, c = o.on("change", (_) => {
      e.current && (e.current.style.minHeight = typeof _ == "number" ? `${_}px` : "");
    }), b = new ResizeObserver(([_]) => {
      if (!_) return;
      const q = _.borderBoxSize?.[0]?.blockSize ?? r.offsetHeight, v = o.get(), x = typeof v == "number" ? v : f.current;
      if (f.current = q, l?.stop(), t || x === void 0 || Math.abs(x - q) < 0.5 || performance.now() - p.current > 160)
        return y();
      e.current && Object.assign(e.current.style, {
        overflow: "clip",
        height: `${x}px`,
        minHeight: `${x}px`
      }), u.current = !0, l = B(o, [x, q], {
        ...m.spring.smooth,
        onComplete: y
      });
    });
    return b.observe(r), () => {
      b.disconnect(), c(), l?.stop();
    };
  }, [o, t]), /* @__PURE__ */ s(j.div, { ref: e, className: h.frame, style: { height: o }, children: /* @__PURE__ */ s("div", { ref: i, className: h.content, children: g }) });
}
const C = 18;
function ge({
  option: n,
  selected: t,
  tabbable: g,
  reduce: e,
  delay: i,
  onToggle: o,
  onFocusChip: p,
  ref: f
}) {
  const u = I(), r = k(null), l = P(r, String(t), e), y = k(t ? C : 0), c = S(t ? 1 : 0), b = M(l, (d) => -d), _ = M(c, (d) => Math.min(d, 1.1)), q = M(c, (d) => Math.min(1, d * 1.4)), v = M(
    c,
    (d) => d >= 1 ? "none" : `blur(${((1 - d) * m.blur.subtle).toFixed(2)}px)`
  ), x = M(
    c,
    (d) => Math.min(1, Math.max(1e-3, d))
  );
  O(() => {
    y.current = t ? C : 0;
    const d = () => c.set(Math.max(0, (y.current + l.get()) / C));
    return d(), l.on("change", d);
  }, [t, l, c]);
  const N = e ? { layout: { duration: 0 }, default: F } : {
    layout: m.spring.morph,
    default: { ...m.spring.snappy, delay: i },
    opacity: { ...le, delay: i }
  };
  return /* @__PURE__ */ s(
    j.button,
    {
      ref: f,
      type: "button",
      className: h.chip,
      "data-chip": n.value,
      "aria-pressed": t,
      "aria-hidden": u ? void 0 : !0,
      tabIndex: u && g ? 0 : -1,
      onClick: () => o(n.value),
      onFocus: () => p(n.value),
      layout: "position",
      initial: e ? { opacity: 0 } : { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: e ? { opacity: 0, transition: F } : {
        opacity: 0,
        scale: 0.9,
        transition: {
          duration: m.duration.instant,
          ease: T
        }
      },
      transition: N,
      children: /* @__PURE__ */ H("span", { ref: r, className: h.body, "data-selected": t, children: [
        /* @__PURE__ */ s(
          j.span,
          {
            className: h.surface,
            style: { right: b },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ s(
          j.span,
          {
            className: h.check,
            style: {
              scale: _,
              opacity: q,
              filter: v
            },
            "aria-hidden": "true",
            children: /* @__PURE__ */ s(
              "svg",
              {
                width: 14,
                height: 14,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 2.5,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: /* @__PURE__ */ s(
                  j.path,
                  {
                    d: "M4 12.5 9.5 18 20 6.5",
                    style: { pathLength: x }
                  }
                )
              }
            )
          }
        ),
        /* @__PURE__ */ s("span", { className: h.slot, "aria-hidden": "true" }),
        /* @__PURE__ */ s(j.span, { className: h.label, style: { x: l }, children: n.label })
      ] })
    }
  );
}
function ye({
  hidden: n,
  expanded: t,
  tabbable: g,
  reduce: e,
  onToggle: i,
  onFocusChip: o,
  ref: p
}) {
  const f = k(null), u = t ? "Show less" : `+${n} more`, r = P(f, u, e), l = M(r, (c) => -c), y = M(r, (c) => c / 2);
  return /* @__PURE__ */ s(
    j.button,
    {
      ref: p,
      type: "button",
      className: `${h.chip} ${h.more}`,
      "data-more": "",
      "aria-expanded": t,
      tabIndex: g ? 0 : -1,
      onClick: i,
      onFocus: () => o($),
      layout: "position",
      transition: {
        layout: e ? { duration: 0 } : m.spring.morph
      },
      children: /* @__PURE__ */ H("span", { ref: f, className: h.body, children: [
        /* @__PURE__ */ s(
          j.span,
          {
            className: h.surface,
            style: { right: l },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ s("span", { className: h.moreText, children: /* @__PURE__ */ s(E, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ s(
          X,
          {
            follow: y,
            className: h.moreLine,
            initial: e ? { opacity: 0 } : pe,
            animate: me,
            exit: e ? { opacity: 0, transition: F } : fe,
            transition: e ? F : {
              duration: m.duration.standard,
              ease: ue
            },
            children: u
          },
          u
        ) }) })
      ] })
    }
  );
}
function we({
  options: n,
  value: t,
  onValueChange: g,
  label: e,
  multiple: i = !0,
  maxVisible: o = 1 / 0,
  className: p
}) {
  const f = J(), u = Q(), [r, l] = A(!1), [y, c] = A(t), [b, _] = A(null), q = n.length > o, v = !q || r ? n : n.filter(
    (a, w) => w < o || y.includes(a.value) || t.includes(a.value)
  ), x = n.length - v.length, N = q && (r || x > 0), d = [
    ...v.map((a) => a.value),
    ...N ? [$] : []
  ], R = b !== null && d.includes(b) ? b : v.find((a) => t.includes(a.value))?.value ?? d[0];
  function W(a) {
    const w = t.includes(a);
    if (!i) return g(w ? [] : [a]);
    g(
      n.filter(
        (L) => L.value === a ? !w : t.includes(L.value)
      ).map((L) => L.value)
    );
  }
  function G() {
    r && c(t), l(!r);
  }
  function D(a) {
    const w = Array.from(
      a.currentTarget.querySelectorAll(
        ":is(button[data-chip], button[data-more]):not([aria-hidden='true'])"
      )
    );
    K(a, w);
  }
  return /* @__PURE__ */ s(U, { id: f, children: /* @__PURE__ */ s(he, { morphKey: `${r}|${t.join(",")}`, reduce: u, children: /* @__PURE__ */ s(
    "div",
    {
      className: [h.group, p].filter(Boolean).join(" "),
      role: "group",
      "aria-label": e,
      onKeyDown: D,
      children: /* @__PURE__ */ H(E, { mode: "popLayout", initial: !1, children: [
        v.map((a, w) => /* @__PURE__ */ s(
          ge,
          {
            option: a,
            selected: t.includes(a.value),
            tabbable: R === a.value,
            reduce: u,
            delay: r ? Math.min(
              Math.max(0, w - o) * m.stagger.item,
              0.3
            ) : 0,
            onToggle: W,
            onFocusChip: _
          },
          a.value
        )),
        N ? /* @__PURE__ */ s(
          ye,
          {
            hidden: x,
            expanded: r,
            tabbable: R === $,
            reduce: u,
            onToggle: G,
            onFocusChip: _
          },
          $
        ) : null
      ] })
    }
  ) }) });
}
export {
  we as ChipGroup,
  we as default
};
