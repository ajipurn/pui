import "./metric-explorer.css";
import "./pui-foundation.css";
import { jsxs as _, Fragment as _t, jsx as a } from "react/jsx-runtime";
import { g as Wt } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useRef as A, useLayoutEffect as O, useState as G, useId as Xt, useMemo as Jt, Fragment as Qt } from "react";
import { A as Zt } from "./chunks/animated-counter-F8TriplE.js";
import { S as P, T as wt } from "./chunks/spring-COn8k6aB.js";
import { u as te } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as ee } from "./segmented-control.js";
import { isComposing as ne } from "@ui-sdk/core";
import { S as se } from "./chunks/swap-BgkkopKK.js";
const V = 17.5;
function ae(e, t, n, s, r) {
  const o = A(null), h = A({ selected: s, reduced: r });
  if (h.current = { selected: s, reduced: r }, !o.current) {
    const l = new P(0, { omega: V, eps: 0.01 }), u = new P(0, { omega: V, eps: 0.01 }), f = new wt((w) => (l.step(w), u.step(w), p(), !(l.resting && u.resting)));
    o.current = { x: l, w: u, ticker: f, placed: !1 };
  }
  const p = () => {
    const l = t.current, u = o.current;
    l && (l.style.width = `${u.w.x}px`, l.style.transform = u.x.x ? `translateX(${u.x.x}px)` : "none");
  }, x = (l) => {
    const { selected: u, reduced: f } = h.current, w = e.current?.querySelectorAll(n)[u], L = o.current;
    if (!w) return;
    const y = w.offsetLeft, D = w.offsetWidth;
    if (!l || f || !L.placed) {
      L.x.snap(y), L.w.snap(D), L.placed = !0, L.ticker.stop(), p();
      return;
    }
    L.x.target = y, L.w.target = D, L.ticker.kick();
  };
  O(() => {
    x(!0);
  }), O(() => {
    const l = e.current;
    if (!l) return;
    const u = new ResizeObserver(() => x(!1));
    u.observe(l);
    for (const f of l.querySelectorAll(n)) u.observe(f);
    return () => {
      u.disconnect(), o.current?.ticker.stop();
    };
  }, [e, n]);
}
const Bt = 864e5, mt = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function re(e, t) {
  const n = t - 1;
  return { first: Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()) - n * Bt, last: n };
}
const nt = (e, t) => new Date(e.first + t * Bt), Z = (e) => `${mt[e.getUTCMonth()]} ${e.getUTCDate()}`;
function F(e, t, n = !1) {
  const s = nt(e, t);
  return n ? `${Z(s)}, ${s.getUTCFullYear()}` : Z(s);
}
const st = (e, t) => e.last - t.days + 1;
function it(e, t) {
  const n = st(e, t), s = [];
  for (let r = e.last; r >= n; r -= t.step) s.unshift(r);
  return s;
}
const oe = (e, t) => t.step === 1 ? it(e, t) : [e.last - t.days, ...it(e, t)];
function Pt(e, t) {
  const n = st(e, t), s = nt(e, n).getUTCFullYear() !== nt(e, e.last).getUTCFullYear();
  return `${F(e, n, s)} – ${F(e, e.last, s)}`;
}
const ie = (e, t) => {
  const n = e.better ?? "up";
  return t !== "up" && t !== "down" || n === "neutral" ? "flat" : t === n ? "good" : "bad";
};
function Vt(e, t, n) {
  if (t === null || n === null) return { text: "—", words: "no comparison", tone: "flat", direction: "none" };
  if (e.change === "relative" && n === 0 && t !== 0) {
    const l = t > 0 ? "up" : "down";
    return { text: "New", words: `${l} from ${e.format(0)}`, tone: "flat", direction: l };
  }
  const s = e.change === "relative" ? n === 0 ? 0 : (t / n - 1) * 100 : t - n, r = Math.abs(s).toFixed(1), o = r === "0.0" ? "flat" : s > 0 ? "up" : "down", h = o === "up" ? "+" : o === "down" ? "−" : "", p = e.change === "relative" ? "%" : " pts", x = e.change === "relative" ? "%" : " points";
  return {
    text: `${h}${r}${p}`,
    words: o === "flat" ? "unchanged" : `${o} ${r}${x}`,
    tone: ie(e, o),
    direction: o
  };
}
function xt(e, t, n) {
  const s = e.aggregate ?? "last";
  if (s === "last") return e.series[n];
  let r = 0, o = 0;
  for (let h = n - t.days + 1; h <= n; h++) {
    const p = s === "mean" ? e.weights?.[h] ?? 1 : 1;
    r += e.series[h] * p, o += p;
  }
  return s === "sum" ? r : o ? r / o : null;
}
const It = (e, t) => t === null ? "no data" : e.format(t), tt = (e, t, n) => xt(t, n, e.last), lt = (e, t, n) => Vt(t, xt(t, n, e.last), xt(t, n, e.last - n.days)), ct = (e, t) => (t.aggregate ?? "last") === "last" ? `${e.span} ago` : `the previous ${e.span}`, le = [1, 1.5, 2, 2.5, 3, 4, 5], pt = 5, ce = 0.03;
function St(e, t, n) {
  const s = t.series;
  let r = 1 / 0, o = -1 / 0;
  for (let l = st(e, n); l <= e.last; l++)
    for (const u of [s[l], s[l - n.days]])
      u < r && (r = u), u > o && (o = u);
  const h = (o - r) * ce || Math.abs(o) * 0.01 || 1;
  r = r >= 0 ? Math.max(0, r - h) : r - h, o += h;
  const p = (o - r) / (pt - 1), x = 10 ** Math.floor(Math.log10(p));
  for (const l of [x / 10, x, x * 10, x * 100])
    for (const u of le) {
      const f = u * l, w = f / t.tickUnit;
      if (f < p - 1e-9 || Math.abs(w - Math.round(w)) > 1e-6 || w < 1) continue;
      const L = Math.floor(r / f + 1e-9) * f, y = L + f * (pt - 1);
      if (y >= o - 1e-9) return { lo: +L.toFixed(6), hi: +y.toFixed(6), step: f };
    }
  return { lo: r, hi: o, step: (o - r) / (pt - 1) };
}
const Et = (e) => e.getUTCDate() === 1, j = {
  week: { days: 7, at: (e, t, n) => (n - t) % 7 === 0, label: Z },
  fortnight: { days: 14, at: (e, t, n) => (n - t) % 14 === 0, label: Z },
  half: { days: 365.25 / 24, at: (e) => e.getUTCDate() === 1 || e.getUTCDate() === 15, label: Z },
  month: { days: 365.25 / 12, at: Et, label: (e) => mt[e.getUTCMonth()] },
  quarter: {
    days: 365.25 / 4,
    at: (e) => Et(e) && e.getUTCMonth() % 3 === 0,
    label: (e) => `${mt[e.getUTCMonth()]} ${e.getUTCFullYear()}`
  }
}, de = [j.week, j.fortnight, j.half, j.month], he = [j.month, j.quarter], ue = 2;
function pe(e, t, n, s) {
  const r = st(e, t), o = n / (e.last - r);
  let h = e.last;
  for (; nt(e, h).getUTCDay() !== 1; ) h--;
  const p = t.step === 7 ? he : de;
  let x = [];
  for (const l of p) {
    x = [];
    for (let f = r; f <= e.last; f++) {
      const w = nt(e, f);
      l.at(w, f, h) && x.push({ index: f, label: l.label(w) });
    }
    const u = Math.max(0, ...x.map((f) => s(f.label)));
    if (l.days * o >= ue * u - 0.5) break;
  }
  return x;
}
const fe = "_root_bgn5x_1", ge = "_header_bgn5x_16", be = "_grid_bgn5x_41", _e = "_cell_bgn5x_56", me = "_card_bgn5x_66", xe = "_tab_bgn5x_83", we = "_close_bgn5x_84", ye = "_hit_bgn5x_85", ve = "_surface_bgn5x_97", $e = "_cardBody_bgn5x_125", Ne = "_cardLabel_bgn5x_134", Le = "_cardValue_bgn5x_138", ke = "_cardChange_bgn5x_147", Me = "_spark_bgn5x_156", Ce = "_sparkEnd_bgn5x_179", De = "_change_bgn5x_192", Ae = "_arrow_bgn5x_211", Te = "_num_bgn5x_231", Se = "_muted_bgn5x_235", Ee = "_panel_bgn5x_241", Oe = "_panelBody_bgn5x_245", Fe = "_tabs_bgn5x_253", Re = "_tabHighlight_bgn5x_267", Ue = "_tabValue_bgn5x_307", Be = "_view_bgn5x_349", Pe = "_readout_bgn5x_354", Ve = "_figures_bgn5x_361", Ie = "_panelLabel_bgn5x_367", Ye = "_panelValue_bgn5x_375", ze = "_panelChange_bgn5x_385", He = "_layer_bgn5x_389", Ke = "_layers_bgn5x_398", qe = "_legend_bgn5x_425", Ge = "_key_bgn5x_436", je = "_keyLine_bgn5x_443", We = "_keyDash_bgn5x_449", Xe = "_window_bgn5x_454", Je = "_chart_bgn5x_463", Qe = "_svg_bgn5x_471", Ze = "_gridLine_bgn5x_478", tn = "_baseline_bgn5x_482", en = "_crossLine_bgn5x_483", nn = "_axis_bgn5x_487", sn = "_prevLine_bgn5x_495", an = "_curLine_bgn5x_496", rn = "_endDot_bgn5x_513", on = "_curDot_bgn5x_514", ln = "_prevDot_bgn5x_520", cn = "_yLabels_bgn5x_526", dn = "_yLabel_bgn5x_526", hn = "_swap_bgn5x_549", un = "_pillAnchor_bgn5x_564", pn = "_pill_bgn5x_564", fn = "_definition_bgn5x_585", gn = "_srOnly_bgn5x_591", i = {
  root: fe,
  header: ge,
  grid: be,
  cell: _e,
  card: me,
  tab: xe,
  close: we,
  hit: ye,
  surface: ve,
  cardBody: $e,
  cardLabel: Ne,
  cardValue: Le,
  cardChange: ke,
  spark: Me,
  sparkEnd: Ce,
  change: De,
  arrow: Ae,
  num: Te,
  muted: Se,
  panel: Ee,
  panelBody: Oe,
  tabs: Fe,
  tabHighlight: Re,
  tabValue: Ue,
  view: Be,
  readout: Pe,
  figures: Ve,
  panelLabel: Ie,
  panelValue: Ye,
  panelChange: ze,
  layer: He,
  layers: Ke,
  legend: qe,
  key: Ge,
  keyLine: je,
  keyDash: We,
  window: Xe,
  chart: Je,
  svg: Qe,
  gridLine: Ze,
  baseline: tn,
  crossLine: en,
  axis: nn,
  prevLine: sn,
  curLine: an,
  endDot: rn,
  curDot: on,
  prevDot: ln,
  yLabels: cn,
  yLabel: dn,
  swap: hn,
  pillAnchor: un,
  pill: pn,
  definition: fn,
  srOnly: gn
}, R = 52, dt = 6, et = 8, Yt = 28, Ot = 48, bn = 4, _n = 12, mn = 0.15, Ft = "http://www.w3.org/2000/svg", H = (e, t, n) => Math.min(n, Math.max(t, e));
function ft(e, t) {
  const n = H(t, 0, e.length - 1), s = Math.floor(n), r = Math.min(e.length - 1, s + 1);
  return e[s] + (e[r] - e[s]) * (n - s);
}
function Rt(e, t, n) {
  const s = n - 7 * Math.floor((n - t) / 7), r = Math.max(0, s - 7);
  return s === r ? e[r] : e[r] + (e[Math.min(n, s)] - e[r]) * H((t - r) / (s - r), 0, 1);
}
class xn {
  w = 0;
  h = 0;
  reduced = !1;
  scrub = null;
  start = new P(0, { omega: V, eps: 5e-4 });
  lo = new P(0, { omega: V, eps: 1e-6 });
  hi = new P(0, { omega: V, eps: 1e-6 });
  /** Progress of a metric morph: the line blends from the old metric's pixels to the new one's. */
  mix = new P(1, { omega: V, eps: 5e-4 });
  /** 0 draws every day, 1 draws straight between weekly points, as the 12-month view does. */
  smooth = new P(0, { omega: V, eps: 5e-4 });
  series = [];
  from = null;
  labels = /* @__PURE__ */ new Map();
  view = null;
  el = {
    cur: null,
    prev: null,
    end: null,
    axis: null,
    cross: null,
    curDot: null,
    prevDot: null,
    pill: null
  };
  ticker = new wt((t) => this.frame(t));
  setView(t) {
    const n = this.view;
    this.view = t;
    const s = !!n && !this.reduced;
    !n || t.series !== n.series ? (this.from = s ? { series: this.series, lo: this.lo.x, hi: this.hi.x } : null, this.series = t.series, this.lo.snap(t.domain.lo), this.hi.snap(t.domain.hi), this.mix.snap(s ? 0 : 1), this.mix.target = 1) : (this.lo.target = t.domain.lo, this.hi.target = t.domain.hi), this.start.target = st(t.timeline, t.range), this.smooth.target = t.range.step === 7 ? 1 : 0, s || (this.start.snap(), this.lo.snap(), this.hi.snap(), this.mix.snap(1), this.smooth.snap()), this.setTicks(s), this.draw(), s && this.ticker.kick();
  }
  widths = /* @__PURE__ */ new Map();
  measure = (t) => {
    let n = this.widths.get(t);
    if (n === void 0 && this.el.axis) {
      const s = document.createElementNS(Ft, "text");
      s.setAttribute("class", i.axis), s.style.opacity = "0", s.textContent = t, this.el.axis.append(s), n = s.getComputedTextLength(), s.remove(), n > 0 && this.widths.set(t, n);
    }
    return n ?? t.length * 7;
  };
  /** Ticks for the target window at this width; ticks that stay keep their element. */
  setTicks(t) {
    const n = this.el.axis;
    if (!n || !this.view || !this.w) return;
    const s = pe(this.view.timeline, this.view.range, this.w - dt - R, this.measure), r = new Set(s.map((o) => o.index));
    for (const [o, h] of this.labels)
      r.has(o) ? h.target = 1 : t ? h.target = 0 : (h.el.remove(), this.labels.delete(o));
    for (const o of s) {
      const h = this.labels.get(o.index);
      if (h) {
        h.el.textContent !== o.label && (h.el.textContent = o.label);
        continue;
      }
      const p = document.createElementNS(Ft, "text");
      p.setAttribute("class", i.axis), p.setAttribute("text-anchor", "middle"), p.textContent = o.label, this.labels.set(o.index, { el: p, presence: t ? 0 : 1, target: 1 });
    }
    for (const [, o] of [...this.labels].sort((h, p) => h[0] - p[0])) n.append(o.el);
  }
  resize(t, n) {
    const s = !this.w;
    this.w = t, this.h = n, this.setTicks(!s && !this.reduced), this.draw(), s || this.ticker.kick();
  }
  /** Web fonts change label widths, so ticks are chosen again once they load. */
  refit() {
    this.widths.clear(), this.setTicks(!1), this.draw();
  }
  setReduced(t) {
    this.reduced = t, t && (this.start.snap(), this.lo.snap(), this.hi.snap(), this.mix.snap(1), this.smooth.snap(), this.draw());
  }
  stop() {
    this.ticker.stop();
  }
  frame(t) {
    const n = [this.start, this.lo, this.hi, this.mix, this.smooth];
    for (const r of n) r.step(t);
    let s = !1;
    for (const [r, o] of this.labels) {
      const h = t / mn;
      o.presence = o.target ? Math.min(1, o.presence + h) : Math.max(0, o.presence - h), o.presence !== o.target ? s = !0 : o.target || (o.el.remove(), this.labels.delete(r));
    }
    return this.draw(), s || !n.every((r) => r.resting);
  }
  draw() {
    const { w: t, h: n, el: s } = this;
    if (!t || !n || !this.view) return;
    const r = t - dt, o = n - Yt, h = this.start.x, p = this.view.timeline.last, x = (g) => R + (g - h) / (p - h) * (r - R), l = (g, b, C) => et + (1 - (g - b) / (C - b)) * (o - et), u = this.mix.x, f = u < 1 ? this.from : null, w = this.smooth.x, L = (g, b) => w <= 0 ? ft(g, b) : w >= 1 ? Rt(g, b, p) : ft(g, b) + (Rt(g, b, p) - ft(g, b)) * w, y = (g) => {
      const b = l(L(this.series, g), this.lo.x, this.hi.x);
      if (!f) return b;
      const C = l(L(f.series, g), f.lo, f.hi);
      return C + (b - C) * u;
    }, D = p - h + 1, I = Math.max(Math.ceil(D), Math.floor(h) - 1);
    let M = "", T = "";
    for (let g = I; g <= p; g++) {
      const b = x(g).toFixed(1);
      M += `${M ? "L" : "M"}${b} ${y(g).toFixed(1)}`, T += `${T ? "L" : "M"}${b} ${y(g - D).toFixed(1)}`;
    }
    s.cur?.setAttribute("d", M), s.prev?.setAttribute("d", T), s.end && (s.end.setAttribute("cx", String(r)), s.end.setAttribute("cy", String(y(p))));
    for (const [g, b] of this.labels) {
      const C = x(g), N = Math.min(C - R, r - C), v = H((N - bn) / _n, 0, 1);
      b.el.setAttribute("y", String(n - 8)), b.el.style.transform = `translateX(${C}px)`, b.el.style.opacity = String(+(v * b.presence).toFixed(4));
    }
    if (this.scrub !== null) {
      const g = this.scrub, b = x(g), C = String(Math.round(b) + 0.5);
      s.cross?.setAttribute("x1", C), s.cross?.setAttribute("x2", C), s.cross?.setAttribute("y1", String(et)), s.cross?.setAttribute("y2", String(o)), s.curDot?.setAttribute("cx", String(b)), s.curDot?.setAttribute("cy", String(y(g))), s.prevDot?.setAttribute("cx", String(b)), s.prevDot?.setAttribute("cy", String(y(g - D))), s.pill && (s.pill.style.top = `${o + 5}px`, s.pill.style.transform = `translateX(${H(b, R + Ot, r - Ot)}px)`);
    }
  }
  /** The scrub point under a pointer, snapped to the range's daily or weekly points. */
  pointAt(t, n, s) {
    const r = this.start.x, o = r + H(t, 0, 1) * (n.last - r), h = it(n, s)[0];
    return H(h + s.step * Math.round((o - h) / s.step), h, n.last);
  }
}
function wn({ text: e, reduced: t }) {
  return /* @__PURE__ */ a(
    se,
    {
      swapKey: e,
      reduced: t,
      className: i.swap,
      onEnter: (n) => n.animate(
        [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(0.3em)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        { duration: 220, delay: 120, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" }
      ),
      onExit: (n) => n.animate(
        [
          { opacity: 1, filter: "blur(0px)" },
          { opacity: 0, filter: "blur(2px)" }
        ],
        { duration: 150, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      ),
      children: e
    }
  );
}
function yn({ timeline: e, metric: t, range: n, scrub: s, onScrub: r, reduced: o, id: h }) {
  const p = A(null), x = A(null);
  x.current || (x.current = new xn());
  const l = x.current, [u, f] = G({ w: 0, h: 0 }), w = e.last, L = St(e, t, n), y = it(e, n), D = `${h}-table`, I = lt(e, t, n), M = t.aggregate ?? "last", T = M === "last" ? `${I.words[0].toUpperCase()}${I.words.slice(1)} vs ${ct(n, t)}` : `${M === "sum" ? "In total" : "On average"} ${It(t, tt(e, t, n))}, ${I.words} vs ${ct(n, t)}`, g = t.series, b = s ?? w, C = u.w - dt, N = u.h - Yt, v = (d) => Math.round(et + d * (N - et) / 4) + 0.5;
  O(() => {
    const d = p.current, k = new ResizeObserver(() => {
      const q = Math.round(d.clientWidth), z = Math.round(d.clientHeight);
      f((U) => U.w === q && U.h === z ? U : { w: q, h: z }), l.resize(q, z);
    });
    return k.observe(d), () => {
      k.disconnect(), l.stop();
    };
  }, [l]), O(() => l.setReduced(o), [l, o]), O(() => {
    let d = !0;
    return document.fonts?.ready.then(() => d && l.refit()), () => {
      d = !1;
    };
  }, [l]), O(() => {
    l.setView({ timeline: e, series: t.series, domain: St(e, t, n), range: n });
  }, [l, e, t, n]), O(() => {
    l.scrub = s, l.draw();
  });
  const Y = (d) => {
    const k = y.indexOf(b);
    return y[H((k < 0 ? y.length - 1 : k) + d, 0, y.length - 1)];
  }, at = (d) => {
    if (ne(d)) return;
    let k = null;
    if (d.key === "ArrowRight") k = Y(1);
    else if (d.key === "ArrowLeft") k = Y(-1);
    else if (d.key === "Home") k = y[0];
    else if (d.key === "End") k = w;
    else if (d.key === "Escape" && s !== null) {
      d.preventDefault(), d.stopPropagation(), r(null);
      return;
    }
    k !== null && (d.preventDefault(), r(k));
  }, W = (d) => {
    const k = d.currentTarget.getBoundingClientRect();
    r(l.pointAt((d.clientX - k.left) / k.width, e, n));
  }, $ = (d) => (k) => {
    l.el[d] = k;
  }, K = (d) => `${F(e, d, !0)}: ${t.format(g[d])}. ${F(e, d - n.days, !0)}: ${t.format(g[d - n.days])}`;
  return /* @__PURE__ */ _(_t, { children: [
    /* @__PURE__ */ _("div", { ref: p, className: i.chart, children: [
      /* @__PURE__ */ _(
        "svg",
        {
          className: i.svg,
          width: u.w,
          height: u.h,
          viewBox: `0 0 ${u.w} ${u.h}`,
          role: "img",
          "aria-label": `Line chart of ${t.label} over the last ${n.span}, from ${t.format(g[y[0]])} on ${F(e, y[0], !0)} to ${t.format(g[w])} today. ${T}. A dashed line shows the previous ${n.span}.`,
          "aria-describedby": D,
          children: [
            /* @__PURE__ */ a("defs", { children: /* @__PURE__ */ a("clipPath", { id: `${D}-clip`, children: /* @__PURE__ */ a("rect", { x: R - 3, y: 0, width: Math.max(0, u.w - R), height: u.h }) }) }),
            /* @__PURE__ */ _("g", { "aria-hidden": "true", children: [
              u.w > 0 && [0, 1, 2, 3, 4].map((d) => /* @__PURE__ */ a(
                "line",
                {
                  className: d === 4 ? i.baseline : i.gridLine,
                  x1: R,
                  x2: C,
                  y1: v(d),
                  y2: v(d)
                },
                d
              )),
              /* @__PURE__ */ a("g", { ref: $("axis") }),
              /* @__PURE__ */ _("g", { clipPath: `url(#${D}-clip)`, children: [
                /* @__PURE__ */ a("path", { ref: $("prev"), className: i.prevLine }),
                /* @__PURE__ */ a("path", { ref: $("cur"), className: i.curLine })
              ] }),
              s === null ? /* @__PURE__ */ a("circle", { ref: $("end"), className: i.endDot, r: 3.5 }) : /* @__PURE__ */ _("g", { children: [
                /* @__PURE__ */ a("line", { ref: $("cross"), className: i.crossLine }),
                /* @__PURE__ */ a("circle", { ref: $("prevDot"), className: i.prevDot, r: 3 }),
                /* @__PURE__ */ a("circle", { ref: $("curDot"), className: i.curDot, r: 4 })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ a("div", { className: i.yLabels, "aria-hidden": "true", children: u.h > 0 && [0, 1, 2, 3, 4].map((d) => /* @__PURE__ */ a("span", { className: i.yLabel, style: { top: v(4 - d) }, children: /* @__PURE__ */ a(wn, { text: t.formatTick(L.lo + d * L.step, L.step), reduced: o }) }, d)) }),
      /* @__PURE__ */ a(
        "div",
        {
          className: i.hit,
          tabIndex: 0,
          role: "slider",
          "aria-label": `Scrub ${t.label}`,
          "aria-orientation": "horizontal",
          "aria-valuemin": y[0],
          "aria-valuemax": w,
          "aria-valuenow": b,
          "aria-valuetext": K(b),
          style: { left: R, right: dt, height: Math.max(0, N) },
          onPointerDown: W,
          onPointerMove: W,
          onPointerLeave: () => r(null),
          onPointerCancel: () => r(null),
          onFocus: (d) => {
            s === null && d.currentTarget.matches(":focus-visible") && r(w);
          },
          onBlur: () => r(null),
          onKeyDown: at
        }
      ),
      s !== null && /* @__PURE__ */ a("div", { ref: $("pill"), className: i.pillAnchor, "aria-hidden": "true", children: /* @__PURE__ */ a("span", { className: i.pill, children: F(e, s, !0) }) })
    ] }),
    /* @__PURE__ */ a("div", { className: i.srOnly, children: /* @__PURE__ */ _("table", { id: D, children: [
      /* @__PURE__ */ _("caption", { children: [
        t.label,
        ", ",
        Pt(e, n),
        ", with the same day in the previous period"
      ] }),
      /* @__PURE__ */ a("thead", { children: /* @__PURE__ */ _("tr", { children: [
        /* @__PURE__ */ a("th", { scope: "col", children: "Date" }),
        /* @__PURE__ */ a("th", { scope: "col", children: t.label }),
        /* @__PURE__ */ a("th", { scope: "col", children: "Previous period" })
      ] }) }),
      /* @__PURE__ */ a("tbody", { children: y.map((d) => /* @__PURE__ */ _("tr", { children: [
        /* @__PURE__ */ a("th", { scope: "row", children: F(e, d, !0) }),
        /* @__PURE__ */ a("td", { children: t.format(g[d]) }),
        /* @__PURE__ */ a("td", { children: t.format(g[d - n.days]) })
      ] }, d)) })
    ] }) })
  ] });
}
const vn = [
  { id: "30d", label: "30D", days: 30, step: 1, span: "30 days" },
  { id: "90d", label: "90D", days: 90, step: 1, span: "90 days" },
  { id: "12m", label: "12M", days: 364, step: 7, span: "12 months" }
], gt = (e, t, n) => `${t.label}, last ${n.span}: ${It(t, tt(e, t, n))}, ${lt(e, t, n).words} vs ${ct(n, t)}`;
function bt({ metric: e, value: t }) {
  return t !== null ? /* @__PURE__ */ a(_t, { children: e.format(t) }) : /* @__PURE__ */ _(_t, { children: [
    /* @__PURE__ */ a("span", { "aria-hidden": "true", children: "—" }),
    /* @__PURE__ */ a("span", { className: i.srOnly, children: "no data" })
  ] });
}
function $n() {
  return /* @__PURE__ */ _("svg", { width: "var(--pui-icon-xs)", height: "var(--pui-icon-xs)", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "var(--pui-icon-stroke, 2)", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ a("path", { d: "M7 7h10v10" }),
    /* @__PURE__ */ a("path", { d: "M7 17 17 7" })
  ] });
}
function Nn() {
  return /* @__PURE__ */ _("svg", { width: "var(--pui-icon-md)", height: "var(--pui-icon-md)", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "var(--pui-icon-stroke, 2)", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ a("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ a("path", { d: "m6 6 12 12" })
  ] });
}
function Ut({ change: e, counter: t, reduced: n }) {
  return /* @__PURE__ */ _("span", { className: i.change, "data-tone": e.tone, "data-direction": e.direction, children: [
    e.direction !== "none" && /* @__PURE__ */ a("span", { className: i.arrow, "aria-hidden": "true", children: /* @__PURE__ */ a($n, {}) }),
    /* @__PURE__ */ a("span", { className: i.num, "aria-hidden": "true", children: t ? /* @__PURE__ */ a(Zt, { value: e.text, reduced: n }) : e.text }),
    /* @__PURE__ */ a("span", { className: i.srOnly, children: e.words })
  ] });
}
function Q({ active: e, children: t }) {
  return /* @__PURE__ */ a("span", { className: i.layers, children: t.map((n, s) => /* @__PURE__ */ a("span", { className: i.layer, "data-state": s === e ? "on" : "idle", "aria-hidden": s === e ? void 0 : !0, children: n }, s)) });
}
function Ln({ timeline: e, metric: t, range: n }) {
  const r = oe(e, n).map((l) => t.series[l]), o = Math.min(...r), h = Math.max(...r), p = (l) => 30 - (l - o) / (h - o || 1) * 28, x = r.length === 1 ? `M0 ${p(o)}H100` : r.map((l, u) => `${u ? "L" : "M"}${(u / (r.length - 1) * 100).toFixed(2)} ${p(l).toFixed(2)}`).join("");
  return /* @__PURE__ */ _("span", { className: i.spark, "aria-hidden": "true", children: [
    /* @__PURE__ */ a("svg", { viewBox: "0 0 100 32", preserveAspectRatio: "none", children: /* @__PURE__ */ a("path", { d: x }) }),
    /* @__PURE__ */ a("span", { className: i.sparkEnd, style: { top: `${p(r[r.length - 1]) / 32 * 100}%` } })
  ] });
}
function Rn({
  title: e,
  subtitle: t,
  metrics: n,
  endDate: s,
  ranges: r = vn,
  range: o,
  defaultRange: h,
  onRangeChange: p,
  className: x
}) {
  const l = Xt(), u = te(), [f, w] = G(!1), [L, y] = G(0), [D, I] = G(h ?? r[0].id), [M, T] = G(null), [g, b] = G(""), C = o ?? D, N = r.find((c) => c.id === C) ?? r[0], v = Math.max(0, Math.min(L, n.length - 1)), Y = n[v], at = s.getTime(), W = n[0]?.series.length ?? 1, $ = Jt(() => re(new Date(at), W), [at, W]), K = A(null), d = A(null), k = A([]), q = A([]), z = A([]), U = A(null), yt = A(null), ht = A(null), X = A(null);
  ae(U, yt, '[role="tab"]', v, u);
  const vt = (c) => {
    !c || !K.current || (ht.current = { from: c.getBoundingClientRect(), headerTop: K.current.getBoundingClientRect().top });
  }, zt = (c) => {
    vt(z.current[c]), y(c), T(null), w(!0), b(gt($, n[c], N));
  }, $t = () => {
    vt(d.current), T(null), w(!1), b(`Chart closed. ${n.length} metrics shown.`);
  }, Nt = (c) => {
    y(c), T(null), b(gt($, n[c], N));
  }, Ht = (c) => {
    const m = r.find((E) => E.id === c) ?? N;
    o === void 0 && I(c), p?.(c), T(null), b(gt($, Y, m));
  };
  O(() => {
    const c = ht.current;
    if (ht.current = null, !c) return;
    f ? U.current?.querySelectorAll('[role="tab"]')[v]?.focus({ preventScroll: !0 }) : q.current[v]?.focus({ preventScroll: !0 }), X.current?.ticker.stop(), X.current?.done();
    const m = f ? d.current : z.current[v], E = f ? null : k.current[v], S = K.current;
    if (!m || !S || u) return;
    const B = m.getBoundingClientRect(), Lt = parseFloat(getComputedStyle(m).borderTopLeftRadius), kt = c.headerTop - S.getBoundingClientRect().top, { from: rt } = c, Mt = (ut) => {
      const J = 1 - ut, Gt = B.width + (rt.width - B.width) * J, jt = B.height + (rt.height - B.height) * J, At = Gt / B.width, Tt = jt / B.height;
      m.style.transform = `translate(${(rt.left - B.left) * J}px, ${(rt.top - B.top) * J}px) scale(${At}, ${Tt})`, m.style.borderRadius = `${Lt / At}px / ${Lt / Tt}px`, S.style.transform = kt ? `translateY(${kt * J}px)` : "";
    }, Ct = () => {
      m.style.transform = "", m.style.borderRadius = "", S.style.transform = "", E?.removeAttribute("data-morphing"), X.current = null;
    }, ot = new P(0, { omega: V, eps: 5e-4 });
    ot.target = 1;
    const Dt = new wt((ut) => (ot.step(ut), Mt(ot.x), ot.resting ? (Ct(), !1) : !0));
    E?.setAttribute("data-morphing", ""), Mt(0), Dt.kick(), X.current = { ticker: Dt, done: Ct };
  }, [f]), O(() => () => X.current?.ticker.stop(), []);
  const Kt = (c) => {
    const m = Wt(c, v, n.length);
    m < 0 || (c.preventDefault(), Nt(m), U.current?.querySelectorAll('[role="tab"]')[m]?.focus());
  }, qt = (c) => {
    c.key === "Escape" && (c.preventDefault(), M !== null ? T(null) : $t());
  };
  return /* @__PURE__ */ _("section", { className: [i.root, x].filter(Boolean).join(" "), "aria-labelledby": `${l}-title`, children: [
    /* @__PURE__ */ _("header", { ref: K, className: i.header, children: [
      /* @__PURE__ */ a("h2", { id: `${l}-title`, children: e }),
      t && /* @__PURE__ */ a("p", { children: t })
    ] }),
    f && Y ? /* @__PURE__ */ _("div", { className: i.panel, onKeyDown: qt, children: [
      /* @__PURE__ */ a("div", { ref: d, className: i.surface, "aria-hidden": "true" }),
      /* @__PURE__ */ _("div", { className: i.panelBody, children: [
        /* @__PURE__ */ _("div", { ref: U, className: i.tabs, role: "tablist", "aria-label": "Metric", onKeyDown: Kt, children: [
          /* @__PURE__ */ a("span", { ref: yt, className: i.tabHighlight, "aria-hidden": "true" }),
          n.map((c, m) => /* @__PURE__ */ _(
            "button",
            {
              id: `${l}-tab-${c.id}`,
              type: "button",
              role: "tab",
              className: i.tab,
              "aria-selected": m === v,
              "aria-controls": `${l}-panel`,
              tabIndex: m === v ? 0 : -1,
              onClick: () => Nt(m),
              children: [
                /* @__PURE__ */ a("span", { children: c.tab }),
                /* @__PURE__ */ a("span", { className: i.tabValue, children: /* @__PURE__ */ a(bt, { metric: c, value: tt($, c, N) }) })
              ]
            },
            c.id
          ))
        ] }),
        /* @__PURE__ */ a("button", { type: "button", className: i.close, "aria-label": "Close chart", "aria-keyshortcuts": "Escape", onClick: $t, children: /* @__PURE__ */ a(Nn, {}) }),
        /* @__PURE__ */ _("div", { className: i.view, id: `${l}-panel`, role: "tabpanel", "aria-labelledby": `${l}-tab-${Y.id}`, children: [
          /* @__PURE__ */ _("div", { className: i.readout, children: [
            /* @__PURE__ */ _("div", { className: i.figures, children: [
              /* @__PURE__ */ a("h3", { className: i.panelLabel, children: /* @__PURE__ */ a(Q, { active: v, children: n.map((c) => c.label) }) }),
              /* @__PURE__ */ a("p", { className: i.panelValue, children: /* @__PURE__ */ a(Q, { active: v, children: n.map((c, m) => m === v && M !== null ? c.format(c.series[M]) : /* @__PURE__ */ a(bt, { metric: c, value: tt($, c, N) }, c.id)) }) }),
              /* @__PURE__ */ a("p", { className: i.panelChange, children: /* @__PURE__ */ a(Q, { active: v, children: n.map((c, m) => {
                const E = m === v && M !== null, S = E ? Vt(c, c.series[M], c.series[M - N.days]) : lt($, c, N);
                return /* @__PURE__ */ _(Qt, { children: [
                  /* @__PURE__ */ a(Ut, { change: S, counter: m === v && !E, reduced: u }),
                  /* @__PURE__ */ a("span", { className: i.muted, children: E ? `${F($, M)} vs ${F($, M - N.days)}` : `vs ${ct(N, c)}` })
                ] }, c.id);
              }) }) })
            ] }),
            /* @__PURE__ */ a("div", { children: /* @__PURE__ */ a(
              ee,
              {
                label: "Chart range",
                options: r.map((c) => ({ value: c.id, label: c.label })),
                value: N.id,
                onValueChange: Ht
              }
            ) })
          ] }),
          /* @__PURE__ */ _("p", { className: i.legend, "aria-hidden": "true", children: [
            /* @__PURE__ */ _("span", { className: i.key, children: [
              /* @__PURE__ */ a("span", { className: i.keyLine }),
              "This period"
            ] }),
            /* @__PURE__ */ _("span", { className: i.key, children: [
              /* @__PURE__ */ a("span", { className: i.keyDash }),
              "Previous period"
            ] }),
            /* @__PURE__ */ a("span", { className: i.window, children: /* @__PURE__ */ a(Q, { active: r.indexOf(N), children: r.map((c) => Pt($, c)) }) })
          ] }),
          /* @__PURE__ */ a(yn, { timeline: $, metric: Y, range: N, scrub: M, onScrub: T, reduced: u, id: l }),
          /* @__PURE__ */ a("p", { className: i.definition, children: /* @__PURE__ */ a(Q, { active: v, children: n.map((c) => c.definition) }) })
        ] })
      ] })
    ] }) : /* @__PURE__ */ a("ul", { className: i.grid, children: n.map((c, m) => {
      const E = lt($, c, N);
      return /* @__PURE__ */ a("li", { ref: (S) => {
        k.current[m] = S;
      }, className: i.cell, children: /* @__PURE__ */ _(
        "button",
        {
          ref: (S) => {
            q.current[m] = S;
          },
          type: "button",
          className: i.card,
          "aria-describedby": `${l}-opens`,
          onClick: () => zt(m),
          children: [
            /* @__PURE__ */ a("span", { ref: (S) => {
              z.current[m] = S;
            }, className: i.surface, "aria-hidden": "true" }),
            /* @__PURE__ */ _("span", { className: i.cardBody, children: [
              /* @__PURE__ */ a("span", { className: i.cardLabel, children: c.label }),
              /* @__PURE__ */ a("span", { className: i.cardValue, children: /* @__PURE__ */ a(bt, { metric: c, value: tt($, c, N) }) }),
              /* @__PURE__ */ _("span", { className: i.cardChange, children: [
                /* @__PURE__ */ a(Ut, { change: E, reduced: u }),
                /* @__PURE__ */ _("span", { className: i.muted, children: [
                  /* @__PURE__ */ a("span", { className: i.srOnly, children: "over " }),
                  N.span
                ] })
              ] }),
              /* @__PURE__ */ a(Ln, { timeline: $, metric: c, range: N })
            ] })
          ]
        }
      ) }, c.id);
    }) }),
    /* @__PURE__ */ a("span", { id: `${l}-opens`, hidden: !0, children: "Opens a chart of this metric" }),
    /* @__PURE__ */ a("p", { className: i.srOnly, "aria-live": "polite", children: g })
  ] });
}
export {
  vn as DEFAULT_RANGES,
  Rn as MetricExplorer
};
