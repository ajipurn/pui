import "./metric-explorer.css";
import "./pui-foundation.css";
import { jsxs as _, Fragment as Yt, jsx as a } from "react/jsx-runtime";
import { g as Ht } from "./chunks/keyboard-CWo-RCLL.js";
/* empty css                               */
import { useRef as M, useLayoutEffect as S, useState as H, useId as Kt, useMemo as Gt, Fragment as jt } from "react";
import { A as Wt } from "./chunks/animated-counter-BHkXhAFd.js";
import { S as R, T as mt } from "./chunks/spring-D7E6BJgv.js";
import { u as Xt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Jt } from "./segmented-control.js";
import { isComposing as Qt } from "@ui-sdk/core";
import { S as Zt } from "./chunks/swap-HkFMuNJ0.js";
const U = 17.5;
function te(t, e, s, n, r) {
  const o = M(null), u = M({ selected: n, reduced: r });
  if (u.current = { selected: n, reduced: r }, !o.current) {
    const d = new R(0, { omega: U, eps: 0.01 }), h = new R(0, { omega: U, eps: 0.01 }), p = new mt((w) => (d.step(w), h.step(w), m(), !(d.resting && h.resting)));
    o.current = { x: d, w: h, ticker: p, placed: !1 };
  }
  const m = () => {
    const d = e.current, h = o.current;
    d && (d.style.width = `${h.w.x}px`, d.style.transform = h.x.x ? `translateX(${h.x.x}px)` : "none");
  }, b = (d) => {
    const { selected: h, reduced: p } = u.current, w = t.current?.querySelectorAll(s)[h], $ = o.current;
    if (!w) return;
    const x = w.offsetLeft, D = w.offsetWidth;
    if (!d || p || !$.placed) {
      $.x.snap(x), $.w.snap(D), $.placed = !0, $.ticker.stop(), m();
      return;
    }
    $.x.target = x, $.w.target = D, $.ticker.kick();
  };
  S(() => {
    b(!0);
  }), S(() => {
    const d = t.current;
    if (!d) return;
    const h = new ResizeObserver(() => b(!1));
    h.observe(d);
    for (const p of d.querySelectorAll(s)) h.observe(p);
    return () => {
      h.disconnect(), o.current?.ticker.stop();
    };
  }, [t, s]);
}
const St = 864e5, ft = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function ee(t, e) {
  const s = e - 1;
  return { first: Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()) - s * St, last: s };
}
const Z = (t, e) => new Date(t.first + e * St), J = (t) => `${ft[t.getUTCMonth()]} ${t.getUTCDate()}`;
function E(t, e, s = !1) {
  const n = Z(t, e);
  return s ? `${J(n)}, ${n.getUTCFullYear()}` : J(n);
}
const tt = (t, e) => t.last - e.days + 1;
function rt(t, e) {
  const s = tt(t, e), n = [];
  for (let r = t.last; r >= s; r -= e.step) n.unshift(r);
  return n;
}
const se = (t, e) => e.step === 1 ? rt(t, e) : [t.last - e.days, ...rt(t, e)];
function Et(t, e) {
  const s = tt(t, e), n = Z(t, s).getUTCFullYear() !== Z(t, t.last).getUTCFullYear();
  return `${E(t, s, n)} – ${E(t, t.last, n)}`;
}
function Ft(t, e, s) {
  const n = t.change === "relative" ? (e / s - 1) * 100 : e - s, r = Math.abs(n).toFixed(1), o = r === "0.0" ? "flat" : n > 0 ? "good" : "bad", u = o === "good" ? "+" : o === "bad" ? "−" : "", m = t.change === "relative" ? "%" : " pts", b = t.change === "relative" ? "%" : " points";
  return {
    text: `${u}${r}${m}`,
    words: o === "flat" ? "unchanged" : `${o === "good" ? "up" : "down"} ${r}${b}`,
    tone: o
  };
}
const ot = (t, e, s) => Ft(e, e.series[t.last], e.series[t.last - s.days]), _t = (t) => `${t.span} ago`, ne = [1, 1.5, 2, 2.5, 3, 4, 5], ht = 5, ae = 0.03;
function qt(t, e, s) {
  const n = e.series;
  let r = 1 / 0, o = -1 / 0;
  for (let d = tt(t, s); d <= t.last; d++)
    for (const h of [n[d], n[d - s.days]])
      h < r && (r = h), h > o && (o = h);
  const u = (o - r) * ae || Math.abs(o) * 0.01 || 1;
  r -= u, o += u;
  const m = (o - r) / (ht - 1), b = 10 ** Math.floor(Math.log10(m));
  for (const d of [b / 10, b, b * 10, b * 100])
    for (const h of ne) {
      const p = h * d, w = p / e.tickUnit;
      if (p < m - 1e-9 || Math.abs(w - Math.round(w)) > 1e-6 || w < 1) continue;
      const $ = Math.floor(r / p + 1e-9) * p, x = $ + p * (ht - 1);
      if (x >= o - 1e-9) return { lo: +$.toFixed(6), hi: +x.toFixed(6), step: p };
    }
  return { lo: r, hi: o, step: (o - r) / (ht - 1) };
}
const kt = (t) => t.getUTCDate() === 1, K = {
  week: { days: 7, at: (t, e, s) => (s - e) % 7 === 0, label: J },
  fortnight: { days: 14, at: (t, e, s) => (s - e) % 14 === 0, label: J },
  half: { days: 365.25 / 24, at: (t) => t.getUTCDate() === 1 || t.getUTCDate() === 15, label: J },
  month: { days: 365.25 / 12, at: kt, label: (t) => ft[t.getUTCMonth()] },
  quarter: {
    days: 365.25 / 4,
    at: (t) => kt(t) && t.getUTCMonth() % 3 === 0,
    label: (t) => `${ft[t.getUTCMonth()]} ${t.getUTCFullYear()}`
  }
}, re = [K.week, K.fortnight, K.half, K.month], oe = [K.month, K.quarter], le = 2;
function ie(t, e, s, n) {
  const r = tt(t, e), o = s / (t.last - r);
  let u = t.last;
  for (; Z(t, u).getUTCDay() !== 1; ) u--;
  const m = e.step === 7 ? oe : re;
  let b = [];
  for (const d of m) {
    b = [];
    for (let p = r; p <= t.last; p++) {
      const w = Z(t, p);
      d.at(w, p, u) && b.push({ index: p, label: d.label(w) });
    }
    const h = Math.max(0, ...b.map((p) => n(p.label)));
    if (d.days * o >= le * h - 0.5) break;
  }
  return b;
}
const ce = "_root_156zq_1", de = "_header_156zq_24", he = "_grid_156zq_49", ue = "_cell_156zq_64", pe = "_card_156zq_74", fe = "_tab_156zq_91", me = "_close_156zq_92", _e = "_hit_156zq_93", ge = "_surface_156zq_105", be = "_cardBody_156zq_133", we = "_cardLabel_156zq_142", ye = "_cardValue_156zq_146", xe = "_cardChange_156zq_155", ve = "_spark_156zq_164", $e = "_sparkEnd_156zq_187", ze = "_change_156zq_200", Le = "_arrow_156zq_219", Ne = "_num_156zq_238", qe = "_muted_156zq_242", ke = "_panel_156zq_248", De = "_panelBody_156zq_252", Me = "_tabs_156zq_260", Ce = "_tabHighlight_156zq_274", Ae = "_tabValue_156zq_314", Te = "_view_156zq_356", Se = "_readout_156zq_361", Ee = "_figures_156zq_368", Fe = "_panelLabel_156zq_374", Oe = "_panelValue_156zq_382", Re = "_panelChange_156zq_392", Ue = "_layer_156zq_396", Be = "_layers_156zq_405", Pe = "_legend_156zq_432", Ve = "_key_156zq_443", Ie = "_keyLine_156zq_450", Ye = "_keyDash_156zq_456", He = "_window_156zq_461", Ke = "_chart_156zq_470", Ge = "_svg_156zq_478", je = "_gridLine_156zq_485", We = "_baseline_156zq_489", Xe = "_crossLine_156zq_490", Je = "_axis_156zq_494", Qe = "_prevLine_156zq_502", Ze = "_curLine_156zq_503", ts = "_endDot_156zq_520", es = "_curDot_156zq_521", ss = "_prevDot_156zq_527", ns = "_yLabels_156zq_533", as = "_yLabel_156zq_533", rs = "_swap_156zq_556", os = "_pillAnchor_156zq_571", ls = "_pill_156zq_571", is = "_definition_156zq_592", cs = "_srOnly_156zq_598", i = {
  root: ce,
  header: de,
  grid: he,
  cell: ue,
  card: pe,
  tab: fe,
  close: me,
  hit: _e,
  surface: ge,
  cardBody: be,
  cardLabel: we,
  cardValue: ye,
  cardChange: xe,
  spark: ve,
  sparkEnd: $e,
  change: ze,
  arrow: Le,
  num: Ne,
  muted: qe,
  panel: ke,
  panelBody: De,
  tabs: Me,
  tabHighlight: Ce,
  tabValue: Ae,
  view: Te,
  readout: Se,
  figures: Ee,
  panelLabel: Fe,
  panelValue: Oe,
  panelChange: Re,
  layer: Ue,
  layers: Be,
  legend: Pe,
  key: Ve,
  keyLine: Ie,
  keyDash: Ye,
  window: He,
  chart: Ke,
  svg: Ge,
  gridLine: je,
  baseline: We,
  crossLine: Xe,
  axis: Je,
  prevLine: Qe,
  curLine: Ze,
  endDot: ts,
  curDot: es,
  prevDot: ss,
  yLabels: ns,
  yLabel: as,
  swap: rs,
  pillAnchor: os,
  pill: ls,
  definition: is,
  srOnly: cs
}, F = 52, lt = 6, Q = 8, Ot = 28, Dt = 48, ds = 4, hs = 12, us = 0.15, Mt = "http://www.w3.org/2000/svg", V = (t, e, s) => Math.min(s, Math.max(e, t));
function ut(t, e) {
  const s = V(e, 0, t.length - 1), n = Math.floor(s), r = Math.min(t.length - 1, n + 1);
  return t[n] + (t[r] - t[n]) * (s - n);
}
function Ct(t, e, s) {
  const n = s - 7 * Math.floor((s - e) / 7), r = Math.max(0, n - 7);
  return n === r ? t[r] : t[r] + (t[Math.min(s, n)] - t[r]) * V((e - r) / (n - r), 0, 1);
}
class ps {
  w = 0;
  h = 0;
  reduced = !1;
  scrub = null;
  start = new R(0, { omega: U, eps: 5e-4 });
  lo = new R(0, { omega: U, eps: 1e-6 });
  hi = new R(0, { omega: U, eps: 1e-6 });
  /** Progress of a metric morph: the line blends from the old metric's pixels to the new one's. */
  mix = new R(1, { omega: U, eps: 5e-4 });
  /** 0 draws every day, 1 draws straight between weekly points, as the 12-month view does. */
  smooth = new R(0, { omega: U, eps: 5e-4 });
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
  ticker = new mt((e) => this.frame(e));
  setView(e) {
    const s = this.view;
    this.view = e;
    const n = !!s && !this.reduced;
    !s || e.series !== s.series ? (this.from = n ? { series: this.series, lo: this.lo.x, hi: this.hi.x } : null, this.series = e.series, this.lo.snap(e.domain.lo), this.hi.snap(e.domain.hi), this.mix.snap(n ? 0 : 1), this.mix.target = 1) : (this.lo.target = e.domain.lo, this.hi.target = e.domain.hi), this.start.target = tt(e.timeline, e.range), this.smooth.target = e.range.step === 7 ? 1 : 0, n || (this.start.snap(), this.lo.snap(), this.hi.snap(), this.mix.snap(1), this.smooth.snap()), this.setTicks(n), this.draw(), n && this.ticker.kick();
  }
  widths = /* @__PURE__ */ new Map();
  measure = (e) => {
    let s = this.widths.get(e);
    if (s === void 0 && this.el.axis) {
      const n = document.createElementNS(Mt, "text");
      n.setAttribute("class", i.axis), n.style.opacity = "0", n.textContent = e, this.el.axis.append(n), s = n.getComputedTextLength(), n.remove(), s > 0 && this.widths.set(e, s);
    }
    return s ?? e.length * 7;
  };
  /** Ticks for the target window at this width; ticks that stay keep their element. */
  setTicks(e) {
    const s = this.el.axis;
    if (!s || !this.view || !this.w) return;
    const n = ie(this.view.timeline, this.view.range, this.w - lt - F, this.measure), r = new Set(n.map((o) => o.index));
    for (const [o, u] of this.labels)
      r.has(o) ? u.target = 1 : e ? u.target = 0 : (u.el.remove(), this.labels.delete(o));
    for (const o of n) {
      const u = this.labels.get(o.index);
      if (u) {
        u.el.textContent !== o.label && (u.el.textContent = o.label);
        continue;
      }
      const m = document.createElementNS(Mt, "text");
      m.setAttribute("class", i.axis), m.setAttribute("text-anchor", "middle"), m.textContent = o.label, this.labels.set(o.index, { el: m, presence: e ? 0 : 1, target: 1 });
    }
    for (const [, o] of [...this.labels].sort((u, m) => u[0] - m[0])) s.append(o.el);
  }
  resize(e, s) {
    const n = !this.w;
    this.w = e, this.h = s, this.setTicks(!n && !this.reduced), this.draw(), n || this.ticker.kick();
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
    const s = [this.start, this.lo, this.hi, this.mix, this.smooth];
    for (const r of s) r.step(e);
    let n = !1;
    for (const [r, o] of this.labels) {
      const u = e / us;
      o.presence = o.target ? Math.min(1, o.presence + u) : Math.max(0, o.presence - u), o.presence !== o.target ? n = !0 : o.target || (o.el.remove(), this.labels.delete(r));
    }
    return this.draw(), n || !s.every((r) => r.resting);
  }
  draw() {
    const { w: e, h: s, el: n } = this;
    if (!e || !s || !this.view) return;
    const r = e - lt, o = s - Ot, u = this.start.x, m = this.view.timeline.last, b = (g) => F + (g - u) / (m - u) * (r - F), d = (g, f, q) => Q + (1 - (g - f) / (q - f)) * (o - Q), h = this.mix.x, p = h < 1 ? this.from : null, w = this.smooth.x, $ = (g, f) => w <= 0 ? ut(g, f) : w >= 1 ? Ct(g, f, m) : ut(g, f) + (Ct(g, f, m) - ut(g, f)) * w, x = (g) => {
      const f = d($(this.series, g), this.lo.x, this.hi.x);
      if (!p) return f;
      const q = d($(p.series, g), p.lo, p.hi);
      return q + (f - q) * h;
    }, D = m - u + 1, G = Math.max(Math.ceil(D), Math.floor(u) - 1);
    let z = "", k = "";
    for (let g = G; g <= m; g++) {
      const f = b(g).toFixed(1);
      z += `${z ? "L" : "M"}${f} ${x(g).toFixed(1)}`, k += `${k ? "L" : "M"}${f} ${x(g - D).toFixed(1)}`;
    }
    n.cur?.setAttribute("d", z), n.prev?.setAttribute("d", k), n.end && (n.end.setAttribute("cx", String(r)), n.end.setAttribute("cy", String(x(m))));
    for (const [g, f] of this.labels) {
      const q = b(g), N = Math.min(q - F, r - q), L = V((N - ds) / hs, 0, 1);
      f.el.setAttribute("y", String(s - 8)), f.el.style.transform = `translateX(${q}px)`, f.el.style.opacity = String(+(L * f.presence).toFixed(4));
    }
    if (this.scrub !== null) {
      const g = this.scrub, f = b(g), q = String(Math.round(f) + 0.5);
      n.cross?.setAttribute("x1", q), n.cross?.setAttribute("x2", q), n.cross?.setAttribute("y1", String(Q)), n.cross?.setAttribute("y2", String(o)), n.curDot?.setAttribute("cx", String(f)), n.curDot?.setAttribute("cy", String(x(g))), n.prevDot?.setAttribute("cx", String(f)), n.prevDot?.setAttribute("cy", String(x(g - D))), n.pill && (n.pill.style.top = `${o + 5}px`, n.pill.style.transform = `translateX(${V(f, F + Dt, r - Dt)}px)`);
    }
  }
  /** The scrub point under a pointer, snapped to the range's daily or weekly points. */
  pointAt(e, s, n) {
    const r = this.start.x, o = r + V(e, 0, 1) * (s.last - r), u = rt(s, n)[0];
    return V(u + n.step * Math.round((o - u) / n.step), u, s.last);
  }
}
function fs({ text: t, reduced: e }) {
  return /* @__PURE__ */ a(
    Zt,
    {
      swapKey: t,
      reduced: e,
      className: i.swap,
      onEnter: (s) => s.animate(
        [
          { opacity: 0, filter: "blur(4px)", transform: "translateY(0.3em)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" }
        ],
        { duration: 220, delay: 120, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" }
      ),
      onExit: (s) => s.animate(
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
function ms({ timeline: t, metric: e, range: s, scrub: n, onScrub: r, reduced: o, id: u }) {
  const m = M(null), b = M(null);
  b.current || (b.current = new ps());
  const d = b.current, [h, p] = H({ w: 0, h: 0 }), w = t.last, $ = qt(t, e, s), x = rt(t, s), D = `${u}-table`, G = ot(t, e, s), z = e.series, k = n ?? w, g = h.w - lt, f = h.h - Ot, q = (l) => Math.round(Q + l * (f - Q) / 4) + 0.5;
  S(() => {
    const l = m.current, v = new ResizeObserver(() => {
      const P = Math.round(l.clientWidth), I = Math.round(l.clientHeight);
      p((Y) => Y.w === P && Y.h === I ? Y : { w: P, h: I }), d.resize(P, I);
    });
    return v.observe(l), () => {
      v.disconnect(), d.stop();
    };
  }, [d]), S(() => d.setReduced(o), [d, o]), S(() => {
    let l = !0;
    return document.fonts?.ready.then(() => l && d.refit()), () => {
      l = !1;
    };
  }, [d]), S(() => {
    d.setView({ timeline: t, series: e.series, domain: qt(t, e, s), range: s });
  }, [d, t, e, s]), S(() => {
    d.scrub = n, d.draw();
  });
  const N = (l) => {
    const v = x.indexOf(k);
    return x[V((v < 0 ? x.length - 1 : v) + l, 0, x.length - 1)];
  }, L = (l) => {
    if (Qt(l)) return;
    let v = null;
    if (l.key === "ArrowRight") v = N(1);
    else if (l.key === "ArrowLeft") v = N(-1);
    else if (l.key === "Home") v = x[0];
    else if (l.key === "End") v = w;
    else if (l.key === "Escape" && n !== null) {
      l.preventDefault(), l.stopPropagation(), r(null);
      return;
    }
    v !== null && (l.preventDefault(), r(v));
  }, B = (l) => {
    const v = l.currentTarget.getBoundingClientRect();
    r(d.pointAt((l.clientX - v.left) / v.width, t, s));
  }, A = (l) => (v) => {
    d.el[l] = v;
  }, et = (l) => `${E(t, l, !0)}: ${e.format(z[l])}. ${E(t, l - s.days, !0)}: ${e.format(z[l - s.days])}`;
  return /* @__PURE__ */ _(Yt, { children: [
    /* @__PURE__ */ _("div", { ref: m, className: i.chart, children: [
      /* @__PURE__ */ _(
        "svg",
        {
          className: i.svg,
          width: h.w,
          height: h.h,
          viewBox: `0 0 ${h.w} ${h.h}`,
          role: "img",
          "aria-label": `Line chart of ${e.label} over the last ${s.span}, from ${e.format(z[x[0]])} on ${E(t, x[0], !0)} to ${e.format(z[w])} today, ${G.words} from ${_t(s)}. A dashed line shows the previous ${s.span}.`,
          "aria-describedby": D,
          children: [
            /* @__PURE__ */ a("defs", { children: /* @__PURE__ */ a("clipPath", { id: `${D}-clip`, children: /* @__PURE__ */ a("rect", { x: F - 3, y: 0, width: Math.max(0, h.w - F), height: h.h }) }) }),
            /* @__PURE__ */ _("g", { "aria-hidden": "true", children: [
              h.w > 0 && [0, 1, 2, 3, 4].map((l) => /* @__PURE__ */ a(
                "line",
                {
                  className: l === 4 ? i.baseline : i.gridLine,
                  x1: F,
                  x2: g,
                  y1: q(l),
                  y2: q(l)
                },
                l
              )),
              /* @__PURE__ */ a("g", { ref: A("axis") }),
              /* @__PURE__ */ _("g", { clipPath: `url(#${D}-clip)`, children: [
                /* @__PURE__ */ a("path", { ref: A("prev"), className: i.prevLine }),
                /* @__PURE__ */ a("path", { ref: A("cur"), className: i.curLine })
              ] }),
              n === null ? /* @__PURE__ */ a("circle", { ref: A("end"), className: i.endDot, r: 3.5 }) : /* @__PURE__ */ _("g", { children: [
                /* @__PURE__ */ a("line", { ref: A("cross"), className: i.crossLine }),
                /* @__PURE__ */ a("circle", { ref: A("prevDot"), className: i.prevDot, r: 3 }),
                /* @__PURE__ */ a("circle", { ref: A("curDot"), className: i.curDot, r: 4 })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ a("div", { className: i.yLabels, "aria-hidden": "true", children: h.h > 0 && [0, 1, 2, 3, 4].map((l) => /* @__PURE__ */ a("span", { className: i.yLabel, style: { top: q(4 - l) }, children: /* @__PURE__ */ a(fs, { text: e.formatTick($.lo + l * $.step, $.step), reduced: o }) }, l)) }),
      /* @__PURE__ */ a(
        "div",
        {
          className: i.hit,
          tabIndex: 0,
          role: "slider",
          "aria-label": `Scrub ${e.label}`,
          "aria-orientation": "horizontal",
          "aria-valuemin": x[0],
          "aria-valuemax": w,
          "aria-valuenow": k,
          "aria-valuetext": et(k),
          style: { left: F, right: lt, height: Math.max(0, f) },
          onPointerDown: B,
          onPointerMove: B,
          onPointerLeave: () => r(null),
          onPointerCancel: () => r(null),
          onFocus: (l) => {
            n === null && l.currentTarget.matches(":focus-visible") && r(w);
          },
          onBlur: () => r(null),
          onKeyDown: L
        }
      ),
      n !== null && /* @__PURE__ */ a("div", { ref: A("pill"), className: i.pillAnchor, "aria-hidden": "true", children: /* @__PURE__ */ a("span", { className: i.pill, children: E(t, n, !0) }) })
    ] }),
    /* @__PURE__ */ a("div", { className: i.srOnly, children: /* @__PURE__ */ _("table", { id: D, children: [
      /* @__PURE__ */ _("caption", { children: [
        e.label,
        ", ",
        Et(t, s),
        ", with the same day in the previous period"
      ] }),
      /* @__PURE__ */ a("thead", { children: /* @__PURE__ */ _("tr", { children: [
        /* @__PURE__ */ a("th", { scope: "col", children: "Date" }),
        /* @__PURE__ */ a("th", { scope: "col", children: e.label }),
        /* @__PURE__ */ a("th", { scope: "col", children: "Previous period" })
      ] }) }),
      /* @__PURE__ */ a("tbody", { children: x.map((l) => /* @__PURE__ */ _("tr", { children: [
        /* @__PURE__ */ a("th", { scope: "row", children: E(t, l, !0) }),
        /* @__PURE__ */ a("td", { children: e.format(z[l]) }),
        /* @__PURE__ */ a("td", { children: e.format(z[l - s.days]) })
      ] }, l)) })
    ] }) })
  ] });
}
const _s = [
  { id: "30d", label: "30D", days: 30, step: 1, span: "30 days" },
  { id: "90d", label: "90D", days: 90, step: 1, span: "90 days" },
  { id: "12m", label: "12M", days: 364, step: 7, span: "12 months" }
], At = 16, pt = (t, e, s) => `${e.label}, last ${s.span}: ${e.format(e.series[t.last])}, ${ot(t, e, s).words} from ${_t(s)}`;
function gs() {
  return /* @__PURE__ */ _("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ a("path", { d: "M7 7h10v10" }),
    /* @__PURE__ */ a("path", { d: "M7 17 17 7" })
  ] });
}
function bs() {
  return /* @__PURE__ */ _("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ a("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ a("path", { d: "m6 6 12 12" })
  ] });
}
function Tt({ change: t, counter: e, reduced: s }) {
  return /* @__PURE__ */ _("span", { className: i.change, "data-tone": t.tone, children: [
    /* @__PURE__ */ a("span", { className: i.arrow, "aria-hidden": "true", children: /* @__PURE__ */ a(gs, {}) }),
    /* @__PURE__ */ a("span", { className: i.num, children: e ? /* @__PURE__ */ a(Wt, { value: t.text, reduced: s }) : t.text })
  ] });
}
function X({ active: t, children: e }) {
  return /* @__PURE__ */ a("span", { className: i.layers, children: e.map((s, n) => /* @__PURE__ */ a("span", { className: i.layer, "data-state": n === t ? "on" : "idle", "aria-hidden": n === t ? void 0 : !0, children: s }, n)) });
}
function ws({ timeline: t, metric: e, range: s }) {
  const r = se(t, s).map((d) => e.series[d]), o = Math.min(...r), u = Math.max(...r), m = (d) => 30 - (d - o) / (u - o || 1) * 28, b = r.map((d, h) => `${h ? "L" : "M"}${(h / (r.length - 1) * 100).toFixed(2)} ${m(d).toFixed(2)}`).join("");
  return /* @__PURE__ */ _("span", { className: i.spark, "aria-hidden": "true", children: [
    /* @__PURE__ */ a("svg", { viewBox: "0 0 100 32", preserveAspectRatio: "none", children: /* @__PURE__ */ a("path", { d: b }) }),
    /* @__PURE__ */ a("span", { className: i.sparkEnd, style: { top: `${m(r[r.length - 1]) / 32 * 100}%` } })
  ] });
}
function Ms({
  title: t,
  subtitle: e,
  metrics: s,
  endDate: n,
  ranges: r = _s,
  range: o,
  defaultRange: u,
  onRangeChange: m,
  className: b
}) {
  const d = Kt(), h = Xt(), [p, w] = H(!1), [$, x] = H(0), [D, G] = H(u ?? r[0].id), [z, k] = H(null), [g, f] = H(""), q = o ?? D, N = r.find((c) => c.id === q) ?? r[0], L = Math.max(0, Math.min($, s.length - 1)), B = s[L], A = n.getTime(), et = s[0]?.series.length ?? 1, l = Gt(() => ee(new Date(A), et), [A, et]), v = M(null), P = M(null), I = M([]), Y = M([]), it = M([]), st = M(null), gt = M(null), ct = M(null), j = M(null);
  te(st, gt, '[role="tab"]', L, h);
  const bt = (c) => {
    !c || !v.current || (ct.current = { from: c.getBoundingClientRect(), headerTop: v.current.getBoundingClientRect().top });
  }, Rt = (c) => {
    bt(it.current[c]), x(c), k(null), w(!0), f(pt(l, s[c], N));
  }, wt = () => {
    bt(P.current), k(null), w(!1), f(`Chart closed. ${s.length} metrics shown.`);
  }, yt = (c) => {
    x(c), k(null), f(pt(l, s[c], N));
  }, Ut = (c) => {
    const y = r.find((T) => T.id === c) ?? N;
    o === void 0 && G(c), m?.(c), k(null), f(pt(l, B, y));
  };
  S(() => {
    const c = ct.current;
    if (ct.current = null, !c) return;
    p ? st.current?.querySelectorAll('[role="tab"]')[L]?.focus({ preventScroll: !0 }) : Y.current[L]?.focus({ preventScroll: !0 }), j.current?.ticker.stop(), j.current?.done();
    const y = p ? P.current : it.current[L], T = p ? null : I.current[L], C = v.current;
    if (!y || !C || h) return;
    const O = y.getBoundingClientRect(), xt = c.headerTop - C.getBoundingClientRect().top, { from: nt } = c, vt = (dt) => {
      const W = 1 - dt, Vt = O.width + (nt.width - O.width) * W, It = O.height + (nt.height - O.height) * W, Lt = Vt / O.width, Nt = It / O.height;
      y.style.transform = `translate(${(nt.left - O.left) * W}px, ${(nt.top - O.top) * W}px) scale(${Lt}, ${Nt})`, y.style.borderRadius = `${At / Lt}px / ${At / Nt}px`, C.style.transform = xt ? `translateY(${xt * W}px)` : "";
    }, $t = () => {
      y.style.transform = "", y.style.borderRadius = "", C.style.transform = "", T?.removeAttribute("data-morphing"), j.current = null;
    }, at = new R(0, { omega: U, eps: 5e-4 });
    at.target = 1;
    const zt = new mt((dt) => (at.step(dt), vt(at.x), at.resting ? ($t(), !1) : !0));
    T?.setAttribute("data-morphing", ""), vt(0), zt.kick(), j.current = { ticker: zt, done: $t };
  }, [p]), S(() => () => j.current?.ticker.stop(), []);
  const Bt = (c) => {
    const y = Ht(c, L, s.length);
    y < 0 || (c.preventDefault(), yt(y), st.current?.querySelectorAll('[role="tab"]')[y]?.focus());
  }, Pt = (c) => {
    c.key === "Escape" && (c.preventDefault(), z !== null ? k(null) : wt());
  };
  return /* @__PURE__ */ _("section", { className: [i.root, b].filter(Boolean).join(" "), "aria-labelledby": `${d}-title`, children: [
    /* @__PURE__ */ _("header", { ref: v, className: i.header, children: [
      /* @__PURE__ */ a("h2", { id: `${d}-title`, children: t }),
      e && /* @__PURE__ */ a("p", { children: e })
    ] }),
    p && B ? /* @__PURE__ */ _("div", { className: i.panel, onKeyDown: Pt, children: [
      /* @__PURE__ */ a("div", { ref: P, className: i.surface, "aria-hidden": "true" }),
      /* @__PURE__ */ _("div", { className: i.panelBody, children: [
        /* @__PURE__ */ _("div", { ref: st, className: i.tabs, role: "tablist", "aria-label": "Metric", onKeyDown: Bt, children: [
          /* @__PURE__ */ a("span", { ref: gt, className: i.tabHighlight, "aria-hidden": "true" }),
          s.map((c, y) => /* @__PURE__ */ _(
            "button",
            {
              id: `${d}-tab-${c.id}`,
              type: "button",
              role: "tab",
              className: i.tab,
              "aria-selected": y === L,
              "aria-controls": `${d}-panel`,
              tabIndex: y === L ? 0 : -1,
              onClick: () => yt(y),
              children: [
                /* @__PURE__ */ a("span", { children: c.tab }),
                /* @__PURE__ */ a("span", { className: i.tabValue, children: c.format(c.series[l.last]) })
              ]
            },
            c.id
          ))
        ] }),
        /* @__PURE__ */ a("button", { type: "button", className: i.close, "aria-label": "Close chart", "aria-keyshortcuts": "Escape", onClick: wt, children: /* @__PURE__ */ a(bs, {}) }),
        /* @__PURE__ */ _("div", { className: i.view, id: `${d}-panel`, role: "tabpanel", "aria-labelledby": `${d}-tab-${B.id}`, children: [
          /* @__PURE__ */ _("div", { className: i.readout, children: [
            /* @__PURE__ */ _("div", { className: i.figures, children: [
              /* @__PURE__ */ a("h3", { className: i.panelLabel, children: /* @__PURE__ */ a(X, { active: L, children: s.map((c) => c.label) }) }),
              /* @__PURE__ */ a("p", { className: i.panelValue, children: /* @__PURE__ */ a(X, { active: L, children: s.map((c, y) => c.format(c.series[y === L && z !== null ? z : l.last])) }) }),
              /* @__PURE__ */ a("p", { className: i.panelChange, children: /* @__PURE__ */ a(X, { active: L, children: s.map((c, y) => {
                const T = y === L && z !== null, C = T ? Ft(c, c.series[z], c.series[z - N.days]) : ot(l, c, N);
                return /* @__PURE__ */ _(jt, { children: [
                  /* @__PURE__ */ a(Tt, { change: C, counter: y === L && !T, reduced: h }),
                  /* @__PURE__ */ a("span", { className: i.muted, children: T ? `${E(l, z)} vs ${E(l, z - N.days)}` : `vs ${_t(N)}` })
                ] }, c.id);
              }) }) })
            ] }),
            /* @__PURE__ */ a("div", { children: /* @__PURE__ */ a(
              Jt,
              {
                label: "Chart range",
                options: r.map((c) => ({ value: c.id, label: c.label })),
                value: N.id,
                onValueChange: Ut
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
            /* @__PURE__ */ a("span", { className: i.window, children: /* @__PURE__ */ a(X, { active: r.indexOf(N), children: r.map((c) => Et(l, c)) }) })
          ] }),
          /* @__PURE__ */ a(ms, { timeline: l, metric: B, range: N, scrub: z, onScrub: k, reduced: h, id: d }),
          /* @__PURE__ */ a("p", { className: i.definition, children: /* @__PURE__ */ a(X, { active: L, children: s.map((c) => c.definition) }) })
        ] })
      ] })
    ] }) : /* @__PURE__ */ a("ul", { className: i.grid, children: s.map((c, y) => {
      const T = ot(l, c, N);
      return /* @__PURE__ */ a("li", { ref: (C) => {
        I.current[y] = C;
      }, className: i.cell, children: /* @__PURE__ */ _(
        "button",
        {
          ref: (C) => {
            Y.current[y] = C;
          },
          type: "button",
          className: i.card,
          "aria-label": `${c.label}: ${c.format(c.series[l.last])}, ${T.words} over ${N.span}. Open chart`,
          onClick: () => Rt(y),
          children: [
            /* @__PURE__ */ a("span", { ref: (C) => {
              it.current[y] = C;
            }, className: i.surface, "aria-hidden": "true" }),
            /* @__PURE__ */ _("span", { className: i.cardBody, children: [
              /* @__PURE__ */ a("span", { className: i.cardLabel, children: c.label }),
              /* @__PURE__ */ a("span", { className: i.cardValue, children: c.format(c.series[l.last]) }),
              /* @__PURE__ */ _("span", { className: i.cardChange, children: [
                /* @__PURE__ */ a(Tt, { change: T, reduced: h }),
                /* @__PURE__ */ a("span", { className: i.muted, children: N.span })
              ] }),
              /* @__PURE__ */ a(ws, { timeline: l, metric: c, range: N })
            ] })
          ]
        }
      ) }, c.id);
    }) }),
    /* @__PURE__ */ a("p", { className: i.srOnly, "aria-live": "polite", children: g })
  ] });
}
export {
  _s as DEFAULT_RANGES,
  Ms as MetricExplorer
};
