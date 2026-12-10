import "./color-picker.css";
import { jsxs as y, jsx as l } from "react/jsx-runtime";
import { useId as ye, useState as v, useRef as N, useLayoutEffect as xe, useEffect as j, useEffectEvent as $e, useSyncExternalStore as Ut } from "react";
import { useReducedMotion as ve, useMotionValue as T, useTransform as L, animate as dt, motion as C, AnimatePresence as Ot, Reorder as Kt } from "motion/react";
import { Pipette as Me, Check as ke, Plus as Ne } from "lucide-react";
import { TextMorph as zt } from "./text-morph.js";
import { m as Se } from "./chunks/pui-foundation-BrmobllZ.js";
const Ae = "_root_1tm56_4", Te = "_trigger_1tm56_17", Ce = "_head_1tm56_17", De = "_triggerText_1tm56_22", Fe = "_name_1tm56_23", Ee = "_hex_1tm56_24", He = "_chip_1tm56_27", Pe = "_float_1tm56_31", Ie = "_panel_1tm56_35", Le = "_headActions_1tm56_38", Re = "_iconButton_1tm56_39", Be = "_body_1tm56_45", We = "_area_1tm56_48", Oe = "_areaThumb_1tm56_53", Ke = "_sliderThumb_1tm56_53", ze = "_slider_1tm56_53", je = "_hue_1tm56_66", qe = "_alpha_1tm56_67", Ue = "_field_1tm56_69", Ge = "_format_1tm56_71", Xe = "_inputWrap_1tm56_75", Ye = "_input_1tm56_75", Ve = "_morph_1tm56_76", Ze = "_error_1tm56_80", Je = "_contrast_1tm56_83", Qe = "_sample_1tm56_84", tn = "_ratio_1tm56_85", en = "_against_1tm56_86", nn = "_grade_1tm56_87", an = "_swatches_1tm56_92", rn = "_add_1tm56_93", on = "_swatchList_1tm56_98", sn = "_swatchSlot_1tm56_99", cn = "_swatch_1tm56_92", ln = "_swatchChip_1tm56_101", un = "_srOnly_1tm56_105", i = {
  root: Ae,
  trigger: Te,
  head: Ce,
  triggerText: De,
  name: Fe,
  hex: Ee,
  chip: He,
  float: Pe,
  panel: Ie,
  headActions: Le,
  iconButton: Re,
  body: Be,
  area: We,
  areaThumb: Oe,
  sliderThumb: Ke,
  slider: ze,
  hue: je,
  alpha: qe,
  field: Ue,
  format: Ge,
  inputWrap: Xe,
  input: Ye,
  morph: Ve,
  error: Ze,
  contrast: Je,
  sample: Qe,
  ratio: tn,
  against: en,
  grade: nn,
  swatches: an,
  add: rn,
  swatchList: on,
  swatchSlot: sn,
  swatch: cn,
  swatchChip: ln,
  srOnly: un
}, { spring: tt, duration: J, ease: $t, blur: dn } = Se, f = (e, o = 0, r = 1) => Math.min(r, Math.max(o, e)), R = (e, o = 0) => {
  const r = 10 ** o;
  return Math.round(e * r) / r;
}, mt = (e, o) => {
  const r = 2 * Math.PI / (e * 1.2);
  return {
    type: "spring",
    stiffness: r * r,
    damping: 2 * (1 - o) * r,
    mass: 1,
    restDelta: 5e-4,
    restSpeed: 5e-3
  };
}, hn = mt(tt.snappy.visualDuration, 0), pn = mt(0.1, 0), mn = mt(tt.morph.visualDuration, 0), fn = mt(tt.snappy.visualDuration, 0), gn = { duration: 0 };
function et({ h: e, s: o, v: r, a: n }) {
  const a = (s) => {
    const d = (s + e / 60) % 6;
    return r - r * o * Math.max(0, Math.min(d, 4 - d, 1));
  };
  return { r: a(5), g: a(3), b: a(1), a: n };
}
function Q({ r: e, g: o, b: r, a: n }, a = 0) {
  const s = Math.max(e, o, r), d = Math.min(e, o, r), h = s - d;
  let p = a;
  return h > 1e-6 && (s === e ? p = 60 * ((o - r) / h % 6) : s === o ? p = 60 * ((r - e) / h + 2) : p = 60 * ((e - o) / h + 4), p < 0 && (p += 360)), { h: p, s: s === 0 ? 0 : h / s, v: s, a: n };
}
function _n(e, o, r, n) {
  const a = (h) => (h + e / 30) % 12, s = o * Math.min(r, 1 - r), d = (h) => r - s * Math.max(-1, Math.min(a(h) - 3, 9 - a(h), 1));
  return { r: d(0), g: d(8), b: d(4), a: n };
}
function bn({ r: e, g: o, b: r }, n) {
  const a = Math.max(e, o, r), s = Math.min(e, o, r), d = (a + s) / 2, h = a - s, p = h < 1e-6 ? 0 : h / (1 - Math.abs(2 * d - 1));
  return { h: h < 1e-6 ? n : Q({ r: e, g: o, b: r, a: 1 }).h, s: p, l: d };
}
const q = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4, vt = (e) => e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
function wn({ r: e, g: o, b: r }, n) {
  const a = q(e), s = q(o), d = q(r), h = Math.cbrt(
    0.4122214708 * a + 0.5363325363 * s + 0.0514459929 * d
  ), p = Math.cbrt(
    0.2119034982 * a + 0.6806995451 * s + 0.1073969566 * d
  ), $ = Math.cbrt(
    0.0883024619 * a + 0.2817188376 * s + 0.6299787005 * d
  ), U = 0.2104542553 * h + 0.793617785 * p - 0.0040720468 * $, M = 1.9779984951 * h - 2.428592205 * p + 0.4505937099 * $, B = 0.0259040371 * h + 0.7827717662 * p - 0.808675766 * $, m = Math.hypot(M, B);
  let S = Math.atan2(B, M) * 180 / Math.PI;
  return S < 0 && (S += 360), { l: U, c: m, h: m < 5e-4 ? n : S };
}
function yn(e, o, r, n) {
  const a = o * Math.cos(r * Math.PI / 180), s = o * Math.sin(r * Math.PI / 180), d = (e + 0.3963377774 * a + 0.2158037573 * s) ** 3, h = (e - 0.1055613458 * a - 0.0638541728 * s) ** 3, p = (e - 0.0894841775 * a - 1.291485548 * s) ** 3;
  return {
    r: f(
      vt(4.0767416621 * d - 3.3077115913 * h + 0.2309699292 * p)
    ),
    g: f(
      vt(-1.2684380046 * d + 2.6097574011 * h - 0.3413193965 * p)
    ),
    b: f(
      vt(-0.0041960863 * d - 0.7034186147 * h + 1.707614701 * p)
    ),
    a: n
  };
}
const k = (e) => Math.round(f(e) * 255), ut = (e) => k(e).toString(16).padStart(2, "0").toUpperCase();
function ht(e) {
  const { r: o, g: r, b: n, a } = et(e);
  return `#${ut(o)}${ut(r)}${ut(n)}${a < 0.999 ? ut(a) : ""}`;
}
function jt(e, o) {
  const r = et(e), n = e.a < 0.999 ? ` / ${Math.round(e.a * 100)}%` : "";
  if (o === "hex") return ht(e);
  if (o === "rgb")
    return `rgb(${k(r.r)} ${k(r.g)} ${k(r.b)}${n})`;
  if (o === "hsl") {
    const { h, s: p, l: $ } = bn(r, e.h);
    return `hsl(${Math.round(h) % 360} ${Math.round(p * 100)}% ${Math.round($ * 100)}%${n})`;
  }
  const { l: a, c: s, h: d } = wn(r, e.h);
  return `oklch(${R(a * 100, 1)}% ${R(s, 3)} ${R(d, 1) % 360}${n})`;
}
const Mt = (e) => e === void 0 ? 1 : e.endsWith("%") ? f(parseFloat(e) / 100) : f(parseFloat(e));
function z(e, o = 0) {
  const r = e.trim().toLowerCase();
  let n = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(r);
  if (n) {
    let a = n[1];
    a.length <= 4 && (a = a.split("").map((d) => d + d).join(""));
    const s = (d) => parseInt(a.slice(d, d + 2), 16) / 255;
    return Q(
      { r: s(0), g: s(2), b: s(4), a: a.length === 8 ? s(6) : 1 },
      o
    );
  }
  if (n = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[/,]\s*([\d.]+%?))?\s*\)$/.exec(
    r
  ), n)
    return Q(
      {
        r: f(+n[1] / 255),
        g: f(+n[2] / 255),
        b: f(+n[3] / 255),
        a: Mt(n[4])
      },
      o
    );
  if (n = /^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%?[\s,]+([\d.]+)%?(?:\s*[/,]\s*([\d.]+%?))?\s*\)$/.exec(
    r
  ), n) {
    const a = +n[1] % 360;
    return { ...Q(
      _n(
        a,
        f(+n[2] / 100),
        f(+n[3] / 100),
        Mt(n[4])
      ),
      a
    ), h: a };
  }
  if (n = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(
    r
  ), n) {
    const a = n[2] ? +n[1] / 100 : +n[1];
    return Q(
      yn(f(a), +n[3], +n[4], Mt(n[5])),
      o
    );
  }
  return null;
}
function xn(e, o) {
  const r = et(e), n = (h, p) => h * r.a + p * (1 - r.a), a = (h, p, $) => 0.2126 * q(h) + 0.7152 * q(p) + 0.0722 * q($), s = a(
    n(r.r, o.r),
    n(r.g, o.g),
    n(r.b, o.b)
  ), d = a(o.r, o.g, o.b);
  return (Math.max(s, d) + 0.05) / (Math.min(s, d) + 0.05);
}
const $n = (e) => e >= 7 ? "AAA" : e >= 4.5 ? "AA" : e >= 3 ? "AA large" : "Fails", kt = ["hex", "rgb", "hsl", "oklch"], Nt = {
  hex: "Hex",
  rgb: "RGB",
  hsl: "HSL",
  oklch: "OKLCH"
}, Gt = () => () => {
};
function vn() {
  return Ut(
    Gt,
    () => !0,
    () => !1
  );
}
function Mn() {
  return Ut(
    Gt,
    () => "EyeDropper" in window,
    () => !1
  );
}
function pt(e, o, r = !1) {
  const n = T(e);
  return j(() => {
    if (o) {
      n.jump(e);
      return;
    }
    const a = dt(
      n,
      e,
      r ? pn : hn
    );
    return () => a.stop();
  }, [r, o, e, n]), n;
}
function Xt(e, o) {
  const r = N(null), n = (a) => {
    const s = a.currentTarget.getBoundingClientRect();
    e(
      f((a.clientX - s.left) / s.width),
      f((a.clientY - s.top) / s.height)
    );
  };
  return {
    onPointerDown(a) {
      a.button !== 0 || r.current !== null || (r.current = a.pointerId, a.currentTarget.setPointerCapture(a.pointerId), o(!0), n(a));
    },
    onPointerMove(a) {
      a.pointerId === r.current && n(a);
    },
    onPointerUp(a) {
      a.pointerId === r.current && (r.current = null, o(!1));
    },
    onPointerCancel(a) {
      a.pointerId === r.current && (r.current = null, o(!1));
    }
  };
}
function Yt(e, o) {
  const n = e.shiftKey || e.key.startsWith("Page") ? 10 : 1;
  return {
    ArrowRight: [n, 0],
    ArrowLeft: [-n, 0],
    ArrowUp: o === "both" ? [0, n] : [n, 0],
    ArrowDown: o === "both" ? [0, -n] : [-n, 0],
    PageUp: [10, 0],
    PageDown: [-10, 0]
  }[e.key] ?? null;
}
function qt({
  label: e,
  value: o,
  valueText: r,
  max: n,
  unit: a,
  onChange: s,
  className: d,
  style: h,
  reduced: p,
  fill: $,
  onActive: U,
  active: M
}) {
  const B = pt(o / n, p, M), m = L(B, (c) => `${c * 100}%`), S = Xt((c) => s(c * n), U);
  return /* @__PURE__ */ l("div", { className: `${i.slider} ${d}`, style: h, ...S, children: /* @__PURE__ */ l(
    C.div,
    {
      className: i.sliderThumb,
      role: "slider",
      tabIndex: 0,
      "aria-label": e,
      "aria-valuemin": 0,
      "aria-valuemax": n,
      "aria-valuenow": Math.round(o),
      "aria-valuetext": r,
      style: { left: m, "--thumb-fill": $ },
      "data-active": M || void 0,
      onKeyDown: (c) => {
        if (c.key === "Home" || c.key === "End") {
          c.preventDefault(), s(c.key === "Home" ? 0 : n);
          return;
        }
        const G = Yt(c, "x");
        G && (c.preventDefault(), s(f(o + G[0] * a, 0, n)));
      }
    }
  ) });
}
function St({ color: e, className: o }) {
  return /* @__PURE__ */ l("span", { className: `${i.chip} ${o ?? ""}`, children: /* @__PURE__ */ l("span", { style: { background: e } }) });
}
let kn = 0;
const Nn = () => `swatch-${Date.now().toString(36)}-${kn++}`;
function En({
  value: e,
  defaultValue: o = "#2F6BFF",
  onValueChange: r,
  background: n = "#FFFFFF",
  label: a = "Color",
  swatches: s,
  defaultSwatches: d,
  onSwatchesChange: h,
  maxSwatches: p = 7,
  defaultFormat: $ = "hex",
  className: U
}) {
  const M = ye().replace(/[^a-zA-Z0-9-]/g, ""), B = vn(), m = !!ve() && B, S = Mn(), [c, G] = v(
    () => z(e ?? o) ?? { h: 220, s: 0.8, v: 1, a: 1 }
  ), [Vt, Zt] = v(e);
  if (e !== void 0 && e !== Vt && (Zt(e), e.toUpperCase() !== ht(c))) {
    const t = z(e, c.h);
    t && G(t);
  }
  const [Jt, Qt] = v(
    d ?? []
  ), b = s ?? Jt, [_, At] = v(!1), [X, ft] = v(!1), [Y, te] = v($), [nt, W] = v(null), [at, D] = v(!1), [w, gt] = v(null), [V, _t] = v(null), [Tt, rt] = v(null), bt = N(null), wt = N(null), Ct = N(null), Dt = N(null), Ft = N(null), Z = N(/* @__PURE__ */ new Map()), yt = N(!1), Et = T(0), ot = N(!1), F = ht(c), O = et(c), st = `rgb(${k(O.r)} ${k(O.g)} ${k(O.b)} / ${R(c.a, 3)})`, ee = `rgb(${k(O.r)} ${k(O.g)} ${k(O.b)})`, Ht = `hsl(${c.h} 100% 50%)`, Pt = z(n), xt = xn(c, Pt ? et(Pt) : { r: 1, g: 1, b: 1 }), It = jt(c, Y);
  function E(t) {
    G(t);
    const u = ht(t);
    u !== F && r?.(u);
  }
  function it(t) {
    s || Qt(t), h?.(t);
  }
  const A = T(0), ct = T(0), x = {
    W: T(300),
    H: T(420),
    w: T(160),
    h: T(44)
  }, ne = L(() => {
    const t = f(A.get());
    return `inset(0px ${R((x.W.get() - x.w.get()) * (1 - t), 2)}px ${R((x.H.get() - x.h.get()) * (1 - t), 2)}px 0px round ${R(22 + 4 * t, 2)}px)`;
  }), Lt = L(A, [0.35, 0.9], [0, 1]), ae = L(A, [0, 1], [-10, 0]);
  xe(() => {
    if (!X) return;
    const t = Ct.current, u = wt.current;
    if (!t || !u) return;
    const g = () => {
      x.W.set(t.offsetWidth), x.H.set(t.offsetHeight), x.w.set(u.offsetWidth), x.h.set(u.offsetHeight);
    };
    g();
    const H = new ResizeObserver(g);
    return H.observe(t), () => H.disconnect();
  }, [X, x.W, x.H, x.w, x.h]), j(() => {
    if (!X) return;
    if (m) {
      A.jump(_ ? 1 : A.get());
      const u = dt(ct, _ ? 1 : 0, {
        duration: J.fast,
        ease: [...$t.standard]
      });
      return u.then(() => {
        ot.current || (A.jump(0), ft(!1));
      }), () => u.stop();
    }
    ct.jump(1);
    const t = dt(
      A,
      _ ? 1 : 0,
      _ ? mn : fn
    );
    return _ || t.then(() => {
      ot.current || ft(!1);
    }), () => t.stop();
  }, [ct, _, A, m, X]), j(() => {
    _ && requestAnimationFrame(
      () => Dt.current?.focus({ preventScroll: !0 })
    );
  }, [_]);
  function re() {
    ot.current = !0, ft(!0), At(!0);
  }
  function lt(t = !0) {
    ot.current = !1, At(!1), W(null), D(!1), t && wt.current?.focus({ preventScroll: !0 });
  }
  const oe = $e((t) => {
    if (t instanceof KeyboardEvent) {
      if (t.key !== "Escape") return;
      lt(!!bt.current?.contains(document.activeElement));
      return;
    }
    bt.current?.contains(t.target) || lt(!1);
  });
  j(() => {
    if (!_) return;
    const t = (u) => oe(u);
    return document.addEventListener("pointerdown", t, !0), document.addEventListener("keydown", t), () => {
      document.removeEventListener("pointerdown", t, !0), document.removeEventListener("keydown", t);
    };
  }, [_]);
  const se = pt(c.s, m, V === "area"), ie = pt(1 - c.v, m, V === "area"), ce = L(se, (t) => `${t * 100}%`), le = L(ie, (t) => `${t * 100}%`), ue = Xt(
    (t, u) => E({ ...c, s: t, v: 1 - u }),
    (t) => _t(t ? "area" : null)
  );
  j(() => {
    if (!w || w.phase === 1) return;
    const t = requestAnimationFrame(
      () => gt(
        (u) => u && u.id === w.id ? { ...u, phase: 1 } : u
      )
    );
    return () => cancelAnimationFrame(t);
  }, [w]), j(() => {
    if (!w || w.phase === 0) return;
    const t = window.setTimeout(
      () => gt((u) => u?.id === w.id ? null : u),
      620
    );
    return () => window.clearTimeout(t);
  }, [w]);
  function de() {
    const t = kt[(kt.indexOf(Y) + 1) % kt.length];
    te(t), W(null), D(!1), m || gt({
      id: Date.now(),
      from: It,
      to: jt(c, t),
      phase: 0
    });
  }
  function Rt() {
    if (nt === null) return !0;
    const t = z(nt, c.h);
    return t ? (E(t), W(null), D(!1), !0) : (D(!0), m || dt(Et, [0, -5, 4, -2, 0], {
      duration: 0.32,
      ease: [...$t.standard]
    }), !1);
  }
  function he() {
    if (!S) return;
    const t = window.EyeDropper;
    new t().open().then((u) => {
      const g = z(u.sRGBHex, c.h);
      g && E({ ...g, a: c.a });
    }).catch(() => {
    });
  }
  function pe() {
    const t = { id: Nn(), color: F };
    it([t, ...b].slice(0, p)), rt(t.id);
  }
  function me(t, u) {
    const g = b[u], H = t.key === "ArrowRight" ? 1 : t.key === "ArrowLeft" ? -1 : 0;
    if (t.key === "Delete" || t.key === "Backspace") {
      t.preventDefault();
      const P = b.filter((we) => we.id !== g.id);
      it(P);
      const I = P[Math.min(u, P.length - 1)];
      rt(I?.id ?? null), requestAnimationFrame(
        () => I ? Z.current.get(I.id)?.focus({ preventScroll: !0 }) : Ft.current?.focus({ preventScroll: !0 })
      );
      return;
    }
    if (!H && t.key !== "Home" && t.key !== "End") return;
    if (t.preventDefault(), H && t.altKey) {
      const P = u + H;
      if (P < 0 || P >= b.length) return;
      const I = [...b];
      I.splice(u, 1), I.splice(P, 0, g), it(I), requestAnimationFrame(
        () => Z.current.get(g.id)?.focus({ preventScroll: !0 })
      );
      return;
    }
    const Wt = t.key === "Home" ? 0 : t.key === "End" ? b.length - 1 : (u + H + b.length) % b.length;
    rt(b[Wt].id), Z.current.get(b[Wt].id)?.focus({ preventScroll: !0 });
  }
  const fe = pt(xt, m), ge = L(fe, (t) => t.toFixed(2)), K = $n(xt), Bt = m ? { opacity: 0 } : { opacity: 0, y: "0.3em", filter: `blur(${dn.subtle}px)` }, _e = b.some((t) => t.id === Tt) ? Tt : b[0]?.id, be = {
    "--picker-color": st,
    "--picker-opaque": ee,
    "--picker-hue": Ht,
    "--picker-bg": n
  };
  return /* @__PURE__ */ y(
    "div",
    {
      ref: bt,
      className: [i.root, U].filter(Boolean).join(" "),
      style: be,
      children: [
        /* @__PURE__ */ y(
          "button",
          {
            ref: wt,
            type: "button",
            className: i.trigger,
            "aria-haspopup": "dialog",
            "aria-expanded": _,
            "aria-controls": _ ? `${M}-panel` : void 0,
            onClick: () => _ ? lt() : re(),
            children: [
              /* @__PURE__ */ l(St, { color: st }),
              /* @__PURE__ */ y("span", { className: i.triggerText, children: [
                /* @__PURE__ */ l("span", { className: i.name, children: a }),
                /* @__PURE__ */ l("span", { className: i.hex, children: F })
              ] })
            ]
          }
        ),
        X && /* @__PURE__ */ l("div", { className: i.float, "data-open": _ || void 0, children: /* @__PURE__ */ y(
          C.div,
          {
            ref: Ct,
            id: `${M}-panel`,
            role: "dialog",
            "aria-label": `${a} color`,
            className: i.panel,
            inert: !_,
            style: { clipPath: ne, opacity: ct },
            children: [
              /* @__PURE__ */ y("div", { className: i.head, children: [
                /* @__PURE__ */ l(St, { color: st }),
                /* @__PURE__ */ y("span", { className: i.triggerText, children: [
                  /* @__PURE__ */ l("span", { className: i.name, children: a }),
                  /* @__PURE__ */ l("span", { className: i.hex, children: F })
                ] }),
                /* @__PURE__ */ y(
                  C.span,
                  {
                    className: i.headActions,
                    style: { opacity: Lt },
                    children: [
                      S && /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: i.iconButton,
                          "aria-label": "Pick a color from the screen",
                          onClick: he,
                          children: /* @__PURE__ */ l(Me, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: i.iconButton,
                          "aria-label": "Done",
                          onClick: () => lt(),
                          children: /* @__PURE__ */ l(ke, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
                        }
                      )
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ y(
                C.div,
                {
                  className: i.body,
                  style: { opacity: Lt, y: ae },
                  children: [
                    /* @__PURE__ */ l(
                      "div",
                      {
                        className: i.area,
                        "data-active": V === "area" || void 0,
                        ...ue,
                        children: /* @__PURE__ */ l(
                          C.div,
                          {
                            ref: Dt,
                            className: i.areaThumb,
                            role: "slider",
                            tabIndex: 0,
                            "aria-roledescription": "2D slider",
                            "aria-label": "Saturation and brightness",
                            "aria-valuemin": 0,
                            "aria-valuemax": 100,
                            "aria-valuenow": Math.round(c.s * 100),
                            "aria-valuetext": `Saturation ${Math.round(c.s * 100)}%, brightness ${Math.round(c.v * 100)}%`,
                            style: { left: ce, top: le },
                            onKeyDown: (t) => {
                              const u = Yt(t, "both");
                              u && (t.preventDefault(), E({
                                ...c,
                                s: f(c.s + u[0] / 100),
                                v: f(c.v + u[1] / 100)
                              }));
                            }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ l(
                      qt,
                      {
                        label: "Hue",
                        value: c.h,
                        valueText: `${Math.round(c.h)} degrees`,
                        max: 360,
                        unit: 1,
                        className: i.hue,
                        reduced: m,
                        fill: Ht,
                        onChange: (t) => E({ ...c, h: f(t, 0, 359.9) }),
                        active: V === "hue",
                        onActive: (t) => _t(t ? "hue" : null)
                      }
                    ),
                    /* @__PURE__ */ l(
                      qt,
                      {
                        label: "Opacity",
                        value: c.a * 100,
                        valueText: `${Math.round(c.a * 100)}%`,
                        max: 100,
                        unit: 1,
                        className: i.alpha,
                        reduced: m,
                        fill: st,
                        onChange: (t) => E({ ...c, a: f(t / 100) }),
                        active: V === "alpha",
                        onActive: (t) => _t(t ? "alpha" : null)
                      }
                    ),
                    /* @__PURE__ */ y(
                      C.div,
                      {
                        className: i.field,
                        "data-invalid": at || void 0,
                        style: { x: Et },
                        children: [
                          /* @__PURE__ */ l(
                            "button",
                            {
                              type: "button",
                              className: i.format,
                              onClick: de,
                              "aria-label": `Format: ${Nt[Y]}. Switch format`,
                              children: /* @__PURE__ */ l(zt, { children: Nt[Y] })
                            }
                          ),
                          /* @__PURE__ */ y("span", { className: i.inputWrap, children: [
                            /* @__PURE__ */ l(
                              "input",
                              {
                                ref: Ft,
                                className: i.input,
                                value: nt ?? It,
                                spellCheck: !1,
                                autoComplete: "off",
                                "aria-label": `${a} in ${Nt[Y]}`,
                                "aria-invalid": at || void 0,
                                "aria-describedby": at ? `${M}-error` : void 0,
                                "data-morphing": w ? "" : void 0,
                                onChange: (t) => {
                                  W(t.target.value), D(!1);
                                },
                                onKeyDown: (t) => {
                                  t.key === "Enter" && (t.preventDefault(), Rt() && t.currentTarget.select()), t.key === "Escape" && nt !== null && (t.stopPropagation(), t.nativeEvent.stopImmediatePropagation(), W(null), D(!1));
                                },
                                onBlur: () => {
                                  Rt() || (W(null), D(!1));
                                }
                              }
                            ),
                            w && /* @__PURE__ */ l("span", { className: i.morph, "aria-hidden": "true", children: /* @__PURE__ */ l(zt, { children: w.phase === 0 ? w.from : w.to }) })
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ l(
                      "p",
                      {
                        id: `${M}-error`,
                        className: i.error,
                        "aria-live": "polite",
                        children: at ? "Enter a hex, RGB, HSL, or OKLCH color" : ""
                      }
                    ),
                    /* @__PURE__ */ y("div", { className: i.contrast, children: [
                      /* @__PURE__ */ l("span", { className: i.sample, "aria-hidden": "true", children: "Aa" }),
                      /* @__PURE__ */ y("span", { className: i.ratio, children: [
                        /* @__PURE__ */ l(C.span, { children: ge }),
                        ":1"
                      ] }),
                      /* @__PURE__ */ l("span", { className: i.against, children: "against background" }),
                      /* @__PURE__ */ l(
                        "span",
                        {
                          className: i.grade,
                          "data-grade": K === "Fails" ? "fail" : K === "AA large" ? "large" : "pass",
                          children: /* @__PURE__ */ l(Ot, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ l(
                            C.span,
                            {
                              initial: Bt,
                              animate: { opacity: 1, y: "0em", filter: "blur(0px)" },
                              exit: {
                                ...Bt,
                                transition: { duration: J.instant }
                              },
                              transition: m ? { duration: J.instant } : {
                                duration: J.standard,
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
                          className: i.srOnly,
                          children: `Contrast ${xt.toFixed(2)} to 1, ${K === "Fails" ? "fails" : `passes ${K}`}`
                        }
                      )
                    ] }),
                    /* @__PURE__ */ y("div", { className: i.swatches, children: [
                      /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: i.add,
                          onClick: pe,
                          "aria-label": `Save ${F}`,
                          children: /* @__PURE__ */ l(Ne, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ l(
                        Kt.Group,
                        {
                          as: "div",
                          axis: "x",
                          values: b,
                          onReorder: it,
                          className: i.swatchList,
                          role: "listbox",
                          "aria-label": "Saved colors",
                          "aria-orientation": "horizontal",
                          children: /* @__PURE__ */ l(Ot, { initial: !1, children: b.map((t, u) => /* @__PURE__ */ l(
                            Kt.Item,
                            {
                              value: t,
                              as: "div",
                              className: i.swatchSlot,
                              dragElastic: 0.12,
                              tabIndex: void 0,
                              initial: m ? { opacity: 0 } : { opacity: 0, scale: 0.4 },
                              animate: { opacity: 1, scale: 1 },
                              exit: m ? { opacity: 0 } : {
                                opacity: 0,
                                scale: 0.4,
                                transition: { duration: J.fast }
                              },
                              transition: m ? gn : { ...tt.snappy, layout: tt.smooth },
                              whileDrag: m ? void 0 : { scale: 1.15, zIndex: 2 },
                              onDragStart: () => {
                                yt.current = !0;
                              },
                              onDragEnd: () => requestAnimationFrame(() => {
                                yt.current = !1;
                              }),
                              children: /* @__PURE__ */ l(
                                "button",
                                {
                                  ref: (g) => {
                                    g ? Z.current.set(t.id, g) : Z.current.delete(t.id);
                                  },
                                  type: "button",
                                  role: "option",
                                  "aria-selected": t.color.toUpperCase() === F,
                                  className: i.swatch,
                                  "data-current": t.color.toUpperCase() === F || void 0,
                                  "aria-label": `${t.color}. Alt and arrow keys to move, Delete to remove`,
                                  tabIndex: t.id === _e ? 0 : -1,
                                  onFocus: () => rt(t.id),
                                  onKeyDown: (g) => me(g, u),
                                  onClick: () => {
                                    if (yt.current) return;
                                    const g = z(t.color, c.h);
                                    g && E(g);
                                  },
                                  children: /* @__PURE__ */ l(
                                    St,
                                    {
                                      color: t.color,
                                      className: i.swatchChip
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
  En as ColorPicker,
  En as default,
  z as parseColor,
  ht as toHex
};
