import "./badge.css";
import { jsx as n, jsxs as V } from "react/jsx-runtime";
import { useRef as f, useLayoutEffect as C, useEffect as F, isValidElement as T } from "react";
import { useReducedMotion as W, useMotionValue as q, animate as G, motion as $, AnimatePresence as z, useIsPresent as H } from "motion/react";
import { m as e } from "./chunks/pui-foundation-BrmobllZ.js";
const J = "_badge_1wtit_10", Q = "_outline_1wtit_50", U = "_sm_1wtit_55", X = "_md_1wtit_1", Y = "_lg_1wtit_57", Z = "_pill_1wtit_59", tt = "_withIcon_1wtit_60", nt = "_withDot_1wtit_61", et = "_body_1wtit_64", ot = "_content_1wtit_65", it = "_label_1wtit_66", st = "_glyph_1wtit_66", at = "_text_1wtit_68", rt = "_icon_1wtit_70", ct = "_dot_1wtit_81", lt = "_neutral_1wtit_90", _t = "_info_1wtit_91", ut = "_success_1wtit_92", dt = "_warning_1wtit_93", pt = "_danger_1wtit_94", mt = "_teal_1wtit_96", ft = "_sky_1wtit_97", wt = "_orchid_1wtit_98", yt = "_violet_1wtit_99", ht = "_rose_1wtit_100", bt = "_amber_1wtit_101", t = {
  badge: J,
  outline: Q,
  sm: U,
  md: X,
  lg: Y,
  pill: Z,
  withIcon: tt,
  withDot: nt,
  body: et,
  content: ot,
  label: it,
  glyph: st,
  text: at,
  icon: rt,
  dot: ct,
  neutral: lt,
  info: _t,
  success: ut,
  warning: dt,
  danger: pt,
  teal: mt,
  sky: ft,
  orchid: wt,
  violet: yt,
  rose: ht,
  amber: bt
}, B = {
  duration: e.duration.fast,
  ease: [...e.ease.standard]
}, gt = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${e.blur.soft}px)`
}, xt = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${e.blur.subtle}px)`,
  transition: B
}, D = {
  opacity: 0,
  scale: 0.6,
  filter: `blur(${e.blur.subtle}px)`
}, O = {
  opacity: 1,
  y: "0em",
  scale: 1,
  filter: "blur(0px)"
}, R = {
  opacity: 0,
  transition: { duration: e.duration.instant }
};
function S(s) {
  const o = H();
  return /* @__PURE__ */ n(
    $.span,
    {
      ...s,
      "aria-hidden": o ? s["aria-hidden"] : !0
    }
  );
}
function vt(s) {
  if (!T(s)) return "icon";
  const o = s.type;
  return typeof o == "string" ? o : o.displayName ?? o.name ?? "icon";
}
function zt({
  tone: s = "neutral",
  size: o = "md",
  icon: a,
  dot: w = !1,
  color: y,
  outline: E = !1,
  pill: L = !1,
  className: A,
  children: l,
  ...K
}) {
  const i = W(), _ = typeof l == "string" || typeof l == "number" ? String(l) : null, h = a ? vt(a) : "", r = f(null), b = f(null), c = q("auto"), g = f(0);
  C(() => {
    g.current = performance.now();
  }, [_, h]), F(() => {
    const d = b.current;
    if (!d || typeof ResizeObserver > "u") return;
    let v, p;
    const N = () => {
      c.jump("auto"), r.current && (r.current.style.width = "auto");
    }, I = new ResizeObserver(([k]) => {
      if (!k) return;
      const m = k.borderBoxSize?.[0]?.inlineSize ?? d.offsetWidth, j = c.get(), u = typeof j == "number" ? j : v;
      if (v = m, p?.stop(), i || u === void 0 || u === m || performance.now() - g.current > 120)
        return N();
      r.current && (r.current.style.width = `${u}px`), p = G(c, [u, m], {
        ...e.spring.morph,
        onComplete: N
      });
    });
    return I.observe(d), () => {
      I.disconnect(), p?.stop();
    };
  }, [c, i]);
  const x = i ? { duration: e.duration.instant } : {
    duration: e.duration.standard,
    ease: [...e.ease.enter]
  }, M = a ? t.withIcon : w ? t.withDot : void 0, P = [
    t.badge,
    t[s],
    y ? t[y] : void 0,
    t[o],
    M,
    E ? t.outline : void 0,
    L ? t.pill : void 0,
    A
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ n("span", { ...K, className: P, children: /* @__PURE__ */ n($.span, { ref: r, className: t.body, style: { width: c }, children: /* @__PURE__ */ V("span", { ref: b, className: t.content, children: [
    !a && w ? /* @__PURE__ */ n("span", { className: t.icon, "aria-hidden": "true", children: /* @__PURE__ */ n("span", { className: t.dot }) }) : null,
    a ? /* @__PURE__ */ n("span", { className: t.icon, "aria-hidden": "true", children: /* @__PURE__ */ n(z, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ n(
      S,
      {
        className: t.glyph,
        initial: i ? { opacity: 0 } : D,
        animate: O,
        exit: i ? R : { ...D, transition: B },
        transition: i ? x : e.spring.snappy,
        children: a
      },
      h
    ) }) }) : null,
    _ === null ? l : /* @__PURE__ */ n("span", { className: t.label, children: /* @__PURE__ */ n(z, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ n(
      S,
      {
        className: t.text,
        initial: i ? { opacity: 0 } : gt,
        animate: O,
        exit: i ? R : xt,
        transition: x,
        children: _
      },
      _
    ) }) })
  ] }) }) });
}
export {
  zt as Badge,
  zt as default
};
