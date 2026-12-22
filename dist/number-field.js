import "./number-field.css";
import "./pui-foundation.css";
import { jsxs as $, jsx as s, Fragment as me } from "react/jsx-runtime";
import { inputHints as Oe, isComposing as Ue } from "@ui-sdk/core";
import { u as P } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as J, useTransform as q, animate as O, motion as I, AnimatePresence as tt } from "motion/react";
import { IconPlus as He, IconMinus as We } from "@tabler/icons-react";
import { useId as Le, useState as N, useRef as h, useMemo as ie, useEffect as Be, useLayoutEffect as Q, Fragment as Ge } from "react";
import { m as Z } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Ve = "_field_8n2ve_7", Xe = "_head_8n2ve_19", je = "_label_8n2ve_20", Ke = "_limit_8n2ve_21", Ye = "_control_8n2ve_26", qe = "_step_8n2ve_50", Je = "_icon_8n2ve_71", Qe = "_valueWrap_8n2ve_84", Ze = "_value_8n2ve_84", tn = "_affix_8n2ve_88", en = "_char_8n2ve_89", nn = "_number_8n2ve_92", rn = "_display_8n2ve_93", on = "_mirror_8n2ve_95", sn = "_placeholder_8n2ve_97", an = "_input_8n2ve_98", cn = "_column_8n2ve_104", ln = "_sizer_8n2ve_105", un = "_glyph_8n2ve_106", dn = "_symbol_8n2ve_107", mn = "_messageSlot_8n2ve_109", fn = "_hint_8n2ve_110", pn = "_words_8n2ve_112", hn = "_wordSlot_8n2ve_113", yn = "_wordSizer_8n2ve_114", bn = "_word_8n2ve_112", vn = "_srOnly_8n2ve_116", f = {
  field: Ve,
  head: Xe,
  label: je,
  limit: Ke,
  control: Ye,
  step: qe,
  icon: Je,
  valueWrap: Qe,
  value: Ze,
  affix: tn,
  char: en,
  number: nn,
  display: rn,
  mirror: on,
  placeholder: sn,
  input: an,
  column: cn,
  sizer: ln,
  glyph: un,
  symbol: dn,
  messageSlot: mn,
  hint: fn,
  words: pn,
  wordSlot: hn,
  wordSizer: yn,
  word: bn,
  srOnly: vn
}, { spring: y, duration: g, blur: F } = Z, fe = [...Z.ease.enter], mt = [...Z.ease.standard], gn = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], Et = 6, _n = 400, wn = 40, oe = 240, xn = 1500, Nn = 700, Mn = 700, Sn = 0.22, Tn = 4, $n = 130, In = (() => {
  const e = 2 * Math.PI / (y.morph.visualDuration * 1.2);
  return {
    type: "spring",
    stiffness: e * e,
    damping: 2 * (1 - y.morph.bounce) * e
  };
})(), se = (e) => (String(e).split(".")[1] ?? "").length, ae = (e) => e.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&"), dt = (e, n) => n === null ? "" : typeof e == "function" ? e(n) : e ?? "", Dn = (e, n = 10) => Math.sign(e) * (1 - 1 / (Math.abs(e) * 0.55 / n + 1)) * n;
function En(e, n) {
  const c = n.formatToParts(e);
  let u = c.reduce(
    (l, o) => l + (o.type === "integer" ? o.value.length : 0),
    0
  ), d = 0;
  return c.flatMap((l, o) => l.type === "integer" ? [...l.value].map((i) => ({
    key: `i${--u}`,
    digit: Number(i)
  })) : l.type === "fraction" ? [...l.value].map((i) => ({
    key: `f${d++}`,
    digit: Number(i)
  })) : [
    {
      key: l.type === "group" ? `g${u}` : l.type === "decimal" ? "d" : l.type === "minusSign" ? "m" : `${l.type}${o}`,
      text: l.value
    }
  ]);
}
const pe = {
  enter: (e) => ({
    width: 0,
    scale: 0.7,
    opacity: 0,
    y: `${e * 0.3}em`,
    filter: `blur(${F.soft}px)`
  }),
  center: {
    width: "auto",
    scale: 1,
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transitionEnd: { filter: "none" },
    transition: {
      width: y.morph,
      scale: y.morph,
      opacity: y.morph,
      y: y.snappy,
      filter: { duration: g.standard, ease: mt }
    }
  },
  exit: (e) => ({
    width: 0,
    scale: 0.7,
    opacity: 0,
    y: `${e * -0.3}em`,
    filter: `blur(${F.subtle}px)`,
    transition: {
      width: y.smooth,
      scale: y.smooth,
      y: { duration: g.fast, ease: mt },
      opacity: { duration: g.instant },
      filter: { duration: g.instant }
    }
  })
}, ft = (e) => ({
  width: "auto",
  scale: 1,
  opacity: e,
  y: 0,
  filter: "none"
}), he = {
  enter: ft(0),
  center: { ...ft(1), transition: { duration: g.instant } },
  exit: { width: 0, opacity: 0, transition: { duration: 0 } }
}, Fn = {
  enter: ft(1),
  center: { ...ft(1), transition: { duration: 0 } },
  exit: { width: 0, opacity: 0, transition: { duration: 0 } }
};
function Pn({
  position: e,
  digit: n
}) {
  const c = (i) => ((n - i) % 10 + 15) % 10 - 5, u = q(e, (i) => `${c(i) * 1.05}em`), d = q(
    e,
    (i) => Math.max(0, 1 - Math.abs(c(i)) ** 1.5 * 1.1)
  ), l = q(
    e,
    (i) => Math.abs(c(i)) >= 1 ? "hidden" : "visible"
  ), o = q(e, (i) => {
    const p = Math.abs(c(i));
    return p < 0.02 || p >= 1 ? "none" : `blur(${(p * F.soft * 0.75).toFixed(2)}px)`;
  });
  return /* @__PURE__ */ s(
    I.span,
    {
      className: f.glyph,
      style: { y: u, opacity: d, filter: o, visibility: l },
      children: n
    }
  );
}
function kn({
  digit: e,
  direction: n,
  instant: c
}) {
  const u = P(), d = J(e), l = h({ digit: e, target: e });
  return Q(() => {
    const o = l.current;
    if (o.digit === e) return;
    let i = n > 0 ? (e - o.digit + 10) % 10 : -((o.digit - e + 10) % 10);
    Math.abs(i) > 5 && (i -= Math.sign(i) * 10), o.target += i, o.digit = e, c || u ? d.jump(o.target) : O(d, o.target, y.snappy);
  }, [e, n, c, d, u]), /* @__PURE__ */ $(me, { children: [
    /* @__PURE__ */ s("span", { className: f.sizer, children: "0" }),
    gn.map((o) => /* @__PURE__ */ s(Pn, { position: d, digit: o }, o))
  ] });
}
function Rn({
  value: e,
  format: n,
  direction: c,
  instant: u
}) {
  const d = P(), l = u ? Fn : d ? he : pe;
  return /* @__PURE__ */ s(tt, { initial: !1, custom: c, children: En(e, n).map((o) => /* @__PURE__ */ s(
    I.span,
    {
      className: "digit" in o ? f.column : f.symbol,
      custom: c,
      variants: l,
      initial: "enter",
      animate: "center",
      exit: "exit",
      children: "digit" in o ? /* @__PURE__ */ s(kn, { digit: o.digit, direction: c, instant: u }) : o.text
    },
    o.key
  )) });
}
function ce({
  text: e,
  direction: n,
  className: c
}) {
  const u = P();
  return /* @__PURE__ */ s("span", { className: c, children: /* @__PURE__ */ s(tt, { initial: !1, custom: n, children: [...e].map((d, l) => /* @__PURE__ */ s(
    I.span,
    {
      className: f.char,
      custom: n,
      variants: u ? he : pe,
      initial: "enter",
      animate: "center",
      exit: "exit",
      children: d
    },
    `${l}:${d}`
  )) }) });
}
const le = (e) => {
  const n = e?.replace(/[^\d.-]/g, "");
  return n && /\d/.test(n) && Number.isFinite(Number(n)) ? Number(n) : null;
}, ue = (e, n) => {
  const c = e.split(" ");
  return n.split(" ").map((u, d) => {
    const l = le(c[d]), o = le(u);
    return l !== null && o !== null && o < l ? -1 : 1;
  });
}, Cn = {
  enter: (e) => ({
    opacity: 0,
    y: `${e * 0.3}em`,
    filter: `blur(${F.soft}px)`
  }),
  // Opacity follows the slot's width spring, so a longer word never shows before its room has opened.
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transitionEnd: { filter: "none" },
    transition: {
      duration: Z.duration.standard,
      ease: fe,
      opacity: y.morph
    }
  },
  exit: (e) => ({
    opacity: 0,
    y: `${e * -0.3}em`,
    filter: `blur(${F.subtle}px)`,
    transition: { duration: Z.duration.fast, ease: mt }
  })
}, zn = {
  enter: { opacity: 0, y: 0, filter: "none" },
  center: {
    opacity: 1,
    y: 0,
    filter: "none",
    transition: { duration: g.instant }
  },
  exit: { opacity: 0, transition: { duration: 0 } }
};
function An({ word: e, direction: n }) {
  const c = P(), u = h(null), d = J("auto"), l = h(!1);
  return Q(() => {
    const o = u.current;
    if (!o || typeof ResizeObserver > "u") return;
    const i = new ResizeObserver(() => {
      !l.current || c ? d.jump(o.offsetWidth) : O(d, o.offsetWidth, y.morph), l.current = !0;
    });
    return i.observe(o), () => i.disconnect();
  }, [c, d]), /* @__PURE__ */ $(I.span, { className: f.wordSlot, style: { width: d }, children: [
    /* @__PURE__ */ s("span", { ref: u, className: f.wordSizer, children: e }),
    /* @__PURE__ */ s(tt, { initial: !1, mode: "popLayout", custom: n, children: /* @__PURE__ */ s(
      I.span,
      {
        className: f.word,
        custom: n,
        variants: c ? zn : Cn,
        initial: "enter",
        animate: "center",
        exit: "exit",
        children: e
      },
      e
    ) })
  ] });
}
function On({ text: e }) {
  const [n, c] = N({ text: e, directions: [] });
  n.text !== e && c({ text: e, directions: ue(n.text, e) });
  const u = n.text === e ? n.directions : ue(n.text, e), d = e.split(" ");
  return /* @__PURE__ */ $(me, { children: [
    /* @__PURE__ */ s("span", { className: f.srOnly, children: e }),
    /* @__PURE__ */ s("span", { className: f.words, "aria-hidden": "true", children: d.map((l, o) => /* @__PURE__ */ $(Ge, { children: [
      o > 0 && " ",
      /* @__PURE__ */ s(An, { word: l, direction: u[o] ?? 1 })
    ] }, o)) })
  ] });
}
function Un({
  id: e,
  text: n,
  className: c
}) {
  return /* @__PURE__ */ s(tt, { initial: !1, children: n ? /* @__PURE__ */ s(Hn, { id: e, text: n, className: c }, "message") : null });
}
function Hn({
  id: e,
  text: n,
  className: c
}) {
  const u = P(), d = h(null), [l, o] = N("auto");
  return Q(() => {
    const i = d.current;
    if (!i || typeof ResizeObserver > "u") return;
    const p = new ResizeObserver(
      ([k]) => o(k?.borderBoxSize?.[0]?.blockSize ?? i.offsetHeight)
    );
    return p.observe(i), () => p.disconnect();
  }, []), /* @__PURE__ */ s(
    I.span,
    {
      className: f.messageSlot,
      initial: { height: 0, opacity: 0 },
      animate: { height: l, opacity: 1 },
      exit: {
        height: 0,
        opacity: 0,
        transition: u ? { duration: 0 } : { height: y.smooth, opacity: { duration: g.instant } }
      },
      transition: u ? { duration: 0 } : { height: y.smooth, opacity: { duration: g.fast } },
      children: /* @__PURE__ */ s(
        I.span,
        {
          ref: d,
          id: e,
          className: c,
          initial: u ? !1 : { y: "0.35em", filter: `blur(${F.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: u ? 0 : g.standard,
            ease: fe
          },
          children: /* @__PURE__ */ s(On, { text: n })
        }
      )
    }
  );
}
function Wn({
  id: e,
  edge: n,
  text: c
}) {
  const u = P();
  return /* @__PURE__ */ s(tt, { initial: !1, children: n !== 0 && /* @__PURE__ */ s(
    I.span,
    {
      id: e,
      className: f.limit,
      initial: u ? { opacity: 0 } : {
        opacity: 0,
        y: `${n * 0.45}em`,
        filter: `blur(${F.subtle}px)`
      },
      animate: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transitionEnd: { filter: "none" }
      },
      exit: {
        opacity: 0,
        transition: {
          duration: u ? g.instant : g.standard,
          ease: mt
        }
      },
      transition: u ? { duration: g.instant } : {
        y: y.snappy,
        opacity: { duration: g.fast },
        filter: { duration: g.fast }
      },
      children: c
    },
    "limit"
  ) });
}
function de({
  toward: e,
  label: n,
  disabled: c,
  controls: u,
  limit: d,
  pressed: l,
  iconRef: o,
  onPress: i,
  onRelease: p,
  onActivate: k
}) {
  const pt = e > 0 ? He : We;
  return /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: f.step,
      disabled: c,
      "aria-controls": u,
      "aria-label": `${e > 0 ? "Increase" : "Decrease"} ${n}`,
      "aria-disabled": d || void 0,
      "data-pressed": l || void 0,
      onPointerDown: (M) => {
        M.button === 0 && i();
      },
      onPointerUp: p,
      onPointerLeave: p,
      onPointerCancel: p,
      onMouseDown: (M) => M.preventDefault(),
      onClick: (M) => {
        M.detail === 0 && k();
      },
      onContextMenu: (M) => M.preventDefault(),
      children: /* @__PURE__ */ s("span", { ref: o, className: f.icon, children: /* @__PURE__ */ s(pt, { size: 16, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }) })
    }
  );
}
function qn(e) {
  const {
    label: n,
    hideLabel: c,
    allowEmpty: u = !1,
    value: d,
    placeholder: l,
    emptyStart: o,
    min: i = 0,
    max: p = Number.MAX_SAFE_INTEGER,
    step: k = 1,
    largeStep: pt,
    description: M,
    disabled: R,
    id: ye,
    prefix: Ft,
    suffix: Pt,
    scrub: kt = !1,
    locale: et = "en-US",
    formatOptions: ht,
    size: be = "md",
    limitHint: U = !0
  } = e, ve = e.defaultValue !== void 0 ? e.defaultValue : u ? null : 0, Rt = e.onValueChange, nt = P(), ge = Le(), H = ye ?? ge, Ct = M ? `${H}-description` : void 0, zt = `${H}-limit`, b = k > 0 ? k : 1, [_e, At] = N(ve), S = d !== void 0 ? d : _e, [W, we] = N(""), [_, yt] = N(!1), [xe, Ot] = N(0), [Ne, Ut] = N(!1), [Me, bt] = N(""), [Se, Ht] = N(0), [Te, Wt] = N(!1), Lt = h(null), Bt = h(null), Gt = h(null), vt = h(void 0), gt = h(void 0), _t = h(void 0), $e = h({ edge: 0, count: 0, at: 0 }), C = h(null), wt = h(null), w = h(S), Vt = h(S), L = h(void 0), rt = h(null), it = h(!1), ot = h(null), st = h(!1), Xt = h(() => !1), jt = J(0), B = J(0), D = J(0), Ie = q(() => B.get() + D.get()), z = Number.isFinite(i) ? i : 0, G = Math.max(se(b), se(z)), xt = ht?.minimumFractionDigits ?? G, at = Math.max(
    xt,
    ht?.maximumFractionDigits ?? G
  ), Kt = ht?.useGrouping ?? !0, Nt = ie(
    () => new Intl.NumberFormat(et, {
      minimumFractionDigits: xt,
      maximumFractionDigits: at,
      useGrouping: Kt,
      numberingSystem: "latn"
    }),
    [et, xt, at, Kt]
  ), ct = ie(() => {
    const t = new Intl.NumberFormat(et).formatToParts(-1234.5);
    return {
      group: t.find((r) => r.type === "group")?.value ?? ",",
      decimal: t.find((r) => r.type === "decimal")?.value ?? "."
    };
  }, [et]), Yt = (t) => Number(t.toFixed(G)) || 0, qt = (t) => Math.min(p, Math.max(i, t)), Jt = (t) => Yt(z + Math.round((t - z) / b) * b), Qt = (t, r) => {
    const a = (t - z) / b;
    return Yt(
      z + ((r > 0 ? Math.floor(a + 1e-7) : Math.ceil(a - 1e-7)) + r) * b
    );
  }, V = (t) => `${dt(Ft, t)}${Nt.format(t)}${dt(Pt, t)}`.trim();
  function Mt(t) {
    const r = t.split(ct.group).join("").replace(ct.decimal, ".").replace(/[^\d.-]/g, "");
    if (!/\d/.test(r)) return null;
    const a = Number(r);
    return Number.isFinite(a) ? a : null;
  }
  const lt = _ ? Mt(W) : null, v = lt ?? S, Zt = (t, r) => r === null || t !== null && t > r ? 1 : -1, [X, De] = N({ value: v, direction: 1 });
  X.value !== v && De({ value: v, direction: Zt(v, X.value) });
  const St = X.value === v ? X.direction : Zt(v, X.value);
  Be(
    () => () => {
      window.clearTimeout(L.current), window.clearTimeout(vt.current), window.clearTimeout(gt.current), window.clearTimeout(_t.current);
    },
    []
  );
  function Ee(t, r) {
    const a = performance.now(), m = $e.current;
    m.count = m.edge === t && a - m.at < Mn ? m.count + 1 : 1, m.edge = t, m.at = a;
    const x = Lt.current;
    if (x && (x.dataset.strain = t > 0 ? "max" : "min", window.clearTimeout(_t.current), _t.current = window.setTimeout(() => {
      delete x.dataset.strain;
    }, 420)), !nt) {
      O(jt, 0, {
        ...In,
        velocity: -t * $n * (1 + Math.min(m.count - 1, Tn) * Sn)
      });
      const T = (t > 0 ? Gt : Bt).current;
      T && (r === "button" || r === "key") && O(
        T,
        { x: [0, -2.5, 2.5, -1.5, 1, 0] },
        { duration: 0.32, ease: "easeOut" }
      );
    }
    U && (Ht(t), window.clearTimeout(vt.current), vt.current = window.setTimeout(
      () => Ht(0),
      xn
    ));
  }
  function E(t, r) {
    if (t === null)
      return !u || w.current === null ? !1 : (w.current = null, d === void 0 && At(null), Rt?.(null), !0);
    if (!Number.isFinite(t)) return !1;
    const a = qt(t), m = Math.sign(t - a);
    return m && r !== "scrub" ? (Ee(m > 0 ? 1 : -1, r), bt(
      `${V(a)}, ${m > 0 ? "maximum" : "minimum"}`
    )) : r === "button" && a !== w.current && bt(V(a)), a === w.current ? !1 : (w.current = a, d === void 0 && At(a), Rt?.(a), !0);
  }
  const te = qt(o ?? z), ut = (t, r, a) => E(w.current === null ? te : Qt(w.current, t * r), a);
  Q(() => {
    w.current = S, Xt.current = ut;
  });
  function Tt() {
    const t = wt.current;
    t && ot.current === null && (ot.current = t.getBoundingClientRect().left - B.get() - D.get());
  }
  Q(() => {
    const t = ot.current, r = wt.current;
    if (ot.current = null, st.current) {
      st.current = !1;
      const m = C.current;
      if (m && document.activeElement === m) {
        const x = m.value.length;
        m.setSelectionRange(x, x);
      }
    }
    if (t === null || !r) return;
    const a = t - (r.getBoundingClientRect().left - B.get() - D.get());
    Math.abs(a) < 0.5 || (D.set(D.get() + a), nt ? D.jump(0) : O(D, 0, y.morph));
  });
  function $t() {
    window.clearTimeout(gt.current), Wt(!1);
  }
  function A() {
    if (!_) return;
    Tt(), yt(!1), $t();
    const t = Mt(W);
    t !== null && E(Jt(t), "type");
  }
  function j() {
    window.clearTimeout(L.current), L.current = void 0, Ot(0);
  }
  function It(t, r, a) {
    j(), A();
    const m = Math.max(1, Math.round(r / b));
    a === "button" && Ot(t);
    let x = 0;
    const T = () => {
      const Dt = Xt.current(t, m, a);
      L.current = window.setTimeout(
        T,
        Dt ? Math.max(wn, 150 * 0.86 ** ++x) : oe
      );
    };
    L.current = window.setTimeout(
      T,
      ut(t, m, a) ? _n : oe + 120
    );
  }
  function Fe(t) {
    if (Ue(t)) return;
    const r = pt ?? b * 10, a = {
      ArrowUp: [1, t.shiftKey ? r : b],
      ArrowDown: [-1, t.shiftKey ? r : b],
      PageUp: [1, r],
      PageDown: [-1, r]
    }[t.key];
    if (a) {
      t.preventDefault(), t.repeat || It(a[0], a[1], "key");
      return;
    }
    if (!_ && (t.key === "Home" && Number.isFinite(i) || t.key === "End" && p < Number.MAX_SAFE_INTEGER)) {
      t.preventDefault(), E(t.key === "Home" ? i : p, "key");
      return;
    }
    t.key === "Enter" && (t.preventDefault(), _ ? (st.current = !0, A()) : t.currentTarget.select()), t.key === "Escape" && _ && (t.preventDefault(), Tt(), yt(!1), $t(), st.current = !0, E(Vt.current, "type"));
  }
  function Pe(t) {
    const r = new RegExp(
      `[^0-9${ae(ct.group)}${G || at ? ae(ct.decimal) : ""}${i < 0 ? "\\-" : ""}]`,
      "g"
    ), a = t.replace(r, "");
    _ || (Vt.current = S), Tt(), we(a), yt(!0), a === "" && E(null, "type");
    const m = Mt(a);
    m !== null && m >= i && m <= p && Jt(m) === m && E(m, "type"), $t(), m !== null && m < i && (gt.current = window.setTimeout(
      () => Wt(!0),
      Nn
    ));
  }
  function ke(t) {
    it.current = !1, !(!kt || R || t.button !== 0) && (A(), rt.current = {
      pointer: t.pointerId,
      x: t.clientX,
      from: w.current ?? te,
      active: !1
    }, t.currentTarget.setPointerCapture(t.pointerId));
  }
  function Re(t) {
    const r = rt.current;
    if (!r || r.pointer !== t.pointerId) return;
    const a = t.clientX - r.x;
    if (!r.active) {
      if (Math.abs(a) < 3) return;
      r.active = !0, Ut(!0);
    }
    const m = a / Et, x = Math.trunc(m);
    E(x ? Qt(r.from, x) : r.from, "scrub");
    const T = r.from + m * b, Dt = T > p ? (T - p) / b * Et : T < i ? (T - i) / b * Et : 0;
    B.set(nt ? 0 : Dn(Dt));
  }
  function ee(t) {
    const r = rt.current;
    !r || r.pointer !== t.pointerId || (rt.current = null, r.active && (it.current = !0, Ut(!1), O(B, 0, nt ? { duration: 0 } : y.snappy), w.current !== null && bt(V(w.current))));
  }
  const ne = (t) => ({
    toward: t,
    label: n,
    disabled: R,
    controls: H,
    limit: v !== null && (t > 0 ? v >= p : v <= i),
    pressed: xe === t
  }), K = lt === null ? 0 : lt > p ? 1 : lt < i && Te ? -1 : 0, Y = U ? K || Se : 0, re = Y > 0 ? p : i, Ce = Y ? typeof U == "function" ? U(Y > 0 ? "max" : "min", re) : `${Y > 0 ? "Max" : "Min"} ${V(re)}` : "", ze = v === null && !(_ && W), Ae = [Ct, K && U ? zt : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ $("div", { className: f.field, "data-size": be, children: [
    /* @__PURE__ */ $("div", { className: c ? f.srOnly : f.head, children: [
      /* @__PURE__ */ s(
        "label",
        {
          htmlFor: H,
          className: f.label,
          "data-scrub": kt && !R || void 0,
          onPointerDown: ke,
          onPointerMove: Re,
          onPointerUp: ee,
          onPointerCancel: ee,
          onClick: (t) => {
            it.current && (t.preventDefault(), it.current = !1);
          },
          children: n
        }
      ),
      /* @__PURE__ */ s(Wn, { id: zt, edge: Y, text: Ce })
    ] }),
    /* @__PURE__ */ $(
      "div",
      {
        ref: Lt,
        className: f.control,
        "data-scrubbing": Ne || void 0,
        "data-disabled": R || void 0,
        "data-warn": K ? K > 0 ? "max" : "min" : void 0,
        children: [
          /* @__PURE__ */ s(
            de,
            {
              ...ne(-1),
              iconRef: Bt,
              onPress: () => It(-1, b, "button"),
              onRelease: j,
              onActivate: () => {
                A(), ut(-1, 1, "button");
              }
            }
          ),
          /* @__PURE__ */ s(
            "div",
            {
              className: f.valueWrap,
              onMouseDown: (t) => {
                t.target !== C.current && t.preventDefault();
              },
              onClick: (t) => {
                !R && t.target !== C.current && (C.current?.focus(), C.current?.select());
              },
              children: /* @__PURE__ */ $(
                I.span,
                {
                  ref: wt,
                  className: f.value,
                  style: { x: Ie, y: jt },
                  children: [
                    /* @__PURE__ */ s(
                      ce,
                      {
                        text: dt(Ft, v),
                        direction: St,
                        className: f.affix
                      }
                    ),
                    /* @__PURE__ */ $("span", { className: f.number, children: [
                      /* @__PURE__ */ s(
                        "span",
                        {
                          className: f.display,
                          "data-hidden": _ && !ze || void 0,
                          "aria-hidden": "true",
                          children: v === null ? /* @__PURE__ */ s("span", { className: f.placeholder, children: l }) : /* @__PURE__ */ s(
                            Rn,
                            {
                              value: v,
                              format: Nt,
                              direction: St,
                              instant: _
                            }
                          )
                        }
                      ),
                      _ && /* @__PURE__ */ s("span", { className: f.mirror, "aria-hidden": "true", children: W }),
                      /* @__PURE__ */ s(
                        "input",
                        {
                          ref: C,
                          id: H,
                          className: f.input,
                          type: "text",
                          role: "spinbutton",
                          ...i < 0 ? { inputMode: "text", autoComplete: "off" } : Oe(G || at ? "decimal" : "numeric", { enter: "done" }),
                          spellCheck: !1,
                          value: _ ? W : S === null ? "" : Nt.format(S),
                          disabled: R,
                          "aria-describedby": Ae,
                          "aria-invalid": K ? !0 : void 0,
                          "aria-valuenow": S ?? void 0,
                          "aria-valuetext": S === null ? l || "Empty" : V(S),
                          "aria-valuemin": Number.isFinite(i) ? i : void 0,
                          "aria-valuemax": p < Number.MAX_SAFE_INTEGER ? p : void 0,
                          onChange: (t) => Pe(t.currentTarget.value),
                          onKeyDown: Fe,
                          onKeyUp: (t) => {
                            /^(Arrow(Up|Down)|Page(Up|Down))$/.test(t.key) && j();
                          },
                          onBlur: () => {
                            j(), A();
                          }
                        }
                      )
                    ] }),
                    /* @__PURE__ */ s(
                      ce,
                      {
                        text: dt(Pt, v),
                        direction: St,
                        className: f.affix
                      }
                    )
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ s(
            de,
            {
              ...ne(1),
              iconRef: Gt,
              onPress: () => It(1, b, "button"),
              onRelease: j,
              onActivate: () => {
                A(), ut(1, 1, "button");
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ s(Un, { id: Ct, text: M, className: f.hint }),
    /* @__PURE__ */ s("span", { className: f.srOnly, "aria-live": "polite", "aria-atomic": "true", children: Me })
  ] });
}
export {
  qn as NumberField
};
