import "./knowledge-base.css";
import { jsx as t, jsxs as d, Fragment as E } from "react/jsx-runtime";
import { useState as L, useEffect as H, useCallback as J, useRef as S, useLayoutEffect as K, useId as te, useMemo as oe, useSyncExternalStore as wt } from "react";
import { createPortal as Ie } from "react-dom";
function z(e, n = 2) {
  return function(r) {
    return /* @__PURE__ */ t(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: n,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        ...r,
        children: e
      }
    );
  };
}
const Ye = "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", kt = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("path", { d: "M10 5H3" }),
    /* @__PURE__ */ t("path", { d: "M12 19H3" }),
    /* @__PURE__ */ t("path", { d: "M14 3v4" }),
    /* @__PURE__ */ t("path", { d: "M16 17v4" }),
    /* @__PURE__ */ t("path", { d: "M21 12h-9" }),
    /* @__PURE__ */ t("path", { d: "M21 19h-5" }),
    /* @__PURE__ */ t("path", { d: "M21 5h-7" }),
    /* @__PURE__ */ t("path", { d: "M8 10v4" }),
    /* @__PURE__ */ t("path", { d: "M8 12H3" })
  ] })
), xt = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("path", { d: "M5 12h14" }),
    /* @__PURE__ */ t("path", { d: "M12 5v14" })
  ] }),
  1.75
), Qe = z(/* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }), 1.8), Nt = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("path", { d: Ye }),
    /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ t("path", { d: "M10 9H8" }),
    /* @__PURE__ */ t("path", { d: "M16 13H8" }),
    /* @__PURE__ */ t("path", { d: "M16 17H8" })
  ] }),
  1.75
), St = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("path", { d: Ye }),
    /* @__PURE__ */ t("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" })
  ] }),
  1.75
), It = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ t("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
    /* @__PURE__ */ t("path", { d: "M2 12h20" })
  ] }),
  1.75
), me = z(/* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" })), Xe = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
    /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
  ] })
), Je = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("path", { d: "M12 3v12" }),
    /* @__PURE__ */ t("path", { d: "m17 8-5-5-5 5" }),
    /* @__PURE__ */ t("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" })
  ] })
), Oe = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ t("circle", { cx: "11", cy: "11", r: "8" })
  ] })
), Mt = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
  ] })
), Ct = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("path", { d: "M20 4v7a4 4 0 0 1-4 4H4" }),
    /* @__PURE__ */ t("path", { d: "m9 10-5 5 5 5" })
  ] })
), Tt = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("path", { d: "m5 12 7-7 7 7" }),
    /* @__PURE__ */ t("path", { d: "M12 19V5" })
  ] })
), Et = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("path", { d: "M12 5v14" }),
    /* @__PURE__ */ t("path", { d: "m19 12-7 7-7-7" })
  ] })
), $t = z(
  /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ t("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
    /* @__PURE__ */ t("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
  ] }),
  1.75
);
function At(e) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...e, children: /* @__PURE__ */ t("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) });
}
function Lt(e) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...e, children: /* @__PURE__ */ t("path", { d: "M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z" }) });
}
function ge({ kind: e, ...n }) {
  switch (e) {
    case "pdf":
      return /* @__PURE__ */ t(Nt, { ...n });
    case "notion":
      return /* @__PURE__ */ t(At, { ...n });
    case "drive":
      return /* @__PURE__ */ t(Lt, { ...n });
    case "web":
      return /* @__PURE__ */ t(It, { ...n });
    case "file":
      return /* @__PURE__ */ t(St, { ...n });
  }
}
const Ze = 16, Pe = 24, Rt = 25, Fe = 1 / 240;
class pe {
  constructor(n, s, r = 0.01) {
    this.x = n, this.omega = s, this.eps = r, this.target = n;
  }
  x;
  omega;
  eps;
  v = 0;
  target;
  snap(n = this.target) {
    this.x = this.target = n, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(n) {
    const s = this.omega * this.omega, r = 2 * this.omega;
    for (let a = Math.min(n, 0.064); a > 1e-9; a -= Fe) {
      const i = Math.min(Fe, a);
      this.v += (-s * (this.x - this.target) - r * this.v) * i, this.x += this.v * i;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class fe {
  constructor(n) {
    this.frame = n;
  }
  frame;
  raf = 0;
  last = 0;
  kick() {
    this.raf || (this.last = performance.now(), this.raf = requestAnimationFrame(this.run));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  run = (n) => {
    const s = Math.max(0, (n - this.last) / 1e3);
    this.last = n, this.raf = 0, this.frame(s) && (this.raf = requestAnimationFrame(this.run));
  };
}
function ye(e, n, s, r, a) {
  const i = new pe(e, s, Math.max(0.01, Math.abs(n - e) * 5e-4));
  i.target = n;
  const o = new fe((u) => (i.step(u), r(i.x), i.resting ? (a?.(), !1) : !0));
  return r(e), o.kick(), () => o.stop();
}
const ve = /* @__PURE__ */ new WeakMap();
function ae(e, n, { reduced: s, onDone: r }) {
  ve.get(e)?.();
  const a = () => {
    e.style.height = n ? "" : "0px", e.style.opacity = n ? "" : "0", ve.delete(e), r?.();
  };
  if (s) {
    a();
    return;
  }
  const i = e.getBoundingClientRect().height, o = Number(getComputedStyle(e).opacity), u = n ? e.scrollHeight : 0, l = n ? 1 : 0, m = Math.abs(u - i) || 1, g = ye(
    i,
    u,
    Ze,
    (y) => {
      e.style.height = `${Math.max(0, y)}px`;
      const v = Math.min(1, Math.abs(y - i) / m);
      e.style.opacity = String(o + (l - o) * v);
    },
    a
  );
  ve.set(e, g);
}
const Be = "(prefers-reduced-motion: reduce)";
function le() {
  const [e, n] = L(() => typeof matchMedia == "function" && matchMedia(Be).matches);
  return H(() => {
    const s = matchMedia(Be), r = () => n(s.matches);
    return r(), s.addEventListener("change", r), () => s.removeEventListener("change", r);
  }, []), e;
}
function Dt(e, n) {
  const [s, r] = L(() => ({ items: e, entries: e.map((o) => ({ key: n(o), item: o, exiting: !1 })) }));
  let a = s.entries;
  s.items !== e && (a = qt(s.entries, e, n), r({ items: e, entries: a }));
  const i = J(
    (o) => r((u) => ({ ...u, entries: u.entries.filter((l) => !(l.key === o && l.exiting)) })),
    []
  );
  return [a, i];
}
function qt(e, n, s) {
  const r = n.map((i) => ({ key: s(i), item: i, exiting: !1 })), a = new Set(r.map((i) => i.key));
  return e.forEach((i, o) => {
    if (a.has(i.key)) return;
    let u = 0;
    for (let l = o - 1; l >= 0; l--) {
      const m = r.findIndex((g) => g.key === e[l].key);
      if (m >= 0) {
        u = m + 1;
        break;
      }
    }
    r.splice(u, 0, { ...i, exiting: !0 });
  }), r;
}
const Ot = "_srOnly_11ad7_4", Pt = "_iconButton_11ad7_16", Ft = "_trigger_11ad7_17", Bt = "_accentButton_11ad7_18", Ht = "_selectTrigger_11ad7_19", Wt = "_copy_11ad7_20", zt = "_thumb_11ad7_25", Ut = "_menu_11ad7_31", Kt = "_listbox_11ad7_32", Vt = "_badgeDot_11ad7_66", Gt = "_triggerIcon_11ad7_103", jt = "_triggerLabel_11ad7_114", Yt = "_labelMeasure_11ad7_120", Qt = "_labelText_11ad7_126", Xt = "_triggerChevron_11ad7_131", Jt = "_layer_11ad7_205", Zt = "_settings_11ad7_212", en = "_settingsTitle_11ad7_239", tn = "_settingsGroup_11ad7_246", nn = "_slider_11ad7_253", sn = "_sliderHeader_11ad7_260", rn = "_sliderLabel_11ad7_266", on = "_readout_11ad7_270", an = "_number_11ad7_278", cn = "_column_11ad7_284", ln = "_sizer_11ad7_289", dn = "_glyph_11ad7_293", un = "_suffix_11ad7_310", hn = "_control_11ad7_314", pn = "_track_11ad7_321", mn = "_fill_11ad7_332", gn = "_thumbs_11ad7_339", fn = "_bubble_11ad7_372", yn = "_toggles_11ad7_403", _n = "_toggleRow_11ad7_409", bn = "_toggleText_11ad7_418", vn = "_toggleHint_11ad7_425", wn = "_switchTrack_11ad7_445", kn = "_switchThumb_11ad7_470", xn = "_field_11ad7_498", Nn = "_selectValue_11ad7_538", Sn = "_selectChevron_11ad7_551", In = "_option_11ad7_575", Mn = "_optionCheck_11ad7_592", Cn = "_collapse_11ad7_607", Tn = "_reindex_11ad7_611", En = "_menuHighlight_11ad7_638", $n = "_menuItem_11ad7_653", An = "_menuIcon_11ad7_684", Ln = "_separator_11ad7_698", Rn = "_swap_11ad7_705", Dn = "_swapItem_11ad7_712", qn = "_swapIn_11ad7_716", On = "_swapOut_11ad7_720", Pn = "_shimmer_11ad7_742", Fn = "_stage_11ad7_750", Bn = "_shimmerLabel_11ad7_757", Hn = "_copyGlyph_11ad7_805", Wn = "_copyLayer_11ad7_816", zn = "_copyLabel_11ad7_834", Un = "_copySizer_11ad7_838", Kn = "_copyWord_11ad7_839", _ = {
  srOnly: Ot,
  iconButton: Pt,
  trigger: Ft,
  accentButton: Bt,
  selectTrigger: Ht,
  copy: Wt,
  switch: "_switch_11ad7_25",
  thumb: zt,
  menu: Ut,
  listbox: Kt,
  badgeDot: Vt,
  triggerIcon: Gt,
  triggerLabel: jt,
  labelMeasure: Yt,
  labelText: Qt,
  triggerChevron: Xt,
  layer: Jt,
  settings: Zt,
  settingsTitle: en,
  settingsGroup: tn,
  slider: nn,
  sliderHeader: sn,
  sliderLabel: rn,
  readout: on,
  number: an,
  column: cn,
  sizer: ln,
  glyph: dn,
  suffix: un,
  control: hn,
  track: pn,
  fill: mn,
  thumbs: gn,
  bubble: fn,
  toggles: yn,
  toggleRow: _n,
  toggleText: bn,
  toggleHint: vn,
  switchTrack: wn,
  switchThumb: kn,
  field: xn,
  selectValue: Nn,
  selectChevron: Sn,
  option: In,
  optionCheck: Mn,
  collapse: Cn,
  reindex: Tn,
  menuHighlight: En,
  menuItem: $n,
  menuIcon: An,
  separator: Ln,
  swap: Rn,
  swapItem: Dn,
  swapIn: qn,
  swapOut: On,
  shimmer: Pn,
  stage: Fn,
  shimmerLabel: Bn,
  copyGlyph: Hn,
  copyLayer: Wn,
  copyLabel: zn,
  copySizer: Un,
  copyWord: Kn
};
function ce({ swapKey: e, children: n, className: s, itemClassName: r }) {
  const a = le(), i = S({ key: e, node: n }), [o, u] = L({ key: e, leaving: null, n: 0 });
  let l = o;
  return l.key !== e && (l = { key: e, leaving: a ? null : i.current.node, n: l.n + 1 }, u(l)), i.current = { key: e, node: n }, /* @__PURE__ */ d("span", { className: s ? `${_.swap} ${s}` : _.swap, children: [
    /* @__PURE__ */ t("span", { className: [_.swapItem, l.n && !a ? _.swapIn : "", r].filter(Boolean).join(" "), children: n }, `in-${l.n}`),
    l.leaving !== null && /* @__PURE__ */ t(
      "span",
      {
        className: [_.swapItem, _.swapOut, r].filter(Boolean).join(" "),
        "aria-hidden": "true",
        onAnimationEnd: (m) => m.target === m.currentTarget && u((g) => g.n === l.n ? { ...g, leaving: null } : g),
        children: l.leaving
      },
      `out-${l.n}`
    )
  ] });
}
function et({ open: e, className: n, children: s }) {
  const r = le(), a = S(null), [i, o] = L(e), u = S(!1);
  return e && !i && (u.current = !0, o(!0)), K(() => {
    const l = a.current;
    if (l)
      if (e) {
        if (!u.current) return;
        u.current = !1, l.style.height = "0px", l.style.opacity = "0", ae(l, !0, { reduced: r });
      } else ae(l, !1, { reduced: r, onDone: () => o(!1) });
  }, [e, i, r]), i ? /* @__PURE__ */ t("div", { ref: a, className: n, inert: !e || void 0, children: s }) : null;
}
const we = 1500, Vn = 500, Gn = 300, jn = [
  [-4.4, 0],
  [-3.3, 50],
  [-2.64, 90],
  [-2.2, 100],
  [-1.76, 90],
  [-1.1, 50],
  [0, 0]
];
function Yn(e, n) {
  const s = (e * 100).toFixed(2), r = e * 4.4, a = (o) => `color-mix(in oklab, var(--ts-highlight) ${(o * n).toFixed(1)}%, var(--ts-base))`;
  return `linear-gradient(90deg, var(--ts-base), ${jn.map(([o, u]) => `${a(u)} calc(${s}% + ${(r + o).toFixed(3)}em)`).join(", ")}, var(--ts-base))`;
}
function re({ children: e }) {
  const n = S(null), s = le();
  return H(() => {
    const r = n.current;
    if (!r || s) return;
    let a = 0;
    const i = performance.now(), o = (u) => {
      const l = u - i, m = we + Vn, g = l % m;
      r.style.backgroundImage = Yn(g > we ? 0 : g / we, Math.min(1, l / Gn)), a = requestAnimationFrame(o);
    };
    return a = requestAnimationFrame(o), () => cancelAnimationFrame(a);
  }, [s]), /* @__PURE__ */ t("span", { className: _.shimmer, "data-state": s ? "idle" : "active", "aria-busy": "true", children: /* @__PURE__ */ t("span", { className: _.stage, children: /* @__PURE__ */ t("span", { ref: n, className: _.shimmerLabel, children: e }) }) });
}
function Qn({ value: e, className: n }) {
  const s = S(null), r = S(e), a = S(null), i = le();
  return K(() => {
    const o = s.current;
    if (!(!o || r.current === e)) {
      if (a.current?.(), i) {
        r.current = e, o.textContent = String(e);
        return;
      }
      a.current = ye(r.current, e, Ze, (u) => {
        r.current = u, o.textContent = String(Math.round(u));
      }, () => {
        r.current = e, o.textContent = String(e);
      });
    }
  }, [e, i]), H(() => () => a.current?.(), []), /* @__PURE__ */ t("span", { ref: s, className: n, children: Math.round(r.current) });
}
const de = { idle: "Copy chunk", copied: "Copied", failed: "Failed" };
function Xn({ text: e }) {
  const [n, s] = L("idle"), r = S(0);
  H(() => () => clearTimeout(r.current), []);
  const a = async () => {
    let i = "copied";
    try {
      await navigator.clipboard.writeText(e);
    } catch {
      i = "failed";
    }
    s(i), clearTimeout(r.current), r.current = window.setTimeout(() => s("idle"), 2e3);
  };
  return /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ d("button", { type: "button", className: _.copy, "aria-label": "Copy chunk", "data-copy-state": n, onClick: a, children: [
      /* @__PURE__ */ t("span", { className: _.copyGlyph, "data-state": n, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: _.copyLayer, children: n === "copied" ? /* @__PURE__ */ t(me, {}) : /* @__PURE__ */ t($t, {}) }, n === "copied" ? "check" : "copy") }),
      /* @__PURE__ */ d("span", { className: _.copyLabel, "aria-hidden": "true", children: [
        Object.keys(de).map((i) => /* @__PURE__ */ t("span", { className: _.copySizer, children: de[i] }, i)),
        /* @__PURE__ */ t("span", { className: _.copyWord, children: de[n] }, n)
      ] })
    ] }),
    /* @__PURE__ */ t("span", { className: _.srOnly, role: "status", "aria-live": "polite", children: n === "idle" ? "" : `Copy chunk: ${de[n]}` })
  ] });
}
const ue = 8;
function Jn(e, n, s, r = 6) {
  const a = n.getBoundingClientRect(), i = e.offsetWidth, o = e.offsetHeight, u = a.bottom + r, l = a.top - r - o, m = u + o <= innerHeight - ue || l < ue ? u : l, g = s === "start" ? a.left : a.right - i;
  e.style.left = `${Math.max(ue, Math.min(g, innerWidth - i - ue))}px`, e.style.top = `${m}px`, e.dataset.side = m === u ? "bottom" : "top", e.style.setProperty("--kb-origin", `${s === "start" ? "0%" : "100%"} ${m === u ? "0%" : "100%"}`);
}
function Me(e, n, s, r, a = 6) {
  K(() => {
    const i = n.current, o = s.current;
    if (!e || !i || !o) return;
    const u = () => Jn(i, o, r, a);
    u();
    const l = new ResizeObserver(u);
    return l.observe(i), addEventListener("resize", u), addEventListener("scroll", u, !0), () => {
      l.disconnect(), removeEventListener("resize", u), removeEventListener("scroll", u, !0);
    };
  }, [e, n, s, r, a]);
}
function Ce(e, n, s) {
  H(() => {
    if (!e) return;
    const r = (a) => {
      const i = a.target;
      n.some((o) => o.current?.contains(i)) || s();
    };
    return document.addEventListener("pointerdown", r), () => document.removeEventListener("pointerdown", r);
  });
}
const Zn = "_tokens_1duwc_3", _e = {
  tokens: Zn
};
function Ne({ checked: e, onCheckedChange: n, label: s }) {
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": e,
      "data-state": e ? "checked" : "unchecked",
      value: "on",
      "aria-label": s,
      className: _.switch,
      onClick: () => n(!e),
      children: /* @__PURE__ */ t("span", { className: _.switchTrack, children: /* @__PURE__ */ t("span", { className: _.switchThumb }) })
    }
  );
}
function He({ value: e, suffix: n }) {
  const s = String(e).split("");
  return /* @__PURE__ */ d("span", { className: _.number, children: [
    s.map((r, a) => {
      const i = Number(r);
      return /* @__PURE__ */ d("span", { className: _.column, children: [
        /* @__PURE__ */ t("span", { className: _.sizer, children: "0" }),
        Array.from({ length: 10 }, (o, u) => {
          const l = (u - i + 15) % 10 - 5;
          return /* @__PURE__ */ t("span", { className: _.glyph, "data-on": u === i || void 0, style: { transform: l ? `translateY(${(l * 1.05).toFixed(2)}em)` : "none" }, children: u }, u);
        })
      ] }, s.length - a);
    }),
    n && /* @__PURE__ */ t("span", { className: _.suffix, children: n })
  ] });
}
function ke({ label: e, value: n, min: s, max: r, step: a, bigStep: i, unit: o = "", onValueChange: u }) {
  const l = te(), m = S(null), g = S(null), [y, v] = L(!1), N = S(0), w = S(!1), k = r > s ? (Math.min(r, Math.max(s, n)) - s) / (r - s) * 100 : 0, C = `${n}${o ? ` ${o}` : ""}`;
  H(() => () => clearTimeout(N.current), []);
  const h = () => {
    v(!0), clearTimeout(N.current), N.current = window.setTimeout(() => !w.current && v(!1), 1100);
  }, f = (T) => {
    const R = Math.min(r, Math.max(s, Math.round((T - s) / a) * a + s));
    R !== n && u(R);
  }, b = (T) => {
    const R = T.shiftKey ? i : a, F = {
      ArrowRight: n + R,
      ArrowUp: n + R,
      ArrowLeft: n - R,
      ArrowDown: n - R,
      PageUp: n + i,
      PageDown: n - i,
      Home: s,
      End: r
    };
    T.key in F && (T.preventDefault(), f(F[T.key]), h());
  }, p = (T) => {
    const R = m.current.getBoundingClientRect(), F = R.width - 22, D = Math.min(1, Math.max(0, (T - R.left - 11) / F));
    f(s + D * (r - s));
  }, I = (T) => {
    T.button === 0 && (T.preventDefault(), w.current = !0, T.currentTarget.setPointerCapture(T.pointerId), g.current?.focus({ preventScroll: !0 }), v(!0), p(T.clientX));
  }, A = () => {
    w.current = !1, h();
  };
  return /* @__PURE__ */ d("div", { className: _.slider, children: [
    /* @__PURE__ */ d("div", { className: _.sliderHeader, children: [
      /* @__PURE__ */ t("span", { id: l, className: _.sliderLabel, children: e }),
      /* @__PURE__ */ t("span", { className: _.readout, "aria-hidden": "true", children: /* @__PURE__ */ t(He, { value: n, suffix: o ? ` ${o}` : void 0 }) })
    ] }),
    /* @__PURE__ */ d(
      "div",
      {
        ref: m,
        className: _.control,
        onPointerDown: I,
        onPointerMove: (T) => w.current && p(T.clientX),
        onPointerUp: A,
        onPointerCancel: A,
        children: [
          /* @__PURE__ */ t("div", { className: _.track, children: /* @__PURE__ */ t("div", { className: _.fill, style: { clipPath: `inset(0px ${(100 - k).toFixed(3)}% 0px 0% round 999px)` } }) }),
          /* @__PURE__ */ d("div", { className: _.thumbs, children: [
            /* @__PURE__ */ t(
              "div",
              {
                ref: g,
                role: "slider",
                className: _.thumb,
                tabIndex: 0,
                "aria-labelledby": l,
                "aria-valuemin": s,
                "aria-valuemax": r,
                "aria-valuenow": n,
                "aria-valuetext": C,
                "aria-orientation": "horizontal",
                style: { left: `${k}%` },
                onKeyDown: b,
                onBlur: () => v(!1)
              }
            ),
            /* @__PURE__ */ t("span", { className: _.bubble, "data-visible": y || void 0, style: { left: `${k}%` }, "aria-hidden": "true", children: /* @__PURE__ */ t(He, { value: n, suffix: o ? ` ${o}` : void 0 }) })
          ] })
        ]
      }
    )
  ] });
}
function es({ id: e, value: n, options: s, onValueChange: r }) {
  const a = te(), [i, o] = L(!1), [u, l] = L(0), [m, g] = L(0), y = S(null), v = S(null), N = s.find((f) => f.value === n) ?? s[0];
  Me(i, v, y, "start", 4), Ce(i, [v, y], () => o(!1)), H(() => {
    i && v.current?.focus();
  }, [i]);
  const w = () => {
    g(y.current?.offsetWidth ?? 0), l(Math.max(0, s.findIndex((f) => f.value === n))), o(!0);
  }, k = () => {
    o(!1), y.current?.focus();
  }, C = (f) => {
    const b = s[f];
    b && b.value !== n && r(b.value), k();
  }, h = (f) => {
    const p = {
      ArrowDown: () => l((I) => Math.min(s.length - 1, I + 1)),
      ArrowUp: () => l((I) => Math.max(0, I - 1)),
      Home: () => l(0),
      End: () => l(s.length - 1),
      Enter: () => C(u),
      " ": () => C(u),
      Escape: () => k(),
      Tab: () => o(!1)
    }[f.key];
    p && (f.key !== "Tab" && f.preventDefault(), f.stopPropagation(), p());
  };
  return /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ d(
      "button",
      {
        ref: y,
        id: e,
        type: "button",
        role: "combobox",
        "aria-expanded": i,
        "aria-controls": i ? a : void 0,
        "aria-autocomplete": "none",
        "data-state": i ? "open" : "closed",
        className: _.selectTrigger,
        onClick: () => i ? o(!1) : w(),
        onKeyDown: (f) => {
          (f.key === "Enter" || f.key === " " || f.key === "ArrowDown" || f.key === "ArrowUp") && (f.preventDefault(), w());
        },
        children: [
          /* @__PURE__ */ t("span", { className: _.srOnly, children: N?.label }),
          /* @__PURE__ */ t("span", { className: _.selectValue, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { children: N?.label }, N?.value) }),
          /* @__PURE__ */ t("span", { className: _.selectChevron, "aria-hidden": "true", children: /* @__PURE__ */ t(Qe, {}) })
        ]
      }
    ),
    i && Ie(
      /* @__PURE__ */ t("div", { className: `${_e.tokens} ${_.layer}`, children: /* @__PURE__ */ t(
        "div",
        {
          ref: v,
          id: a,
          role: "listbox",
          tabIndex: -1,
          "data-state": "open",
          className: _.listbox,
          style: { minWidth: m },
          "aria-activedescendant": `${a}-${u}`,
          onKeyDown: h,
          children: s.map((f, b) => /* @__PURE__ */ d(
            "div",
            {
              id: `${a}-${b}`,
              role: "option",
              "aria-selected": f.value === n,
              "data-state": f.value === n ? "checked" : "unchecked",
              "data-highlighted": b === u ? "" : void 0,
              className: _.option,
              onPointerMove: () => l(b),
              onClick: () => C(b),
              children: [
                /* @__PURE__ */ t("span", { children: f.label }),
                f.value === n && /* @__PURE__ */ t("span", { className: _.optionCheck, "aria-hidden": "true", children: /* @__PURE__ */ t(me, {}) })
              ]
            },
            f.value
          ))
        }
      ) }),
      document.body
    )
  ] });
}
const ts = "Support knowledge base", ns = {
  chunkSize: 512,
  overlap: 64,
  topK: 4,
  hybrid: !0,
  rerank: !1,
  embeddingModel: "general-v2"
}, ss = [
  { value: "general-v2", label: "General embed v2, 1,024 dims" },
  { value: "general-v2-large", label: "General embed v2 large, 3,072 dims" },
  { value: "multilingual-v2", label: "Multilingual embed v2, 1,024 dims" },
  { value: "compact-v2", label: "Compact embed v2, 384 dims" }
], rs = [
  { id: "refunds", name: "Refund and cancellation policy.pdf", kind: "pdf", pages: 12, chunks: 45, tokens: 19800, status: "indexed", note: "Uploaded Oct 14" },
  { id: "soc2", name: "SOC 2 Type II report summary.pdf", kind: "pdf", pages: 38, chunks: 159, tokens: 71200, status: "indexed", note: "Uploaded Oct 9" },
  { id: "onboarding", name: "Employee onboarding guide", kind: "notion", pages: 24, chunks: 82, tokens: 36500, status: "indexed", note: "Synced 2h ago" },
  {
    id: "questionnaire",
    name: "Security questionnaire answers",
    kind: "drive",
    pages: 18,
    chunks: 68,
    tokens: 30100,
    status: "failed",
    failedStep: "embed",
    progress: 0.6,
    error: "Embedding timed out after 41 of 68 chunks"
  },
  { id: "help-center", name: "help.copperline.dev", kind: "web", pages: 86, chunks: 296, tokens: 132450, status: "parse", progress: 0.7 }
], os = {
  pdf: { id: "travel", name: "Travel and expense policy.pdf", kind: "pdf", pages: 9, chunks: 30, tokens: 13400, note: "Uploaded just now" },
  notion: { id: "runbook", name: "Incident response runbook", kind: "notion", pages: 15, chunks: 50, tokens: 22030, note: "Synced just now" },
  drive: { id: "pricing", name: "Q4 pricing FAQ", kind: "drive", pages: 6, chunks: 18, tokens: 7800, note: "Synced just now" },
  web: { id: "changelog", name: "copperline.dev/changelog", kind: "web", pages: 40, chunks: 87, tokens: 38700, note: "Crawled just now" }
}, We = { pages: 1, chunks: 4, tokens: 1600, note: "Uploaded just now" }, tt = ".pdf,.doc,.docx,.md,.markdown,.txt,.html", as = "Unsupported file type. Use PDF, DOCX, Markdown or TXT";
function is(e) {
  const n = e.toLowerCase().match(/\.[a-z0-9]+$/)?.[0];
  return !!n && tt.split(",").includes(n);
}
const cs = {
  pdf: "PDF",
  notion: "Notion page",
  drive: "Google Drive doc",
  web: "Website crawl",
  file: "File"
}, ls = [
  { kind: "pdf", label: "PDF document", added: "PDF added" },
  { kind: "notion", label: "Notion page", added: "Notion page added" },
  { kind: "drive", label: "Google Drive doc", added: "Drive doc added" },
  { kind: "web", label: "Website crawl", added: "Website added" }
];
function ds(e, n, s) {
  H(() => {
    const r = n.current;
    if (!e || !r) return;
    const a = (i) => {
      i.key !== "Escape" || i.defaultPrevented || (i.preventDefault(), s());
    };
    return r.addEventListener("keydown", a), () => r.removeEventListener("keydown", a);
  });
}
function us({ settings: e, onChange: n, models: s, reindexCount: r, needsReindex: a, onReindex: i }) {
  const o = te(), u = te(), [l, m] = L(!1), g = S(null), y = S(null), v = a && r > 0;
  Me(l, y, g, "end", 6);
  const N = (w) => {
    m(!1), w && g.current?.focus();
  };
  return Ce(l, [y, g], () => N(!1)), ds(l, y, () => N(!0)), H(() => {
    l && y.current?.focus();
  }, [l]), /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ d(
      "button",
      {
        ref: g,
        type: "button",
        className: _.iconButton,
        "aria-label": a ? "Retrieval settings, re-index needed" : "Retrieval settings",
        "aria-haspopup": "dialog",
        "aria-expanded": l,
        "data-state": l ? "open" : "closed",
        onClick: () => l ? N(!1) : m(!0),
        children: [
          /* @__PURE__ */ t(kt, {}),
          a && /* @__PURE__ */ t("span", { className: _.badgeDot, "aria-hidden": "true" })
        ]
      }
    ),
    l && Ie(
      /* @__PURE__ */ t("div", { className: `${_e.tokens} ${_.layer}`, children: /* @__PURE__ */ d("div", { ref: y, role: "dialog", "aria-labelledby": o, tabIndex: -1, "data-state": "open", className: _.settings, children: [
        /* @__PURE__ */ t("p", { id: o, className: _.settingsTitle, children: "Retrieval settings" }),
        /* @__PURE__ */ d("div", { className: _.settingsGroup, children: [
          /* @__PURE__ */ t(
            ke,
            {
              label: "Chunk size",
              value: e.chunkSize,
              min: 128,
              max: 2048,
              step: 64,
              bigStep: 192,
              unit: "tokens",
              onValueChange: (w) => n({ chunkSize: w })
            }
          ),
          /* @__PURE__ */ t(
            ke,
            {
              label: "Overlap",
              value: e.overlap,
              min: 0,
              max: Math.floor(e.chunkSize / 2),
              step: 16,
              bigStep: 32,
              unit: "tokens",
              onValueChange: (w) => n({ overlap: w })
            }
          ),
          /* @__PURE__ */ t(ke, { label: "Top k", value: e.topK, min: 1, max: 10, step: 1, bigStep: 1, onValueChange: (w) => n({ topK: w }) })
        ] }),
        /* @__PURE__ */ d("div", { className: _.toggles, children: [
          /* @__PURE__ */ d("label", { className: _.toggleRow, children: [
            /* @__PURE__ */ d("span", { className: _.toggleText, children: [
              /* @__PURE__ */ t("span", { children: "Hybrid search" }),
              /* @__PURE__ */ t("span", { className: _.toggleHint, children: "Blend keyword matches with vectors" })
            ] }),
            /* @__PURE__ */ t(Ne, { label: "Hybrid search", checked: e.hybrid, onCheckedChange: (w) => n({ hybrid: w }) })
          ] }),
          /* @__PURE__ */ d("label", { className: _.toggleRow, children: [
            /* @__PURE__ */ d("span", { className: _.toggleText, children: [
              /* @__PURE__ */ t("span", { children: "Reranking" }),
              /* @__PURE__ */ t("span", { className: _.toggleHint, children: "Re-score the top 20 with a cross-encoder" })
            ] }),
            /* @__PURE__ */ t(Ne, { label: "Reranking", checked: e.rerank, onCheckedChange: (w) => n({ rerank: w }) })
          ] })
        ] }),
        /* @__PURE__ */ d("div", { className: _.field, children: [
          /* @__PURE__ */ t("label", { htmlFor: u, children: "Embedding model" }),
          /* @__PURE__ */ t(es, { id: u, value: e.embeddingModel, options: s, onValueChange: (w) => n({ embeddingModel: w }) })
        ] }),
        /* @__PURE__ */ t(et, { open: v, className: _.collapse, children: /* @__PURE__ */ d("div", { className: _.reindex, children: [
          /* @__PURE__ */ d("p", { children: [
            "Chunking or the model changed. Re-index ",
            r,
            " ",
            r === 1 ? "source" : "sources",
            " to apply it."
          ] }),
          /* @__PURE__ */ t("button", { type: "button", className: _.accentButton, onClick: i, children: "Re-index" })
        ] }) })
      ] }) }),
      document.body
    )
  ] });
}
function hs({ added: e, onAdd: n, onFiles: s, fileInput: r }) {
  const i = `${te()}-trigger`, [o, u] = L(null), [l, m] = L(-1), g = S(null), y = S(null), v = S([]), N = [
    ...ls.map((p) => ({ key: p.kind, label: e.has(p.kind) ? p.added : p.label, disabled: e.has(p.kind), icon: /* @__PURE__ */ t(ge, { kind: p.kind }) })),
    { key: "upload", label: "Upload from computer", disabled: !1, icon: /* @__PURE__ */ t(Je, {}) }
  ];
  Me(!!o, y, g, "end", 6);
  const w = (p) => {
    u(null), m(-1), p && g.current?.focus();
  };
  Ce(!!o, [y, g], () => w(!1));
  const k = N.map((p, I) => p.disabled ? -1 : I).filter((p) => p >= 0), C = (p) => {
    m(p), v.current[p]?.focus();
  };
  H(() => {
    o === "keyboard" ? C(k[0] ?? 0) : o && y.current?.focus();
  }, [o]);
  const h = (p) => {
    const I = N[p];
    !I || I.disabled || (w(!0), I.key === "upload" ? r.current?.click() : n(I.key));
  }, f = (p) => {
    const I = k.indexOf(l), T = {
      ArrowDown: () => C(k[I < 0 ? 0 : Math.min(k.length - 1, I + 1)]),
      ArrowUp: () => C(k[I < 0 ? k.length - 1 : Math.max(0, I - 1)]),
      Home: () => C(k[0]),
      End: () => C(k[k.length - 1]),
      Enter: () => h(l),
      " ": () => h(l),
      Escape: () => w(!0),
      Tab: () => w(!1)
    }[p.key];
    T && (p.key !== "Tab" && p.preventDefault(), p.stopPropagation(), T());
  }, b = (() => {
    const p = v.current[l];
    return l < 0 || !p ? { opacity: 0 } : { opacity: 1, transform: `translateY(${p.offsetTop}px)`, height: p.offsetHeight };
  })();
  return /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ d(
      "button",
      {
        ref: g,
        id: i,
        type: "button",
        "aria-haspopup": "menu",
        "aria-expanded": !!o,
        "data-state": o ? "open" : "closed",
        className: _.trigger,
        onClick: (p) => o ? w(!1) : u(p.detail === 0 ? "keyboard" : "pointer"),
        onKeyDown: (p) => {
          (p.key === "ArrowDown" || p.key === "Enter" || p.key === " ") && (p.preventDefault(), u("keyboard"));
        },
        children: [
          /* @__PURE__ */ t("span", { className: _.triggerIcon, "aria-hidden": "true", children: /* @__PURE__ */ t(xt, {}) }),
          /* @__PURE__ */ d("span", { className: _.triggerLabel, children: [
            /* @__PURE__ */ t("span", { className: _.labelMeasure, "aria-hidden": "true", children: "Add source" }),
            /* @__PURE__ */ t("span", { className: _.labelText, children: "Add source" })
          ] }),
          /* @__PURE__ */ t(Qe, { className: _.triggerChevron })
        ]
      }
    ),
    /* @__PURE__ */ t(
      "input",
      {
        ref: r,
        type: "file",
        multiple: !0,
        hidden: !0,
        accept: tt,
        onChange: (p) => {
          const I = [...p.currentTarget.files ?? []];
          p.currentTarget.value = "", I.length && s(I);
        }
      }
    ),
    o && Ie(
      /* @__PURE__ */ t("div", { className: `${_e.tokens} ${_.layer}`, children: /* @__PURE__ */ d(
        "div",
        {
          ref: y,
          role: "menu",
          "aria-orientation": "vertical",
          "aria-labelledby": i,
          tabIndex: -1,
          "data-state": "open",
          className: _.menu,
          onKeyDown: f,
          children: [
            /* @__PURE__ */ t("span", { className: _.menuHighlight, "aria-hidden": "true", style: b }),
            N.map((p, I) => /* @__PURE__ */ d("div", { style: { display: "contents" }, children: [
              p.key === "upload" && /* @__PURE__ */ t("div", { role: "separator", "aria-orientation": "horizontal", className: _.separator }),
              /* @__PURE__ */ d(
                "div",
                {
                  ref: (A) => {
                    v.current[I] = A;
                  },
                  role: "menuitem",
                  tabIndex: -1,
                  "aria-disabled": p.disabled || void 0,
                  "data-disabled": p.disabled ? "" : void 0,
                  "data-highlighted": l === I ? "" : void 0,
                  className: _.menuItem,
                  style: { "--i": I },
                  onPointerMove: (A) => A.pointerType !== "touch" && !p.disabled && l !== I && C(I),
                  onPointerLeave: () => {
                    m(-1), y.current?.focus();
                  },
                  onClick: () => h(I),
                  children: [
                    /* @__PURE__ */ t("span", { className: _.menuIcon, "aria-hidden": "true", children: p.icon }),
                    p.label
                  ]
                }
              )
            ] }, p.key))
          ]
        }
      ) }),
      document.body
    )
  ] });
}
const ps = [
  { id: "refunds-0", sourceId: "refunds", index: 0, location: "p. 1", text: "Contents. 1 Scope. 2 Annual plans and refunds after 30 days. 3 Monthly plans. 4 Usage credits. 5 How to request a refund. 6 Chargebacks and disputes. Refund and cancellation policy, effective October 1, 2026." },
  { id: "refunds-2", sourceId: "refunds", index: 2, location: "p. 2", text: "Scope. This policy covers every Copperline subscription bought directly on copperline.dev, including monthly and annual plans, seat add-ons and usage credits. Purchases made through a reseller follow the reseller's own terms." },
  { id: "refunds-3", sourceId: "refunds", index: 3, location: "p. 3", text: "Annual plans. Annual plans can be refunded in full within 30 days of the original purchase date. After 30 days, we refund the unused months on a prorated basis when you cancel, minus any discount applied at checkout." },
  { id: "refunds-4", sourceId: "refunds", index: 4, location: "p. 3", text: "Monthly plans. Monthly plans are not refunded for partial months. When you cancel, your workspace stays active until the end of the current billing period and you will not be charged again." },
  { id: "refunds-5", sourceId: "refunds", index: 5, location: "p. 4", text: "Usage credits. Unused usage credits expire 12 months after purchase and are non-refundable, except where the law requires it. Credits granted as part of a promotion have no cash value." },
  { id: "refunds-6", sourceId: "refunds", index: 6, location: "p. 4", text: "Requesting a refund. Workspace owners can request a refund from Settings, Billing, Request refund, or by emailing billing@copperline.dev with the invoice number. Approved refunds reach the original payment method within 5 to 10 business days." },
  { id: "refunds-7", sourceId: "refunds", index: 7, location: "p. 5", text: "Chargebacks and disputes. If you open a chargeback while a refund request is pending, we pause the request until the dispute closes. Workspaces with an open dispute switch to read only." },
  { id: "help-center-0", sourceId: "help-center", index: 0, location: "/docs/billing/cancel", text: "Cancel your subscription. Workspace owners can cancel from Settings, Billing. Your plan stays active until the end of the billing period. For refunds after 30 days, see the refund policy." },
  { id: "help-center-1", sourceId: "help-center", index: 1, location: "/docs/billing/invoices", text: "Download invoices. Every invoice is listed under Settings, Billing, Invoices as a PDF. Add a VAT number or a billing address before the next renewal and it appears on future invoices." },
  { id: "help-center-3", sourceId: "help-center", index: 3, location: "/docs/security/encryption", text: "Encryption. Copperline encrypts customer data at rest and in transit. Enterprise workspaces can request the latest SOC 2 report and the security questionnaire from the trust center." },
  { id: "help-center-5", sourceId: "help-center", index: 5, location: "/docs/api-keys", text: "Rotate an API key. Open Settings, API keys and choose Rotate next to the key. The old key keeps working for 24 hours, so you can deploy the new one without downtime." },
  { id: "help-center-6", sourceId: "help-center", index: 6, location: "/docs/api-keys", text: "Restrict an API key. Keys can be limited to read only scopes or to a list of IP ranges. A restricted key returns a 403 error with the reason when a request falls outside its scope." },
  { id: "soc2-0", sourceId: "soc2", index: 0, location: "p. 2", text: "Glossary. Encryption at rest: data encrypted while it is stored. Encryption in transit: data encrypted while it moves between systems. Customer data: any data a customer uploads to or creates in Copperline." },
  { id: "soc2-2", sourceId: "soc2", index: 2, location: "p. 6", text: "System description. Copperline runs in two cloud regions, one in the United States and one in the European Union. Customer data is stored in managed PostgreSQL databases and object storage, with nightly snapshots kept for 35 days." },
  { id: "soc2-3", sourceId: "soc2", index: 3, location: "p. 7", text: "Control CC6.1, encryption. Customer data is encrypted at rest with AES-256, using keys held in a managed key service and rotated every 365 days. Data in transit is protected with TLS 1.2 or higher." },
  { id: "soc2-4", sourceId: "soc2", index: 4, location: "p. 7", text: "Control CC6.6, access. Production access requires single sign-on with a hardware security key and is granted just in time for up to 4 hours. Every session is logged and reviewed weekly by the security team." },
  { id: "soc2-5", sourceId: "soc2", index: 5, location: "p. 8", text: "Control CC7.2, monitoring. Security events are centralized and page the on-call engineer within 5 minutes. The auditor tested 25 sampled alerts and found no exceptions." },
  { id: "soc2-6", sourceId: "soc2", index: 6, location: "p. 8", text: "Exceptions noted. For 2 of 25 sampled leavers, access was removed after the 24 hour target, at 36 and 41 hours. Management has since automated deprovisioning from the HR system." },
  { id: "questionnaire-0", sourceId: "questionnaire", index: 0, location: "Q13", text: "Q13. Do you hold a current SOC 2 Type II report? Yes. Our latest report covers April 1 to September 30, 2026 and is available under NDA from the trust center." },
  { id: "questionnaire-1", sourceId: "questionnaire", index: 1, location: "Q14", text: "Q14. Do you encrypt customer data at rest? Yes. All customer data, including backups, is encrypted at rest with AES-256. Keys are managed in a cloud key service and rotated yearly." },
  { id: "questionnaire-2", sourceId: "questionnaire", index: 2, location: "Q15", text: "Q15. Do you support customer managed encryption keys? Not today. Customer managed keys are planned for the Enterprise plan in the first half of 2027." },
  { id: "questionnaire-3", sourceId: "questionnaire", index: 3, location: "Q16", text: "Q16. Where is customer data stored? Customers choose a US or EU region when they create a workspace. Data stays in that region, and backups stay in the same jurisdiction." },
  { id: "onboarding-0", sourceId: "onboarding", index: 0, location: "Welcome", text: "Welcome to Copperline. This guide covers your first weeks: what happens before day one, your first week, the accounts and laptop you get, and who to ask. We update it every quarter." },
  { id: "onboarding-1", sourceId: "onboarding", index: 1, location: "Before day one", text: "Before day one. IT ships your laptop to arrive two business days before your start date. Sign in with the temporary password from your welcome email, then register your hardware security key." },
  { id: "onboarding-2", sourceId: "onboarding", index: 2, location: "Week one", text: "Week one. Day 1 is setup and a team lunch. Day 2 is a product walkthrough with your onboarding buddy. On day 3 you shadow two customer calls, and by day 5 you ship your first small change." },
  { id: "onboarding-3", sourceId: "onboarding", index: 3, location: "Equipment", text: "Equipment. Engineers choose a 14 or 16 inch laptop; everyone else gets a 14 inch. Need a new laptop, a second monitor or a different keyboard? Ask in #it-help. Your manager approves anything over $500." },
  { id: "onboarding-4", sourceId: "onboarding", index: 4, location: "Accounts", text: "Accounts. Slack, Notion, Linear, Google Workspace and the HR portal are ready on day one. Production access is requested separately and needs the security training completed first." },
  { id: "onboarding-5", sourceId: "onboarding", index: 5, location: "First 30 days", text: "Your first 30 days. By day 30 you should know the product end to end, have met everyone on your team one to one, and agreed on 90 day goals with your manager." },
  { id: "travel-0", sourceId: "travel", index: 0, location: "p. 1", text: "Contents. 1 Booking travel. 2 Hotel limits by city. 3 Meals and per diem. 4 Submitting expenses. Travel and expense policy, effective November 1, 2026." },
  { id: "travel-1", sourceId: "travel", index: 1, location: "p. 2", text: "Booking travel. Book flights and hotels through the travel portal at least 14 days ahead. Economy class for flights under 6 hours; premium economy above that." },
  { id: "travel-2", sourceId: "travel", index: 2, location: "p. 3", text: "Hotel limits. Nightly limits are $250 in most US cities and $325 in New York, San Francisco and London. Anything above the limit needs your manager's approval before you book." },
  { id: "travel-3", sourceId: "travel", index: 3, location: "p. 4", text: "Meals. The daily meal allowance is $75 when you travel overnight. Alcohol is not reimbursed except at approved client dinners." },
  { id: "travel-4", sourceId: "travel", index: 4, location: "p. 5", text: "Submitting expenses. Submit receipts in the expense tool within 30 days. Reimbursements are paid with the next payroll run." },
  { id: "runbook-0", sourceId: "runbook", index: 0, location: "Overview", text: "Incident response runbook. Use this page when something is broken for customers: how to grade severity, who to page, and how to communicate until the incident is resolved." },
  { id: "runbook-1", sourceId: "runbook", index: 1, location: "Severity", text: "Severity levels. SEV1: customer data at risk or a full outage. SEV2: a core feature down for many customers. SEV3: degraded performance, or a workaround exists." },
  { id: "runbook-2", sourceId: "runbook", index: 2, location: "Paging", text: "Paging. For SEV1 and SEV2, page the on-call engineer through the paging tool and open a channel named #inc-date-topic. Post the first customer update within 30 minutes." },
  { id: "runbook-3", sourceId: "runbook", index: 3, location: "Review", text: "After the incident. Write the review within 5 business days. Reviews are blameless and list the follow-up tasks with an owner and a due date." },
  { id: "pricing-0", sourceId: "pricing", index: 0, location: "p. 1", text: "Q4 pricing FAQ. Answers for the sales and support teams about the new plans announced on October 15, 2026. Share the public version with customers, not this document." },
  { id: "pricing-1", sourceId: "pricing", index: 1, location: "p. 2", text: "What changes? The Team plan moves from $12 to $14 per seat per month. Business stays at $24. Usage credits now roll over for 12 months instead of 6." },
  { id: "pricing-2", sourceId: "pricing", index: 2, location: "p. 2", text: "Do existing customers keep their price? Yes. Annual plans keep their current price until renewal. Monthly plans move to the new price on January 1, 2027, with 60 days notice." },
  { id: "pricing-3", sourceId: "pricing", index: 3, location: "p. 3", text: "Discounts. Nonprofits and schools keep 50% off. Startup credits stay available through the partner program." },
  { id: "changelog-0", sourceId: "changelog", index: 0, location: "/changelog", text: "Changelog. Everything we shipped, newest first. Subscribe to the RSS feed or the monthly email to hear about releases." },
  { id: "changelog-1", sourceId: "changelog", index: 1, location: "/changelog/2026-10", text: "October 2026. Workspace exports now include comments and attachments, and large exports run in the background with an email when they are ready." },
  { id: "changelog-2", sourceId: "changelog", index: 2, location: "/changelog/2026-10", text: "Also in October. Restricted API keys, SAML single sign-on for the Business plan, and a new audit log that keeps 400 days of history." },
  { id: "changelog-3", sourceId: "changelog", index: 3, location: "/changelog/2026-09", text: "September 2026. Faster search across projects, keyboard shortcuts for every view, and a redesigned billing page." }
], ms = [
  { sourceId: "refunds", question: "Can I get a refund after 30 days?" },
  { sourceId: "soc2", question: "Is customer data encrypted at rest?" },
  { sourceId: "onboarding", question: "Who approves a new laptop?" },
  { sourceId: "help-center", question: "How do I rotate an API key?" },
  { sourceId: "travel", question: "What is the hotel limit in New York?" },
  { sourceId: "runbook", question: "Who do I page for a SEV2?" },
  { sourceId: "pricing", question: "Do existing customers keep their price?" },
  { sourceId: "changelog", question: "What shipped in October?" }
], gs = {
  "Can I get a refund after 30 days?": [["refunds-0", 0.9, 0.08, 0.86], ["help-center-0", 0.87, 0.47, 0.82], ["refunds-3", 0.84, 0.96, 0.79], ["refunds-6", 0.77, 0.61, 0.76], ["refunds-4", 0.75, 0.22, 0.8], ["refunds-5", 0.67, 0.12, 0.71], ["refunds-2", 0.6, 0.05, 0.68], ["refunds-7", 0.6, 0.04, 0.62]],
  "Is customer data encrypted at rest?": [["soc2-0", 0.92, 0.11, 0.88], ["help-center-3", 0.86, 0.52, 0.81], ["soc2-3", 0.85, 0.97, 0.8], ["questionnaire-1", 0.82, 0.95, 0.77], ["soc2-2", 0.79, 0.27, 0.82], ["questionnaire-3", 0.76, 0.31, 0.78], ["questionnaire-2", 0.68, 0.4, 0.69], ["soc2-4", 0.62, 0.09, 0.7]],
  "Who approves a new laptop?": [["onboarding-3", 0.81, 0.95, 0.75], ["onboarding-0", 0.78, 0.06, 0.84], ["onboarding-1", 0.78, 0.33, 0.83], ["onboarding-4", 0.67, 0.07, 0.76], ["onboarding-2", 0.62, 0.04, 0.71], ["onboarding-5", 0.58, 0.1, 0.66]],
  "How do I rotate an API key?": [["help-center-6", 0.86, 0.18, 0.87], ["help-center-5", 0.84, 0.97, 0.79], ["soc2-3", 0.8, 0.06, 0.8], ["questionnaire-1", 0.72, 0.04, 0.7], ["soc2-4", 0.68, 0.05, 0.72]],
  "What is the hotel limit in New York?": [["travel-2", 0.86, 0.96, 0.81], ["travel-0", 0.79, 0.07, 0.82], ["travel-3", 0.65, 0.11, 0.74], ["travel-4", 0.62, 0.05, 0.7]],
  "Who do I page for a SEV2?": [["runbook-2", 0.85, 0.94, 0.8], ["runbook-0", 0.8, 0.09, 0.83], ["runbook-1", 0.77, 0.38, 0.79], ["runbook-3", 0.6, 0.07, 0.68]],
  "Do existing customers keep their price?": [["pricing-2", 0.85, 0.95, 0.8], ["pricing-0", 0.79, 0.1, 0.84], ["pricing-1", 0.67, 0.3, 0.77], ["pricing-3", 0.61, 0.06, 0.66]],
  "What shipped in October?": [["changelog-0", 0.82, 0.12, 0.85], ["changelog-2", 0.78, 0.93, 0.8], ["changelog-1", 0.76, 0.44, 0.78], ["changelog-3", 0.62, 0.2, 0.7]]
}, fs = new Set(
  "a about after all also am an and any are as at be been before but by can could did do does for from get got had has have how i if in into is it its me my no not of on or our should so than that the their them then there these they this those to was we were what when where which who whom why will with would you your".split(
    " "
  )
), ys = ["ations", "ation", "ions", "ion", "ings", "ing", "ables", "able", "ed", "es", "s"];
function Te(e) {
  let n = e.toLowerCase();
  for (const s of ys)
    if (n.length - s.length >= 3 && n.endsWith(s)) {
      n = n.slice(0, -s.length);
      break;
    }
  return n.length > 3 && n.endsWith("e") ? n.slice(0, -1) : n;
}
const Ee = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;
function nt(e) {
  const n = /* @__PURE__ */ new Set();
  for (const [s] of e.matchAll(Ee)) {
    const r = s.toLowerCase();
    r.length < 2 || fs.has(r) || n.add(Te(r));
  }
  return n;
}
function _s(e, n) {
  const s = [];
  let r = 0, a = null;
  const i = (o) => {
    a && (a.start > r && s.push({ text: e.slice(r, a.start), hit: !1 }), s.push({ text: e.slice(a.start, a.end), hit: !0 }), r = a.end, a = null), o > r && (s.push({ text: e.slice(r, o), hit: !1 }), r = o);
  };
  for (const o of e.matchAll(Ee)) {
    const u = o.index ?? 0, l = u + o[0].length;
    if (n.has(Te(o[0]))) {
      if (a && /^\s+$/.test(e.slice(a.end, u))) {
        a.end = l;
        continue;
      }
      a && i(a.end), a = { start: u, end: l };
    }
  }
  return a && i(a.end), i(e.length), s;
}
const st = (e) => e.trim().toLowerCase().replace(/\s+/g, " ").replace(/[?.!]+$/, ""), bs = new Map(Object.entries(gs).map(([e, n]) => [st(e), n])), ze = (e) => Math.round(Math.min(0.99, Math.max(0, e)) * 100) / 100;
function vs(e, n, s, r) {
  const a = new Map(s.map((m) => [m.id, m])), i = bs.get(st(e)), o = (m, g, y) => {
    const v = (N) => s.find((w) => w.sourceId === m.sourceId && w.index === m.index + N);
    return {
      id: m.id,
      sourceId: m.sourceId,
      text: m.text,
      location: m.location,
      similarity: g,
      relevance: y,
      before: v(-1)?.text,
      after: v(1)?.text
    };
  };
  if (i)
    return i.map(([m, g, y, v]) => ({ c: a.get(m), sim: n.hybrid ? g : v, rel: y })).filter((m) => !!m.c && r.has(m.c.sourceId)).sort((m, g) => g.sim - m.sim).map(({ c: m, sim: g, rel: y }) => o(m, g, y));
  const u = nt(e);
  if (!u.size) return [];
  const l = [];
  for (const m of s) {
    if (!r.has(m.sourceId)) continue;
    const g = [...m.text.matchAll(Ee)].map((f) => Te(f[0])), y = new Set(g.filter((f) => u.has(f)));
    if (!y.size) continue;
    const v = y.size / u.size, N = g.filter((f) => u.has(f)).length, w = g.slice(0, 8).some((f) => u.has(f)) ? 1 : 0, k = 0.4 + 0.34 * v + 0.12 * Math.min(1, N / 5), C = n.hybrid ? k + 0.06 * w : k, h = v ** 2 * 0.9 + 0.05 * w;
    l.push(o(m, ze(C), ze(h)));
  }
  return l.sort((m, g) => g.similarity - m.similarity).slice(0, 20);
}
const ws = "_root_gw3vo_1", ks = "_srOnly_gw3vo_19", xs = "_tabular_gw3vo_31", Ns = "_dot_gw3vo_35", Ss = "_link_gw3vo_47", Is = "_rowAction_gw3vo_47", Ms = "_suggestion_gw3vo_47", Cs = "_resultHead_gw3vo_47", Ts = "_clear_gw3vo_47", Es = "_accentButton_gw3vo_56 _accentButton_11ad7_18", $s = "_header_gw3vo_66", As = "_titleBlock_gw3vo_74", Ls = "_title_gw3vo_74", Rs = "_summary_gw3vo_90", Ds = "_summaryModel_gw3vo_101", qs = "_actions_gw3vo_107", Os = "_tabs_gw3vo_115", Ps = "_tabCount_gw3vo_124", Fs = "_tabStatus_gw3vo_130", Bs = "_statusItem_gw3vo_139", Hs = "_failIcon_gw3vo_145", Ws = "_okIcon_gw3vo_146", zs = "_spinner_gw3vo_155", Us = "_body_gw3vo_173", Ks = "_panel_gw3vo_178", Vs = "_collapse_gw3vo_189", Gs = "_columns_gw3vo_194", js = "_stepLabels_gw3vo_208", Ys = "_notice_gw3vo_214", Qs = "_sourceList_gw3vo_228", Xs = "_sourceItem_gw3vo_234", Js = "_sourceRow_gw3vo_238", Zs = "_sourceMark_gw3vo_260", er = "_sourceMain_gw3vo_269", tr = "_sourceName_gw3vo_276", nr = "_sourceMeta_gw3vo_285", sr = "_metaItem_gw3vo_291", rr = "_note_gw3vo_302", or = "_count_gw3vo_306", ar = "_failText_gw3vo_310", ir = "_pipeline_gw3vo_324", cr = "_segment_gw3vo_332", lr = "_segmentFill_gw3vo_339", dr = "_sourceEnd_gw3vo_360", ur = "_percent_gw3vo_372", hr = "_drop_gw3vo_406", pr = "_dropIcon_gw3vo_427", mr = "_dropText_gw3vo_438", gr = "_dropHint_gw3vo_444", fr = "_query_gw3vo_472", yr = "_queryIcon_gw3vo_488", _r = "_queryInput_gw3vo_494", br = "_clearSlot_gw3vo_515", vr = "_resultsBar_gw3vo_556", wr = "_resultsStatus_gw3vo_568", kr = "_barItem_gw3vo_573", xr = "_rerank_gw3vo_579", Nr = "_idle_gw3vo_590", Sr = "_idleText_gw3vo_594", Ir = "_suggestions_gw3vo_601", Mr = "_suggestionMark_gw3vo_629", Cr = "_suggestionText_gw3vo_635", Tr = "_suggestionGo_gw3vo_641", Er = "_skeletons_gw3vo_663", $r = "_skeleton_gw3vo_663", Ar = "_results_gw3vo_556", Lr = "_result_gw3vo_47", Rr = "_rank_gw3vo_778", Dr = "_where_gw3vo_786", qr = "_resultMark_gw3vo_795", Or = "_whereName_gw3vo_801", Pr = "_whereLoc_gw3vo_809", Fr = "_deltaSlot_gw3vo_819", Br = "_delta_gw3vo_819", Hr = "_score_gw3vo_848", Wr = "_scoreTrack_gw3vo_854", zr = "_scoreFill_gw3vo_863", Ur = "_scoreValue_gw3vo_876", Kr = "_resultBody_gw3vo_884", Vr = "_neighbour_gw3vo_888", Gr = "_ctxLabel_gw3vo_898", jr = "_neighbourText_gw3vo_905", Yr = "_focus_gw3vo_916", Qr = "_excerptClip_gw3vo_925", Xr = "_excerpt_gw3vo_925", Jr = "_hit_gw3vo_952", Zr = "_ctxFoot_gw3vo_962", eo = "_ctxMeta_gw3vo_975", to = "_empty_gw3vo_981", no = "_emptyTitle_gw3vo_991", so = "_emptyText_gw3vo_996", c = {
  root: ws,
  srOnly: ks,
  tabular: xs,
  dot: Ns,
  link: Ss,
  rowAction: Is,
  suggestion: Ms,
  resultHead: Cs,
  clear: Ts,
  accentButton: Es,
  header: $s,
  titleBlock: As,
  title: Ls,
  summary: Rs,
  summaryModel: Ds,
  actions: qs,
  tabs: Os,
  tabCount: Ps,
  tabStatus: Fs,
  statusItem: Bs,
  failIcon: Hs,
  okIcon: Ws,
  spinner: zs,
  body: Us,
  panel: Ks,
  collapse: Vs,
  columns: Gs,
  stepLabels: js,
  notice: Ys,
  sourceList: Qs,
  sourceItem: Xs,
  sourceRow: Js,
  sourceMark: Zs,
  sourceMain: er,
  sourceName: tr,
  sourceMeta: nr,
  metaItem: sr,
  note: rr,
  count: or,
  failText: ar,
  pipeline: ir,
  segment: cr,
  segmentFill: lr,
  sourceEnd: dr,
  percent: ur,
  drop: hr,
  dropIcon: pr,
  dropText: mr,
  dropHint: gr,
  query: fr,
  queryIcon: yr,
  queryInput: _r,
  clearSlot: br,
  resultsBar: vr,
  resultsStatus: wr,
  barItem: kr,
  rerank: xr,
  idle: Nr,
  idleText: Sr,
  suggestions: Ir,
  suggestionMark: Mr,
  suggestionText: Cr,
  suggestionGo: Tr,
  skeletons: Er,
  skeleton: $r,
  results: Ar,
  result: Lr,
  rank: Rr,
  where: Dr,
  resultMark: qr,
  whereName: Or,
  whereLoc: Pr,
  deltaSlot: Fr,
  delta: Br,
  score: Hr,
  scoreTrack: Wr,
  scoreFill: zr,
  scoreValue: Ur,
  resultBody: Kr,
  neighbour: Vr,
  ctxLabel: Gr,
  neighbourText: jr,
  focus: Yr,
  excerptClip: Qr,
  excerpt: Xr,
  hit: Jr,
  ctxFoot: Zr,
  ctxMeta: eo,
  empty: to,
  emptyTitle: no,
  emptyText: so
}, ro = 440;
function oo({ settings: e, run: n, simulated: s, indexVersion: r, announce: a, reduced: i }) {
  const [o, u] = L(""), [l, m] = L({ kind: "idle" }), [g, y] = L(e.rerank), [v, N] = L(!1), [w, k] = L(() => /* @__PURE__ */ new Set()), C = S(0), h = S({ settings: e, run: n, simulated: s, indexVersion: r });
  h.current = { settings: e, run: n, simulated: s, indexVersion: r };
  const f = J(
    async (T) => {
      const R = T.trim();
      if (!R) return;
      const F = ++C.current, { settings: D, run: Z, simulated: B, indexVersion: q } = h.current;
      m({ kind: "searching", query: R }), k(/* @__PURE__ */ new Set()), N(!1);
      const V = performance.now();
      try {
        const P = B ? 350 + Math.round(Math.random() * 300) : 0;
        P && await new Promise((O) => setTimeout(O, P));
        const M = await Z(R, D);
        if (F !== C.current) return;
        const W = Math.round(performance.now() - V);
        y(h.current.settings.rerank), m({ kind: "done", query: R, candidates: M, ms: W, version: q });
        const G = Math.min(M.length, h.current.settings.topK);
        a(G ? `${G} ${G === 1 ? "chunk" : "chunks"} retrieved in ${W} milliseconds.` : "No chunks matched.");
      } catch (P) {
        if (F !== C.current) return;
        const M = P instanceof Error ? P.message : "The retriever did not respond";
        m({ kind: "error", query: R, message: M }), a(`Search failed: ${M}.`);
      }
    },
    [a]
  ), b = J(() => {
    C.current++, u(""), m({ kind: "idle" }), N(!1), k(/* @__PURE__ */ new Set());
  }, []), p = l.kind === "done" ? l : null;
  H(() => {
    if (!p || !p.candidates.length) {
      y(e.rerank);
      return;
    }
    if (!e.rerank) {
      N(!1), y(!1);
      return;
    }
    if (g) return;
    if (i) {
      y(!0), a("Results reordered by the reranker.");
      return;
    }
    N(!0);
    const T = setTimeout(() => {
      N(!1), y(!0), a("Results reordered by the reranker.");
    }, ro);
    return () => clearTimeout(T);
  }, [e.rerank]);
  const I = S(e.hybrid);
  H(() => {
    I.current !== e.hybrid && (I.current = e.hybrid, (l.kind === "done" || l.kind === "error") && f(l.query));
  }, [e.hybrid]);
  const A = J((T) => {
    k((R) => {
      const F = new Set(R);
      return F.has(T) ? F.delete(T) : F.add(T), F;
    });
  }, []);
  return { query: o, setQuery: u, status: l, reranked: g, reranking: v, open: w, toggle: A, search: f, reset: b, stale: !!p && p.version !== r };
}
function ao({ value: e, kind: n, reduced: s }) {
  const r = S(null), a = S(null), i = S(e), o = S(null), u = (l) => {
    i.current = l, r.current && (r.current.style.transform = `scaleX(${Math.max(0, Math.min(1, l))})`), a.current && (a.current.textContent = l.toFixed(2));
  };
  return K(() => {
    Math.abs(i.current - e) < 1e-6 || (o.current?.(), s ? u(e) : o.current = ye(i.current, e, Rt, u, () => u(e)));
  }, [e, s]), H(() => () => o.current?.(), []), /* @__PURE__ */ d("span", { className: c.score, "data-kind": n, children: [
    /* @__PURE__ */ t("span", { className: c.scoreTrack, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { ref: r, className: c.scoreFill, style: { transform: `scaleX(${i.current})` } }) }),
    /* @__PURE__ */ t("span", { className: c.scoreValue, children: /* @__PURE__ */ t("span", { ref: a, className: c.tabular, children: i.current.toFixed(2) }) })
  ] });
}
const io = 2;
function co({ chunk: e, rank: n, wasRank: s, reranked: r, source: a, terms: i, open: o, onToggle: u, neighbourLocation: l, overlap: m, reduced: g }) {
  const y = te(), v = S(null), N = S(null), w = S(null), [k, C] = L(null), h = S(o), f = S(null), b = r ? e.relevance ?? 0 : e.similarity, p = r ? s - n : 0, I = oe(() => _s(e.text, i), [e.text, i]);
  K(() => {
    const B = v.current, q = B?.firstElementChild;
    if (!B || !q) return;
    let V = -1;
    const P = () => {
      if (q.offsetWidth === V) return;
      V = q.offsetWidth;
      const W = parseFloat(getComputedStyle(q).lineHeight), G = Math.ceil(q.getBoundingClientRect().height), O = Math.min(G, Math.round(W * io));
      C({ full: G, short: O });
    };
    P();
    const M = new ResizeObserver(P);
    return M.observe(q), () => M.disconnect();
  }, [e.text]);
  const [A, T] = L(o);
  o && !A && T(!0), K(() => {
    const B = v.current;
    if (!B || !k) return;
    const q = o ? k.full : k.short, V = [N.current, w.current].filter((P) => !!P);
    if (f.current?.(), h.current === o || g) {
      h.current = o, B.style.height = `${q}px`;
      for (const P of V) ae(P, o, { reduced: !0 });
      o || T(!1);
      return;
    }
    h.current = o, f.current = ye(B.getBoundingClientRect().height, q, 16, (P) => B.style.height = `${P}px`), V.forEach((P, M) => ae(P, o, { reduced: g, onDone: !o && M === V.length - 1 ? () => T(!1) : void 0 }));
  }, [o, k, g, A]), H(() => () => f.current?.(), []);
  const R = a?.name ?? e.sourceId, F = l("before"), D = l("after"), Z = p > 0 ? `Up ${p}` : `Down ${-p}`;
  return /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ d("button", { type: "button", className: c.resultHead, "aria-expanded": o, "aria-controls": y, onClick: u, children: [
      /* @__PURE__ */ t(ce, { swapKey: String(n), className: c.rank, children: n }),
      /* @__PURE__ */ d("span", { className: c.where, children: [
        a && /* @__PURE__ */ t(ge, { kind: a.kind, className: c.resultMark }),
        /* @__PURE__ */ t("span", { className: c.whereName, children: R }),
        e.location && /* @__PURE__ */ t("span", { className: c.whereLoc, children: e.location })
      ] }),
      /* @__PURE__ */ t("span", { className: c.deltaSlot, children: p !== 0 && /* @__PURE__ */ d("span", { className: c.delta, "data-dir": p > 0 ? "up" : "down", children: [
        p > 0 ? /* @__PURE__ */ t(Tt, {}) : /* @__PURE__ */ t(Et, {}),
        /* @__PURE__ */ t("span", { className: c.tabular, children: Math.abs(p) }),
        /* @__PURE__ */ d("span", { className: c.srOnly, children: [
          Z,
          " after reranking, was ",
          s
        ] })
      ] }, `${p}`) }),
      /* @__PURE__ */ t(ao, { value: b, kind: r ? "relevance" : "similarity", reduced: g }),
      /* @__PURE__ */ d("span", { className: c.srOnly, children: [
        r ? "Reranker score" : "Similarity",
        " ",
        b.toFixed(2)
      ] })
    ] }),
    /* @__PURE__ */ d("div", { id: y, className: c.resultBody, children: [
      A && e.before !== void 0 && /* @__PURE__ */ t("div", { ref: N, className: c.collapse, style: g ? void 0 : { height: 0, opacity: 0 }, children: /* @__PURE__ */ d("div", { className: c.neighbour, "data-pos": "before", children: [
        /* @__PURE__ */ d("span", { className: c.ctxLabel, children: [
          "Previous chunk",
          F && `, ${F}`
        ] }),
        /* @__PURE__ */ t("p", { className: c.neighbourText, children: e.before })
      ] }) }),
      /* @__PURE__ */ t("div", { className: c.focus, children: /* @__PURE__ */ t("div", { ref: v, className: c.excerptClip, "data-clipped": k && !o && k.full > k.short || void 0, children: /* @__PURE__ */ t("p", { className: c.excerpt, children: I.map((B, q) => B.hit ? /* @__PURE__ */ t("mark", { className: c.hit, children: B.text }, q) : /* @__PURE__ */ t("span", { children: B.text }, q)) }) }) }),
      A && /* @__PURE__ */ d("div", { ref: w, className: c.collapse, style: g ? void 0 : { height: 0, opacity: 0 }, children: [
        e.after !== void 0 && /* @__PURE__ */ d("div", { className: c.neighbour, "data-pos": "after", children: [
          /* @__PURE__ */ d("span", { className: c.ctxLabel, children: [
            "Next chunk",
            D && `, ${D}`
          ] }),
          /* @__PURE__ */ t("p", { className: c.neighbourText, children: e.after })
        ] }),
        /* @__PURE__ */ d("div", { className: c.ctxFoot, children: [
          /* @__PURE__ */ d("span", { className: c.ctxMeta, children: [
            /* @__PURE__ */ d("span", { children: [
              "Similarity ",
              /* @__PURE__ */ t("span", { className: c.tabular, children: e.similarity.toFixed(2) })
            ] }),
            e.relevance !== void 0 && /* @__PURE__ */ d(E, { children: [
              /* @__PURE__ */ t("span", { className: c.dot, "aria-hidden": "true" }),
              /* @__PURE__ */ d("span", { children: [
                "Reranker ",
                /* @__PURE__ */ t("span", { className: c.tabular, children: e.relevance.toFixed(2) })
              ] })
            ] }),
            /* @__PURE__ */ t("span", { className: c.dot, "aria-hidden": "true" }),
            /* @__PURE__ */ d("span", { children: [
              m,
              " token overlap"
            ] })
          ] }),
          /* @__PURE__ */ t(Xn, { text: e.text })
        ] })
      ] })
    ] })
  ] });
}
const lo = 120, uo = 17;
function ho({ rows: e, busy: n, render: s, reduced: r }) {
  const a = S(null), i = S(/* @__PURE__ */ new Map()), o = S(/* @__PURE__ */ new Map()), u = S(/* @__PURE__ */ new Map()), l = S(/* @__PURE__ */ new Set()), m = i.current;
  return K(() => {
    const g = a.current;
    if (!g) return;
    const y = /* @__PURE__ */ new Map();
    for (const v of [...g.children]) {
      const N = v.dataset.id;
      if (v.dataset.leaving) {
        const f = i.current.get(N);
        f !== void 0 && y.set(N, f);
        continue;
      }
      const w = v.offsetTop;
      y.set(N, w);
      const k = i.current.get(N);
      if (k === void 0 || k === w || r) continue;
      let C = o.current.get(N);
      if (!C) {
        const f = new pe(0, uo, 0.3), b = new fe((p) => {
          f.step(p);
          const I = g.querySelector(`:scope > [data-id="${CSS.escape(N)}"]`);
          return I && (I.style.transform = f.resting ? "" : `translateY(${f.x}px)`), !f.resting;
        });
        C = { spring: f, ticker: b, timer: 0 }, o.current.set(N, C);
      }
      const h = C;
      h.ticker.stop(), clearTimeout(h.timer), h.spring.snap(h.spring.x + k - w), h.spring.target = 0, v.style.transform = `translateY(${h.spring.x}px)`, h.timer = window.setTimeout(() => h.ticker.kick(), lo);
    }
    for (const [v, N] of i.current) y.has(v) || u.current.set(v, N);
    if (i.current.size)
      for (const v of y.keys())
        i.current.has(v) || u.current.has(v) || l.current.has(v) || (l.current.add(v), window.setTimeout(() => l.current.delete(v), 400));
    i.current = y;
  }), H(
    () => () => o.current.forEach((g) => {
      g.ticker.stop(), clearTimeout(g.timer);
    }),
    []
  ), /* @__PURE__ */ t("ul", { ref: a, className: c.results, "data-busy": n || void 0, children: e.map((g) => /* @__PURE__ */ t(
    "li",
    {
      "data-id": g.chunk.id,
      "data-leaving": g.leaving || void 0,
      "data-entering": !g.leaving && (m.size > 0 && !m.has(g.chunk.id) || l.current.has(g.chunk.id)) || void 0,
      className: c.result,
      style: g.leaving ? { top: u.current.get(g.chunk.id) ?? m.get(g.chunk.id) ?? 0 } : void 0,
      inert: g.leaving || void 0,
      children: s(g)
    },
    g.chunk.id
  )) });
}
function po({ retrieval: e, settings: n, onRerankChange: s, suggestions: r, sourceInfo: a, neighbourLocation: i, searchableChunks: o, searchableSources: u, reduced: l }) {
  const { query: m, setQuery: g, status: y, reranked: v, reranking: N, open: w, toggle: k, search: C, reset: h, stale: f } = e, b = S(null), p = y.kind === "done" ? y : null, I = oe(() => nt(p?.query ?? ""), [p?.query]), A = oe(() => {
    if (!p) return [];
    const M = [...p.candidates].sort((O, U) => U.similarity - O.similarity), W = new Map(M.map((O, U) => [O.id, U + 1]));
    return (v ? [...p.candidates].sort((O, U) => (U.relevance ?? 0) - (O.relevance ?? 0)) : M).slice(0, n.topK).map((O, U) => ({ chunk: O, rank: U + 1, wasRank: W.get(O.id) ?? U + 1, leaving: !1 }));
  }, [p, v, n.topK]), [T, R] = L([]), F = S(A), D = S(p);
  K(() => {
    if (D.current === p && !l) {
      const W = new Set(A.map((O) => O.chunk.id)), G = F.current.filter((O) => !W.has(O.chunk.id)).map((O) => ({ ...O, leaving: !0 }));
      G.length && R(G);
    } else R([]);
    F.current = A, D.current = p;
  }, [A]), H(() => {
    if (!T.length) return;
    const M = setTimeout(() => R([]), 200);
    return () => clearTimeout(M);
  }, [T]);
  const Z = (M) => {
    M.preventDefault(), C(m);
  }, B = (M) => {
    g(M), C(M);
  }, q = /* @__PURE__ */ t("span", { className: c.dot, "aria-hidden": "true" }), [V, P] = y.kind === "searching" ? ["searching", /* @__PURE__ */ t(re, { children: `Searching ${o} chunks` })] : p && N ? ["reranking", /* @__PURE__ */ t(re, { children: `Reranking ${p.candidates.length} candidates` })] : p && f ? [
    "stale",
    /* @__PURE__ */ d(E, { children: [
      "Index updated",
      q,
      /* @__PURE__ */ t("button", { type: "button", className: c.link, onClick: () => C(p.query), children: "Run again" })
    ] })
  ] : p ? [
    `done-${v}`,
    /* @__PURE__ */ d(E, { children: [
      A.length ? `Top ${A.length} of ${p.candidates.length}` : "No matches",
      q,
      /* @__PURE__ */ d("span", { className: c.tabular, children: [
        p.ms,
        " ms"
      ] }),
      q,
      v && A.length ? "by reranker" : "by similarity"
    ] })
  ] : y.kind === "error" ? ["error", "Search failed"] : [
    "idle",
    /* @__PURE__ */ d(E, { children: [
      o,
      " chunks from ",
      u,
      " ",
      u === 1 ? "source" : "sources"
    ] })
  ];
  return /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ d("form", { className: c.query, role: "search", onSubmit: Z, children: [
      /* @__PURE__ */ t(Oe, { className: c.queryIcon }),
      /* @__PURE__ */ t(
        "input",
        {
          ref: b,
          className: c.queryInput,
          placeholder: "Ask what a customer would ask",
          "aria-label": "Test query",
          enterKeyHint: "search",
          autoComplete: "off",
          spellCheck: !1,
          value: m,
          onChange: (M) => g(M.target.value),
          onKeyDown: (M) => {
            M.key === "Escape" && (m || y.kind !== "idle") && (M.preventDefault(), h());
          }
        }
      ),
      /* @__PURE__ */ t("span", { className: c.clearSlot, children: m && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          className: c.clear,
          "aria-label": "Clear query",
          onClick: () => {
            h(), b.current?.focus();
          },
          children: /* @__PURE__ */ t(Mt, {})
        }
      ) }),
      /* @__PURE__ */ t("button", { type: "submit", className: c.accentButton, disabled: !m.trim(), children: "Search" })
    ] }),
    /* @__PURE__ */ d("div", { className: c.resultsBar, children: [
      /* @__PURE__ */ t("span", { className: c.resultsStatus, "aria-hidden": "true", children: /* @__PURE__ */ t(ce, { swapKey: V, itemClassName: c.barItem, children: P }) }),
      /* @__PURE__ */ d("label", { className: c.rerank, children: [
        /* @__PURE__ */ t("span", { children: "Rerank" }),
        /* @__PURE__ */ t(Ne, { label: "Rerank results", checked: n.rerank, onCheckedChange: s })
      ] })
    ] }),
    y.kind === "idle" && /* @__PURE__ */ d("div", { className: c.idle, children: [
      /* @__PURE__ */ t("p", { className: c.idleText, children: "See which chunks a question pulls back, and how reranking changes the order." }),
      /* @__PURE__ */ t("ul", { className: c.suggestions, children: r.map((M) => /* @__PURE__ */ t("li", { children: /* @__PURE__ */ d("button", { type: "button", className: c.suggestion, onClick: () => B(M.question), children: [
        M.kind ? /* @__PURE__ */ t(ge, { kind: M.kind, className: c.suggestionMark }) : /* @__PURE__ */ t(Oe, { className: c.suggestionMark }),
        /* @__PURE__ */ t("span", { className: c.suggestionText, children: M.question }),
        /* @__PURE__ */ t(Ct, { className: c.suggestionGo })
      ] }) }, M.question)) })
    ] }),
    y.kind === "searching" && /* @__PURE__ */ t("ul", { className: c.skeletons, "aria-hidden": "true", children: [0, 1, 2].map((M) => /* @__PURE__ */ d("li", { className: c.skeleton, style: { animationDelay: `${M * 90}ms` }, children: [
      /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ t("span", {}),
      /* @__PURE__ */ t("span", {})
    ] }, M)) }),
    p && A.length > 0 && /* @__PURE__ */ t(
      ho,
      {
        rows: [...A, ...T.filter((M) => !A.some((W) => W.chunk.id === M.chunk.id))],
        busy: N,
        reduced: l,
        render: (M) => /* @__PURE__ */ t(
          co,
          {
            chunk: M.chunk,
            rank: M.rank,
            wasRank: M.wasRank,
            reranked: v,
            source: a(M.chunk.sourceId),
            terms: I,
            open: w.has(M.chunk.id),
            onToggle: () => k(M.chunk.id),
            neighbourLocation: (W) => i(M.chunk, W),
            overlap: n.overlap,
            reduced: l
          }
        )
      }
    ),
    p && !A.length && /* @__PURE__ */ d("div", { className: c.empty, children: [
      /* @__PURE__ */ t("p", { className: c.emptyTitle, children: "No chunks matched" }),
      /* @__PURE__ */ t("p", { className: c.emptyText, children: n.hybrid ? "Try other words, or add a source that covers this." : "Try other words, or turn on hybrid search to match exact terms." })
    ] }),
    y.kind === "error" && /* @__PURE__ */ d("div", { className: c.empty, children: [
      /* @__PURE__ */ t("p", { className: c.emptyTitle, children: "The search did not finish" }),
      /* @__PURE__ */ t("p", { className: c.emptyText, children: y.message })
    ] })
  ] });
}
const mo = "_root_1a27e_1", go = "_track_1a27e_18", fo = "_thumb_1a27e_38", yo = "_button_1a27e_51", _o = "_label_1a27e_90", ne = {
  root: mo,
  track: go,
  thumb: fo,
  button: yo,
  label: _o
}, Ue = 20;
function bo({ label: e, options: n, value: s, onValueChange: r, reduced: a, className: i }) {
  const o = te(), u = S(null), l = S(null), m = Math.max(0, n.findIndex((h) => h.value === s)), g = S(null), y = S({ selected: m, reduced: a });
  if (y.current = { selected: m, reduced: a }, !g.current) {
    const h = new pe(0, Pe), f = new pe(0, Pe), b = new fe((p) => (h.step(p), f.step(p), v(), !(h.resting && f.resting)));
    g.current = { x: h, w: f, ticker: b, placed: !1 };
  }
  const v = () => {
    const h = l.current, f = g.current;
    h && (h.style.width = `${f.w.x}px`, h.style.transform = `translateX(${f.x.x}px)`);
  }, N = (h) => {
    const f = u.current?.querySelectorAll("button")[y.current.selected], b = g.current;
    if (f) {
      if (!h || y.current.reduced || !b.placed) {
        b.x.snap(f.offsetLeft), b.w.snap(f.offsetWidth), b.placed = !0, b.ticker.stop(), v();
        return;
      }
      b.x.target = f.offsetLeft, b.w.target = f.offsetWidth, b.ticker.kick();
    }
  }, w = () => {
    const h = u.current;
    if (!h) return;
    const f = h.scrollWidth - h.clientWidth;
    h.style.setProperty("--fade-start", `${h.scrollLeft > 1 ? Ue : 0}px`), h.style.setProperty("--fade-end", `${h.scrollLeft < f - 1 ? Ue : 0}px`);
  };
  K(() => {
    N(!0);
  }), K(() => {
    const h = u.current;
    if (!h) return;
    const f = new ResizeObserver(() => {
      N(!1), w();
    });
    f.observe(h);
    for (const b of h.querySelectorAll("button")) f.observe(b);
    return w(), () => {
      f.disconnect(), g.current?.ticker.stop();
    };
  }, []);
  const k = (h, f) => {
    r(n[h].value);
    const b = u.current?.querySelectorAll("button")[h];
    b && (f && b.focus(), b.scrollIntoView({ block: "nearest", inline: "nearest", behavior: a ? "auto" : "smooth" }));
  }, C = (h) => {
    const f = n.length, b = h.key === "ArrowRight" ? (m + 1) % f : h.key === "ArrowLeft" ? (m - 1 + f) % f : h.key === "Home" ? 0 : h.key === "End" ? f - 1 : -1;
    b < 0 || (h.preventDefault(), k(b, !0));
  };
  return /* @__PURE__ */ t("div", { className: i ? `${ne.root} ${i}` : ne.root, role: "group", "aria-label": e, children: /* @__PURE__ */ d("div", { ref: u, className: ne.track, onScroll: w, children: [
    /* @__PURE__ */ t("span", { ref: l, className: ne.thumb, "aria-hidden": "true" }),
    n.map((h, f) => /* @__PURE__ */ t(
      "button",
      {
        id: `${o}-${h.value}`,
        type: "button",
        className: ne.button,
        "data-value": h.value,
        "aria-pressed": f === m,
        tabIndex: f === m ? 0 : -1,
        onClick: () => k(f, !1),
        onKeyDown: C,
        children: /* @__PURE__ */ t("span", { className: ne.label, children: h.label })
      },
      h.value
    ))
  ] }) });
}
const Y = ["parse", "chunk", "embed", "index"];
function vo(e, n) {
  switch (e) {
    case "parse":
      return 0.45 + 0.018 * n.pages;
    case "chunk":
      return 0.4 + 25e-4 * n.chunks;
    case "embed":
      return 0.9 + 0.012 * n.chunks;
    case "index":
      return 0.45;
  }
}
const ie = (e) => e.status !== "indexed" && e.status !== "failed";
function Se(e) {
  return e.status === "indexed" ? Y.length : e.status === "failed" ? Y.indexOf(e.failedStep ?? "parse") : e.status === "queued" ? 0 : Y.indexOf(e.status);
}
function Ke(e, n = e.progress ?? 0) {
  return e.status === "indexed" ? 1 : e.status === "queued" ? 0 : (Se(e) + Math.min(1, Math.max(0, n))) / Y.length;
}
const wo = 2;
class ko {
  list;
  progress = /* @__PURE__ */ new Map();
  painters = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Set();
  failures = /* @__PURE__ */ new Map();
  /** Sources with an index search can use, kept while they re-index. */
  indexed = /* @__PURE__ */ new Set();
  ticker = new fe((n) => this.tick(n));
  onEvent = null;
  constructor(n) {
    this.list = n;
    for (const s of n)
      this.progress.set(s.id, s.progress ?? 0), s.status === "indexed" && this.indexed.add(s.id);
  }
  get sources() {
    return this.list;
  }
  subscribe = (n) => (this.listeners.add(n), () => this.listeners.delete(n));
  getSnapshot = () => this.list;
  /** Starts the loop if anything is queued or working. */
  start() {
    this.list.some(ie) && this.ticker.kick();
  }
  stop() {
    this.ticker.stop();
  }
  paint(n, s) {
    return this.painters.set(n, s), () => {
      this.painters.get(n) === s && this.painters.delete(n);
    };
  }
  liveProgress(n) {
    return this.progress.get(n) ?? 0;
  }
  /** Whether search can use this source: indexed now, or indexed before and re-indexing. */
  isSearchable(n) {
    return this.indexed.has(n);
  }
  /** Queues every indexed source again with its new chunk count; search keeps the old index until each one finishes. */
  reindex(n) {
    const s = this.list.filter((r) => r.status === "indexed").map((r) => r.id);
    for (const r of s) this.progress.set(r, 0);
    return this.commit(this.list.map((r) => s.includes(r.id) ? { ...r, chunks: n(r), status: "queued", progress: 0 } : r)), this.start(), s.length;
  }
  add(n, s) {
    this.progress.set(n.id, 0), s && this.failures.set(n.id, s), this.commit([{ ...n, status: "queued", progress: 0 }, ...this.list]), this.start();
  }
  retry(n) {
    const s = this.list.find((a) => a.id === n);
    if (!s || s.status !== "failed") return;
    const r = s.failedStep ?? "parse";
    this.progress.set(n, s.progress ?? 0), this.update(n, { status: r, progress: s.progress ?? 0, error: void 0, failedStep: void 0 }), this.start();
  }
  remove(n) {
    this.failures.delete(n), this.indexed.delete(n), this.progress.delete(n), this.commit(this.list.filter((s) => s.id !== n));
  }
  commit(n) {
    this.list = n;
    for (const s of this.listeners) s();
  }
  update(n, s) {
    this.commit(this.list.map((r) => r.id === n ? { ...r, ...s } : r));
  }
  tick(n) {
    const s = [];
    let r = !1, a = wo - this.list.filter((o) => ie(o) && o.status !== "queued").length;
    const i = this.list.map((o) => {
      if (!ie(o)) return o;
      if (o.status === "queued")
        return a <= 0 ? o : (a--, r = !0, this.progress.set(o.id, 0), { ...o, status: "parse", progress: 0 });
      const u = o.status;
      let l = (this.progress.get(o.id) ?? 0) + n / vo(u, o);
      const m = this.failures.get(o.id);
      if (m && m.step === u && l >= m.at) {
        r = !0, this.failures.delete(o.id), this.progress.set(o.id, m.at);
        const y = { ...o, status: "failed", failedStep: u, progress: m.at, error: m.error };
        return s.push({ type: "failed", source: y }), y;
      }
      if (l < 1)
        return this.progress.set(o.id, l), this.painters.get(o.id)?.(o, l), o;
      r = !0;
      const g = Y.indexOf(u);
      if (g === Y.length - 1) {
        this.progress.set(o.id, 1), this.indexed.add(o.id);
        const y = { ...o, status: "indexed", progress: 1 };
        return s.push({ type: "indexed", source: y }), y;
      }
      return l = 0, this.progress.set(o.id, l), { ...o, status: Y[g + 1], progress: l };
    });
    r && this.commit(i);
    for (const o of s) this.onEvent?.(o);
    return this.list.some(ie);
  }
}
const xo = (e) => e >= 1e5 ? `${Math.round(e / 1e3)}K` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}K` : String(e), se = (e, n, s = `${n}s`) => `${e} ${e === 1 ? n : s}`, rt = { parse: "Parse", chunk: "Chunk", embed: "Embed", index: "Index" }, ee = () => /* @__PURE__ */ t("span", { className: c.dot, "aria-hidden": "true" });
function he(e, n) {
  return e.status === "parse" ? Math.floor(n * e.pages) : e.status === "chunk" || e.status === "embed" ? Math.floor(n * e.chunks) : 0;
}
function No(e, n) {
  switch (e.status) {
    case "indexed":
      return [
        "indexed",
        /* @__PURE__ */ d(E, { children: [
          se(e.pages, "page"),
          /* @__PURE__ */ t(ee, {}),
          se(e.chunks, "chunk"),
          /* @__PURE__ */ t(ee, {}),
          xo(e.tokens),
          " tokens",
          e.note && /* @__PURE__ */ d("span", { className: c.note, children: [
            /* @__PURE__ */ t(ee, {}),
            e.note
          ] })
        ] })
      ];
    case "failed":
      return [
        "failed",
        /* @__PURE__ */ d("span", { className: c.failText, children: [
          /* @__PURE__ */ t(Xe, {}),
          e.error ?? "Ingestion failed"
        ] })
      ];
    case "queued":
      return [
        "queued",
        /* @__PURE__ */ d(E, { children: [
          "Queued",
          /* @__PURE__ */ t(ee, {}),
          se(e.pages, "page")
        ] })
      ];
    case "parse":
      return [
        "parse",
        /* @__PURE__ */ d(E, { children: [
          /* @__PURE__ */ t(re, { children: "Parsing" }),
          /* @__PURE__ */ t(ee, {}),
          /* @__PURE__ */ t("span", { className: c.count, "data-count": !0, children: he(e, n) }),
          ` of ${se(e.pages, "page")}`
        ] })
      ];
    case "chunk":
      return [
        "chunk",
        /* @__PURE__ */ d(E, { children: [
          /* @__PURE__ */ t(re, { children: "Chunking" }),
          /* @__PURE__ */ t(ee, {}),
          /* @__PURE__ */ t("span", { className: c.count, "data-count": !0, children: he(e, n) }),
          " chunks"
        ] })
      ];
    case "embed":
      return [
        "embed",
        /* @__PURE__ */ d(E, { children: [
          /* @__PURE__ */ t(re, { children: "Embedding" }),
          /* @__PURE__ */ t(ee, {}),
          /* @__PURE__ */ t("span", { className: c.count, "data-count": !0, children: he(e, n) }),
          ` of ${se(e.chunks, "chunk")}`
        ] })
      ];
    case "index":
      return [
        "index",
        /* @__PURE__ */ d(E, { children: [
          /* @__PURE__ */ t(re, { children: "Writing to the index" }),
          /* @__PURE__ */ t(ee, {}),
          se(e.chunks, "chunk")
        ] })
      ];
  }
}
const So = (e) => !(e.kind === "file" && e.failedStep === "parse");
function Io(e) {
  return e.status === "indexed" ? "Indexed" : e.status === "queued" ? "Queued" : e.status === "failed" ? `Failed at ${e.failedStep ?? "parse"}` : `${rt[e.status]}, step ${Y.indexOf(e.status) + 1} of ${Y.length}`;
}
function Mo({ source: e, engine: n, onRetry: s, onRemove: r }) {
  const a = e.progress ?? 0, i = Se(e), o = S(null), u = S(null);
  K(() => {
    if (n)
      return n.paint(e.id, (v, N) => {
        const w = o.current?.children[Se(v)]?.firstElementChild;
        w && (w.style.transform = `scaleX(${N})`);
        const k = String(Math.round(Ke(v, N) * 100));
        o.current?.setAttribute("aria-valuenow", k), u.current && (u.current.textContent = `${k}%`);
        const C = o.current?.parentElement?.querySelector("[data-count]");
        C && (C.textContent = String(he(v, N)));
      });
  }, [n, e.id]);
  const [l, m] = No(e, a), g = Math.round(Ke(e) * 100), y = e.status === "indexed" ? ["indexed", /* @__PURE__ */ t(me, { className: c.okIcon, "aria-hidden": void 0, "aria-label": "Indexed" })] : e.status === "failed" ? So(e) ? [
    "retry",
    /* @__PURE__ */ t("button", { type: "button", className: c.rowAction, "aria-label": `Retry ${e.name}`, onClick: () => s(e.id), children: "Retry" })
  ] : [
    "remove",
    /* @__PURE__ */ t("button", { type: "button", className: c.rowAction, "aria-label": `Remove ${e.name}`, onClick: () => r(e.id), children: "Remove" })
  ] : [
    "working",
    /* @__PURE__ */ d("span", { ref: u, className: c.percent, children: [
      g,
      "%"
    ] })
  ];
  return /* @__PURE__ */ d("div", { className: c.sourceRow, "data-status": e.status, children: [
    /* @__PURE__ */ t(ge, { kind: e.kind, className: c.sourceMark }),
    /* @__PURE__ */ d("div", { className: c.sourceMain, children: [
      /* @__PURE__ */ d("span", { className: c.sourceName, title: e.name, children: [
        e.name,
        /* @__PURE__ */ d("span", { className: c.srOnly, children: [
          ", ",
          cs[e.kind]
        ] })
      ] }),
      /* @__PURE__ */ t(ce, { swapKey: l, className: c.sourceMeta, itemClassName: c.metaItem, children: m })
    ] }),
    /* @__PURE__ */ t(
      "span",
      {
        ref: o,
        className: c.pipeline,
        role: "progressbar",
        "aria-label": `${e.name} ingestion`,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": g,
        "aria-valuetext": Io(e),
        children: Y.map((v, N) => {
          const w = e.status === "indexed" || N < i ? "done" : N === i ? e.status === "failed" ? "failed" : e.status === "queued" ? "pending" : "active" : "pending", k = w === "done" ? 1 : w === "pending" ? 0 : a;
          return /* @__PURE__ */ t("span", { className: c.segment, "data-state": w, "data-complete": e.status === "indexed" || void 0, children: /* @__PURE__ */ t("span", { className: c.segmentFill, style: { transform: `scaleX(${k})` } }) }, v);
        })
      }
    ),
    /* @__PURE__ */ t("span", { className: c.sourceEnd, children: /* @__PURE__ */ t(ce, { swapKey: y[0], children: y[1] }) })
  ] });
}
function Co({ exiting: e, appear: n, onGone: s, reduced: r, children: a }) {
  const i = S(null), o = S(!1);
  return K(() => {
    const u = i.current;
    if (u) {
      if (!o.current) {
        o.current = !0, n && !r && (u.style.height = "0px", u.style.opacity = "0", ae(u, !0, { reduced: r }));
        return;
      }
      e && ae(u, !1, { reduced: r, onDone: s });
    }
  }, [e]), /* @__PURE__ */ t("li", { ref: i, className: c.sourceItem, inert: e || void 0, children: a });
}
function To({ sources: e, engine: n, reduced: s, reindexCount: r, showNotice: a, onReindex: i, onRetry: o, onRemove: u, onFiles: l, onBrowse: m }) {
  const [g, y] = Dt(e, (h) => h.id), v = S(!0);
  K(() => {
    v.current = !1;
  }, []);
  const [N, w] = L(!1), k = S(0), C = (h) => {
    h.dataTransfer?.types.includes("Files") && (h.preventDefault(), h.type === "dragenter" && k.current++, h.type === "dragleave" && (k.current = Math.max(0, k.current - 1)), w(k.current > 0));
  };
  return /* @__PURE__ */ d(E, { children: [
    /* @__PURE__ */ d("div", { className: c.columns, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { children: "Source" }),
      /* @__PURE__ */ t("span", { className: c.stepLabels, children: Y.map((h) => /* @__PURE__ */ t("span", { children: rt[h] }, h)) }),
      /* @__PURE__ */ t("span", {})
    ] }),
    /* @__PURE__ */ t(et, { open: a, className: c.collapse, children: /* @__PURE__ */ d("div", { className: c.notice, children: [
      /* @__PURE__ */ t("span", { children: "Settings changed since the last index. Search uses the old chunks until you re-index." }),
      /* @__PURE__ */ d("button", { type: "button", className: c.accentButton, onClick: i, children: [
        "Re-index ",
        r
      ] })
    ] }) }),
    /* @__PURE__ */ t("ul", { className: c.sourceList, children: g.map((h) => /* @__PURE__ */ t(Co, { exiting: h.exiting, appear: !v.current, reduced: s, onGone: () => y(h.key), children: /* @__PURE__ */ t(Mo, { source: h.item, engine: n, onRetry: o, onRemove: u }) }, h.key)) }),
    /* @__PURE__ */ d(
      "div",
      {
        className: c.drop,
        "data-dragging": N || void 0,
        onDragEnter: C,
        onDragOver: C,
        onDragLeave: C,
        onDrop: (h) => {
          h.preventDefault(), k.current = 0, w(!1);
          const f = [...h.dataTransfer?.files ?? []];
          f.length && l(f);
        },
        children: [
          /* @__PURE__ */ t(Je, { className: c.dropIcon }),
          /* @__PURE__ */ d("span", { className: c.dropText, children: [
            /* @__PURE__ */ d("span", { children: [
              "Drop files here, or",
              " ",
              /* @__PURE__ */ t("button", { type: "button", className: c.link, onClick: m, children: "browse" })
            ] }),
            /* @__PURE__ */ t("span", { className: c.dropHint, children: "PDF, DOCX, Markdown or TXT. Demo files stay in your browser" })
          ] })
        ]
      }
    )
  ] });
}
const Ve = (e) => ({ ...e, overlap: Math.min(e.overlap, Math.floor(e.chunkSize / 2)) }), Ge = (e) => `${e.chunkSize}/${e.overlap}/${e.embeddingModel}`, xe = (e, n) => Math.max(1, Math.ceil((e - n.overlap) / Math.max(1, n.chunkSize - n.overlap)));
function Eo() {
  const e = S(null), n = S(0), s = J((r) => {
    const a = e.current;
    a && (cancelAnimationFrame(n.current), a.textContent === r ? (a.textContent = "", n.current = requestAnimationFrame(() => a.textContent = r)) : a.textContent = r);
  }, []);
  return H(() => () => cancelAnimationFrame(n.current), []), { region: e, announce: s };
}
function Oo({
  title: e = ts,
  sources: n,
  chunks: s,
  settings: r,
  defaultSettings: a,
  onSettingsChange: i,
  embeddingModels: o = ss,
  suggestions: u,
  onQuery: l,
  onAddSource: m,
  onRetrySource: g,
  onRemoveSource: y,
  onReindex: v,
  defaultView: N = "sources",
  className: w
}) {
  const k = le(), { region: C, announce: h } = Eo(), f = n === void 0, [b] = L(() => f ? new ko(rs) : null), p = wt(b?.subscribe ?? $o, b?.getSnapshot ?? je, b?.getSnapshot ?? je), I = n ?? p, [A, T] = L(0);
  H(() => {
    if (!b) return;
    let x = [], $ = 0;
    return b.onEvent = (j) => {
      x.push(j), $ || ($ = requestAnimationFrame(() => {
        $ = 0;
        const X = x.filter((Q) => Q.type === "indexed").map((Q) => Q.source.name), vt = x.filter((Q) => Q.type === "failed");
        x = [], X.length && (T((Q) => Q + 1), h(`${X.join(", ")} indexed and searchable.`));
        for (const Q of vt) h(`${Q.source.name} failed: ${Q.source.error}.`);
      }));
    }, b.start(), () => {
      b.onEvent = null, b.stop(), cancelAnimationFrame($);
    };
  }, [b, h]);
  const [R, F] = L(() => Ve({ ...ns, ...a })), D = r ?? R, Z = S(D);
  Z.current = D;
  const B = J(
    (x) => {
      const $ = Ve({ ...Z.current, ...x });
      r || F($), i?.($);
    },
    [r, i]
  ), [q, V] = L(() => ({ chunkSize: D.chunkSize, overlap: D.overlap, embeddingModel: D.embeddingModel })), P = Ge(D) !== Ge(q), M = oe(() => new Set(I.filter((x) => b ? b.isSearchable(x.id) : x.status === "indexed").map((x) => x.id)), [I, b]), W = I.filter((x) => M.has(x.id)).reduce((x, $) => x + $.chunks, 0), G = oe(() => `${[...M].join(",")}#${A}`, [M, A]), O = I.filter((x) => x.status === "indexed").length, U = s ?? (f ? ps : Lo), $e = S(M);
  $e.current = M;
  const ot = J(
    (x, $) => l ? l(x, $) : vs(x, $, U, $e.current),
    [l, U]
  ), at = oo({ settings: D, run: ot, simulated: !l, indexVersion: G, announce: h, reduced: k }), [be, it] = L(N), Ae = S(null), [ct, lt] = L(() => /* @__PURE__ */ new Set()), dt = S(0), ut = (x) => {
    if (m?.({ kind: x }), !b) return;
    const $ = os[x];
    b.add({ ...$, chunks: xe($.tokens, q), status: "queued" }), lt((j) => new Set(j).add(x)), h(`Simulated: ${$.name} added. Ingestion started.`);
  }, Le = (x) => {
    for (const $ of x) m?.({ kind: "file", file: $ });
    if (b) {
      for (const $ of [...x].reverse()) {
        const X = { id: `upload-${++dt.current}`, name: $.name, kind: "file", ...We, chunks: xe(We.tokens, q), status: "queued" };
        b.add(X, is($.name) ? void 0 : { step: "parse", at: 0.35, error: as });
      }
      h(`Simulated: ${x.length} ${x.length === 1 ? "file" : "files"} added. Files stay in this browser.`);
    }
  }, ht = (x) => {
    g?.(x);
    const $ = I.find((j) => j.id === x);
    !b || !$ || (b.retry(x), h(`Retrying ${$.name}.`));
  }, pt = (x) => {
    y?.(x);
    const $ = I.find((j) => j.id === x);
    !b || !$ || (b.remove(x), h(`${$.name} removed.`));
  }, Re = () => {
    V({ chunkSize: D.chunkSize, overlap: D.overlap, embeddingModel: D.embeddingModel }), v?.(D), b ? (b.reindex((x) => xe(x.tokens, D)), h("Simulated: re-indexing with the new settings. Search keeps using the current index until each source finishes.")) : h("Re-indexing with the new settings. Search keeps using the current index until each source finishes.");
  }, mt = J((x) => I.find(($) => $.id === x), [I]), gt = J(
    (x, $) => {
      const j = U.find((X) => X.id === x.id);
      if (j)
        return U.find((X) => X.sourceId === j.sourceId && X.index === j.index + ($ === "before" ? -1 : 1))?.location;
    },
    [U]
  ), ft = oe(() => u ? u.map((x) => ({ question: x })) : ms.filter((x) => M.has(x.sourceId)).map((x) => ({ question: x.question, kind: I.find(($) => $.id === x.sourceId)?.kind })), [u, M, I]), yt = o.find((x) => x.value === D.embeddingModel) ?? o[0], De = I.filter(ie).length, qe = I.filter((x) => x.status === "failed").length, [_t, bt] = De ? [
    "working",
    /* @__PURE__ */ d(E, { children: [
      /* @__PURE__ */ t("span", { className: c.spinner, "aria-hidden": "true" }),
      De,
      " indexing"
    ] })
  ] : qe ? [
    "failed",
    /* @__PURE__ */ d(E, { children: [
      /* @__PURE__ */ t(Xe, { className: c.failIcon }),
      qe,
      " failed"
    ] })
  ] : [
    "ok",
    /* @__PURE__ */ d(E, { children: [
      /* @__PURE__ */ t(me, { className: c.okIcon }),
      "All indexed"
    ] })
  ];
  return /* @__PURE__ */ d("section", { className: [_e.tokens, c.root, w].filter(Boolean).join(" "), "aria-label": e, "data-knowledge-base": "", children: [
    /* @__PURE__ */ d("header", { className: c.header, children: [
      /* @__PURE__ */ d("div", { className: c.titleBlock, children: [
        /* @__PURE__ */ t("h2", { className: c.title, children: e }),
        /* @__PURE__ */ d("p", { className: c.summary, children: [
          /* @__PURE__ */ d("span", { children: [
            I.length,
            " ",
            I.length === 1 ? "source" : "sources"
          ] }),
          /* @__PURE__ */ t("span", { className: c.dot, "aria-hidden": "true" }),
          /* @__PURE__ */ d("span", { children: [
            /* @__PURE__ */ t(Qn, { value: W, className: c.tabular }),
            " chunks"
          ] }),
          /* @__PURE__ */ t("span", { className: c.dot, "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { className: c.summaryModel, children: yt?.label.split(",")[0] })
        ] })
      ] }),
      /* @__PURE__ */ d("div", { className: c.actions, children: [
        /* @__PURE__ */ t(
          us,
          {
            settings: D,
            onChange: B,
            models: o,
            reindexCount: O,
            needsReindex: P,
            onReindex: Re
          }
        ),
        /* @__PURE__ */ t(hs, { added: ct, onAdd: ut, onFiles: Le, fileInput: Ae })
      ] })
    ] }),
    /* @__PURE__ */ d("div", { className: c.tabs, children: [
      /* @__PURE__ */ t(
        bo,
        {
          label: "View",
          value: be,
          onValueChange: it,
          reduced: k,
          options: [
            {
              value: "sources",
              label: /* @__PURE__ */ d(E, { children: [
                "Sources",
                /* @__PURE__ */ t("span", { className: c.tabCount, children: I.length })
              ] })
            },
            { value: "retrieval", label: "Test retrieval" }
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: c.tabStatus, children: /* @__PURE__ */ t(ce, { swapKey: _t, itemClassName: c.statusItem, children: bt }) })
    ] }),
    /* @__PURE__ */ t("div", { className: c.body, children: /* @__PURE__ */ t("div", { className: c.panel, children: be === "sources" ? /* @__PURE__ */ t(
      To,
      {
        sources: I,
        engine: b,
        reduced: k,
        reindexCount: O,
        showNotice: P && O > 0,
        onReindex: Re,
        onRetry: ht,
        onRemove: pt,
        onFiles: Le,
        onBrowse: () => Ae.current?.click()
      }
    ) : /* @__PURE__ */ t(
      po,
      {
        retrieval: at,
        settings: D,
        onRerankChange: (x) => B({ rerank: x }),
        suggestions: ft,
        sourceInfo: mt,
        neighbourLocation: gt,
        searchableChunks: W,
        searchableSources: M.size,
        reduced: k
      }
    ) }, be) }),
    /* @__PURE__ */ t("p", { ref: C, className: c.srOnly, role: "status", "aria-live": "polite" })
  ] });
}
const $o = () => () => {
}, Ao = [], Lo = [], je = () => Ao;
export {
  Oo as KnowledgeBase,
  xe as chunkCount
};
