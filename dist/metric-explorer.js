import "./metric-explorer.css";
import { jsxs as _, Fragment as zt, jsx as r } from "react/jsx-runtime";
import { useRef as C, useLayoutEffect as E, useState as H, useId as Ht, useMemo as Kt, Fragment as Gt } from "react";
import { A as jt } from "./chunks/animated-counter-DY0HqEAo.js";
import { S as U, T as gt } from "./chunks/spring-D7E6BJgv.js";
import { u as Wt } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { SegmentedControl as Xt } from "./segmented-control.js";
import { S as Jt } from "./chunks/swap-BqmEHyVP.js";
const B = 17.5;
function Qt(t, e, s, n, a) {
  const l = C(null), u = C({ selected: n, reduced: a });
  if (u.current = { selected: n, reduced: a }, !l.current) {
    const d = new U(0, { omega: B, eps: 0.01 }), h = new U(0, { omega: B, eps: 0.01 }), p = new gt((w) => (d.step(w), h.step(w), g(), !(d.resting && h.resting)));
    l.current = { x: d, w: h, ticker: p, placed: !1 };
  }
  const g = () => {
    const d = e.current, h = l.current;
    d && (d.style.width = `${h.w.x}px`, d.style.transform = h.x.x ? `translateX(${h.x.x}px)` : "none");
  }, y = (d) => {
    const { selected: h, reduced: p } = u.current, w = t.current?.querySelectorAll(s)[h], L = l.current;
    if (!w) return;
    const x = w.offsetLeft, A = w.offsetWidth;
    if (!d || p || !L.placed) {
      L.x.snap(x), L.w.snap(A), L.placed = !0, L.ticker.stop(), g();
      return;
    }
    L.x.target = x, L.w.target = A, L.ticker.kick();
  };
  E(() => {
    y(!0);
  }), E(() => {
    const d = t.current;
    if (!d) return;
    const h = new ResizeObserver(() => y(!1));
    h.observe(d);
    for (const p of d.querySelectorAll(s)) h.observe(p);
    return () => {
      h.disconnect(), l.current?.ticker.stop();
    };
  }, [t, s]);
}
const Et = 864e5, ft = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Zt(t, e) {
  const s = e - 1;
  return { first: Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()) - s * Et, last: s };
}
const Z = (t, e) => new Date(t.first + e * Et), J = (t) => `${ft[t.getUTCMonth()]} ${t.getUTCDate()}`;
function R(t, e, s = !1) {
  const n = Z(t, e);
  return s ? `${J(n)}, ${n.getUTCFullYear()}` : J(n);
}
const tt = (t, e) => t.last - e.days + 1;
function at(t, e) {
  const s = tt(t, e), n = [];
  for (let a = t.last; a >= s; a -= e.step) n.unshift(a);
  return n;
}
const te = (t, e) => e.step === 1 ? at(t, e) : [t.last - e.days, ...at(t, e)];
function Rt(t, e) {
  const s = tt(t, e), n = Z(t, s).getUTCFullYear() !== Z(t, t.last).getUTCFullYear();
  return `${R(t, s, n)} – ${R(t, t.last, n)}`;
}
function Ft(t, e, s) {
  const n = t.change === "relative" ? (e / s - 1) * 100 : e - s, a = Math.abs(n).toFixed(1), l = a === "0.0" ? "flat" : n > 0 ? "good" : "bad", u = l === "good" ? "+" : l === "bad" ? "−" : "", g = t.change === "relative" ? "%" : " pts", y = t.change === "relative" ? "%" : " points";
  return {
    text: `${u}${a}${g}`,
    words: l === "flat" ? "unchanged" : `${l === "good" ? "up" : "down"} ${a}${y}`,
    tone: l
  };
}
const ot = (t, e, s) => Ft(e, e.series[t.last], e.series[t.last - s.days]), _t = (t) => `${t.span} ago`, ee = [1, 1.5, 2, 2.5, 3, 4, 5], ht = 5, se = 0.03;
function qt(t, e, s) {
  const n = e.series;
  let a = 1 / 0, l = -1 / 0;
  for (let d = tt(t, s); d <= t.last; d++)
    for (const h of [n[d], n[d - s.days]])
      h < a && (a = h), h > l && (l = h);
  const u = (l - a) * se || Math.abs(l) * 0.01 || 1;
  a -= u, l += u;
  const g = (l - a) / (ht - 1), y = 10 ** Math.floor(Math.log10(g));
  for (const d of [y / 10, y, y * 10, y * 100])
    for (const h of ee) {
      const p = h * d, w = p / e.tickUnit;
      if (p < g - 1e-9 || Math.abs(w - Math.round(w)) > 1e-6 || w < 1) continue;
      const L = Math.floor(a / p + 1e-9) * p, x = L + p * (ht - 1);
      if (x >= l - 1e-9) return { lo: +L.toFixed(6), hi: +x.toFixed(6), step: p };
    }
  return { lo: a, hi: l, step: (l - a) / (ht - 1) };
}
const Dt = (t) => t.getUTCDate() === 1, K = {
  week: { days: 7, at: (t, e, s) => (s - e) % 7 === 0, label: J },
  fortnight: { days: 14, at: (t, e, s) => (s - e) % 14 === 0, label: J },
  half: { days: 365.25 / 24, at: (t) => t.getUTCDate() === 1 || t.getUTCDate() === 15, label: J },
  month: { days: 365.25 / 12, at: Dt, label: (t) => ft[t.getUTCMonth()] },
  quarter: {
    days: 365.25 / 4,
    at: (t) => Dt(t) && t.getUTCMonth() % 3 === 0,
    label: (t) => `${ft[t.getUTCMonth()]} ${t.getUTCFullYear()}`
  }
}, ne = [K.week, K.fortnight, K.half, K.month], re = [K.month, K.quarter], ae = 2;
function oe(t, e, s, n) {
  const a = tt(t, e), l = s / (t.last - a);
  let u = t.last;
  for (; Z(t, u).getUTCDay() !== 1; ) u--;
  const g = e.step === 7 ? re : ne;
  let y = [];
  for (const d of g) {
    y = [];
    for (let p = a; p <= t.last; p++) {
      const w = Z(t, p);
      d.at(w, p, u) && y.push({ index: p, label: d.label(w) });
    }
    const h = Math.max(0, ...y.map((p) => n(p.label)));
    if (d.days * l >= ae * h - 0.5) break;
  }
  return y;
}
const le = "_root_11qrg_1", ie = "_header_11qrg_44", ce = "_grid_11qrg_70", de = "_cell_11qrg_85", he = "_card_11qrg_95", ue = "_tab_11qrg_112", pe = "_close_11qrg_113", fe = "_hit_11qrg_114", ge = "_surface_11qrg_126", _e = "_cardBody_11qrg_142", me = "_cardLabel_11qrg_151", be = "_cardValue_11qrg_155", ye = "_cardChange_11qrg_164", we = "_spark_11qrg_173", xe = "_sparkEnd_11qrg_196", ve = "_change_11qrg_208", $e = "_arrow_11qrg_227", Le = "_num_11qrg_246", ke = "_muted_11qrg_250", Ne = "_panel_11qrg_256", qe = "_panelBody_11qrg_260", De = "_tabs_11qrg_268", Me = "_tabHighlight_11qrg_282", Ae = "_tabValue_11qrg_322", Ce = "_view_11qrg_363", Te = "_readout_11qrg_368", Se = "_figures_11qrg_375", Ee = "_panelLabel_11qrg_381", Re = "_panelValue_11qrg_391", Fe = "_panelChange_11qrg_401", Oe = "_layer_11qrg_405", Ue = "_layers_11qrg_414", Be = "_legend_11qrg_441", Pe = "_key_11qrg_452", Ve = "_keyLine_11qrg_459", Ie = "_keyDash_11qrg_465", Ye = "_window_11qrg_470", ze = "_chart_11qrg_479", He = "_svg_11qrg_487", Ke = "_gridLine_11qrg_494", Ge = "_baseline_11qrg_498", je = "_crossLine_11qrg_499", We = "_axis_11qrg_503", Xe = "_prevLine_11qrg_511", Je = "_curLine_11qrg_512", Qe = "_endDot_11qrg_529", Ze = "_curDot_11qrg_530", ts = "_prevDot_11qrg_536", es = "_yLabels_11qrg_542", ss = "_yLabel_11qrg_542", ns = "_swap_11qrg_565", rs = "_pillAnchor_11qrg_580", as = "_pill_11qrg_580", os = "_definition_11qrg_601", ls = "_srOnly_11qrg_607", c = {
  root: le,
  header: ie,
  grid: ce,
  cell: de,
  card: he,
  tab: ue,
  close: pe,
  hit: fe,
  surface: ge,
  cardBody: _e,
  cardLabel: me,
  cardValue: be,
  cardChange: ye,
  spark: we,
  sparkEnd: xe,
  change: ve,
  arrow: $e,
  num: Le,
  muted: ke,
  panel: Ne,
  panelBody: qe,
  tabs: De,
  tabHighlight: Me,
  tabValue: Ae,
  view: Ce,
  readout: Te,
  figures: Se,
  panelLabel: Ee,
  panelValue: Re,
  panelChange: Fe,
  layer: Oe,
  layers: Ue,
  legend: Be,
  key: Pe,
  keyLine: Ve,
  keyDash: Ie,
  window: Ye,
  chart: ze,
  svg: He,
  gridLine: Ke,
  baseline: Ge,
  crossLine: je,
  axis: We,
  prevLine: Xe,
  curLine: Je,
  endDot: Qe,
  curDot: Ze,
  prevDot: ts,
  yLabels: es,
  yLabel: ss,
  swap: ns,
  pillAnchor: rs,
  pill: as,
  definition: os,
  srOnly: ls
}, F = 52, lt = 6, Q = 8, Ot = 28, Mt = 48, is = 4, cs = 12, ds = 0.15, At = "http://www.w3.org/2000/svg", I = (t, e, s) => Math.min(s, Math.max(e, t));
function ut(t, e) {
  const s = I(e, 0, t.length - 1), n = Math.floor(s), a = Math.min(t.length - 1, n + 1);
  return t[n] + (t[a] - t[n]) * (s - n);
}
function Ct(t, e, s) {
  const n = s - 7 * Math.floor((s - e) / 7), a = Math.max(0, n - 7);
  return n === a ? t[a] : t[a] + (t[Math.min(s, n)] - t[a]) * I((e - a) / (n - a), 0, 1);
}
class hs {
  w = 0;
  h = 0;
  reduced = !1;
  scrub = null;
  start = new U(0, { omega: B, eps: 5e-4 });
  lo = new U(0, { omega: B, eps: 1e-6 });
  hi = new U(0, { omega: B, eps: 1e-6 });
  /** Progress of a metric morph: the line blends from the old metric's pixels to the new one's. */
  mix = new U(1, { omega: B, eps: 5e-4 });
  /** 0 draws every day, 1 draws straight between weekly points, as the 12-month view does. */
  smooth = new U(0, { omega: B, eps: 5e-4 });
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
  ticker = new gt((e) => this.frame(e));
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
      const n = document.createElementNS(At, "text");
      n.setAttribute("class", c.axis), n.style.opacity = "0", n.textContent = e, this.el.axis.append(n), s = n.getComputedTextLength(), n.remove(), s > 0 && this.widths.set(e, s);
    }
    return s ?? e.length * 7;
  };
  /** Ticks for the target window at this width; ticks that stay keep their element. */
  setTicks(e) {
    const s = this.el.axis;
    if (!s || !this.view || !this.w) return;
    const n = oe(this.view.timeline, this.view.range, this.w - lt - F, this.measure), a = new Set(n.map((l) => l.index));
    for (const [l, u] of this.labels)
      a.has(l) ? u.target = 1 : e ? u.target = 0 : (u.el.remove(), this.labels.delete(l));
    for (const l of n) {
      const u = this.labels.get(l.index);
      if (u) {
        u.el.textContent !== l.label && (u.el.textContent = l.label);
        continue;
      }
      const g = document.createElementNS(At, "text");
      g.setAttribute("class", c.axis), g.setAttribute("text-anchor", "middle"), g.textContent = l.label, this.labels.set(l.index, { el: g, presence: e ? 0 : 1, target: 1 });
    }
    for (const [, l] of [...this.labels].sort((u, g) => u[0] - g[0])) s.append(l.el);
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
    for (const a of s) a.step(e);
    let n = !1;
    for (const [a, l] of this.labels) {
      const u = e / ds;
      l.presence = l.target ? Math.min(1, l.presence + u) : Math.max(0, l.presence - u), l.presence !== l.target ? n = !0 : l.target || (l.el.remove(), this.labels.delete(a));
    }
    return this.draw(), n || !s.every((a) => a.resting);
  }
  draw() {
    const { w: e, h: s, el: n } = this;
    if (!e || !s || !this.view) return;
    const a = e - lt, l = s - Ot, u = this.start.x, g = this.view.timeline.last, y = (m) => F + (m - u) / (g - u) * (a - F), d = (m, f, q) => Q + (1 - (m - f) / (q - f)) * (l - Q), h = this.mix.x, p = h < 1 ? this.from : null, w = this.smooth.x, L = (m, f) => w <= 0 ? ut(m, f) : w >= 1 ? Ct(m, f, g) : ut(m, f) + (Ct(m, f, g) - ut(m, f)) * w, x = (m) => {
      const f = d(L(this.series, m), this.lo.x, this.hi.x);
      if (!p) return f;
      const q = d(L(p.series, m), p.lo, p.hi);
      return q + (f - q) * h;
    }, A = g - u + 1, G = Math.max(Math.ceil(A), Math.floor(u) - 1);
    let k = "", M = "";
    for (let m = G; m <= g; m++) {
      const f = y(m).toFixed(1);
      k += `${k ? "L" : "M"}${f} ${x(m).toFixed(1)}`, M += `${M ? "L" : "M"}${f} ${x(m - A).toFixed(1)}`;
    }
    n.cur?.setAttribute("d", k), n.prev?.setAttribute("d", M), n.end && (n.end.setAttribute("cx", String(a)), n.end.setAttribute("cy", String(x(g))));
    for (const [m, f] of this.labels) {
      const q = y(m), N = Math.min(q - F, a - q), $ = I((N - is) / cs, 0, 1);
      f.el.setAttribute("y", String(s - 8)), f.el.style.transform = `translateX(${q}px)`, f.el.style.opacity = String(+($ * f.presence).toFixed(4));
    }
    if (this.scrub !== null) {
      const m = this.scrub, f = y(m), q = String(Math.round(f) + 0.5);
      n.cross?.setAttribute("x1", q), n.cross?.setAttribute("x2", q), n.cross?.setAttribute("y1", String(Q)), n.cross?.setAttribute("y2", String(l)), n.curDot?.setAttribute("cx", String(f)), n.curDot?.setAttribute("cy", String(x(m))), n.prevDot?.setAttribute("cx", String(f)), n.prevDot?.setAttribute("cy", String(x(m - A))), n.pill && (n.pill.style.top = `${l + 5}px`, n.pill.style.transform = `translateX(${I(f, F + Mt, a - Mt)}px)`);
    }
  }
  /** The scrub point under a pointer, snapped to the range's daily or weekly points. */
  pointAt(e, s, n) {
    const a = this.start.x, l = a + I(e, 0, 1) * (s.last - a), u = at(s, n)[0];
    return I(u + n.step * Math.round((l - u) / n.step), u, s.last);
  }
}
function us({ text: t, reduced: e }) {
  return /* @__PURE__ */ r(
    Jt,
    {
      swapKey: t,
      reduced: e,
      className: c.swap,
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
function ps({ timeline: t, metric: e, range: s, scrub: n, onScrub: a, reduced: l, id: u }) {
  const g = C(null), y = C(null);
  y.current || (y.current = new hs());
  const d = y.current, [h, p] = H({ w: 0, h: 0 }), w = t.last, L = qt(t, e, s), x = at(t, s), A = `${u}-table`, G = ot(t, e, s), k = e.series, M = n ?? w, m = h.w - lt, f = h.h - Ot, q = (i) => Math.round(Q + i * (f - Q) / 4) + 0.5;
  E(() => {
    const i = g.current, v = new ResizeObserver(() => {
      const V = Math.round(i.clientWidth), Y = Math.round(i.clientHeight);
      p((z) => z.w === V && z.h === Y ? z : { w: V, h: Y }), d.resize(V, Y);
    });
    return v.observe(i), () => {
      v.disconnect(), d.stop();
    };
  }, [d]), E(() => d.setReduced(l), [d, l]), E(() => {
    let i = !0;
    return document.fonts?.ready.then(() => i && d.refit()), () => {
      i = !1;
    };
  }, [d]), E(() => {
    d.setView({ timeline: t, series: e.series, domain: qt(t, e, s), range: s });
  }, [d, t, e, s]), E(() => {
    d.scrub = n, d.draw();
  });
  const N = (i) => {
    const v = x.indexOf(M);
    return x[I((v < 0 ? x.length - 1 : v) + i, 0, x.length - 1)];
  }, $ = (i) => {
    let v = null;
    if (i.key === "ArrowRight") v = N(1);
    else if (i.key === "ArrowLeft") v = N(-1);
    else if (i.key === "Home") v = x[0];
    else if (i.key === "End") v = w;
    else if (i.key === "Escape" && n !== null) {
      i.preventDefault(), i.stopPropagation(), a(null);
      return;
    }
    v !== null && (i.preventDefault(), a(v));
  }, P = (i) => {
    const v = i.currentTarget.getBoundingClientRect();
    a(d.pointAt((i.clientX - v.left) / v.width, t, s));
  }, S = (i) => (v) => {
    d.el[i] = v;
  }, et = (i) => `${R(t, i, !0)}: ${e.format(k[i])}. ${R(t, i - s.days, !0)}: ${e.format(k[i - s.days])}`;
  return /* @__PURE__ */ _(zt, { children: [
    /* @__PURE__ */ _("div", { ref: g, className: c.chart, children: [
      /* @__PURE__ */ _(
        "svg",
        {
          className: c.svg,
          width: h.w,
          height: h.h,
          viewBox: `0 0 ${h.w} ${h.h}`,
          role: "img",
          "aria-label": `Line chart of ${e.label} over the last ${s.span}, from ${e.format(k[x[0]])} on ${R(t, x[0], !0)} to ${e.format(k[w])} today, ${G.words} from ${_t(s)}. A dashed line shows the previous ${s.span}.`,
          "aria-describedby": A,
          children: [
            /* @__PURE__ */ r("defs", { children: /* @__PURE__ */ r("clipPath", { id: `${A}-clip`, children: /* @__PURE__ */ r("rect", { x: F - 3, y: 0, width: Math.max(0, h.w - F), height: h.h }) }) }),
            /* @__PURE__ */ _("g", { "aria-hidden": "true", children: [
              h.w > 0 && [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ r(
                "line",
                {
                  className: i === 4 ? c.baseline : c.gridLine,
                  x1: F,
                  x2: m,
                  y1: q(i),
                  y2: q(i)
                },
                i
              )),
              /* @__PURE__ */ r("g", { ref: S("axis") }),
              /* @__PURE__ */ _("g", { clipPath: `url(#${A}-clip)`, children: [
                /* @__PURE__ */ r("path", { ref: S("prev"), className: c.prevLine }),
                /* @__PURE__ */ r("path", { ref: S("cur"), className: c.curLine })
              ] }),
              n === null ? /* @__PURE__ */ r("circle", { ref: S("end"), className: c.endDot, r: 3.5 }) : /* @__PURE__ */ _("g", { children: [
                /* @__PURE__ */ r("line", { ref: S("cross"), className: c.crossLine }),
                /* @__PURE__ */ r("circle", { ref: S("prevDot"), className: c.prevDot, r: 3 }),
                /* @__PURE__ */ r("circle", { ref: S("curDot"), className: c.curDot, r: 4 })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ r("div", { className: c.yLabels, "aria-hidden": "true", children: h.h > 0 && [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ r("span", { className: c.yLabel, style: { top: q(4 - i) }, children: /* @__PURE__ */ r(us, { text: e.formatTick(L.lo + i * L.step, L.step), reduced: l }) }, i)) }),
      /* @__PURE__ */ r(
        "div",
        {
          className: c.hit,
          tabIndex: 0,
          role: "slider",
          "aria-label": `Scrub ${e.label}`,
          "aria-orientation": "horizontal",
          "aria-valuemin": x[0],
          "aria-valuemax": w,
          "aria-valuenow": M,
          "aria-valuetext": et(M),
          style: { left: F, right: lt, height: Math.max(0, f) },
          onPointerDown: P,
          onPointerMove: P,
          onPointerLeave: () => a(null),
          onPointerCancel: () => a(null),
          onFocus: (i) => {
            n === null && i.currentTarget.matches(":focus-visible") && a(w);
          },
          onBlur: () => a(null),
          onKeyDown: $
        }
      ),
      n !== null && /* @__PURE__ */ r("div", { ref: S("pill"), className: c.pillAnchor, "aria-hidden": "true", children: /* @__PURE__ */ r("span", { className: c.pill, children: R(t, n, !0) }) })
    ] }),
    /* @__PURE__ */ r("div", { className: c.srOnly, children: /* @__PURE__ */ _("table", { id: A, children: [
      /* @__PURE__ */ _("caption", { children: [
        e.label,
        ", ",
        Rt(t, s),
        ", with the same day in the previous period"
      ] }),
      /* @__PURE__ */ r("thead", { children: /* @__PURE__ */ _("tr", { children: [
        /* @__PURE__ */ r("th", { scope: "col", children: "Date" }),
        /* @__PURE__ */ r("th", { scope: "col", children: e.label }),
        /* @__PURE__ */ r("th", { scope: "col", children: "Previous period" })
      ] }) }),
      /* @__PURE__ */ r("tbody", { children: x.map((i) => /* @__PURE__ */ _("tr", { children: [
        /* @__PURE__ */ r("th", { scope: "row", children: R(t, i, !0) }),
        /* @__PURE__ */ r("td", { children: e.format(k[i]) }),
        /* @__PURE__ */ r("td", { children: e.format(k[i - s.days]) })
      ] }, i)) })
    ] }) })
  ] });
}
const fs = [
  { id: "30d", label: "30D", days: 30, step: 1, span: "30 days" },
  { id: "90d", label: "90D", days: 90, step: 1, span: "90 days" },
  { id: "12m", label: "12M", days: 364, step: 7, span: "12 months" }
], Tt = 16, pt = (t, e, s) => `${e.label}, last ${s.span}: ${e.format(e.series[t.last])}, ${ot(t, e, s).words} from ${_t(s)}`;
function gs() {
  return /* @__PURE__ */ _("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ r("path", { d: "M7 7h10v10" }),
    /* @__PURE__ */ r("path", { d: "M7 17 17 7" })
  ] });
}
function _s() {
  return /* @__PURE__ */ _("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ r("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ r("path", { d: "m6 6 12 12" })
  ] });
}
function St({ change: t, counter: e, reduced: s }) {
  return /* @__PURE__ */ _("span", { className: c.change, "data-tone": t.tone, children: [
    /* @__PURE__ */ r("span", { className: c.arrow, "aria-hidden": "true", children: /* @__PURE__ */ r(gs, {}) }),
    /* @__PURE__ */ r("span", { className: c.num, children: e ? /* @__PURE__ */ r(jt, { value: t.text, reduced: s }) : t.text })
  ] });
}
function X({ active: t, children: e }) {
  return /* @__PURE__ */ r("span", { className: c.layers, children: e.map((s, n) => /* @__PURE__ */ r("span", { className: c.layer, "data-state": n === t ? "on" : "idle", "aria-hidden": n === t ? void 0 : !0, children: s }, n)) });
}
function ms({ timeline: t, metric: e, range: s }) {
  const a = te(t, s).map((d) => e.series[d]), l = Math.min(...a), u = Math.max(...a), g = (d) => 30 - (d - l) / (u - l || 1) * 28, y = a.map((d, h) => `${h ? "L" : "M"}${(h / (a.length - 1) * 100).toFixed(2)} ${g(d).toFixed(2)}`).join("");
  return /* @__PURE__ */ _("span", { className: c.spark, "aria-hidden": "true", children: [
    /* @__PURE__ */ r("svg", { viewBox: "0 0 100 32", preserveAspectRatio: "none", children: /* @__PURE__ */ r("path", { d: y }) }),
    /* @__PURE__ */ r("span", { className: c.sparkEnd, style: { top: `${g(a[a.length - 1]) / 32 * 100}%` } })
  ] });
}
function ks({
  title: t,
  subtitle: e,
  metrics: s,
  endDate: n,
  ranges: a = fs,
  range: l,
  defaultRange: u,
  onRangeChange: g,
  className: y
}) {
  const d = Ht(), h = Wt(), [p, w] = H(!1), [L, x] = H(0), [A, G] = H(u ?? a[0].id), [k, M] = H(null), [m, f] = H(""), q = l ?? A, N = a.find((o) => o.id === q) ?? a[0], $ = Math.max(0, Math.min(L, s.length - 1)), P = s[$], S = n.getTime(), et = s[0]?.series.length ?? 1, i = Kt(() => Zt(new Date(S), et), [S, et]), v = C(null), V = C(null), Y = C([]), z = C([]), it = C([]), st = C(null), mt = C(null), ct = C(null), j = C(null);
  Qt(st, mt, '[role="tab"]', $, h);
  const bt = (o) => {
    !o || !v.current || (ct.current = { from: o.getBoundingClientRect(), headerTop: v.current.getBoundingClientRect().top });
  }, Ut = (o) => {
    bt(it.current[o]), x(o), M(null), w(!0), f(pt(i, s[o], N));
  }, yt = () => {
    bt(V.current), M(null), w(!1), f(`Chart closed. ${s.length} metrics shown.`);
  }, wt = (o) => {
    x(o), M(null), f(pt(i, s[o], N));
  }, Bt = (o) => {
    const b = a.find((D) => D.id === o) ?? N;
    l === void 0 && G(o), g?.(o), M(null), f(pt(i, P, b));
  };
  E(() => {
    const o = ct.current;
    if (ct.current = null, !o) return;
    p ? st.current?.querySelectorAll('[role="tab"]')[$]?.focus({ preventScroll: !0 }) : z.current[$]?.focus({ preventScroll: !0 }), j.current?.ticker.stop(), j.current?.done();
    const b = p ? V.current : it.current[$], D = p ? null : Y.current[$], T = v.current;
    if (!b || !T || h) return;
    const O = b.getBoundingClientRect(), xt = o.headerTop - T.getBoundingClientRect().top, { from: nt } = o, vt = (dt) => {
      const W = 1 - dt, It = O.width + (nt.width - O.width) * W, Yt = O.height + (nt.height - O.height) * W, kt = It / O.width, Nt = Yt / O.height;
      b.style.transform = `translate(${(nt.left - O.left) * W}px, ${(nt.top - O.top) * W}px) scale(${kt}, ${Nt})`, b.style.borderRadius = `${Tt / kt}px / ${Tt / Nt}px`, T.style.transform = xt ? `translateY(${xt * W}px)` : "";
    }, $t = () => {
      b.style.transform = "", b.style.borderRadius = "", T.style.transform = "", D?.removeAttribute("data-morphing"), j.current = null;
    }, rt = new U(0, { omega: B, eps: 5e-4 });
    rt.target = 1;
    const Lt = new gt((dt) => (rt.step(dt), vt(rt.x), rt.resting ? ($t(), !1) : !0));
    D?.setAttribute("data-morphing", ""), vt(0), Lt.kick(), j.current = { ticker: Lt, done: $t };
  }, [p]), E(() => () => j.current?.ticker.stop(), []);
  const Pt = (o) => {
    const b = s.length, D = o.key === "ArrowRight" ? ($ + 1) % b : o.key === "ArrowLeft" ? ($ - 1 + b) % b : o.key === "Home" ? 0 : o.key === "End" ? b - 1 : -1;
    D < 0 || (o.preventDefault(), wt(D), st.current?.querySelectorAll('[role="tab"]')[D]?.focus());
  }, Vt = (o) => {
    o.key === "Escape" && (o.preventDefault(), k !== null ? M(null) : yt());
  };
  return /* @__PURE__ */ _("section", { className: [c.root, y].filter(Boolean).join(" "), "aria-labelledby": `${d}-title`, children: [
    /* @__PURE__ */ _("header", { ref: v, className: c.header, children: [
      /* @__PURE__ */ r("h2", { id: `${d}-title`, children: t }),
      e && /* @__PURE__ */ r("p", { children: e })
    ] }),
    p && P ? /* @__PURE__ */ _("div", { className: c.panel, onKeyDown: Vt, children: [
      /* @__PURE__ */ r("div", { ref: V, className: c.surface, "aria-hidden": "true" }),
      /* @__PURE__ */ _("div", { className: c.panelBody, children: [
        /* @__PURE__ */ _("div", { ref: st, className: c.tabs, role: "tablist", "aria-label": "Metric", onKeyDown: Pt, children: [
          /* @__PURE__ */ r("span", { ref: mt, className: c.tabHighlight, "aria-hidden": "true" }),
          s.map((o, b) => /* @__PURE__ */ _(
            "button",
            {
              id: `${d}-tab-${o.id}`,
              type: "button",
              role: "tab",
              className: c.tab,
              "aria-selected": b === $,
              "aria-controls": `${d}-panel`,
              tabIndex: b === $ ? 0 : -1,
              onClick: () => wt(b),
              children: [
                /* @__PURE__ */ r("span", { children: o.tab }),
                /* @__PURE__ */ r("span", { className: c.tabValue, children: o.format(o.series[i.last]) })
              ]
            },
            o.id
          ))
        ] }),
        /* @__PURE__ */ r("button", { type: "button", className: c.close, "aria-label": "Close chart", "aria-keyshortcuts": "Escape", onClick: yt, children: /* @__PURE__ */ r(_s, {}) }),
        /* @__PURE__ */ _("div", { className: c.view, id: `${d}-panel`, role: "tabpanel", "aria-labelledby": `${d}-tab-${P.id}`, children: [
          /* @__PURE__ */ _("div", { className: c.readout, children: [
            /* @__PURE__ */ _("div", { className: c.figures, children: [
              /* @__PURE__ */ r("h3", { className: c.panelLabel, children: /* @__PURE__ */ r(X, { active: $, children: s.map((o) => o.label) }) }),
              /* @__PURE__ */ r("p", { className: c.panelValue, children: /* @__PURE__ */ r(X, { active: $, children: s.map((o, b) => o.format(o.series[b === $ && k !== null ? k : i.last])) }) }),
              /* @__PURE__ */ r("p", { className: c.panelChange, children: /* @__PURE__ */ r(X, { active: $, children: s.map((o, b) => {
                const D = b === $ && k !== null, T = D ? Ft(o, o.series[k], o.series[k - N.days]) : ot(i, o, N);
                return /* @__PURE__ */ _(Gt, { children: [
                  /* @__PURE__ */ r(St, { change: T, counter: b === $ && !D, reduced: h }),
                  /* @__PURE__ */ r("span", { className: c.muted, children: D ? `${R(i, k)} vs ${R(i, k - N.days)}` : `vs ${_t(N)}` })
                ] }, o.id);
              }) }) })
            ] }),
            /* @__PURE__ */ r("div", { children: /* @__PURE__ */ r(
              Xt,
              {
                label: "Chart range",
                options: a.map((o) => ({ value: o.id, label: o.label })),
                value: N.id,
                onValueChange: Bt
              }
            ) })
          ] }),
          /* @__PURE__ */ _("p", { className: c.legend, "aria-hidden": "true", children: [
            /* @__PURE__ */ _("span", { className: c.key, children: [
              /* @__PURE__ */ r("span", { className: c.keyLine }),
              "This period"
            ] }),
            /* @__PURE__ */ _("span", { className: c.key, children: [
              /* @__PURE__ */ r("span", { className: c.keyDash }),
              "Previous period"
            ] }),
            /* @__PURE__ */ r("span", { className: c.window, children: /* @__PURE__ */ r(X, { active: a.indexOf(N), children: a.map((o) => Rt(i, o)) }) })
          ] }),
          /* @__PURE__ */ r(ps, { timeline: i, metric: P, range: N, scrub: k, onScrub: M, reduced: h, id: d }),
          /* @__PURE__ */ r("p", { className: c.definition, children: /* @__PURE__ */ r(X, { active: $, children: s.map((o) => o.definition) }) })
        ] })
      ] })
    ] }) : /* @__PURE__ */ r("ul", { className: c.grid, children: s.map((o, b) => {
      const D = ot(i, o, N);
      return /* @__PURE__ */ r("li", { ref: (T) => {
        Y.current[b] = T;
      }, className: c.cell, children: /* @__PURE__ */ _(
        "button",
        {
          ref: (T) => {
            z.current[b] = T;
          },
          type: "button",
          className: c.card,
          "aria-label": `${o.label}: ${o.format(o.series[i.last])}, ${D.words} over ${N.span}. Open chart`,
          onClick: () => Ut(b),
          children: [
            /* @__PURE__ */ r("span", { ref: (T) => {
              it.current[b] = T;
            }, className: c.surface, "aria-hidden": "true" }),
            /* @__PURE__ */ _("span", { className: c.cardBody, children: [
              /* @__PURE__ */ r("span", { className: c.cardLabel, children: o.label }),
              /* @__PURE__ */ r("span", { className: c.cardValue, children: o.format(o.series[i.last]) }),
              /* @__PURE__ */ _("span", { className: c.cardChange, children: [
                /* @__PURE__ */ r(St, { change: D, reduced: h }),
                /* @__PURE__ */ r("span", { className: c.muted, children: N.span })
              ] }),
              /* @__PURE__ */ r(ms, { timeline: i, metric: o, range: N })
            ] })
          ]
        }
      ) }, o.id);
    }) }),
    /* @__PURE__ */ r("p", { className: c.srOnly, "aria-live": "polite", children: m })
  ] });
}
export {
  fs as DEFAULT_RANGES,
  ks as MetricExplorer
};
