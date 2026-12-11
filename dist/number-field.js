import "./number-field.css";
import "./pui-foundation.css";
import { jsxs as T, jsx as a, Fragment as oe } from "react/jsx-runtime";
import { useReducedMotion as P, useMotionValue as Y, useTransform as V, animate as z, motion as $, AnimatePresence as Q } from "motion/react";
import { Plus as Fe, Minus as Ee } from "lucide-react";
import { useId as Pe, useState as v, useRef as p, useMemo as Jt, useEffect as ke, useLayoutEffect as q, Fragment as Re } from "react";
/* empty css                               */
import { m as J } from "./chunks/motion-tokens-CDoU2NWO.js";
const Ae = "_field_30adt_7", ze = "_head_30adt_13", Ce = "_label_30adt_14", Ue = "_limit_30adt_16", Oe = "_control_30adt_21", We = "_step_30adt_29", Le = "_icon_30adt_30", Be = "_valueWrap_30adt_41", He = "_value_30adt_41", Ge = "_affix_30adt_45", Xe = "_char_30adt_46", je = "_number_30adt_49", Ke = "_display_30adt_50", Ve = "_mirror_30adt_52", Ye = "_input_30adt_53", qe = "_column_30adt_59", Je = "_sizer_30adt_60", Qe = "_glyph_30adt_61", Ze = "_symbol_30adt_62", tn = "_messageSlot_30adt_64", en = "_hint_30adt_65", nn = "_words_30adt_67", rn = "_wordSlot_30adt_68", on = "_wordSizer_30adt_69", sn = "_word_30adt_67", an = "_srOnly_30adt_71", m = {
  field: Ae,
  head: ze,
  label: Ce,
  limit: Ue,
  control: Oe,
  step: We,
  icon: Le,
  valueWrap: Be,
  value: He,
  affix: Ge,
  char: Xe,
  number: je,
  display: Ke,
  mirror: Ve,
  input: Ye,
  column: qe,
  sizer: Je,
  glyph: Qe,
  symbol: Ze,
  messageSlot: tn,
  hint: en,
  words: nn,
  wordSlot: rn,
  wordSizer: on,
  word: sn,
  srOnly: an
}, { spring: h, duration: b, blur: E } = J, se = [...J.ease.enter], dt = [...J.ease.standard], cn = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], It = 6, un = 400, ln = 40, Qt = 240, dn = 1500, fn = 700, mn = 700, pn = 0.22, hn = 4, yn = 130, bn = (() => {
  const e = 2 * Math.PI / (h.morph.visualDuration * 1.2);
  return {
    type: "spring",
    stiffness: e * e,
    damping: 2 * (1 - h.morph.bounce) * e
  };
})(), Zt = (e) => (String(e).split(".")[1] ?? "").length, te = (e) => e.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&"), lt = (e, n) => typeof e == "function" ? e(n) : e ?? "", gn = (e, n = 10) => Math.sign(e) * (1 - 1 / (Math.abs(e) * 0.55 / n + 1)) * n;
function _n(e, n) {
  const u = n.formatToParts(e);
  let l = u.reduce(
    (i, s) => i + (s.type === "integer" ? s.value.length : 0),
    0
  ), r = 0;
  return u.flatMap((i, s) => i.type === "integer" ? [...i.value].map((f) => ({
    key: `i${--l}`,
    digit: Number(f)
  })) : i.type === "fraction" ? [...i.value].map((f) => ({
    key: `f${r++}`,
    digit: Number(f)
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
      filter: { duration: b.standard, ease: dt }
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
      y: { duration: b.fast, ease: dt },
      opacity: { duration: b.instant },
      filter: { duration: b.instant }
    }
  })
}, ft = (e) => ({
  width: "auto",
  scale: 1,
  opacity: e,
  y: 0,
  filter: "none"
}), ce = {
  enter: ft(0),
  center: { ...ft(1), transition: { duration: b.instant } },
  exit: { width: 0, opacity: 0, transition: { duration: 0 } }
}, wn = {
  enter: ft(1),
  center: { ...ft(1), transition: { duration: 0 } },
  exit: { width: 0, opacity: 0, transition: { duration: 0 } }
};
function vn({
  position: e,
  digit: n
}) {
  const u = (f) => ((n - f) % 10 + 15) % 10 - 5, l = V(e, (f) => `${u(f) * 1.05}em`), r = V(
    e,
    (f) => Math.max(0, 1 - Math.abs(u(f)) ** 1.5 * 1.1)
  ), i = V(
    e,
    (f) => Math.abs(u(f)) >= 1 ? "hidden" : "visible"
  ), s = V(e, (f) => {
    const g = Math.abs(u(f));
    return g < 0.02 || g >= 1 ? "none" : `blur(${(g * E.soft * 0.75).toFixed(2)}px)`;
  });
  return /* @__PURE__ */ a(
    $.span,
    {
      className: m.glyph,
      style: { y: l, opacity: r, filter: s, visibility: i },
      children: n
    }
  );
}
function Nn({
  digit: e,
  direction: n,
  instant: u
}) {
  const l = P(), r = Y(e), i = p({ digit: e, target: e });
  return q(() => {
    const s = i.current;
    if (s.digit === e) return;
    let f = n > 0 ? (e - s.digit + 10) % 10 : -((s.digit - e + 10) % 10);
    Math.abs(f) > 5 && (f -= Math.sign(f) * 10), s.target += f, s.digit = e, u || l ? r.jump(s.target) : z(r, s.target, h.snappy);
  }, [e, n, u, r, l]), /* @__PURE__ */ T(oe, { children: [
    /* @__PURE__ */ a("span", { className: m.sizer, children: "0" }),
    cn.map((s) => /* @__PURE__ */ a(vn, { position: r, digit: s }, s))
  ] });
}
function xn({
  value: e,
  format: n,
  direction: u,
  instant: l
}) {
  const r = P(), i = l ? wn : r ? ce : ae;
  return /* @__PURE__ */ a(Q, { initial: !1, custom: u, children: _n(e, n).map((s) => /* @__PURE__ */ a(
    $.span,
    {
      className: "digit" in s ? m.column : m.symbol,
      custom: u,
      variants: i,
      initial: "enter",
      animate: "center",
      exit: "exit",
      children: "digit" in s ? /* @__PURE__ */ a(Nn, { digit: s.digit, direction: u, instant: l }) : s.text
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
      className: m.char,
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
}, Mn = {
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
}, Sn = {
  enter: { opacity: 0, y: 0, filter: "none" },
  center: {
    opacity: 1,
    y: 0,
    filter: "none",
    transition: { duration: b.instant }
  },
  exit: { opacity: 0, transition: { duration: 0 } }
};
function Tn({ word: e, direction: n }) {
  const u = P(), l = p(null), r = Y("auto"), i = p(!1);
  return q(() => {
    const s = l.current;
    if (!s || typeof ResizeObserver > "u") return;
    const f = new ResizeObserver(() => {
      !i.current || u ? r.jump(s.offsetWidth) : z(r, s.offsetWidth, h.morph), i.current = !0;
    });
    return f.observe(s), () => f.disconnect();
  }, [u, r]), /* @__PURE__ */ T($.span, { className: m.wordSlot, style: { width: r }, children: [
    /* @__PURE__ */ a("span", { ref: l, className: m.wordSizer, children: e }),
    /* @__PURE__ */ a(Q, { initial: !1, mode: "popLayout", custom: n, children: /* @__PURE__ */ a(
      $.span,
      {
        className: m.word,
        custom: n,
        variants: u ? Sn : Mn,
        initial: "enter",
        animate: "center",
        exit: "exit",
        children: e
      },
      e
    ) })
  ] });
}
function $n({ text: e }) {
  const [n, u] = v({ text: e, directions: [] });
  n.text !== e && u({ text: e, directions: re(n.text, e) });
  const l = n.text === e ? n.directions : re(n.text, e), r = e.split(" ");
  return /* @__PURE__ */ T(oe, { children: [
    /* @__PURE__ */ a("span", { className: m.srOnly, children: e }),
    /* @__PURE__ */ a("span", { className: m.words, "aria-hidden": "true", children: r.map((i, s) => /* @__PURE__ */ T(Re, { children: [
      s > 0 && " ",
      /* @__PURE__ */ a(Tn, { word: i, direction: l[s] ?? 1 })
    ] }, s)) })
  ] });
}
function Dn({
  id: e,
  text: n,
  className: u
}) {
  return /* @__PURE__ */ a(Q, { initial: !1, children: n ? /* @__PURE__ */ a(In, { id: e, text: n, className: u }, "message") : null });
}
function In({
  id: e,
  text: n,
  className: u
}) {
  const l = P(), r = p(null), [i, s] = v("auto");
  return q(() => {
    const f = r.current;
    if (!f || typeof ResizeObserver > "u") return;
    const g = new ResizeObserver(
      ([N]) => s(N?.borderBoxSize?.[0]?.blockSize ?? f.offsetHeight)
    );
    return g.observe(f), () => g.disconnect();
  }, []), /* @__PURE__ */ a(
    $.span,
    {
      className: m.messageSlot,
      initial: { height: 0, opacity: 0 },
      animate: { height: i, opacity: 1 },
      exit: {
        height: 0,
        opacity: 0,
        transition: l ? { duration: 0 } : { height: h.smooth, opacity: { duration: b.instant } }
      },
      transition: l ? { duration: 0 } : { height: h.smooth, opacity: { duration: b.fast } },
      children: /* @__PURE__ */ a(
        $.span,
        {
          ref: r,
          id: e,
          className: u,
          initial: l ? !1 : { y: "0.35em", filter: `blur(${E.soft}px)` },
          animate: { y: 0, filter: "blur(0px)" },
          transition: {
            duration: l ? 0 : b.standard,
            ease: se
          },
          children: /* @__PURE__ */ a($n, { text: n })
        }
      )
    }
  );
}
function Fn({
  id: e,
  edge: n,
  text: u
}) {
  const l = P();
  return /* @__PURE__ */ a(Q, { initial: !1, children: n !== 0 && /* @__PURE__ */ a(
    $.span,
    {
      id: e,
      className: m.limit,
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
          duration: l ? b.instant : b.standard,
          ease: dt
        }
      },
      transition: l ? { duration: b.instant } : {
        y: h.snappy,
        opacity: { duration: b.fast },
        filter: { duration: b.fast }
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
  onPress: f,
  onRelease: g,
  onActivate: N
}) {
  const mt = e > 0 ? Fe : Ee;
  return /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: m.step,
      disabled: u,
      "aria-controls": l,
      "aria-label": `${e > 0 ? "Increase" : "Decrease"} ${n}`,
      "aria-disabled": r || void 0,
      "data-pressed": i || void 0,
      onPointerDown: (x) => {
        x.button === 0 && f();
      },
      onPointerUp: g,
      onPointerLeave: g,
      onPointerCancel: g,
      onMouseDown: (x) => x.preventDefault(),
      onClick: (x) => {
        x.detail === 0 && N();
      },
      onContextMenu: (x) => x.preventDefault(),
      children: /* @__PURE__ */ a("span", { ref: s, className: m.icon, children: /* @__PURE__ */ a(mt, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" }) })
    }
  );
}
function Cn({
  label: e,
  value: n,
  defaultValue: u = 0,
  onValueChange: l,
  min: r = 0,
  max: i = Number.MAX_SAFE_INTEGER,
  step: s = 1,
  largeStep: f,
  description: g,
  disabled: N,
  id: mt,
  prefix: x,
  suffix: Ft,
  scrub: Et = !1,
  locale: Z = "en-US",
  formatOptions: pt,
  size: ue = "md",
  limitHint: C = !0
}) {
  const tt = P(), le = Pe(), U = mt ?? le, Pt = g ? `${U}-description` : void 0, kt = `${U}-limit`, y = s > 0 ? s : 1, [de, fe] = v(u), D = n ?? de, [et, me] = v(""), [M, ht] = v(!1), [pe, Rt] = v(0), [he, At] = v(!1), [ye, yt] = v(""), [be, zt] = v(0), [ge, Ct] = v(!1), Ut = p(null), Ot = p(null), Wt = p(null), bt = p(void 0), gt = p(void 0), _t = p(void 0), _e = p({ edge: 0, count: 0, at: 0 }), k = p(null), wt = p(null), I = p(D), Lt = p(D), O = p(void 0), nt = p(null), rt = p(!1), it = p(null), ot = p(!1), Bt = p(() => !1), Ht = Y(0), W = Y(0), F = Y(0), we = V(() => W.get() + F.get()), L = Number.isFinite(r) ? r : 0, B = Math.max(Zt(y), Zt(L)), vt = pt?.minimumFractionDigits ?? B, st = Math.max(
    vt,
    pt?.maximumFractionDigits ?? B
  ), Gt = pt?.useGrouping ?? !0, Nt = Jt(
    () => new Intl.NumberFormat(Z, {
      minimumFractionDigits: vt,
      maximumFractionDigits: st,
      useGrouping: Gt,
      numberingSystem: "latn"
    }),
    [Z, vt, st, Gt]
  ), at = Jt(() => {
    const t = new Intl.NumberFormat(Z).formatToParts(-1234.5);
    return {
      group: t.find((o) => o.type === "group")?.value ?? ",",
      decimal: t.find((o) => o.type === "decimal")?.value ?? "."
    };
  }, [Z]), Xt = (t) => Number(t.toFixed(B)) || 0, ve = (t) => Math.min(i, Math.max(r, t)), jt = (t) => Xt(L + Math.round((t - L) / y) * y), Kt = (t, o) => {
    const c = (t - L) / y;
    return Xt(
      L + ((o > 0 ? Math.floor(c + 1e-7) : Math.ceil(c - 1e-7)) + o) * y
    );
  }, H = (t) => `${lt(x, t)}${Nt.format(t)}${lt(Ft, t)}`.trim();
  function xt(t) {
    const o = t.split(at.group).join("").replace(at.decimal, ".").replace(/[^\d.-]/g, "");
    if (!/\d/.test(o)) return null;
    const c = Number(o);
    return Number.isFinite(c) ? c : null;
  }
  const ct = M ? xt(et) : null, _ = ct ?? D, [G, Ne] = v({ value: _, direction: 1 });
  G.value !== _ && Ne({ value: _, direction: _ > G.value ? 1 : -1 });
  const Mt = G.value === _ ? G.direction : _ > G.value ? 1 : -1;
  ke(
    () => () => {
      window.clearTimeout(O.current), window.clearTimeout(bt.current), window.clearTimeout(gt.current), window.clearTimeout(_t.current);
    },
    []
  );
  function xe(t, o) {
    const c = performance.now(), d = _e.current;
    d.count = d.edge === t && c - d.at < mn ? d.count + 1 : 1, d.edge = t, d.at = c;
    const w = Ut.current;
    if (w && (w.dataset.strain = t > 0 ? "max" : "min", window.clearTimeout(_t.current), _t.current = window.setTimeout(() => {
      delete w.dataset.strain;
    }, 420)), !tt) {
      z(Ht, 0, {
        ...bn,
        velocity: -t * yn * (1 + Math.min(d.count - 1, hn) * pn)
      });
      const S = (t > 0 ? Wt : Ot).current;
      S && (o === "button" || o === "key") && z(
        S,
        { x: [0, -2.5, 2.5, -1.5, 1, 0] },
        { duration: 0.32, ease: "easeOut" }
      );
    }
    C && (zt(t), window.clearTimeout(bt.current), bt.current = window.setTimeout(
      () => zt(0),
      dn
    ));
  }
  function R(t, o) {
    if (!Number.isFinite(t)) return !1;
    const c = ve(t), d = Math.sign(t - c);
    return d && o !== "scrub" ? (xe(d > 0 ? 1 : -1, o), yt(
      `${H(c)}, ${d > 0 ? "maximum" : "minimum"}`
    )) : o === "button" && c !== I.current && yt(H(c)), c === I.current ? !1 : (I.current = c, n === void 0 && fe(c), l?.(c), !0);
  }
  const ut = (t, o, c) => R(Kt(I.current, t * o), c);
  q(() => {
    I.current = D, Bt.current = ut;
  });
  function St() {
    const t = wt.current;
    t && it.current === null && (it.current = t.getBoundingClientRect().left - W.get() - F.get());
  }
  q(() => {
    const t = it.current, o = wt.current;
    if (it.current = null, ot.current) {
      ot.current = !1;
      const d = k.current;
      if (d && document.activeElement === d) {
        const w = d.value.length;
        d.setSelectionRange(w, w);
      }
    }
    if (t === null || !o) return;
    const c = t - (o.getBoundingClientRect().left - W.get() - F.get());
    Math.abs(c) < 0.5 || (F.set(F.get() + c), tt ? F.jump(0) : z(F, 0, h.morph));
  });
  function Tt() {
    window.clearTimeout(gt.current), Ct(!1);
  }
  function A() {
    if (!M) return;
    St(), ht(!1), Tt();
    const t = xt(et);
    t !== null && R(jt(t), "type");
  }
  function X() {
    window.clearTimeout(O.current), O.current = void 0, Rt(0);
  }
  function $t(t, o, c) {
    X(), A();
    const d = Math.max(1, Math.round(o / y));
    c === "button" && Rt(t);
    let w = 0;
    const S = () => {
      const Dt = Bt.current(t, d, c);
      O.current = window.setTimeout(
        S,
        Dt ? Math.max(ln, 150 * 0.86 ** ++w) : Qt
      );
    };
    O.current = window.setTimeout(
      S,
      ut(t, d, c) ? un : Qt + 120
    );
  }
  function Me(t) {
    const o = f ?? y * 10, c = {
      ArrowUp: [1, t.shiftKey ? o : y],
      ArrowDown: [-1, t.shiftKey ? o : y],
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
    M || (Lt.current = D), St(), me(c), ht(!0);
    const d = xt(c);
    d !== null && d >= r && d <= i && jt(d) === d && R(d, "type"), Tt(), d !== null && d < r && (gt.current = window.setTimeout(
      () => Ct(!0),
      fn
    ));
  }
  function Te(t) {
    rt.current = !1, !(!Et || N || t.button !== 0) && (A(), nt.current = {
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
    const d = c / It, w = Math.trunc(d);
    R(w ? Kt(o.from, w) : o.from, "scrub");
    const S = o.from + d * y, Dt = S > i ? (S - i) / y * It : S < r ? (S - r) / y * It : 0;
    W.set(tt ? 0 : gn(Dt));
  }
  function Vt(t) {
    const o = nt.current;
    !o || o.pointer !== t.pointerId || (nt.current = null, o.active && (rt.current = !0, At(!1), z(W, 0, tt ? { duration: 0 } : h.snappy), yt(H(I.current))));
  }
  const Yt = (t) => ({
    toward: t,
    label: e,
    disabled: N,
    controls: U,
    limit: t > 0 ? _ >= i : _ <= r,
    pressed: pe === t
  }), j = ct === null ? 0 : ct > i ? 1 : ct < r && ge ? -1 : 0, K = C ? j || be : 0, qt = K > 0 ? i : r, De = K ? typeof C == "function" ? C(K > 0 ? "max" : "min", qt) : `${K > 0 ? "Max" : "Min"} ${H(qt)}` : "", Ie = [Pt, j && C ? kt : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ T("div", { className: m.field, "data-size": ue, children: [
    /* @__PURE__ */ T("div", { className: m.head, children: [
      /* @__PURE__ */ a(
        "label",
        {
          htmlFor: U,
          className: m.label,
          "data-scrub": Et && !N || void 0,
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
      /* @__PURE__ */ a(Fn, { id: kt, edge: K, text: De })
    ] }),
    /* @__PURE__ */ T(
      "div",
      {
        ref: Ut,
        className: m.control,
        "data-scrubbing": he || void 0,
        "data-disabled": N || void 0,
        "data-warn": j ? j > 0 ? "max" : "min" : void 0,
        children: [
          /* @__PURE__ */ a(
            ie,
            {
              ...Yt(-1),
              iconRef: Ot,
              onPress: () => $t(-1, y, "button"),
              onRelease: X,
              onActivate: () => {
                A(), ut(-1, 1, "button");
              }
            }
          ),
          /* @__PURE__ */ a(
            "div",
            {
              className: m.valueWrap,
              onMouseDown: (t) => {
                t.target !== k.current && t.preventDefault();
              },
              onClick: (t) => {
                !N && t.target !== k.current && (k.current?.focus(), k.current?.select());
              },
              children: /* @__PURE__ */ T(
                $.span,
                {
                  ref: wt,
                  className: m.value,
                  style: { x: we, y: Ht },
                  children: [
                    /* @__PURE__ */ a(
                      ee,
                      {
                        text: lt(x, _),
                        direction: Mt,
                        className: m.affix
                      }
                    ),
                    /* @__PURE__ */ T("span", { className: m.number, children: [
                      /* @__PURE__ */ a(
                        "span",
                        {
                          className: m.display,
                          "data-hidden": M || void 0,
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ a(
                            xn,
                            {
                              value: _,
                              format: Nt,
                              direction: Mt,
                              instant: M
                            }
                          )
                        }
                      ),
                      M && /* @__PURE__ */ a("span", { className: m.mirror, "aria-hidden": "true", children: et }),
                      /* @__PURE__ */ a(
                        "input",
                        {
                          ref: k,
                          id: U,
                          className: m.input,
                          type: "text",
                          role: "spinbutton",
                          inputMode: r < 0 ? "text" : B || st ? "decimal" : "numeric",
                          autoComplete: "off",
                          spellCheck: !1,
                          value: M ? et : Nt.format(D),
                          disabled: N,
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
                        className: m.affix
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
              onPress: () => $t(1, y, "button"),
              onRelease: X,
              onActivate: () => {
                A(), ut(1, 1, "button");
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ a(Dn, { id: Pt, text: g, className: m.hint }),
    /* @__PURE__ */ a("span", { className: m.srOnly, "aria-live": "polite", "aria-atomic": "true", children: ye })
  ] });
}
export {
  Cn as NumberField
};
