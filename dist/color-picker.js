import "./color-picker.css";
import "./pui-foundation.css";
import { jsxs as y, jsx as l } from "react/jsx-runtime";
import { u as ye } from "./chunks/use-drag-DxpD1QCo.js";
import { isComposing as Dt, isRTL as xe } from "@ui-sdk/core";
import { f as $e } from "./chunks/keyboard-CWo-RCLL.js";
import { u as Me } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { useId as ke, useState as $, useRef as T, useLayoutEffect as Ne, useEffect as J, useSyncExternalStore as Xt } from "react";
import { u as Se } from "./chunks/use-reduced-motion-D6botKIT.js";
import { useMotionValue as S, useTransform as P, animate as ht, motion as C, AnimatePresence as zt, Reorder as jt } from "motion/react";
import { Pipette as Ae, Check as De, Plus as Te } from "lucide-react";
import { TextMorph as qt } from "./text-morph.js";
import { m as Ce } from "./chunks/motion-tokens-BnCD0Kfo.js";
/* empty css                               */
const Fe = "_root_auevm_5", Re = "_trigger_auevm_20", He = "_head_auevm_20", Le = "_triggerText_auevm_42", Pe = "_name_auevm_43", Ee = "_hex_auevm_45", Be = "_chip_auevm_48", Ie = "_float_auevm_62", We = "_panel_auevm_69", Oe = "_headActions_auevm_72", Ke = "_iconButton_auevm_73", ze = "_add_auevm_77", je = "_body_auevm_79", qe = "_area_auevm_82", Ue = "_areaThumb_auevm_87", Ge = "_sliderThumb_auevm_87", Xe = "_slider_auevm_87", Ye = "_hue_auevm_102", Ve = "_alpha_auevm_103", Ze = "_field_auevm_105", Je = "_format_auevm_107", Qe = "_inputWrap_auevm_111", ta = "_input_auevm_111", ea = "_morph_auevm_112", aa = "_error_auevm_117", na = "_contrast_auevm_120", ra = "_sample_auevm_121", sa = "_ratio_auevm_122", oa = "_against_auevm_123", ia = "_grade_auevm_124", ca = "_swatches_auevm_130", la = "_swatchList_auevm_135", ua = "_swatchSlot_auevm_136", ha = "_swatch_auevm_130", da = "_swatchChip_auevm_138", pa = "_srOnly_auevm_142", c = {
  root: Fe,
  trigger: Re,
  head: He,
  triggerText: Le,
  name: Pe,
  hex: Ee,
  chip: Be,
  float: Ie,
  panel: We,
  headActions: Oe,
  iconButton: Ke,
  add: ze,
  body: je,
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
  ratio: sa,
  against: oa,
  grade: ia,
  swatches: ca,
  swatchList: la,
  swatchSlot: ua,
  swatch: ha,
  swatchChip: da,
  srOnly: pa
}, { spring: tt, duration: Z, ease: $t, blur: ma } = Ce, f = (e, n = 0, r = 1) => Math.min(r, Math.max(n, e)), E = (e, n = 0) => {
  const r = 10 ** n;
  return Math.round(e * r) / r;
}, mt = (e, n) => {
  const r = 2 * Math.PI / (e * 1.2);
  return {
    type: "spring",
    stiffness: r * r,
    damping: 2 * (1 - n) * r,
    mass: 1,
    restDelta: 5e-4,
    restSpeed: 5e-3
  };
}, fa = mt(tt.snappy.visualDuration, 0), ga = mt(0.1, 0), _a = mt(tt.morph.visualDuration, 0), ba = mt(tt.snappy.visualDuration, 0), va = { duration: 0 };
function et({ h: e, s: n, v: r, a }) {
  const s = (o) => {
    const u = (o + e / 60) % 6;
    return r - r * n * Math.max(0, Math.min(u, 4 - u, 1));
  };
  return { r: s(5), g: s(3), b: s(1), a };
}
function Q({ r: e, g: n, b: r, a }, s = 0) {
  const o = Math.max(e, n, r), u = Math.min(e, n, r), h = o - u;
  let p = s;
  return h > 1e-6 && (o === e ? p = 60 * ((n - r) / h % 6) : o === n ? p = 60 * ((r - e) / h + 2) : p = 60 * ((e - n) / h + 4), p < 0 && (p += 360)), { h: p, s: o === 0 ? 0 : h / o, v: o, a };
}
function wa(e, n, r, a) {
  const s = (h) => (h + e / 30) % 12, o = n * Math.min(r, 1 - r), u = (h) => r - o * Math.max(-1, Math.min(s(h) - 3, 9 - s(h), 1));
  return { r: u(0), g: u(8), b: u(4), a };
}
function ya({ r: e, g: n, b: r }, a) {
  const s = Math.max(e, n, r), o = Math.min(e, n, r), u = (s + o) / 2, h = s - o, p = h < 1e-6 ? 0 : h / (1 - Math.abs(2 * u - 1));
  return { h: h < 1e-6 ? a : Q({ r: e, g: n, b: r, a: 1 }).h, s: p, l: u };
}
const j = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4, Mt = (e) => e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
function xa({ r: e, g: n, b: r }, a) {
  const s = j(e), o = j(n), u = j(r), h = Math.cbrt(
    0.4122214708 * s + 0.5363325363 * o + 0.0514459929 * u
  ), p = Math.cbrt(
    0.2119034982 * s + 0.6806995451 * o + 0.1073969566 * u
  ), x = Math.cbrt(
    0.0883024619 * s + 0.2817188376 * o + 0.6299787005 * u
  ), q = 0.2104542553 * h + 0.793617785 * p - 0.0040720468 * x, M = 1.9779984951 * h - 2.428592205 * p + 0.4505937099 * x, B = 0.0259040371 * h + 0.7827717662 * p - 0.808675766 * x, m = Math.hypot(M, B);
  let A = Math.atan2(B, M) * 180 / Math.PI;
  return A < 0 && (A += 360), { l: q, c: m, h: m < 5e-4 ? a : A };
}
function $a(e, n, r, a) {
  const s = n * Math.cos(r * Math.PI / 180), o = n * Math.sin(r * Math.PI / 180), u = (e + 0.3963377774 * s + 0.2158037573 * o) ** 3, h = (e - 0.1055613458 * s - 0.0638541728 * o) ** 3, p = (e - 0.0894841775 * s - 1.291485548 * o) ** 3;
  return {
    r: f(
      Mt(4.0767416621 * u - 3.3077115913 * h + 0.2309699292 * p)
    ),
    g: f(
      Mt(-1.2684380046 * u + 2.6097574011 * h - 0.3413193965 * p)
    ),
    b: f(
      Mt(-0.0041960863 * u - 0.7034186147 * h + 1.707614701 * p)
    ),
    a
  };
}
const k = (e) => Math.round(f(e) * 255), ut = (e) => k(e).toString(16).padStart(2, "0").toUpperCase();
function dt(e) {
  const { r: n, g: r, b: a, a: s } = et(e);
  return `#${ut(n)}${ut(r)}${ut(a)}${s < 0.999 ? ut(s) : ""}`;
}
function Ut(e, n) {
  const r = et(e), a = e.a < 0.999 ? ` / ${Math.round(e.a * 100)}%` : "";
  if (n === "hex") return dt(e);
  if (n === "rgb")
    return `rgb(${k(r.r)} ${k(r.g)} ${k(r.b)}${a})`;
  if (n === "hsl") {
    const { h, s: p, l: x } = ya(r, e.h);
    return `hsl(${Math.round(h) % 360} ${Math.round(p * 100)}% ${Math.round(x * 100)}%${a})`;
  }
  const { l: s, c: o, h: u } = xa(r, e.h);
  return `oklch(${E(s * 100, 1)}% ${E(o, 3)} ${E(u, 1) % 360}${a})`;
}
const kt = (e) => e === void 0 ? 1 : e.endsWith("%") ? f(parseFloat(e) / 100) : f(parseFloat(e));
function z(e, n = 0) {
  const r = e.trim().toLowerCase();
  let a = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(r);
  if (a) {
    let s = a[1];
    s.length <= 4 && (s = s.split("").map((u) => u + u).join(""));
    const o = (u) => parseInt(s.slice(u, u + 2), 16) / 255;
    return Q(
      { r: o(0), g: o(2), b: o(4), a: s.length === 8 ? o(6) : 1 },
      n
    );
  }
  if (a = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[/,]\s*([\d.]+%?))?\s*\)$/.exec(
    r
  ), a)
    return Q(
      {
        r: f(+a[1] / 255),
        g: f(+a[2] / 255),
        b: f(+a[3] / 255),
        a: kt(a[4])
      },
      n
    );
  if (a = /^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%?[\s,]+([\d.]+)%?(?:\s*[/,]\s*([\d.]+%?))?\s*\)$/.exec(
    r
  ), a) {
    const s = +a[1] % 360;
    return { ...Q(
      wa(
        s,
        f(+a[2] / 100),
        f(+a[3] / 100),
        kt(a[4])
      ),
      s
    ), h: s };
  }
  if (a = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(
    r
  ), a) {
    const s = a[2] ? +a[1] / 100 : +a[1];
    return Q(
      $a(f(s), +a[3], +a[4], kt(a[5])),
      n
    );
  }
  return null;
}
function Ma(e, n) {
  const r = et(e), a = (h, p) => h * r.a + p * (1 - r.a), s = (h, p, x) => 0.2126 * j(h) + 0.7152 * j(p) + 0.0722 * j(x), o = s(
    a(r.r, n.r),
    a(r.g, n.g),
    a(r.b, n.b)
  ), u = s(n.r, n.g, n.b);
  return (Math.max(o, u) + 0.05) / (Math.min(o, u) + 0.05);
}
const ka = (e) => e >= 7 ? "AAA" : e >= 4.5 ? "AA" : e >= 3 ? "AA large" : "Fails", Nt = ["hex", "rgb", "hsl", "oklch"], St = {
  hex: "Hex",
  rgb: "RGB",
  hsl: "HSL",
  oklch: "OKLCH"
}, Yt = () => () => {
};
function Na() {
  return Xt(
    Yt,
    () => !0,
    () => !1
  );
}
function Sa() {
  return Xt(
    Yt,
    () => "EyeDropper" in window,
    () => !1
  );
}
function pt(e, n, r = !1) {
  const a = S(e);
  return J(() => {
    if (n) {
      a.jump(e);
      return;
    }
    const s = ht(
      a,
      e,
      r ? ga : fa
    );
    return () => s.stop();
  }, [r, n, e, a]), a;
}
function Vt(e, n) {
  const r = ye();
  return {
    onPointerDown(a) {
      if (a.button !== 0 || !a.isPrimary) return;
      const s = a.currentTarget, o = (u, h) => {
        const p = s.getBoundingClientRect();
        e(f((u - p.left) / p.width), f((h - p.top) / p.height));
      };
      n(!0), o(a.clientX, a.clientY), r(a, {
        onMove: ({ x: u, y: h }) => o(u, h),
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
  unit: s,
  onChange: o,
  className: u,
  style: h,
  reduced: p,
  fill: x,
  onActive: q,
  active: M
}) {
  const B = pt(n / a, p, M), m = P(B, (i) => `${i * 100}%`), A = Vt((i) => o(i * a), q);
  return /* @__PURE__ */ l("div", { className: `${c.slider} ${u}`, style: h, ...A, children: /* @__PURE__ */ l(
    C.div,
    {
      className: c.sliderThumb,
      role: "slider",
      tabIndex: 0,
      "aria-label": e,
      "aria-valuemin": 0,
      "aria-valuemax": a,
      "aria-valuenow": Math.round(n),
      "aria-valuetext": r,
      style: { left: m, "--thumb-fill": x },
      "data-active": M || void 0,
      onKeyDown: (i) => {
        if (Dt(i)) return;
        if (i.key === "Home" || i.key === "End") {
          i.preventDefault(), o(i.key === "Home" ? 0 : a);
          return;
        }
        const U = Zt(i, "x");
        U && (i.preventDefault(), o(f(n + U[0] * s, 0, a)));
      }
    }
  ) });
}
function At({ color: e, className: n }) {
  return /* @__PURE__ */ l("span", { className: `${c.chip} ${n ?? ""}`, children: /* @__PURE__ */ l("span", { style: { background: e } }) });
}
let Aa = 0;
const Da = () => `swatch-${Date.now().toString(36)}-${Aa++}`;
function Ka({
  value: e,
  defaultValue: n = "#2F6BFF",
  onValueChange: r,
  background: a = "#FFFFFF",
  label: s = "Color",
  swatches: o,
  defaultSwatches: u,
  onSwatchesChange: h,
  maxSwatches: p = 7,
  defaultFormat: x = "hex",
  className: q
}) {
  const M = ke().replace(/[^a-zA-Z0-9-]/g, ""), B = Na(), m = Se() && B, A = Sa(), [i, U] = $(
    () => z(e ?? n) ?? { h: 220, s: 0.8, v: 1, a: 1 }
  ), [Jt, Qt] = $(e);
  if (e !== void 0 && e !== Jt && (Qt(e), e.toUpperCase() !== dt(i))) {
    const t = z(e, i.h);
    t && U(t);
  }
  const [te, ee] = $(
    u ?? []
  ), b = o ?? te, [v, Tt] = $(!1), [G, ft] = $(!1), [X, ae] = $(x), [at, I] = $(null), [nt, F] = $(!1), [w, gt] = $(null), [Y, _t] = $(null), [Ct, rt] = $(null), bt = T(null), vt = T(null), Ft = T(null), Rt = T(null), Ht = T(null), W = T(/* @__PURE__ */ new Map()), wt = T(!1), Lt = S(0), st = T(!1), R = dt(i), O = et(i), ot = `rgb(${k(O.r)} ${k(O.g)} ${k(O.b)} / ${E(i.a, 3)})`, ne = `rgb(${k(O.r)} ${k(O.g)} ${k(O.b)})`, Pt = `hsl(${i.h} 100% 50%)`, Et = z(a), yt = Ma(i, Et ? et(Et) : { r: 1, g: 1, b: 1 }), Bt = Ut(i, X);
  function H(t) {
    U(t);
    const d = dt(t);
    d !== R && r?.(d);
  }
  function it(t) {
    o || ee(t), h?.(t);
  }
  const D = S(0), ct = S(0), _ = {
    W: S(300),
    H: S(420),
    w: S(160),
    h: S(48),
    R: S(0)
  }, re = P(() => {
    const t = f(D.get()), d = _.h.get() / 2;
    return `inset(0px ${E((_.W.get() - _.w.get()) * (1 - t), 2)}px ${E((_.H.get() - _.h.get()) * (1 - t), 2)}px 0px round ${E(d + (_.R.get() - d) * t, 2)}px)`;
  }), It = P(D, [0.35, 0.9], [0, 1]), se = P(D, [0, 1], [-10, 0]);
  Ne(() => {
    if (!G) return;
    const t = Ft.current, d = vt.current;
    if (!t || !d) return;
    const g = () => {
      _.W.set(t.offsetWidth), _.H.set(t.offsetHeight), _.w.set(d.offsetWidth), _.h.set(d.offsetHeight), _.R.set(parseFloat(getComputedStyle(t).borderTopLeftRadius));
    };
    g();
    const V = new ResizeObserver(g);
    return V.observe(t), () => V.disconnect();
  }, [G, _.W, _.H, _.w, _.h, _.R]), J(() => {
    if (!G) return;
    if (m) {
      D.jump(v ? 1 : D.get());
      const d = ht(ct, v ? 1 : 0, {
        duration: Z.fast,
        ease: [...$t.standard]
      });
      return d.then(() => {
        st.current || (D.jump(0), ft(!1));
      }), () => d.stop();
    }
    ct.jump(1);
    const t = ht(
      D,
      v ? 1 : 0,
      v ? _a : ba
    );
    return v || t.then(() => {
      st.current || ft(!1);
    }), () => t.stop();
  }, [ct, v, D, m, G]), J(() => {
    v && requestAnimationFrame(
      () => Rt.current?.focus({ preventScroll: !0 })
    );
  }, [v]);
  function oe() {
    st.current = !0, ft(!0), Tt(!0);
  }
  function xt(t = !0) {
    st.current = !1, Tt(!1), I(null), F(!1), t && vt.current?.focus({ preventScroll: !0 });
  }
  Me(v, bt, (t) => xt(t && !!bt.current?.contains(document.activeElement)));
  const ie = pt(i.s, m, Y === "area"), ce = pt(1 - i.v, m, Y === "area"), le = P(ie, (t) => `${t * 100}%`), ue = P(ce, (t) => `${t * 100}%`), he = Vt(
    (t, d) => H({ ...i, s: t, v: 1 - d }),
    (t) => _t(t ? "area" : null)
  );
  J(() => {
    if (!w || w.phase === 1) return;
    const t = requestAnimationFrame(
      () => gt(
        (d) => d && d.id === w.id ? { ...d, phase: 1 } : d
      )
    );
    return () => cancelAnimationFrame(t);
  }, [w]), J(() => {
    if (!w || w.phase === 0) return;
    const t = window.setTimeout(
      () => gt((d) => d?.id === w.id ? null : d),
      620
    );
    return () => window.clearTimeout(t);
  }, [w]);
  function de() {
    const t = Nt[(Nt.indexOf(X) + 1) % Nt.length];
    ae(t), I(null), F(!1), m || gt({
      id: Date.now(),
      from: Bt,
      to: Ut(i, t),
      phase: 0
    });
  }
  function Wt() {
    if (at === null) return !0;
    const t = z(at, i.h);
    return t ? (H(t), I(null), F(!1), !0) : (F(!0), m || ht(Lt, [0, -5, 4, -2, 0], {
      duration: 0.32,
      ease: [...$t.standard]
    }), !1);
  }
  function pe() {
    if (!A) return;
    const t = window.EyeDropper;
    new t().open().then((d) => {
      const g = z(d.sRGBHex, i.h);
      g && H({ ...g, a: i.a });
    }).catch(() => {
    });
  }
  function me() {
    const t = { id: Da(), color: R };
    it([t, ...b].slice(0, p)), rt(t.id);
  }
  function fe(t, d) {
    const g = b[d], V = xe(t.currentTarget) ? -1 : 1, lt = t.key === "ArrowRight" ? V : t.key === "ArrowLeft" ? -V : 0;
    if (t.key === "Delete" || t.key === "Backspace") {
      t.preventDefault();
      const N = b.filter((we) => we.id !== g.id);
      it(N);
      const L = N[Math.min(d, N.length - 1)];
      rt(L?.id ?? null), requestAnimationFrame(
        () => L ? W.current.get(L.id)?.focus({ preventScroll: !0 }) : Ht.current?.focus({ preventScroll: !0 })
      );
      return;
    }
    if (t.key === "ArrowUp" || t.key === "ArrowDown") {
      $e(t, b.flatMap((N) => W.current.get(N.id) ?? []));
      return;
    }
    if (!lt && t.key !== "Home" && t.key !== "End") return;
    if (t.preventDefault(), lt && t.altKey) {
      const N = d + lt;
      if (N < 0 || N >= b.length) return;
      const L = [...b];
      L.splice(d, 1), L.splice(N, 0, g), it(L), requestAnimationFrame(
        () => W.current.get(g.id)?.focus({ preventScroll: !0 })
      );
      return;
    }
    const Kt = t.key === "Home" ? 0 : t.key === "End" ? b.length - 1 : (d + lt + b.length) % b.length;
    rt(b[Kt].id), W.current.get(b[Kt].id)?.focus({ preventScroll: !0 });
  }
  const ge = pt(yt, m), _e = P(ge, (t) => t.toFixed(2)), K = ka(yt), Ot = m ? { opacity: 0 } : { opacity: 0, y: "0.3em", filter: `blur(${ma.subtle}px)` }, be = b.some((t) => t.id === Ct) ? Ct : b[0]?.id, ve = {
    "--picker-color": ot,
    "--picker-opaque": ne,
    "--picker-hue": Pt,
    "--picker-bg": a
  };
  return /* @__PURE__ */ y(
    "div",
    {
      ref: bt,
      className: [c.root, q].filter(Boolean).join(" "),
      style: ve,
      children: [
        /* @__PURE__ */ y(
          "button",
          {
            ref: vt,
            type: "button",
            className: c.trigger,
            "aria-haspopup": "dialog",
            "aria-expanded": v,
            "aria-controls": v ? `${M}-panel` : void 0,
            onClick: () => v ? xt() : oe(),
            children: [
              /* @__PURE__ */ l(At, { color: ot }),
              /* @__PURE__ */ y("span", { className: c.triggerText, children: [
                /* @__PURE__ */ l("span", { className: c.name, children: s }),
                /* @__PURE__ */ l("span", { className: c.hex, children: R })
              ] })
            ]
          }
        ),
        G && /* @__PURE__ */ l("div", { className: c.float, "data-open": v || void 0, children: /* @__PURE__ */ y(
          C.div,
          {
            ref: Ft,
            id: `${M}-panel`,
            role: "dialog",
            "aria-label": `${s} color`,
            className: c.panel,
            inert: !v,
            style: { clipPath: re, opacity: ct },
            children: [
              /* @__PURE__ */ y("div", { className: c.head, children: [
                /* @__PURE__ */ l(At, { color: ot }),
                /* @__PURE__ */ y("span", { className: c.triggerText, children: [
                  /* @__PURE__ */ l("span", { className: c.name, children: s }),
                  /* @__PURE__ */ l("span", { className: c.hex, children: R })
                ] }),
                /* @__PURE__ */ y(
                  C.span,
                  {
                    className: c.headActions,
                    style: { opacity: It },
                    children: [
                      A && /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: c.iconButton,
                          "aria-label": "Pick a color from the screen",
                          onClick: pe,
                          children: /* @__PURE__ */ l(Ae, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: c.iconButton,
                          "aria-label": "Done",
                          onClick: () => xt(),
                          children: /* @__PURE__ */ l(De, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
                        }
                      )
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ y(
                C.div,
                {
                  className: c.body,
                  style: { opacity: It, y: se },
                  children: [
                    /* @__PURE__ */ l(
                      "div",
                      {
                        className: c.area,
                        "data-active": Y === "area" || void 0,
                        ...he,
                        children: /* @__PURE__ */ l(
                          C.div,
                          {
                            ref: Rt,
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
                              if (Dt(t)) return;
                              const d = Zt(t, "both");
                              d && (t.preventDefault(), H({
                                ...i,
                                s: f(i.s + d[0] / 100),
                                v: f(i.v + d[1] / 100)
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
                        reduced: m,
                        fill: Pt,
                        onChange: (t) => H({ ...i, h: f(t, 0, 359.9) }),
                        active: Y === "hue",
                        onActive: (t) => _t(t ? "hue" : null)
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
                        reduced: m,
                        fill: ot,
                        onChange: (t) => H({ ...i, a: f(t / 100) }),
                        active: Y === "alpha",
                        onActive: (t) => _t(t ? "alpha" : null)
                      }
                    ),
                    /* @__PURE__ */ y(
                      C.div,
                      {
                        className: c.field,
                        "data-invalid": nt || void 0,
                        style: { x: Lt },
                        children: [
                          /* @__PURE__ */ l(
                            "button",
                            {
                              type: "button",
                              className: c.format,
                              onClick: de,
                              "aria-label": `Format: ${St[X]}. Switch format`,
                              children: /* @__PURE__ */ l(qt, { children: St[X] })
                            }
                          ),
                          /* @__PURE__ */ y("span", { className: c.inputWrap, children: [
                            /* @__PURE__ */ l(
                              "input",
                              {
                                ref: Ht,
                                className: c.input,
                                value: at ?? Bt,
                                spellCheck: !1,
                                autoComplete: "off",
                                "aria-label": `${s} in ${St[X]}`,
                                "aria-invalid": nt || void 0,
                                "aria-describedby": nt ? `${M}-error` : void 0,
                                "data-morphing": w ? "" : void 0,
                                onChange: (t) => {
                                  I(t.target.value), F(!1);
                                },
                                onKeyDown: (t) => {
                                  Dt(t) || (t.key === "Enter" && (t.preventDefault(), Wt() && t.currentTarget.select()), t.key === "Escape" && at !== null && (t.stopPropagation(), t.nativeEvent.stopImmediatePropagation(), I(null), F(!1)));
                                },
                                onBlur: () => {
                                  Wt() || (I(null), F(!1));
                                }
                              }
                            ),
                            w && /* @__PURE__ */ l("span", { className: c.morph, "aria-hidden": "true", children: /* @__PURE__ */ l(qt, { children: w.phase === 0 ? w.from : w.to }) })
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ l(
                      "p",
                      {
                        id: `${M}-error`,
                        className: c.error,
                        "aria-live": "polite",
                        children: nt ? "Enter a hex, RGB, HSL, or OKLCH color" : ""
                      }
                    ),
                    /* @__PURE__ */ y("div", { className: c.contrast, children: [
                      /* @__PURE__ */ l("span", { className: c.sample, "aria-hidden": "true", children: "Aa" }),
                      /* @__PURE__ */ y("span", { className: c.ratio, children: [
                        /* @__PURE__ */ l(C.span, { children: _e }),
                        ":1"
                      ] }),
                      /* @__PURE__ */ l("span", { className: c.against, children: "against background" }),
                      /* @__PURE__ */ l(
                        "span",
                        {
                          className: c.grade,
                          "data-grade": K === "Fails" ? "fail" : K === "AA large" ? "large" : "pass",
                          children: /* @__PURE__ */ l(zt, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ l(
                            C.span,
                            {
                              initial: Ot,
                              animate: { opacity: 1, y: "0em", filter: "blur(0px)" },
                              exit: {
                                ...Ot,
                                transition: { duration: Z.instant }
                              },
                              transition: m ? { duration: Z.instant } : {
                                duration: Z.standard,
                                ease: [...$t.enter]
                              },
                              children: K
                            },
                            K
                          ) })
                        }
                      ),
                      /* @__PURE__ */ l(
                        "span",
                        {
                          className: c.srOnly,
                          children: `Contrast ${yt.toFixed(2)} to 1, ${K === "Fails" ? "fails" : `passes ${K}`}`
                        }
                      )
                    ] }),
                    /* @__PURE__ */ y("div", { className: c.swatches, children: [
                      /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: c.add,
                          onClick: me,
                          "aria-label": `Save ${R}`,
                          children: /* @__PURE__ */ l(Te, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ l(
                        jt.Group,
                        {
                          as: "div",
                          axis: "x",
                          values: b,
                          onReorder: it,
                          className: c.swatchList,
                          role: "listbox",
                          "aria-label": "Saved colors",
                          "aria-orientation": "horizontal",
                          children: /* @__PURE__ */ l(zt, { initial: !1, children: b.map((t, d) => /* @__PURE__ */ l(
                            jt.Item,
                            {
                              value: t,
                              as: "div",
                              className: c.swatchSlot,
                              dragElastic: 0.12,
                              tabIndex: void 0,
                              initial: m ? { opacity: 0 } : { opacity: 0, scale: 0.4 },
                              animate: { opacity: 1, scale: 1 },
                              exit: m ? { opacity: 0 } : {
                                opacity: 0,
                                scale: 0.4,
                                transition: { duration: Z.fast }
                              },
                              transition: m ? va : { ...tt.snappy, layout: tt.smooth },
                              whileDrag: m ? void 0 : { scale: 1.15, zIndex: 2 },
                              onDragStart: () => {
                                wt.current = !0;
                              },
                              onDragEnd: () => requestAnimationFrame(() => {
                                wt.current = !1;
                              }),
                              children: /* @__PURE__ */ l(
                                "button",
                                {
                                  ref: (g) => {
                                    g ? W.current.set(t.id, g) : W.current.delete(t.id);
                                  },
                                  type: "button",
                                  role: "option",
                                  "aria-selected": t.color.toUpperCase() === R,
                                  className: c.swatch,
                                  "data-current": t.color.toUpperCase() === R || void 0,
                                  "aria-label": `${t.color}. Alt and arrow keys to move, Delete to remove`,
                                  tabIndex: t.id === be ? 0 : -1,
                                  onFocus: () => rt(t.id),
                                  onKeyDown: (g) => fe(g, d),
                                  onClick: () => {
                                    if (wt.current) return;
                                    const g = z(t.color, i.h);
                                    g && H(g);
                                  },
                                  children: /* @__PURE__ */ l(
                                    At,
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
  Ka as ColorPicker,
  Ka as default,
  z as parseColor,
  dt as toHex
};
