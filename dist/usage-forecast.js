import "./usage-forecast.css";
import "./pui-foundation.css";
import { jsxs as h, jsx as n } from "react/jsx-runtime";
/* empty css                               */
import { IconGripHorizontal as Ke, IconCheck as Ge } from "@tabler/icons-react";
import { useId as Ce, useRef as Se, useState as re, useMemo as te, useLayoutEffect as Ae } from "react";
import { u as fe } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as $e } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as qe } from "./segmented-control.js";
import { TextMorph as Je } from "./text-morph.js";
import { isComposing as Qe } from "@ui-sdk/core";
import { r as Te } from "./chunks/keyboard-CWo-RCLL.js";
import { u as je } from "./chunks/use-drag-DxpD1QCo.js";
import { S as ee } from "./chunks/spring-COn8k6aB.js";
import { f as et } from "./chunks/money-BgTXC9J_.js";
import { u as Ee } from "./chunks/swap-BgkkopKK.js";
const tt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function st({ start: s, days: t }) {
  const e = /* @__PURE__ */ new Date(`${s}T00:00:00Z`), i = (r) => new Date(e.getTime() + (r - 1) * 864e5);
  return {
    days: t,
    year: e.getUTCFullYear(),
    label: (r) => tt.format(i(r)),
    weekend: (r) => {
      const l = i(r).getUTCDay();
      return l === 0 || l === 6;
    }
  };
}
const nt = 2.85, at = 0.708;
function rt(s, t) {
  const { readings: e, pace: i } = s, r = e.length - 1, l = e.slice(), d = e.slice(), g = e.slice();
  for (let m = r + 1; m <= t.days; m++) {
    const k = (t.weekend(m) ? i.weekend : i.weekday) * (1 + i.growth) ** m;
    l[m] = l[m - 1] + k;
    const $ = m - r, z = i.spread * (nt * Math.sqrt($) + $);
    d[m] = l[m] + z, g[m] = l[m] - z * at;
  }
  return { values: l, upper: d, lower: g, today: r, days: t.days };
}
function se(s, t) {
  if (s[0] >= t) return 0;
  for (let e = 1; e < s.length; e++)
    if (s[e] >= t) {
      const i = s[e - 1];
      return e - 1 + (t - i) / (s[e] - i);
    }
  return null;
}
const K = (s) => Math.max(1, Math.ceil(s));
function ot(s, t) {
  const e = se(s.values, t), i = s.values[s.days], r = se(s.upper, t);
  if (e === null)
    return { kind: "under", share: Math.round(i / t * 100), early: r === null ? null : K(r) };
  if (e <= s.today)
    return { kind: "passed", day: K(e), over: Math.round(s.values[s.today] / t * 100 - 100) };
  const l = se(s.lower, t);
  return { kind: "reach", day: K(e), early: K(r ?? e), late: l === null ? null : K(l) };
}
function it(s, t) {
  const e = se(s.values, t);
  return e === null ? { kind: "never" } : e === 0 ? { kind: "since" } : e <= s.today ? { kind: "reached", day: K(e) } : { kind: "expected", day: K(e) };
}
function lt(s, t) {
  switch (s.kind) {
    case "since":
      return `Since ${t.label(1)}`;
    case "reached":
      return `Reached ${t.label(s.day)}`;
    case "expected":
      return `Expected ${t.label(s.day)}`;
    case "never":
      return "Not expected";
  }
}
const de = (s, t) => t.toFixed(s.unit.decimals), R = (s, t) => de(s, t) + s.unit.suffix, he = (s, t, e, i) => `${de(s, t)}${i}${R(s, e)}`, we = (s) => s.unit.suffix.replace(" ", " ");
function ct(s, t, e, i) {
  const r = i.label, l = R(s, t.values[t.days]), d = r(t.days);
  switch (e.kind) {
    case "passed":
      return {
        headline: `You passed the budget on ${r(e.day)}`,
        detail: `Usage is ${e.over === 0 ? "at the budget" : `${e.over}% over`} today and heading for ${l} by ${d}.`
      };
    case "reach": {
      const g = t.days - e.day, m = g === 0 ? "On the last day of the period" : `${g} day${g === 1 ? "" : "s"} before the period closes`, k = e.late !== null ? e.late === e.early ? "" : `, likely between ${r(e.early)} and ${r(e.late)}` : e.early < e.day ? `, as early as ${r(e.early)}` : "";
      return { headline: `At this pace you reach the budget on ${r(e.day)}`, detail: `${m}${k}.` };
    }
    case "under":
      return {
        headline: "At this pace you stay under budget",
        detail: `Heading for ${l} by ${d}, ${e.share}% of budget.${e.early === null ? "" : ` A busy week could cross it on ${r(e.early)}.`}`
      };
  }
}
function dt(s, t, e, i, r) {
  const l = ot(t, e), { headline: d, detail: g } = ct(s, t, l, i), m = t.values[t.today], k = t.values[t.days], $ = Math.max(0, k - e) * s.overage.price;
  return {
    outlook: l,
    headline: d,
    detail: g,
    live: `${s.label}: ${d}. ${g}`,
    label: `${s.label} this billing period: ${R(s, m)} used through ${i.label(t.today)}, forecast ${R(s, k)} by ${i.label(t.days)} against a ${R(s, e)} budget. ${d}.`,
    usedShare: Math.round(m / e * 100),
    cost: $,
    costLabel: et($, r, 0),
    costNote: $ > 0 ? s.overage.note : "Within budget"
  };
}
const _e = 1 / 240;
function ht(s) {
  if (s <= 0) return 0;
  if (s >= 1) return 1;
  const t = (l) => 3 * 0.22 * l * (1 - l) ** 2 + 3 * 0.36 * l * l * (1 - l) + l ** 3, e = (l) => 3 * l * (1 - l) ** 2 + 3 * l * l * (1 - l) + l ** 3;
  let i = 0, r = 1;
  for (let l = 0; l < 24; l++) {
    const d = (i + r) / 2;
    t(d) < s ? i = d : r = d;
  }
  return e((i + r) / 2);
}
const ut = "_root_1uyg2_1", yt = "_inner_1uyg2_23", pt = "_srOnly_1uyg2_31", mt = "_header_1uyg2_44", gt = "_heading_1uyg2_52", ft = "_story_1uyg2_65", _t = "_headline_1uyg2_74", bt = "_detail_1uyg2_82", vt = "_words_1uyg2_88", xt = "_word_1uyg2_88", wt = "_wordIn_1uyg2_99", $t = "_wordsOut_1uyg2_104", kt = "_kpis_1uyg2_127", Nt = "_kpi_1uyg2_127", Lt = "_value_1uyg2_151", Mt = "_num_1uyg2_168", Dt = "_unit_1uyg2_172", St = "_foot_1uyg2_178", At = "_rise_1uyg2_186", Tt = "_riseIn_1uyg2_195", It = "_riseOut_1uyg2_199", Ot = "_counter_1uyg2_221", Ft = "_counterValue_1uyg2_226", Pt = "_column_1uyg2_230", Ct = "_sizer_1uyg2_238", Et = "_glyph_1uyg2_242", Rt = "_symbol_1uyg2_259", zt = "_chart_1uyg2_264", Vt = "_svg_1uyg2_269", Ht = "_future_1uyg2_274", Ut = "_baseline_1uyg2_278", Yt = "_grid_1uyg2_282", Xt = "_axis_1uyg2_286", Wt = "_todayLabel_1uyg2_287", Bt = "_tickLabel_1uyg2_288", Zt = "_todayLine_1uyg2_298", Kt = "_band_1uyg2_308", Gt = "_forecast_1uyg2_313", qt = "_actual_1uyg2_314", Jt = "_over_1uyg2_330", Qt = "_budget_1uyg2_340", jt = "_fade_1uyg2_344", es = "_tick_1uyg2_288", ts = "_drop_1uyg2_366", ss = "_marker_1uyg2_372", ns = "_todayDot_1uyg2_378", as = "_hover_1uyg2_384", rs = "_hoverLine_1uyg2_389", os = "_hoverRange_1uyg2_393", is = "_hoverDot_1uyg2_401", ls = "_yLabels_1uyg2_412", cs = "_yLabel_1uyg2_412", ds = "_hit_1uyg2_434", hs = "_zone_1uyg2_442", us = "_handle_1uyg2_452", ys = "_grip_1uyg2_472", ps = "_rule_1uyg2_495", ms = "_handleLabel_1uyg2_501", gs = "_handleValue_1uyg2_506", fs = "_when_1uyg2_511", _s = "_whenInner_1uyg2_521", bs = "_panel_1uyg2_538", vs = "_panelHead_1uyg2_557", xs = "_panelTag_1uyg2_565", ws = "_panelValue_1uyg2_570", $s = "_panelNote_1uyg2_578", ks = "_footer_1uyg2_583", Ns = "_rules_1uyg2_591", Ls = "_rulesLabel_1uyg2_598", Ms = "_check_1uyg2_628", Ds = "_rulePct_1uyg2_649", Ss = "_ruleWhen_1uyg2_653", As = "_legend_1uyg2_658", a = {
  root: ut,
  inner: yt,
  srOnly: pt,
  header: mt,
  heading: gt,
  story: ft,
  headline: _t,
  detail: bt,
  words: vt,
  word: xt,
  wordIn: wt,
  "uf-word-in": "_uf-word-in_1uyg2_1",
  wordsOut: $t,
  "uf-word-out": "_uf-word-out_1uyg2_1",
  kpis: kt,
  kpi: Nt,
  value: Lt,
  num: Mt,
  unit: Dt,
  foot: St,
  rise: At,
  riseIn: Tt,
  "uf-rise-in": "_uf-rise-in_1uyg2_1",
  riseOut: It,
  "uf-rise-out": "_uf-rise-out_1uyg2_1",
  counter: Ot,
  counterValue: Ft,
  column: Pt,
  sizer: Ct,
  glyph: Et,
  symbol: Rt,
  chart: zt,
  svg: Vt,
  future: Ht,
  baseline: Ut,
  grid: Yt,
  axis: Xt,
  todayLabel: Wt,
  tickLabel: Bt,
  todayLine: Zt,
  band: Kt,
  forecast: Gt,
  actual: qt,
  over: Jt,
  budget: Qt,
  fade: jt,
  tick: es,
  drop: ts,
  marker: ss,
  todayDot: ns,
  hover: as,
  hoverLine: rs,
  hoverRange: os,
  hoverDot: is,
  yLabels: ls,
  yLabel: cs,
  hit: ds,
  zone: hs,
  handle: us,
  grip: ys,
  rule: ps,
  handleLabel: ms,
  handleValue: gs,
  when: fs,
  whenInner: _s,
  panel: bs,
  panelHead: vs,
  panelTag: xs,
  panelValue: ws,
  panelNote: $s,
  footer: ks,
  rules: Ns,
  rulesLabel: Ls,
  check: Ms,
  rulePct: Ds,
  ruleWhen: Ss,
  legend: As
};
function oe({ text: s, className: t }) {
  const { layers: e, drop: i } = Ee(s, s, $e()), r = e[e.length - 1];
  return /* @__PURE__ */ h("span", { className: t ? `${a.rise} ${t}` : a.rise, children: [
    /* @__PURE__ */ n("span", { className: r.phase === "enter" ? a.riseIn : void 0, children: r.value }, r.id),
    e.slice(0, -1).map((l) => /* @__PURE__ */ n("span", { className: a.riseOut, "aria-hidden": "true", onAnimationEnd: (d) => d.target === d.currentTarget && i(l.id), children: l.value }, l.id))
  ] });
}
function Ie({ text: s }) {
  const { layers: t, drop: e } = Ee(s, s, $e()), i = t[t.length - 1];
  return /* @__PURE__ */ h("span", { className: a.words, "aria-hidden": "true", children: [
    i.value.split(" ").map((r, l) => /* @__PURE__ */ n(
      "span",
      {
        className: i.phase === "enter" ? `${a.word} ${a.wordIn}` : a.word,
        style: { "--i": l },
        children: r
      },
      `${i.id}-${l}`
    )),
    t.slice(0, -1).map((r) => /* @__PURE__ */ n("span", { className: a.wordsOut, onAnimationEnd: (l) => l.target === l.currentTarget && e(r.id), children: r.value.split(" ").map((l, d) => /* @__PURE__ */ n("span", { className: a.word, children: l }, d)) }, `out-${r.id}`))
  ] });
}
const Ts = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function Is({ d: s }) {
  return /* @__PURE__ */ h("span", { className: a.column, children: [
    /* @__PURE__ */ n("span", { className: a.sizer, children: s }),
    Ts.map((t) => {
      const e = (t - s + 15) % 10 - 5;
      return /* @__PURE__ */ n(
        "span",
        {
          className: a.glyph,
          "data-on": t === s || void 0,
          style: { transform: e ? `translateY(${e}em)` : "none" },
          children: t
        },
        t
      );
    })
  ] });
}
function Re({ value: s }) {
  const t = [...s];
  return /* @__PURE__ */ h("span", { className: a.counter, children: [
    /* @__PURE__ */ n("span", { className: a.srOnly, children: s }),
    /* @__PURE__ */ n("span", { className: a.counterValue, "aria-hidden": "true", children: t.map((e, i) => {
      const r = t.length - i;
      return e >= "0" && e <= "9" ? /* @__PURE__ */ n(Is, { d: Number(e) }, `d${r}`) : /* @__PURE__ */ n("span", { className: a.symbol, children: e }, `s${r}-${e}`);
    }) })
  ] });
}
const Y = 52, ue = 10, U = 30, ze = 30, be = 176, ve = 14, Os = 560, Oe = 7, Fe = 28, Fs = [48, 60], Ps = 18;
function Cs(s, t, e) {
  const i = Math.max(Y + ue + 30, Math.round(s)), r = i >= 520 ? 264 : 232, l = i - ue;
  return { w: i, h: r, right: l, bottom: r - ze, step: (l - Y) / e, today: t, days: e };
}
const E = (s, t) => Y + t * s.step, ce = (s) => Math.round(s) + 0.5, Z = (s) => s.toFixed(2);
function Es(s, t, e) {
  const i = (d) => s.bottom - (d - t.axis.min) / (t.axis.max - t.axis.min) * (s.bottom - U), r = new Float64Array(e.days + 1 + 2 * (e.days - e.today + 1));
  let l = 0;
  for (const d of e.values) r[l++] = i(d);
  for (let d = e.today; d <= e.days; d++) r[l++] = i(e.upper[d]);
  for (let d = e.today; d <= e.days; d++) r[l++] = i(e.lower[d]);
  return r;
}
class Rs {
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
  budget = new ee(0, { stiffness: 620, damping: 50, eps: 0.01, restSpeed: 0.01 });
  marker = [new ee(0, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 }), new ee(0, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 })];
  ticks = [];
  panel = new ee(0, { stiffness: 420, damping: 40, eps: 0.01, restSpeed: 0.01 });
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
    const i = this.t === null, r = !i && (t.frame.w !== this.t.frame.w || t.frame.h !== this.t.frame.h), l = !i && this.t.shape !== t.shape, d = !i && (t.frame.days !== this.t.frame.days || t.frame.today !== this.t.frame.today);
    for (i || r || d || this.reduced || l && !e ? (this.cur = t.shape.slice(), this.morphing = !1) : l && (this.from = this.cur.slice(), this.morphStart = performance.now(), this.morphing = !0), this.t = t, this.budget.target = t.budgetY, this.marker[0].target = t.marker.x, this.marker[1].target = t.marker.y; this.ticks.length < t.ticks.length; ) this.ticks.push([new ee(t.ticks[this.ticks.length].x, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 }), new ee(t.ticks[this.ticks.length].y, { stiffness: 120, damping: 22, eps: 0.01, restSpeed: 0.01 })]);
    if (t.ticks.forEach((g, m) => {
      this.ticks[m][0].target = g.x, this.ticks[m][1].target = g.y;
    }), t.panelX !== null && (this.panel.target = t.panelX, this.panelShown || this.panel.snap()), this.panelShown = t.panelX !== null, i || r || this.reduced) for (const g of this.springs()) g.snap();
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
      for (const r of this.springs()) r.snap();
      this.morphing = !1, this.cur = e.shape.slice();
    } else {
      for (this.acc += Math.min((t - this.last) / 1e3, 0.05); this.acc >= _e; ) {
        for (const r of this.springs()) r.step(_e);
        this.acc -= _e;
      }
      if (this.morphing) {
        const r = ht((t - this.morphStart) / Os);
        for (let l = 0; l < this.cur.length; l++) this.cur[l] = this.from[l] + (e.shape[l] - this.from[l]) * r;
        r >= 1 && (this.morphing = !1);
      }
    }
    this.last = t, this.dragY !== null && this.budget.snap(this.dragY);
    const i = this.morphing || this.springs().some((r) => !r.resting);
    if (!i) for (const r of this.springs()) r.snap();
    this.render(e), i && !document.hidden && (this.raf = requestAnimationFrame(this.frame));
  };
  set(t, e, i) {
    if (!t) return;
    let r = this.written.get(t);
    r || this.written.set(t, r = {}), r[e] !== i && (r[e] = i, e === "transform" || e === "opacity" ? t.style[e] = i : t.setAttribute(e, i));
  }
  render(t) {
    const e = t.frame, i = this.cur, { today: r, days: l } = e, d = l - r + 1, g = (y, p) => `${Z(E(e, y))},${Z(p)}`;
    let m = `M${g(0, i[0])}`;
    for (let y = 1; y <= r; y++) m += `L${g(y, i[y])}`;
    let k = `M${g(r, i[r])}`;
    for (let y = r + 1; y <= l; y++) k += `L${g(y, i[y])}`;
    const $ = l + 1, z = $ + d;
    let P = `M${g(r, i[$])}`;
    for (let y = 1; y < d; y++) P += `L${g(r + y, i[$ + y])}`;
    for (let y = d - 1; y >= 0; y--) P += `L${g(r + y, i[z + y])}`;
    P += "Z";
    const A = this.el.paths;
    this.set(A[0], "d", P), this.set(A[1], "d", P), this.set(A[2], "d", k), this.set(A[3], "d", k), this.set(A[4], "d", m), this.set(A[5], "d", m), this.set(this.el.todayDot, "cy", String(i[r]));
    const F = this.budget.x;
    this.set(this.el.clipOver, "d", `M0,-60H${e.w}V${Z(F)}H0Z`), this.set(this.el.clipUnder, "d", `M0,${Z(F)}H${e.w}V${e.h + 60}H0Z`), this.set(this.el.budget, "transform", `translateY(${Math.round(F)}px)`), this.set(this.el.zone, "transform", `translateY(${Math.round(F) - 16}px)`);
    const [f, S] = this.marker.map((y) => y.x);
    this.set(this.el.drop, "d", `M${Z(f)},${Z(S)}V${e.bottom}`), this.set(this.el.marker, "cx", String(f)), this.set(this.el.marker, "cy", String(S));
    const X = Math.min(e.right - Fe, Math.max(Y + Fe, f));
    this.set(this.el.chip, "transform", `translateX(${+X.toFixed(3)}px)`);
    for (const y of this.el.axis) {
      const p = y?.firstElementChild;
      if (!y || !p) continue;
      const V = Number(p.getAttribute("x")), N = p.getAttribute("text-anchor") === "end" ? V - Ps : V, [_, c] = Fs, L = t.marker.shown ? Math.min(1, Math.max(0, (Math.abs(X - N) - _) / (c - _))) : 1;
      this.set(y, "opacity", String(+L.toFixed(3)));
    }
    this.ticks.forEach(
      ([y, p], V) => this.set(this.el.ticks[V], "transform", `translateX(${+y.x.toFixed(3)}px) translateY(${+p.x.toFixed(3)}px)`)
    ), this.panelShown && this.set(this.el.panel, "transform", `translateX(${+this.panel.x.toFixed(3)}px)`);
  }
}
const Pe = (s) => (String(s).split(".")[1] ?? "").length;
function zs({
  metric: s,
  projection: t,
  budget: e,
  onBudget: i,
  rules: r,
  calendar: l,
  label: d,
  tableId: g,
  noteId: m,
  reduced: k
}) {
  const $ = Ce(), z = Se(null), P = Se(null), [A, F] = re(null), [f, S] = re(null), [X, y] = re(!1), p = te(() => new Rs(), []), V = je();
  Ae(() => {
    const o = z.current, u = () => F(o.getBoundingClientRect().width);
    u();
    const w = new ResizeObserver(u);
    w.observe(o);
    const G = () => p.kick();
    return document.addEventListener("visibilitychange", G), () => {
      w.disconnect(), document.removeEventListener("visibilitychange", G), p.stop();
    };
  }, [p]);
  const { today: N, days: _ } = t, c = te(() => Cs(A ?? 489, N, _), [A, N, _]), L = l.label, { min: W, max: T } = s.axis, v = (o) => c.bottom - (o - W) / (T - W) * (c.bottom - U), ie = te(() => Es(c, s, t), [c, s, t]), M = t.values, q = te(() => Array.from({ length: Math.ceil(_ / Oe) }, (o, u) => 1 + u * Oe), [_]), B = r.map((o) => {
    const u = se(M, e * o.share);
    return u === null ? { x: c.right, y: v(M[_]), shown: !1 } : u === 0 ? { x: Y, y: v(M[0]), shown: !1 } : { x: E(c, u), y: v(e * o.share), shown: !0 };
  }), C = se(M, e), J = C === null ? { x: c.right, y: v(M[_]), shown: !1 } : { x: E(c, C), y: v(e), shown: !0 }, H = C === null ? null : K(C), [ne, b] = re(H === null ? "" : L(H));
  H !== null && L(H) !== ne && b(L(H));
  const [D, I] = re(null);
  f !== null && f !== D && I(f);
  const ae = f === null ? null : E(c, f) + ve + be <= c.w ? E(c, f) + ve : E(c, f) - ve - be;
  Ae(() => {
    p.reduced = k, p.sync({ frame: c, shape: ie, budgetY: v(e), marker: J, ticks: B, panelX: ae }, A !== null);
  });
  const O = f ?? N, Ve = O <= N ? `${L(O)}: ${R(s, M[O])} used, ${Math.round(M[O] / e * 100)}% of budget` : `${L(O)} forecast: ${R(s, M[O])}, likely ${he(s, t.lower[O], t.upper[O], " to ")}`, ke = (o) => {
    const u = P.current.getBoundingClientRect();
    return Math.min(_, Math.max(1, Math.round((o - u.left) / u.width * _)));
  }, He = (o) => {
    X || (o.pointerType === "mouse" || o.buttons) && S(ke(o.clientX));
  }, Ue = (o) => {
    o.pointerType === "mouse" && !X && S(null);
  }, Ye = (o) => {
    if (Qe(o)) return;
    const u = o.key === "Escape" && f !== null ? null : Te(o, O, 1, _, 1, 7);
    u !== void 0 && (o.preventDefault(), S(u === null ? null : Math.min(_, Math.max(1, u))));
  }, x = s.budget, Ne = (o) => {
    const u = Math.round((o - x.min) / x.step) * x.step + x.min;
    return Number(Math.min(x.max, Math.max(x.min, u)).toFixed(Pe(x.step)));
  }, ye = (T - W) / (c.bottom - U), Xe = (o) => {
    const u = Te(o, e, x.min, x.max, x.step, 5 * x.step);
    if (u === void 0) return;
    o.preventDefault();
    const w = u === x.max ? x.max : Ne(u);
    w !== e && i(w);
  }, We = (o) => {
    if (o.button !== 0 || !o.isPrimary) return;
    o.preventDefault(), o.currentTarget.focus();
    const u = o.clientY;
    let w = e;
    p.dragY = v(e), y(!0), S(null), V(o, {
      onMove: ({ y: G }) => {
        const j = e + (u - G) * ye, me = Math.min(x.max, Math.max(x.min, j)), Be = Math.abs(j - me) / ye, Ze = Math.sign(j - me) * 14 * (1 - Math.exp(-Be / 48)) * ye;
        p.dragY = v(me + Ze), p.kick();
        const ge = Ne(j);
        ge !== w && i(ge), w = ge;
      },
      onEnd: (G, j) => {
        j && w !== e && i(e), p.dragY = null, p.kick(), y(!1);
      }
    });
  }, pe = [];
  for (let o = W; o <= T + 1e-9; o += s.axis.step) pe.push(Number(o.toFixed(4)));
  const le = f === null ? 0 : ce(E(c, f)), Le = f !== null && f > N, Q = ce(E(c, N)), Me = `${$}-over`, De = `${$}-under`;
  return /* @__PURE__ */ h(
    "div",
    {
      ref: z,
      className: a.chart,
      style: { height: c.h },
      onPointerDown: (o) => !p.el.zone?.contains(o.target) && S(ke(o.clientX)),
      onPointerMove: He,
      onPointerLeave: Ue,
      onPointerCancel: () => S(null),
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
            "aria-describedby": g,
            children: [
              /* @__PURE__ */ h("defs", { children: [
                /* @__PURE__ */ n("clipPath", { id: Me, children: /* @__PURE__ */ n("path", { ref: (o) => {
                  p.el.clipOver = o;
                } }) }),
                /* @__PURE__ */ n("clipPath", { id: De, children: /* @__PURE__ */ n("path", { ref: (o) => {
                  p.el.clipUnder = o;
                } }) })
              ] }),
              /* @__PURE__ */ h("g", { "aria-hidden": "true", children: [
                /* @__PURE__ */ n("rect", { className: a.future, x: Q, y: U, width: c.right - Q, height: c.bottom - U }),
                pe.map((o, u) => /* @__PURE__ */ n(
                  "line",
                  {
                    className: u === 0 ? a.baseline : a.grid,
                    x1: Y,
                    x2: c.right,
                    y1: ce(v(o)),
                    y2: ce(v(o))
                  },
                  o
                )),
                q.map((o, u) => {
                  const w = u === q.length - 1 && E(c, o) + 22 > c.w;
                  return /* @__PURE__ */ n("g", { ref: (G) => {
                    p.el.axis[u] = G;
                  }, children: /* @__PURE__ */ n("text", { className: a.axis, x: w ? c.w - 1 : E(c, o), y: c.bottom + 20, textAnchor: w ? "end" : "middle", children: L(o) }) }, o);
                }),
                /* @__PURE__ */ n("line", { className: a.todayLine, x1: Q, x2: Q, y1: U - 8, y2: c.bottom }),
                /* @__PURE__ */ n("text", { className: a.todayLabel, x: Q, y: U - 14, textAnchor: "middle", children: "Today" }),
                ["band", "forecast", "actual"].map((o, u) => /* @__PURE__ */ h("g", { children: [
                  /* @__PURE__ */ n("path", { ref: (w) => {
                    p.el.paths[u * 2] = w;
                  }, className: a[o], clipPath: `url(#${De})` }),
                  /* @__PURE__ */ n(
                    "path",
                    {
                      ref: (w) => {
                        p.el.paths[u * 2 + 1] = w;
                      },
                      className: `${a[o]} ${a.over}`,
                      clipPath: `url(#${Me})`
                    }
                  )
                ] }, o)),
                /* @__PURE__ */ n("g", { ref: (o) => {
                  p.el.budget = o;
                }, children: /* @__PURE__ */ n("line", { className: a.budget, x1: Y, x2: c.right, y1: 0.5, y2: 0.5 }) }),
                r.map((o, u) => /* @__PURE__ */ h(
                  "g",
                  {
                    ref: (w) => {
                      p.el.ticks[u] = w;
                    },
                    className: a.fade,
                    style: { opacity: B[u].shown ? 1 : 0 },
                    children: [
                      /* @__PURE__ */ n(
                        "path",
                        {
                          className: a.tick,
                          d: "M0,7V-7",
                          pathLength: 1,
                          style: { strokeDasharray: o.on ? "1 1" : "0 1", opacity: o.on ? 1 : 0 }
                        }
                      ),
                      /* @__PURE__ */ n("g", { className: a.fade, style: { opacity: o.on ? 1 : 0 }, children: /* @__PURE__ */ h("text", { className: a.tickLabel, x: -6, y: -6, textAnchor: "end", children: [
                        Math.round(o.share * 100),
                        "%"
                      ] }) })
                    ]
                  },
                  o.share
                )),
                /* @__PURE__ */ h("g", { className: a.fade, style: { opacity: J.shown ? 1 : 0 }, children: [
                  /* @__PURE__ */ n("path", { ref: (o) => {
                    p.el.drop = o;
                  }, className: a.drop }),
                  /* @__PURE__ */ n("circle", { ref: (o) => {
                    p.el.marker = o;
                  }, className: a.marker, r: 5 })
                ] }),
                /* @__PURE__ */ n("circle", { ref: (o) => {
                  p.el.todayDot = o;
                }, className: a.todayDot, r: 4, cx: Q }),
                /* @__PURE__ */ h("g", { className: a.hover, style: { opacity: f === null ? 0 : 1 }, children: [
                  /* @__PURE__ */ n("line", { className: a.hoverLine, x1: le, x2: le, y1: U, y2: c.bottom }),
                  /* @__PURE__ */ n("g", { style: { transform: f === null ? "none" : `translateX(${le}px)` }, children: /* @__PURE__ */ n(
                    "path",
                    {
                      className: a.hoverRange,
                      d: Le ? `M0,${Z(v(t.upper[f]))}V${Z(v(t.lower[f]))}` : "M0,0"
                    }
                  ) }),
                  /* @__PURE__ */ n(
                    "circle",
                    {
                      className: a.hoverDot,
                      r: 4,
                      cx: le,
                      cy: f === null ? 0 : v(M[f]),
                      "data-forecast": Le || void 0
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ n("div", { className: a.yLabels, "aria-hidden": "true", children: pe.map((o, u) => /* @__PURE__ */ n("span", { className: a.yLabel, style: { top: Math.round(v(o)) }, children: /* @__PURE__ */ n(oe, { text: s.axis.label(o) }) }, u)) }),
        /* @__PURE__ */ n(
          "div",
          {
            ref: P,
            className: a.hit,
            style: { left: Y, right: ue, bottom: ze },
            tabIndex: 0,
            role: "slider",
            "aria-label": "Inspect a day",
            "aria-orientation": "horizontal",
            "aria-valuemin": 1,
            "aria-valuemax": _,
            "aria-valuenow": O,
            "aria-valuetext": Ve,
            onFocus: () => S((o) => o ?? N),
            onBlur: () => S(null),
            onKeyDown: Ye
          }
        ),
        /* @__PURE__ */ n(
          "div",
          {
            ref: (o) => {
              p.el.zone = o;
            },
            className: a.zone,
            style: { left: Y, right: ue },
            tabIndex: 0,
            role: "slider",
            "aria-label": `${s.label} budget`,
            "aria-orientation": "vertical",
            "aria-describedby": m,
            "aria-valuemin": x.min,
            "aria-valuemax": x.max,
            "aria-valuenow": e,
            "aria-valuetext": R(s, e),
            "data-dragging": X || void 0,
            onKeyDown: Xe,
            onPointerDown: We,
            children: /* @__PURE__ */ h("span", { className: a.handle, children: [
              /* @__PURE__ */ n(Ke, { className: a.grip, size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }),
              /* @__PURE__ */ n("span", { className: a.handleLabel, children: "Budget" }),
              /* @__PURE__ */ h("span", { className: a.handleValue, children: [
                /* @__PURE__ */ n("span", { className: a.num, children: /* @__PURE__ */ n(Re, { value: e.toFixed(Pe(x.step)) }) }),
                /* @__PURE__ */ n(oe, { text: we(s) })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ n(
          "div",
          {
            ref: (o) => {
              p.el.chip = o;
            },
            className: a.when,
            style: { top: c.bottom + 6, opacity: J.shown ? 1 : 0 },
            "aria-hidden": "true",
            children: /* @__PURE__ */ n("span", { className: a.whenInner, children: /* @__PURE__ */ n(oe, { text: ne }) })
          }
        ),
        D !== null && /* @__PURE__ */ h(
          "div",
          {
            ref: (o) => {
              p.el.panel = o;
            },
            className: a.panel,
            style: { top: U, width: be, opacity: f === null ? 0 : 1 },
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ h("p", { className: a.panelHead, children: [
                /* @__PURE__ */ n("span", { children: L(D) }),
                /* @__PURE__ */ n("span", { className: a.panelTag, children: D === N ? "Today" : D < N ? "Actual" : "Forecast" })
              ] }),
              /* @__PURE__ */ n("p", { className: a.panelValue, children: R(s, M[D]) }),
              /* @__PURE__ */ n("p", { className: a.panelNote, children: D <= N ? `${Math.round(M[D] / e * 100)}% of budget` : `Likely ${he(s, t.lower[D], t.upper[D], "–")}` })
            ]
          }
        )
      ]
    }
  );
}
const Vs = [
  { share: 0.5, on: !1 },
  { share: 0.8, on: !0 },
  { share: 1, on: !0 }
];
function xe({ term: s, value: t, unit: e, foot: i, over: r }) {
  return /* @__PURE__ */ h("div", { className: a.kpi, children: [
    /* @__PURE__ */ n("dt", { children: s }),
    /* @__PURE__ */ h("dd", { className: a.value, "data-tone": r ? "over" : void 0, children: [
      /* @__PURE__ */ n("span", { className: a.num, children: /* @__PURE__ */ n(Re, { value: t }) }),
      e && /* @__PURE__ */ n(oe, { className: a.unit, text: e })
    ] }),
    /* @__PURE__ */ n("dd", { className: a.foot, children: /* @__PURE__ */ n(oe, { text: i }) })
  ] });
}
function tn({
  metrics: s,
  period: t,
  subtitle: e,
  metricId: i,
  defaultMetricId: r,
  onMetricIdChange: l,
  budgets: d,
  defaultBudgets: g = {},
  onBudgetsChange: m,
  rules: k,
  defaultRules: $ = Vs,
  onRulesChange: z,
  currency: P = "USD",
  className: A
}) {
  const F = Ce(), f = $e(), [S, X] = fe(i, r ?? s[0]?.id ?? "", l), [y, p] = fe(d, g, m), [V, N] = fe(k, $, z), _ = te(() => st(t), [t.start, t.days]), c = s.find((b) => b.id === S) ?? s[0], L = te(() => rt(c, _), [c, _]), W = y[c.id] ?? c.budget.max, T = dt(c, L, W, _, P), { values: v, lower: ie, upper: M, today: q, days: B } = L, C = _.label, J = `${F}-table`, H = `${F}-note`, ne = V.map((b) => ({ share: b.share, on: b.on, status: lt(it(L, W * b.share), _) }));
  return /* @__PURE__ */ n("section", { className: [a.root, A].filter(Boolean).join(" "), "aria-labelledby": `${F}-title`, children: /* @__PURE__ */ h("div", { className: a.inner, children: [
    /* @__PURE__ */ h("header", { className: a.header, children: [
      /* @__PURE__ */ h("div", { className: a.heading, children: [
        /* @__PURE__ */ n("h2", { id: `${F}-title`, children: "Usage forecast" }),
        e && /* @__PURE__ */ n("p", { children: e })
      ] }),
      /* @__PURE__ */ n(
        qe,
        {
          label: "Metric",
          options: s.map((b) => ({ value: b.id, label: b.label })),
          value: c.id,
          onValueChange: X
        }
      )
    ] }),
    /* @__PURE__ */ h("div", { className: a.story, children: [
      /* @__PURE__ */ n("p", { className: a.headline, children: /* @__PURE__ */ n(Ie, { text: T.headline }) }),
      /* @__PURE__ */ n("p", { className: a.detail, children: /* @__PURE__ */ n(Ie, { text: T.detail }) }),
      /* @__PURE__ */ n("p", { className: a.srOnly, "aria-live": "polite", children: T.live })
    ] }),
    /* @__PURE__ */ h("dl", { className: a.kpis, children: [
      /* @__PURE__ */ n(xe, { term: "Used so far", value: de(c, v[q]), unit: we(c), foot: `${T.usedShare}% of budget` }),
      /* @__PURE__ */ n(
        xe,
        {
          term: `Projected by ${C(B)}`,
          value: de(c, v[B]),
          unit: we(c),
          foot: `Likely ${he(c, ie[B], M[B], "–")}`
        }
      ),
      /* @__PURE__ */ n(xe, { term: "Cost above budget", value: T.costLabel, foot: T.costNote, over: T.cost > 0 })
    ] }),
    /* @__PURE__ */ n(
      zs,
      {
        metric: c,
        projection: L,
        budget: W,
        onBudget: (b) => p({ ...y, [c.id]: b }),
        rules: ne,
        calendar: _,
        label: T.label,
        tableId: J,
        noteId: H,
        reduced: f
      }
    ),
    /* @__PURE__ */ h("footer", { className: a.footer, children: [
      /* @__PURE__ */ h("div", { className: a.rules, role: "group", "aria-label": "Budget alerts", "aria-describedby": H, children: [
        /* @__PURE__ */ n("span", { className: a.rulesLabel, children: "Alert at" }),
        ne.map((b, D) => {
          const I = Math.round(b.share * 100);
          return /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              className: a.rule,
              "aria-pressed": b.on,
              "aria-label": `${I}% of budget, ${b.status.toLowerCase()}`,
              onClick: () => N(V.map((ae, O) => O === D ? { ...ae, on: !ae.on } : ae)),
              children: [
                /* @__PURE__ */ n("span", { className: a.check, "aria-hidden": "true", children: /* @__PURE__ */ n(Ge, { size: 14 }) }),
                /* @__PURE__ */ h("span", { className: a.rulePct, children: [
                  I,
                  "%"
                ] }),
                /* @__PURE__ */ n("span", { className: a.ruleWhen, children: /* @__PURE__ */ n(Je, { children: b.status }) })
              ]
            },
            b.share
          );
        })
      ] }),
      /* @__PURE__ */ h("ul", { className: a.legend, "aria-label": "Legend", children: [
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ n("svg", { width: "16", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ n("line", { className: a.actual, x1: "1", x2: "15", y1: "4", y2: "4" }) }),
          "Actual"
        ] }),
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ n("svg", { width: "16", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ n("line", { className: a.forecast, x1: "0", x2: "16", y1: "4", y2: "4" }) }),
          "Forecast"
        ] }),
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ n("svg", { width: "12", height: "10", "aria-hidden": "true", children: /* @__PURE__ */ n("rect", { className: a.band, width: "12", height: "10", rx: "2" }) }),
          "Likely range"
        ] }),
        /* @__PURE__ */ h("li", { children: [
          /* @__PURE__ */ n("svg", { width: "16", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ n("line", { className: `${a.actual} ${a.over}`, x1: "1", x2: "15", y1: "4", y2: "4" }) }),
          "Over budget"
        ] })
      ] }),
      /* @__PURE__ */ n("p", { className: a.srOnly, id: H, children: "Drag the budget line or use the arrow keys." })
    ] }),
    /* @__PURE__ */ n("div", { className: a.srOnly, children: /* @__PURE__ */ h("table", { id: J, children: [
      /* @__PURE__ */ h("caption", { children: [
        c.label,
        ", ",
        C(1),
        " to ",
        C(B),
        ", ",
        _.year
      ] }),
      /* @__PURE__ */ n("thead", { children: /* @__PURE__ */ h("tr", { children: [
        /* @__PURE__ */ n("th", { scope: "col", children: "Date" }),
        /* @__PURE__ */ n("th", { scope: "col", children: "Reading" }),
        /* @__PURE__ */ n("th", { scope: "col", children: "Likely range" })
      ] }) }),
      /* @__PURE__ */ n("tbody", { children: v.slice(1).map((b, D) => {
        const I = D + 1;
        return /* @__PURE__ */ h("tr", { children: [
          /* @__PURE__ */ n("th", { scope: "row", children: I <= q ? C(I) : `${C(I)} (forecast)` }),
          /* @__PURE__ */ n("td", { children: R(c, b) }),
          /* @__PURE__ */ n("td", { children: I <= q ? "Measured" : he(c, ie[I], M[I], " to ") })
        ] }, I);
      }) })
    ] }) })
  ] }) });
}
export {
  tn as UsageForecast
};
