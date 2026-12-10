import "./usage-forecast.css";
import { jsxs as h, jsx as s } from "react/jsx-runtime";
import { useState as S, useEffect as fe, useId as Oe, useRef as q, useMemo as ie, useLayoutEffect as pe } from "react";
const y = {
  year: 2026,
  month: 8,
  monthLabel: "Sep",
  days: 30,
  today: 22
}, qe = "Northwind Labs · Scale plan · Renews Oct 1", Ne = [
  { share: 0.5, on: !1 },
  { share: 0.8, on: !0 },
  { share: 1, on: !0 }
], j = [
  {
    id: "calls",
    label: "API calls",
    readings: [
      0,
      1.689,
      3.32,
      5.041,
      6.651,
      7.381,
      8.119,
      9.82,
      11.451,
      13.111,
      14.759,
      16.491,
      17.25,
      18.05,
      19.85,
      21.581,
      23.439,
      25.131,
      27,
      27.741,
      28.529,
      30.401,
      32.299
    ],
    pace: { weekday: 1.642495, weekend: 0.718874, growth: 516e-5, spread: 0.168262 },
    axis: { min: 0, max: 50, step: 10, label: (n) => n === 0 ? "0" : `${n}M` },
    budget: { initial: 38, min: 10, max: 50, step: 1 },
    unit: { decimals: 1, suffix: "M" },
    overage: { price: 200, note: "At $0.20 per 1k calls" }
  },
  {
    id: "storage",
    label: "Storage",
    readings: [
      3.12,
      3.151,
      3.18,
      3.215,
      3.247,
      3.259,
      3.27,
      3.308,
      3.34,
      3.371,
      3.254,
      3.282,
      3.296,
      3.307,
      3.343,
      3.373,
      3.398,
      3.438,
      3.477,
      3.488,
      3.503,
      3.539,
      3.574
    ],
    pace: { weekday: 0.031402, weekend: 0.012145, growth: 372e-5, spread: 0.014302 },
    axis: { min: 2, max: 4.5, step: 0.5, label: (n) => `${n} TB` },
    budget: { initial: 4, min: 2.5, max: 4.5, step: 0.1 },
    unit: { decimals: 2, suffix: " TB" },
    overage: { price: 120, note: "At $0.12 per GB" }
  },
  {
    id: "seats",
    label: "Seats",
    readings: [
      186,
      186,
      187,
      189,
      190,
      190,
      190,
      191,
      193,
      194,
      195,
      195,
      195,
      196,
      197,
      198,
      199,
      201,
      202,
      202,
      202,
      203,
      205
    ],
    pace: { weekday: 1.145768, weekend: 0.126719, growth: 12e-5, spread: 0.378525 },
    axis: { min: 140, max: 240, step: 20, label: (n) => `${n}` },
    budget: { initial: 200, min: 160, max: 240, step: 5 },
    unit: { decimals: 0, suffix: " seats" },
    overage: { price: 24, note: "At $24 per seat" }
  }
], Ke = 2.85, Ge = 0.708, je = (n) => {
  const t = new Date(y.year, y.month, n).getDay();
  return t === 0 || t === 6;
};
function Je(n) {
  const { readings: t, pace: e } = n, c = t.length - 1, o = t.slice(), l = t.slice(), u = t.slice();
  for (let f = c + 1; f <= y.days; f++) {
    const p = (je(f) ? e.weekend : e.weekday) * (1 + e.growth) ** f;
    o[f] = o[f - 1] + p;
    const g = f - c, x = e.spread * (Ke * Math.sqrt(g) + g);
    l[f] = o[f] + x, u[f] = o[f] - x * Ge;
  }
  return { values: o, upper: l, lower: u };
}
function K(n, t) {
  if (n[0] >= t) return 0;
  for (let e = 1; e < n.length; e++)
    if (n[e] >= t) {
      const c = n[e - 1];
      return e - 1 + (t - c) / (n[e] - c);
    }
  return null;
}
const W = (n) => Math.max(1, Math.ceil(n)), b = (n) => `${y.monthLabel} ${n}`;
function Qe(n, t) {
  const e = K(n.values, t), c = n.values[y.days], o = K(n.upper, t);
  if (e === null)
    return { kind: "under", share: Math.round(c / t * 100), early: o === null ? null : W(o) };
  if (e <= y.today)
    return { kind: "passed", day: W(e), over: Math.round(n.values[y.today] / t * 100 - 100) };
  const l = K(n.lower, t);
  return { kind: "reach", day: W(e), early: W(o ?? e), late: l === null ? null : W(l) };
}
function et(n, t) {
  const e = K(n.values, t);
  return e === null ? { kind: "never" } : e === 0 ? { kind: "since" } : e <= y.today ? { kind: "reached", day: W(e) } : { kind: "expected", day: W(e) };
}
function tt(n) {
  switch (n.kind) {
    case "since":
      return `Since ${b(1)}`;
    case "reached":
      return `Reached ${b(n.day)}`;
    case "expected":
      return `Expected ${b(n.day)}`;
    case "never":
      return "Not expected";
  }
}
const ne = (n, t) => t.toFixed(n.unit.decimals), F = (n, t) => ne(n, t) + n.unit.suffix, se = (n, t, e, c) => `${ne(n, t)}${c}${F(n, e)}`, me = (n) => n.unit.suffix.replace(" ", " "), nt = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
function st(n, t, e) {
  const c = F(n, t.values[y.days]), o = b(y.days);
  switch (e.kind) {
    case "passed":
      return {
        headline: `You passed the budget on ${b(e.day)}`,
        detail: `Usage is ${e.over === 0 ? "at the budget" : `${e.over}% over`} today and heading for ${c} by ${o}.`
      };
    case "reach": {
      const l = y.days - e.day, u = l === 0 ? "On the last day of the period" : `${l} day${l === 1 ? "" : "s"} before the period closes`, f = e.late !== null ? e.late === e.early ? "" : `, likely between ${b(e.early)} and ${b(e.late)}` : e.early < e.day ? `, as early as ${b(e.early)}` : "";
      return { headline: `At this pace you reach the budget on ${b(e.day)}`, detail: `${u}${f}.` };
    }
    case "under":
      return {
        headline: "At this pace you stay under budget",
        detail: `Heading for ${c} by ${o}, ${e.share}% of budget.${e.early === null ? "" : ` A busy week could cross it on ${b(e.early)}.`}`
      };
  }
}
function at(n, t, e) {
  const c = Qe(t, e), { headline: o, detail: l } = st(n, t, c), u = t.values[y.today], f = t.values[y.days], p = Math.max(0, f - e) * n.overage.price;
  return {
    outlook: c,
    headline: o,
    detail: l,
    live: `${n.label}: ${o}. ${l}`,
    label: `${n.label} this billing period: ${F(n, u)} used through ${b(y.today)}, forecast ${F(n, f)} by ${b(y.days)} against a ${F(n, e)} budget. ${o}.`,
    usedShare: Math.round(u / e * 100),
    cost: p,
    costLabel: nt(p),
    costNote: p > 0 ? n.overage.note : "Within budget"
  };
}
const le = 1 / 240;
class Z {
  constructor(t, e, c, o = 0.01) {
    this.x = t, this.k = e, this.c = c, this.eps = o, this.t = t;
  }
  x;
  k;
  c;
  eps;
  v = 0;
  t;
  step(t) {
    this.v += (-this.k * (this.x - this.t) - this.c * this.v) * t, this.x += this.v * t;
  }
  snap(t = this.t) {
    this.t = t, this.x = t, this.v = 0;
  }
  get resting() {
    return Math.abs(this.x - this.t) < this.eps && Math.abs(this.v) < this.eps;
  }
}
function rt(n) {
  if (n <= 0) return 0;
  if (n >= 1) return 1;
  const t = (l) => 3 * 0.22 * l * (1 - l) ** 2 + 3 * 0.36 * l * l * (1 - l) + l ** 3, e = (l) => 3 * l * (1 - l) ** 2 + 3 * l * l * (1 - l) + l ** 3;
  let c = 0, o = 1;
  for (let l = 0; l < 24; l++) {
    const u = (c + o) / 2;
    t(u) < n ? c = u : o = u;
  }
  return e((c + o) / 2);
}
const Le = "(prefers-reduced-motion: reduce)";
function ct() {
  const [n, t] = S(() => typeof matchMedia < "u" && matchMedia(Le).matches);
  return fe(() => {
    const e = matchMedia(Le), c = () => t(e.matches);
    return c(), e.addEventListener("change", c), () => e.removeEventListener("change", c);
  }, []), n;
}
const ot = "_root_11ccv_1", it = "_inner_11ccv_42", lt = "_srOnly_11ccv_48", dt = "_header_11ccv_61", ht = "_heading_11ccv_69", ut = "_seg_11ccv_84", pt = "_segTrack_11ccv_92", mt = "_segPill_11ccv_100", ft = "_segButton_11ccv_115", _t = "_segLabel_11ccv_132", vt = "_story_11ccv_144", yt = "_headline_11ccv_150", gt = "_detail_11ccv_158", bt = "_words_11ccv_164", xt = "_word_11ccv_164", wt = "_wordIn_11ccv_175", kt = "_wordsOut_11ccv_180", $t = "_kpis_11ccv_203", Nt = "_kpi_11ccv_203", Lt = "_value_11ccv_227", Mt = "_num_11ccv_243", At = "_unit_11ccv_247", Dt = "_foot_11ccv_253", It = "_rise_11ccv_261", Ot = "_riseIn_11ccv_270", Pt = "_riseOut_11ccv_274", St = "_counter_11ccv_296", Tt = "_counterValue_11ccv_301", Rt = "_column_11ccv_305", Et = "_sizer_11ccv_313", Ft = "_glyph_11ccv_317", Ct = "_symbol_11ccv_334", Ht = "_morph_11ccv_338", Bt = "_morphIn_11ccv_348", Ut = "_chart_11ccv_361", Vt = "_svg_11ccv_366", zt = "_future_11ccv_371", Yt = "_baseline_11ccv_375", Wt = "_grid_11ccv_379", Xt = "_axis_11ccv_383", Zt = "_todayLabel_11ccv_384", qt = "_tickLabel_11ccv_385", Kt = "_todayLine_11ccv_395", Gt = "_band_11ccv_405", jt = "_forecast_11ccv_410", Jt = "_actual_11ccv_411", Qt = "_over_11ccv_427", en = "_budget_11ccv_437", tn = "_fade_11ccv_441", nn = "_tick_11ccv_385", sn = "_drop_11ccv_463", an = "_marker_11ccv_469", rn = "_todayDot_11ccv_475", cn = "_hover_11ccv_481", on = "_hoverLine_11ccv_486", ln = "_hoverRange_11ccv_490", dn = "_hoverDot_11ccv_498", hn = "_yLabels_11ccv_509", un = "_yLabel_11ccv_509", pn = "_hit_11ccv_531", mn = "_zone_11ccv_539", fn = "_handle_11ccv_549", _n = "_grip_11ccv_569", vn = "_handleLabel_11ccv_585", yn = "_handleValue_11ccv_590", gn = "_when_11ccv_595", bn = "_whenInner_11ccv_603", xn = "_panel_11ccv_620", wn = "_panelHead_11ccv_642", kn = "_panelTag_11ccv_650", $n = "_panelValue_11ccv_655", Nn = "_panelNote_11ccv_663", Ln = "_footer_11ccv_668", Mn = "_rules_11ccv_676", An = "_rulesLabel_11ccv_683", Dn = "_rule_11ccv_676", In = "_check_11ccv_718", On = "_rulePct_11ccv_738", Pn = "_ruleWhen_11ccv_742", Sn = "_legend_11ccv_747", r = {
  root: ot,
  inner: it,
  srOnly: lt,
  header: dt,
  heading: ht,
  seg: ut,
  segTrack: pt,
  segPill: mt,
  segButton: ft,
  segLabel: _t,
  story: vt,
  headline: yt,
  detail: gt,
  words: bt,
  word: xt,
  wordIn: wt,
  "uf-word-in": "_uf-word-in_11ccv_1",
  wordsOut: kt,
  "uf-word-out": "_uf-word-out_11ccv_1",
  kpis: $t,
  kpi: Nt,
  value: Lt,
  num: Mt,
  unit: At,
  foot: Dt,
  rise: It,
  riseIn: Ot,
  "uf-rise-in": "_uf-rise-in_11ccv_1",
  riseOut: Pt,
  "uf-rise-out": "_uf-rise-out_11ccv_1",
  counter: St,
  counterValue: Tt,
  column: Rt,
  sizer: Et,
  glyph: Ft,
  symbol: Ct,
  morph: Ht,
  morphIn: Bt,
  "uf-morph-in": "_uf-morph-in_11ccv_1",
  chart: Ut,
  svg: Vt,
  future: zt,
  baseline: Yt,
  grid: Wt,
  axis: Xt,
  todayLabel: Zt,
  tickLabel: qt,
  todayLine: Kt,
  band: Gt,
  forecast: jt,
  actual: Jt,
  over: Qt,
  budget: en,
  fade: tn,
  tick: nn,
  drop: sn,
  marker: an,
  todayDot: rn,
  hover: cn,
  hoverLine: on,
  hoverRange: ln,
  hoverDot: dn,
  yLabels: hn,
  yLabel: un,
  hit: pn,
  zone: mn,
  handle: fn,
  grip: _n,
  handleLabel: vn,
  handleValue: yn,
  when: gn,
  whenInner: bn,
  panel: xn,
  panelHead: wn,
  panelTag: kn,
  panelValue: $n,
  panelNote: Nn,
  footer: Ln,
  rules: Mn,
  rulesLabel: An,
  rule: Dn,
  check: In,
  rulePct: On,
  ruleWhen: Pn,
  legend: Sn
};
function Pe(n, t) {
  const [e, c] = S({ text: n, prev: null, n: 0 });
  return e.text !== n && c({ text: n, prev: e.text, n: e.n + 1 }), fe(() => {
    if (e.prev === null) return;
    const o = setTimeout(() => c((l) => l.n === e.n ? { ...l, prev: null } : l), t);
    return () => clearTimeout(o);
  }, [e.n, e.prev, t]), e;
}
function J({ text: n, className: t }) {
  const e = Pe(n, 340);
  return /* @__PURE__ */ h("span", { className: t ? `${r.rise} ${t}` : r.rise, children: [
    /* @__PURE__ */ s("span", { className: e.n ? r.riseIn : void 0, children: e.text }, e.n),
    e.prev !== null && /* @__PURE__ */ s("span", { className: r.riseOut, "aria-hidden": "true", children: e.prev }, `out-${e.n}`)
  ] });
}
function Me({ text: n }) {
  const t = Pe(n, 260);
  return /* @__PURE__ */ h("span", { className: r.words, "aria-hidden": "true", children: [
    t.text.split(" ").map((e, c) => /* @__PURE__ */ s(
      "span",
      {
        className: t.n ? `${r.word} ${r.wordIn}` : r.word,
        style: { "--i": c },
        children: e
      },
      `${t.n}-${c}`
    )),
    t.prev !== null && /* @__PURE__ */ s("span", { className: r.wordsOut, children: t.prev.split(" ").map((e, c) => /* @__PURE__ */ s("span", { className: r.word, children: e }, c)) }, `out-${t.n}`)
  ] });
}
const Tn = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function Rn({ d: n }) {
  return /* @__PURE__ */ h("span", { className: r.column, children: [
    /* @__PURE__ */ s("span", { className: r.sizer, children: n }),
    Tn.map((t) => {
      const e = (t - n + 15) % 10 - 5;
      return /* @__PURE__ */ s(
        "span",
        {
          className: r.glyph,
          "data-on": t === n || void 0,
          style: { transform: e ? `translateY(${e}em)` : "none" },
          children: t
        },
        t
      );
    })
  ] });
}
function Se({ value: n }) {
  const t = [...n];
  return /* @__PURE__ */ h("span", { className: r.counter, children: [
    /* @__PURE__ */ s("span", { className: r.srOnly, children: n }),
    /* @__PURE__ */ s("span", { className: r.counterValue, "aria-hidden": "true", children: t.map((e, c) => {
      const o = t.length - c;
      return e >= "0" && e <= "9" ? /* @__PURE__ */ s(Rn, { d: Number(e) }, `d${o}`) : /* @__PURE__ */ s("span", { className: r.symbol, children: e }, `s${o}-${e}`);
    }) })
  ] });
}
function En({ text: n }) {
  const [t, e] = S({ text: n, changed: [] });
  return t.text !== n && e({ text: n, changed: [...n].map((c, o) => t.text[o] !== c) }), /* @__PURE__ */ h("span", { className: r.morph, children: [
    /* @__PURE__ */ s("span", { className: r.srOnly, children: t.text }),
    /* @__PURE__ */ s("span", { "aria-hidden": "true", children: [...t.text].map((c, o) => /* @__PURE__ */ s("span", { className: t.changed[o] ? r.morphIn : void 0, children: c === " " ? " " : c }, `${o}:${c}`)) })
  ] });
}
const B = 52, ae = 10, H = 30, Te = 30, de = 176, he = 14, Fn = 560, Ae = [1, 8, 15, 22, 29], De = 22, Cn = [28, 40], Hn = 18;
function Bn(n) {
  const t = Math.max(B + ae + 30, Math.round(n)), e = t >= 520 ? 264 : 232, c = t - ae;
  return { w: t, h: e, right: c, bottom: e - Te, step: (c - B) / y.days };
}
const E = (n, t) => B + t * n.step, te = (n) => Math.round(n) + 0.5, Y = (n) => n.toFixed(2);
function Un(n, t, e) {
  const c = (u) => n.bottom - (u - t.axis.min) / (t.axis.max - t.axis.min) * (n.bottom - H), o = new Float64Array(y.days + 1 + 2 * (y.days - y.today + 1));
  let l = 0;
  for (const u of e.values) o[l++] = c(u);
  for (let u = y.today; u <= y.days; u++) o[l++] = c(e.upper[u]);
  for (let u = y.today; u <= y.days; u++) o[l++] = c(e.lower[u]);
  return o;
}
class Vn {
  reduced = !1;
  dragY = null;
  el = {
    clipOver: null,
    clipUnder: null,
    paths: [],
    // band, bandOver, forecast, forecastOver, actual, actualOver
    budget: null,
    zone: null,
    todayDot: null,
    drop: null,
    marker: null,
    chip: null,
    ticks: [],
    axis: [],
    panel: null
  };
  t = null;
  from = new Float64Array(0);
  cur = new Float64Array(0);
  morphStart = 0;
  morphing = !1;
  budget = new Z(0, 620, 50, 0.01);
  marker = [new Z(0, 120, 22), new Z(0, 120, 22)];
  ticks = [0, 1, 2].map(() => [new Z(0, 120, 22), new Z(0, 120, 22)]);
  panel = new Z(0, 420, 40);
  panelShown = !1;
  raf = 0;
  last = 0;
  acc = 0;
  written = /* @__PURE__ */ new WeakMap();
  springs() {
    return [this.budget, ...this.marker, ...this.ticks.flat(), this.panel];
  }
  /** Takes the latest targets; `resize` or a first call jumps everything into place. */
  sync(t, e) {
    const c = this.t === null, o = !c && (t.frame.w !== this.t.frame.w || t.frame.h !== this.t.frame.h), l = !c && this.t.shape !== t.shape;
    if (c || o || this.reduced || l && !e ? (this.cur = t.shape.slice(), this.morphing = !1) : l && (this.from = this.cur.slice(), this.morphStart = performance.now(), this.morphing = !0), this.t = t, this.budget.t = t.budgetY, this.marker[0].t = t.marker.x, this.marker[1].t = t.marker.y, t.ticks.forEach((u, f) => {
      this.ticks[f][0].t = u.x, this.ticks[f][1].t = u.y;
    }), t.panelX !== null && (this.panel.t = t.panelX, this.panelShown || this.panel.snap()), this.panelShown = t.panelX !== null, c || o || this.reduced) for (const u of this.springs()) u.snap();
    this.render(t), this.kick();
  }
  kick() {
    this.raf || (this.last = performance.now(), this.acc = 0, this.raf = requestAnimationFrame(this.frame));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  frame = (t) => {
    this.raf = 0;
    const e = this.t;
    if (!e) return;
    if (this.reduced) {
      for (const o of this.springs()) o.snap();
      this.morphing = !1, this.cur = e.shape.slice();
    } else {
      for (this.acc += Math.min((t - this.last) / 1e3, 0.05); this.acc >= le; ) {
        for (const o of this.springs()) o.step(le);
        this.acc -= le;
      }
      if (this.morphing) {
        const o = rt((t - this.morphStart) / Fn);
        for (let l = 0; l < this.cur.length; l++) this.cur[l] = this.from[l] + (e.shape[l] - this.from[l]) * o;
        o >= 1 && (this.morphing = !1);
      }
    }
    this.last = t, this.dragY !== null && this.budget.snap(this.dragY);
    const c = this.morphing || this.springs().some((o) => !o.resting);
    if (!c) for (const o of this.springs()) o.snap();
    this.render(e), c && !document.hidden && (this.raf = requestAnimationFrame(this.frame));
  };
  set(t, e, c) {
    if (!t) return;
    let o = this.written.get(t);
    o || this.written.set(t, o = {}), o[e] !== c && (o[e] = c, e === "transform" || e === "opacity" ? t.style[e] = c : t.setAttribute(e, c));
  }
  render(t) {
    const e = t.frame, c = this.cur, { today: o, days: l } = y, u = l - o + 1, f = (i, N) => `${Y(E(e, i))},${Y(N)}`;
    let p = `M${f(0, c[0])}`;
    for (let i = 1; i <= o; i++) p += `L${f(i, c[i])}`;
    let g = `M${f(o, c[o])}`;
    for (let i = o + 1; i <= l; i++) g += `L${f(i, c[i])}`;
    const x = l + 1, k = x + u;
    let $ = `M${f(o, c[x])}`;
    for (let i = 1; i < u; i++) $ += `L${f(o + i, c[x + i])}`;
    for (let i = u - 1; i >= 0; i--) $ += `L${f(o + i, c[k + i])}`;
    $ += "Z";
    const O = this.el.paths;
    this.set(O[0], "d", $), this.set(O[1], "d", $), this.set(O[2], "d", g), this.set(O[3], "d", g), this.set(O[4], "d", p), this.set(O[5], "d", p), this.set(this.el.todayDot, "cy", String(c[o]));
    const _ = this.budget.x;
    this.set(this.el.clipOver, "d", `M0,-60H${e.w}V${Y(_)}H0Z`), this.set(this.el.clipUnder, "d", `M0,${Y(_)}H${e.w}V${e.h + 60}H0Z`), this.set(this.el.budget, "transform", `translateY(${Math.round(_)}px)`), this.set(this.el.zone, "transform", `translateY(${Math.round(_) - 16}px)`);
    const [M, I] = this.marker.map((i) => i.x);
    this.set(this.el.drop, "d", `M${Y(M)},${Y(I)}V${e.bottom}`), this.set(this.el.marker, "cx", String(M)), this.set(this.el.marker, "cy", String(I));
    const C = Math.min(e.right - De, Math.max(B + De, M));
    this.set(this.el.chip, "transform", `translateX(${+C.toFixed(3)}px)`);
    for (const i of this.el.axis) {
      const N = i?.firstElementChild;
      if (!i || !N) continue;
      const d = Number(N.getAttribute("x")), L = N.getAttribute("text-anchor") === "end" ? d - Hn : d, [w, U] = Cn, V = t.marker.shown ? Math.min(1, Math.max(0, (Math.abs(C - L) - w) / (U - w))) : 1;
      this.set(i, "opacity", String(+V.toFixed(3)));
    }
    this.ticks.forEach(
      ([i, N], d) => this.set(this.el.ticks[d], "transform", `translateX(${+i.x.toFixed(3)}px) translateY(${+N.x.toFixed(3)}px)`)
    ), this.panelShown && this.set(this.el.panel, "transform", `translateX(${+this.panel.x.toFixed(3)}px)`);
  }
}
const Ie = (n) => (String(n).split(".")[1] ?? "").length;
function zn({
  metric: n,
  projection: t,
  budget: e,
  onBudget: c,
  rules: o,
  label: l,
  tableId: u,
  noteId: f,
  reduced: p
}) {
  const g = Oe(), x = q(null), k = q(null), [$, O] = S(null), [_, M] = S(null), [I, C] = S(!1), i = ie(() => new Vn(), []), N = q(null);
  pe(() => {
    const a = x.current, m = () => O(a.getBoundingClientRect().width);
    m();
    const v = new ResizeObserver(m);
    v.observe(a);
    const z = () => i.kick();
    return document.addEventListener("visibilitychange", z), () => {
      v.disconnect(), document.removeEventListener("visibilitychange", z), i.stop();
    };
  }, [i]);
  const d = ie(() => Bn($ ?? 489), [$]), { today: L, days: w } = y, { min: U, max: V } = n.axis, A = (a) => d.bottom - (a - U) / (V - U) * (d.bottom - H), Re = ie(() => Un(d, n, t), [d, n, t]), P = t.values, _e = o.map((a) => {
    const m = K(P, e * a.share);
    return m === null ? { x: d.right, y: A(P[w]), shown: !1 } : m === 0 ? { x: B, y: A(P[0]), shown: !1 } : { x: E(d, m), y: A(e * a.share), shown: !0 };
  }), Q = K(P, e), re = Q === null ? { x: d.right, y: A(P[w]), shown: !1 } : { x: E(d, Q), y: A(e), shown: !0 }, G = Q === null ? null : W(Q), [ve, Ee] = S(G === null ? "" : b(G));
  G !== null && b(G) !== ve && Ee(b(G));
  const [T, Fe] = S(null);
  _ !== null && _ !== T && Fe(_);
  const Ce = _ === null ? null : E(d, _) + he + de <= d.w ? E(d, _) + he : E(d, _) - he - de;
  pe(() => {
    i.reduced = p, i.sync({ frame: d, shape: Re, budgetY: A(e), marker: re, ticks: _e, panelX: Ce }, $ !== null);
  });
  const R = _ ?? L, He = R <= L ? `${b(R)}: ${F(n, P[R])} used, ${Math.round(P[R] / e * 100)}% of budget` : `${b(R)} forecast: ${F(n, P[R])}, likely ${se(n, t.lower[R], t.upper[R], " to ")}`, ye = (a) => {
    const m = k.current.getBoundingClientRect();
    return Math.min(w, Math.max(1, Math.round((a - m.left) / m.width * w)));
  }, Be = (a) => {
    N.current || (a.pointerType === "mouse" || a.buttons) && M(ye(a.clientX));
  }, Ue = (a) => {
    a.pointerType === "mouse" && !N.current && M(null);
  }, Ve = (a) => {
    const m = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 7, PageDown: -7 };
    let v = null;
    if (a.key in m) v = Math.min(w, Math.max(1, R + m[a.key]));
    else if (a.key === "Home") v = 1;
    else if (a.key === "End") v = w;
    else if (a.key === "Escape" && _ !== null) {
      a.preventDefault(), M(null);
      return;
    } else return;
    a.preventDefault(), M(v);
  }, D = n.budget, ge = (a) => {
    const m = Math.round((a - D.min) / D.step) * D.step + D.min;
    return Number(Math.min(D.max, Math.max(D.min, m)).toFixed(Ie(D.step)));
  }, ce = (V - U) / (d.bottom - H), ze = (a) => {
    const m = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 };
    let v;
    if (a.key in m) v = ge(e + m[a.key] * D.step);
    else if (a.key === "Home") v = D.min;
    else if (a.key === "End") v = D.max;
    else return;
    a.preventDefault(), v !== e && c(v);
  }, Ye = (a) => {
    a.button === 0 && (a.preventDefault(), a.currentTarget.focus(), a.currentTarget.setPointerCapture(a.pointerId), N.current = { pointer: a.pointerId, y: a.clientY, from: e }, i.dragY = A(e), C(!0), M(null));
  }, We = (a) => {
    const m = N.current;
    if (!m || a.pointerId !== m.pointer) return;
    const v = m.from + (m.y - a.clientY) * ce, z = Math.min(D.max, Math.max(D.min, v)), Xe = Math.abs(v - z) / ce, Ze = Math.sign(v - z) * 14 * (1 - Math.exp(-Xe / 48)) * ce;
    i.dragY = A(z + Ze), i.kick();
    const $e = ge(v);
    $e !== e && c($e);
  }, be = (a) => {
    !N.current || a.pointerId !== N.current.pointer || (N.current = null, i.dragY = null, i.kick(), C(!1));
  };
  fe(() => {
    if (!I) return;
    const a = () => {
      N.current = null, i.dragY = null, i.kick(), C(!1);
    };
    return window.addEventListener("blur", a), () => window.removeEventListener("blur", a);
  }, [I, i]);
  const oe = [];
  for (let a = U; a <= V + 1e-9; a += n.axis.step) oe.push(Number(a.toFixed(4)));
  const ee = _ === null ? 0 : te(E(d, _)), xe = _ !== null && _ > L, X = te(E(d, L)), we = `${g}-over`, ke = `${g}-under`;
  return /* @__PURE__ */ h(
    "div",
    {
      ref: x,
      className: r.chart,
      style: { height: d.h },
      onPointerDown: (a) => !i.el.zone?.contains(a.target) && M(ye(a.clientX)),
      onPointerMove: Be,
      onPointerLeave: Ue,
      onPointerCancel: () => M(null),
      children: [
        /* @__PURE__ */ h(
          "svg",
          {
            className: r.svg,
            viewBox: `0 0 ${d.w} ${d.h}`,
            width: "100%",
            height: d.h,
            role: "img",
            "aria-label": l,
            "aria-describedby": u,
            children: [
              /* @__PURE__ */ h("defs", { children: [
                /* @__PURE__ */ s("clipPath", { id: we, children: /* @__PURE__ */ s("path", { ref: (a) => {
                  i.el.clipOver = a;
                } }) }),
                /* @__PURE__ */ s("clipPath", { id: ke, children: /* @__PURE__ */ s("path", { ref: (a) => {
                  i.el.clipUnder = a;
                } }) })
              ] }),
              /* @__PURE__ */ h("g", { "aria-hidden": "true", children: [
                /* @__PURE__ */ s("rect", { className: r.future, x: X, y: H, width: d.right - X, height: d.bottom - H }),
                oe.map((a, m) => /* @__PURE__ */ s(
                  "line",
                  {
                    className: m === 0 ? r.baseline : r.grid,
                    x1: B,
                    x2: d.right,
                    y1: te(A(a)),
                    y2: te(A(a))
                  },
                  a
                )),
                Ae.map((a, m) => {
                  const v = m === Ae.length - 1 && E(d, a) + 22 > d.w;
                  return /* @__PURE__ */ s("g", { ref: (z) => {
                    i.el.axis[m] = z;
                  }, children: /* @__PURE__ */ s("text", { className: r.axis, x: v ? d.w - 1 : E(d, a), y: d.bottom + 20, textAnchor: v ? "end" : "middle", children: b(a) }) }, a);
                }),
                /* @__PURE__ */ s("line", { className: r.todayLine, x1: X, x2: X, y1: H - 8, y2: d.bottom }),
                /* @__PURE__ */ s("text", { className: r.todayLabel, x: X, y: H - 14, textAnchor: "middle", children: "Today" }),
                ["band", "forecast", "actual"].map((a, m) => /* @__PURE__ */ h("g", { children: [
                  /* @__PURE__ */ s("path", { ref: (v) => {
                    i.el.paths[m * 2] = v;
                  }, className: r[a], clipPath: `url(#${ke})` }),
                  /* @__PURE__ */ s(
                    "path",
                    {
                      ref: (v) => {
                        i.el.paths[m * 2 + 1] = v;
                      },
                      className: `${r[a]} ${r.over}`,
                      clipPath: `url(#${we})`
                    }
                  )
                ] }, a)),
                /* @__PURE__ */ s("g", { ref: (a) => {
                  i.el.budget = a;
                }, children: /* @__PURE__ */ s("line", { className: r.budget, x1: B, x2: d.right, y1: 0.5, y2: 0.5 }) }),
                o.map((a, m) => /* @__PURE__ */ h(
                  "g",
                  {
                    ref: (v) => {
                      i.el.ticks[m] = v;
                    },
                    className: r.fade,
                    style: { opacity: _e[m].shown ? 1 : 0 },
                    children: [
                      /* @__PURE__ */ s(
                        "path",
                        {
                          className: r.tick,
                          d: "M0,7V-7",
                          pathLength: 1,
                          style: { strokeDasharray: a.on ? "1 1" : "0 1", opacity: a.on ? 1 : 0 }
                        }
                      ),
                      /* @__PURE__ */ s("g", { className: r.fade, style: { opacity: a.on ? 1 : 0 }, children: /* @__PURE__ */ h("text", { className: r.tickLabel, x: -6, y: -6, textAnchor: "end", children: [
                        Math.round(a.share * 100),
                        "%"
                      ] }) })
                    ]
                  },
                  a.share
                )),
                /* @__PURE__ */ h("g", { className: r.fade, style: { opacity: re.shown ? 1 : 0 }, children: [
                  /* @__PURE__ */ s("path", { ref: (a) => {
                    i.el.drop = a;
                  }, className: r.drop }),
                  /* @__PURE__ */ s("circle", { ref: (a) => {
                    i.el.marker = a;
                  }, className: r.marker, r: 5 })
                ] }),
                /* @__PURE__ */ s("circle", { ref: (a) => {
                  i.el.todayDot = a;
                }, className: r.todayDot, r: 4, cx: X }),
                /* @__PURE__ */ h("g", { className: r.hover, style: { opacity: _ === null ? 0 : 1 }, children: [
                  /* @__PURE__ */ s("line", { className: r.hoverLine, x1: ee, x2: ee, y1: H, y2: d.bottom }),
                  /* @__PURE__ */ s("g", { style: { transform: _ === null ? "none" : `translateX(${ee}px)` }, children: /* @__PURE__ */ s(
                    "path",
                    {
                      className: r.hoverRange,
                      d: xe ? `M0,${Y(A(t.upper[_]))}V${Y(A(t.lower[_]))}` : "M0,0"
                    }
                  ) }),
                  /* @__PURE__ */ s(
                    "circle",
                    {
                      className: r.hoverDot,
                      r: 4,
                      cx: ee,
                      cy: _ === null ? 0 : A(P[_]),
                      "data-forecast": xe || void 0
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ s("div", { className: r.yLabels, "aria-hidden": "true", children: oe.map((a, m) => /* @__PURE__ */ s("span", { className: r.yLabel, style: { top: Math.round(A(a)) }, children: /* @__PURE__ */ s(J, { text: n.axis.label(a) }) }, m)) }),
        /* @__PURE__ */ s(
          "div",
          {
            ref: k,
            className: r.hit,
            style: { left: B, right: ae, bottom: Te },
            tabIndex: 0,
            role: "slider",
            "aria-label": "Inspect a day",
            "aria-orientation": "horizontal",
            "aria-valuemin": 1,
            "aria-valuemax": w,
            "aria-valuenow": R,
            "aria-valuetext": He,
            onFocus: () => M((a) => a ?? L),
            onBlur: () => M(null),
            onKeyDown: Ve
          }
        ),
        /* @__PURE__ */ s(
          "div",
          {
            ref: (a) => {
              i.el.zone = a;
            },
            className: r.zone,
            style: { left: B, right: ae },
            tabIndex: 0,
            role: "slider",
            "aria-label": `${n.label} budget`,
            "aria-orientation": "vertical",
            "aria-describedby": f,
            "aria-valuemin": D.min,
            "aria-valuemax": D.max,
            "aria-valuenow": e,
            "aria-valuetext": F(n, e),
            "data-dragging": I || void 0,
            onKeyDown: ze,
            onPointerDown: Ye,
            onPointerMove: We,
            onPointerUp: be,
            onPointerCancel: be,
            children: /* @__PURE__ */ h("span", { className: r.handle, children: [
              /* @__PURE__ */ h("svg", { className: r.grip, width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                /* @__PURE__ */ s("circle", { cx: "12", cy: "9", r: "1" }),
                /* @__PURE__ */ s("circle", { cx: "19", cy: "9", r: "1" }),
                /* @__PURE__ */ s("circle", { cx: "5", cy: "9", r: "1" }),
                /* @__PURE__ */ s("circle", { cx: "12", cy: "15", r: "1" }),
                /* @__PURE__ */ s("circle", { cx: "19", cy: "15", r: "1" }),
                /* @__PURE__ */ s("circle", { cx: "5", cy: "15", r: "1" })
              ] }),
              /* @__PURE__ */ s("span", { className: r.handleLabel, children: "Budget" }),
              /* @__PURE__ */ h("span", { className: r.handleValue, children: [
                /* @__PURE__ */ s("span", { className: r.num, children: /* @__PURE__ */ s(Se, { value: e.toFixed(Ie(D.step)) }) }),
                /* @__PURE__ */ s(J, { text: me(n) })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ s(
          "div",
          {
            ref: (a) => {
              i.el.chip = a;
            },
            className: r.when,
            style: { top: d.bottom + 6, opacity: re.shown ? 1 : 0 },
            "aria-hidden": "true",
            children: /* @__PURE__ */ s("span", { className: r.whenInner, children: /* @__PURE__ */ s(J, { text: ve }) })
          }
        ),
        T !== null && /* @__PURE__ */ h(
          "div",
          {
            ref: (a) => {
              i.el.panel = a;
            },
            className: r.panel,
            style: { top: H, width: de, opacity: _ === null ? 0 : 1 },
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ h("p", { className: r.panelHead, children: [
                /* @__PURE__ */ s("span", { children: b(T) }),
                /* @__PURE__ */ s("span", { className: r.panelTag, children: T === L ? "Today" : T < L ? "Actual" : "Forecast" })
              ] }),
              /* @__PURE__ */ s("p", { className: r.panelValue, children: F(n, P[T]) }),
              /* @__PURE__ */ s("p", { className: r.panelNote, children: T <= L ? `${Math.round(P[T] / e * 100)}% of budget` : `Likely ${se(n, t.lower[T], t.upper[T], "–")}` })
            ]
          }
        )
      ]
    }
  );
}
function Yn({
  label: n,
  options: t,
  value: e,
  onChange: c
}) {
  const o = q(null), l = q(null), u = q(!1);
  pe(() => {
    const p = o.current, g = l.current, x = () => {
      const $ = p.querySelector('[aria-pressed="true"]');
      $ && (g.style.width = `${$.offsetWidth}px`, g.style.transform = `translateX(${$.offsetLeft}px)`);
    };
    u.current ? x() : (g.style.transition = "none", x(), g.offsetWidth, g.style.transition = "", u.current = !0);
    const k = new ResizeObserver(() => {
      g.style.transition = "none", x(), g.offsetWidth, g.style.transition = "";
    });
    return k.observe(p), () => k.disconnect();
  }, [e]);
  const f = (p) => {
    const g = t.findIndex(($) => $.value === e), x = t.length, k = p.key === "ArrowRight" || p.key === "ArrowDown" ? (g + 1) % x : p.key === "ArrowLeft" || p.key === "ArrowUp" ? (g - 1 + x) % x : p.key === "Home" ? 0 : p.key === "End" ? x - 1 : -1;
    k < 0 || (p.preventDefault(), c(t[k].value), o.current?.querySelectorAll("button")[k]?.focus());
  };
  return /* @__PURE__ */ s("div", { className: r.seg, role: "group", "aria-label": n, children: /* @__PURE__ */ h("div", { ref: o, className: r.segTrack, children: [
    /* @__PURE__ */ s("span", { ref: l, className: r.segPill, "aria-hidden": "true" }),
    t.map((p) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: r.segButton,
        "aria-pressed": p.value === e,
        tabIndex: p.value === e ? 0 : -1,
        onClick: () => c(p.value),
        onKeyDown: f,
        children: /* @__PURE__ */ s("span", { className: r.segLabel, children: p.label })
      },
      p.value
    ))
  ] }) });
}
const Wn = Object.fromEntries(j.map((n) => [n.id, Je(n)])), Xn = j.map((n) => ({ value: n.id, label: n.label }));
function ue({ term: n, value: t, unit: e, foot: c, over: o }) {
  return /* @__PURE__ */ h("div", { className: r.kpi, children: [
    /* @__PURE__ */ s("dt", { children: n }),
    /* @__PURE__ */ h("dd", { className: r.value, "data-tone": o ? "over" : void 0, children: [
      /* @__PURE__ */ s("span", { className: r.num, children: /* @__PURE__ */ s(Se, { value: t }) }),
      e && /* @__PURE__ */ s(J, { className: r.unit, text: e })
    ] }),
    /* @__PURE__ */ s("dd", { className: r.foot, children: /* @__PURE__ */ s(J, { text: c }) })
  ] });
}
function Kn() {
  const n = Oe(), t = ct(), [e, c] = S(j[0].id), [o, l] = S(
    () => Object.fromEntries(j.map((d) => [d.id, d.budget.initial]))
  ), [u, f] = S(() => Ne.map((d) => d.on)), p = j.find((d) => d.id === e), g = Wn[e], x = o[e], k = at(p, g, x), { values: $, lower: O, upper: _ } = g, { today: M, days: I } = y, C = `${n}-table`, i = `${n}-note`, N = Ne.map((d, L) => ({ share: d.share, on: u[L], status: tt(et(g, x * d.share)) }));
  return /* @__PURE__ */ s("section", { className: r.root, "aria-labelledby": `${n}-title`, children: /* @__PURE__ */ h("div", { className: r.inner, children: [
    /* @__PURE__ */ h("header", { className: r.header, children: [
      /* @__PURE__ */ h("div", { className: r.heading, children: [
        /* @__PURE__ */ s("h2", { id: `${n}-title`, children: "Usage forecast" }),
        /* @__PURE__ */ s("p", { children: qe })
      ] }),
      /* @__PURE__ */ s(Yn, { label: "Metric", options: Xn, value: e, onChange: c })
    ] }),
    /* @__PURE__ */ h("div", { className: r.story, children: [
      /* @__PURE__ */ s("p", { className: r.headline, children: /* @__PURE__ */ s(Me, { text: k.headline }) }),
      /* @__PURE__ */ s("p", { className: r.detail, children: /* @__PURE__ */ s(Me, { text: k.detail }) }),
      /* @__PURE__ */ s("p", { className: r.srOnly, "aria-live": "polite", children: k.live })
    ] }),
    /* @__PURE__ */ h("dl", { className: r.kpis, children: [
      /* @__PURE__ */ s(ue, { term: "Used so far", value: ne(p, $[M]), unit: me(p), foot: `${k.usedShare}% of budget` }),
      /* @__PURE__ */ s(
        ue,
        {
          term: `Projected by ${b(I)}`,
          value: ne(p, $[I]),
          unit: me(p),
          foot: `Likely ${se(p, O[I], _[I], "–")}`
        }
      ),
      /* @__PURE__ */ s(ue, { term: "Cost above budget", value: k.costLabel, foot: k.costNote, over: k.cost > 0 })
    ] }),
    /* @__PURE__ */ s(
      zn,
      {
        metric: p,
        projection: g,
        budget: x,
        onBudget: (d) => l((L) => ({ ...L, [e]: d })),
        rules: N,
        label: k.label,
        tableId: C,
        noteId: i,
        reduced: t
      }
    ),
    /* @__PURE__ */ h("footer", { className: r.footer, children: [
      /* @__PURE__ */ h("div", { className: r.rules, role: "group", "aria-label": "Budget alerts", "aria-describedby": i, children: [
        /* @__PURE__ */ s("span", { className: r.rulesLabel, children: "Alert at" }),
        N.map((d, L) => {
          const w = Math.round(d.share * 100);
          return /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              className: r.rule,
              "aria-pressed": d.on,
              "aria-label": `${w}% of budget, ${d.status.toLowerCase()}`,
              onClick: () => f((U) => U.map((V, A) => A === L ? !V : V)),
              children: [
                /* @__PURE__ */ s("span", { className: r.check, "aria-hidden": "true", children: /* @__PURE__ */ s("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ s("path", { d: "M20 6 9 17l-5-5" }) }) }),
                /* @__PURE__ */ h("span", { className: r.rulePct, children: [
                  w,
                  "%"
                ] }),
                /* @__PURE__ */ s("span", { className: r.ruleWhen, children: /* @__PURE__ */ s(En, { text: d.status }) })
              ]
            },
            d.share
          );
        })
      ] }),
      /* @__PURE__ */ h("ul", { className: r.legend, "aria-label": "Legend", children: [
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ s("svg", { width: "16", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ s("line", { className: r.actual, x1: "1", x2: "15", y1: "4", y2: "4" }) }),
          "Actual"
        ] }),
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ s("svg", { width: "16", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ s("line", { className: r.forecast, x1: "0", x2: "16", y1: "4", y2: "4" }) }),
          "Forecast"
        ] }),
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ s("svg", { width: "12", height: "10", "aria-hidden": "true", children: /* @__PURE__ */ s("rect", { className: r.band, width: "12", height: "10", rx: "2" }) }),
          "Likely range"
        ] }),
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ s("svg", { width: "16", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ s("line", { className: `${r.actual} ${r.over}`, x1: "1", x2: "15", y1: "4", y2: "4" }) }),
          "Over budget"
        ] })
      ] }),
      /* @__PURE__ */ s("p", { className: r.srOnly, id: i, children: "Drag the budget line or use the arrow keys." })
    ] }),
    /* @__PURE__ */ s("div", { className: r.srOnly, children: /* @__PURE__ */ h("table", { id: C, children: [
      /* @__PURE__ */ h("caption", { children: [
        p.label,
        ", ",
        b(1),
        " to ",
        I,
        ", ",
        y.year
      ] }),
      /* @__PURE__ */ s("thead", { children: /* @__PURE__ */ h("tr", { children: [
        /* @__PURE__ */ s("th", { scope: "col", children: "Date" }),
        /* @__PURE__ */ s("th", { scope: "col", children: "Reading" }),
        /* @__PURE__ */ s("th", { scope: "col", children: "Likely range" })
      ] }) }),
      /* @__PURE__ */ s("tbody", { children: $.slice(1).map((d, L) => {
        const w = L + 1;
        return /* @__PURE__ */ h("tr", { children: [
          /* @__PURE__ */ s("th", { scope: "row", children: w <= M ? b(w) : `${b(w)} (forecast)` }),
          /* @__PURE__ */ s("td", { children: F(p, d) }),
          /* @__PURE__ */ s("td", { children: w <= M ? "Measured" : se(p, O[w], _[w], " to ") })
        ] }, w);
      }) })
    ] }) })
  ] }) });
}
export {
  Kn as UsageForecast
};
