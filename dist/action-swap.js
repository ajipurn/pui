import "./action-swap.css";
import "./pui-foundation.css";
import { jsxs as H, Fragment as hn, jsx as p } from "react/jsx-runtime";
import { useState as M, useRef as y, useLayoutEffect as X, useEffect as b } from "react";
import { useReducedMotion as fn, useMotionValue as Y, animate as Z, motion as k, AnimatePresence as nn, useTransform as gn } from "motion/react";
import { CircleAlert as mn } from "lucide-react";
/* empty css                               */
import { m as r } from "./chunks/motion-tokens-CDoU2NWO.js";
const _n = "_button_uwga8_5", wn = "_sm_uwga8_6", yn = "_md_uwga8_1", bn = "_lg_uwga8_8", kn = "_neutral_uwga8_12", xn = "_accent_uwga8_13", vn = "_quiet_uwga8_14", In = "_success_uwga8_15", On = "_warning_uwga8_16", Nn = "_danger_uwga8_17", Tn = "_icon_uwga8_26", Mn = "_iconPhase_uwga8_27", Pn = "_spinner_uwga8_33", Rn = "_morph_uwga8_35", Sn = "_glyphs_uwga8_36", Ln = "_glyph_uwga8_36", $n = "_srOnly_uwga8_39", f = {
  button: _n,
  sm: wn,
  md: yn,
  lg: bn,
  neutral: kn,
  accent: xn,
  quiet: vn,
  success: In,
  warning: On,
  danger: Nn,
  icon: Tn,
  iconPhase: Mn,
  spinner: Pn,
  "swap-spin": "_swap-spin_uwga8_1",
  morph: Rn,
  glyphs: Sn,
  glyph: Ln,
  srOnly: $n
}, V = { kind: "idle" }, qn = 1800, En = 450, J = 16, Wn = {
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
}, en = { ...P, opacity: 0 }, sn = { opacity: 0, transition: A }, zn = { opacity: 0, y: 4, filter: F }, Vn = {
  opacity: 0,
  y: -3,
  filter: F,
  transition: tn
}, B = { opacity: 0, scale: 0.7, filter: F }, jn = { ...B, transition: tn }, An = {
  scale: r.spring.snappy,
  opacity: x,
  filter: x
}, Fn = {
  ...B,
  clipPath: "inset(0% 100% 0% 0%)"
}, Bn = {
  ...P,
  clipPath: "inset(0% 0% 0% 0%)"
}, Cn = {
  scale: r.spring.smooth,
  opacity: x,
  filter: x,
  clipPath: {
    duration: r.duration.considered,
    ease: [...r.ease.standard],
    delay: 0.02
  }
};
function Dn(n, e, c) {
  const i = Y("auto"), o = y(e), s = y(0);
  return X(() => {
    o.current !== e && (o.current = e, s.current = performance.now() + 700);
  }, [e]), b(() => {
    const t = n.current;
    if (!t || typeof ResizeObserver > "u") return;
    let l = !1;
    const m = new ResizeObserver(([v]) => {
      if (!v) return;
      const w = v.borderBoxSize?.[0]?.inlineSize ?? t.offsetWidth;
      if (!l || c || performance.now() > s.current) {
        l = !0, i.jump(w);
        return;
      }
      Z(i, w, j);
    });
    return m.observe(t, { box: "border-box" }), () => m.disconnect();
  }, [n, c, i]), gn(
    i,
    (t) => typeof t == "number" ? Math.max(0, t) : t
  );
}
const Q = (n, e, c = 0) => n.map((i, o) => ({ id: `${e}:${o}`, char: i, order: o, lead: c }));
function Gn(n) {
  const [e, c] = M(() => ({
    text: n,
    seq: 0,
    glyphs: Q([...n], 0)
  }));
  if (e.text === n) return e.glyphs;
  const i = [...e.text], o = [...n];
  let s = 0, t = 0;
  for (; s < i.length && s < o.length && i[s] === o[s]; )
    s++;
  for (; t < i.length - s && t < o.length - s && i[i.length - 1 - t] === o[o.length - 1 - t]; )
    t++;
  s < 2 && (s = 0), t < 2 && (t = 0);
  const l = e.seq + 1, m = [
    ...e.glyphs.slice(0, s),
    ...Q(
      o.slice(s, o.length - t),
      l,
      i.length ? 0 : 0.1
    ),
    ...e.glyphs.slice(e.glyphs.length - t)
  ];
  return c({ text: n, seq: l, glyphs: m }), m;
}
function Kn({
  text: n,
  gap: e,
  reduced: c
}) {
  const i = Gn(n), o = y(null), s = `${e ? 1 : 0}${n}`, t = Dn(o, s, c);
  return /* @__PURE__ */ p(k.span, { className: f.morph, style: { width: t }, "aria-hidden": "true", children: /* @__PURE__ */ p("span", { ref: o, className: f.glyphs, "data-gap": e || void 0, children: /* @__PURE__ */ p(nn, { mode: "popLayout", initial: !1, children: i.map((l) => /* @__PURE__ */ p(
    k.span,
    {
      className: f.glyph,
      layout: c ? !1 : "position",
      layoutDependency: s,
      initial: c ? en : zn,
      animate: P,
      exit: c ? sn : Vn,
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
  onValueChange: i,
  onAction: o,
  failureLabel: s = "Try again",
  size: t = "md",
  className: l,
  disabled: m,
  style: v,
  ...w
}) {
  const on = n[0]?.id ?? "", [an, rn] = M(c ?? on), [h, I] = M(V), [cn, R] = M(""), C = y(null), S = y(0), g = fn() ?? !1, ln = e ?? an, D = Math.max(
    0,
    n.findIndex((a) => a.id === ln)
  ), u = n[D] ?? n[0], O = n[(D + 1) % n.length] ?? u, L = m || n.length < 2, N = h.kind === "working", $ = h.kind === "working" && !h.target.pendingLabel;
  function T(a) {
    I(V), e === void 0 && rn(a.id), R(a.label), i?.(a.id, a);
  }
  function G() {
    I({ kind: "failed" }), R(s);
  }
  function un() {
    if (!u || !O || L || N) return;
    const a = O, z = ++S.current;
    let _;
    try {
      _ = o?.(a, u);
    } catch {
      G();
      return;
    }
    if (!_ || typeof _.then != "function") {
      T(a);
      return;
    }
    I({ kind: "working", target: a }), R(a.pendingLabel ?? "Working");
    const dn = performance.now(), U = (pn) => window.setTimeout(
      () => {
        S.current === z && pn();
      },
      Math.max(0, En - (performance.now() - dn))
    );
    _.then(
      () => U(() => T(a)),
      () => U(G)
    );
  }
  const K = y({ commit: T, nextState: O });
  X(() => {
    K.current = { commit: T, nextState: O };
  }), b(
    () => () => {
      S.current += 1;
    },
    []
  );
  const q = h.kind === "idle" ? u?.holdFor : void 0;
  b(() => {
    if (!q) return;
    const a = window.setTimeout(() => {
      const { commit: z, nextState: _ } = K.current;
      _ && z(_);
    }, q);
    return () => window.clearTimeout(a);
  }, [q, u?.id]), b(() => {
    if (h.kind !== "failed") return;
    const a = window.setTimeout(() => I(V), qn);
    return () => window.clearTimeout(a);
  }, [h]);
  const E = Y($ ? 1 : 0);
  if (b(() => {
    Z(E, $ ? 1 : 0, g ? { duration: 0 } : j);
  }, [E, $, g]), !u) return null;
  const d = h.kind === "working" ? {
    key: "working",
    label: h.target.pendingLabel ?? "",
    icon: /* @__PURE__ */ p("span", { className: f.spinner }),
    tone: u.tone ?? "neutral"
  } : h.kind === "failed" ? {
    key: "failed",
    label: s,
    icon: /* @__PURE__ */ p(mn, { size: J, strokeWidth: 1.75 }),
    tone: "danger"
  } : {
    key: `state:${u.id}`,
    label: u.label,
    icon: u.icon,
    tone: u.tone ?? "neutral"
  }, W = d.tone === "success" && !g;
  return /* @__PURE__ */ H(hn, { children: [
    /* @__PURE__ */ H(
      k.button,
      {
        ...w,
        ref: C,
        type: w.type ?? "button",
        tabIndex: w.tabIndex ?? 0,
        className: [f.button, f[t], f[d.tone], l].filter(Boolean).join(" "),
        style: { ...v, "--fold": E },
        disabled: L,
        "aria-disabled": N || void 0,
        "aria-busy": N || void 0,
        "aria-label": d.label || u.label,
        "data-phase": h.kind,
        onClick: un,
        custom: C,
        variants: Wn,
        whileTap: g || L || N ? void 0 : "pressed",
        transition: r.spring.snappy,
        children: [
          /* @__PURE__ */ p(
            k.span,
            {
              className: f.icon,
              "aria-hidden": "true",
              initial: !1,
              animate: { width: d.icon ? J : 0 },
              transition: g ? { duration: 0 } : r.spring.smooth,
              children: /* @__PURE__ */ p(nn, { initial: !1, children: d.icon ? /* @__PURE__ */ p(
                k.span,
                {
                  className: f.iconPhase,
                  "data-tone": d.tone,
                  initial: g ? en : W ? Fn : B,
                  animate: W ? Bn : P,
                  exit: g ? sn : jn,
                  transition: g ? A : W ? Cn : An,
                  children: d.icon
                },
                d.key
              ) : null })
            }
          ),
          /* @__PURE__ */ p(
            Kn,
            {
              text: d.label,
              gap: !!d.icon && d.label.length > 0,
              reduced: g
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
