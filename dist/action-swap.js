import "./action-swap.css";
import "./pui-foundation.css";
import { jsxs as H, Fragment as hn, jsx as p } from "react/jsx-runtime";
import { useState as N, useRef as w, useLayoutEffect as X, useEffect as b } from "react";
import { u as fn } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as Y, animate as Z, motion as k, AnimatePresence as nn, useTransform as mn } from "motion/react";
import { IconAlertCircle as gn } from "@tabler/icons-react";
import { m as a } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const yn = "_button_lrj0q_5", _n = "_sm_lrj0q_35", wn = "_lg_lrj0q_36", bn = "_neutral_lrj0q_45", kn = "_accent_lrj0q_45", qn = "_quiet_lrj0q_48", jn = "_success_lrj0q_48", xn = "_warning_lrj0q_48", vn = "_danger_lrj0q_48", In = "_icon_lrj0q_66", On = "_iconPhase_lrj0q_67", Nn = "_spinner_lrj0q_73", Tn = "_morph_lrj0q_85", Mn = "_glyphs_lrj0q_86", Pn = "_glyph_lrj0q_86", Rn = "_srOnly_lrj0q_89", f = {
  button: yn,
  sm: _n,
  lg: wn,
  neutral: bn,
  accent: kn,
  quiet: qn,
  success: jn,
  warning: xn,
  danger: vn,
  icon: In,
  iconPhase: On,
  spinner: Nn,
  "swap-spin": "_swap-spin_lrj0q_1",
  morph: Tn,
  glyphs: Mn,
  glyph: Pn,
  srOnly: Rn
}, z = { kind: "idle" }, Sn = 1800, Ln = 450, J = 16, $n = {
  pressed: (n) => ({
    scale: (n.current?.offsetWidth ?? 0) > 220 ? 0.985 : 0.97,
    transition: {
      duration: a.duration.instant,
      ease: [...a.ease.standard]
    }
  })
}, V = a.spring.morph, A = { duration: a.duration.instant }, F = `blur(${a.blur.soft}px)`, q = {
  duration: a.duration.standard,
  ease: [...a.ease.enter]
}, tn = {
  duration: a.duration.fast,
  ease: [...a.ease.standard]
}, T = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)"
}, en = { ...T, opacity: 0 }, on = { opacity: 0, transition: A }, En = { opacity: 0, y: 4, filter: F }, Wn = {
  opacity: 0,
  y: -3,
  filter: F,
  transition: tn
}, B = { opacity: 0, scale: 0.7, filter: F }, zn = { ...B, transition: tn }, Vn = {
  scale: a.spring.snappy,
  opacity: q,
  filter: q
}, An = {
  ...B,
  clipPath: "inset(0% 100% 0% 0%)"
}, Fn = {
  ...T,
  clipPath: "inset(0% 0% 0% 0%)"
}, Bn = {
  scale: a.spring.smooth,
  opacity: q,
  filter: q,
  clipPath: {
    duration: a.duration.considered,
    ease: [...a.ease.standard],
    delay: 0.02
  }
};
function Cn(n, e, c) {
  const s = Y("auto"), o = w(e), i = w(0);
  return X(() => {
    o.current !== e && (o.current = e, i.current = performance.now() + 700);
  }, [e]), b(() => {
    const t = n.current;
    if (!t || typeof ResizeObserver > "u") return;
    let l = !1;
    const g = new ResizeObserver(([j]) => {
      if (!j) return;
      const _ = j.borderBoxSize?.[0]?.inlineSize ?? t.offsetWidth;
      if (!l || c || performance.now() > i.current) {
        l = !0, s.jump(_);
        return;
      }
      Z(s, _, V);
    });
    return g.observe(t, { box: "border-box" }), () => g.disconnect();
  }, [n, c, s]), mn(
    s,
    (t) => typeof t == "number" ? Math.max(0, t) : t
  );
}
const Q = (n, e, c = 0) => n.map((s, o) => ({ id: `${e}:${o}`, char: s, order: o, lead: c }));
function Dn(n) {
  const [e, c] = N(() => ({
    text: n,
    seq: 0,
    glyphs: Q([...n], 0)
  }));
  if (e.text === n) return e.glyphs;
  const s = [...e.text], o = [...n];
  let i = 0, t = 0;
  for (; i < s.length && i < o.length && s[i] === o[i]; )
    i++;
  for (; t < s.length - i && t < o.length - i && s[s.length - 1 - t] === o[o.length - 1 - t]; )
    t++;
  i < 2 && (i = 0), t < 2 && (t = 0);
  const l = e.seq + 1, g = [
    ...e.glyphs.slice(0, i),
    ...Q(
      o.slice(i, o.length - t),
      l,
      s.length ? 0 : 0.1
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
  const s = Dn(n), o = w(null), i = `${e ? 1 : 0}${n}`, t = Cn(o, i, c);
  return /* @__PURE__ */ p(k.span, { className: f.morph, style: { width: t }, "aria-hidden": "true", children: /* @__PURE__ */ p("span", { ref: o, className: f.glyphs, "data-gap": e || void 0, children: /* @__PURE__ */ p(nn, { mode: "popLayout", initial: !1, children: s.map((l) => /* @__PURE__ */ p(
    k.span,
    {
      className: f.glyph,
      layout: c ? !1 : "position",
      layoutDependency: i,
      initial: c ? en : En,
      animate: T,
      exit: c ? on : Wn,
      transition: c ? A : {
        ...q,
        delay: l.lead + Math.min(l.order * a.stagger.char, 0.12),
        layout: V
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
  onValueChange: s,
  onAction: o,
  failureLabel: i = "Try again",
  size: t = "md",
  className: l,
  disabled: g,
  style: j,
  ..._
}) {
  const sn = n[0]?.id ?? "", [rn, an] = N(c ?? sn), [h, x] = N(z), [cn, M] = N(""), C = w(null), P = w(0), m = fn(), ln = e ?? rn, D = Math.max(
    0,
    n.findIndex((r) => r.id === ln)
  ), d = n[D] ?? n[0], v = n[(D + 1) % n.length] ?? d, R = g || n.length < 2, I = h.kind === "working", S = h.kind === "working" && !h.target.pendingLabel;
  function O(r) {
    x(z), e === void 0 && an(r.id), M(r.label), s?.(r.id, r);
  }
  function G() {
    x({ kind: "failed" }), M(i);
  }
  function dn() {
    if (!d || !v || R || I) return;
    const r = v, W = ++P.current;
    let y;
    try {
      y = o?.(r, d);
    } catch {
      G();
      return;
    }
    if (!y || typeof y.then != "function") {
      O(r);
      return;
    }
    x({ kind: "working", target: r }), M(r.pendingLabel ?? "Working");
    const un = performance.now(), U = (pn) => window.setTimeout(
      () => {
        P.current === W && pn();
      },
      Math.max(0, Ln - (performance.now() - un))
    );
    y.then(
      () => U(() => O(r)),
      () => U(G)
    );
  }
  const K = w({ commit: O, nextState: v });
  X(() => {
    K.current = { commit: O, nextState: v };
  }), b(
    () => () => {
      P.current += 1;
    },
    []
  );
  const L = h.kind === "idle" ? d?.holdFor : void 0;
  b(() => {
    if (!L) return;
    const r = window.setTimeout(() => {
      const { commit: W, nextState: y } = K.current;
      y && W(y);
    }, L);
    return () => window.clearTimeout(r);
  }, [L, d?.id]), b(() => {
    if (h.kind !== "failed") return;
    const r = window.setTimeout(() => x(z), Sn);
    return () => window.clearTimeout(r);
  }, [h]);
  const $ = Y(S ? 1 : 0);
  if (b(() => {
    Z($, S ? 1 : 0, m ? { duration: 0 } : V);
  }, [$, S, m]), !d) return null;
  const u = h.kind === "working" ? {
    key: "working",
    label: h.target.pendingLabel ?? "",
    icon: /* @__PURE__ */ p("span", { className: f.spinner }),
    tone: d.tone ?? "neutral"
  } : h.kind === "failed" ? {
    key: "failed",
    label: i,
    icon: /* @__PURE__ */ p(gn, { "aria-hidden": "true", size: J, strokeWidth: "var(--pui-icon-stroke, 2)" }),
    tone: "danger"
  } : {
    key: `state:${d.id}`,
    label: d.label,
    icon: d.icon,
    tone: d.tone ?? "neutral"
  }, E = u.tone === "success" && !m;
  return /* @__PURE__ */ H(hn, { children: [
    /* @__PURE__ */ H(
      k.button,
      {
        ..._,
        ref: C,
        type: _.type ?? "button",
        tabIndex: _.tabIndex ?? 0,
        className: [f.button, f[t], f[u.tone], l].filter(Boolean).join(" "),
        style: { ...j, "--fold": $ },
        disabled: R,
        "aria-disabled": I || void 0,
        "aria-busy": I || void 0,
        "aria-label": u.label || d.label,
        "data-phase": h.kind,
        onClick: dn,
        custom: C,
        variants: $n,
        whileTap: m || R || I ? void 0 : "pressed",
        transition: a.spring.snappy,
        children: [
          /* @__PURE__ */ p(
            k.span,
            {
              className: f.icon,
              "aria-hidden": "true",
              initial: !1,
              animate: { width: u.icon ? J : 0 },
              transition: m ? { duration: 0 } : a.spring.smooth,
              children: /* @__PURE__ */ p(nn, { initial: !1, children: u.icon ? /* @__PURE__ */ p(
                k.span,
                {
                  className: f.iconPhase,
                  "data-tone": u.tone,
                  initial: m ? en : E ? An : B,
                  animate: E ? Fn : T,
                  exit: m ? on : zn,
                  transition: m ? A : E ? Bn : Vn,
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
