import "./usage-forecast.css";
import { jsxs as h, jsx as s } from "react/jsx-runtime";
import { useId as Oe, useRef as fe, useState as re, useMemo as ee, useLayoutEffect as Ae, useEffect as Ze } from "react";
import { u as me } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as we } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { SegmentedControl as Ke } from "./segmented-control.js";
import { TextMorph as qe } from "./text-morph.js";
import { S as j } from "./chunks/spring-D7E6BJgv.js";
import { f as Ge } from "./chunks/money-BgTXC9J_.js";
import { u as Fe } from "./chunks/swap-BqmEHyVP.js";
const Je = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function Qe({ start: n, days: t }) {
  const e = /* @__PURE__ */ new Date(`${n}T00:00:00Z`), l = (o) => new Date(e.getTime() + (o - 1) * 864e5);
  return {
    days: t,
    year: e.getUTCFullYear(),
    label: (o) => Je.format(l(o)),
    weekend: (o) => {
      const i = l(o).getUTCDay();
      return i === 0 || i === 6;
    }
  };
}
const je = 2.85, et = 0.708;
function tt(n, t) {
  const { readings: e, pace: l } = n, o = e.length - 1, i = e.slice(), d = e.slice(), y = e.slice();
  for (let m = o + 1; m <= t.days; m++) {
    const N = (t.weekend(m) ? l.weekend : l.weekday) * (1 + l.growth) ** m;
    i[m] = i[m - 1] + N;
    const k = m - o, V = l.spread * (je * Math.sqrt(k) + k);
    d[m] = i[m] + V, y[m] = i[m] - V * et;
  }
  return { values: i, upper: d, lower: y, today: o, days: t.days };
}
function te(n, t) {
  if (n[0] >= t) return 0;
  for (let e = 1; e < n.length; e++)
    if (n[e] >= t) {
      const l = n[e - 1];
      return e - 1 + (t - l) / (n[e] - l);
    }
  return null;
}
const q = (n) => Math.max(1, Math.ceil(n));
function nt(n, t) {
  const e = te(n.values, t), l = n.values[n.days], o = te(n.upper, t);
  if (e === null)
    return { kind: "under", share: Math.round(l / t * 100), early: o === null ? null : q(o) };
  if (e <= n.today)
    return { kind: "passed", day: q(e), over: Math.round(n.values[n.today] / t * 100 - 100) };
  const i = te(n.lower, t);
  return { kind: "reach", day: q(e), early: q(o ?? e), late: i === null ? null : q(i) };
}
function st(n, t) {
  const e = te(n.values, t);
  return e === null ? { kind: "never" } : e === 0 ? { kind: "since" } : e <= n.today ? { kind: "reached", day: q(e) } : { kind: "expected", day: q(e) };
}
function rt(n, t) {
  switch (n.kind) {
    case "since":
      return `Since ${t.label(1)}`;
    case "reached":
      return `Reached ${t.label(n.day)}`;
    case "expected":
      return `Expected ${t.label(n.day)}`;
    case "never":
      return "Not expected";
  }
}
const ce = (n, t) => t.toFixed(n.unit.decimals), U = (n, t) => ce(n, t) + n.unit.suffix, de = (n, t, e, l) => `${ce(n, t)}${l}${U(n, e)}`, ve = (n) => n.unit.suffix.replace(" ", " ");
function at(n, t, e, l) {
  const o = l.label, i = U(n, t.values[t.days]), d = o(t.days);
  switch (e.kind) {
    case "passed":
      return {
        headline: `You passed the budget on ${o(e.day)}`,
        detail: `Usage is ${e.over === 0 ? "at the budget" : `${e.over}% over`} today and heading for ${i} by ${d}.`
      };
    case "reach": {
      const y = t.days - e.day, m = y === 0 ? "On the last day of the period" : `${y} day${y === 1 ? "" : "s"} before the period closes`, N = e.late !== null ? e.late === e.early ? "" : `, likely between ${o(e.early)} and ${o(e.late)}` : e.early < e.day ? `, as early as ${o(e.early)}` : "";
      return { headline: `At this pace you reach the budget on ${o(e.day)}`, detail: `${m}${N}.` };
    }
    case "under":
      return {
        headline: "At this pace you stay under budget",
        detail: `Heading for ${i} by ${d}, ${e.share}% of budget.${e.early === null ? "" : ` A busy week could cross it on ${o(e.early)}.`}`
      };
  }
}
function ot(n, t, e, l, o) {
  const i = nt(t, e), { headline: d, detail: y } = at(n, t, i, l), m = t.values[t.today], N = t.values[t.days], k = Math.max(0, N - e) * n.overage.price;
  return {
    outlook: i,
    headline: d,
    detail: y,
    live: `${n.label}: ${d}. ${y}`,
    label: `${n.label} this billing period: ${U(n, m)} used through ${l.label(t.today)}, forecast ${U(n, N)} by ${l.label(t.days)} against a ${U(n, e)} budget. ${d}.`,
    usedShare: Math.round(m / e * 100),
    cost: k,
    costLabel: Ge(k, o, 0),
    costNote: k > 0 ? n.overage.note : "Within budget"
  };
}
const _e = 1 / 240;
function it(n) {
  if (n <= 0) return 0;
  if (n >= 1) return 1;
  const t = (i) => 3 * 0.22 * i * (1 - i) ** 2 + 3 * 0.36 * i * i * (1 - i) + i ** 3, e = (i) => 3 * i * (1 - i) ** 2 + 3 * i * i * (1 - i) + i ** 3;
  let l = 0, o = 1;
  for (let i = 0; i < 24; i++) {
    const d = (l + o) / 2;
    t(d) < n ? l = d : o = d;
  }
  return e((l + o) / 2);
}
const lt = "_root_p7r81_1", ct = "_inner_p7r81_42", dt = "_srOnly_p7r81_50", ht = "_header_p7r81_63", ut = "_heading_p7r81_71", pt = "_story_p7r81_86", ft = "_headline_p7r81_92", mt = "_detail_p7r81_100", _t = "_words_p7r81_106", yt = "_word_p7r81_106", gt = "_wordIn_p7r81_117", bt = "_wordsOut_p7r81_122", vt = "_kpis_p7r81_145", wt = "_kpi_p7r81_145", xt = "_value_p7r81_169", kt = "_num_p7r81_185", $t = "_unit_p7r81_189", Nt = "_foot_p7r81_195", Lt = "_rise_p7r81_203", Mt = "_riseIn_p7r81_212", Dt = "_riseOut_p7r81_216", At = "_counter_p7r81_238", It = "_counterValue_p7r81_243", St = "_column_p7r81_247", Pt = "_sizer_p7r81_255", Tt = "_glyph_p7r81_259", Ot = "_symbol_p7r81_276", Ft = "_chart_p7r81_281", Et = "_svg_p7r81_286", Ct = "_future_p7r81_291", Rt = "_baseline_p7r81_295", Ut = "_grid_p7r81_299", Vt = "_axis_p7r81_303", Ht = "_todayLabel_p7r81_304", Yt = "_tickLabel_p7r81_305", zt = "_todayLine_p7r81_315", Xt = "_band_p7r81_325", Bt = "_forecast_p7r81_330", Wt = "_actual_p7r81_331", Zt = "_over_p7r81_347", Kt = "_budget_p7r81_357", qt = "_fade_p7r81_361", Gt = "_tick_p7r81_305", Jt = "_drop_p7r81_383", Qt = "_marker_p7r81_389", jt = "_todayDot_p7r81_395", en = "_hover_p7r81_401", tn = "_hoverLine_p7r81_406", nn = "_hoverRange_p7r81_410", sn = "_hoverDot_p7r81_418", rn = "_yLabels_p7r81_429", an = "_yLabel_p7r81_429", on = "_hit_p7r81_451", ln = "_zone_p7r81_459", cn = "_handle_p7r81_469", dn = "_grip_p7r81_489", hn = "_handleLabel_p7r81_505", un = "_handleValue_p7r81_510", pn = "_when_p7r81_515", fn = "_whenInner_p7r81_523", mn = "_panel_p7r81_540", _n = "_panelHead_p7r81_562", yn = "_panelTag_p7r81_570", gn = "_panelValue_p7r81_575", bn = "_panelNote_p7r81_583", vn = "_footer_p7r81_588", wn = "_rules_p7r81_596", xn = "_rulesLabel_p7r81_603", kn = "_rule_p7r81_596", $n = "_check_p7r81_638", Nn = "_rulePct_p7r81_658", Ln = "_ruleWhen_p7r81_662", Mn = "_legend_p7r81_667", a = {
  root: lt,
  inner: ct,
  srOnly: dt,
  header: ht,
  heading: ut,
  story: pt,
  headline: ft,
  detail: mt,
  words: _t,
  word: yt,
  wordIn: gt,
  "uf-word-in": "_uf-word-in_p7r81_1",
  wordsOut: bt,
  "uf-word-out": "_uf-word-out_p7r81_1",
  kpis: vt,
  kpi: wt,
  value: xt,
  num: kt,
  unit: $t,
  foot: Nt,
  rise: Lt,
  riseIn: Mt,
  "uf-rise-in": "_uf-rise-in_p7r81_1",
  riseOut: Dt,
  "uf-rise-out": "_uf-rise-out_p7r81_1",
  counter: At,
  counterValue: It,
  column: St,
  sizer: Pt,
  glyph: Tt,
  symbol: Ot,
  chart: Ft,
  svg: Et,
  future: Ct,
  baseline: Rt,
  grid: Ut,
  axis: Vt,
  todayLabel: Ht,
  tickLabel: Yt,
  todayLine: zt,
  band: Xt,
  forecast: Bt,
  actual: Wt,
  over: Zt,
  budget: Kt,
  fade: qt,
  tick: Gt,
  drop: Jt,
  marker: Qt,
  todayDot: jt,
  hover: en,
  hoverLine: tn,
  hoverRange: nn,
  hoverDot: sn,
  yLabels: rn,
  yLabel: an,
  hit: on,
  zone: ln,
  handle: cn,
  grip: dn,
  handleLabel: hn,
  handleValue: un,
  when: pn,
  whenInner: fn,
  panel: mn,
  panelHead: _n,
  panelTag: yn,
  panelValue: gn,
  panelNote: bn,
  footer: vn,
  rules: wn,
  rulesLabel: xn,
  rule: kn,
  check: $n,
  rulePct: Nn,
  ruleWhen: Ln,
  legend: Mn
};
function ae({ text: n, className: t }) {
  const { layers: e, drop: l } = Fe(n, n, we()), o = e[e.length - 1];
  return /* @__PURE__ */ h("span", { className: t ? `${a.rise} ${t}` : a.rise, children: [
    /* @__PURE__ */ s("span", { className: o.phase === "enter" ? a.riseIn : void 0, children: o.value }, o.id),
    e.slice(0, -1).map((i) => /* @__PURE__ */ s("span", { className: a.riseOut, "aria-hidden": "true", onAnimationEnd: (d) => d.target === d.currentTarget && l(i.id), children: i.value }, i.id))
  ] });
}
function Ie({ text: n }) {
  const { layers: t, drop: e } = Fe(n, n, we()), l = t[t.length - 1];
  return /* @__PURE__ */ h("span", { className: a.words, "aria-hidden": "true", children: [
    l.value.split(" ").map((o, i) => /* @__PURE__ */ s(
      "span",
      {
        className: l.phase === "enter" ? `${a.word} ${a.wordIn}` : a.word,
        style: { "--i": i },
        children: o
      },
      `${l.id}-${i}`
    )),
    t.slice(0, -1).map((o) => /* @__PURE__ */ s("span", { className: a.wordsOut, onAnimationEnd: (i) => i.target === i.currentTarget && e(o.id), children: o.value.split(" ").map((i, d) => /* @__PURE__ */ s("span", { className: a.word, children: i }, d)) }, `out-${o.id}`))
  ] });
}
const Dn = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function An({ d: n }) {
  return /* @__PURE__ */ h("span", { className: a.column, children: [
    /* @__PURE__ */ s("span", { className: a.sizer, children: n }),
    Dn.map((t) => {
      const e = (t - n + 15) % 10 - 5;
      return /* @__PURE__ */ s(
        "span",
        {
          className: a.glyph,
          "data-on": t === n || void 0,
          style: { transform: e ? `translateY(${e}em)` : "none" },
          children: t
        },
        t
      );
    })
  ] });
}
function Ee({ value: n }) {
  const t = [...n];
  return /* @__PURE__ */ h("span", { className: a.counter, children: [
    /* @__PURE__ */ s("span", { className: a.srOnly, children: n }),
    /* @__PURE__ */ s("span", { className: a.counterValue, "aria-hidden": "true", children: t.map((e, l) => {
      const o = t.length - l;
      return e >= "0" && e <= "9" ? /* @__PURE__ */ s(An, { d: Number(e) }, `d${o}`) : /* @__PURE__ */ s("span", { className: a.symbol, children: e }, `s${o}-${e}`);
    }) })
  ] });
}
const z = 52, he = 10, Y = 30, Ce = 30, ye = 176, ge = 14, In = 560, Se = 7, Pe = 22, Sn = [28, 40], Pn = 18;
function Tn(n, t, e) {
  const l = Math.max(z + he + 30, Math.round(n)), o = l >= 520 ? 264 : 232, i = l - he;
  return { w: l, h: o, right: i, bottom: o - Ce, step: (i - z) / e, today: t, days: e };
}
const R = (n, t) => z + t * n.step, le = (n) => Math.round(n) + 0.5, K = (n) => n.toFixed(2);
function On(n, t, e) {
  const l = (d) => n.bottom - (d - t.axis.min) / (t.axis.max - t.axis.min) * (n.bottom - Y), o = new Float64Array(e.days + 1 + 2 * (e.days - e.today + 1));
  let i = 0;
  for (const d of e.values) o[i++] = l(d);
  for (let d = e.today; d <= e.days; d++) o[i++] = l(e.upper[d]);
  for (let d = e.today; d <= e.days; d++) o[i++] = l(e.lower[d]);
  return o;
}
class Fn {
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
  budget = new j(0, { stiffness: 620, damping: 50, eps: 0.01, restSpeed: 0.01 });
  marker = [new j(0, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 }), new j(0, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 })];
  ticks = [];
  panel = new j(0, { stiffness: 420, damping: 40, eps: 0.01, restSpeed: 0.01 });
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
    const l = this.t === null, o = !l && (t.frame.w !== this.t.frame.w || t.frame.h !== this.t.frame.h), i = !l && this.t.shape !== t.shape, d = !l && (t.frame.days !== this.t.frame.days || t.frame.today !== this.t.frame.today);
    for (l || o || d || this.reduced || i && !e ? (this.cur = t.shape.slice(), this.morphing = !1) : i && (this.from = this.cur.slice(), this.morphStart = performance.now(), this.morphing = !0), this.t = t, this.budget.target = t.budgetY, this.marker[0].target = t.marker.x, this.marker[1].target = t.marker.y; this.ticks.length < t.ticks.length; ) this.ticks.push([new j(t.ticks[this.ticks.length].x, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 }), new j(t.ticks[this.ticks.length].y, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 })]);
    if (t.ticks.forEach((y, m) => {
      this.ticks[m][0].target = y.x, this.ticks[m][1].target = y.y;
    }), t.panelX !== null && (this.panel.target = t.panelX, this.panelShown || this.panel.snap()), this.panelShown = t.panelX !== null, l || o || this.reduced) for (const y of this.springs()) y.snap();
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
      for (this.acc += Math.min((t - this.last) / 1e3, 0.05); this.acc >= _e; ) {
        for (const o of this.springs()) o.step(_e);
        this.acc -= _e;
      }
      if (this.morphing) {
        const o = it((t - this.morphStart) / In);
        for (let i = 0; i < this.cur.length; i++) this.cur[i] = this.from[i] + (e.shape[i] - this.from[i]) * o;
        o >= 1 && (this.morphing = !1);
      }
    }
    this.last = t, this.dragY !== null && this.budget.snap(this.dragY);
    const l = this.morphing || this.springs().some((o) => !o.resting);
    if (!l) for (const o of this.springs()) o.snap();
    this.render(e), l && !document.hidden && (this.raf = requestAnimationFrame(this.frame));
  };
  set(t, e, l) {
    if (!t) return;
    let o = this.written.get(t);
    o || this.written.set(t, o = {}), o[e] !== l && (o[e] = l, e === "transform" || e === "opacity" ? t.style[e] = l : t.setAttribute(e, l));
  }
  render(t) {
    const e = t.frame, l = this.cur, { today: o, days: i } = e, d = i - o + 1, y = (f, u) => `${K(R(e, f))},${K(u)}`;
    let m = `M${y(0, l[0])}`;
    for (let f = 1; f <= o; f++) m += `L${y(f, l[f])}`;
    let N = `M${y(o, l[o])}`;
    for (let f = o + 1; f <= i; f++) N += `L${y(f, l[f])}`;
    const k = i + 1, V = k + d;
    let E = `M${y(o, l[k])}`;
    for (let f = 1; f < d; f++) E += `L${y(o + f, l[k + f])}`;
    for (let f = d - 1; f >= 0; f--) E += `L${y(o + f, l[V + f])}`;
    E += "Z";
    const S = this.el.paths;
    this.set(S[0], "d", E), this.set(S[1], "d", E), this.set(S[2], "d", N), this.set(S[3], "d", N), this.set(S[4], "d", m), this.set(S[5], "d", m), this.set(this.el.todayDot, "cy", String(l[o]));
    const F = this.budget.x;
    this.set(this.el.clipOver, "d", `M0,-60H${e.w}V${K(F)}H0Z`), this.set(this.el.clipUnder, "d", `M0,${K(F)}H${e.w}V${e.h + 60}H0Z`), this.set(this.el.budget, "transform", `translateY(${Math.round(F)}px)`), this.set(this.el.zone, "transform", `translateY(${Math.round(F) - 16}px)`);
    const [g, L] = this.marker.map((f) => f.x);
    this.set(this.el.drop, "d", `M${K(g)},${K(L)}V${e.bottom}`), this.set(this.el.marker, "cx", String(g)), this.set(this.el.marker, "cy", String(L));
    const X = Math.min(e.right - Pe, Math.max(z + Pe, g));
    this.set(this.el.chip, "transform", `translateX(${+X.toFixed(3)}px)`);
    for (const f of this.el.axis) {
      const u = f?.firstElementChild;
      if (!f || !u) continue;
      const x = Number(u.getAttribute("x")), M = u.getAttribute("text-anchor") === "end" ? x - Pn : x, [b, c] = Sn, D = t.marker.shown ? Math.min(1, Math.max(0, (Math.abs(X - M) - b) / (c - b))) : 1;
      this.set(f, "opacity", String(+D.toFixed(3)));
    }
    this.ticks.forEach(
      ([f, u], x) => this.set(this.el.ticks[x], "transform", `translateX(${+f.x.toFixed(3)}px) translateY(${+u.x.toFixed(3)}px)`)
    ), this.panelShown && this.set(this.el.panel, "transform", `translateX(${+this.panel.x.toFixed(3)}px)`);
  }
}
const Te = (n) => (String(n).split(".")[1] ?? "").length;
function En({
  metric: n,
  projection: t,
  budget: e,
  onBudget: l,
  rules: o,
  calendar: i,
  label: d,
  tableId: y,
  noteId: m,
  reduced: N
}) {
  const k = Oe(), V = fe(null), E = fe(null), [S, F] = re(null), [g, L] = re(null), [X, f] = re(!1), u = ee(() => new Fn(), []), x = fe(null);
  Ae(() => {
    const r = V.current, p = () => F(r.getBoundingClientRect().width);
    p();
    const _ = new ResizeObserver(p);
    _.observe(r);
    const Z = () => u.kick();
    return document.addEventListener("visibilitychange", Z), () => {
      _.disconnect(), document.removeEventListener("visibilitychange", Z), u.stop();
    };
  }, [u]);
  const { today: M, days: b } = t, c = ee(() => Tn(S ?? 489, M, b), [S, M, b]), D = i.label, { min: B, max: P } = n.axis, w = (r) => c.bottom - (r - B) / (P - B) * (c.bottom - Y), oe = ee(() => On(c, n, t), [c, n, t]), A = t.values, G = ee(() => Array.from({ length: Math.ceil(b / Se) }, (r, p) => 1 + p * Se), [b]), W = o.map((r) => {
    const p = te(A, e * r.share);
    return p === null ? { x: c.right, y: w(A[b]), shown: !1 } : p === 0 ? { x: z, y: w(A[0]), shown: !1 } : { x: R(c, p), y: w(e * r.share), shown: !0 };
  }), C = te(A, e), J = C === null ? { x: c.right, y: w(A[b]), shown: !1 } : { x: R(c, C), y: w(e), shown: !0 }, H = C === null ? null : q(C), [ne, v] = re(H === null ? "" : D(H));
  H !== null && D(H) !== ne && v(D(H));
  const [I, T] = re(null);
  g !== null && g !== I && T(g);
  const se = g === null ? null : R(c, g) + ge + ye <= c.w ? R(c, g) + ge : R(c, g) - ge - ye;
  Ae(() => {
    u.reduced = N, u.sync({ frame: c, shape: oe, budgetY: w(e), marker: J, ticks: W, panelX: se }, S !== null);
  });
  const O = g ?? M, Re = O <= M ? `${D(O)}: ${U(n, A[O])} used, ${Math.round(A[O] / e * 100)}% of budget` : `${D(O)} forecast: ${U(n, A[O])}, likely ${de(n, t.lower[O], t.upper[O], " to ")}`, xe = (r) => {
    const p = E.current.getBoundingClientRect();
    return Math.min(b, Math.max(1, Math.round((r - p.left) / p.width * b)));
  }, Ue = (r) => {
    x.current || (r.pointerType === "mouse" || r.buttons) && L(xe(r.clientX));
  }, Ve = (r) => {
    r.pointerType === "mouse" && !x.current && L(null);
  }, He = (r) => {
    const p = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 7, PageDown: -7 };
    let _ = null;
    if (r.key in p) _ = Math.min(b, Math.max(1, O + p[r.key]));
    else if (r.key === "Home") _ = 1;
    else if (r.key === "End") _ = b;
    else if (r.key === "Escape" && g !== null) {
      r.preventDefault(), L(null);
      return;
    } else return;
    r.preventDefault(), L(_);
  }, $ = n.budget, ke = (r) => {
    const p = Math.round((r - $.min) / $.step) * $.step + $.min;
    return Number(Math.min($.max, Math.max($.min, p)).toFixed(Te($.step)));
  }, ue = (P - B) / (c.bottom - Y), Ye = (r) => {
    const p = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 };
    let _;
    if (r.key in p) _ = ke(e + p[r.key] * $.step);
    else if (r.key === "Home") _ = $.min;
    else if (r.key === "End") _ = $.max;
    else return;
    r.preventDefault(), _ !== e && l(_);
  }, ze = (r) => {
    r.button === 0 && (r.preventDefault(), r.currentTarget.focus(), r.currentTarget.setPointerCapture(r.pointerId), x.current = { pointer: r.pointerId, y: r.clientY, from: e }, u.dragY = w(e), f(!0), L(null));
  }, Xe = (r) => {
    const p = x.current;
    if (!p || r.pointerId !== p.pointer) return;
    const _ = p.from + (p.y - r.clientY) * ue, Z = Math.min($.max, Math.max($.min, _)), Be = Math.abs(_ - Z) / ue, We = Math.sign(_ - Z) * 14 * (1 - Math.exp(-Be / 48)) * ue;
    u.dragY = w(Z + We), u.kick();
    const De = ke(_);
    De !== e && l(De);
  }, $e = (r) => {
    !x.current || r.pointerId !== x.current.pointer || (x.current = null, u.dragY = null, u.kick(), f(!1));
  };
  Ze(() => {
    if (!X) return;
    const r = () => {
      x.current = null, u.dragY = null, u.kick(), f(!1);
    };
    return window.addEventListener("blur", r), () => window.removeEventListener("blur", r);
  }, [X, u]);
  const pe = [];
  for (let r = B; r <= P + 1e-9; r += n.axis.step) pe.push(Number(r.toFixed(4)));
  const ie = g === null ? 0 : le(R(c, g)), Ne = g !== null && g > M, Q = le(R(c, M)), Le = `${k}-over`, Me = `${k}-under`;
  return /* @__PURE__ */ h(
    "div",
    {
      ref: V,
      className: a.chart,
      style: { height: c.h },
      onPointerDown: (r) => !u.el.zone?.contains(r.target) && L(xe(r.clientX)),
      onPointerMove: Ue,
      onPointerLeave: Ve,
      onPointerCancel: () => L(null),
      children: [
        /* @__PURE__ */ h(
          "svg",
          {
            className: a.svg,
            viewBox: `0 0 ${c.w} ${c.h}`,
            width: "100%",
            height: c.h,
            role: "img",
            "aria-label": d,
            "aria-describedby": y,
            children: [
              /* @__PURE__ */ h("defs", { children: [
                /* @__PURE__ */ s("clipPath", { id: Le, children: /* @__PURE__ */ s("path", { ref: (r) => {
                  u.el.clipOver = r;
                } }) }),
                /* @__PURE__ */ s("clipPath", { id: Me, children: /* @__PURE__ */ s("path", { ref: (r) => {
                  u.el.clipUnder = r;
                } }) })
              ] }),
              /* @__PURE__ */ h("g", { "aria-hidden": "true", children: [
                /* @__PURE__ */ s("rect", { className: a.future, x: Q, y: Y, width: c.right - Q, height: c.bottom - Y }),
                pe.map((r, p) => /* @__PURE__ */ s(
                  "line",
                  {
                    className: p === 0 ? a.baseline : a.grid,
                    x1: z,
                    x2: c.right,
                    y1: le(w(r)),
                    y2: le(w(r))
                  },
                  r
                )),
                G.map((r, p) => {
                  const _ = p === G.length - 1 && R(c, r) + 22 > c.w;
                  return /* @__PURE__ */ s("g", { ref: (Z) => {
                    u.el.axis[p] = Z;
                  }, children: /* @__PURE__ */ s("text", { className: a.axis, x: _ ? c.w - 1 : R(c, r), y: c.bottom + 20, textAnchor: _ ? "end" : "middle", children: D(r) }) }, r);
                }),
                /* @__PURE__ */ s("line", { className: a.todayLine, x1: Q, x2: Q, y1: Y - 8, y2: c.bottom }),
                /* @__PURE__ */ s("text", { className: a.todayLabel, x: Q, y: Y - 14, textAnchor: "middle", children: "Today" }),
                ["band", "forecast", "actual"].map((r, p) => /* @__PURE__ */ h("g", { children: [
                  /* @__PURE__ */ s("path", { ref: (_) => {
                    u.el.paths[p * 2] = _;
                  }, className: a[r], clipPath: `url(#${Me})` }),
                  /* @__PURE__ */ s(
                    "path",
                    {
                      ref: (_) => {
                        u.el.paths[p * 2 + 1] = _;
                      },
                      className: `${a[r]} ${a.over}`,
                      clipPath: `url(#${Le})`
                    }
                  )
                ] }, r)),
                /* @__PURE__ */ s("g", { ref: (r) => {
                  u.el.budget = r;
                }, children: /* @__PURE__ */ s("line", { className: a.budget, x1: z, x2: c.right, y1: 0.5, y2: 0.5 }) }),
                o.map((r, p) => /* @__PURE__ */ h(
                  "g",
                  {
                    ref: (_) => {
                      u.el.ticks[p] = _;
                    },
                    className: a.fade,
                    style: { opacity: W[p].shown ? 1 : 0 },
                    children: [
                      /* @__PURE__ */ s(
                        "path",
                        {
                          className: a.tick,
                          d: "M0,7V-7",
                          pathLength: 1,
                          style: { strokeDasharray: r.on ? "1 1" : "0 1", opacity: r.on ? 1 : 0 }
                        }
                      ),
                      /* @__PURE__ */ s("g", { className: a.fade, style: { opacity: r.on ? 1 : 0 }, children: /* @__PURE__ */ h("text", { className: a.tickLabel, x: -6, y: -6, textAnchor: "end", children: [
                        Math.round(r.share * 100),
                        "%"
                      ] }) })
                    ]
                  },
                  r.share
                )),
                /* @__PURE__ */ h("g", { className: a.fade, style: { opacity: J.shown ? 1 : 0 }, children: [
                  /* @__PURE__ */ s("path", { ref: (r) => {
                    u.el.drop = r;
                  }, className: a.drop }),
                  /* @__PURE__ */ s("circle", { ref: (r) => {
                    u.el.marker = r;
                  }, className: a.marker, r: 5 })
                ] }),
                /* @__PURE__ */ s("circle", { ref: (r) => {
                  u.el.todayDot = r;
                }, className: a.todayDot, r: 4, cx: Q }),
                /* @__PURE__ */ h("g", { className: a.hover, style: { opacity: g === null ? 0 : 1 }, children: [
                  /* @__PURE__ */ s("line", { className: a.hoverLine, x1: ie, x2: ie, y1: Y, y2: c.bottom }),
                  /* @__PURE__ */ s("g", { style: { transform: g === null ? "none" : `translateX(${ie}px)` }, children: /* @__PURE__ */ s(
                    "path",
                    {
                      className: a.hoverRange,
                      d: Ne ? `M0,${K(w(t.upper[g]))}V${K(w(t.lower[g]))}` : "M0,0"
                    }
                  ) }),
                  /* @__PURE__ */ s(
                    "circle",
                    {
                      className: a.hoverDot,
                      r: 4,
                      cx: ie,
                      cy: g === null ? 0 : w(A[g]),
                      "data-forecast": Ne || void 0
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ s("div", { className: a.yLabels, "aria-hidden": "true", children: pe.map((r, p) => /* @__PURE__ */ s("span", { className: a.yLabel, style: { top: Math.round(w(r)) }, children: /* @__PURE__ */ s(ae, { text: n.axis.label(r) }) }, p)) }),
        /* @__PURE__ */ s(
          "div",
          {
            ref: E,
            className: a.hit,
            style: { left: z, right: he, bottom: Ce },
            tabIndex: 0,
            role: "slider",
            "aria-label": "Inspect a day",
            "aria-orientation": "horizontal",
            "aria-valuemin": 1,
            "aria-valuemax": b,
            "aria-valuenow": O,
            "aria-valuetext": Re,
            onFocus: () => L((r) => r ?? M),
            onBlur: () => L(null),
            onKeyDown: He
          }
        ),
        /* @__PURE__ */ s(
          "div",
          {
            ref: (r) => {
              u.el.zone = r;
            },
            className: a.zone,
            style: { left: z, right: he },
            tabIndex: 0,
            role: "slider",
            "aria-label": `${n.label} budget`,
            "aria-orientation": "vertical",
            "aria-describedby": m,
            "aria-valuemin": $.min,
            "aria-valuemax": $.max,
            "aria-valuenow": e,
            "aria-valuetext": U(n, e),
            "data-dragging": X || void 0,
            onKeyDown: Ye,
            onPointerDown: ze,
            onPointerMove: Xe,
            onPointerUp: $e,
            onPointerCancel: $e,
            children: /* @__PURE__ */ h("span", { className: a.handle, children: [
              /* @__PURE__ */ h("svg", { className: a.grip, width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                /* @__PURE__ */ s("circle", { cx: "12", cy: "9", r: "1" }),
                /* @__PURE__ */ s("circle", { cx: "19", cy: "9", r: "1" }),
                /* @__PURE__ */ s("circle", { cx: "5", cy: "9", r: "1" }),
                /* @__PURE__ */ s("circle", { cx: "12", cy: "15", r: "1" }),
                /* @__PURE__ */ s("circle", { cx: "19", cy: "15", r: "1" }),
                /* @__PURE__ */ s("circle", { cx: "5", cy: "15", r: "1" })
              ] }),
              /* @__PURE__ */ s("span", { className: a.handleLabel, children: "Budget" }),
              /* @__PURE__ */ h("span", { className: a.handleValue, children: [
                /* @__PURE__ */ s("span", { className: a.num, children: /* @__PURE__ */ s(Ee, { value: e.toFixed(Te($.step)) }) }),
                /* @__PURE__ */ s(ae, { text: ve(n) })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ s(
          "div",
          {
            ref: (r) => {
              u.el.chip = r;
            },
            className: a.when,
            style: { top: c.bottom + 6, opacity: J.shown ? 1 : 0 },
            "aria-hidden": "true",
            children: /* @__PURE__ */ s("span", { className: a.whenInner, children: /* @__PURE__ */ s(ae, { text: ne }) })
          }
        ),
        I !== null && /* @__PURE__ */ h(
          "div",
          {
            ref: (r) => {
              u.el.panel = r;
            },
            className: a.panel,
            style: { top: Y, width: ye, opacity: g === null ? 0 : 1 },
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ h("p", { className: a.panelHead, children: [
                /* @__PURE__ */ s("span", { children: D(I) }),
                /* @__PURE__ */ s("span", { className: a.panelTag, children: I === M ? "Today" : I < M ? "Actual" : "Forecast" })
              ] }),
              /* @__PURE__ */ s("p", { className: a.panelValue, children: U(n, A[I]) }),
              /* @__PURE__ */ s("p", { className: a.panelNote, children: I <= M ? `${Math.round(A[I] / e * 100)}% of budget` : `Likely ${de(n, t.lower[I], t.upper[I], "–")}` })
            ]
          }
        )
      ]
    }
  );
}
const Cn = [
  { share: 0.5, on: !1 },
  { share: 0.8, on: !0 },
  { share: 1, on: !0 }
];
function be({ term: n, value: t, unit: e, foot: l, over: o }) {
  return /* @__PURE__ */ h("div", { className: a.kpi, children: [
    /* @__PURE__ */ s("dt", { children: n }),
    /* @__PURE__ */ h("dd", { className: a.value, "data-tone": o ? "over" : void 0, children: [
      /* @__PURE__ */ s("span", { className: a.num, children: /* @__PURE__ */ s(Ee, { value: t }) }),
      e && /* @__PURE__ */ s(ae, { className: a.unit, text: e })
    ] }),
    /* @__PURE__ */ s("dd", { className: a.foot, children: /* @__PURE__ */ s(ae, { text: l }) })
  ] });
}
function Zn({
  metrics: n,
  period: t,
  subtitle: e,
  metricId: l,
  defaultMetricId: o,
  onMetricIdChange: i,
  budgets: d,
  defaultBudgets: y = {},
  onBudgetsChange: m,
  rules: N,
  defaultRules: k = Cn,
  onRulesChange: V,
  currency: E = "USD",
  className: S
}) {
  const F = Oe(), g = we(), [L, X] = me(l, o ?? n[0]?.id ?? "", i), [f, u] = me(d, y, m), [x, M] = me(N, k, V), b = ee(() => Qe(t), [t.start, t.days]), c = n.find((v) => v.id === L) ?? n[0], D = ee(() => tt(c, b), [c, b]), B = f[c.id] ?? c.budget.max, P = ot(c, D, B, b, E), { values: w, lower: oe, upper: A, today: G, days: W } = D, C = b.label, J = `${F}-table`, H = `${F}-note`, ne = x.map((v) => ({ share: v.share, on: v.on, status: rt(st(D, B * v.share), b) }));
  return /* @__PURE__ */ s("section", { className: [a.root, S].filter(Boolean).join(" "), "aria-labelledby": `${F}-title`, children: /* @__PURE__ */ h("div", { className: a.inner, children: [
    /* @__PURE__ */ h("header", { className: a.header, children: [
      /* @__PURE__ */ h("div", { className: a.heading, children: [
        /* @__PURE__ */ s("h2", { id: `${F}-title`, children: "Usage forecast" }),
        e && /* @__PURE__ */ s("p", { children: e })
      ] }),
      /* @__PURE__ */ s(
        Ke,
        {
          label: "Metric",
          options: n.map((v) => ({ value: v.id, label: v.label })),
          value: c.id,
          onValueChange: X
        }
      )
    ] }),
    /* @__PURE__ */ h("div", { className: a.story, children: [
      /* @__PURE__ */ s("p", { className: a.headline, children: /* @__PURE__ */ s(Ie, { text: P.headline }) }),
      /* @__PURE__ */ s("p", { className: a.detail, children: /* @__PURE__ */ s(Ie, { text: P.detail }) }),
      /* @__PURE__ */ s("p", { className: a.srOnly, "aria-live": "polite", children: P.live })
    ] }),
    /* @__PURE__ */ h("dl", { className: a.kpis, children: [
      /* @__PURE__ */ s(be, { term: "Used so far", value: ce(c, w[G]), unit: ve(c), foot: `${P.usedShare}% of budget` }),
      /* @__PURE__ */ s(
        be,
        {
          term: `Projected by ${C(W)}`,
          value: ce(c, w[W]),
          unit: ve(c),
          foot: `Likely ${de(c, oe[W], A[W], "–")}`
        }
      ),
      /* @__PURE__ */ s(be, { term: "Cost above budget", value: P.costLabel, foot: P.costNote, over: P.cost > 0 })
    ] }),
    /* @__PURE__ */ s(
      En,
      {
        metric: c,
        projection: D,
        budget: B,
        onBudget: (v) => u({ ...f, [c.id]: v }),
        rules: ne,
        calendar: b,
        label: P.label,
        tableId: J,
        noteId: H,
        reduced: g
      }
    ),
    /* @__PURE__ */ h("footer", { className: a.footer, children: [
      /* @__PURE__ */ h("div", { className: a.rules, role: "group", "aria-label": "Budget alerts", "aria-describedby": H, children: [
        /* @__PURE__ */ s("span", { className: a.rulesLabel, children: "Alert at" }),
        ne.map((v, I) => {
          const T = Math.round(v.share * 100);
          return /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              className: a.rule,
              "aria-pressed": v.on,
              "aria-label": `${T}% of budget, ${v.status.toLowerCase()}`,
              onClick: () => M(x.map((se, O) => O === I ? { ...se, on: !se.on } : se)),
              children: [
                /* @__PURE__ */ s("span", { className: a.check, "aria-hidden": "true", children: /* @__PURE__ */ s("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ s("path", { d: "M20 6 9 17l-5-5" }) }) }),
                /* @__PURE__ */ h("span", { className: a.rulePct, children: [
                  T,
                  "%"
                ] }),
                /* @__PURE__ */ s("span", { className: a.ruleWhen, children: /* @__PURE__ */ s(qe, { children: v.status }) })
              ]
            },
            v.share
          );
        })
      ] }),
      /* @__PURE__ */ h("ul", { className: a.legend, "aria-label": "Legend", children: [
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ s("svg", { width: "16", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ s("line", { className: a.actual, x1: "1", x2: "15", y1: "4", y2: "4" }) }),
          "Actual"
        ] }),
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ s("svg", { width: "16", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ s("line", { className: a.forecast, x1: "0", x2: "16", y1: "4", y2: "4" }) }),
          "Forecast"
        ] }),
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ s("svg", { width: "12", height: "10", "aria-hidden": "true", children: /* @__PURE__ */ s("rect", { className: a.band, width: "12", height: "10", rx: "2" }) }),
          "Likely range"
        ] }),
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ s("svg", { width: "16", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ s("line", { className: `${a.actual} ${a.over}`, x1: "1", x2: "15", y1: "4", y2: "4" }) }),
          "Over budget"
        ] })
      ] }),
      /* @__PURE__ */ s("p", { className: a.srOnly, id: H, children: "Drag the budget line or use the arrow keys." })
    ] }),
    /* @__PURE__ */ s("div", { className: a.srOnly, children: /* @__PURE__ */ h("table", { id: J, children: [
      /* @__PURE__ */ h("caption", { children: [
        c.label,
        ", ",
        C(1),
        " to ",
        C(W),
        ", ",
        b.year
      ] }),
      /* @__PURE__ */ s("thead", { children: /* @__PURE__ */ h("tr", { children: [
        /* @__PURE__ */ s("th", { scope: "col", children: "Date" }),
        /* @__PURE__ */ s("th", { scope: "col", children: "Reading" }),
        /* @__PURE__ */ s("th", { scope: "col", children: "Likely range" })
      ] }) }),
      /* @__PURE__ */ s("tbody", { children: w.slice(1).map((v, I) => {
        const T = I + 1;
        return /* @__PURE__ */ h("tr", { children: [
          /* @__PURE__ */ s("th", { scope: "row", children: T <= G ? C(T) : `${C(T)} (forecast)` }),
          /* @__PURE__ */ s("td", { children: U(c, v) }),
          /* @__PURE__ */ s("td", { children: T <= G ? "Measured" : de(c, oe[T], A[T], " to ") })
        ] }, T);
      }) })
    ] }) })
  ] }) });
}
export {
  Zn as UsageForecast
};
