import "./color-picker.css";
import "./pui-foundation.css";
import { jsxs as x, jsx as l } from "react/jsx-runtime";
import { u as xe } from "./chunks/use-drag-DxpD1QCo.js";
import { isComposing as At, isRTL as $e } from "@ui-sdk/core";
import { f as ve } from "./chunks/keyboard-CWo-RCLL.js";
import { u as ke } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { useId as Me, useState as v, useRef as D, useLayoutEffect as je, useEffect as J, useSyncExternalStore as Xt } from "react";
import { u as Ne } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as N, useTransform as L, animate as ht, motion as T, AnimatePresence as Kt, Reorder as zt } from "motion/react";
import { IconColorPicker as Se, IconCheck as Ae, IconPlus as De } from "@tabler/icons-react";
import { TextMorph as qt } from "./text-morph.js";
import { m as Te } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Ce = "_root_uu2bj_5", Fe = "_trigger_uu2bj_20", Re = "_head_uu2bj_20", He = "_triggerText_uu2bj_42", Le = "_name_uu2bj_43", Pe = "_hex_uu2bj_45", Ie = "_chip_uu2bj_48", Ee = "_float_uu2bj_62", Be = "_panel_uu2bj_69", We = "_headActions_uu2bj_72", Oe = "_iconButton_uu2bj_73", Ke = "_add_uu2bj_77", ze = "_body_uu2bj_79", qe = "_area_uu2bj_82", Ue = "_areaThumb_uu2bj_87", Ge = "_sliderThumb_uu2bj_87", Xe = "_slider_uu2bj_87", Ye = "_hue_uu2bj_102", Ve = "_alpha_uu2bj_103", Ze = "_field_uu2bj_105", Je = "_format_uu2bj_107", Qe = "_inputWrap_uu2bj_111", ta = "_input_uu2bj_111", ea = "_morph_uu2bj_112", aa = "_error_uu2bj_117", na = "_contrast_uu2bj_120", ra = "_sample_uu2bj_121", oa = "_ratio_uu2bj_122", sa = "_against_uu2bj_123", ia = "_grade_uu2bj_124", ca = "_swatches_uu2bj_130", la = "_swatchList_uu2bj_135", ua = "_swatchSlot_uu2bj_136", ha = "_swatch_uu2bj_130", da = "_swatchChip_uu2bj_138", pa = "_srOnly_uu2bj_142", c = {
  root: Ce,
  trigger: Fe,
  head: Re,
  triggerText: He,
  name: Le,
  hex: Pe,
  chip: Ie,
  float: Ee,
  panel: Be,
  headActions: We,
  iconButton: Oe,
  add: Ke,
  body: ze,
  area: qe,
  areaThumb: Ue,
  sliderThumb: Ge,
  slider: Xe,
  hue: Ye,
  alpha: Ve,
  field: Ze,
  format: Je,
  inputWrap: Qe,
  input: ta,
  morph: ea,
  error: aa,
  contrast: na,
  sample: ra,
  ratio: oa,
  against: sa,
  grade: ia,
  swatches: ca,
  swatchList: la,
  swatchSlot: ua,
  swatch: ha,
  swatchChip: da,
  srOnly: pa
}, { spring: tt, duration: Z, ease: vt, blur: fa } = Te, m = (e, n = 0, r = 1) => Math.min(r, Math.max(n, e)), P = (e, n = 0) => {
  const r = 10 ** n;
  return Math.round(e * r) / r;
}, ft = (e, n) => {
  const r = 2 * Math.PI / (e * 1.2);
  return {
    type: "spring",
    stiffness: r * r,
    damping: 2 * (1 - n) * r,
    mass: 1,
    restDelta: 5e-4,
    restSpeed: 5e-3
  };
}, ma = ft(tt.snappy.visualDuration, 0), ba = ft(0.1, 0), ga = ft(tt.morph.visualDuration, 0), _a = ft(tt.snappy.visualDuration, 0), wa = { duration: 0 };
function et({ h: e, s: n, v: r, a }) {
  const o = (s) => {
    const u = (s + e / 60) % 6;
    return r - r * n * Math.max(0, Math.min(u, 4 - u, 1));
  };
  return { r: o(5), g: o(3), b: o(1), a };
}
function Q({ r: e, g: n, b: r, a }, o = 0) {
  const s = Math.max(e, n, r), u = Math.min(e, n, r), h = s - u;
  let p = o;
  return h > 1e-6 && (s === e ? p = 60 * ((n - r) / h % 6) : s === n ? p = 60 * ((r - e) / h + 2) : p = 60 * ((e - n) / h + 4), p < 0 && (p += 360)), { h: p, s: s === 0 ? 0 : h / s, v: s, a };
}
function ya(e, n, r, a) {
  const o = (h) => (h + e / 30) % 12, s = n * Math.min(r, 1 - r), u = (h) => r - s * Math.max(-1, Math.min(o(h) - 3, 9 - o(h), 1));
  return { r: u(0), g: u(8), b: u(4), a };
}
function xa({ r: e, g: n, b: r }, a) {
  const o = Math.max(e, n, r), s = Math.min(e, n, r), u = (o + s) / 2, h = o - s, p = h < 1e-6 ? 0 : h / (1 - Math.abs(2 * u - 1));
  return { h: h < 1e-6 ? a : Q({ r: e, g: n, b: r, a: 1 }).h, s: p, l: u };
}
const z = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4, kt = (e) => e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
function $a({ r: e, g: n, b: r }, a) {
  const o = z(e), s = z(n), u = z(r), h = Math.cbrt(
    0.4122214708 * o + 0.5363325363 * s + 0.0514459929 * u
  ), p = Math.cbrt(
    0.2119034982 * o + 0.6806995451 * s + 0.1073969566 * u
  ), $ = Math.cbrt(
    0.0883024619 * o + 0.2817188376 * s + 0.6299787005 * u
  ), q = 0.2104542553 * h + 0.793617785 * p - 0.0040720468 * $, k = 1.9779984951 * h - 2.428592205 * p + 0.4505937099 * $, I = 0.0259040371 * h + 0.7827717662 * p - 0.808675766 * $, f = Math.hypot(k, I);
  let S = Math.atan2(I, k) * 180 / Math.PI;
  return S < 0 && (S += 360), { l: q, c: f, h: f < 5e-4 ? a : S };
}
function va(e, n, r, a) {
  const o = n * Math.cos(r * Math.PI / 180), s = n * Math.sin(r * Math.PI / 180), u = (e + 0.3963377774 * o + 0.2158037573 * s) ** 3, h = (e - 0.1055613458 * o - 0.0638541728 * s) ** 3, p = (e - 0.0894841775 * o - 1.291485548 * s) ** 3;
  return {
    r: m(
      kt(4.0767416621 * u - 3.3077115913 * h + 0.2309699292 * p)
    ),
    g: m(
      kt(-1.2684380046 * u + 2.6097574011 * h - 0.3413193965 * p)
    ),
    b: m(
      kt(-0.0041960863 * u - 0.7034186147 * h + 1.707614701 * p)
    ),
    a
  };
}
const M = (e) => Math.round(m(e) * 255), ut = (e) => M(e).toString(16).padStart(2, "0").toUpperCase();
function dt(e) {
  const { r: n, g: r, b: a, a: o } = et(e);
  return `#${ut(n)}${ut(r)}${ut(a)}${o < 0.999 ? ut(o) : ""}`;
}
function Ut(e, n) {
  const r = et(e), a = e.a < 0.999 ? ` / ${Math.round(e.a * 100)}%` : "";
  if (n === "hex") return dt(e);
  if (n === "rgb")
    return `rgb(${M(r.r)} ${M(r.g)} ${M(r.b)}${a})`;
  if (n === "hsl") {
    const { h, s: p, l: $ } = xa(r, e.h);
    return `hsl(${Math.round(h) % 360} ${Math.round(p * 100)}% ${Math.round($ * 100)}%${a})`;
  }
  const { l: o, c: s, h: u } = $a(r, e.h);
  return `oklch(${P(o * 100, 1)}% ${P(s, 3)} ${P(u, 1) % 360}${a})`;
}
const Mt = (e) => e === void 0 ? 1 : e.endsWith("%") ? m(parseFloat(e) / 100) : m(parseFloat(e));
function K(e, n = 0) {
  const r = e.trim().toLowerCase();
  let a = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(r);
  if (a) {
    let o = a[1];
    o.length <= 4 && (o = o.split("").map((u) => u + u).join(""));
    const s = (u) => parseInt(o.slice(u, u + 2), 16) / 255;
    return Q(
      { r: s(0), g: s(2), b: s(4), a: o.length === 8 ? s(6) : 1 },
      n
    );
  }
  if (a = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[/,]\s*([\d.]+%?))?\s*\)$/.exec(
    r
  ), a)
    return Q(
      {
        r: m(+a[1] / 255),
        g: m(+a[2] / 255),
        b: m(+a[3] / 255),
        a: Mt(a[4])
      },
      n
    );
  if (a = /^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%?[\s,]+([\d.]+)%?(?:\s*[/,]\s*([\d.]+%?))?\s*\)$/.exec(
    r
  ), a) {
    const o = +a[1] % 360;
    return { ...Q(
      ya(
        o,
        m(+a[2] / 100),
        m(+a[3] / 100),
        Mt(a[4])
      ),
      o
    ), h: o };
  }
  if (a = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(
    r
  ), a) {
    const o = a[2] ? +a[1] / 100 : +a[1];
    return Q(
      va(m(o), +a[3], +a[4], Mt(a[5])),
      n
    );
  }
  return null;
}
function ka(e, n) {
  const r = et(e), a = (h, p) => h * r.a + p * (1 - r.a), o = (h, p, $) => 0.2126 * z(h) + 0.7152 * z(p) + 0.0722 * z($), s = o(
    a(r.r, n.r),
    a(r.g, n.g),
    a(r.b, n.b)
  ), u = o(n.r, n.g, n.b);
  return (Math.max(s, u) + 0.05) / (Math.min(s, u) + 0.05);
}
const Ma = (e) => e >= 7 ? "AAA" : e >= 4.5 ? "AA" : e >= 3 ? "AA large" : "Fails", jt = ["hex", "rgb", "hsl", "oklch"], Nt = {
  hex: "Hex",
  rgb: "RGB",
  hsl: "HSL",
  oklch: "OKLCH"
}, Yt = () => () => {
};
function ja() {
  return Xt(
    Yt,
    () => !0,
    () => !1
  );
}
function Na() {
  return Xt(
    Yt,
    () => "EyeDropper" in window,
    () => !1
  );
}
function pt(e, n, r = !1) {
  const a = N(e);
  return J(() => {
    if (n) {
      a.jump(e);
      return;
    }
    const o = ht(
      a,
      e,
      r ? ba : ma
    );
    return () => o.stop();
  }, [r, n, e, a]), a;
}
function Vt(e, n) {
  const r = xe();
  return {
    onPointerDown(a) {
      if (a.button !== 0 || !a.isPrimary) return;
      const o = a.currentTarget, s = (u, h) => {
        const p = o.getBoundingClientRect();
        e(m((u - p.left) / p.width), m((h - p.top) / p.height));
      };
      n(!0), s(a.clientX, a.clientY), r(a, {
        onMove: ({ x: u, y: h }) => s(u, h),
        onEnd: () => n(!1)
      });
    }
  };
}
function Zt(e, n) {
  const a = e.shiftKey || e.key.startsWith("Page") ? 10 : 1;
  return {
    ArrowRight: [a, 0],
    ArrowLeft: [-a, 0],
    ArrowUp: n === "both" ? [0, a] : [a, 0],
    ArrowDown: n === "both" ? [0, -a] : [-a, 0],
    PageUp: [10, 0],
    PageDown: [-10, 0]
  }[e.key] ?? null;
}
function Gt({
  label: e,
  value: n,
  valueText: r,
  max: a,
  unit: o,
  onChange: s,
  className: u,
  style: h,
  reduced: p,
  fill: $,
  onActive: q,
  active: k
}) {
  const I = pt(n / a, p, k), f = L(I, (i) => `${i * 100}%`), S = Vt((i) => s(i * a), q);
  return /* @__PURE__ */ l("div", { className: `${c.slider} ${u}`, style: h, ...S, children: /* @__PURE__ */ l(
    T.div,
    {
      className: c.sliderThumb,
      role: "slider",
      tabIndex: 0,
      "aria-label": e,
      "aria-valuemin": 0,
      "aria-valuemax": a,
      "aria-valuenow": Math.round(n),
      "aria-valuetext": r,
      style: { left: f, "--thumb-fill": $ },
      "data-active": k || void 0,
      onKeyDown: (i) => {
        if (At(i)) return;
        if (i.key === "Home" || i.key === "End") {
          i.preventDefault(), s(i.key === "Home" ? 0 : a);
          return;
        }
        const U = Zt(i, "x");
        U && (i.preventDefault(), s(m(n + U[0] * o, 0, a)));
      }
    }
  ) });
}
function St({ color: e, className: n }) {
  return /* @__PURE__ */ l("span", { className: `${c.chip} ${n ?? ""}`, children: /* @__PURE__ */ l("span", { style: { background: e } }) });
}
let Sa = 0;
const Aa = () => `swatch-${Date.now().toString(36)}-${Sa++}`;
function Oa({
  value: e,
  defaultValue: n = "#2F6BFF",
  onValueChange: r,
  background: a = "#FFFFFF",
  label: o = "Color",
  swatches: s,
  defaultSwatches: u,
  onSwatchesChange: h,
  maxSwatches: p = 7,
  defaultFormat: $ = "hex",
  className: q
}) {
  const k = Me().replace(/[^a-zA-Z0-9-]/g, ""), I = ja(), f = Ne() && I, S = Na(), [i, U] = v(
    () => K(e ?? n) ?? { h: 220, s: 0.8, v: 1, a: 1 }
  ), [Jt, Qt] = v(e);
  if (e !== void 0 && e !== Jt && (Qt(e), e.toUpperCase() !== dt(i))) {
    const t = K(e, i.h);
    t && U(t);
  }
  const [te, ee] = v(
    u ?? []
  ), _ = s ?? te, [w, Dt] = v(!1), [G, mt] = v(!1), [X, ae] = v($), [at, E] = v(null), [nt, C] = v(!1), [y, bt] = v(null), [Y, gt] = v(null), [Tt, rt] = v(null), _t = D(null), wt = D(null), Ct = D(null), Ft = D(null), Rt = D(null), B = D(/* @__PURE__ */ new Map()), yt = D(!1), Ht = N(0), ot = D(!1), F = dt(i), W = et(i), st = `rgb(${M(W.r)} ${M(W.g)} ${M(W.b)} / ${P(i.a, 3)})`, ne = `rgb(${M(W.r)} ${M(W.g)} ${M(W.b)})`, Lt = `hsl(${i.h} 100% 50%)`, Pt = K(a), xt = ka(i, Pt ? et(Pt) : { r: 1, g: 1, b: 1 }), It = Ut(i, X);
  function R(t) {
    U(t);
    const d = dt(t);
    d !== F && r?.(d);
  }
  function it(t) {
    s || ee(t), h?.(t);
  }
  const A = N(0), ct = N(0), g = {
    W: N(300),
    H: N(420),
    w: N(160),
    h: N(48),
    R: N(0)
  }, re = L(() => {
    const t = m(A.get()), d = g.h.get() / 2;
    return `inset(0px ${P((g.W.get() - g.w.get()) * (1 - t), 2)}px ${P((g.H.get() - g.h.get()) * (1 - t), 2)}px 0px round ${P(d + (g.R.get() - d) * t, 2)}px)`;
  }), Et = L(A, [0.35, 0.9], [0, 1]), oe = L(A, [0, 1], [-10, 0]);
  je(() => {
    if (!G) return;
    const t = Ct.current, d = wt.current;
    if (!t || !d) return;
    const b = () => {
      g.W.set(t.offsetWidth), g.H.set(t.offsetHeight), g.w.set(d.offsetWidth), g.h.set(d.offsetHeight), g.R.set(parseFloat(getComputedStyle(t).borderTopLeftRadius));
    };
    b();
    const V = new ResizeObserver(b);
    return V.observe(t), () => V.disconnect();
  }, [G, g.W, g.H, g.w, g.h, g.R]), J(() => {
    if (!G) return;
    if (f) {
      A.jump(w ? 1 : A.get());
      const d = ht(ct, w ? 1 : 0, {
        duration: Z.fast,
        ease: [...vt.standard]
      });
      return d.then(() => {
        ot.current || (A.jump(0), mt(!1));
      }), () => d.stop();
    }
    ct.jump(1);
    const t = ht(
      A,
      w ? 1 : 0,
      w ? ga : _a
    );
    return w || t.then(() => {
      ot.current || mt(!1);
    }), () => t.stop();
  }, [ct, w, A, f, G]), J(() => {
    w && requestAnimationFrame(
      () => Ft.current?.focus({ preventScroll: !0 })
    );
  }, [w]);
  function se() {
    ot.current = !0, mt(!0), Dt(!0);
  }
  function $t(t = !0) {
    ot.current = !1, Dt(!1), E(null), C(!1), t && wt.current?.focus({ preventScroll: !0 });
  }
  ke(w, _t, (t) => $t(t && !!_t.current?.contains(document.activeElement)));
  const ie = pt(i.s, f, Y === "area"), ce = pt(1 - i.v, f, Y === "area"), le = L(ie, (t) => `${t * 100}%`), ue = L(ce, (t) => `${t * 100}%`), he = Vt(
    (t, d) => R({ ...i, s: t, v: 1 - d }),
    (t) => gt(t ? "area" : null)
  );
  J(() => {
    if (!y || y.phase === 1) return;
    const t = requestAnimationFrame(
      () => bt(
        (d) => d && d.id === y.id ? { ...d, phase: 1 } : d
      )
    );
    return () => cancelAnimationFrame(t);
  }, [y]), J(() => {
    if (!y || y.phase === 0) return;
    const t = window.setTimeout(
      () => bt((d) => d?.id === y.id ? null : d),
      620
    );
    return () => window.clearTimeout(t);
  }, [y]);
  function de() {
    const t = jt[(jt.indexOf(X) + 1) % jt.length];
    ae(t), E(null), C(!1), f || bt({
      id: Date.now(),
      from: It,
      to: Ut(i, t),
      phase: 0
    });
  }
  function Bt() {
    if (at === null) return !0;
    const t = K(at, i.h);
    return t ? (R(t), E(null), C(!1), !0) : (C(!0), f || ht(Ht, [0, -5, 4, -2, 0], {
      duration: 0.32,
      ease: [...vt.standard]
    }), !1);
  }
  function pe() {
    if (!S) return;
    const t = window.EyeDropper;
    new t().open().then((d) => {
      const b = K(d.sRGBHex, i.h);
      b && R({ ...b, a: i.a });
    }).catch(() => {
    });
  }
  function fe() {
    const t = { id: Aa(), color: F };
    it([t, ..._].slice(0, p)), rt(t.id);
  }
  function me(t, d) {
    const b = _[d], V = $e(t.currentTarget) ? -1 : 1, lt = t.key === "ArrowRight" ? V : t.key === "ArrowLeft" ? -V : 0;
    if (t.key === "Delete" || t.key === "Backspace") {
      t.preventDefault();
      const j = _.filter((ye) => ye.id !== b.id);
      it(j);
      const H = j[Math.min(d, j.length - 1)];
      rt(H?.id ?? null), requestAnimationFrame(
        () => H ? B.current.get(H.id)?.focus({ preventScroll: !0 }) : Rt.current?.focus({ preventScroll: !0 })
      );
      return;
    }
    if (t.key === "ArrowUp" || t.key === "ArrowDown") {
      ve(t, _.flatMap((j) => B.current.get(j.id) ?? []));
      return;
    }
    if (!lt && t.key !== "Home" && t.key !== "End") return;
    if (t.preventDefault(), lt && t.altKey) {
      const j = d + lt;
      if (j < 0 || j >= _.length) return;
      const H = [..._];
      H.splice(d, 1), H.splice(j, 0, b), it(H), requestAnimationFrame(
        () => B.current.get(b.id)?.focus({ preventScroll: !0 })
      );
      return;
    }
    const Ot = t.key === "Home" ? 0 : t.key === "End" ? _.length - 1 : (d + lt + _.length) % _.length;
    rt(_[Ot].id), B.current.get(_[Ot].id)?.focus({ preventScroll: !0 });
  }
  const be = pt(xt, f), ge = L(be, (t) => t.toFixed(2)), O = Ma(xt), Wt = f ? { opacity: 0 } : { opacity: 0, y: "0.3em", filter: `blur(${fa.subtle}px)` }, _e = _.some((t) => t.id === Tt) ? Tt : _[0]?.id, we = {
    "--picker-color": st,
    "--picker-opaque": ne,
    "--picker-hue": Lt,
    "--picker-bg": a
  };
  return /* @__PURE__ */ x(
    "div",
    {
      ref: _t,
      className: [c.root, q].filter(Boolean).join(" "),
      style: we,
      children: [
        /* @__PURE__ */ x(
          "button",
          {
            ref: wt,
            type: "button",
            className: c.trigger,
            "aria-haspopup": "dialog",
            "aria-expanded": w,
            "aria-controls": w ? `${k}-panel` : void 0,
            onClick: () => w ? $t() : se(),
            children: [
              /* @__PURE__ */ l(St, { color: st }),
              /* @__PURE__ */ x("span", { className: c.triggerText, children: [
                /* @__PURE__ */ l("span", { className: c.name, children: o }),
                /* @__PURE__ */ l("span", { className: c.hex, children: F })
              ] })
            ]
          }
        ),
        G && /* @__PURE__ */ l("div", { className: c.float, "data-open": w || void 0, children: /* @__PURE__ */ x(
          T.div,
          {
            ref: Ct,
            id: `${k}-panel`,
            role: "dialog",
            "aria-label": `${o} color`,
            className: c.panel,
            inert: !w,
            style: { clipPath: re, opacity: ct },
            children: [
              /* @__PURE__ */ x("div", { className: c.head, children: [
                /* @__PURE__ */ l(St, { color: st }),
                /* @__PURE__ */ x("span", { className: c.triggerText, children: [
                  /* @__PURE__ */ l("span", { className: c.name, children: o }),
                  /* @__PURE__ */ l("span", { className: c.hex, children: F })
                ] }),
                /* @__PURE__ */ x(
                  T.span,
                  {
                    className: c.headActions,
                    style: { opacity: Et },
                    children: [
                      S && /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: c.iconButton,
                          "aria-label": "Pick a color from the screen",
                          onClick: pe,
                          children: /* @__PURE__ */ l(Se, { size: 18, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: c.iconButton,
                          "aria-label": "Done",
                          onClick: () => $t(),
                          children: /* @__PURE__ */ l(Ae, { size: 18, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
                        }
                      )
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ x(
                T.div,
                {
                  className: c.body,
                  style: { opacity: Et, y: oe },
                  children: [
                    /* @__PURE__ */ l(
                      "div",
                      {
                        className: c.area,
                        "data-active": Y === "area" || void 0,
                        ...he,
                        children: /* @__PURE__ */ l(
                          T.div,
                          {
                            ref: Ft,
                            className: c.areaThumb,
                            role: "slider",
                            tabIndex: 0,
                            "aria-roledescription": "2D slider",
                            "aria-label": "Saturation and brightness",
                            "aria-valuemin": 0,
                            "aria-valuemax": 100,
                            "aria-valuenow": Math.round(i.s * 100),
                            "aria-valuetext": `Saturation ${Math.round(i.s * 100)}%, brightness ${Math.round(i.v * 100)}%`,
                            style: { left: le, top: ue },
                            onKeyDown: (t) => {
                              if (At(t)) return;
                              const d = Zt(t, "both");
                              d && (t.preventDefault(), R({
                                ...i,
                                s: m(i.s + d[0] / 100),
                                v: m(i.v + d[1] / 100)
                              }));
                            }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ l(
                      Gt,
                      {
                        label: "Hue",
                        value: i.h,
                        valueText: `${Math.round(i.h)} degrees`,
                        max: 360,
                        unit: 1,
                        className: c.hue,
                        reduced: f,
                        fill: Lt,
                        onChange: (t) => R({ ...i, h: m(t, 0, 359.9) }),
                        active: Y === "hue",
                        onActive: (t) => gt(t ? "hue" : null)
                      }
                    ),
                    /* @__PURE__ */ l(
                      Gt,
                      {
                        label: "Opacity",
                        value: i.a * 100,
                        valueText: `${Math.round(i.a * 100)}%`,
                        max: 100,
                        unit: 1,
                        className: c.alpha,
                        reduced: f,
                        fill: st,
                        onChange: (t) => R({ ...i, a: m(t / 100) }),
                        active: Y === "alpha",
                        onActive: (t) => gt(t ? "alpha" : null)
                      }
                    ),
                    /* @__PURE__ */ x(
                      T.div,
                      {
                        className: c.field,
                        "data-invalid": nt || void 0,
                        style: { x: Ht },
                        children: [
                          /* @__PURE__ */ l(
                            "button",
                            {
                              type: "button",
                              className: c.format,
                              onClick: de,
                              "aria-label": `Format: ${Nt[X]}. Switch format`,
                              children: /* @__PURE__ */ l(qt, { children: Nt[X] })
                            }
                          ),
                          /* @__PURE__ */ x("span", { className: c.inputWrap, children: [
                            /* @__PURE__ */ l(
                              "input",
                              {
                                ref: Rt,
                                className: c.input,
                                value: at ?? It,
                                spellCheck: !1,
                                autoComplete: "off",
                                "aria-label": `${o} in ${Nt[X]}`,
                                "aria-invalid": nt || void 0,
                                "aria-describedby": nt ? `${k}-error` : void 0,
                                "data-morphing": y ? "" : void 0,
                                onChange: (t) => {
                                  E(t.target.value), C(!1);
                                },
                                onKeyDown: (t) => {
                                  At(t) || (t.key === "Enter" && (t.preventDefault(), Bt() && t.currentTarget.select()), t.key === "Escape" && at !== null && (t.stopPropagation(), t.nativeEvent.stopImmediatePropagation(), E(null), C(!1)));
                                },
                                onBlur: () => {
                                  Bt() || (E(null), C(!1));
                                }
                              }
                            ),
                            y && /* @__PURE__ */ l("span", { className: c.morph, "aria-hidden": "true", children: /* @__PURE__ */ l(qt, { children: y.phase === 0 ? y.from : y.to }) })
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ l(
                      "p",
                      {
                        id: `${k}-error`,
                        className: c.error,
                        "aria-live": "polite",
                        children: nt ? "Enter a hex, RGB, HSL, or OKLCH color" : ""
                      }
                    ),
                    /* @__PURE__ */ x("div", { className: c.contrast, children: [
                      /* @__PURE__ */ l("span", { className: c.sample, "aria-hidden": "true", children: "Aa" }),
                      /* @__PURE__ */ x("span", { className: c.ratio, children: [
                        /* @__PURE__ */ l(T.span, { children: ge }),
                        ":1"
                      ] }),
                      /* @__PURE__ */ l("span", { className: c.against, children: "against background" }),
                      /* @__PURE__ */ l(
                        "span",
                        {
                          className: c.grade,
                          "data-grade": O === "Fails" ? "fail" : O === "AA large" ? "large" : "pass",
                          children: /* @__PURE__ */ l(Kt, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ l(
                            T.span,
                            {
                              initial: Wt,
                              animate: { opacity: 1, y: "0em", filter: "blur(0px)" },
                              exit: {
                                ...Wt,
                                transition: { duration: Z.instant }
                              },
                              transition: f ? { duration: Z.instant } : {
                                duration: Z.standard,
                                ease: [...vt.enter]
                              },
                              children: O
                            },
                            O
                          ) })
                        }
                      ),
                      /* @__PURE__ */ l(
                        "span",
                        {
                          className: c.srOnly,
                          children: `Contrast ${xt.toFixed(2)} to 1, ${O === "Fails" ? "fails" : `passes ${O}`}`
                        }
                      )
                    ] }),
                    /* @__PURE__ */ x("div", { className: c.swatches, children: [
                      /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: c.add,
                          onClick: fe,
                          "aria-label": `Save ${F}`,
                          children: /* @__PURE__ */ l(De, { size: 16, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ l(
                        zt.Group,
                        {
                          as: "div",
                          axis: "x",
                          values: _,
                          onReorder: it,
                          className: c.swatchList,
                          role: "listbox",
                          "aria-label": "Saved colors",
                          "aria-orientation": "horizontal",
                          children: /* @__PURE__ */ l(Kt, { initial: !1, children: _.map((t, d) => /* @__PURE__ */ l(
                            zt.Item,
                            {
                              value: t,
                              as: "div",
                              className: c.swatchSlot,
                              dragElastic: 0.12,
                              tabIndex: void 0,
                              initial: f ? { opacity: 0 } : { opacity: 0, scale: 0.4 },
                              animate: { opacity: 1, scale: 1 },
                              exit: f ? { opacity: 0 } : {
                                opacity: 0,
                                scale: 0.4,
                                transition: { duration: Z.fast }
                              },
                              transition: f ? wa : { ...tt.snappy, layout: tt.smooth },
                              whileDrag: f ? void 0 : { scale: 1.15, zIndex: 2 },
                              onDragStart: () => {
                                yt.current = !0;
                              },
                              onDragEnd: () => requestAnimationFrame(() => {
                                yt.current = !1;
                              }),
                              children: /* @__PURE__ */ l(
                                "button",
                                {
                                  ref: (b) => {
                                    b ? B.current.set(t.id, b) : B.current.delete(t.id);
                                  },
                                  type: "button",
                                  role: "option",
                                  "aria-selected": t.color.toUpperCase() === F,
                                  className: c.swatch,
                                  "data-current": t.color.toUpperCase() === F || void 0,
                                  "aria-label": `${t.color}. Alt and arrow keys to move, Delete to remove`,
                                  tabIndex: t.id === _e ? 0 : -1,
                                  onFocus: () => rt(t.id),
                                  onKeyDown: (b) => me(b, d),
                                  onClick: () => {
                                    if (yt.current) return;
                                    const b = K(t.color, i.h);
                                    b && R(b);
                                  },
                                  children: /* @__PURE__ */ l(
                                    St,
                                    {
                                      color: t.color,
                                      className: c.swatchChip
                                    }
                                  )
                                }
                              )
                            },
                            t.id
                          )) })
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
export {
  Oa as ColorPicker,
  Oa as default,
  K as parseColor,
  dt as toHex
};
