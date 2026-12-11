import "./color-picker.css";
import "./pui-foundation.css";
import { jsxs as x, jsx as l } from "react/jsx-runtime";
import { useId as ye, useState as v, useRef as M, useLayoutEffect as xe, useEffect as K, useEffectEvent as $e, useSyncExternalStore as Ut } from "react";
import { useReducedMotion as ve, useMotionValue as k, useTransform as H, animate as dt, motion as T, AnimatePresence as Bt, Reorder as Wt } from "motion/react";
import { Pipette as je, Check as qe, Plus as Me } from "lucide-react";
import { TextMorph as Ot } from "./text-morph.js";
/* empty css                               */
import { m as ke } from "./chunks/motion-tokens-CDoU2NWO.js";
const Ne = "_root_1q3lj_5", Se = "_trigger_1q3lj_18", Te = "_head_1q3lj_18", Ae = "_triggerText_1q3lj_23", Ce = "_name_1q3lj_24", De = "_hex_1q3lj_25", Fe = "_chip_1q3lj_28", Ee = "_float_1q3lj_32", Re = "_panel_1q3lj_36", He = "_headActions_1q3lj_39", Pe = "_iconButton_1q3lj_40", Le = "_body_1q3lj_46", Ie = "_area_1q3lj_49", Be = "_areaThumb_1q3lj_54", We = "_sliderThumb_1q3lj_54", Oe = "_slider_1q3lj_54", Ke = "_hue_1q3lj_67", ze = "_alpha_1q3lj_68", Ue = "_field_1q3lj_70", Ge = "_format_1q3lj_72", Xe = "_inputWrap_1q3lj_76", Ye = "_input_1q3lj_76", Ve = "_morph_1q3lj_77", Ze = "_error_1q3lj_81", Je = "_contrast_1q3lj_84", Qe = "_sample_1q3lj_85", tn = "_ratio_1q3lj_86", en = "_against_1q3lj_87", nn = "_grade_1q3lj_88", an = "_swatches_1q3lj_93", rn = "_add_1q3lj_94", on = "_swatchList_1q3lj_99", sn = "_swatchSlot_1q3lj_100", cn = "_swatch_1q3lj_93", ln = "_swatchChip_1q3lj_102", un = "_srOnly_1q3lj_106", i = {
  root: Ne,
  trigger: Se,
  head: Te,
  triggerText: Ae,
  name: Ce,
  hex: De,
  chip: Fe,
  float: Ee,
  panel: Re,
  headActions: He,
  iconButton: Pe,
  body: Le,
  area: Ie,
  areaThumb: Be,
  sliderThumb: We,
  slider: Oe,
  hue: Ke,
  alpha: ze,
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
}, { spring: tt, duration: J, ease: $t, blur: dn } = ke, m = (e, o = 0, r = 1) => Math.min(r, Math.max(o, e)), P = (e, o = 0) => {
  const r = 10 ** o;
  return Math.round(e * r) / r;
}, ft = (e, o) => {
  const r = 2 * Math.PI / (e * 1.2);
  return {
    type: "spring",
    stiffness: r * r,
    damping: 2 * (1 - o) * r,
    mass: 1,
    restDelta: 5e-4,
    restSpeed: 5e-3
  };
}, hn = ft(tt.snappy.visualDuration, 0), pn = ft(0.1, 0), fn = ft(tt.morph.visualDuration, 0), mn = ft(tt.snappy.visualDuration, 0), gn = { duration: 0 };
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
const z = (e) => e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4, vt = (e) => e <= 31308e-7 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
function wn({ r: e, g: o, b: r }, n) {
  const a = z(e), s = z(o), d = z(r), h = Math.cbrt(
    0.4122214708 * a + 0.5363325363 * s + 0.0514459929 * d
  ), p = Math.cbrt(
    0.2119034982 * a + 0.6806995451 * s + 0.1073969566 * d
  ), $ = Math.cbrt(
    0.0883024619 * a + 0.2817188376 * s + 0.6299787005 * d
  ), U = 0.2104542553 * h + 0.793617785 * p - 0.0040720468 * $, j = 1.9779984951 * h - 2.428592205 * p + 0.4505937099 * $, L = 0.0259040371 * h + 0.7827717662 * p - 0.808675766 * $, f = Math.hypot(j, L);
  let N = Math.atan2(L, j) * 180 / Math.PI;
  return N < 0 && (N += 360), { l: U, c: f, h: f < 5e-4 ? n : N };
}
function yn(e, o, r, n) {
  const a = o * Math.cos(r * Math.PI / 180), s = o * Math.sin(r * Math.PI / 180), d = (e + 0.3963377774 * a + 0.2158037573 * s) ** 3, h = (e - 0.1055613458 * a - 0.0638541728 * s) ** 3, p = (e - 0.0894841775 * a - 1.291485548 * s) ** 3;
  return {
    r: m(
      vt(4.0767416621 * d - 3.3077115913 * h + 0.2309699292 * p)
    ),
    g: m(
      vt(-1.2684380046 * d + 2.6097574011 * h - 0.3413193965 * p)
    ),
    b: m(
      vt(-0.0041960863 * d - 0.7034186147 * h + 1.707614701 * p)
    ),
    a: n
  };
}
const q = (e) => Math.round(m(e) * 255), ut = (e) => q(e).toString(16).padStart(2, "0").toUpperCase();
function ht(e) {
  const { r: o, g: r, b: n, a } = et(e);
  return `#${ut(o)}${ut(r)}${ut(n)}${a < 0.999 ? ut(a) : ""}`;
}
function Kt(e, o) {
  const r = et(e), n = e.a < 0.999 ? ` / ${Math.round(e.a * 100)}%` : "";
  if (o === "hex") return ht(e);
  if (o === "rgb")
    return `rgb(${q(r.r)} ${q(r.g)} ${q(r.b)}${n})`;
  if (o === "hsl") {
    const { h, s: p, l: $ } = bn(r, e.h);
    return `hsl(${Math.round(h) % 360} ${Math.round(p * 100)}% ${Math.round($ * 100)}%${n})`;
  }
  const { l: a, c: s, h: d } = wn(r, e.h);
  return `oklch(${P(a * 100, 1)}% ${P(s, 3)} ${P(d, 1) % 360}${n})`;
}
const jt = (e) => e === void 0 ? 1 : e.endsWith("%") ? m(parseFloat(e) / 100) : m(parseFloat(e));
function O(e, o = 0) {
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
        r: m(+n[1] / 255),
        g: m(+n[2] / 255),
        b: m(+n[3] / 255),
        a: jt(n[4])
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
        m(+n[2] / 100),
        m(+n[3] / 100),
        jt(n[4])
      ),
      a
    ), h: a };
  }
  if (n = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(
    r
  ), n) {
    const a = n[2] ? +n[1] / 100 : +n[1];
    return Q(
      yn(m(a), +n[3], +n[4], jt(n[5])),
      o
    );
  }
  return null;
}
function xn(e, o) {
  const r = et(e), n = (h, p) => h * r.a + p * (1 - r.a), a = (h, p, $) => 0.2126 * z(h) + 0.7152 * z(p) + 0.0722 * z($), s = a(
    n(r.r, o.r),
    n(r.g, o.g),
    n(r.b, o.b)
  ), d = a(o.r, o.g, o.b);
  return (Math.max(s, d) + 0.05) / (Math.min(s, d) + 0.05);
}
const $n = (e) => e >= 7 ? "AAA" : e >= 4.5 ? "AA" : e >= 3 ? "AA large" : "Fails", qt = ["hex", "rgb", "hsl", "oklch"], Mt = {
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
function jn() {
  return Ut(
    Gt,
    () => "EyeDropper" in window,
    () => !1
  );
}
function pt(e, o, r = !1) {
  const n = k(e);
  return K(() => {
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
  const r = M(null), n = (a) => {
    const s = a.currentTarget.getBoundingClientRect();
    e(
      m((a.clientX - s.left) / s.width),
      m((a.clientY - s.top) / s.height)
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
function zt({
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
  active: j
}) {
  const L = pt(o / n, p, j), f = H(L, (c) => `${c * 100}%`), N = Xt((c) => s(c * n), U);
  return /* @__PURE__ */ l("div", { className: `${i.slider} ${d}`, style: h, ...N, children: /* @__PURE__ */ l(
    T.div,
    {
      className: i.sliderThumb,
      role: "slider",
      tabIndex: 0,
      "aria-label": e,
      "aria-valuemin": 0,
      "aria-valuemax": n,
      "aria-valuenow": Math.round(o),
      "aria-valuetext": r,
      style: { left: f, "--thumb-fill": $ },
      "data-active": j || void 0,
      onKeyDown: (c) => {
        if (c.key === "Home" || c.key === "End") {
          c.preventDefault(), s(c.key === "Home" ? 0 : n);
          return;
        }
        const G = Yt(c, "x");
        G && (c.preventDefault(), s(m(o + G[0] * a, 0, n)));
      }
    }
  ) });
}
function kt({ color: e, className: o }) {
  return /* @__PURE__ */ l("span", { className: `${i.chip} ${o ?? ""}`, children: /* @__PURE__ */ l("span", { style: { background: e } }) });
}
let qn = 0;
const Mn = () => `swatch-${Date.now().toString(36)}-${qn++}`;
function Fn({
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
  const j = ye().replace(/[^a-zA-Z0-9-]/g, ""), L = vn(), f = !!ve() && L, N = jn(), [c, G] = v(
    () => O(e ?? o) ?? { h: 220, s: 0.8, v: 1, a: 1 }
  ), [Vt, Zt] = v(e);
  if (e !== void 0 && e !== Vt && (Zt(e), e.toUpperCase() !== ht(c))) {
    const t = O(e, c.h);
    t && G(t);
  }
  const [Jt, Qt] = v(
    d ?? []
  ), w = s ?? Jt, [b, Nt] = v(!1), [X, mt] = v(!1), [Y, te] = v($), [nt, I] = v(null), [at, A] = v(!1), [y, gt] = v(null), [V, _t] = v(null), [St, rt] = v(null), bt = M(null), wt = M(null), Tt = M(null), At = M(null), Ct = M(null), Z = M(/* @__PURE__ */ new Map()), yt = M(!1), Dt = k(0), ot = M(!1), C = ht(c), B = et(c), st = `rgb(${q(B.r)} ${q(B.g)} ${q(B.b)} / ${P(c.a, 3)})`, ee = `rgb(${q(B.r)} ${q(B.g)} ${q(B.b)})`, Ft = `hsl(${c.h} 100% 50%)`, Et = O(n), xt = xn(c, Et ? et(Et) : { r: 1, g: 1, b: 1 }), Rt = Kt(c, Y);
  function D(t) {
    G(t);
    const u = ht(t);
    u !== C && r?.(u);
  }
  function it(t) {
    s || Qt(t), h?.(t);
  }
  const S = k(0), ct = k(0), _ = {
    W: k(300),
    H: k(420),
    w: k(160),
    h: k(48),
    R: k(0)
  }, ne = H(() => {
    const t = m(S.get()), u = _.h.get() / 2;
    return `inset(0px ${P((_.W.get() - _.w.get()) * (1 - t), 2)}px ${P((_.H.get() - _.h.get()) * (1 - t), 2)}px 0px round ${P(u + (_.R.get() - u) * t, 2)}px)`;
  }), Ht = H(S, [0.35, 0.9], [0, 1]), ae = H(S, [0, 1], [-10, 0]);
  xe(() => {
    if (!X) return;
    const t = Tt.current, u = wt.current;
    if (!t || !u) return;
    const g = () => {
      _.W.set(t.offsetWidth), _.H.set(t.offsetHeight), _.w.set(u.offsetWidth), _.h.set(u.offsetHeight), _.R.set(parseFloat(getComputedStyle(t).borderTopLeftRadius));
    };
    g();
    const F = new ResizeObserver(g);
    return F.observe(t), () => F.disconnect();
  }, [X, _.W, _.H, _.w, _.h, _.R]), K(() => {
    if (!X) return;
    if (f) {
      S.jump(b ? 1 : S.get());
      const u = dt(ct, b ? 1 : 0, {
        duration: J.fast,
        ease: [...$t.standard]
      });
      return u.then(() => {
        ot.current || (S.jump(0), mt(!1));
      }), () => u.stop();
    }
    ct.jump(1);
    const t = dt(
      S,
      b ? 1 : 0,
      b ? fn : mn
    );
    return b || t.then(() => {
      ot.current || mt(!1);
    }), () => t.stop();
  }, [ct, b, S, f, X]), K(() => {
    b && requestAnimationFrame(
      () => At.current?.focus({ preventScroll: !0 })
    );
  }, [b]);
  function re() {
    ot.current = !0, mt(!0), Nt(!0);
  }
  function lt(t = !0) {
    ot.current = !1, Nt(!1), I(null), A(!1), t && wt.current?.focus({ preventScroll: !0 });
  }
  const oe = $e((t) => {
    if (t instanceof KeyboardEvent) {
      if (t.key !== "Escape") return;
      lt(!!bt.current?.contains(document.activeElement));
      return;
    }
    bt.current?.contains(t.target) || lt(!1);
  });
  K(() => {
    if (!b) return;
    const t = (u) => oe(u);
    return document.addEventListener("pointerdown", t, !0), document.addEventListener("keydown", t), () => {
      document.removeEventListener("pointerdown", t, !0), document.removeEventListener("keydown", t);
    };
  }, [b]);
  const se = pt(c.s, f, V === "area"), ie = pt(1 - c.v, f, V === "area"), ce = H(se, (t) => `${t * 100}%`), le = H(ie, (t) => `${t * 100}%`), ue = Xt(
    (t, u) => D({ ...c, s: t, v: 1 - u }),
    (t) => _t(t ? "area" : null)
  );
  K(() => {
    if (!y || y.phase === 1) return;
    const t = requestAnimationFrame(
      () => gt(
        (u) => u && u.id === y.id ? { ...u, phase: 1 } : u
      )
    );
    return () => cancelAnimationFrame(t);
  }, [y]), K(() => {
    if (!y || y.phase === 0) return;
    const t = window.setTimeout(
      () => gt((u) => u?.id === y.id ? null : u),
      620
    );
    return () => window.clearTimeout(t);
  }, [y]);
  function de() {
    const t = qt[(qt.indexOf(Y) + 1) % qt.length];
    te(t), I(null), A(!1), f || gt({
      id: Date.now(),
      from: Rt,
      to: Kt(c, t),
      phase: 0
    });
  }
  function Pt() {
    if (nt === null) return !0;
    const t = O(nt, c.h);
    return t ? (D(t), I(null), A(!1), !0) : (A(!0), f || dt(Dt, [0, -5, 4, -2, 0], {
      duration: 0.32,
      ease: [...$t.standard]
    }), !1);
  }
  function he() {
    if (!N) return;
    const t = window.EyeDropper;
    new t().open().then((u) => {
      const g = O(u.sRGBHex, c.h);
      g && D({ ...g, a: c.a });
    }).catch(() => {
    });
  }
  function pe() {
    const t = { id: Mn(), color: C };
    it([t, ...w].slice(0, p)), rt(t.id);
  }
  function fe(t, u) {
    const g = w[u], F = t.key === "ArrowRight" ? 1 : t.key === "ArrowLeft" ? -1 : 0;
    if (t.key === "Delete" || t.key === "Backspace") {
      t.preventDefault();
      const E = w.filter((we) => we.id !== g.id);
      it(E);
      const R = E[Math.min(u, E.length - 1)];
      rt(R?.id ?? null), requestAnimationFrame(
        () => R ? Z.current.get(R.id)?.focus({ preventScroll: !0 }) : Ct.current?.focus({ preventScroll: !0 })
      );
      return;
    }
    if (!F && t.key !== "Home" && t.key !== "End") return;
    if (t.preventDefault(), F && t.altKey) {
      const E = u + F;
      if (E < 0 || E >= w.length) return;
      const R = [...w];
      R.splice(u, 1), R.splice(E, 0, g), it(R), requestAnimationFrame(
        () => Z.current.get(g.id)?.focus({ preventScroll: !0 })
      );
      return;
    }
    const It = t.key === "Home" ? 0 : t.key === "End" ? w.length - 1 : (u + F + w.length) % w.length;
    rt(w[It].id), Z.current.get(w[It].id)?.focus({ preventScroll: !0 });
  }
  const me = pt(xt, f), ge = H(me, (t) => t.toFixed(2)), W = $n(xt), Lt = f ? { opacity: 0 } : { opacity: 0, y: "0.3em", filter: `blur(${dn.subtle}px)` }, _e = w.some((t) => t.id === St) ? St : w[0]?.id, be = {
    "--picker-color": st,
    "--picker-opaque": ee,
    "--picker-hue": Ft,
    "--picker-bg": n
  };
  return /* @__PURE__ */ x(
    "div",
    {
      ref: bt,
      className: [i.root, U].filter(Boolean).join(" "),
      style: be,
      children: [
        /* @__PURE__ */ x(
          "button",
          {
            ref: wt,
            type: "button",
            className: i.trigger,
            "aria-haspopup": "dialog",
            "aria-expanded": b,
            "aria-controls": b ? `${j}-panel` : void 0,
            onClick: () => b ? lt() : re(),
            children: [
              /* @__PURE__ */ l(kt, { color: st }),
              /* @__PURE__ */ x("span", { className: i.triggerText, children: [
                /* @__PURE__ */ l("span", { className: i.name, children: a }),
                /* @__PURE__ */ l("span", { className: i.hex, children: C })
              ] })
            ]
          }
        ),
        X && /* @__PURE__ */ l("div", { className: i.float, "data-open": b || void 0, children: /* @__PURE__ */ x(
          T.div,
          {
            ref: Tt,
            id: `${j}-panel`,
            role: "dialog",
            "aria-label": `${a} color`,
            className: i.panel,
            inert: !b,
            style: { clipPath: ne, opacity: ct },
            children: [
              /* @__PURE__ */ x("div", { className: i.head, children: [
                /* @__PURE__ */ l(kt, { color: st }),
                /* @__PURE__ */ x("span", { className: i.triggerText, children: [
                  /* @__PURE__ */ l("span", { className: i.name, children: a }),
                  /* @__PURE__ */ l("span", { className: i.hex, children: C })
                ] }),
                /* @__PURE__ */ x(
                  T.span,
                  {
                    className: i.headActions,
                    style: { opacity: Ht },
                    children: [
                      N && /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: i.iconButton,
                          "aria-label": "Pick a color from the screen",
                          onClick: he,
                          children: /* @__PURE__ */ l(je, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: i.iconButton,
                          "aria-label": "Done",
                          onClick: () => lt(),
                          children: /* @__PURE__ */ l(qe, { size: 18, strokeWidth: 1.75, "aria-hidden": "true" })
                        }
                      )
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ x(
                T.div,
                {
                  className: i.body,
                  style: { opacity: Ht, y: ae },
                  children: [
                    /* @__PURE__ */ l(
                      "div",
                      {
                        className: i.area,
                        "data-active": V === "area" || void 0,
                        ...ue,
                        children: /* @__PURE__ */ l(
                          T.div,
                          {
                            ref: At,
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
                              u && (t.preventDefault(), D({
                                ...c,
                                s: m(c.s + u[0] / 100),
                                v: m(c.v + u[1] / 100)
                              }));
                            }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ l(
                      zt,
                      {
                        label: "Hue",
                        value: c.h,
                        valueText: `${Math.round(c.h)} degrees`,
                        max: 360,
                        unit: 1,
                        className: i.hue,
                        reduced: f,
                        fill: Ft,
                        onChange: (t) => D({ ...c, h: m(t, 0, 359.9) }),
                        active: V === "hue",
                        onActive: (t) => _t(t ? "hue" : null)
                      }
                    ),
                    /* @__PURE__ */ l(
                      zt,
                      {
                        label: "Opacity",
                        value: c.a * 100,
                        valueText: `${Math.round(c.a * 100)}%`,
                        max: 100,
                        unit: 1,
                        className: i.alpha,
                        reduced: f,
                        fill: st,
                        onChange: (t) => D({ ...c, a: m(t / 100) }),
                        active: V === "alpha",
                        onActive: (t) => _t(t ? "alpha" : null)
                      }
                    ),
                    /* @__PURE__ */ x(
                      T.div,
                      {
                        className: i.field,
                        "data-invalid": at || void 0,
                        style: { x: Dt },
                        children: [
                          /* @__PURE__ */ l(
                            "button",
                            {
                              type: "button",
                              className: i.format,
                              onClick: de,
                              "aria-label": `Format: ${Mt[Y]}. Switch format`,
                              children: /* @__PURE__ */ l(Ot, { children: Mt[Y] })
                            }
                          ),
                          /* @__PURE__ */ x("span", { className: i.inputWrap, children: [
                            /* @__PURE__ */ l(
                              "input",
                              {
                                ref: Ct,
                                className: i.input,
                                value: nt ?? Rt,
                                spellCheck: !1,
                                autoComplete: "off",
                                "aria-label": `${a} in ${Mt[Y]}`,
                                "aria-invalid": at || void 0,
                                "aria-describedby": at ? `${j}-error` : void 0,
                                "data-morphing": y ? "" : void 0,
                                onChange: (t) => {
                                  I(t.target.value), A(!1);
                                },
                                onKeyDown: (t) => {
                                  t.key === "Enter" && (t.preventDefault(), Pt() && t.currentTarget.select()), t.key === "Escape" && nt !== null && (t.stopPropagation(), t.nativeEvent.stopImmediatePropagation(), I(null), A(!1));
                                },
                                onBlur: () => {
                                  Pt() || (I(null), A(!1));
                                }
                              }
                            ),
                            y && /* @__PURE__ */ l("span", { className: i.morph, "aria-hidden": "true", children: /* @__PURE__ */ l(Ot, { children: y.phase === 0 ? y.from : y.to }) })
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ l(
                      "p",
                      {
                        id: `${j}-error`,
                        className: i.error,
                        "aria-live": "polite",
                        children: at ? "Enter a hex, RGB, HSL, or OKLCH color" : ""
                      }
                    ),
                    /* @__PURE__ */ x("div", { className: i.contrast, children: [
                      /* @__PURE__ */ l("span", { className: i.sample, "aria-hidden": "true", children: "Aa" }),
                      /* @__PURE__ */ x("span", { className: i.ratio, children: [
                        /* @__PURE__ */ l(T.span, { children: ge }),
                        ":1"
                      ] }),
                      /* @__PURE__ */ l("span", { className: i.against, children: "against background" }),
                      /* @__PURE__ */ l(
                        "span",
                        {
                          className: i.grade,
                          "data-grade": W === "Fails" ? "fail" : W === "AA large" ? "large" : "pass",
                          children: /* @__PURE__ */ l(Bt, { mode: "popLayout", initial: !1, children: /* @__PURE__ */ l(
                            T.span,
                            {
                              initial: Lt,
                              animate: { opacity: 1, y: "0em", filter: "blur(0px)" },
                              exit: {
                                ...Lt,
                                transition: { duration: J.instant }
                              },
                              transition: f ? { duration: J.instant } : {
                                duration: J.standard,
                                ease: [...$t.enter]
                              },
                              children: W
                            },
                            W
                          ) })
                        }
                      ),
                      /* @__PURE__ */ l(
                        "span",
                        {
                          className: i.srOnly,
                          children: `Contrast ${xt.toFixed(2)} to 1, ${W === "Fails" ? "fails" : `passes ${W}`}`
                        }
                      )
                    ] }),
                    /* @__PURE__ */ x("div", { className: i.swatches, children: [
                      /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: i.add,
                          onClick: pe,
                          "aria-label": `Save ${C}`,
                          children: /* @__PURE__ */ l(Me, { size: 16, strokeWidth: 1.75, "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ l(
                        Wt.Group,
                        {
                          as: "div",
                          axis: "x",
                          values: w,
                          onReorder: it,
                          className: i.swatchList,
                          role: "listbox",
                          "aria-label": "Saved colors",
                          "aria-orientation": "horizontal",
                          children: /* @__PURE__ */ l(Bt, { initial: !1, children: w.map((t, u) => /* @__PURE__ */ l(
                            Wt.Item,
                            {
                              value: t,
                              as: "div",
                              className: i.swatchSlot,
                              dragElastic: 0.12,
                              tabIndex: void 0,
                              initial: f ? { opacity: 0 } : { opacity: 0, scale: 0.4 },
                              animate: { opacity: 1, scale: 1 },
                              exit: f ? { opacity: 0 } : {
                                opacity: 0,
                                scale: 0.4,
                                transition: { duration: J.fast }
                              },
                              transition: f ? gn : { ...tt.snappy, layout: tt.smooth },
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
                                  ref: (g) => {
                                    g ? Z.current.set(t.id, g) : Z.current.delete(t.id);
                                  },
                                  type: "button",
                                  role: "option",
                                  "aria-selected": t.color.toUpperCase() === C,
                                  className: i.swatch,
                                  "data-current": t.color.toUpperCase() === C || void 0,
                                  "aria-label": `${t.color}. Alt and arrow keys to move, Delete to remove`,
                                  tabIndex: t.id === _e ? 0 : -1,
                                  onFocus: () => rt(t.id),
                                  onKeyDown: (g) => fe(g, u),
                                  onClick: () => {
                                    if (yt.current) return;
                                    const g = O(t.color, c.h);
                                    g && D(g);
                                  },
                                  children: /* @__PURE__ */ l(
                                    kt,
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
  Fn as ColorPicker,
  Fn as default,
  O as parseColor,
  ht as toHex
};
