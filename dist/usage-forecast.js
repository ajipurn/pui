import "./usage-forecast.css";
import "./pui-foundation.css";
import { jsxs as h, jsx as n } from "react/jsx-runtime";
/* empty css                               */
import { useId as Ce, useRef as Se, useState as re, useMemo as te, useLayoutEffect as Ae } from "react";
import { u as ye } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as ke } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Ke } from "./segmented-control.js";
import { TextMorph as qe } from "./text-morph.js";
import { isComposing as Ge } from "@ui-sdk/core";
import { r as Te } from "./chunks/keyboard-CWo-RCLL.js";
import { u as Je } from "./chunks/use-drag-DxpD1QCo.js";
import { S as ee } from "./chunks/spring-D7E6BJgv.js";
import { f as Qe } from "./chunks/money-BgTXC9J_.js";
import { u as Ee } from "./chunks/swap-HkFMuNJ0.js";
const je = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function et({ start: s, days: t }) {
  const e = /* @__PURE__ */ new Date(`${s}T00:00:00Z`), i = (r) => new Date(e.getTime() + (r - 1) * 864e5);
  return {
    days: t,
    year: e.getUTCFullYear(),
    label: (r) => je.format(i(r)),
    weekend: (r) => {
      const l = i(r).getUTCDay();
      return l === 0 || l === 6;
    }
  };
}
const tt = 2.85, st = 0.708;
function nt(s, t) {
  const { readings: e, pace: i } = s, r = e.length - 1, l = e.slice(), d = e.slice(), _ = e.slice();
  for (let f = r + 1; f <= t.days; f++) {
    const $ = (t.weekend(f) ? i.weekend : i.weekday) * (1 + i.growth) ** f;
    l[f] = l[f - 1] + $;
    const k = f - r, V = i.spread * (tt * Math.sqrt(k) + k);
    d[f] = l[f] + V, _[f] = l[f] - V * st;
  }
  return { values: l, upper: d, lower: _, today: r, days: t.days };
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
function at(s, t) {
  const e = se(s.values, t), i = s.values[s.days], r = se(s.upper, t);
  if (e === null)
    return { kind: "under", share: Math.round(i / t * 100), early: r === null ? null : K(r) };
  if (e <= s.today)
    return { kind: "passed", day: K(e), over: Math.round(s.values[s.today] / t * 100 - 100) };
  const l = se(s.lower, t);
  return { kind: "reach", day: K(e), early: K(r ?? e), late: l === null ? null : K(l) };
}
function rt(s, t) {
  const e = se(s.values, t);
  return e === null ? { kind: "never" } : e === 0 ? { kind: "since" } : e <= s.today ? { kind: "reached", day: K(e) } : { kind: "expected", day: K(e) };
}
function ot(s, t) {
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
function it(s, t, e, i) {
  const r = i.label, l = R(s, t.values[t.days]), d = r(t.days);
  switch (e.kind) {
    case "passed":
      return {
        headline: `You passed the budget on ${r(e.day)}`,
        detail: `Usage is ${e.over === 0 ? "at the budget" : `${e.over}% over`} today and heading for ${l} by ${d}.`
      };
    case "reach": {
      const _ = t.days - e.day, f = _ === 0 ? "On the last day of the period" : `${_} day${_ === 1 ? "" : "s"} before the period closes`, $ = e.late !== null ? e.late === e.early ? "" : `, likely between ${r(e.early)} and ${r(e.late)}` : e.early < e.day ? `, as early as ${r(e.early)}` : "";
      return { headline: `At this pace you reach the budget on ${r(e.day)}`, detail: `${f}${$}.` };
    }
    case "under":
      return {
        headline: "At this pace you stay under budget",
        detail: `Heading for ${l} by ${d}, ${e.share}% of budget.${e.early === null ? "" : ` A busy week could cross it on ${r(e.early)}.`}`
      };
  }
}
function lt(s, t, e, i, r) {
  const l = at(t, e), { headline: d, detail: _ } = it(s, t, l, i), f = t.values[t.today], $ = t.values[t.days], k = Math.max(0, $ - e) * s.overage.price;
  return {
    outlook: l,
    headline: d,
    detail: _,
    live: `${s.label}: ${d}. ${_}`,
    label: `${s.label} this billing period: ${R(s, f)} used through ${i.label(t.today)}, forecast ${R(s, $)} by ${i.label(t.days)} against a ${R(s, e)} budget. ${d}.`,
    usedShare: Math.round(f / e * 100),
    cost: k,
    costLabel: Qe(k, r, 0),
    costNote: k > 0 ? s.overage.note : "Within budget"
  };
}
const ge = 1 / 240;
function ct(s) {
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
const dt = "_root_19rus_1", ht = "_inner_19rus_23", ut = "_srOnly_19rus_31", pt = "_header_19rus_44", mt = "_heading_19rus_52", ft = "_story_19rus_65", _t = "_headline_19rus_74", yt = "_detail_19rus_82", gt = "_words_19rus_88", bt = "_word_19rus_88", vt = "_wordIn_19rus_99", xt = "_wordsOut_19rus_104", wt = "_kpis_19rus_127", kt = "_kpi_19rus_127", $t = "_value_19rus_151", Nt = "_num_19rus_168", Lt = "_unit_19rus_172", Mt = "_foot_19rus_178", Dt = "_rise_19rus_186", St = "_riseIn_19rus_195", At = "_riseOut_19rus_199", Tt = "_counter_19rus_221", It = "_counterValue_19rus_226", Ot = "_column_19rus_230", Ft = "_sizer_19rus_238", Pt = "_glyph_19rus_242", Ct = "_symbol_19rus_259", Et = "_chart_19rus_264", Rt = "_svg_19rus_269", Vt = "_future_19rus_274", zt = "_baseline_19rus_278", Ht = "_grid_19rus_282", Ut = "_axis_19rus_286", Yt = "_todayLabel_19rus_287", Xt = "_tickLabel_19rus_288", Wt = "_todayLine_19rus_298", Bt = "_band_19rus_308", Zt = "_forecast_19rus_313", Kt = "_actual_19rus_314", qt = "_over_19rus_330", Gt = "_budget_19rus_340", Jt = "_fade_19rus_344", Qt = "_tick_19rus_288", jt = "_drop_19rus_366", es = "_marker_19rus_372", ts = "_todayDot_19rus_378", ss = "_hover_19rus_384", ns = "_hoverLine_19rus_389", as = "_hoverRange_19rus_393", rs = "_hoverDot_19rus_401", os = "_yLabels_19rus_412", is = "_yLabel_19rus_412", ls = "_hit_19rus_434", cs = "_zone_19rus_442", ds = "_handle_19rus_452", hs = "_grip_19rus_472", us = "_rule_19rus_495", ps = "_handleLabel_19rus_501", ms = "_handleValue_19rus_506", fs = "_when_19rus_511", _s = "_whenInner_19rus_521", ys = "_panel_19rus_537", gs = "_panelHead_19rus_556", bs = "_panelTag_19rus_564", vs = "_panelValue_19rus_569", xs = "_panelNote_19rus_577", ws = "_footer_19rus_582", ks = "_rules_19rus_590", $s = "_rulesLabel_19rus_597", Ns = "_check_19rus_627", Ls = "_rulePct_19rus_648", Ms = "_ruleWhen_19rus_652", Ds = "_legend_19rus_657", a = {
  root: dt,
  inner: ht,
  srOnly: ut,
  header: pt,
  heading: mt,
  story: ft,
  headline: _t,
  detail: yt,
  words: gt,
  word: bt,
  wordIn: vt,
  "uf-word-in": "_uf-word-in_19rus_1",
  wordsOut: xt,
  "uf-word-out": "_uf-word-out_19rus_1",
  kpis: wt,
  kpi: kt,
  value: $t,
  num: Nt,
  unit: Lt,
  foot: Mt,
  rise: Dt,
  riseIn: St,
  "uf-rise-in": "_uf-rise-in_19rus_1",
  riseOut: At,
  "uf-rise-out": "_uf-rise-out_19rus_1",
  counter: Tt,
  counterValue: It,
  column: Ot,
  sizer: Ft,
  glyph: Pt,
  symbol: Ct,
  chart: Et,
  svg: Rt,
  future: Vt,
  baseline: zt,
  grid: Ht,
  axis: Ut,
  todayLabel: Yt,
  tickLabel: Xt,
  todayLine: Wt,
  band: Bt,
  forecast: Zt,
  actual: Kt,
  over: qt,
  budget: Gt,
  fade: Jt,
  tick: Qt,
  drop: jt,
  marker: es,
  todayDot: ts,
  hover: ss,
  hoverLine: ns,
  hoverRange: as,
  hoverDot: rs,
  yLabels: os,
  yLabel: is,
  hit: ls,
  zone: cs,
  handle: ds,
  grip: hs,
  rule: us,
  handleLabel: ps,
  handleValue: ms,
  when: fs,
  whenInner: _s,
  panel: ys,
  panelHead: gs,
  panelTag: bs,
  panelValue: vs,
  panelNote: xs,
  footer: ws,
  rules: ks,
  rulesLabel: $s,
  check: Ns,
  rulePct: Ls,
  ruleWhen: Ms,
  legend: Ds
};
function oe({ text: s, className: t }) {
  const { layers: e, drop: i } = Ee(s, s, ke()), r = e[e.length - 1];
  return /* @__PURE__ */ h("span", { className: t ? `${a.rise} ${t}` : a.rise, children: [
    /* @__PURE__ */ n("span", { className: r.phase === "enter" ? a.riseIn : void 0, children: r.value }, r.id),
    e.slice(0, -1).map((l) => /* @__PURE__ */ n("span", { className: a.riseOut, "aria-hidden": "true", onAnimationEnd: (d) => d.target === d.currentTarget && i(l.id), children: l.value }, l.id))
  ] });
}
function Ie({ text: s }) {
  const { layers: t, drop: e } = Ee(s, s, ke()), i = t[t.length - 1];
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
const Ss = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function As({ d: s }) {
  return /* @__PURE__ */ h("span", { className: a.column, children: [
    /* @__PURE__ */ n("span", { className: a.sizer, children: s }),
    Ss.map((t) => {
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
      return e >= "0" && e <= "9" ? /* @__PURE__ */ n(As, { d: Number(e) }, `d${r}`) : /* @__PURE__ */ n("span", { className: a.symbol, children: e }, `s${r}-${e}`);
    }) })
  ] });
}
const Y = 52, ue = 10, U = 30, Ve = 30, be = 176, ve = 14, Ts = 560, Oe = 7, Fe = 28, Is = [48, 60], Os = 18;
function Fs(s, t, e) {
  const i = Math.max(Y + ue + 30, Math.round(s)), r = i >= 520 ? 264 : 232, l = i - ue;
  return { w: i, h: r, right: l, bottom: r - Ve, step: (l - Y) / e, today: t, days: e };
}
const E = (s, t) => Y + t * s.step, ce = (s) => Math.round(s) + 0.5, Z = (s) => s.toFixed(2);
function Ps(s, t, e) {
  const i = (d) => s.bottom - (d - t.axis.min) / (t.axis.max - t.axis.min) * (s.bottom - U), r = new Float64Array(e.days + 1 + 2 * (e.days - e.today + 1));
  let l = 0;
  for (const d of e.values) r[l++] = i(d);
  for (let d = e.today; d <= e.days; d++) r[l++] = i(e.upper[d]);
  for (let d = e.today; d <= e.days; d++) r[l++] = i(e.lower[d]);
  return r;
}
class Cs {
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
    if (t.ticks.forEach((_, f) => {
      this.ticks[f][0].target = _.x, this.ticks[f][1].target = _.y;
    }), t.panelX !== null && (this.panel.target = t.panelX, this.panelShown || this.panel.snap()), this.panelShown = t.panelX !== null, i || r || this.reduced) for (const _ of this.springs()) _.snap();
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
      for (this.acc += Math.min((t - this.last) / 1e3, 0.05); this.acc >= ge; ) {
        for (const r of this.springs()) r.step(ge);
        this.acc -= ge;
      }
      if (this.morphing) {
        const r = ct((t - this.morphStart) / Ts);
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
    const e = t.frame, i = this.cur, { today: r, days: l } = e, d = l - r + 1, _ = (p, m) => `${Z(E(e, p))},${Z(m)}`;
    let f = `M${_(0, i[0])}`;
    for (let p = 1; p <= r; p++) f += `L${_(p, i[p])}`;
    let $ = `M${_(r, i[r])}`;
    for (let p = r + 1; p <= l; p++) $ += `L${_(p, i[p])}`;
    const k = l + 1, V = k + d;
    let P = `M${_(r, i[k])}`;
    for (let p = 1; p < d; p++) P += `L${_(r + p, i[k + p])}`;
    for (let p = d - 1; p >= 0; p--) P += `L${_(r + p, i[V + p])}`;
    P += "Z";
    const A = this.el.paths;
    this.set(A[0], "d", P), this.set(A[1], "d", P), this.set(A[2], "d", $), this.set(A[3], "d", $), this.set(A[4], "d", f), this.set(A[5], "d", f), this.set(this.el.todayDot, "cy", String(i[r]));
    const F = this.budget.x;
    this.set(this.el.clipOver, "d", `M0,-60H${e.w}V${Z(F)}H0Z`), this.set(this.el.clipUnder, "d", `M0,${Z(F)}H${e.w}V${e.h + 60}H0Z`), this.set(this.el.budget, "transform", `translateY(${Math.round(F)}px)`), this.set(this.el.zone, "transform", `translateY(${Math.round(F) - 16}px)`);
    const [y, S] = this.marker.map((p) => p.x);
    this.set(this.el.drop, "d", `M${Z(y)},${Z(S)}V${e.bottom}`), this.set(this.el.marker, "cx", String(y)), this.set(this.el.marker, "cy", String(S));
    const X = Math.min(e.right - Fe, Math.max(Y + Fe, y));
    this.set(this.el.chip, "transform", `translateX(${+X.toFixed(3)}px)`);
    for (const p of this.el.axis) {
      const m = p?.firstElementChild;
      if (!p || !m) continue;
      const z = Number(m.getAttribute("x")), N = m.getAttribute("text-anchor") === "end" ? z - Os : z, [g, c] = Is, L = t.marker.shown ? Math.min(1, Math.max(0, (Math.abs(X - N) - g) / (c - g))) : 1;
      this.set(p, "opacity", String(+L.toFixed(3)));
    }
    this.ticks.forEach(
      ([p, m], z) => this.set(this.el.ticks[z], "transform", `translateX(${+p.x.toFixed(3)}px) translateY(${+m.x.toFixed(3)}px)`)
    ), this.panelShown && this.set(this.el.panel, "transform", `translateX(${+this.panel.x.toFixed(3)}px)`);
  }
}
const Pe = (s) => (String(s).split(".")[1] ?? "").length;
function Es({
  metric: s,
  projection: t,
  budget: e,
  onBudget: i,
  rules: r,
  calendar: l,
  label: d,
  tableId: _,
  noteId: f,
  reduced: $
}) {
  const k = Ce(), V = Se(null), P = Se(null), [A, F] = re(null), [y, S] = re(null), [X, p] = re(!1), m = te(() => new Cs(), []), z = Je();
  Ae(() => {
    const o = V.current, u = () => F(o.getBoundingClientRect().width);
    u();
    const w = new ResizeObserver(u);
    w.observe(o);
    const q = () => m.kick();
    return document.addEventListener("visibilitychange", q), () => {
      w.disconnect(), document.removeEventListener("visibilitychange", q), m.stop();
    };
  }, [m]);
  const { today: N, days: g } = t, c = te(() => Fs(A ?? 489, N, g), [A, N, g]), L = l.label, { min: W, max: T } = s.axis, v = (o) => c.bottom - (o - W) / (T - W) * (c.bottom - U), ie = te(() => Ps(c, s, t), [c, s, t]), M = t.values, G = te(() => Array.from({ length: Math.ceil(g / Oe) }, (o, u) => 1 + u * Oe), [g]), B = r.map((o) => {
    const u = se(M, e * o.share);
    return u === null ? { x: c.right, y: v(M[g]), shown: !1 } : u === 0 ? { x: Y, y: v(M[0]), shown: !1 } : { x: E(c, u), y: v(e * o.share), shown: !0 };
  }), C = se(M, e), J = C === null ? { x: c.right, y: v(M[g]), shown: !1 } : { x: E(c, C), y: v(e), shown: !0 }, H = C === null ? null : K(C), [ne, b] = re(H === null ? "" : L(H));
  H !== null && L(H) !== ne && b(L(H));
  const [D, I] = re(null);
  y !== null && y !== D && I(y);
  const ae = y === null ? null : E(c, y) + ve + be <= c.w ? E(c, y) + ve : E(c, y) - ve - be;
  Ae(() => {
    m.reduced = $, m.sync({ frame: c, shape: ie, budgetY: v(e), marker: J, ticks: B, panelX: ae }, A !== null);
  });
  const O = y ?? N, ze = O <= N ? `${L(O)}: ${R(s, M[O])} used, ${Math.round(M[O] / e * 100)}% of budget` : `${L(O)} forecast: ${R(s, M[O])}, likely ${he(s, t.lower[O], t.upper[O], " to ")}`, $e = (o) => {
    const u = P.current.getBoundingClientRect();
    return Math.min(g, Math.max(1, Math.round((o - u.left) / u.width * g)));
  }, He = (o) => {
    X || (o.pointerType === "mouse" || o.buttons) && S($e(o.clientX));
  }, Ue = (o) => {
    o.pointerType === "mouse" && !X && S(null);
  }, Ye = (o) => {
    if (Ge(o)) return;
    const u = o.key === "Escape" && y !== null ? null : Te(o, O, 1, g, 1, 7);
    u !== void 0 && (o.preventDefault(), S(u === null ? null : Math.min(g, Math.max(1, u))));
  }, x = s.budget, Ne = (o) => {
    const u = Math.round((o - x.min) / x.step) * x.step + x.min;
    return Number(Math.min(x.max, Math.max(x.min, u)).toFixed(Pe(x.step)));
  }, pe = (T - W) / (c.bottom - U), Xe = (o) => {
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
    m.dragY = v(e), p(!0), S(null), z(o, {
      onMove: ({ y: q }) => {
        const j = e + (u - q) * pe, fe = Math.min(x.max, Math.max(x.min, j)), Be = Math.abs(j - fe) / pe, Ze = Math.sign(j - fe) * 14 * (1 - Math.exp(-Be / 48)) * pe;
        m.dragY = v(fe + Ze), m.kick();
        const _e = Ne(j);
        _e !== w && i(_e), w = _e;
      },
      onEnd: (q, j) => {
        j && w !== e && i(e), m.dragY = null, m.kick(), p(!1);
      }
    });
  }, me = [];
  for (let o = W; o <= T + 1e-9; o += s.axis.step) me.push(Number(o.toFixed(4)));
  const le = y === null ? 0 : ce(E(c, y)), Le = y !== null && y > N, Q = ce(E(c, N)), Me = `${k}-over`, De = `${k}-under`;
  return /* @__PURE__ */ h(
    "div",
    {
      ref: V,
      className: a.chart,
      style: { height: c.h },
      onPointerDown: (o) => !m.el.zone?.contains(o.target) && S($e(o.clientX)),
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
            "aria-describedby": _,
            children: [
              /* @__PURE__ */ h("defs", { children: [
                /* @__PURE__ */ n("clipPath", { id: Me, children: /* @__PURE__ */ n("path", { ref: (o) => {
                  m.el.clipOver = o;
                } }) }),
                /* @__PURE__ */ n("clipPath", { id: De, children: /* @__PURE__ */ n("path", { ref: (o) => {
                  m.el.clipUnder = o;
                } }) })
              ] }),
              /* @__PURE__ */ h("g", { "aria-hidden": "true", children: [
                /* @__PURE__ */ n("rect", { className: a.future, x: Q, y: U, width: c.right - Q, height: c.bottom - U }),
                me.map((o, u) => /* @__PURE__ */ n(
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
                G.map((o, u) => {
                  const w = u === G.length - 1 && E(c, o) + 22 > c.w;
                  return /* @__PURE__ */ n("g", { ref: (q) => {
                    m.el.axis[u] = q;
                  }, children: /* @__PURE__ */ n("text", { className: a.axis, x: w ? c.w - 1 : E(c, o), y: c.bottom + 20, textAnchor: w ? "end" : "middle", children: L(o) }) }, o);
                }),
                /* @__PURE__ */ n("line", { className: a.todayLine, x1: Q, x2: Q, y1: U - 8, y2: c.bottom }),
                /* @__PURE__ */ n("text", { className: a.todayLabel, x: Q, y: U - 14, textAnchor: "middle", children: "Today" }),
                ["band", "forecast", "actual"].map((o, u) => /* @__PURE__ */ h("g", { children: [
                  /* @__PURE__ */ n("path", { ref: (w) => {
                    m.el.paths[u * 2] = w;
                  }, className: a[o], clipPath: `url(#${De})` }),
                  /* @__PURE__ */ n(
                    "path",
                    {
                      ref: (w) => {
                        m.el.paths[u * 2 + 1] = w;
                      },
                      className: `${a[o]} ${a.over}`,
                      clipPath: `url(#${Me})`
                    }
                  )
                ] }, o)),
                /* @__PURE__ */ n("g", { ref: (o) => {
                  m.el.budget = o;
                }, children: /* @__PURE__ */ n("line", { className: a.budget, x1: Y, x2: c.right, y1: 0.5, y2: 0.5 }) }),
                r.map((o, u) => /* @__PURE__ */ h(
                  "g",
                  {
                    ref: (w) => {
                      m.el.ticks[u] = w;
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
                    m.el.drop = o;
                  }, className: a.drop }),
                  /* @__PURE__ */ n("circle", { ref: (o) => {
                    m.el.marker = o;
                  }, className: a.marker, r: 5 })
                ] }),
                /* @__PURE__ */ n("circle", { ref: (o) => {
                  m.el.todayDot = o;
                }, className: a.todayDot, r: 4, cx: Q }),
                /* @__PURE__ */ h("g", { className: a.hover, style: { opacity: y === null ? 0 : 1 }, children: [
                  /* @__PURE__ */ n("line", { className: a.hoverLine, x1: le, x2: le, y1: U, y2: c.bottom }),
                  /* @__PURE__ */ n("g", { style: { transform: y === null ? "none" : `translateX(${le}px)` }, children: /* @__PURE__ */ n(
                    "path",
                    {
                      className: a.hoverRange,
                      d: Le ? `M0,${Z(v(t.upper[y]))}V${Z(v(t.lower[y]))}` : "M0,0"
                    }
                  ) }),
                  /* @__PURE__ */ n(
                    "circle",
                    {
                      className: a.hoverDot,
                      r: 4,
                      cx: le,
                      cy: y === null ? 0 : v(M[y]),
                      "data-forecast": Le || void 0
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ n("div", { className: a.yLabels, "aria-hidden": "true", children: me.map((o, u) => /* @__PURE__ */ n("span", { className: a.yLabel, style: { top: Math.round(v(o)) }, children: /* @__PURE__ */ n(oe, { text: s.axis.label(o) }) }, u)) }),
        /* @__PURE__ */ n(
          "div",
          {
            ref: P,
            className: a.hit,
            style: { left: Y, right: ue, bottom: Ve },
            tabIndex: 0,
            role: "slider",
            "aria-label": "Inspect a day",
            "aria-orientation": "horizontal",
            "aria-valuemin": 1,
            "aria-valuemax": g,
            "aria-valuenow": O,
            "aria-valuetext": ze,
            onFocus: () => S((o) => o ?? N),
            onBlur: () => S(null),
            onKeyDown: Ye
          }
        ),
        /* @__PURE__ */ n(
          "div",
          {
            ref: (o) => {
              m.el.zone = o;
            },
            className: a.zone,
            style: { left: Y, right: ue },
            tabIndex: 0,
            role: "slider",
            "aria-label": `${s.label} budget`,
            "aria-orientation": "vertical",
            "aria-describedby": f,
            "aria-valuemin": x.min,
            "aria-valuemax": x.max,
            "aria-valuenow": e,
            "aria-valuetext": R(s, e),
            "data-dragging": X || void 0,
            onKeyDown: Xe,
            onPointerDown: We,
            children: /* @__PURE__ */ h("span", { className: a.handle, children: [
              /* @__PURE__ */ h("svg", { className: a.grip, width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                /* @__PURE__ */ n("circle", { cx: "12", cy: "9", r: "1" }),
                /* @__PURE__ */ n("circle", { cx: "19", cy: "9", r: "1" }),
                /* @__PURE__ */ n("circle", { cx: "5", cy: "9", r: "1" }),
                /* @__PURE__ */ n("circle", { cx: "12", cy: "15", r: "1" }),
                /* @__PURE__ */ n("circle", { cx: "19", cy: "15", r: "1" }),
                /* @__PURE__ */ n("circle", { cx: "5", cy: "15", r: "1" })
              ] }),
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
              m.el.chip = o;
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
              m.el.panel = o;
            },
            className: a.panel,
            style: { top: U, width: be, opacity: y === null ? 0 : 1 },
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
const Rs = [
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
function Qs({
  metrics: s,
  period: t,
  subtitle: e,
  metricId: i,
  defaultMetricId: r,
  onMetricIdChange: l,
  budgets: d,
  defaultBudgets: _ = {},
  onBudgetsChange: f,
  rules: $,
  defaultRules: k = Rs,
  onRulesChange: V,
  currency: P = "USD",
  className: A
}) {
  const F = Ce(), y = ke(), [S, X] = ye(i, r ?? s[0]?.id ?? "", l), [p, m] = ye(d, _, f), [z, N] = ye($, k, V), g = te(() => et(t), [t.start, t.days]), c = s.find((b) => b.id === S) ?? s[0], L = te(() => nt(c, g), [c, g]), W = p[c.id] ?? c.budget.max, T = lt(c, L, W, g, P), { values: v, lower: ie, upper: M, today: G, days: B } = L, C = g.label, J = `${F}-table`, H = `${F}-note`, ne = z.map((b) => ({ share: b.share, on: b.on, status: ot(rt(L, W * b.share), g) }));
  return /* @__PURE__ */ n("section", { className: [a.root, A].filter(Boolean).join(" "), "aria-labelledby": `${F}-title`, children: /* @__PURE__ */ h("div", { className: a.inner, children: [
    /* @__PURE__ */ h("header", { className: a.header, children: [
      /* @__PURE__ */ h("div", { className: a.heading, children: [
        /* @__PURE__ */ n("h2", { id: `${F}-title`, children: "Usage forecast" }),
        e && /* @__PURE__ */ n("p", { children: e })
      ] }),
      /* @__PURE__ */ n(
        Ke,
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
      /* @__PURE__ */ n(xe, { term: "Used so far", value: de(c, v[G]), unit: we(c), foot: `${T.usedShare}% of budget` }),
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
      Es,
      {
        metric: c,
        projection: L,
        budget: W,
        onBudget: (b) => m({ ...p, [c.id]: b }),
        rules: ne,
        calendar: g,
        label: T.label,
        tableId: J,
        noteId: H,
        reduced: y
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
              onClick: () => N(z.map((ae, O) => O === D ? { ...ae, on: !ae.on } : ae)),
              children: [
                /* @__PURE__ */ n("span", { className: a.check, "aria-hidden": "true", children: /* @__PURE__ */ n("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ n("path", { d: "M20 6 9 17l-5-5" }) }) }),
                /* @__PURE__ */ h("span", { className: a.rulePct, children: [
                  I,
                  "%"
                ] }),
                /* @__PURE__ */ n("span", { className: a.ruleWhen, children: /* @__PURE__ */ n(qe, { children: b.status }) })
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
        g.year
      ] }),
      /* @__PURE__ */ n("thead", { children: /* @__PURE__ */ h("tr", { children: [
        /* @__PURE__ */ n("th", { scope: "col", children: "Date" }),
        /* @__PURE__ */ n("th", { scope: "col", children: "Reading" }),
        /* @__PURE__ */ n("th", { scope: "col", children: "Likely range" })
      ] }) }),
      /* @__PURE__ */ n("tbody", { children: v.slice(1).map((b, D) => {
        const I = D + 1;
        return /* @__PURE__ */ h("tr", { children: [
          /* @__PURE__ */ n("th", { scope: "row", children: I <= G ? C(I) : `${C(I)} (forecast)` }),
          /* @__PURE__ */ n("td", { children: R(c, b) }),
          /* @__PURE__ */ n("td", { children: I <= G ? "Measured" : he(c, ie[I], M[I], " to ") })
        ] }, I);
      }) })
    ] }) })
  ] }) });
}
export {
  Qs as UsageForecast
};
