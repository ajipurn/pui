import "./number-field.css";
import "./pui-foundation.css";
import { jsxs as T, jsx as a, Fragment as oe } from "react/jsx-runtime";
import { inputHints as Fe, isComposing as Ee } from "@ui-sdk/core";
import { u as P } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as Y, useTransform as V, animate as z, motion as $, AnimatePresence as Q } from "motion/react";
import { Plus as Pe, Minus as ke } from "lucide-react";
import { useId as Re, useState as w, useRef as m, useMemo as Jt, useEffect as Ae, useLayoutEffect as q, Fragment as ze } from "react";
import { m as J } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Ce = "_field_1x3pg_7", Ue = "_head_1x3pg_18", Oe = "_label_1x3pg_19", We = "_limit_1x3pg_20", Le = "_control_1x3pg_25", Be = "_step_1x3pg_47", He = "_icon_1x3pg_68", Ge = "_valueWrap_1x3pg_79", Xe = "_value_1x3pg_79", je = "_affix_1x3pg_83", Ke = "_char_1x3pg_84", Ve = "_number_1x3pg_87", Ye = "_display_1x3pg_88", qe = "_mirror_1x3pg_90", Je = "_input_1x3pg_91", Qe = "_column_1x3pg_97", Ze = "_sizer_1x3pg_98", tn = "_glyph_1x3pg_99", en = "_symbol_1x3pg_100", nn = "_messageSlot_1x3pg_102", rn = "_hint_1x3pg_103", on = "_words_1x3pg_105", sn = "_wordSlot_1x3pg_106", an = "_wordSizer_1x3pg_107", cn = "_word_1x3pg_105", un = "_srOnly_1x3pg_109", f = {
  field: Ce,
  head: Ue,
  label: Oe,
  limit: We,
  control: Le,
  step: Be,
  icon: He,
  valueWrap: Ge,
  value: Xe,
  affix: je,
  char: Ke,
  number: Ve,
  display: Ye,
  mirror: qe,
  input: Je,
  column: Qe,
  sizer: Ze,
  glyph: tn,
  symbol: en,
  messageSlot: nn,
  hint: rn,
  words: on,
  wordSlot: sn,
  wordSizer: an,
  word: cn,
  srOnly: un
}, { spring: h, duration: y, blur: E } = J, se = [...J.ease.enter], dt = [...J.ease.standard], ln = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], It = 6, dn = 400, pn = 40, Qt = 240, fn = 1500, mn = 700, hn = 700, gn = 0.22, yn = 4, bn = 130, _n = (() => {
  const e = 2 * Math.PI / (h.morph.visualDuration * 1.2);
  return {
    type: "spring",
    stiffness: e * e,
    damping: 2 * (1 - h.morph.bounce) * e
  };
})(), Zt = (e) => (String(e).split(".")[1] ?? "").length, te = (e) => e.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&"), lt = (e, n) => typeof e == "function" ? e(n) : e ?? "", xn = (e, n = 10) => Math.sign(e) * (1 - 1 / (Math.abs(e) * 0.55 / n + 1)) * n;
function wn(e, n) {
  const u = n.formatToParts(e);
  let l = u.reduce(
    (i, s) => i + (s.type === "integer" ? s.value.length : 0),
    0
  ), r = 0;
  return u.flatMap((i, s) => i.type === "integer" ? [...i.value].map((p) => ({
    key: `i${--l}`,
    digit: Number(p)
  })) : i.type === "fraction" ? [...i.value].map((p) => ({
    key: `f${r++}`,
    digit: Number(p)
  })) : [
    {
      key: i.type === "group" ? `g${l}` : i.type === "decimal" ? "d" : i.type === "minusSign" ? "m" : `${i.type}${s}`,
      text: i.value
    }
  ]);
}
const ae = {
  enter: (e) => ({
    width: 0,
    scale: 0.7,
    opacity: 0,
    y: `${e * 0.3}em`,
    filter: `blur(${E.soft}px)`
  }),
  center: {
    width: "auto",
    scale: 1,
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transitionEnd: { filter: "none" },
    transition: {
      width: h.morph,
      scale: h.morph,
      opacity: h.morph,
      y: h.snappy,
      filter: { duration: y.standard, ease: dt }
    }
  },
  exit: (e) => ({
    width: 0,
    scale: 0.7,
    opacity: 0,
    y: `${e * -0.3}em`,
    filter: `blur(${E.subtle}px)`,
    transition: {
      width: h.smooth,
      scale: h.smooth,
      y: { duration: y.fast, ease: dt },
      opacity: { duration: y.instant },
      filter: { duration: y.instant }
    }
  })
}, pt = (e) => ({
  width: "auto",
  scale: 1,
  opacity: e,
  y: 0,
  filter: "none"
}), ce = {
  enter: pt(0),
  center: { ...pt(1), transition: { duration: y.instant } },
  exit: { width: 0, opacity: 0, transition: { duration: 0 } }
}, vn = {
  enter: pt(1),
  center: { ...pt(1), transition: { duration: 0 } },
  exit: { width: 0, opacity: 0, transition: { duration: 0 } }
};
function Nn({
  position: e,
  digit: n
}) {
  const u = (p) => ((n - p) % 10 + 15) % 10 - 5, l = V(e, (p) => `${u(p) * 1.05}em`), r = V(
    e,
    (p) => Math.max(0, 1 - Math.abs(u(p)) ** 1.5 * 1.1)
  ), i = V(
    e,
    (p) => Math.abs(u(p)) >= 1 ? "hidden" : "visible"
  ), s = V(e, (p) => {
    const b = Math.abs(u(p));
    return b < 0.02 || b >= 1 ? "none" : `blur(${(b * E.soft * 0.75).toFixed(2)}px)`;
  });
  return /* @__PURE__ */ a(
    $.span,
    {
      className: f.glyph,
      style: { y: l, opacity: r, filter: s, visibility: i },
      children: n
    }
  );
}
function Mn({
  digit: e,
  direction: n,
  instant: u
}) {
  const l = P(), r = Y(e), i = m({ digit: e, target: e });
  return q(() => {
    const s = i.current;
    if (s.digit === e) return;
    let p = n > 0 ? (e - s.digit + 10) % 10 : -((s.digit - e + 10) % 10);
    Math.abs(p) > 5 && (p -= Math.sign(p) * 10), s.target += p, s.digit = e, u || l ? r.jump(s.target) : z(r, s.target, h.snappy);
  }, [e, n, u, r, l]), /* @__PURE__ */ T(oe, { children: [
    /* @__PURE__ */ a("span", { className: f.sizer, children: "0" }),
    ln.map((s) => /* @__PURE__ */ a(Nn, { position: r, digit: s }, s))
  ] });
}
function Sn({
  value: e,
  format: n,
  direction: u,
  instant: l
}) {
  const r = P(), i = l ? vn : r ? ce : ae;
  return /* @__PURE__ */ a(Q, { initial: !1, custom: u, children: wn(e, n).map((s) => /* @__PURE__ */ a(
    $.span,
    {
      className: "digit" in s ? f.column : f.symbol,
      custom: u,
      variants: i,
      initial: "enter",
      animate: "center",
      exit: "exit",
      children: "digit" in s ? /* @__PURE__ */ a(Mn, { digit: s.digit, direction: u, instant: l }) : s.text
    },
    s.key
  )) });
}
function ee({
  text: e,
  direction: n,
  className: u
}) {
  const l = P();
  return /* @__PURE__ */ a("span", { className: u, children: /* @__PURE__ */ a(Q, { initial: !1, custom: n, children: [...e].map((r, i) => /* @__PURE__ */ a(
    $.span,
    {
      className: f.char,
      custom: n,
      variants: l ? ce : ae,
      initial: "enter",
      animate: "center",
      exit: "exit",
      children: r
    },
    `${i}:${r}`
  )) }) });
}
const ne = (e) => {
  const n = e?.replace(/[^\d.-]/g, "");
  return n && /\d/.test(n) && Number.isFinite(Number(n)) ? Number(n) : null;
}, re = (e, n) => {
  const u = e.split(" ");
  return n.split(" ").map((l, r) => {
    const i = ne(u[r]), s = ne(l);
    return i !== null && s !== null && s < i ? -1 : 1;
  });
}, Tn = {
  enter: (e) => ({
    opacity: 0,
    y: `${e * 0.3}em`,
    filter: `blur(${E.soft}px)`
  }),
  // Opacity follows the slot's width spring, so a longer word never shows before its room has opened.
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transitionEnd: { filter: "none" },
    transition: {
      duration: J.duration.standard,
      ease: se,
      opacity: h.morph
    }
  },
  exit: (e) => ({
    opacity: 0,
    y: `${e * -0.3}em`,
    filter: `blur(${E.subtle}px)`,
    transition: { duration: J.duration.fast, ease: dt }
  })
}, $n = {
  enter: { opacity: 0, y: 0, filter: "none" },
  center: {
    opacity: 1,
    y: 0,
    filter: "none",
    transition: { duration: y.instant }
  },
  exit: { opacity: 0, transition: { duration: 0 } }
};
function Dn({ word: e, direction: n }) {
  const u = P(), l = m(null), r = Y("auto"), i = m(!1);
  return q(() => {
    const s = l.current;
    if (!s || typeof ResizeObserver > "u") return;
    const p = new ResizeObserver(() => {
      !i.current || u ? r.jump(s.offsetWidth) : z(r, s.offsetWidth, h.morph), i.current = !0;
    });
    return p.observe(s), () => p.disconnect();
  }, [u, r]), /* @__PURE__ */ T($.span, { className: f.wordSlot, style: { width: r }, children: [
    /* @__PURE__ */ a("span", { ref: l, className: f.wordSizer, children: e }),
    /* @__PURE__ */ a(Q, { initial: !1, mode: "popLayout", custom: n, children: /* @__PURE__ */ a(
      $.span,
      {
        className: f.word,
        custom: n,
        variants: u ? $n : Tn,
        initial: "enter",
        animate: "center",
        exit: "exit",
        children: e
      },
      e
    ) })
  ] });
}
function In({ text: e }) {
  const [n, u] = w({ text: e, directions: [] });
  n.text !== e && u({ text: e, directions: re(n.text, e) });
  const l = n.text === e ? n.directions : re(n.text, e), r = e.split(" ");
  return /* @__PURE__ */ T(oe, { children: [
    /* @__PURE__ */ a("span", { className: f.srOnly, children: e }),
    /* @__PURE__ */ a("span", { className: f.words, "aria-hidden": "true", children: r.map((i, s) => /* @__PURE__ */ T(ze, { children: [
      s > 0 && " ",
      /* @__PURE__ */ a(Dn, { word: i, direction: l[s] ?? 1 })
    ] }, s)) })
  ] });
}
function Fn({
  id: e,
  text: n,
  className: u
}) {
  return /* @__PURE__ */ a(Q, { initial: !1, children: n ? /* @__PURE__ */ a(En, { id: e, text: n, className: u }, "message") : null });
}
function En({
  id: e,
  text: n,
  className: u
}) {
  const l = P(), r = m(null), [i, s] = w("auto");
  return q(() => {
    const p = r.current;
    if (!p || typeof ResizeObserver > "u") return;
    const b = new ResizeObserver(
      ([v]) => s(v?.borderBoxSize?.[0]?.blockSize ?? p.offsetHeight)
    );
    return b.observe(p), () => b.disconnect();
  }, []), /* @__PURE__ */ a(
    $.span,
    {
      className: f.messageSlot,
      initial: { height: 0, opacity: 0 },
      animate: { height: i, opacity: 1 },
      exit: {
        height: 0,
        opacity: 0,
        transition: l ? { duration: 0 } : { height: h.smooth, opacity: { duration: y.instant } }
      },
      transition: l ? { duration: 0 } : { height: h.smooth, opacity: { duration: y.fast } },
      children: /* @__PURE__ */ a(
        $.span,
        {
          ref: r,
          id: e,
          className: u,
          initial: l ? !1 : { y: "0.35em", filter: `blur(${E.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: l ? 0 : y.standard,
            ease: se
          },
          children: /* @__PURE__ */ a(In, { text: n })
        }
      )
    }
  );
}
function Pn({
  id: e,
  edge: n,
  text: u
}) {
  const l = P();
  return /* @__PURE__ */ a(Q, { initial: !1, children: n !== 0 && /* @__PURE__ */ a(
    $.span,
    {
      id: e,
      className: f.limit,
      initial: l ? { opacity: 0 } : {
        opacity: 0,
        y: `${n * 0.45}em`,
        filter: `blur(${E.subtle}px)`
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
          duration: l ? y.instant : y.standard,
          ease: dt
        }
      },
      transition: l ? { duration: y.instant } : {
        y: h.snappy,
        opacity: { duration: y.fast },
        filter: { duration: y.fast }
      },
      children: u
    },
    "limit"
  ) });
}
function ie({
  toward: e,
  label: n,
  disabled: u,
  controls: l,
  limit: r,
  pressed: i,
  iconRef: s,
  onPress: p,
  onRelease: b,
  onActivate: v
}) {
  const ft = e > 0 ? Pe : ke;
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: f.step,
      disabled: u,
      "aria-controls": l,
      "aria-label": `${e > 0 ? "Increase" : "Decrease"} ${n}`,
      "aria-disabled": r || void 0,
      "data-pressed": i || void 0,
      onPointerDown: (N) => {
        N.button === 0 && p();
      },
      onPointerUp: b,
      onPointerLeave: b,
      onPointerCancel: b,
      onMouseDown: (N) => N.preventDefault(),
      onClick: (N) => {
        N.detail === 0 && v();
      },
      onContextMenu: (N) => N.preventDefault(),
      children: /* @__PURE__ */ a("span", { ref: s, className: f.icon, children: /* @__PURE__ */ a(ft, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
    }
  );
}
function Ln({
  label: e,
  value: n,
  defaultValue: u = 0,
  onValueChange: l,
  min: r = 0,
  max: i = Number.MAX_SAFE_INTEGER,
  step: s = 1,
  largeStep: p,
  description: b,
  disabled: v,
  id: ft,
  prefix: N,
  suffix: Ft,
  scrub: Et = !1,
  locale: Z = "en-US",
  formatOptions: mt,
  size: ue = "md",
  limitHint: C = !0
}) {
  const tt = P(), le = Re(), U = ft ?? le, Pt = b ? `${U}-description` : void 0, kt = `${U}-limit`, g = s > 0 ? s : 1, [de, pe] = w(u), D = n ?? de, [et, fe] = w(""), [M, ht] = w(!1), [me, Rt] = w(0), [he, At] = w(!1), [ge, gt] = w(""), [ye, zt] = w(0), [be, Ct] = w(!1), Ut = m(null), Ot = m(null), Wt = m(null), yt = m(void 0), bt = m(void 0), _t = m(void 0), _e = m({ edge: 0, count: 0, at: 0 }), k = m(null), xt = m(null), I = m(D), Lt = m(D), O = m(void 0), nt = m(null), rt = m(!1), it = m(null), ot = m(!1), Bt = m(() => !1), Ht = Y(0), W = Y(0), F = Y(0), xe = V(() => W.get() + F.get()), L = Number.isFinite(r) ? r : 0, B = Math.max(Zt(g), Zt(L)), wt = mt?.minimumFractionDigits ?? B, st = Math.max(
    wt,
    mt?.maximumFractionDigits ?? B
  ), Gt = mt?.useGrouping ?? !0, vt = Jt(
    () => new Intl.NumberFormat(Z, {
      minimumFractionDigits: wt,
      maximumFractionDigits: st,
      useGrouping: Gt,
      numberingSystem: "latn"
    }),
    [Z, wt, st, Gt]
  ), at = Jt(() => {
    const t = new Intl.NumberFormat(Z).formatToParts(-1234.5);
    return {
      group: t.find((o) => o.type === "group")?.value ?? ",",
      decimal: t.find((o) => o.type === "decimal")?.value ?? "."
    };
  }, [Z]), Xt = (t) => Number(t.toFixed(B)) || 0, we = (t) => Math.min(i, Math.max(r, t)), jt = (t) => Xt(L + Math.round((t - L) / g) * g), Kt = (t, o) => {
    const c = (t - L) / g;
    return Xt(
      L + ((o > 0 ? Math.floor(c + 1e-7) : Math.ceil(c - 1e-7)) + o) * g
    );
  }, H = (t) => `${lt(N, t)}${vt.format(t)}${lt(Ft, t)}`.trim();
  function Nt(t) {
    const o = t.split(at.group).join("").replace(at.decimal, ".").replace(/[^\d.-]/g, "");
    if (!/\d/.test(o)) return null;
    const c = Number(o);
    return Number.isFinite(c) ? c : null;
  }
  const ct = M ? Nt(et) : null, _ = ct ?? D, [G, ve] = w({ value: _, direction: 1 });
  G.value !== _ && ve({ value: _, direction: _ > G.value ? 1 : -1 });
  const Mt = G.value === _ ? G.direction : _ > G.value ? 1 : -1;
  Ae(
    () => () => {
      window.clearTimeout(O.current), window.clearTimeout(yt.current), window.clearTimeout(bt.current), window.clearTimeout(_t.current);
    },
    []
  );
  function Ne(t, o) {
    const c = performance.now(), d = _e.current;
    d.count = d.edge === t && c - d.at < hn ? d.count + 1 : 1, d.edge = t, d.at = c;
    const x = Ut.current;
    if (x && (x.dataset.strain = t > 0 ? "max" : "min", window.clearTimeout(_t.current), _t.current = window.setTimeout(() => {
      delete x.dataset.strain;
    }, 420)), !tt) {
      z(Ht, 0, {
        ..._n,
        velocity: -t * bn * (1 + Math.min(d.count - 1, yn) * gn)
      });
      const S = (t > 0 ? Wt : Ot).current;
      S && (o === "button" || o === "key") && z(
        S,
        { x: [0, -2.5, 2.5, -1.5, 1, 0] },
        { duration: 0.32, ease: "easeOut" }
      );
    }
    C && (zt(t), window.clearTimeout(yt.current), yt.current = window.setTimeout(
      () => zt(0),
      fn
    ));
  }
  function R(t, o) {
    if (!Number.isFinite(t)) return !1;
    const c = we(t), d = Math.sign(t - c);
    return d && o !== "scrub" ? (Ne(d > 0 ? 1 : -1, o), gt(
      `${H(c)}, ${d > 0 ? "maximum" : "minimum"}`
    )) : o === "button" && c !== I.current && gt(H(c)), c === I.current ? !1 : (I.current = c, n === void 0 && pe(c), l?.(c), !0);
  }
  const ut = (t, o, c) => R(Kt(I.current, t * o), c);
  q(() => {
    I.current = D, Bt.current = ut;
  });
  function St() {
    const t = xt.current;
    t && it.current === null && (it.current = t.getBoundingClientRect().left - W.get() - F.get());
  }
  q(() => {
    const t = it.current, o = xt.current;
    if (it.current = null, ot.current) {
      ot.current = !1;
      const d = k.current;
      if (d && document.activeElement === d) {
        const x = d.value.length;
        d.setSelectionRange(x, x);
      }
    }
    if (t === null || !o) return;
    const c = t - (o.getBoundingClientRect().left - W.get() - F.get());
    Math.abs(c) < 0.5 || (F.set(F.get() + c), tt ? F.jump(0) : z(F, 0, h.morph));
  });
  function Tt() {
    window.clearTimeout(bt.current), Ct(!1);
  }
  function A() {
    if (!M) return;
    St(), ht(!1), Tt();
    const t = Nt(et);
    t !== null && R(jt(t), "type");
  }
  function X() {
    window.clearTimeout(O.current), O.current = void 0, Rt(0);
  }
  function $t(t, o, c) {
    X(), A();
    const d = Math.max(1, Math.round(o / g));
    c === "button" && Rt(t);
    let x = 0;
    const S = () => {
      const Dt = Bt.current(t, d, c);
      O.current = window.setTimeout(
        S,
        Dt ? Math.max(pn, 150 * 0.86 ** ++x) : Qt
      );
    };
    O.current = window.setTimeout(
      S,
      ut(t, d, c) ? dn : Qt + 120
    );
  }
  function Me(t) {
    if (Ee(t)) return;
    const o = p ?? g * 10, c = {
      ArrowUp: [1, t.shiftKey ? o : g],
      ArrowDown: [-1, t.shiftKey ? o : g],
      PageUp: [1, o],
      PageDown: [-1, o]
    }[t.key];
    if (c) {
      t.preventDefault(), t.repeat || $t(c[0], c[1], "key");
      return;
    }
    if (!M && (t.key === "Home" && Number.isFinite(r) || t.key === "End" && i < Number.MAX_SAFE_INTEGER)) {
      t.preventDefault(), R(t.key === "Home" ? r : i, "key");
      return;
    }
    t.key === "Enter" && (t.preventDefault(), M ? (ot.current = !0, A()) : t.currentTarget.select()), t.key === "Escape" && M && (t.preventDefault(), St(), ht(!1), Tt(), ot.current = !0, R(Lt.current, "type"));
  }
  function Se(t) {
    const o = new RegExp(
      `[^0-9${te(at.group)}${B || st ? te(at.decimal) : ""}${r < 0 ? "\\-" : ""}]`,
      "g"
    ), c = t.replace(o, "");
    M || (Lt.current = D), St(), fe(c), ht(!0);
    const d = Nt(c);
    d !== null && d >= r && d <= i && jt(d) === d && R(d, "type"), Tt(), d !== null && d < r && (bt.current = window.setTimeout(
      () => Ct(!0),
      mn
    ));
  }
  function Te(t) {
    rt.current = !1, !(!Et || v || t.button !== 0) && (A(), nt.current = {
      pointer: t.pointerId,
      x: t.clientX,
      from: I.current,
      active: !1
    }, t.currentTarget.setPointerCapture(t.pointerId));
  }
  function $e(t) {
    const o = nt.current;
    if (!o || o.pointer !== t.pointerId) return;
    const c = t.clientX - o.x;
    if (!o.active) {
      if (Math.abs(c) < 3) return;
      o.active = !0, At(!0);
    }
    const d = c / It, x = Math.trunc(d);
    R(x ? Kt(o.from, x) : o.from, "scrub");
    const S = o.from + d * g, Dt = S > i ? (S - i) / g * It : S < r ? (S - r) / g * It : 0;
    W.set(tt ? 0 : xn(Dt));
  }
  function Vt(t) {
    const o = nt.current;
    !o || o.pointer !== t.pointerId || (nt.current = null, o.active && (rt.current = !0, At(!1), z(W, 0, tt ? { duration: 0 } : h.snappy), gt(H(I.current))));
  }
  const Yt = (t) => ({
    toward: t,
    label: e,
    disabled: v,
    controls: U,
    limit: t > 0 ? _ >= i : _ <= r,
    pressed: me === t
  }), j = ct === null ? 0 : ct > i ? 1 : ct < r && be ? -1 : 0, K = C ? j || ye : 0, qt = K > 0 ? i : r, De = K ? typeof C == "function" ? C(K > 0 ? "max" : "min", qt) : `${K > 0 ? "Max" : "Min"} ${H(qt)}` : "", Ie = [Pt, j && C ? kt : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ T("div", { className: f.field, "data-size": ue, children: [
    /* @__PURE__ */ T("div", { className: f.head, children: [
      /* @__PURE__ */ a(
        "label",
        {
          htmlFor: U,
          className: f.label,
          "data-scrub": Et && !v || void 0,
          onPointerDown: Te,
          onPointerMove: $e,
          onPointerUp: Vt,
          onPointerCancel: Vt,
          onClick: (t) => {
            rt.current && (t.preventDefault(), rt.current = !1);
          },
          children: e
        }
      ),
      /* @__PURE__ */ a(Pn, { id: kt, edge: K, text: De })
    ] }),
    /* @__PURE__ */ T(
      "div",
      {
        ref: Ut,
        className: f.control,
        "data-scrubbing": he || void 0,
        "data-disabled": v || void 0,
        "data-warn": j ? j > 0 ? "max" : "min" : void 0,
        children: [
          /* @__PURE__ */ a(
            ie,
            {
              ...Yt(-1),
              iconRef: Ot,
              onPress: () => $t(-1, g, "button"),
              onRelease: X,
              onActivate: () => {
                A(), ut(-1, 1, "button");
              }
            }
          ),
          /* @__PURE__ */ a(
            "div",
            {
              className: f.valueWrap,
              onMouseDown: (t) => {
                t.target !== k.current && t.preventDefault();
              },
              onClick: (t) => {
                !v && t.target !== k.current && (k.current?.focus(), k.current?.select());
              },
              children: /* @__PURE__ */ T(
                $.span,
                {
                  ref: xt,
                  className: f.value,
                  style: { x: xe, y: Ht },
                  children: [
                    /* @__PURE__ */ a(
                      ee,
                      {
                        text: lt(N, _),
                        direction: Mt,
                        className: f.affix
                      }
                    ),
                    /* @__PURE__ */ T("span", { className: f.number, children: [
                      /* @__PURE__ */ a(
                        "span",
                        {
                          className: f.display,
                          "data-hidden": M || void 0,
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ a(
                            Sn,
                            {
                              value: _,
                              format: vt,
                              direction: Mt,
                              instant: M
                            }
                          )
                        }
                      ),
                      M && /* @__PURE__ */ a("span", { className: f.mirror, "aria-hidden": "true", children: et }),
                      /* @__PURE__ */ a(
                        "input",
                        {
                          ref: k,
                          id: U,
                          className: f.input,
                          type: "text",
                          role: "spinbutton",
                          ...r < 0 ? { inputMode: "text", autoComplete: "off" } : Fe(B || st ? "decimal" : "numeric", { enter: "done" }),
                          spellCheck: !1,
                          value: M ? et : vt.format(D),
                          disabled: v,
                          "aria-describedby": Ie,
                          "aria-invalid": j ? !0 : void 0,
                          "aria-valuenow": D,
                          "aria-valuetext": H(D),
                          "aria-valuemin": Number.isFinite(r) ? r : void 0,
                          "aria-valuemax": i < Number.MAX_SAFE_INTEGER ? i : void 0,
                          onChange: (t) => Se(t.currentTarget.value),
                          onKeyDown: Me,
                          onKeyUp: (t) => {
                            /^(Arrow(Up|Down)|Page(Up|Down))$/.test(t.key) && X();
                          },
                          onBlur: () => {
                            X(), A();
                          }
                        }
                      )
                    ] }),
                    /* @__PURE__ */ a(
                      ee,
                      {
                        text: lt(Ft, _),
                        direction: Mt,
                        className: f.affix
                      }
                    )
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ a(
            ie,
            {
              ...Yt(1),
              iconRef: Wt,
              onPress: () => $t(1, g, "button"),
              onRelease: X,
              onActivate: () => {
                A(), ut(1, 1, "button");
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ a(Fn, { id: Pt, text: b, className: f.hint }),
    /* @__PURE__ */ a("span", { className: f.srOnly, "aria-live": "polite", "aria-atomic": "true", children: ge })
  ] });
}
export {
  Ln as NumberField
};
