import "./metric-explorer.css";
import "./pui-foundation.css";
import { jsxs as m, Fragment as me, jsx as a } from "react/jsx-runtime";
import { g as We } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useRef as A, useLayoutEffect as O, useState as G, useId as Xe, useMemo as Je, Fragment as Qe } from "react";
import { A as Ze } from "./chunks/animated-counter-BHkXhAFd.js";
import { S as P, T as ye } from "./chunks/spring-D7E6BJgv.js";
import { u as et } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as tt } from "./segmented-control.js";
import { isComposing as nt } from "@ui-sdk/core";
import { S as st } from "./chunks/swap-HkFMuNJ0.js";
const V = 17.5;
function at(t, e, n, s, r) {
  const o = A(null), h = A({ selected: s, reduced: r });
  if (h.current = { selected: s, reduced: r }, !o.current) {
    const i = new P(0, { omega: V, eps: 0.01 }), u = new P(0, { omega: V, eps: 0.01 }), f = new ye((b) => (i.step(b), u.step(b), p(), !(i.resting && u.resting)));
    o.current = { x: i, w: u, ticker: f, placed: !1 };
  }
  const p = () => {
    const i = e.current, u = o.current;
    i && (i.style.width = `${u.w.x}px`, i.style.transform = u.x.x ? `translateX(${u.x.x}px)` : "none");
  }, w = (i) => {
    const { selected: u, reduced: f } = h.current, b = t.current?.querySelectorAll(n)[u], L = o.current;
    if (!b) return;
    const x = b.offsetLeft, C = b.offsetWidth;
    if (!i || f || !L.placed) {
      L.x.snap(x), L.w.snap(C), L.placed = !0, L.ticker.stop(), p();
      return;
    }
    L.x.target = x, L.w.target = C, L.ticker.kick();
  };
  O(() => {
    w(!0);
  }), O(() => {
    const i = t.current;
    if (!i) return;
    const u = new ResizeObserver(() => w(!1));
    u.observe(i);
    for (const f of i.querySelectorAll(n)) u.observe(f);
    return () => {
      u.disconnect(), o.current?.ticker.stop();
    };
  }, [t, n]);
}
const Be = 864e5, we = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function rt(t, e) {
  const n = e - 1;
  return { first: Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()) - n * Be, last: n };
}
const ne = (t, e) => new Date(t.first + e * Be), Z = (t) => `${we[t.getUTCMonth()]} ${t.getUTCDate()}`;
function F(t, e, n = !1) {
  const s = ne(t, e);
  return n ? `${Z(s)}, ${s.getUTCFullYear()}` : Z(s);
}
const se = (t, e) => t.last - e.days + 1;
function le(t, e) {
  const n = se(t, e), s = [];
  for (let r = t.last; r >= n; r -= e.step) s.unshift(r);
  return s;
}
const ot = (t, e) => e.step === 1 ? le(t, e) : [t.last - e.days, ...le(t, e)];
function Pe(t, e) {
  const n = se(t, e), s = ne(t, n).getUTCFullYear() !== ne(t, t.last).getUTCFullYear();
  return `${F(t, n, s)} – ${F(t, t.last, s)}`;
}
const lt = (t, e) => {
  const n = t.better ?? "up";
  return e !== "up" && e !== "down" || n === "neutral" ? "flat" : e === n ? "good" : "bad";
};
function Ve(t, e, n) {
  if (e === null || n === null) return { text: "—", words: "no comparison", tone: "flat", direction: "none" };
  if (t.change === "relative" && n === 0 && e !== 0) {
    const i = e > 0 ? "up" : "down";
    return { text: "New", words: `${i} from ${t.format(0)}`, tone: "flat", direction: i };
  }
  const s = t.change === "relative" ? n === 0 ? 0 : (e / n - 1) * 100 : e - n, r = Math.abs(s).toFixed(1), o = r === "0.0" ? "flat" : s > 0 ? "up" : "down", h = o === "up" ? "+" : o === "down" ? "−" : "", p = t.change === "relative" ? "%" : " pts", w = t.change === "relative" ? "%" : " points";
  return {
    text: `${h}${r}${p}`,
    words: o === "flat" ? "unchanged" : `${o} ${r}${w}`,
    tone: lt(t, o),
    direction: o
  };
}
function be(t, e, n) {
  const s = t.aggregate ?? "last";
  if (s === "last") return t.series[n];
  let r = 0, o = 0;
  for (let h = n - e.days + 1; h <= n; h++) {
    const p = s === "mean" ? t.weights?.[h] ?? 1 : 1;
    r += t.series[h] * p, o += p;
  }
  return s === "sum" ? r : o ? r / o : null;
}
const Ie = (t, e) => e === null ? "no data" : t.format(e), ee = (t, e, n) => be(e, n, t.last), ie = (t, e, n) => Ve(e, be(e, n, t.last), be(e, n, t.last - n.days)), ce = (t, e) => (e.aggregate ?? "last") === "last" ? `${t.span} ago` : `the previous ${t.span}`, it = [1, 1.5, 2, 2.5, 3, 4, 5], pe = 5, ct = 0.03;
function Te(t, e, n) {
  const s = e.series;
  let r = 1 / 0, o = -1 / 0;
  for (let i = se(t, n); i <= t.last; i++)
    for (const u of [s[i], s[i - n.days]])
      u < r && (r = u), u > o && (o = u);
  const h = (o - r) * ct || Math.abs(o) * 0.01 || 1;
  r = r >= 0 ? Math.max(0, r - h) : r - h, o += h;
  const p = (o - r) / (pe - 1), w = 10 ** Math.floor(Math.log10(p));
  for (const i of [w / 10, w, w * 10, w * 100])
    for (const u of it) {
      const f = u * i, b = f / e.tickUnit;
      if (f < p - 1e-9 || Math.abs(b - Math.round(b)) > 1e-6 || b < 1) continue;
      const L = Math.floor(r / f + 1e-9) * f, x = L + f * (pe - 1);
      if (x >= o - 1e-9) return { lo: +L.toFixed(6), hi: +x.toFixed(6), step: f };
    }
  return { lo: r, hi: o, step: (o - r) / (pe - 1) };
}
const Se = (t) => t.getUTCDate() === 1, j = {
  week: { days: 7, at: (t, e, n) => (n - e) % 7 === 0, label: Z },
  fortnight: { days: 14, at: (t, e, n) => (n - e) % 14 === 0, label: Z },
  half: { days: 365.25 / 24, at: (t) => t.getUTCDate() === 1 || t.getUTCDate() === 15, label: Z },
  month: { days: 365.25 / 12, at: Se, label: (t) => we[t.getUTCMonth()] },
  quarter: {
    days: 365.25 / 4,
    at: (t) => Se(t) && t.getUTCMonth() % 3 === 0,
    label: (t) => `${we[t.getUTCMonth()]} ${t.getUTCFullYear()}`
  }
}, dt = [j.week, j.fortnight, j.half, j.month], ht = [j.month, j.quarter], ut = 2;
function pt(t, e, n, s) {
  const r = se(t, e), o = n / (t.last - r);
  let h = t.last;
  for (; ne(t, h).getUTCDay() !== 1; ) h--;
  const p = e.step === 7 ? ht : dt;
  let w = [];
  for (const i of p) {
    w = [];
    for (let f = r; f <= t.last; f++) {
      const b = ne(t, f);
      i.at(b, f, h) && w.push({ index: f, label: i.label(b) });
    }
    const u = Math.max(0, ...w.map((f) => s(f.label)));
    if (i.days * o >= ut * u - 0.5) break;
  }
  return w;
}
const ft = "_root_1n31e_1", _t = "_header_1n31e_16", gt = "_grid_1n31e_41", mt = "_cell_1n31e_56", wt = "_card_1n31e_66", bt = "_tab_1n31e_83", yt = "_close_1n31e_84", xt = "_hit_1n31e_85", vt = "_surface_1n31e_97", $t = "_cardBody_1n31e_125", Nt = "_cardLabel_1n31e_134", Lt = "_cardValue_1n31e_138", kt = "_cardChange_1n31e_147", Mt = "_spark_1n31e_156", Dt = "_sparkEnd_1n31e_179", Ct = "_change_1n31e_192", At = "_arrow_1n31e_211", Tt = "_num_1n31e_231", St = "_muted_1n31e_235", Et = "_panel_1n31e_241", Ot = "_panelBody_1n31e_245", Ft = "_tabs_1n31e_253", Rt = "_tabHighlight_1n31e_267", Ut = "_tabValue_1n31e_307", Bt = "_view_1n31e_349", Pt = "_readout_1n31e_354", Vt = "_figures_1n31e_361", It = "_panelLabel_1n31e_367", Yt = "_panelValue_1n31e_375", zt = "_panelChange_1n31e_385", Ht = "_layer_1n31e_389", Kt = "_layers_1n31e_398", qt = "_legend_1n31e_425", Gt = "_key_1n31e_436", jt = "_keyLine_1n31e_443", Wt = "_keyDash_1n31e_449", Xt = "_window_1n31e_454", Jt = "_chart_1n31e_463", Qt = "_svg_1n31e_471", Zt = "_gridLine_1n31e_478", en = "_baseline_1n31e_482", tn = "_crossLine_1n31e_483", nn = "_axis_1n31e_487", sn = "_prevLine_1n31e_495", an = "_curLine_1n31e_496", rn = "_endDot_1n31e_513", on = "_curDot_1n31e_514", ln = "_prevDot_1n31e_520", cn = "_yLabels_1n31e_526", dn = "_yLabel_1n31e_526", hn = "_swap_1n31e_549", un = "_pillAnchor_1n31e_564", pn = "_pill_1n31e_564", fn = "_definition_1n31e_585", _n = "_srOnly_1n31e_591", l = {
  root: ft,
  header: _t,
  grid: gt,
  cell: mt,
  card: wt,
  tab: bt,
  close: yt,
  hit: xt,
  surface: vt,
  cardBody: $t,
  cardLabel: Nt,
  cardValue: Lt,
  cardChange: kt,
  spark: Mt,
  sparkEnd: Dt,
  change: Ct,
  arrow: At,
  num: Tt,
  muted: St,
  panel: Et,
  panelBody: Ot,
  tabs: Ft,
  tabHighlight: Rt,
  tabValue: Ut,
  view: Bt,
  readout: Pt,
  figures: Vt,
  panelLabel: It,
  panelValue: Yt,
  panelChange: zt,
  layer: Ht,
  layers: Kt,
  legend: qt,
  key: Gt,
  keyLine: jt,
  keyDash: Wt,
  window: Xt,
  chart: Jt,
  svg: Qt,
  gridLine: Zt,
  baseline: en,
  crossLine: tn,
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
  srOnly: _n
}, R = 52, de = 6, te = 8, Ye = 28, Ee = 48, gn = 4, mn = 12, wn = 0.15, Oe = "http://www.w3.org/2000/svg", H = (t, e, n) => Math.min(n, Math.max(e, t));
function fe(t, e) {
  const n = H(e, 0, t.length - 1), s = Math.floor(n), r = Math.min(t.length - 1, s + 1);
  return t[s] + (t[r] - t[s]) * (n - s);
}
function Fe(t, e, n) {
  const s = n - 7 * Math.floor((n - e) / 7), r = Math.max(0, s - 7);
  return s === r ? t[r] : t[r] + (t[Math.min(n, s)] - t[r]) * H((e - r) / (s - r), 0, 1);
}
class bn {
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
  ticker = new ye((e) => this.frame(e));
  setView(e) {
    const n = this.view;
    this.view = e;
    const s = !!n && !this.reduced;
    !n || e.series !== n.series ? (this.from = s ? { series: this.series, lo: this.lo.x, hi: this.hi.x } : null, this.series = e.series, this.lo.snap(e.domain.lo), this.hi.snap(e.domain.hi), this.mix.snap(s ? 0 : 1), this.mix.target = 1) : (this.lo.target = e.domain.lo, this.hi.target = e.domain.hi), this.start.target = se(e.timeline, e.range), this.smooth.target = e.range.step === 7 ? 1 : 0, s || (this.start.snap(), this.lo.snap(), this.hi.snap(), this.mix.snap(1), this.smooth.snap()), this.setTicks(s), this.draw(), s && this.ticker.kick();
  }
  widths = /* @__PURE__ */ new Map();
  measure = (e) => {
    let n = this.widths.get(e);
    if (n === void 0 && this.el.axis) {
      const s = document.createElementNS(Oe, "text");
      s.setAttribute("class", l.axis), s.style.opacity = "0", s.textContent = e, this.el.axis.append(s), n = s.getComputedTextLength(), s.remove(), n > 0 && this.widths.set(e, n);
    }
    return n ?? e.length * 7;
  };
  /** Ticks for the target window at this width; ticks that stay keep their element. */
  setTicks(e) {
    const n = this.el.axis;
    if (!n || !this.view || !this.w) return;
    const s = pt(this.view.timeline, this.view.range, this.w - de - R, this.measure), r = new Set(s.map((o) => o.index));
    for (const [o, h] of this.labels)
      r.has(o) ? h.target = 1 : e ? h.target = 0 : (h.el.remove(), this.labels.delete(o));
    for (const o of s) {
      const h = this.labels.get(o.index);
      if (h) {
        h.el.textContent !== o.label && (h.el.textContent = o.label);
        continue;
      }
      const p = document.createElementNS(Oe, "text");
      p.setAttribute("class", l.axis), p.setAttribute("text-anchor", "middle"), p.textContent = o.label, this.labels.set(o.index, { el: p, presence: e ? 0 : 1, target: 1 });
    }
    for (const [, o] of [...this.labels].sort((h, p) => h[0] - p[0])) n.append(o.el);
  }
  resize(e, n) {
    const s = !this.w;
    this.w = e, this.h = n, this.setTicks(!s && !this.reduced), this.draw(), s || this.ticker.kick();
  }
  /** Web fonts change label widths, so ticks are chosen again once they load. */
  refit() {
    this.widths.clear(), this.setTicks(!1), this.draw();
  }
  setReduced(e) {
    this.reduced = e, e && (this.start.snap(), this.lo.snap(), this.hi.snap(), this.mix.snap(1), this.smooth.snap(), this.draw());
  }
  stop() {
    this.ticker.stop();
  }
  frame(e) {
    const n = [this.start, this.lo, this.hi, this.mix, this.smooth];
    for (const r of n) r.step(e);
    let s = !1;
    for (const [r, o] of this.labels) {
      const h = e / wn;
      o.presence = o.target ? Math.min(1, o.presence + h) : Math.max(0, o.presence - h), o.presence !== o.target ? s = !0 : o.target || (o.el.remove(), this.labels.delete(r));
    }
    return this.draw(), s || !n.every((r) => r.resting);
  }
  draw() {
    const { w: e, h: n, el: s } = this;
    if (!e || !n || !this.view) return;
    const r = e - de, o = n - Ye, h = this.start.x, p = this.view.timeline.last, w = (_) => R + (_ - h) / (p - h) * (r - R), i = (_, g, D) => te + (1 - (_ - g) / (D - g)) * (o - te), u = this.mix.x, f = u < 1 ? this.from : null, b = this.smooth.x, L = (_, g) => b <= 0 ? fe(_, g) : b >= 1 ? Fe(_, g, p) : fe(_, g) + (Fe(_, g, p) - fe(_, g)) * b, x = (_) => {
      const g = i(L(this.series, _), this.lo.x, this.hi.x);
      if (!f) return g;
      const D = i(L(f.series, _), f.lo, f.hi);
      return D + (g - D) * u;
    }, C = p - h + 1, I = Math.max(Math.ceil(C), Math.floor(h) - 1);
    let M = "", T = "";
    for (let _ = I; _ <= p; _++) {
      const g = w(_).toFixed(1);
      M += `${M ? "L" : "M"}${g} ${x(_).toFixed(1)}`, T += `${T ? "L" : "M"}${g} ${x(_ - C).toFixed(1)}`;
    }
    s.cur?.setAttribute("d", M), s.prev?.setAttribute("d", T), s.end && (s.end.setAttribute("cx", String(r)), s.end.setAttribute("cy", String(x(p))));
    for (const [_, g] of this.labels) {
      const D = w(_), N = Math.min(D - R, r - D), v = H((N - gn) / mn, 0, 1);
      g.el.setAttribute("y", String(n - 8)), g.el.style.transform = `translateX(${D}px)`, g.el.style.opacity = String(+(v * g.presence).toFixed(4));
    }
    if (this.scrub !== null) {
      const _ = this.scrub, g = w(_), D = String(Math.round(g) + 0.5);
      s.cross?.setAttribute("x1", D), s.cross?.setAttribute("x2", D), s.cross?.setAttribute("y1", String(te)), s.cross?.setAttribute("y2", String(o)), s.curDot?.setAttribute("cx", String(g)), s.curDot?.setAttribute("cy", String(x(_))), s.prevDot?.setAttribute("cx", String(g)), s.prevDot?.setAttribute("cy", String(x(_ - C))), s.pill && (s.pill.style.top = `${o + 5}px`, s.pill.style.transform = `translateX(${H(g, R + Ee, r - Ee)}px)`);
    }
  }
  /** The scrub point under a pointer, snapped to the range's daily or weekly points. */
  pointAt(e, n, s) {
    const r = this.start.x, o = r + H(e, 0, 1) * (n.last - r), h = le(n, s)[0];
    return H(h + s.step * Math.round((o - h) / s.step), h, n.last);
  }
}
function yn({ text: t, reduced: e }) {
  return /* @__PURE__ */ a(
    st,
    {
      swapKey: t,
      reduced: e,
      className: l.swap,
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
      children: t
    }
  );
}
function xn({ timeline: t, metric: e, range: n, scrub: s, onScrub: r, reduced: o, id: h }) {
  const p = A(null), w = A(null);
  w.current || (w.current = new bn());
  const i = w.current, [u, f] = G({ w: 0, h: 0 }), b = t.last, L = Te(t, e, n), x = le(t, n), C = `${h}-table`, I = ie(t, e, n), M = e.aggregate ?? "last", T = M === "last" ? `${I.words[0].toUpperCase()}${I.words.slice(1)} vs ${ce(n, e)}` : `${M === "sum" ? "In total" : "On average"} ${Ie(e, ee(t, e, n))}, ${I.words} vs ${ce(n, e)}`, _ = e.series, g = s ?? b, D = u.w - de, N = u.h - Ye, v = (d) => Math.round(te + d * (N - te) / 4) + 0.5;
  O(() => {
    const d = p.current, k = new ResizeObserver(() => {
      const q = Math.round(d.clientWidth), z = Math.round(d.clientHeight);
      f((U) => U.w === q && U.h === z ? U : { w: q, h: z }), i.resize(q, z);
    });
    return k.observe(d), () => {
      k.disconnect(), i.stop();
    };
  }, [i]), O(() => i.setReduced(o), [i, o]), O(() => {
    let d = !0;
    return document.fonts?.ready.then(() => d && i.refit()), () => {
      d = !1;
    };
  }, [i]), O(() => {
    i.setView({ timeline: t, series: e.series, domain: Te(t, e, n), range: n });
  }, [i, t, e, n]), O(() => {
    i.scrub = s, i.draw();
  });
  const Y = (d) => {
    const k = x.indexOf(g);
    return x[H((k < 0 ? x.length - 1 : k) + d, 0, x.length - 1)];
  }, ae = (d) => {
    if (nt(d)) return;
    let k = null;
    if (d.key === "ArrowRight") k = Y(1);
    else if (d.key === "ArrowLeft") k = Y(-1);
    else if (d.key === "Home") k = x[0];
    else if (d.key === "End") k = b;
    else if (d.key === "Escape" && s !== null) {
      d.preventDefault(), d.stopPropagation(), r(null);
      return;
    }
    k !== null && (d.preventDefault(), r(k));
  }, W = (d) => {
    const k = d.currentTarget.getBoundingClientRect();
    r(i.pointAt((d.clientX - k.left) / k.width, t, n));
  }, $ = (d) => (k) => {
    i.el[d] = k;
  }, K = (d) => `${F(t, d, !0)}: ${e.format(_[d])}. ${F(t, d - n.days, !0)}: ${e.format(_[d - n.days])}`;
  return /* @__PURE__ */ m(me, { children: [
    /* @__PURE__ */ m("div", { ref: p, className: l.chart, children: [
      /* @__PURE__ */ m(
        "svg",
        {
          className: l.svg,
          width: u.w,
          height: u.h,
          viewBox: `0 0 ${u.w} ${u.h}`,
          role: "img",
          "aria-label": `Line chart of ${e.label} over the last ${n.span}, from ${e.format(_[x[0]])} on ${F(t, x[0], !0)} to ${e.format(_[b])} today. ${T}. A dashed line shows the previous ${n.span}.`,
          "aria-describedby": C,
          children: [
            /* @__PURE__ */ a("defs", { children: /* @__PURE__ */ a("clipPath", { id: `${C}-clip`, children: /* @__PURE__ */ a("rect", { x: R - 3, y: 0, width: Math.max(0, u.w - R), height: u.h }) }) }),
            /* @__PURE__ */ m("g", { "aria-hidden": "true", children: [
              u.w > 0 && [0, 1, 2, 3, 4].map((d) => /* @__PURE__ */ a(
                "line",
                {
                  className: d === 4 ? l.baseline : l.gridLine,
                  x1: R,
                  x2: D,
                  y1: v(d),
                  y2: v(d)
                },
                d
              )),
              /* @__PURE__ */ a("g", { ref: $("axis") }),
              /* @__PURE__ */ m("g", { clipPath: `url(#${C}-clip)`, children: [
                /* @__PURE__ */ a("path", { ref: $("prev"), className: l.prevLine }),
                /* @__PURE__ */ a("path", { ref: $("cur"), className: l.curLine })
              ] }),
              s === null ? /* @__PURE__ */ a("circle", { ref: $("end"), className: l.endDot, r: 3.5 }) : /* @__PURE__ */ m("g", { children: [
                /* @__PURE__ */ a("line", { ref: $("cross"), className: l.crossLine }),
                /* @__PURE__ */ a("circle", { ref: $("prevDot"), className: l.prevDot, r: 3 }),
                /* @__PURE__ */ a("circle", { ref: $("curDot"), className: l.curDot, r: 4 })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ a("div", { className: l.yLabels, "aria-hidden": "true", children: u.h > 0 && [0, 1, 2, 3, 4].map((d) => /* @__PURE__ */ a("span", { className: l.yLabel, style: { top: v(4 - d) }, children: /* @__PURE__ */ a(yn, { text: e.formatTick(L.lo + d * L.step, L.step), reduced: o }) }, d)) }),
      /* @__PURE__ */ a(
        "div",
        {
          className: l.hit,
          tabIndex: 0,
          role: "slider",
          "aria-label": `Scrub ${e.label}`,
          "aria-orientation": "horizontal",
          "aria-valuemin": x[0],
          "aria-valuemax": b,
          "aria-valuenow": g,
          "aria-valuetext": K(g),
          style: { left: R, right: de, height: Math.max(0, N) },
          onPointerDown: W,
          onPointerMove: W,
          onPointerLeave: () => r(null),
          onPointerCancel: () => r(null),
          onFocus: (d) => {
            s === null && d.currentTarget.matches(":focus-visible") && r(b);
          },
          onBlur: () => r(null),
          onKeyDown: ae
        }
      ),
      s !== null && /* @__PURE__ */ a("div", { ref: $("pill"), className: l.pillAnchor, "aria-hidden": "true", children: /* @__PURE__ */ a("span", { className: l.pill, children: F(t, s, !0) }) })
    ] }),
    /* @__PURE__ */ a("div", { className: l.srOnly, children: /* @__PURE__ */ m("table", { id: C, children: [
      /* @__PURE__ */ m("caption", { children: [
        e.label,
        ", ",
        Pe(t, n),
        ", with the same day in the previous period"
      ] }),
      /* @__PURE__ */ a("thead", { children: /* @__PURE__ */ m("tr", { children: [
        /* @__PURE__ */ a("th", { scope: "col", children: "Date" }),
        /* @__PURE__ */ a("th", { scope: "col", children: e.label }),
        /* @__PURE__ */ a("th", { scope: "col", children: "Previous period" })
      ] }) }),
      /* @__PURE__ */ a("tbody", { children: x.map((d) => /* @__PURE__ */ m("tr", { children: [
        /* @__PURE__ */ a("th", { scope: "row", children: F(t, d, !0) }),
        /* @__PURE__ */ a("td", { children: e.format(_[d]) }),
        /* @__PURE__ */ a("td", { children: e.format(_[d - n.days]) })
      ] }, d)) })
    ] }) })
  ] });
}
const vn = [
  { id: "30d", label: "30D", days: 30, step: 1, span: "30 days" },
  { id: "90d", label: "90D", days: 90, step: 1, span: "90 days" },
  { id: "12m", label: "12M", days: 364, step: 7, span: "12 months" }
], Re = 16, _e = (t, e, n) => `${e.label}, last ${n.span}: ${Ie(e, ee(t, e, n))}, ${ie(t, e, n).words} vs ${ce(n, e)}`;
function ge({ metric: t, value: e }) {
  return e !== null ? /* @__PURE__ */ a(me, { children: t.format(e) }) : /* @__PURE__ */ m(me, { children: [
    /* @__PURE__ */ a("span", { "aria-hidden": "true", children: "—" }),
    /* @__PURE__ */ a("span", { className: l.srOnly, children: "no data" })
  ] });
}
function $n() {
  return /* @__PURE__ */ m("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ a("path", { d: "M7 7h10v10" }),
    /* @__PURE__ */ a("path", { d: "M7 17 17 7" })
  ] });
}
function Nn() {
  return /* @__PURE__ */ m("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ a("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ a("path", { d: "m6 6 12 12" })
  ] });
}
function Ue({ change: t, counter: e, reduced: n }) {
  return /* @__PURE__ */ m("span", { className: l.change, "data-tone": t.tone, "data-direction": t.direction, children: [
    t.direction !== "none" && /* @__PURE__ */ a("span", { className: l.arrow, "aria-hidden": "true", children: /* @__PURE__ */ a($n, {}) }),
    /* @__PURE__ */ a("span", { className: l.num, "aria-hidden": "true", children: e ? /* @__PURE__ */ a(Ze, { value: t.text, reduced: n }) : t.text }),
    /* @__PURE__ */ a("span", { className: l.srOnly, children: t.words })
  ] });
}
function Q({ active: t, children: e }) {
  return /* @__PURE__ */ a("span", { className: l.layers, children: e.map((n, s) => /* @__PURE__ */ a("span", { className: l.layer, "data-state": s === t ? "on" : "idle", "aria-hidden": s === t ? void 0 : !0, children: n }, s)) });
}
function Ln({ timeline: t, metric: e, range: n }) {
  const r = ot(t, n).map((i) => e.series[i]), o = Math.min(...r), h = Math.max(...r), p = (i) => 30 - (i - o) / (h - o || 1) * 28, w = r.length === 1 ? `M0 ${p(o)}H100` : r.map((i, u) => `${u ? "L" : "M"}${(u / (r.length - 1) * 100).toFixed(2)} ${p(i).toFixed(2)}`).join("");
  return /* @__PURE__ */ m("span", { className: l.spark, "aria-hidden": "true", children: [
    /* @__PURE__ */ a("svg", { viewBox: "0 0 100 32", preserveAspectRatio: "none", children: /* @__PURE__ */ a("path", { d: w }) }),
    /* @__PURE__ */ a("span", { className: l.sparkEnd, style: { top: `${p(r[r.length - 1]) / 32 * 100}%` } })
  ] });
}
function Rn({
  title: t,
  subtitle: e,
  metrics: n,
  endDate: s,
  ranges: r = vn,
  range: o,
  defaultRange: h,
  onRangeChange: p,
  className: w
}) {
  const i = Xe(), u = et(), [f, b] = G(!1), [L, x] = G(0), [C, I] = G(h ?? r[0].id), [M, T] = G(null), [_, g] = G(""), D = o ?? C, N = r.find((c) => c.id === D) ?? r[0], v = Math.max(0, Math.min(L, n.length - 1)), Y = n[v], ae = s.getTime(), W = n[0]?.series.length ?? 1, $ = Je(() => rt(new Date(ae), W), [ae, W]), K = A(null), d = A(null), k = A([]), q = A([]), z = A([]), U = A(null), xe = A(null), he = A(null), X = A(null);
  at(U, xe, '[role="tab"]', v, u);
  const ve = (c) => {
    !c || !K.current || (he.current = { from: c.getBoundingClientRect(), headerTop: K.current.getBoundingClientRect().top });
  }, ze = (c) => {
    ve(z.current[c]), x(c), T(null), b(!0), g(_e($, n[c], N));
  }, $e = () => {
    ve(d.current), T(null), b(!1), g(`Chart closed. ${n.length} metrics shown.`);
  }, Ne = (c) => {
    x(c), T(null), g(_e($, n[c], N));
  }, He = (c) => {
    const y = r.find((E) => E.id === c) ?? N;
    o === void 0 && I(c), p?.(c), T(null), g(_e($, Y, y));
  };
  O(() => {
    const c = he.current;
    if (he.current = null, !c) return;
    f ? U.current?.querySelectorAll('[role="tab"]')[v]?.focus({ preventScroll: !0 }) : q.current[v]?.focus({ preventScroll: !0 }), X.current?.ticker.stop(), X.current?.done();
    const y = f ? d.current : z.current[v], E = f ? null : k.current[v], S = K.current;
    if (!y || !S || u) return;
    const B = y.getBoundingClientRect(), Le = c.headerTop - S.getBoundingClientRect().top, { from: re } = c, ke = (ue) => {
      const J = 1 - ue, Ge = B.width + (re.width - B.width) * J, je = B.height + (re.height - B.height) * J, Ce = Ge / B.width, Ae = je / B.height;
      y.style.transform = `translate(${(re.left - B.left) * J}px, ${(re.top - B.top) * J}px) scale(${Ce}, ${Ae})`, y.style.borderRadius = `${Re / Ce}px / ${Re / Ae}px`, S.style.transform = Le ? `translateY(${Le * J}px)` : "";
    }, Me = () => {
      y.style.transform = "", y.style.borderRadius = "", S.style.transform = "", E?.removeAttribute("data-morphing"), X.current = null;
    }, oe = new P(0, { omega: V, eps: 5e-4 });
    oe.target = 1;
    const De = new ye((ue) => (oe.step(ue), ke(oe.x), oe.resting ? (Me(), !1) : !0));
    E?.setAttribute("data-morphing", ""), ke(0), De.kick(), X.current = { ticker: De, done: Me };
  }, [f]), O(() => () => X.current?.ticker.stop(), []);
  const Ke = (c) => {
    const y = We(c, v, n.length);
    y < 0 || (c.preventDefault(), Ne(y), U.current?.querySelectorAll('[role="tab"]')[y]?.focus());
  }, qe = (c) => {
    c.key === "Escape" && (c.preventDefault(), M !== null ? T(null) : $e());
  };
  return /* @__PURE__ */ m("section", { className: [l.root, w].filter(Boolean).join(" "), "aria-labelledby": `${i}-title`, children: [
    /* @__PURE__ */ m("header", { ref: K, className: l.header, children: [
      /* @__PURE__ */ a("h2", { id: `${i}-title`, children: t }),
      e && /* @__PURE__ */ a("p", { children: e })
    ] }),
    f && Y ? /* @__PURE__ */ m("div", { className: l.panel, onKeyDown: qe, children: [
      /* @__PURE__ */ a("div", { ref: d, className: l.surface, "aria-hidden": "true" }),
      /* @__PURE__ */ m("div", { className: l.panelBody, children: [
        /* @__PURE__ */ m("div", { ref: U, className: l.tabs, role: "tablist", "aria-label": "Metric", onKeyDown: Ke, children: [
          /* @__PURE__ */ a("span", { ref: xe, className: l.tabHighlight, "aria-hidden": "true" }),
          n.map((c, y) => /* @__PURE__ */ m(
            "button",
            {
              id: `${i}-tab-${c.id}`,
              type: "button",
              role: "tab",
              className: l.tab,
              "aria-selected": y === v,
              "aria-controls": `${i}-panel`,
              tabIndex: y === v ? 0 : -1,
              onClick: () => Ne(y),
              children: [
                /* @__PURE__ */ a("span", { children: c.tab }),
                /* @__PURE__ */ a("span", { className: l.tabValue, children: /* @__PURE__ */ a(ge, { metric: c, value: ee($, c, N) }) })
              ]
            },
            c.id
          ))
        ] }),
        /* @__PURE__ */ a("button", { type: "button", className: l.close, "aria-label": "Close chart", "aria-keyshortcuts": "Escape", onClick: $e, children: /* @__PURE__ */ a(Nn, {}) }),
        /* @__PURE__ */ m("div", { className: l.view, id: `${i}-panel`, role: "tabpanel", "aria-labelledby": `${i}-tab-${Y.id}`, children: [
          /* @__PURE__ */ m("div", { className: l.readout, children: [
            /* @__PURE__ */ m("div", { className: l.figures, children: [
              /* @__PURE__ */ a("h3", { className: l.panelLabel, children: /* @__PURE__ */ a(Q, { active: v, children: n.map((c) => c.label) }) }),
              /* @__PURE__ */ a("p", { className: l.panelValue, children: /* @__PURE__ */ a(Q, { active: v, children: n.map((c, y) => y === v && M !== null ? c.format(c.series[M]) : /* @__PURE__ */ a(ge, { metric: c, value: ee($, c, N) }, c.id)) }) }),
              /* @__PURE__ */ a("p", { className: l.panelChange, children: /* @__PURE__ */ a(Q, { active: v, children: n.map((c, y) => {
                const E = y === v && M !== null, S = E ? Ve(c, c.series[M], c.series[M - N.days]) : ie($, c, N);
                return /* @__PURE__ */ m(Qe, { children: [
                  /* @__PURE__ */ a(Ue, { change: S, counter: y === v && !E, reduced: u }),
                  /* @__PURE__ */ a("span", { className: l.muted, children: E ? `${F($, M)} vs ${F($, M - N.days)}` : `vs ${ce(N, c)}` })
                ] }, c.id);
              }) }) })
            ] }),
            /* @__PURE__ */ a("div", { children: /* @__PURE__ */ a(
              tt,
              {
                label: "Chart range",
                options: r.map((c) => ({ value: c.id, label: c.label })),
                value: N.id,
                onValueChange: He
              }
            ) })
          ] }),
          /* @__PURE__ */ m("p", { className: l.legend, "aria-hidden": "true", children: [
            /* @__PURE__ */ m("span", { className: l.key, children: [
              /* @__PURE__ */ a("span", { className: l.keyLine }),
              "This period"
            ] }),
            /* @__PURE__ */ m("span", { className: l.key, children: [
              /* @__PURE__ */ a("span", { className: l.keyDash }),
              "Previous period"
            ] }),
            /* @__PURE__ */ a("span", { className: l.window, children: /* @__PURE__ */ a(Q, { active: r.indexOf(N), children: r.map((c) => Pe($, c)) }) })
          ] }),
          /* @__PURE__ */ a(xn, { timeline: $, metric: Y, range: N, scrub: M, onScrub: T, reduced: u, id: i }),
          /* @__PURE__ */ a("p", { className: l.definition, children: /* @__PURE__ */ a(Q, { active: v, children: n.map((c) => c.definition) }) })
        ] })
      ] })
    ] }) : /* @__PURE__ */ a("ul", { className: l.grid, children: n.map((c, y) => {
      const E = ie($, c, N);
      return /* @__PURE__ */ a("li", { ref: (S) => {
        k.current[y] = S;
      }, className: l.cell, children: /* @__PURE__ */ m(
        "button",
        {
          ref: (S) => {
            q.current[y] = S;
          },
          type: "button",
          className: l.card,
          "aria-describedby": `${i}-opens`,
          onClick: () => ze(y),
          children: [
            /* @__PURE__ */ a("span", { ref: (S) => {
              z.current[y] = S;
            }, className: l.surface, "aria-hidden": "true" }),
            /* @__PURE__ */ m("span", { className: l.cardBody, children: [
              /* @__PURE__ */ a("span", { className: l.cardLabel, children: c.label }),
              /* @__PURE__ */ a("span", { className: l.cardValue, children: /* @__PURE__ */ a(ge, { metric: c, value: ee($, c, N) }) }),
              /* @__PURE__ */ m("span", { className: l.cardChange, children: [
                /* @__PURE__ */ a(Ue, { change: E, reduced: u }),
                /* @__PURE__ */ m("span", { className: l.muted, children: [
                  /* @__PURE__ */ a("span", { className: l.srOnly, children: "over " }),
                  N.span
                ] })
              ] }),
              /* @__PURE__ */ a(Ln, { timeline: $, metric: c, range: N })
            ] })
          ]
        }
      ) }, c.id);
    }) }),
    /* @__PURE__ */ a("span", { id: `${i}-opens`, hidden: !0, children: "Opens a chart of this metric" }),
    /* @__PURE__ */ a("p", { className: l.srOnly, "aria-live": "polite", children: _ })
  ] });
}
export {
  vn as DEFAULT_RANGES,
  Rn as MetricExplorer
};
