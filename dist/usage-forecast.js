import "./usage-forecast.css";
import "./pui-foundation.css";
import { jsxs as h, jsx as s } from "react/jsx-runtime";
/* empty css                               */
import { IconGripHorizontal as Ze, IconCheck as Ke } from "@tabler/icons-react";
import { useId as Pe, useRef as De, useState as re, useMemo as te, useLayoutEffect as Se } from "react";
import { u as ye } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as $e } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Ge } from "./segmented-control.js";
import { TextMorph as qe } from "./text-morph.js";
import { isComposing as Je } from "@ui-sdk/core";
import { r as Ae } from "./chunks/keyboard-CWo-RCLL.js";
import { u as Qe } from "./chunks/use-drag-DxpD1QCo.js";
import { S as ee } from "./chunks/spring-D7E6BJgv.js";
import { f as et } from "./chunks/money-BgTXC9J_.js";
import { u as Ce } from "./chunks/swap-HkFMuNJ0.js";
const tt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function nt({ start: n, days: t }) {
  const e = /* @__PURE__ */ new Date(`${n}T00:00:00Z`), i = (r) => new Date(e.getTime() + (r - 1) * 864e5);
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
const st = 2.85, at = 0.708;
function rt(n, t) {
  const { readings: e, pace: i } = n, r = e.length - 1, l = e.slice(), d = e.slice(), _ = e.slice();
  for (let f = r + 1; f <= t.days; f++) {
    const k = (t.weekend(f) ? i.weekend : i.weekday) * (1 + i.growth) ** f;
    l[f] = l[f - 1] + k;
    const $ = f - r, R = i.spread * (st * Math.sqrt($) + $);
    d[f] = l[f] + R, _[f] = l[f] - R * at;
  }
  return { values: l, upper: d, lower: _, today: r, days: t.days };
}
function ne(n, t) {
  if (n[0] >= t) return 0;
  for (let e = 1; e < n.length; e++)
    if (n[e] >= t) {
      const i = n[e - 1];
      return e - 1 + (t - i) / (n[e] - i);
    }
  return null;
}
const Z = (n) => Math.max(1, Math.ceil(n));
function ot(n, t) {
  const e = ne(n.values, t), i = n.values[n.days], r = ne(n.upper, t);
  if (e === null)
    return { kind: "under", share: Math.round(i / t * 100), early: r === null ? null : Z(r) };
  if (e <= n.today)
    return { kind: "passed", day: Z(e), over: Math.round(n.values[n.today] / t * 100 - 100) };
  const l = ne(n.lower, t);
  return { kind: "reach", day: Z(e), early: Z(r ?? e), late: l === null ? null : Z(l) };
}
function it(n, t) {
  const e = ne(n.values, t);
  return e === null ? { kind: "never" } : e === 0 ? { kind: "since" } : e <= n.today ? { kind: "reached", day: Z(e) } : { kind: "expected", day: Z(e) };
}
function lt(n, t) {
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
const de = (n, t) => t.toFixed(n.unit.decimals), E = (n, t) => de(n, t) + n.unit.suffix, he = (n, t, e, i) => `${de(n, t)}${i}${E(n, e)}`, we = (n) => n.unit.suffix.replace(" ", " ");
function ct(n, t, e, i) {
  const r = i.label, l = E(n, t.values[t.days]), d = r(t.days);
  switch (e.kind) {
    case "passed":
      return {
        headline: `You passed the budget on ${r(e.day)}`,
        detail: `Usage is ${e.over === 0 ? "at the budget" : `${e.over}% over`} today and heading for ${l} by ${d}.`
      };
    case "reach": {
      const _ = t.days - e.day, f = _ === 0 ? "On the last day of the period" : `${_} day${_ === 1 ? "" : "s"} before the period closes`, k = e.late !== null ? e.late === e.early ? "" : `, likely between ${r(e.early)} and ${r(e.late)}` : e.early < e.day ? `, as early as ${r(e.early)}` : "";
      return { headline: `At this pace you reach the budget on ${r(e.day)}`, detail: `${f}${k}.` };
    }
    case "under":
      return {
        headline: "At this pace you stay under budget",
        detail: `Heading for ${l} by ${d}, ${e.share}% of budget.${e.early === null ? "" : ` A busy week could cross it on ${r(e.early)}.`}`
      };
  }
}
function dt(n, t, e, i, r) {
  const l = ot(t, e), { headline: d, detail: _ } = ct(n, t, l, i), f = t.values[t.today], k = t.values[t.days], $ = Math.max(0, k - e) * n.overage.price;
  return {
    outlook: l,
    headline: d,
    detail: _,
    live: `${n.label}: ${d}. ${_}`,
    label: `${n.label} this billing period: ${E(n, f)} used through ${i.label(t.today)}, forecast ${E(n, k)} by ${i.label(t.days)} against a ${E(n, e)} budget. ${d}.`,
    usedShare: Math.round(f / e * 100),
    cost: $,
    costLabel: et($, r, 0),
    costNote: $ > 0 ? n.overage.note : "Within budget"
  };
}
const ge = 1 / 240;
function ht(n) {
  if (n <= 0) return 0;
  if (n >= 1) return 1;
  const t = (l) => 3 * 0.22 * l * (1 - l) ** 2 + 3 * 0.36 * l * l * (1 - l) + l ** 3, e = (l) => 3 * l * (1 - l) ** 2 + 3 * l * l * (1 - l) + l ** 3;
  let i = 0, r = 1;
  for (let l = 0; l < 24; l++) {
    const d = (i + r) / 2;
    t(d) < n ? i = d : r = d;
  }
  return e((i + r) / 2);
}
const ut = "_root_1un1j_1", pt = "_inner_1un1j_23", mt = "_srOnly_1un1j_31", ft = "_header_1un1j_44", _t = "_heading_1un1j_52", yt = "_story_1un1j_65", gt = "_headline_1un1j_74", bt = "_detail_1un1j_82", vt = "_words_1un1j_88", xt = "_word_1un1j_88", wt = "_wordIn_1un1j_99", $t = "_wordsOut_1un1j_104", kt = "_kpis_1un1j_127", Nt = "_kpi_1un1j_127", jt = "_value_1un1j_151", Lt = "_num_1un1j_168", Mt = "_unit_1un1j_172", Dt = "_foot_1un1j_178", St = "_rise_1un1j_186", At = "_riseIn_1un1j_195", Tt = "_riseOut_1un1j_199", It = "_counter_1un1j_221", Ot = "_counterValue_1un1j_226", Ft = "_column_1un1j_230", Pt = "_sizer_1un1j_238", Ct = "_glyph_1un1j_242", Et = "_symbol_1un1j_259", Rt = "_chart_1un1j_264", zt = "_svg_1un1j_269", Vt = "_future_1un1j_274", Ht = "_baseline_1un1j_278", Ut = "_grid_1un1j_282", Yt = "_axis_1un1j_286", Xt = "_todayLabel_1un1j_287", Wt = "_tickLabel_1un1j_288", Bt = "_todayLine_1un1j_298", Zt = "_band_1un1j_308", Kt = "_forecast_1un1j_313", Gt = "_actual_1un1j_314", qt = "_over_1un1j_330", Jt = "_budget_1un1j_340", Qt = "_fade_1un1j_344", en = "_tick_1un1j_288", tn = "_drop_1un1j_366", nn = "_marker_1un1j_372", sn = "_todayDot_1un1j_378", an = "_hover_1un1j_384", rn = "_hoverLine_1un1j_389", on = "_hoverRange_1un1j_393", ln = "_hoverDot_1un1j_401", cn = "_yLabels_1un1j_412", dn = "_yLabel_1un1j_412", hn = "_hit_1un1j_434", un = "_zone_1un1j_442", pn = "_handle_1un1j_452", mn = "_grip_1un1j_472", fn = "_rule_1un1j_495", _n = "_handleLabel_1un1j_501", yn = "_handleValue_1un1j_506", gn = "_when_1un1j_511", bn = "_whenInner_1un1j_521", vn = "_panel_1un1j_537", xn = "_panelHead_1un1j_556", wn = "_panelTag_1un1j_564", $n = "_panelValue_1un1j_569", kn = "_panelNote_1un1j_577", Nn = "_footer_1un1j_582", jn = "_rules_1un1j_590", Ln = "_rulesLabel_1un1j_597", Mn = "_check_1un1j_627", Dn = "_rulePct_1un1j_648", Sn = "_ruleWhen_1un1j_652", An = "_legend_1un1j_657", a = {
  root: ut,
  inner: pt,
  srOnly: mt,
  header: ft,
  heading: _t,
  story: yt,
  headline: gt,
  detail: bt,
  words: vt,
  word: xt,
  wordIn: wt,
  "uf-word-in": "_uf-word-in_1un1j_1",
  wordsOut: $t,
  "uf-word-out": "_uf-word-out_1un1j_1",
  kpis: kt,
  kpi: Nt,
  value: jt,
  num: Lt,
  unit: Mt,
  foot: Dt,
  rise: St,
  riseIn: At,
  "uf-rise-in": "_uf-rise-in_1un1j_1",
  riseOut: Tt,
  "uf-rise-out": "_uf-rise-out_1un1j_1",
  counter: It,
  counterValue: Ot,
  column: Ft,
  sizer: Pt,
  glyph: Ct,
  symbol: Et,
  chart: Rt,
  svg: zt,
  future: Vt,
  baseline: Ht,
  grid: Ut,
  axis: Yt,
  todayLabel: Xt,
  tickLabel: Wt,
  todayLine: Bt,
  band: Zt,
  forecast: Kt,
  actual: Gt,
  over: qt,
  budget: Jt,
  fade: Qt,
  tick: en,
  drop: tn,
  marker: nn,
  todayDot: sn,
  hover: an,
  hoverLine: rn,
  hoverRange: on,
  hoverDot: ln,
  yLabels: cn,
  yLabel: dn,
  hit: hn,
  zone: un,
  handle: pn,
  grip: mn,
  rule: fn,
  handleLabel: _n,
  handleValue: yn,
  when: gn,
  whenInner: bn,
  panel: vn,
  panelHead: xn,
  panelTag: wn,
  panelValue: $n,
  panelNote: kn,
  footer: Nn,
  rules: jn,
  rulesLabel: Ln,
  check: Mn,
  rulePct: Dn,
  ruleWhen: Sn,
  legend: An
};
function oe({ text: n, className: t }) {
  const { layers: e, drop: i } = Ce(n, n, $e()), r = e[e.length - 1];
  return /* @__PURE__ */ h("span", { className: t ? `${a.rise} ${t}` : a.rise, children: [
    /* @__PURE__ */ s("span", { className: r.phase === "enter" ? a.riseIn : void 0, children: r.value }, r.id),
    e.slice(0, -1).map((l) => /* @__PURE__ */ s("span", { className: a.riseOut, "aria-hidden": "true", onAnimationEnd: (d) => d.target === d.currentTarget && i(l.id), children: l.value }, l.id))
  ] });
}
function Te({ text: n }) {
  const { layers: t, drop: e } = Ce(n, n, $e()), i = t[t.length - 1];
  return /* @__PURE__ */ h("span", { className: a.words, "aria-hidden": "true", children: [
    i.value.split(" ").map((r, l) => /* @__PURE__ */ s(
      "span",
      {
        className: i.phase === "enter" ? `${a.word} ${a.wordIn}` : a.word,
        style: { "--i": l },
        children: r
      },
      `${i.id}-${l}`
    )),
    t.slice(0, -1).map((r) => /* @__PURE__ */ s("span", { className: a.wordsOut, onAnimationEnd: (l) => l.target === l.currentTarget && e(r.id), children: r.value.split(" ").map((l, d) => /* @__PURE__ */ s("span", { className: a.word, children: l }, d)) }, `out-${r.id}`))
  ] });
}
const Tn = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function In({ d: n }) {
  return /* @__PURE__ */ h("span", { className: a.column, children: [
    /* @__PURE__ */ s("span", { className: a.sizer, children: n }),
    Tn.map((t) => {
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
    /* @__PURE__ */ s("span", { className: a.counterValue, "aria-hidden": "true", children: t.map((e, i) => {
      const r = t.length - i;
      return e >= "0" && e <= "9" ? /* @__PURE__ */ s(In, { d: Number(e) }, `d${r}`) : /* @__PURE__ */ s("span", { className: a.symbol, children: e }, `s${r}-${e}`);
    }) })
  ] });
}
const U = 52, ue = 10, H = 30, Re = 30, be = 176, ve = 14, On = 560, Ie = 7, Oe = 28, Fn = [48, 60], Pn = 18;
function Cn(n, t, e) {
  const i = Math.max(U + ue + 30, Math.round(n)), r = i >= 520 ? 264 : 232, l = i - ue;
  return { w: i, h: r, right: l, bottom: r - Re, step: (l - U) / e, today: t, days: e };
}
const C = (n, t) => U + t * n.step, ce = (n) => Math.round(n) + 0.5, B = (n) => n.toFixed(2);
function En(n, t, e) {
  const i = (d) => n.bottom - (d - t.axis.min) / (t.axis.max - t.axis.min) * (n.bottom - H), r = new Float64Array(e.days + 1 + 2 * (e.days - e.today + 1));
  let l = 0;
  for (const d of e.values) r[l++] = i(d);
  for (let d = e.today; d <= e.days; d++) r[l++] = i(e.upper[d]);
  for (let d = e.today; d <= e.days; d++) r[l++] = i(e.lower[d]);
  return r;
}
class Rn {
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
        const r = ht((t - this.morphStart) / On);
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
    const e = t.frame, i = this.cur, { today: r, days: l } = e, d = l - r + 1, _ = (p, m) => `${B(C(e, p))},${B(m)}`;
    let f = `M${_(0, i[0])}`;
    for (let p = 1; p <= r; p++) f += `L${_(p, i[p])}`;
    let k = `M${_(r, i[r])}`;
    for (let p = r + 1; p <= l; p++) k += `L${_(p, i[p])}`;
    const $ = l + 1, R = $ + d;
    let F = `M${_(r, i[$])}`;
    for (let p = 1; p < d; p++) F += `L${_(r + p, i[$ + p])}`;
    for (let p = d - 1; p >= 0; p--) F += `L${_(r + p, i[R + p])}`;
    F += "Z";
    const S = this.el.paths;
    this.set(S[0], "d", F), this.set(S[1], "d", F), this.set(S[2], "d", k), this.set(S[3], "d", k), this.set(S[4], "d", f), this.set(S[5], "d", f), this.set(this.el.todayDot, "cy", String(i[r]));
    const O = this.budget.x;
    this.set(this.el.clipOver, "d", `M0,-60H${e.w}V${B(O)}H0Z`), this.set(this.el.clipUnder, "d", `M0,${B(O)}H${e.w}V${e.h + 60}H0Z`), this.set(this.el.budget, "transform", `translateY(${Math.round(O)}px)`), this.set(this.el.zone, "transform", `translateY(${Math.round(O) - 16}px)`);
    const [y, D] = this.marker.map((p) => p.x);
    this.set(this.el.drop, "d", `M${B(y)},${B(D)}V${e.bottom}`), this.set(this.el.marker, "cx", String(y)), this.set(this.el.marker, "cy", String(D));
    const Y = Math.min(e.right - Oe, Math.max(U + Oe, y));
    this.set(this.el.chip, "transform", `translateX(${+Y.toFixed(3)}px)`);
    for (const p of this.el.axis) {
      const m = p?.firstElementChild;
      if (!p || !m) continue;
      const z = Number(m.getAttribute("x")), N = m.getAttribute("text-anchor") === "end" ? z - Pn : z, [g, c] = Fn, j = t.marker.shown ? Math.min(1, Math.max(0, (Math.abs(Y - N) - g) / (c - g))) : 1;
      this.set(p, "opacity", String(+j.toFixed(3)));
    }
    this.ticks.forEach(
      ([p, m], z) => this.set(this.el.ticks[z], "transform", `translateX(${+p.x.toFixed(3)}px) translateY(${+m.x.toFixed(3)}px)`)
    ), this.panelShown && this.set(this.el.panel, "transform", `translateX(${+this.panel.x.toFixed(3)}px)`);
  }
}
const Fe = (n) => (String(n).split(".")[1] ?? "").length;
function zn({
  metric: n,
  projection: t,
  budget: e,
  onBudget: i,
  rules: r,
  calendar: l,
  label: d,
  tableId: _,
  noteId: f,
  reduced: k
}) {
  const $ = Pe(), R = De(null), F = De(null), [S, O] = re(null), [y, D] = re(null), [Y, p] = re(!1), m = te(() => new Rn(), []), z = Qe();
  Se(() => {
    const o = R.current, u = () => O(o.getBoundingClientRect().width);
    u();
    const w = new ResizeObserver(u);
    w.observe(o);
    const K = () => m.kick();
    return document.addEventListener("visibilitychange", K), () => {
      w.disconnect(), document.removeEventListener("visibilitychange", K), m.stop();
    };
  }, [m]);
  const { today: N, days: g } = t, c = te(() => Cn(S ?? 489, N, g), [S, N, g]), j = l.label, { min: X, max: A } = n.axis, v = (o) => c.bottom - (o - X) / (A - X) * (c.bottom - H), ie = te(() => En(c, n, t), [c, n, t]), L = t.values, G = te(() => Array.from({ length: Math.ceil(g / Ie) }, (o, u) => 1 + u * Ie), [g]), W = r.map((o) => {
    const u = ne(L, e * o.share);
    return u === null ? { x: c.right, y: v(L[g]), shown: !1 } : u === 0 ? { x: U, y: v(L[0]), shown: !1 } : { x: C(c, u), y: v(e * o.share), shown: !0 };
  }), P = ne(L, e), q = P === null ? { x: c.right, y: v(L[g]), shown: !1 } : { x: C(c, P), y: v(e), shown: !0 }, V = P === null ? null : Z(P), [se, b] = re(V === null ? "" : j(V));
  V !== null && j(V) !== se && b(j(V));
  const [M, T] = re(null);
  y !== null && y !== M && T(y);
  const ae = y === null ? null : C(c, y) + ve + be <= c.w ? C(c, y) + ve : C(c, y) - ve - be;
  Se(() => {
    m.reduced = k, m.sync({ frame: c, shape: ie, budgetY: v(e), marker: q, ticks: W, panelX: ae }, S !== null);
  });
  const I = y ?? N, ze = I <= N ? `${j(I)}: ${E(n, L[I])} used, ${Math.round(L[I] / e * 100)}% of budget` : `${j(I)} forecast: ${E(n, L[I])}, likely ${he(n, t.lower[I], t.upper[I], " to ")}`, ke = (o) => {
    const u = F.current.getBoundingClientRect();
    return Math.min(g, Math.max(1, Math.round((o - u.left) / u.width * g)));
  }, Ve = (o) => {
    Y || (o.pointerType === "mouse" || o.buttons) && D(ke(o.clientX));
  }, He = (o) => {
    o.pointerType === "mouse" && !Y && D(null);
  }, Ue = (o) => {
    if (Je(o)) return;
    const u = o.key === "Escape" && y !== null ? null : Ae(o, I, 1, g, 1, 7);
    u !== void 0 && (o.preventDefault(), D(u === null ? null : Math.min(g, Math.max(1, u))));
  }, x = n.budget, Ne = (o) => {
    const u = Math.round((o - x.min) / x.step) * x.step + x.min;
    return Number(Math.min(x.max, Math.max(x.min, u)).toFixed(Fe(x.step)));
  }, pe = (A - X) / (c.bottom - H), Ye = (o) => {
    const u = Ae(o, e, x.min, x.max, x.step, 5 * x.step);
    if (u === void 0) return;
    o.preventDefault();
    const w = u === x.max ? x.max : Ne(u);
    w !== e && i(w);
  }, Xe = (o) => {
    if (o.button !== 0 || !o.isPrimary) return;
    o.preventDefault(), o.currentTarget.focus();
    const u = o.clientY;
    let w = e;
    m.dragY = v(e), p(!0), D(null), z(o, {
      onMove: ({ y: K }) => {
        const Q = e + (u - K) * pe, fe = Math.min(x.max, Math.max(x.min, Q)), We = Math.abs(Q - fe) / pe, Be = Math.sign(Q - fe) * 14 * (1 - Math.exp(-We / 48)) * pe;
        m.dragY = v(fe + Be), m.kick();
        const _e = Ne(Q);
        _e !== w && i(_e), w = _e;
      },
      onEnd: (K, Q) => {
        Q && w !== e && i(e), m.dragY = null, m.kick(), p(!1);
      }
    });
  }, me = [];
  for (let o = X; o <= A + 1e-9; o += n.axis.step) me.push(Number(o.toFixed(4)));
  const le = y === null ? 0 : ce(C(c, y)), je = y !== null && y > N, J = ce(C(c, N)), Le = `${$}-over`, Me = `${$}-under`;
  return /* @__PURE__ */ h(
    "div",
    {
      ref: R,
      className: a.chart,
      style: { height: c.h },
      onPointerDown: (o) => !m.el.zone?.contains(o.target) && D(ke(o.clientX)),
      onPointerMove: Ve,
      onPointerLeave: He,
      onPointerCancel: () => D(null),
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
                /* @__PURE__ */ s("clipPath", { id: Le, children: /* @__PURE__ */ s("path", { ref: (o) => {
                  m.el.clipOver = o;
                } }) }),
                /* @__PURE__ */ s("clipPath", { id: Me, children: /* @__PURE__ */ s("path", { ref: (o) => {
                  m.el.clipUnder = o;
                } }) })
              ] }),
              /* @__PURE__ */ h("g", { "aria-hidden": "true", children: [
                /* @__PURE__ */ s("rect", { className: a.future, x: J, y: H, width: c.right - J, height: c.bottom - H }),
                me.map((o, u) => /* @__PURE__ */ s(
                  "line",
                  {
                    className: u === 0 ? a.baseline : a.grid,
                    x1: U,
                    x2: c.right,
                    y1: ce(v(o)),
                    y2: ce(v(o))
                  },
                  o
                )),
                G.map((o, u) => {
                  const w = u === G.length - 1 && C(c, o) + 22 > c.w;
                  return /* @__PURE__ */ s("g", { ref: (K) => {
                    m.el.axis[u] = K;
                  }, children: /* @__PURE__ */ s("text", { className: a.axis, x: w ? c.w - 1 : C(c, o), y: c.bottom + 20, textAnchor: w ? "end" : "middle", children: j(o) }) }, o);
                }),
                /* @__PURE__ */ s("line", { className: a.todayLine, x1: J, x2: J, y1: H - 8, y2: c.bottom }),
                /* @__PURE__ */ s("text", { className: a.todayLabel, x: J, y: H - 14, textAnchor: "middle", children: "Today" }),
                ["band", "forecast", "actual"].map((o, u) => /* @__PURE__ */ h("g", { children: [
                  /* @__PURE__ */ s("path", { ref: (w) => {
                    m.el.paths[u * 2] = w;
                  }, className: a[o], clipPath: `url(#${Me})` }),
                  /* @__PURE__ */ s(
                    "path",
                    {
                      ref: (w) => {
                        m.el.paths[u * 2 + 1] = w;
                      },
                      className: `${a[o]} ${a.over}`,
                      clipPath: `url(#${Le})`
                    }
                  )
                ] }, o)),
                /* @__PURE__ */ s("g", { ref: (o) => {
                  m.el.budget = o;
                }, children: /* @__PURE__ */ s("line", { className: a.budget, x1: U, x2: c.right, y1: 0.5, y2: 0.5 }) }),
                r.map((o, u) => /* @__PURE__ */ h(
                  "g",
                  {
                    ref: (w) => {
                      m.el.ticks[u] = w;
                    },
                    className: a.fade,
                    style: { opacity: W[u].shown ? 1 : 0 },
                    children: [
                      /* @__PURE__ */ s(
                        "path",
                        {
                          className: a.tick,
                          d: "M0,7V-7",
                          pathLength: 1,
                          style: { strokeDasharray: o.on ? "1 1" : "0 1", opacity: o.on ? 1 : 0 }
                        }
                      ),
                      /* @__PURE__ */ s("g", { className: a.fade, style: { opacity: o.on ? 1 : 0 }, children: /* @__PURE__ */ h("text", { className: a.tickLabel, x: -6, y: -6, textAnchor: "end", children: [
                        Math.round(o.share * 100),
                        "%"
                      ] }) })
                    ]
                  },
                  o.share
                )),
                /* @__PURE__ */ h("g", { className: a.fade, style: { opacity: q.shown ? 1 : 0 }, children: [
                  /* @__PURE__ */ s("path", { ref: (o) => {
                    m.el.drop = o;
                  }, className: a.drop }),
                  /* @__PURE__ */ s("circle", { ref: (o) => {
                    m.el.marker = o;
                  }, className: a.marker, r: 5 })
                ] }),
                /* @__PURE__ */ s("circle", { ref: (o) => {
                  m.el.todayDot = o;
                }, className: a.todayDot, r: 4, cx: J }),
                /* @__PURE__ */ h("g", { className: a.hover, style: { opacity: y === null ? 0 : 1 }, children: [
                  /* @__PURE__ */ s("line", { className: a.hoverLine, x1: le, x2: le, y1: H, y2: c.bottom }),
                  /* @__PURE__ */ s("g", { style: { transform: y === null ? "none" : `translateX(${le}px)` }, children: /* @__PURE__ */ s(
                    "path",
                    {
                      className: a.hoverRange,
                      d: je ? `M0,${B(v(t.upper[y]))}V${B(v(t.lower[y]))}` : "M0,0"
                    }
                  ) }),
                  /* @__PURE__ */ s(
                    "circle",
                    {
                      className: a.hoverDot,
                      r: 4,
                      cx: le,
                      cy: y === null ? 0 : v(L[y]),
                      "data-forecast": je || void 0
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ s("div", { className: a.yLabels, "aria-hidden": "true", children: me.map((o, u) => /* @__PURE__ */ s("span", { className: a.yLabel, style: { top: Math.round(v(o)) }, children: /* @__PURE__ */ s(oe, { text: n.axis.label(o) }) }, u)) }),
        /* @__PURE__ */ s(
          "div",
          {
            ref: F,
            className: a.hit,
            style: { left: U, right: ue, bottom: Re },
            tabIndex: 0,
            role: "slider",
            "aria-label": "Inspect a day",
            "aria-orientation": "horizontal",
            "aria-valuemin": 1,
            "aria-valuemax": g,
            "aria-valuenow": I,
            "aria-valuetext": ze,
            onFocus: () => D((o) => o ?? N),
            onBlur: () => D(null),
            onKeyDown: Ue
          }
        ),
        /* @__PURE__ */ s(
          "div",
          {
            ref: (o) => {
              m.el.zone = o;
            },
            className: a.zone,
            style: { left: U, right: ue },
            tabIndex: 0,
            role: "slider",
            "aria-label": `${n.label} budget`,
            "aria-orientation": "vertical",
            "aria-describedby": f,
            "aria-valuemin": x.min,
            "aria-valuemax": x.max,
            "aria-valuenow": e,
            "aria-valuetext": E(n, e),
            "data-dragging": Y || void 0,
            onKeyDown: Ye,
            onPointerDown: Xe,
            children: /* @__PURE__ */ h("span", { className: a.handle, children: [
              /* @__PURE__ */ s(Ze, { className: a.grip, size: "var(--pui-icon-xs)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }),
              /* @__PURE__ */ s("span", { className: a.handleLabel, children: "Budget" }),
              /* @__PURE__ */ h("span", { className: a.handleValue, children: [
                /* @__PURE__ */ s("span", { className: a.num, children: /* @__PURE__ */ s(Ee, { value: e.toFixed(Fe(x.step)) }) }),
                /* @__PURE__ */ s(oe, { text: we(n) })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ s(
          "div",
          {
            ref: (o) => {
              m.el.chip = o;
            },
            className: a.when,
            style: { top: c.bottom + 6, opacity: q.shown ? 1 : 0 },
            "aria-hidden": "true",
            children: /* @__PURE__ */ s("span", { className: a.whenInner, children: /* @__PURE__ */ s(oe, { text: se }) })
          }
        ),
        M !== null && /* @__PURE__ */ h(
          "div",
          {
            ref: (o) => {
              m.el.panel = o;
            },
            className: a.panel,
            style: { top: H, width: be, opacity: y === null ? 0 : 1 },
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ h("p", { className: a.panelHead, children: [
                /* @__PURE__ */ s("span", { children: j(M) }),
                /* @__PURE__ */ s("span", { className: a.panelTag, children: M === N ? "Today" : M < N ? "Actual" : "Forecast" })
              ] }),
              /* @__PURE__ */ s("p", { className: a.panelValue, children: E(n, L[M]) }),
              /* @__PURE__ */ s("p", { className: a.panelNote, children: M <= N ? `${Math.round(L[M] / e * 100)}% of budget` : `Likely ${he(n, t.lower[M], t.upper[M], "–")}` })
            ]
          }
        )
      ]
    }
  );
}
const Vn = [
  { share: 0.5, on: !1 },
  { share: 0.8, on: !0 },
  { share: 1, on: !0 }
];
function xe({ term: n, value: t, unit: e, foot: i, over: r }) {
  return /* @__PURE__ */ h("div", { className: a.kpi, children: [
    /* @__PURE__ */ s("dt", { children: n }),
    /* @__PURE__ */ h("dd", { className: a.value, "data-tone": r ? "over" : void 0, children: [
      /* @__PURE__ */ s("span", { className: a.num, children: /* @__PURE__ */ s(Ee, { value: t }) }),
      e && /* @__PURE__ */ s(oe, { className: a.unit, text: e })
    ] }),
    /* @__PURE__ */ s("dd", { className: a.foot, children: /* @__PURE__ */ s(oe, { text: i }) })
  ] });
}
function ns({
  metrics: n,
  period: t,
  subtitle: e,
  metricId: i,
  defaultMetricId: r,
  onMetricIdChange: l,
  budgets: d,
  defaultBudgets: _ = {},
  onBudgetsChange: f,
  rules: k,
  defaultRules: $ = Vn,
  onRulesChange: R,
  currency: F = "USD",
  className: S
}) {
  const O = Pe(), y = $e(), [D, Y] = ye(i, r ?? n[0]?.id ?? "", l), [p, m] = ye(d, _, f), [z, N] = ye(k, $, R), g = te(() => nt(t), [t.start, t.days]), c = n.find((b) => b.id === D) ?? n[0], j = te(() => rt(c, g), [c, g]), X = p[c.id] ?? c.budget.max, A = dt(c, j, X, g, F), { values: v, lower: ie, upper: L, today: G, days: W } = j, P = g.label, q = `${O}-table`, V = `${O}-note`, se = z.map((b) => ({ share: b.share, on: b.on, status: lt(it(j, X * b.share), g) }));
  return /* @__PURE__ */ s("section", { className: [a.root, S].filter(Boolean).join(" "), "aria-labelledby": `${O}-title`, children: /* @__PURE__ */ h("div", { className: a.inner, children: [
    /* @__PURE__ */ h("header", { className: a.header, children: [
      /* @__PURE__ */ h("div", { className: a.heading, children: [
        /* @__PURE__ */ s("h2", { id: `${O}-title`, children: "Usage forecast" }),
        e && /* @__PURE__ */ s("p", { children: e })
      ] }),
      /* @__PURE__ */ s(
        Ge,
        {
          label: "Metric",
          options: n.map((b) => ({ value: b.id, label: b.label })),
          value: c.id,
          onValueChange: Y
        }
      )
    ] }),
    /* @__PURE__ */ h("div", { className: a.story, children: [
      /* @__PURE__ */ s("p", { className: a.headline, children: /* @__PURE__ */ s(Te, { text: A.headline }) }),
      /* @__PURE__ */ s("p", { className: a.detail, children: /* @__PURE__ */ s(Te, { text: A.detail }) }),
      /* @__PURE__ */ s("p", { className: a.srOnly, "aria-live": "polite", children: A.live })
    ] }),
    /* @__PURE__ */ h("dl", { className: a.kpis, children: [
      /* @__PURE__ */ s(xe, { term: "Used so far", value: de(c, v[G]), unit: we(c), foot: `${A.usedShare}% of budget` }),
      /* @__PURE__ */ s(
        xe,
        {
          term: `Projected by ${P(W)}`,
          value: de(c, v[W]),
          unit: we(c),
          foot: `Likely ${he(c, ie[W], L[W], "–")}`
        }
      ),
      /* @__PURE__ */ s(xe, { term: "Cost above budget", value: A.costLabel, foot: A.costNote, over: A.cost > 0 })
    ] }),
    /* @__PURE__ */ s(
      zn,
      {
        metric: c,
        projection: j,
        budget: X,
        onBudget: (b) => m({ ...p, [c.id]: b }),
        rules: se,
        calendar: g,
        label: A.label,
        tableId: q,
        noteId: V,
        reduced: y
      }
    ),
    /* @__PURE__ */ h("footer", { className: a.footer, children: [
      /* @__PURE__ */ h("div", { className: a.rules, role: "group", "aria-label": "Budget alerts", "aria-describedby": V, children: [
        /* @__PURE__ */ s("span", { className: a.rulesLabel, children: "Alert at" }),
        se.map((b, M) => {
          const T = Math.round(b.share * 100);
          return /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              className: a.rule,
              "aria-pressed": b.on,
              "aria-label": `${T}% of budget, ${b.status.toLowerCase()}`,
              onClick: () => N(z.map((ae, I) => I === M ? { ...ae, on: !ae.on } : ae)),
              children: [
                /* @__PURE__ */ s("span", { className: a.check, "aria-hidden": "true", children: /* @__PURE__ */ s(Ke, { size: 14 }) }),
                /* @__PURE__ */ h("span", { className: a.rulePct, children: [
                  T,
                  "%"
                ] }),
                /* @__PURE__ */ s("span", { className: a.ruleWhen, children: /* @__PURE__ */ s(qe, { children: b.status }) })
              ]
            },
            b.share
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
      /* @__PURE__ */ s("p", { className: a.srOnly, id: V, children: "Drag the budget line or use the arrow keys." })
    ] }),
    /* @__PURE__ */ s("div", { className: a.srOnly, children: /* @__PURE__ */ h("table", { id: q, children: [
      /* @__PURE__ */ h("caption", { children: [
        c.label,
        ", ",
        P(1),
        " to ",
        P(W),
        ", ",
        g.year
      ] }),
      /* @__PURE__ */ s("thead", { children: /* @__PURE__ */ h("tr", { children: [
        /* @__PURE__ */ s("th", { scope: "col", children: "Date" }),
        /* @__PURE__ */ s("th", { scope: "col", children: "Reading" }),
        /* @__PURE__ */ s("th", { scope: "col", children: "Likely range" })
      ] }) }),
      /* @__PURE__ */ s("tbody", { children: v.slice(1).map((b, M) => {
        const T = M + 1;
        return /* @__PURE__ */ h("tr", { children: [
          /* @__PURE__ */ s("th", { scope: "row", children: T <= G ? P(T) : `${P(T)} (forecast)` }),
          /* @__PURE__ */ s("td", { children: E(c, b) }),
          /* @__PURE__ */ s("td", { children: T <= G ? "Measured" : he(c, ie[T], L[T], " to ") })
        ] }, T);
      }) })
    ] }) })
  ] }) });
}
export {
  ns as UsageForecast
};
