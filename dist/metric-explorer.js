import "./metric-explorer.css";
import "./pui-foundation.css";
import { jsxs as m, Fragment as mt, jsx as r } from "react/jsx-runtime";
import { g as Wt } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useRef as A, useLayoutEffect as O, useState as G, useId as Xt, useMemo as Jt, Fragment as Qt } from "react";
import { A as Zt } from "./chunks/animated-counter-BHkXhAFd.js";
import { S as P, T as yt } from "./chunks/spring-D7E6BJgv.js";
import { u as te } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as ee } from "./segmented-control.js";
import { isComposing as ne } from "@ui-sdk/core";
import { S as se } from "./chunks/swap-HkFMuNJ0.js";
const V = 17.5;
function re(e, t, n, s, a) {
  const o = A(null), h = A({ selected: s, reduced: a });
  if (h.current = { selected: s, reduced: a }, !o.current) {
    const i = new P(0, { omega: V, eps: 0.01 }), u = new P(0, { omega: V, eps: 0.01 }), f = new yt((b) => (i.step(b), u.step(b), p(), !(i.resting && u.resting)));
    o.current = { x: i, w: u, ticker: f, placed: !1 };
  }
  const p = () => {
    const i = t.current, u = o.current;
    i && (i.style.width = `${u.w.x}px`, i.style.transform = u.x.x ? `translateX(${u.x.x}px)` : "none");
  }, w = (i) => {
    const { selected: u, reduced: f } = h.current, b = e.current?.querySelectorAll(n)[u], L = o.current;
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
    const i = e.current;
    if (!i) return;
    const u = new ResizeObserver(() => w(!1));
    u.observe(i);
    for (const f of i.querySelectorAll(n)) u.observe(f);
    return () => {
      u.disconnect(), o.current?.ticker.stop();
    };
  }, [e, n]);
}
const Bt = 864e5, wt = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function ae(e, t) {
  const n = t - 1;
  return { first: Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()) - n * Bt, last: n };
}
const nt = (e, t) => new Date(e.first + t * Bt), Z = (e) => `${wt[e.getUTCMonth()]} ${e.getUTCDate()}`;
function F(e, t, n = !1) {
  const s = nt(e, t);
  return n ? `${Z(s)}, ${s.getUTCFullYear()}` : Z(s);
}
const st = (e, t) => e.last - t.days + 1;
function lt(e, t) {
  const n = st(e, t), s = [];
  for (let a = e.last; a >= n; a -= t.step) s.unshift(a);
  return s;
}
const oe = (e, t) => t.step === 1 ? lt(e, t) : [e.last - t.days, ...lt(e, t)];
function Pt(e, t) {
  const n = st(e, t), s = nt(e, n).getUTCFullYear() !== nt(e, e.last).getUTCFullYear();
  return `${F(e, n, s)} – ${F(e, e.last, s)}`;
}
const le = (e, t) => {
  const n = e.better ?? "up";
  return t !== "up" && t !== "down" || n === "neutral" ? "flat" : t === n ? "good" : "bad";
};
function Vt(e, t, n) {
  if (t === null || n === null) return { text: "—", words: "no comparison", tone: "flat", direction: "none" };
  if (e.change === "relative" && n === 0 && t !== 0) {
    const i = t > 0 ? "up" : "down";
    return { text: "New", words: `${i} from ${e.format(0)}`, tone: "flat", direction: i };
  }
  const s = e.change === "relative" ? n === 0 ? 0 : (t / n - 1) * 100 : t - n, a = Math.abs(s).toFixed(1), o = a === "0.0" ? "flat" : s > 0 ? "up" : "down", h = o === "up" ? "+" : o === "down" ? "−" : "", p = e.change === "relative" ? "%" : " pts", w = e.change === "relative" ? "%" : " points";
  return {
    text: `${h}${a}${p}`,
    words: o === "flat" ? "unchanged" : `${o} ${a}${w}`,
    tone: le(e, o),
    direction: o
  };
}
function bt(e, t, n) {
  const s = e.aggregate ?? "last";
  if (s === "last") return e.series[n];
  let a = 0, o = 0;
  for (let h = n - t.days + 1; h <= n; h++) {
    const p = s === "mean" ? e.weights?.[h] ?? 1 : 1;
    a += e.series[h] * p, o += p;
  }
  return s === "sum" ? a : o ? a / o : null;
}
const It = (e, t) => t === null ? "no data" : e.format(t), tt = (e, t, n) => bt(t, n, e.last), it = (e, t, n) => Vt(t, bt(t, n, e.last), bt(t, n, e.last - n.days)), ct = (e, t) => (t.aggregate ?? "last") === "last" ? `${e.span} ago` : `the previous ${e.span}`, ie = [1, 1.5, 2, 2.5, 3, 4, 5], pt = 5, ce = 0.03;
function Tt(e, t, n) {
  const s = t.series;
  let a = 1 / 0, o = -1 / 0;
  for (let i = st(e, n); i <= e.last; i++)
    for (const u of [s[i], s[i - n.days]])
      u < a && (a = u), u > o && (o = u);
  const h = (o - a) * ce || Math.abs(o) * 0.01 || 1;
  a = a >= 0 ? Math.max(0, a - h) : a - h, o += h;
  const p = (o - a) / (pt - 1), w = 10 ** Math.floor(Math.log10(p));
  for (const i of [w / 10, w, w * 10, w * 100])
    for (const u of ie) {
      const f = u * i, b = f / t.tickUnit;
      if (f < p - 1e-9 || Math.abs(b - Math.round(b)) > 1e-6 || b < 1) continue;
      const L = Math.floor(a / f + 1e-9) * f, x = L + f * (pt - 1);
      if (x >= o - 1e-9) return { lo: +L.toFixed(6), hi: +x.toFixed(6), step: f };
    }
  return { lo: a, hi: o, step: (o - a) / (pt - 1) };
}
const St = (e) => e.getUTCDate() === 1, j = {
  week: { days: 7, at: (e, t, n) => (n - t) % 7 === 0, label: Z },
  fortnight: { days: 14, at: (e, t, n) => (n - t) % 14 === 0, label: Z },
  half: { days: 365.25 / 24, at: (e) => e.getUTCDate() === 1 || e.getUTCDate() === 15, label: Z },
  month: { days: 365.25 / 12, at: St, label: (e) => wt[e.getUTCMonth()] },
  quarter: {
    days: 365.25 / 4,
    at: (e) => St(e) && e.getUTCMonth() % 3 === 0,
    label: (e) => `${wt[e.getUTCMonth()]} ${e.getUTCFullYear()}`
  }
}, de = [j.week, j.fortnight, j.half, j.month], he = [j.month, j.quarter], ue = 2;
function pe(e, t, n, s) {
  const a = st(e, t), o = n / (e.last - a);
  let h = e.last;
  for (; nt(e, h).getUTCDay() !== 1; ) h--;
  const p = t.step === 7 ? he : de;
  let w = [];
  for (const i of p) {
    w = [];
    for (let f = a; f <= e.last; f++) {
      const b = nt(e, f);
      i.at(b, f, h) && w.push({ index: f, label: i.label(b) });
    }
    const u = Math.max(0, ...w.map((f) => s(f.label)));
    if (i.days * o >= ue * u - 0.5) break;
  }
  return w;
}
const fe = "_root_7li9r_1", _e = "_header_7li9r_24", ge = "_grid_7li9r_49", me = "_cell_7li9r_64", we = "_card_7li9r_74", be = "_tab_7li9r_91", ye = "_close_7li9r_92", xe = "_hit_7li9r_93", ve = "_surface_7li9r_105", $e = "_cardBody_7li9r_133", Ne = "_cardLabel_7li9r_142", Le = "_cardValue_7li9r_146", ke = "_cardChange_7li9r_155", Me = "_spark_7li9r_164", De = "_sparkEnd_7li9r_187", Ce = "_change_7li9r_200", Ae = "_arrow_7li9r_219", Te = "_num_7li9r_239", Se = "_muted_7li9r_243", Ee = "_panel_7li9r_249", Oe = "_panelBody_7li9r_253", Fe = "_tabs_7li9r_261", Re = "_tabHighlight_7li9r_275", Ue = "_tabValue_7li9r_315", Be = "_view_7li9r_357", Pe = "_readout_7li9r_362", Ve = "_figures_7li9r_369", Ie = "_panelLabel_7li9r_375", Ye = "_panelValue_7li9r_383", ze = "_panelChange_7li9r_393", He = "_layer_7li9r_397", Ke = "_layers_7li9r_406", qe = "_legend_7li9r_433", Ge = "_key_7li9r_444", je = "_keyLine_7li9r_451", We = "_keyDash_7li9r_457", Xe = "_window_7li9r_462", Je = "_chart_7li9r_471", Qe = "_svg_7li9r_479", Ze = "_gridLine_7li9r_486", tn = "_baseline_7li9r_490", en = "_crossLine_7li9r_491", nn = "_axis_7li9r_495", sn = "_prevLine_7li9r_503", rn = "_curLine_7li9r_504", an = "_endDot_7li9r_521", on = "_curDot_7li9r_522", ln = "_prevDot_7li9r_528", cn = "_yLabels_7li9r_534", dn = "_yLabel_7li9r_534", hn = "_swap_7li9r_557", un = "_pillAnchor_7li9r_572", pn = "_pill_7li9r_572", fn = "_definition_7li9r_593", _n = "_srOnly_7li9r_599", l = {
  root: fe,
  header: _e,
  grid: ge,
  cell: me,
  card: we,
  tab: be,
  close: ye,
  hit: xe,
  surface: ve,
  cardBody: $e,
  cardLabel: Ne,
  cardValue: Le,
  cardChange: ke,
  spark: Me,
  sparkEnd: De,
  change: Ce,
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
  curLine: rn,
  endDot: an,
  curDot: on,
  prevDot: ln,
  yLabels: cn,
  yLabel: dn,
  swap: hn,
  pillAnchor: un,
  pill: pn,
  definition: fn,
  srOnly: _n
}, R = 52, dt = 6, et = 8, Yt = 28, Et = 48, gn = 4, mn = 12, wn = 0.15, Ot = "http://www.w3.org/2000/svg", H = (e, t, n) => Math.min(n, Math.max(t, e));
function ft(e, t) {
  const n = H(t, 0, e.length - 1), s = Math.floor(n), a = Math.min(e.length - 1, s + 1);
  return e[s] + (e[a] - e[s]) * (n - s);
}
function Ft(e, t, n) {
  const s = n - 7 * Math.floor((n - t) / 7), a = Math.max(0, s - 7);
  return s === a ? e[a] : e[a] + (e[Math.min(n, s)] - e[a]) * H((t - a) / (s - a), 0, 1);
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
  ticker = new yt((t) => this.frame(t));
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
      const s = document.createElementNS(Ot, "text");
      s.setAttribute("class", l.axis), s.style.opacity = "0", s.textContent = t, this.el.axis.append(s), n = s.getComputedTextLength(), s.remove(), n > 0 && this.widths.set(t, n);
    }
    return n ?? t.length * 7;
  };
  /** Ticks for the target window at this width; ticks that stay keep their element. */
  setTicks(t) {
    const n = this.el.axis;
    if (!n || !this.view || !this.w) return;
    const s = pe(this.view.timeline, this.view.range, this.w - dt - R, this.measure), a = new Set(s.map((o) => o.index));
    for (const [o, h] of this.labels)
      a.has(o) ? h.target = 1 : t ? h.target = 0 : (h.el.remove(), this.labels.delete(o));
    for (const o of s) {
      const h = this.labels.get(o.index);
      if (h) {
        h.el.textContent !== o.label && (h.el.textContent = o.label);
        continue;
      }
      const p = document.createElementNS(Ot, "text");
      p.setAttribute("class", l.axis), p.setAttribute("text-anchor", "middle"), p.textContent = o.label, this.labels.set(o.index, { el: p, presence: t ? 0 : 1, target: 1 });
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
    for (const a of n) a.step(t);
    let s = !1;
    for (const [a, o] of this.labels) {
      const h = t / wn;
      o.presence = o.target ? Math.min(1, o.presence + h) : Math.max(0, o.presence - h), o.presence !== o.target ? s = !0 : o.target || (o.el.remove(), this.labels.delete(a));
    }
    return this.draw(), s || !n.every((a) => a.resting);
  }
  draw() {
    const { w: t, h: n, el: s } = this;
    if (!t || !n || !this.view) return;
    const a = t - dt, o = n - Yt, h = this.start.x, p = this.view.timeline.last, w = (_) => R + (_ - h) / (p - h) * (a - R), i = (_, g, D) => et + (1 - (_ - g) / (D - g)) * (o - et), u = this.mix.x, f = u < 1 ? this.from : null, b = this.smooth.x, L = (_, g) => b <= 0 ? ft(_, g) : b >= 1 ? Ft(_, g, p) : ft(_, g) + (Ft(_, g, p) - ft(_, g)) * b, x = (_) => {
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
    s.cur?.setAttribute("d", M), s.prev?.setAttribute("d", T), s.end && (s.end.setAttribute("cx", String(a)), s.end.setAttribute("cy", String(x(p))));
    for (const [_, g] of this.labels) {
      const D = w(_), N = Math.min(D - R, a - D), v = H((N - gn) / mn, 0, 1);
      g.el.setAttribute("y", String(n - 8)), g.el.style.transform = `translateX(${D}px)`, g.el.style.opacity = String(+(v * g.presence).toFixed(4));
    }
    if (this.scrub !== null) {
      const _ = this.scrub, g = w(_), D = String(Math.round(g) + 0.5);
      s.cross?.setAttribute("x1", D), s.cross?.setAttribute("x2", D), s.cross?.setAttribute("y1", String(et)), s.cross?.setAttribute("y2", String(o)), s.curDot?.setAttribute("cx", String(g)), s.curDot?.setAttribute("cy", String(x(_))), s.prevDot?.setAttribute("cx", String(g)), s.prevDot?.setAttribute("cy", String(x(_ - C))), s.pill && (s.pill.style.top = `${o + 5}px`, s.pill.style.transform = `translateX(${H(g, R + Et, a - Et)}px)`);
    }
  }
  /** The scrub point under a pointer, snapped to the range's daily or weekly points. */
  pointAt(t, n, s) {
    const a = this.start.x, o = a + H(t, 0, 1) * (n.last - a), h = lt(n, s)[0];
    return H(h + s.step * Math.round((o - h) / s.step), h, n.last);
  }
}
function yn({ text: e, reduced: t }) {
  return /* @__PURE__ */ r(
    se,
    {
      swapKey: e,
      reduced: t,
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
      children: e
    }
  );
}
function xn({ timeline: e, metric: t, range: n, scrub: s, onScrub: a, reduced: o, id: h }) {
  const p = A(null), w = A(null);
  w.current || (w.current = new bn());
  const i = w.current, [u, f] = G({ w: 0, h: 0 }), b = e.last, L = Tt(e, t, n), x = lt(e, n), C = `${h}-table`, I = it(e, t, n), M = t.aggregate ?? "last", T = M === "last" ? `${I.words[0].toUpperCase()}${I.words.slice(1)} vs ${ct(n, t)}` : `${M === "sum" ? "In total" : "On average"} ${It(t, tt(e, t, n))}, ${I.words} vs ${ct(n, t)}`, _ = t.series, g = s ?? b, D = u.w - dt, N = u.h - Yt, v = (d) => Math.round(et + d * (N - et) / 4) + 0.5;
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
    i.setView({ timeline: e, series: t.series, domain: Tt(e, t, n), range: n });
  }, [i, e, t, n]), O(() => {
    i.scrub = s, i.draw();
  });
  const Y = (d) => {
    const k = x.indexOf(g);
    return x[H((k < 0 ? x.length - 1 : k) + d, 0, x.length - 1)];
  }, rt = (d) => {
    if (ne(d)) return;
    let k = null;
    if (d.key === "ArrowRight") k = Y(1);
    else if (d.key === "ArrowLeft") k = Y(-1);
    else if (d.key === "Home") k = x[0];
    else if (d.key === "End") k = b;
    else if (d.key === "Escape" && s !== null) {
      d.preventDefault(), d.stopPropagation(), a(null);
      return;
    }
    k !== null && (d.preventDefault(), a(k));
  }, W = (d) => {
    const k = d.currentTarget.getBoundingClientRect();
    a(i.pointAt((d.clientX - k.left) / k.width, e, n));
  }, $ = (d) => (k) => {
    i.el[d] = k;
  }, K = (d) => `${F(e, d, !0)}: ${t.format(_[d])}. ${F(e, d - n.days, !0)}: ${t.format(_[d - n.days])}`;
  return /* @__PURE__ */ m(mt, { children: [
    /* @__PURE__ */ m("div", { ref: p, className: l.chart, children: [
      /* @__PURE__ */ m(
        "svg",
        {
          className: l.svg,
          width: u.w,
          height: u.h,
          viewBox: `0 0 ${u.w} ${u.h}`,
          role: "img",
          "aria-label": `Line chart of ${t.label} over the last ${n.span}, from ${t.format(_[x[0]])} on ${F(e, x[0], !0)} to ${t.format(_[b])} today. ${T}. A dashed line shows the previous ${n.span}.`,
          "aria-describedby": C,
          children: [
            /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ r("clipPath", { id: `${C}-clip`, children: /* @__PURE__ */ r("rect", { x: R - 3, y: 0, width: Math.max(0, u.w - R), height: u.h }) }) }),
            /* @__PURE__ */ m("g", { "aria-hidden": "true", children: [
              u.w > 0 && [0, 1, 2, 3, 4].map((d) => /* @__PURE__ */ r(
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
              /* @__PURE__ */ r("g", { ref: $("axis") }),
              /* @__PURE__ */ m("g", { clipPath: `url(#${C}-clip)`, children: [
                /* @__PURE__ */ r("path", { ref: $("prev"), className: l.prevLine }),
                /* @__PURE__ */ r("path", { ref: $("cur"), className: l.curLine })
              ] }),
              s === null ? /* @__PURE__ */ r("circle", { ref: $("end"), className: l.endDot, r: 3.5 }) : /* @__PURE__ */ m("g", { children: [
                /* @__PURE__ */ r("line", { ref: $("cross"), className: l.crossLine }),
                /* @__PURE__ */ r("circle", { ref: $("prevDot"), className: l.prevDot, r: 3 }),
                /* @__PURE__ */ r("circle", { ref: $("curDot"), className: l.curDot, r: 4 })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ r("div", { className: l.yLabels, "aria-hidden": "true", children: u.h > 0 && [0, 1, 2, 3, 4].map((d) => /* @__PURE__ */ r("span", { className: l.yLabel, style: { top: v(4 - d) }, children: /* @__PURE__ */ r(yn, { text: t.formatTick(L.lo + d * L.step, L.step), reduced: o }) }, d)) }),
      /* @__PURE__ */ r(
        "div",
        {
          className: l.hit,
          tabIndex: 0,
          role: "slider",
          "aria-label": `Scrub ${t.label}`,
          "aria-orientation": "horizontal",
          "aria-valuemin": x[0],
          "aria-valuemax": b,
          "aria-valuenow": g,
          "aria-valuetext": K(g),
          style: { left: R, right: dt, height: Math.max(0, N) },
          onPointerDown: W,
          onPointerMove: W,
          onPointerLeave: () => a(null),
          onPointerCancel: () => a(null),
          onFocus: (d) => {
            s === null && d.currentTarget.matches(":focus-visible") && a(b);
          },
          onBlur: () => a(null),
          onKeyDown: rt
        }
      ),
      s !== null && /* @__PURE__ */ r("div", { ref: $("pill"), className: l.pillAnchor, "aria-hidden": "true", children: /* @__PURE__ */ r("span", { className: l.pill, children: F(e, s, !0) }) })
    ] }),
    /* @__PURE__ */ r("div", { className: l.srOnly, children: /* @__PURE__ */ m("table", { id: C, children: [
      /* @__PURE__ */ m("caption", { children: [
        t.label,
        ", ",
        Pt(e, n),
        ", with the same day in the previous period"
      ] }),
      /* @__PURE__ */ r("thead", { children: /* @__PURE__ */ m("tr", { children: [
        /* @__PURE__ */ r("th", { scope: "col", children: "Date" }),
        /* @__PURE__ */ r("th", { scope: "col", children: t.label }),
        /* @__PURE__ */ r("th", { scope: "col", children: "Previous period" })
      ] }) }),
      /* @__PURE__ */ r("tbody", { children: x.map((d) => /* @__PURE__ */ m("tr", { children: [
        /* @__PURE__ */ r("th", { scope: "row", children: F(e, d, !0) }),
        /* @__PURE__ */ r("td", { children: t.format(_[d]) }),
        /* @__PURE__ */ r("td", { children: t.format(_[d - n.days]) })
      ] }, d)) })
    ] }) })
  ] });
}
const vn = [
  { id: "30d", label: "30D", days: 30, step: 1, span: "30 days" },
  { id: "90d", label: "90D", days: 90, step: 1, span: "90 days" },
  { id: "12m", label: "12M", days: 364, step: 7, span: "12 months" }
], Rt = 16, _t = (e, t, n) => `${t.label}, last ${n.span}: ${It(t, tt(e, t, n))}, ${it(e, t, n).words} vs ${ct(n, t)}`;
function gt({ metric: e, value: t }) {
  return t !== null ? /* @__PURE__ */ r(mt, { children: e.format(t) }) : /* @__PURE__ */ m(mt, { children: [
    /* @__PURE__ */ r("span", { "aria-hidden": "true", children: "—" }),
    /* @__PURE__ */ r("span", { className: l.srOnly, children: "no data" })
  ] });
}
function $n() {
  return /* @__PURE__ */ m("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ r("path", { d: "M7 7h10v10" }),
    /* @__PURE__ */ r("path", { d: "M7 17 17 7" })
  ] });
}
function Nn() {
  return /* @__PURE__ */ m("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ r("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ r("path", { d: "m6 6 12 12" })
  ] });
}
function Ut({ change: e, counter: t, reduced: n }) {
  return /* @__PURE__ */ m("span", { className: l.change, "data-tone": e.tone, "data-direction": e.direction, children: [
    e.direction !== "none" && /* @__PURE__ */ r("span", { className: l.arrow, "aria-hidden": "true", children: /* @__PURE__ */ r($n, {}) }),
    /* @__PURE__ */ r("span", { className: l.num, "aria-hidden": "true", children: t ? /* @__PURE__ */ r(Zt, { value: e.text, reduced: n }) : e.text }),
    /* @__PURE__ */ r("span", { className: l.srOnly, children: e.words })
  ] });
}
function Q({ active: e, children: t }) {
  return /* @__PURE__ */ r("span", { className: l.layers, children: t.map((n, s) => /* @__PURE__ */ r("span", { className: l.layer, "data-state": s === e ? "on" : "idle", "aria-hidden": s === e ? void 0 : !0, children: n }, s)) });
}
function Ln({ timeline: e, metric: t, range: n }) {
  const a = oe(e, n).map((i) => t.series[i]), o = Math.min(...a), h = Math.max(...a), p = (i) => 30 - (i - o) / (h - o || 1) * 28, w = a.map((i, u) => `${u ? "L" : "M"}${(u / (a.length - 1) * 100).toFixed(2)} ${p(i).toFixed(2)}`).join("");
  return /* @__PURE__ */ m("span", { className: l.spark, "aria-hidden": "true", children: [
    /* @__PURE__ */ r("svg", { viewBox: "0 0 100 32", preserveAspectRatio: "none", children: /* @__PURE__ */ r("path", { d: w }) }),
    /* @__PURE__ */ r("span", { className: l.sparkEnd, style: { top: `${p(a[a.length - 1]) / 32 * 100}%` } })
  ] });
}
function Rn({
  title: e,
  subtitle: t,
  metrics: n,
  endDate: s,
  ranges: a = vn,
  range: o,
  defaultRange: h,
  onRangeChange: p,
  className: w
}) {
  const i = Xt(), u = te(), [f, b] = G(!1), [L, x] = G(0), [C, I] = G(h ?? a[0].id), [M, T] = G(null), [_, g] = G(""), D = o ?? C, N = a.find((c) => c.id === D) ?? a[0], v = Math.max(0, Math.min(L, n.length - 1)), Y = n[v], rt = s.getTime(), W = n[0]?.series.length ?? 1, $ = Jt(() => ae(new Date(rt), W), [rt, W]), K = A(null), d = A(null), k = A([]), q = A([]), z = A([]), U = A(null), xt = A(null), ht = A(null), X = A(null);
  re(U, xt, '[role="tab"]', v, u);
  const vt = (c) => {
    !c || !K.current || (ht.current = { from: c.getBoundingClientRect(), headerTop: K.current.getBoundingClientRect().top });
  }, zt = (c) => {
    vt(z.current[c]), x(c), T(null), b(!0), g(_t($, n[c], N));
  }, $t = () => {
    vt(d.current), T(null), b(!1), g(`Chart closed. ${n.length} metrics shown.`);
  }, Nt = (c) => {
    x(c), T(null), g(_t($, n[c], N));
  }, Ht = (c) => {
    const y = a.find((E) => E.id === c) ?? N;
    o === void 0 && I(c), p?.(c), T(null), g(_t($, Y, y));
  };
  O(() => {
    const c = ht.current;
    if (ht.current = null, !c) return;
    f ? U.current?.querySelectorAll('[role="tab"]')[v]?.focus({ preventScroll: !0 }) : q.current[v]?.focus({ preventScroll: !0 }), X.current?.ticker.stop(), X.current?.done();
    const y = f ? d.current : z.current[v], E = f ? null : k.current[v], S = K.current;
    if (!y || !S || u) return;
    const B = y.getBoundingClientRect(), Lt = c.headerTop - S.getBoundingClientRect().top, { from: at } = c, kt = (ut) => {
      const J = 1 - ut, Gt = B.width + (at.width - B.width) * J, jt = B.height + (at.height - B.height) * J, Ct = Gt / B.width, At = jt / B.height;
      y.style.transform = `translate(${(at.left - B.left) * J}px, ${(at.top - B.top) * J}px) scale(${Ct}, ${At})`, y.style.borderRadius = `${Rt / Ct}px / ${Rt / At}px`, S.style.transform = Lt ? `translateY(${Lt * J}px)` : "";
    }, Mt = () => {
      y.style.transform = "", y.style.borderRadius = "", S.style.transform = "", E?.removeAttribute("data-morphing"), X.current = null;
    }, ot = new P(0, { omega: V, eps: 5e-4 });
    ot.target = 1;
    const Dt = new yt((ut) => (ot.step(ut), kt(ot.x), ot.resting ? (Mt(), !1) : !0));
    E?.setAttribute("data-morphing", ""), kt(0), Dt.kick(), X.current = { ticker: Dt, done: Mt };
  }, [f]), O(() => () => X.current?.ticker.stop(), []);
  const Kt = (c) => {
    const y = Wt(c, v, n.length);
    y < 0 || (c.preventDefault(), Nt(y), U.current?.querySelectorAll('[role="tab"]')[y]?.focus());
  }, qt = (c) => {
    c.key === "Escape" && (c.preventDefault(), M !== null ? T(null) : $t());
  };
  return /* @__PURE__ */ m("section", { className: [l.root, w].filter(Boolean).join(" "), "aria-labelledby": `${i}-title`, children: [
    /* @__PURE__ */ m("header", { ref: K, className: l.header, children: [
      /* @__PURE__ */ r("h2", { id: `${i}-title`, children: e }),
      t && /* @__PURE__ */ r("p", { children: t })
    ] }),
    f && Y ? /* @__PURE__ */ m("div", { className: l.panel, onKeyDown: qt, children: [
      /* @__PURE__ */ r("div", { ref: d, className: l.surface, "aria-hidden": "true" }),
      /* @__PURE__ */ m("div", { className: l.panelBody, children: [
        /* @__PURE__ */ m("div", { ref: U, className: l.tabs, role: "tablist", "aria-label": "Metric", onKeyDown: Kt, children: [
          /* @__PURE__ */ r("span", { ref: xt, className: l.tabHighlight, "aria-hidden": "true" }),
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
              onClick: () => Nt(y),
              children: [
                /* @__PURE__ */ r("span", { children: c.tab }),
                /* @__PURE__ */ r("span", { className: l.tabValue, children: /* @__PURE__ */ r(gt, { metric: c, value: tt($, c, N) }) })
              ]
            },
            c.id
          ))
        ] }),
        /* @__PURE__ */ r("button", { type: "button", className: l.close, "aria-label": "Close chart", "aria-keyshortcuts": "Escape", onClick: $t, children: /* @__PURE__ */ r(Nn, {}) }),
        /* @__PURE__ */ m("div", { className: l.view, id: `${i}-panel`, role: "tabpanel", "aria-labelledby": `${i}-tab-${Y.id}`, children: [
          /* @__PURE__ */ m("div", { className: l.readout, children: [
            /* @__PURE__ */ m("div", { className: l.figures, children: [
              /* @__PURE__ */ r("h3", { className: l.panelLabel, children: /* @__PURE__ */ r(Q, { active: v, children: n.map((c) => c.label) }) }),
              /* @__PURE__ */ r("p", { className: l.panelValue, children: /* @__PURE__ */ r(Q, { active: v, children: n.map((c, y) => y === v && M !== null ? c.format(c.series[M]) : /* @__PURE__ */ r(gt, { metric: c, value: tt($, c, N) }, c.id)) }) }),
              /* @__PURE__ */ r("p", { className: l.panelChange, children: /* @__PURE__ */ r(Q, { active: v, children: n.map((c, y) => {
                const E = y === v && M !== null, S = E ? Vt(c, c.series[M], c.series[M - N.days]) : it($, c, N);
                return /* @__PURE__ */ m(Qt, { children: [
                  /* @__PURE__ */ r(Ut, { change: S, counter: y === v && !E, reduced: u }),
                  /* @__PURE__ */ r("span", { className: l.muted, children: E ? `${F($, M)} vs ${F($, M - N.days)}` : `vs ${ct(N, c)}` })
                ] }, c.id);
              }) }) })
            ] }),
            /* @__PURE__ */ r("div", { children: /* @__PURE__ */ r(
              ee,
              {
                label: "Chart range",
                options: a.map((c) => ({ value: c.id, label: c.label })),
                value: N.id,
                onValueChange: Ht
              }
            ) })
          ] }),
          /* @__PURE__ */ m("p", { className: l.legend, "aria-hidden": "true", children: [
            /* @__PURE__ */ m("span", { className: l.key, children: [
              /* @__PURE__ */ r("span", { className: l.keyLine }),
              "This period"
            ] }),
            /* @__PURE__ */ m("span", { className: l.key, children: [
              /* @__PURE__ */ r("span", { className: l.keyDash }),
              "Previous period"
            ] }),
            /* @__PURE__ */ r("span", { className: l.window, children: /* @__PURE__ */ r(Q, { active: a.indexOf(N), children: a.map((c) => Pt($, c)) }) })
          ] }),
          /* @__PURE__ */ r(xn, { timeline: $, metric: Y, range: N, scrub: M, onScrub: T, reduced: u, id: i }),
          /* @__PURE__ */ r("p", { className: l.definition, children: /* @__PURE__ */ r(Q, { active: v, children: n.map((c) => c.definition) }) })
        ] })
      ] })
    ] }) : /* @__PURE__ */ r("ul", { className: l.grid, children: n.map((c, y) => {
      const E = it($, c, N);
      return /* @__PURE__ */ r("li", { ref: (S) => {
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
          onClick: () => zt(y),
          children: [
            /* @__PURE__ */ r("span", { ref: (S) => {
              z.current[y] = S;
            }, className: l.surface, "aria-hidden": "true" }),
            /* @__PURE__ */ m("span", { className: l.cardBody, children: [
              /* @__PURE__ */ r("span", { className: l.cardLabel, children: c.label }),
              /* @__PURE__ */ r("span", { className: l.cardValue, children: /* @__PURE__ */ r(gt, { metric: c, value: tt($, c, N) }) }),
              /* @__PURE__ */ m("span", { className: l.cardChange, children: [
                /* @__PURE__ */ r(Ut, { change: E, reduced: u }),
                /* @__PURE__ */ m("span", { className: l.muted, children: [
                  /* @__PURE__ */ r("span", { className: l.srOnly, children: "over " }),
                  N.span
                ] })
              ] }),
              /* @__PURE__ */ r(Ln, { timeline: $, metric: c, range: N })
            ] })
          ]
        }
      ) }, c.id);
    }) }),
    /* @__PURE__ */ r("span", { id: `${i}-opens`, hidden: !0, children: "Opens a chart of this metric" }),
    /* @__PURE__ */ r("p", { className: l.srOnly, "aria-live": "polite", children: _ })
  ] });
}
export {
  vn as DEFAULT_RANGES,
  Rn as MetricExplorer
};
