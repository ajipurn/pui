import "./action-swap.css";
import "./pui-foundation.css";
import { jsxs as H, Fragment as hn, jsx as p } from "react/jsx-runtime";
import { useState as M, useRef as _, useLayoutEffect as X, useEffect as w } from "react";
import { u as fn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as Y, animate as Z, motion as k, AnimatePresence as nn, useTransform as mn } from "motion/react";
import { CircleAlert as gn } from "lucide-react";
import { m as r } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const yn = "_button_1bd6i_5", bn = "_sm_1bd6i_34", _n = "_lg_1bd6i_35", wn = "_neutral_1bd6i_44", kn = "_accent_1bd6i_44", xn = "_quiet_1bd6i_47", vn = "_success_1bd6i_47", In = "_warning_1bd6i_47", On = "_danger_1bd6i_47", Nn = "_icon_1bd6i_65", Tn = "_iconPhase_1bd6i_66", Mn = "_spinner_1bd6i_72", Pn = "_morph_1bd6i_84", Rn = "_glyphs_1bd6i_85", Sn = "_glyph_1bd6i_85", Ln = "_srOnly_1bd6i_88", f = {
  button: yn,
  sm: bn,
  lg: _n,
  neutral: wn,
  accent: kn,
  quiet: xn,
  success: vn,
  warning: In,
  danger: On,
  icon: Nn,
  iconPhase: Tn,
  spinner: Mn,
  "swap-spin": "_swap-spin_1bd6i_1",
  morph: Pn,
  glyphs: Rn,
  glyph: Sn,
  srOnly: Ln
}, V = { kind: "idle" }, $n = 1800, qn = 450, J = 16, En = {
  pressed: (n) => ({
    scale: (n.current?.offsetWidth ?? 0) > 220 ? 0.985 : 0.97,
    transition: {
      duration: r.duration.instant,
      ease: [...r.ease.standard]
    }
  })
}, j = r.spring.morph, A = { duration: r.duration.instant }, F = `blur(${r.blur.soft}px)`, x = {
  duration: r.duration.standard,
  ease: [...r.ease.enter]
}, tn = {
  duration: r.duration.fast,
  ease: [...r.ease.standard]
}, P = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)"
}, en = { ...P, opacity: 0 }, sn = { opacity: 0, transition: A }, Wn = { opacity: 0, y: 4, filter: F }, zn = {
  opacity: 0,
  y: -3,
  filter: F,
  transition: tn
}, B = { opacity: 0, scale: 0.7, filter: F }, Vn = { ...B, transition: tn }, jn = {
  scale: r.spring.snappy,
  opacity: x,
  filter: x
}, An = {
  ...B,
  clipPath: "inset(0% 100% 0% 0%)"
}, Fn = {
  ...P,
  clipPath: "inset(0% 0% 0% 0%)"
}, Bn = {
  scale: r.spring.smooth,
  opacity: x,
  filter: x,
  clipPath: {
    duration: r.duration.considered,
    ease: [...r.ease.standard],
    delay: 0.02
  }
};
function Cn(n, e, c) {
  const o = Y("auto"), s = _(e), i = _(0);
  return X(() => {
    s.current !== e && (s.current = e, i.current = performance.now() + 700);
  }, [e]), w(() => {
    const t = n.current;
    if (!t || typeof ResizeObserver > "u") return;
    let l = !1;
    const g = new ResizeObserver(([v]) => {
      if (!v) return;
      const b = v.borderBoxSize?.[0]?.inlineSize ?? t.offsetWidth;
      if (!l || c || performance.now() > i.current) {
        l = !0, o.jump(b);
        return;
      }
      Z(o, b, j);
    });
    return g.observe(t, { box: "border-box" }), () => g.disconnect();
  }, [n, c, o]), mn(
    o,
    (t) => typeof t == "number" ? Math.max(0, t) : t
  );
}
const Q = (n, e, c = 0) => n.map((o, s) => ({ id: `${e}:${s}`, char: o, order: s, lead: c }));
function Dn(n) {
  const [e, c] = M(() => ({
    text: n,
    seq: 0,
    glyphs: Q([...n], 0)
  }));
  if (e.text === n) return e.glyphs;
  const o = [...e.text], s = [...n];
  let i = 0, t = 0;
  for (; i < o.length && i < s.length && o[i] === s[i]; )
    i++;
  for (; t < o.length - i && t < s.length - i && o[o.length - 1 - t] === s[s.length - 1 - t]; )
    t++;
  i < 2 && (i = 0), t < 2 && (t = 0);
  const l = e.seq + 1, g = [
    ...e.glyphs.slice(0, i),
    ...Q(
      s.slice(i, s.length - t),
      l,
      o.length ? 0 : 0.1
    ),
    ...e.glyphs.slice(e.glyphs.length - t)
  ];
  return c({ text: n, seq: l, glyphs: g }), g;
}
function Gn({
  text: n,
  gap: e,
  reduced: c
}) {
  const o = Dn(n), s = _(null), i = `${e ? 1 : 0}${n}`, t = Cn(s, i, c);
  return /* @__PURE__ */ p(k.span, { className: f.morph, style: { width: t }, "aria-hidden": "true", children: /* @__PURE__ */ p("span", { ref: s, className: f.glyphs, "data-gap": e || void 0, children: /* @__PURE__ */ p(nn, { mode: "popLayout", initial: !1, children: o.map((l) => /* @__PURE__ */ p(
    k.span,
    {
      className: f.glyph,
      layout: c ? !1 : "position",
      layoutDependency: i,
      initial: c ? en : Wn,
      animate: P,
      exit: c ? sn : zn,
      transition: c ? A : {
        ...x,
        delay: l.lead + Math.min(l.order * r.stagger.char, 0.12),
        layout: j
      },
      children: l.char
    },
    l.id
  )) }) }) });
}
function Zn({
  states: n,
  value: e,
  defaultValue: c,
  onValueChange: o,
  onAction: s,
  failureLabel: i = "Try again",
  size: t = "md",
  className: l,
  disabled: g,
  style: v,
  ...b
}) {
  const on = n[0]?.id ?? "", [an, rn] = M(c ?? on), [h, I] = M(V), [cn, R] = M(""), C = _(null), S = _(0), m = fn(), ln = e ?? an, D = Math.max(
    0,
    n.findIndex((a) => a.id === ln)
  ), d = n[D] ?? n[0], O = n[(D + 1) % n.length] ?? d, L = g || n.length < 2, N = h.kind === "working", $ = h.kind === "working" && !h.target.pendingLabel;
  function T(a) {
    I(V), e === void 0 && rn(a.id), R(a.label), o?.(a.id, a);
  }
  function G() {
    I({ kind: "failed" }), R(i);
  }
  function dn() {
    if (!d || !O || L || N) return;
    const a = O, z = ++S.current;
    let y;
    try {
      y = s?.(a, d);
    } catch {
      G();
      return;
    }
    if (!y || typeof y.then != "function") {
      T(a);
      return;
    }
    I({ kind: "working", target: a }), R(a.pendingLabel ?? "Working");
    const un = performance.now(), U = (pn) => window.setTimeout(
      () => {
        S.current === z && pn();
      },
      Math.max(0, qn - (performance.now() - un))
    );
    y.then(
      () => U(() => T(a)),
      () => U(G)
    );
  }
  const K = _({ commit: T, nextState: O });
  X(() => {
    K.current = { commit: T, nextState: O };
  }), w(
    () => () => {
      S.current += 1;
    },
    []
  );
  const q = h.kind === "idle" ? d?.holdFor : void 0;
  w(() => {
    if (!q) return;
    const a = window.setTimeout(() => {
      const { commit: z, nextState: y } = K.current;
      y && z(y);
    }, q);
    return () => window.clearTimeout(a);
  }, [q, d?.id]), w(() => {
    if (h.kind !== "failed") return;
    const a = window.setTimeout(() => I(V), $n);
    return () => window.clearTimeout(a);
  }, [h]);
  const E = Y($ ? 1 : 0);
  if (w(() => {
    Z(E, $ ? 1 : 0, m ? { duration: 0 } : j);
  }, [E, $, m]), !d) return null;
  const u = h.kind === "working" ? {
    key: "working",
    label: h.target.pendingLabel ?? "",
    icon: /* @__PURE__ */ p("span", { className: f.spinner }),
    tone: d.tone ?? "neutral"
  } : h.kind === "failed" ? {
    key: "failed",
    label: i,
    icon: /* @__PURE__ */ p(gn, { size: J, strokeWidth: 1.75 }),
    tone: "danger"
  } : {
    key: `state:${d.id}`,
    label: d.label,
    icon: d.icon,
    tone: d.tone ?? "neutral"
  }, W = u.tone === "success" && !m;
  return /* @__PURE__ */ H(hn, { children: [
    /* @__PURE__ */ H(
      k.button,
      {
        ...b,
        ref: C,
        type: b.type ?? "button",
        tabIndex: b.tabIndex ?? 0,
        className: [f.button, f[t], f[u.tone], l].filter(Boolean).join(" "),
        style: { ...v, "--fold": E },
        disabled: L,
        "aria-disabled": N || void 0,
        "aria-busy": N || void 0,
        "aria-label": u.label || d.label,
        "data-phase": h.kind,
        onClick: dn,
        custom: C,
        variants: En,
        whileTap: m || L || N ? void 0 : "pressed",
        transition: r.spring.snappy,
        children: [
          /* @__PURE__ */ p(
            k.span,
            {
              className: f.icon,
              "aria-hidden": "true",
              initial: !1,
              animate: { width: u.icon ? J : 0 },
              transition: m ? { duration: 0 } : r.spring.smooth,
              children: /* @__PURE__ */ p(nn, { initial: !1, children: u.icon ? /* @__PURE__ */ p(
                k.span,
                {
                  className: f.iconPhase,
                  "data-tone": u.tone,
                  initial: m ? en : W ? An : B,
                  animate: W ? Fn : P,
                  exit: m ? sn : Vn,
                  transition: m ? A : W ? Bn : jn,
                  children: u.icon
                },
                u.key
              ) : null })
            }
          ),
          /* @__PURE__ */ p(
            Gn,
            {
              text: u.label,
              gap: !!u.icon && u.label.length > 0,
              reduced: m
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ p("span", { className: f.srOnly, role: "status", "aria-live": "polite", children: cn })
  ] });
}
export {
  Zn as ActionSwap,
  Zn as default
};
