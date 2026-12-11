import "./badge.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as M } from "react/jsx-runtime";
import { useRef as f, useLayoutEffect as V, useEffect as C, isValidElement as F } from "react";
import { useReducedMotion as T, useMotionValue as W, animate as q, motion as G, AnimatePresence as z } from "motion/react";
import { P as D } from "./chunks/presence-AaJzQ7op.js";
/* empty css                               */
import { m as n } from "./chunks/motion-tokens-CDoU2NWO.js";
const H = "_badge_1wtit_10", J = "_outline_1wtit_50", Q = "_sm_1wtit_55", U = "_md_1wtit_1", X = "_lg_1wtit_57", Y = "_pill_1wtit_59", Z = "_withIcon_1wtit_60", tt = "_withDot_1wtit_61", nt = "_body_1wtit_64", et = "_content_1wtit_65", ot = "_label_1wtit_66", it = "_glyph_1wtit_66", st = "_text_1wtit_68", at = "_icon_1wtit_70", rt = "_dot_1wtit_81", ct = "_neutral_1wtit_90", lt = "_info_1wtit_91", _t = "_success_1wtit_92", ut = "_warning_1wtit_93", dt = "_danger_1wtit_94", pt = "_teal_1wtit_96", mt = "_sky_1wtit_97", ft = "_orchid_1wtit_98", wt = "_violet_1wtit_99", yt = "_rose_1wtit_100", bt = "_amber_1wtit_101", t = {
  badge: H,
  outline: J,
  sm: Q,
  md: U,
  lg: X,
  pill: Y,
  withIcon: Z,
  withDot: tt,
  body: nt,
  content: et,
  label: ot,
  glyph: it,
  text: st,
  icon: at,
  dot: rt,
  neutral: ct,
  info: lt,
  success: _t,
  warning: ut,
  danger: dt,
  teal: pt,
  sky: mt,
  orchid: ft,
  violet: wt,
  rose: yt,
  amber: bt
}, $ = {
  duration: n.duration.fast,
  ease: [...n.ease.standard]
}, ht = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${n.blur.soft}px)`
}, gt = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${n.blur.subtle}px)`,
  transition: $
}, O = {
  opacity: 0,
  scale: 0.6,
  filter: `blur(${n.blur.subtle}px)`
}, R = {
  opacity: 1,
  y: "0em",
  scale: 1,
  filter: "blur(0px)"
}, S = {
  opacity: 0,
  transition: { duration: n.duration.instant }
};
function xt(c) {
  if (!F(c)) return "icon";
  const i = c.type;
  return typeof i == "string" ? i : i.displayName ?? i.name ?? "icon";
}
function Dt({
  tone: c = "neutral",
  size: i = "md",
  icon: s,
  dot: w = !1,
  color: y,
  outline: B = !1,
  pill: E = !1,
  className: L,
  children: l,
  ...P
}) {
  const o = T(), _ = typeof l == "string" || typeof l == "number" ? String(l) : null, b = s ? xt(s) : "", a = f(null), h = f(null), r = W("auto"), g = f(0);
  V(() => {
    g.current = performance.now();
  }, [_, b]), C(() => {
    const d = h.current;
    if (!d || typeof ResizeObserver > "u") return;
    let v, p;
    const N = () => {
      r.jump("auto"), a.current && (a.current.style.width = "auto");
    }, I = new ResizeObserver(([k]) => {
      if (!k) return;
      const m = k.borderBoxSize?.[0]?.inlineSize ?? d.offsetWidth, j = r.get(), u = typeof j == "number" ? j : v;
      if (v = m, p?.stop(), o || u === void 0 || u === m || performance.now() - g.current > 120)
        return N();
      a.current && (a.current.style.width = `${u}px`), p = q(r, [u, m], {
        ...n.spring.morph,
        onComplete: N
      });
    });
    return I.observe(d), () => {
      I.disconnect(), p?.stop();
    };
  }, [r, o]);
  const x = o ? { duration: n.duration.instant } : {
    duration: n.duration.standard,
    ease: [...n.ease.enter]
  }, A = s ? t.withIcon : w ? t.withDot : void 0, K = [
    t.badge,
    t[c],
    y ? t[y] : void 0,
    t[i],
    A,
    B ? t.outline : void 0,
    E ? t.pill : void 0,
    L
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("span", { ...P, className: K, children: /* @__PURE__ */ e(G.span, { ref: a, className: t.body, style: { width: r }, children: /* @__PURE__ */ M("span", { ref: h, className: t.content, children: [
    !s && w ? /* @__PURE__ */ e("span", { className: t.icon, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: t.dot }) }) : null,
    s ? /* @__PURE__ */ e("span", { className: t.icon, "aria-hidden": "true", children: /* @__PURE__ */ e(z, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ e(
      D,
      {
        className: t.glyph,
        initial: o ? { opacity: 0 } : O,
        animate: R,
        exit: o ? S : { ...O, transition: $ },
        transition: o ? x : n.spring.snappy,
        children: s
      },
      b
    ) }) }) : null,
    _ === null ? l : /* @__PURE__ */ e("span", { className: t.label, children: /* @__PURE__ */ e(z, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ e(
      D,
      {
        className: t.text,
        initial: o ? { opacity: 0 } : ht,
        animate: R,
        exit: o ? S : gt,
        transition: x,
        children: _
      },
      _
    ) }) })
  ] }) }) });
}
export {
  Dt as Badge,
  Dt as default
};
