import "./eval-suite.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as o, Fragment as q } from "react/jsx-runtime";
/* empty css                               */
import { useRef as D, useLayoutEffect as se, useEffect as ee, useState as E, useMemo as V, Fragment as Ze, useId as Xe } from "react";
import { Button as ae } from "./button.js";
import { SegmentedControl as Ye } from "./segmented-control.js";
import { IconSquare as Qe, IconPlayerPlay as es, IconRotate as ss, IconArrowRight as ns, IconChevronDown as ts, IconArrowDown as as, IconArrowUp as rs, IconCheck as os, IconAlertCircle as cs } from "@tabler/icons-react";
import { isComposing as is } from "@ui-sdk/core";
import { r as ls } from "./chunks/keyboard-CWo-RCLL.js";
import { T as ds } from "./chunks/text-shimmer-2YCom34d.js";
import { S as me, T as pe } from "./chunks/spring-D7E6BJgv.js";
import { u as he } from "./chunks/use-reduced-motion-D6botKIT.js";
const Z = (e, a) => a ? e / a * 100 : 0;
function X(e, a) {
  return a ? e.baseline === "pass" && a.outcome !== "pass" ? "regression" : e.baseline !== "pass" && a.outcome === "pass" ? "improved" : "same" : "same";
}
function us(e) {
  const a = [...e.categories ?? []];
  for (const t of e.cases) a.includes(t.category) || a.push(t.category);
  return a;
}
function $e(e, a) {
  const t = { passed: 0, failed: 0, errors: 0, scored: 0, total: e.length, baselinePassed: 0 };
  for (const c of e) {
    c.baseline === "pass" && t.baselinePassed++;
    const r = a.get(c.id);
    r && (t.scored++, r.outcome === "pass" ? t.passed++ : r.outcome === "fail" ? t.failed++ : t.errors++);
  }
  return t;
}
function ms(e, a, t) {
  const c = new Map(e.cases.map((u) => [u.id, u])), l = { categories: us(e).map((u) => {
    const i = e.cases.filter((d) => d.category === u);
    return { name: u, cases: i, tally: $e(i, a) };
  }), tally: $e(e.cases, a), regressions: [], improved: [], failed: [], costUsd: 0 };
  for (const u of t) {
    const i = c.get(u), d = a.get(u);
    if (!i || !d) continue;
    l.costUsd += d.costUsd ?? 0, d.outcome !== "pass" && l.failed.push(u);
    const m = X(i, d);
    m === "regression" && l.regressions.push(u), m === "improved" && l.improved.push(u);
  }
  return l;
}
function de(e, a) {
  return e === "failed" ? a.failed : e === "regressions" ? a.regressions : e === "improved" ? a.improved : a.categories.flatMap((t) => t.cases.map((c) => c.id));
}
const Se = (e) => e.input !== void 0 || e.baselineOutput !== void 0 || e.expected !== void 0, O = (e) => (Math.round(e * 10) / 10).toFixed(1), we = (e) => `$${e.toFixed(2)}`;
function ps(e) {
  const a = Math.max(0, Math.round(e));
  return a < 60 ? `${a}s` : `${Math.floor(a / 60)}m ${String(a % 60).padStart(2, "0")}s`;
}
function hs(e) {
  return e < 60 ? `About ${Math.round(e)}s` : `About ${Math.round(e / 60)} min`;
}
const G = (e, a, t) => `${e} ${e === 1 ? a : t}`, _s = { pass: "Pass", fail: "Fail", error: "Error" };
function gs(e, a) {
  return [`${e.label}${a ? " baseline" : ""}`, `${O(e.score)}%`, e.date].filter(Boolean).join(" · ");
}
function vs(e) {
  const a = Math.min(...e) - 2, t = Math.max(...e) + 2;
  return (c) => (t - c) / (t - a || 1) * 100;
}
const fs = 0.3;
function Ns(e, a) {
  const t = e.length, c = a.length, r = Array.from({ length: t + 1 }, () => new Uint16Array(c + 1));
  for (let m = t - 1; m >= 0; m--)
    for (let h = c - 1; h >= 0; h--) r[m][h] = e[m] === a[h] ? r[m + 1][h + 1] + 1 : Math.max(r[m + 1][h], r[m][h + 1]);
  const l = [], u = (m, h, b) => {
    let f = l[l.length - 1];
    (!f || f.same !== m) && l.push(f = { same: m, a: [], b: [] }), h !== null && f.a.push(h), b !== null && f.b.push(b);
  };
  let i = 0, d = 0;
  for (; i < t || d < c; )
    i < t && d < c && e[i] === a[d] ? u(!0, e[i++], a[d++]) : d >= c || i < t && r[i + 1][d] >= r[i][d + 1] ? u(!1, e[i++], null) : u(!1, null, a[d++]);
  return l;
}
function js(e, a) {
  const t = e.split(/\s+/).filter(Boolean), c = a.split(/\s+/).filter(Boolean), r = Ns(t, c);
  for (let d = 1; d < r.length - 1; d++) {
    const m = r[d];
    m.same && m.a.length < 2 && !r[d - 1].same && !r[d + 1].same && (m.same = !1);
  }
  const l = [];
  for (const d of r) {
    const m = l[l.length - 1];
    m && !m.same && !d.same ? (m.a.push(...d.a), m.b.push(...d.b)) : l.push({ same: d.same, a: [...d.a], b: [...d.b] });
  }
  if (l.reduce((d, m) => d + (m.same ? m.a.length : 0), 0) / Math.max(t.length, c.length, 1) < fs) return null;
  const i = (d, m) => l.filter((h) => h[d].length).map((h) => ({ kind: h.same ? "same" : m, text: h[d].join(" ") }));
  return { before: i("a", "del"), after: i("b", "ins") };
}
const bs = (e) => /* @__PURE__ */ n(es, { "aria-hidden": "true", ...e }), ys = (e) => /* @__PURE__ */ n(Qe, { "aria-hidden": "true", ...e }), Te = (e) => /* @__PURE__ */ n(ss, { "aria-hidden": "true", ...e }), zs = (e) => /* @__PURE__ */ n(rs, { "aria-hidden": "true", ...e }), ks = (e) => /* @__PURE__ */ n(as, { "aria-hidden": "true", ...e }), Le = (e) => /* @__PURE__ */ n(ns, { "aria-hidden": "true", ...e }), Ce = (e) => /* @__PURE__ */ n(ts, { "aria-hidden": "true", ...e }), ue = (e) => /* @__PURE__ */ n(os, { "aria-hidden": "true", ...e }), $s = (e) => /* @__PURE__ */ n(cs, { "aria-hidden": "true", ...e }), ws = {
  pass: "M3.4 6.3 5.2 8.1 8.7 4.2",
  fail: "M4 4l4 4M8 4 4 8",
  error: "M6 3.4v3.1M6 8.55v.05"
};
function _e({ outcome: e, className: a }) {
  return /* @__PURE__ */ n("svg", { className: a, viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ n("path", { d: ws[e] }) });
}
const xs = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z", Is = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";
function xe({ d: e, className: a, brand: t }) {
  return /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "", className: a, "data-brand": t, "aria-hidden": "true", children: /* @__PURE__ */ n("path", { d: e }) });
}
function Q({ model: e, className: a }) {
  return e.mark ? /* @__PURE__ */ n("span", { className: a, "aria-hidden": "true", children: e.mark }) : e.brand === "claude" ? /* @__PURE__ */ n(xe, { d: Is, className: a, brand: "claude" }) : e.brand === "openai" ? /* @__PURE__ */ n(xe, { d: xs, className: a }) : null;
}
const Ms = "_root_12vjz_1", Ss = "_srOnly_12vjz_21", Ts = "_card_12vjz_33", Ls = "_summary_12vjz_57", Cs = "_gridSection_12vjz_58", Ds = "_cases_12vjz_59", Rs = "_header_12vjz_78", Bs = "_title_12vjz_90", As = "_subtitle_12vjz_103", Fs = "_subDot_12vjz_115", Es = "_run_12vjz_120", Os = "_meta_12vjz_144", Ps = "_metaItem_12vjz_156", Hs = "_metaKey_12vjz_163", Ks = "_chip_12vjz_172", Us = "_mark_12vjz_186", Vs = "_chipName_12vjz_202", qs = "_chipVersion_12vjz_208", Gs = "_metaAgainst_12vjz_213", Ws = "_metaDivider_12vjz_218", Js = "_spark_12vjz_235", Zs = "_statLabel_12vjz_240", Xs = "_scoring_12vjz_250", Ys = "_scoringCount_12vjz_257", Qs = "_scoreLine_12vjz_265", en = "_scoreEmpty_12vjz_274", sn = "_score_12vjz_265", nn = "_count_12vjz_290", tn = "_scoreUnit_12vjz_295", an = "_scoreDelta_12vjz_301", rn = "_catDelta_12vjz_302", on = "_delta_12vjz_320", cn = "_deltaIcon_12vjz_342", ln = "_baselineLine_12vjz_358", dn = "_ghostKey_12vjz_367", un = "_sparkReadout_12vjz_382", mn = "_sparkPlot_12vjz_391", pn = "_sparkSvg_12vjz_404", hn = "_sparkLine_12vjz_413", _n = "_sparkTail_12vjz_419", gn = "_sparkSlot_12vjz_438", vn = "_sparkDot_12vjz_446", fn = "_sparkAxis_12vjz_485", Nn = "_costStat_12vjz_494", jn = "_costValue_12vjz_505", bn = "_rows_12vjz_526", yn = "_catRow_12vjz_531", zn = "_catLabel_12vjz_541", kn = "_cells_12vjz_550", $n = "_cell_12vjz_550", wn = "_glyph_12vjz_572", xn = "_mini_12vjz_591", In = "_catStats_12vjz_641", Mn = "_bar_12vjz_649", Sn = "_barFill_12vjz_656", Tn = "_ghost_12vjz_367", Ln = "_catPct_12vjz_687", Cn = "_muted_12vjz_693", Dn = "_readout_12vjz_697", Rn = "_legend_12vjz_705", Bn = "_legendItem_12vjz_719", An = "_hoverLine_12vjz_744", Fn = "_hoverTitle_12vjz_760", En = "_hoverOutcomes_12vjz_768", On = "_transArrow_12vjz_776", Pn = "_casesBar_12vjz_819", Hn = "_seg_12vjz_828", Kn = "_segCount_12vjz_832", Un = "_casesNote_12vjz_838", Vn = "_autoHeight_12vjz_844", qn = "_empty_12vjz_848", Gn = "_list_12vjz_861", Wn = "_item_12vjz_868", Jn = "_rowButton_12vjz_880", Zn = "_rowStatic_12vjz_881", Xn = "_trans_12vjz_776", Yn = "_rowTitle_12vjz_927", Qn = "_rowCategory_12vjz_935", et = "_rowTag_12vjz_941", st = "_trackerMark_12vjz_954", nt = "_chevron_12vjz_961", tt = "_chevronSpace_12vjz_974", at = "_more_12vjz_978", rt = "_moreIcon_12vjz_1007", ot = "_detailWrap_12vjz_1020", ct = "_detail_12vjz_1020", it = "_defs_12vjz_1030", lt = "_def_12vjz_1030", dt = "_quote_12vjz_1049", ut = "_compare_12vjz_1053", mt = "_pane_12vjz_1061", pt = "_paneHead_12vjz_1069", ht = "_paneTitle_12vjz_1080", _t = "_paneModel_12vjz_1089", gt = "_outcomeTag_12vjz_1097", vt = "_paneBody_12vjz_1129", ft = "_diffDel_12vjz_1136", Nt = "_diffAdd_12vjz_1137", jt = "_paneError_12vjz_1155", bt = "_judge_12vjz_1174", yt = "_judgeHead_12vjz_1179", zt = "_judgeBody_12vjz_1184", kt = "_judgeModel_12vjz_1190", $t = "_judgeKey_12vjz_1199", wt = "_judgeName_12vjz_1203", xt = "_judgeLegend_12vjz_1210", It = "_rubric_12vjz_1220", Mt = "_rubricRow_12vjz_1228", St = "_rubricName_12vjz_1236", Tt = "_rubricBar_12vjz_1244", Lt = "_rubricScore_12vjz_1248", Ct = "_rubricDelta_12vjz_1254", Dt = "_rationale_12vjz_1260", Rt = "_actions_12vjz_1266", Bt = "_triageButton_12vjz_1287", At = "_triaged_12vjz_1293", Ft = "_triagedMain_12vjz_1309", Et = "_triagedIcon_12vjz_1316", Ot = "_triagedText_12vjz_1335", Pt = "_undo_12vjz_1339", Ht = "_rowTagText_12vjz_1484", s = {
  root: Ms,
  srOnly: Ss,
  card: Ts,
  summary: Ls,
  gridSection: Cs,
  cases: Ds,
  header: Rs,
  title: Bs,
  subtitle: As,
  subDot: Fs,
  run: Es,
  meta: Os,
  metaItem: Ps,
  metaKey: Hs,
  chip: Ks,
  mark: Us,
  chipName: Vs,
  chipVersion: qs,
  metaAgainst: Gs,
  metaDivider: Ws,
  spark: Js,
  statLabel: Zs,
  scoring: Xs,
  scoringCount: Ys,
  scoreLine: Qs,
  scoreEmpty: en,
  score: sn,
  count: nn,
  scoreUnit: tn,
  scoreDelta: an,
  catDelta: rn,
  delta: on,
  deltaIcon: cn,
  baselineLine: ln,
  ghostKey: dn,
  sparkReadout: un,
  sparkPlot: mn,
  sparkSvg: pn,
  sparkLine: hn,
  sparkTail: _n,
  sparkSlot: gn,
  sparkDot: vn,
  sparkAxis: fn,
  costStat: Nn,
  costValue: jn,
  rows: bn,
  catRow: yn,
  catLabel: zn,
  cells: kn,
  cell: $n,
  glyph: wn,
  mini: xn,
  catStats: In,
  bar: Mn,
  barFill: Sn,
  ghost: Tn,
  catPct: Ln,
  muted: Cn,
  readout: Dn,
  legend: Rn,
  legendItem: Bn,
  hoverLine: An,
  hoverTitle: Fn,
  hoverOutcomes: En,
  transArrow: On,
  casesBar: Pn,
  seg: Hn,
  segCount: Kn,
  casesNote: Un,
  autoHeight: Vn,
  empty: qn,
  list: Gn,
  item: Wn,
  rowButton: Jn,
  rowStatic: Zn,
  trans: Xn,
  rowTitle: Yn,
  rowCategory: Qn,
  rowTag: et,
  trackerMark: st,
  chevron: nt,
  chevronSpace: tt,
  more: at,
  moreIcon: rt,
  detailWrap: ot,
  detail: ct,
  defs: it,
  def: lt,
  quote: dt,
  compare: ut,
  pane: mt,
  paneHead: pt,
  paneTitle: ht,
  paneModel: _t,
  outcomeTag: gt,
  paneBody: vt,
  diffDel: ft,
  diffAdd: Nt,
  paneError: jt,
  judge: bt,
  judgeHead: yt,
  judgeBody: zt,
  judgeModel: kt,
  judgeKey: $t,
  judgeName: wt,
  judgeLegend: xt,
  rubric: It,
  rubricRow: Mt,
  rubricName: St,
  rubricBar: Tt,
  rubricScore: Lt,
  rubricDelta: Ct,
  rationale: Dt,
  actions: Rt,
  triageButton: Bt,
  triaged: At,
  triagedMain: Ft,
  triagedIcon: Et,
  triagedText: Ot,
  undo: Pt,
  rowTagText: Ht
};
function ge({ value: e, format: a, run: t, step: c = 0.01 }) {
  const r = D(null), l = he(), u = D(null);
  if (!u.current) {
    const i = new me(e, { omega: 14, eps: c / 2 }), d = new pe((m) => (i.step(m), r.current && (r.current.textContent = a(i.x)), !i.resting));
    u.current = { spring: i, ticker: d, run: t };
  }
  return se(() => {
    const i = u.current;
    if (l || i.run !== t) {
      i.run = t, i.ticker.stop(), i.spring.snap(e), r.current && (r.current.textContent = a(e));
      return;
    }
    i.spring.target = e, i.ticker.kick();
  }, [e, t, l]), ee(() => () => u.current?.ticker.stop(), []), /* @__PURE__ */ o("span", { className: s.count, children: [
    /* @__PURE__ */ n("span", { className: s.srOnly, children: a(e) }),
    /* @__PURE__ */ n("span", { ref: r, "aria-hidden": "true", children: a(u.current.spring.x) })
  ] });
}
const W = (e) => Math.abs(e) < 0.05 ? "flat" : e > 0 ? "up" : "down";
function ve({ value: e, suffix: a = "" }) {
  const t = W(e), c = e < 0 ? ks : zs;
  return /* @__PURE__ */ o("span", { className: s.delta, "data-dir": t, children: [
    t !== "flat" && /* @__PURE__ */ n(c, { className: s.deltaIcon }),
    /* @__PURE__ */ o("span", { children: [
      O(Math.abs(e)),
      a
    ] })
  ] });
}
const Kt = (e, a) => W(e) === "flat" ? `level with ${a}` : `${e > 0 ? "up" : "down"} ${O(Math.abs(e))} points against ${a}`;
function Ut({ status: e, run: a, score: t, baselineScore: c, scored: r, total: l, baselineVersion: u }) {
  const i = t - c, d = e === "done";
  return /* @__PURE__ */ o("div", { children: [
    /* @__PURE__ */ n("div", { className: s.statLabel, children: e === "running" ? /* @__PURE__ */ o("span", { className: s.scoring, children: [
      /* @__PURE__ */ n(ds, { reducedTone: "muted", children: "Scoring" }),
      /* @__PURE__ */ o("span", { className: s.scoringCount, children: [
        r,
        " of ",
        l
      ] })
    ] }) : /* @__PURE__ */ n("span", { children: e === "stopped" ? `Partial score, ${r} of ${l}` : "Score" }) }),
    /* @__PURE__ */ o("div", { className: s.scoreLine, children: [
      e === "idle" ? /* @__PURE__ */ n("span", { className: s.scoreEmpty, children: "Not run yet" }) : /* @__PURE__ */ o("span", { className: s.score, children: [
        /* @__PURE__ */ n(ge, { value: t, format: O, run: a, step: 0.1 }),
        /* @__PURE__ */ n("span", { className: s.scoreUnit, children: "%" })
      ] }),
      /* @__PURE__ */ o("span", { className: s.scoreDelta, "data-on": d || void 0, "aria-hidden": d ? void 0 : !0, children: [
        /* @__PURE__ */ n(ve, { value: i, suffix: " pts" }),
        /* @__PURE__ */ n("span", { className: s.srOnly, children: Kt(i, u) })
      ] })
    ] }),
    /* @__PURE__ */ o("div", { className: s.baselineLine, children: [
      /* @__PURE__ */ n("span", { className: s.ghostKey, "aria-hidden": "true" }),
      /* @__PURE__ */ o("span", { children: [
        u,
        " scored ",
        O(c),
        "%"
      ] })
    ] })
  ] });
}
function Vt({ status: e, run: a, costUsd: t, seconds: c, estimate: r }) {
  const l = e === "idle";
  return /* @__PURE__ */ o("dl", { className: s.costStat, children: [
    /* @__PURE__ */ o("div", { children: [
      /* @__PURE__ */ n("dt", { className: s.statLabel, children: "Cost" }),
      /* @__PURE__ */ n("dd", { className: s.costValue, "data-estimate": l || void 0, children: l ? r ? `About ${we(r.costUsd)}` : "–" : /* @__PURE__ */ n(ge, { value: t, format: we, run: a, step: 0.01 }) })
    ] }),
    /* @__PURE__ */ o("div", { children: [
      /* @__PURE__ */ n("dt", { className: s.statLabel, children: "Time" }),
      /* @__PURE__ */ n("dd", { className: s.costValue, "data-estimate": l || void 0, children: l ? r ? hs(r.seconds) : "–" : ps(c) })
    ] })
  ] });
}
function qt({ runs: e, version: a, current: t, baselineScore: c }) {
  const r = e.slice(-7), l = r.length + 1, u = t === null ? Math.max(0, r.length - 1) : r.length, [i, d] = E(null), [m, h] = E(null), b = m ?? i, f = b ?? u, I = t === null ? "flat" : W(t - c), k = vs([...r.map((g) => g.score), ...t === null ? [] : [t]]), M = (g) => l > 1 ? g / (l - 1) * 100 : 0, y = (g) => g < r.length ? gs(r[g], g === r.length - 1) : t === null ? `${a} · not run` : `${a} · ${O(t)}%`, $ = r.map((g, v) => [M(v), k(g.score)]), w = $.map(([g, v], x) => `${x ? "L" : "M"}${g.toFixed(2)} ${v.toFixed(2)}`).join(" "), z = $[$.length - 1], S = (g) => {
    if (is(g)) return;
    const v = g.key === "Escape" ? null : ls(g, f, 0, l - 1, 1, 5);
    v !== void 0 && (g.preventDefault(), h(null), d(v === null ? null : Math.min(l - 1, Math.max(0, v))));
  }, A = (g) => {
    const v = g.currentTarget.getBoundingClientRect(), x = u, F = Math.round((g.clientX - v.left) / v.width * (l - 1));
    h(Math.min(x, Math.max(0, F)));
  };
  return /* @__PURE__ */ o("div", { className: s.spark, children: [
    /* @__PURE__ */ o("div", { className: s.statLabel, children: [
      /* @__PURE__ */ o("span", { children: [
        "Last ",
        G(l, "run", "runs")
      ] }),
      /* @__PURE__ */ n("span", { className: s.sparkReadout, "aria-hidden": "true", children: y(f) })
    ] }),
    /* @__PURE__ */ o(
      "div",
      {
        className: s.sparkPlot,
        role: "slider",
        tabIndex: 0,
        "aria-label": "Run history",
        "aria-valuemin": 1,
        "aria-valuemax": l,
        "aria-valuenow": f + 1,
        "aria-valuetext": y(f),
        onKeyDown: S,
        onPointerMove: A,
        onPointerLeave: () => h(null),
        children: [
          /* @__PURE__ */ o("svg", { className: s.sparkSvg, viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ n("path", { className: s.sparkLine, d: w, vectorEffect: "non-scaling-stroke" }),
            t !== null && z && /* @__PURE__ */ n(
              "path",
              {
                className: s.sparkTail,
                "data-tone": I,
                d: `M${z[0].toFixed(2)} ${z[1].toFixed(2)} L${M(r.length).toFixed(2)} ${k(t).toFixed(2)}`,
                vectorEffect: "non-scaling-stroke"
              }
            )
          ] }),
          t === null && /* @__PURE__ */ n("span", { className: s.sparkSlot, style: { left: `${M(r.length)}%` }, "aria-hidden": "true" }),
          $.map(([g, v], x) => /* @__PURE__ */ n(
            "span",
            {
              "aria-hidden": "true",
              className: s.sparkDot,
              "data-kind": x === r.length - 1 ? "baseline" : void 0,
              "data-active": b === x || void 0,
              style: { left: `${g}%`, top: `${v}%` }
            },
            r[x].id
          )),
          t !== null && /* @__PURE__ */ n(
            "span",
            {
              "aria-hidden": "true",
              className: s.sparkDot,
              "data-kind": "current",
              "data-tone": I,
              "data-active": b === r.length || void 0,
              style: { left: `${M(r.length)}%`, top: `${k(t)}%` }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ o("div", { className: s.sparkAxis, "aria-hidden": "true", children: [
      /* @__PURE__ */ n("span", { children: r[0]?.label }),
      /* @__PURE__ */ n("span", { children: a })
    ] })
  ] });
}
function Ie({ segments: e }) {
  return /* @__PURE__ */ n(q, { children: e.map((a, t) => {
    const c = t === e.length - 1;
    if (a.kind === "same") return /* @__PURE__ */ n("span", { children: c ? a.text : `${a.text} ` }, t);
    const r = a.kind === "del" ? "del" : "ins";
    return /* @__PURE__ */ o(Ze, { children: [
      /* @__PURE__ */ n(r, { className: a.kind === "del" ? s.diffDel : s.diffAdd, children: a.text }),
      c ? null : " "
    ] }, t);
  }) });
}
function Me({ version: e, model: a, outcome: t, children: c }) {
  return /* @__PURE__ */ o("section", { className: s.pane, "aria-label": `${e} output`, children: [
    /* @__PURE__ */ o("header", { className: s.paneHead, children: [
      /* @__PURE__ */ o("span", { className: s.paneTitle, children: [
        /* @__PURE__ */ n(Q, { model: a, className: s.mark }),
        e,
        /* @__PURE__ */ n("span", { className: s.paneModel, children: a.name })
      ] }),
      t && /* @__PURE__ */ o("span", { className: s.outcomeTag, "data-outcome": t, children: [
        /* @__PURE__ */ n(_e, { outcome: t, className: s.glyph }),
        _s[t]
      ] })
    ] }),
    c
  ] });
}
function Gt({ name: e, score: a, base: t, candidate: c, baseline: r }) {
  const l = t === void 0 ? 0 : a - t;
  return /* @__PURE__ */ o("li", { className: s.rubricRow, children: [
    /* @__PURE__ */ n("span", { className: s.rubricName, children: e }),
    /* @__PURE__ */ o("span", { className: `${s.bar} ${s.rubricBar}`, "data-tone": t === void 0 ? void 0 : W(l), "aria-hidden": "true", children: [
      /* @__PURE__ */ n("span", { className: s.barFill, style: { "--p": a / 5 } }),
      t !== void 0 && /* @__PURE__ */ n("span", { className: s.ghost, style: { "--b": t / 5 } })
    ] }),
    /* @__PURE__ */ o("span", { className: s.rubricScore, children: [
      /* @__PURE__ */ o("span", { className: s.srOnly, children: [
        c,
        " ",
        a,
        " of 5",
        t === void 0 ? "" : `, ${r} ${t}`
      ] }),
      /* @__PURE__ */ o("span", { "aria-hidden": "true", children: [
        a,
        /* @__PURE__ */ n("span", { className: s.muted, children: " / 5" })
      ] })
    ] }),
    /* @__PURE__ */ n("span", { className: s.rubricDelta, "aria-hidden": "true", children: t === void 0 ? null : l === 0 ? /* @__PURE__ */ n("span", { className: s.muted, children: "Same" }) : /* @__PURE__ */ n(ve, { value: l }) })
  ] });
}
function Wt({ suite: e, evalCase: a, result: t, triage: c, busy: r, onTriage: l, onUndo: u, tracker: i }) {
  const { candidate: d, baseline: m, judge: h, rubric: b } = e, f = V(
    () => a.baselineOutput && t?.output ? js(a.baselineOutput, t.output) : null,
    [a.baselineOutput, t?.output]
  ), I = t?.scores && t.scores.length > 0, k = D(null), M = D(c?.kind);
  se(() => {
    const $ = M.current;
    if (M.current = c?.kind, $ === c?.kind) return;
    const w = k.current, z = document.activeElement;
    !w || z && z !== document.body && !w.contains(z) || (c ? (w.querySelector("button") ?? w.querySelector("p"))?.focus() : !c && ($ === "expected" || $ === "issue") && w.querySelector("button")?.focus());
  }, [c?.kind]);
  let y = t?.rationale;
  return t ? t.outcome === "error" && !y && (y = "Not scored. The case errored before the judge could read a reply.") : y = "Scores appear once the case runs.", /* @__PURE__ */ o("div", { className: s.detail, children: [
    (a.input !== void 0 || a.expected !== void 0) && /* @__PURE__ */ o("dl", { className: s.defs, children: [
      a.input !== void 0 && /* @__PURE__ */ o("div", { className: s.def, children: [
        /* @__PURE__ */ n("dt", { children: "Input" }),
        /* @__PURE__ */ n("dd", { className: s.quote, children: a.input })
      ] }),
      a.expected !== void 0 && /* @__PURE__ */ o("div", { className: s.def, children: [
        /* @__PURE__ */ n("dt", { children: "Expected" }),
        /* @__PURE__ */ n("dd", { children: a.expected })
      ] })
    ] }),
    /* @__PURE__ */ o("div", { className: s.compare, children: [
      /* @__PURE__ */ n(Me, { version: m.version, model: m.model, outcome: a.baseline, children: /* @__PURE__ */ n("p", { className: s.paneBody, children: f ? /* @__PURE__ */ n(Ie, { segments: f.before }) : a.baselineOutput }) }),
      /* @__PURE__ */ n(Me, { version: d.version, model: d.model, outcome: t?.outcome, children: t ? t.outcome === "error" && t.error ? /* @__PURE__ */ o("p", { className: s.paneError, children: [
        /* @__PURE__ */ n($s, {}),
        t.error
      ] }) : /* @__PURE__ */ n("p", { className: s.paneBody, children: f ? /* @__PURE__ */ n(Ie, { segments: f.after }) : t.output }) : /* @__PURE__ */ n("p", { className: s.paneBody, children: /* @__PURE__ */ n("span", { className: s.muted, children: "Not run yet" }) }) })
    ] }),
    /* @__PURE__ */ o("section", { className: s.judge, "aria-label": `Judge, ${h.name}`, children: [
      /* @__PURE__ */ n("div", { className: s.judgeHead, "aria-hidden": "true", children: "Judge" }),
      /* @__PURE__ */ o("div", { className: s.judgeBody, children: [
        /* @__PURE__ */ o("p", { className: s.judgeModel, children: [
          /* @__PURE__ */ n("span", { className: s.judgeKey, children: "Judge" }),
          /* @__PURE__ */ n(Q, { model: h, className: s.mark }),
          /* @__PURE__ */ n("span", { className: s.judgeName, children: h.name }),
          I && a.baselineScores && /* @__PURE__ */ o("span", { className: s.judgeLegend, "aria-hidden": "true", children: [
            /* @__PURE__ */ n("span", { className: s.ghostKey }),
            m.version
          ] })
        ] }),
        I && /* @__PURE__ */ n("ul", { className: s.rubric, children: b.map(
          ($, w) => t.scores[w] === void 0 ? null : /* @__PURE__ */ n(Gt, { name: $, score: t.scores[w], base: a.baselineScores?.[w], candidate: d.version, baseline: m.version }, $)
        ) }),
        y && /* @__PURE__ */ n("p", { className: s.rationale, children: y })
      ] })
    ] }),
    (c || l) && /* @__PURE__ */ n("div", { ref: k, className: s.actions, children: c ? /* @__PURE__ */ o("p", { className: s.triaged, tabIndex: -1, children: [
      /* @__PURE__ */ o("span", { className: s.triagedMain, children: [
        /* @__PURE__ */ n("span", { className: s.triagedIcon, children: c.kind === "issue" && i?.mark ? /* @__PURE__ */ n("span", { className: s.trackerMark, children: i.mark }) : /* @__PURE__ */ n(ue, {}) }),
        /* @__PURE__ */ n("span", { className: s.triagedText, children: c.kind === "expected" ? "Marked as expected. Later runs will not count it as a regression." : `${c.key} opened${i ? ` in ${i.name}` : ""}` })
      ] }),
      c.kind === "expected" && u && /* @__PURE__ */ o(ae, { variant: "ghost", size: "sm", className: `${s.triageButton} ${s.undo}`, onClick: u, children: [
        /* @__PURE__ */ n(Te, {}),
        "Undo"
      ] })
    ] }) : /* @__PURE__ */ o(q, { children: [
      /* @__PURE__ */ o(ae, { variant: "secondary", size: "sm", className: s.triageButton, disabled: r === "issue", loading: r === "expected", onClick: () => l?.("expected"), children: [
        /* @__PURE__ */ n(ue, {}),
        "Mark as expected"
      ] }),
      /* @__PURE__ */ o(ae, { variant: "secondary", size: "sm", className: s.triageButton, disabled: r === "expected", loading: r === "issue", onClick: () => l?.("issue"), children: [
        i?.mark && /* @__PURE__ */ n("span", { className: s.trackerMark, children: i.mark }),
        "Open issue"
      ] })
    ] }) })
  ] });
}
function B({ outcome: e, strong: a }) {
  return /* @__PURE__ */ n("span", { className: s.mini, "data-outcome": e, "data-strong": a || void 0, "aria-hidden": "true", children: e && /* @__PURE__ */ n(_e, { outcome: e, className: s.glyph }) });
}
const Jt = (e) => `${Math.round(e)}%`;
function Zt(e, a, t) {
  const c = e.tally;
  if (a === "idle") return `${e.name}: ${G(c.total, "case", "cases")}, not run. ${t} passed ${c.baselinePassed}.`;
  const r = `${c.passed} of ${c.total} passed, ${c.failed} failed, ${G(c.errors, "error", "errors")}`, l = Z(c.passed, c.total);
  if (a === "done") {
    const u = l - Z(c.baselinePassed, c.total), i = W(u) === "flat" ? `level with ${t}` : `${u > 0 ? "up" : "down"} ${O(Math.abs(u))} points against ${t}`;
    return `${e.name}: ${r}. ${Math.round(l)} percent, ${i}.`;
  }
  return `${e.name}: ${r}, ${c.total - c.scored} not scored yet. ${Math.round(l)} percent.`;
}
function Xt(e) {
  const { categories: a, tally: t, regressions: c, status: r, run: l, results: u, inFlight: i, dimmed: d, selected: m, clickable: h, onOpen: b, baselineVersion: f, candidateVersion: I } = e, [k, M] = E(null), [y, $] = E(!1), w = r === "done";
  return /* @__PURE__ */ o("div", { className: s.gridSection, children: [
    /* @__PURE__ */ n("div", { className: s.rows, "data-running": r === "running" || void 0, children: a.map((z) => {
      const S = z.tally, A = Z(S.passed, S.total), g = Z(S.baselinePassed, S.total);
      return /* @__PURE__ */ o("div", { className: s.catRow, role: "img", "aria-label": Zt(z, r, f), children: [
        /* @__PURE__ */ n("span", { className: s.catLabel, children: z.name }),
        /* @__PURE__ */ n(
          "span",
          {
            className: s.cells,
            style: { "--n": z.cases.length, "--half": Math.ceil(z.cases.length / 2) },
            onPointerLeave: () => $(!1),
            children: z.cases.map((v) => {
              const x = u.get(v.id), F = h(v);
              return /* @__PURE__ */ n(
                "span",
                {
                  className: s.cell,
                  "data-case": v.id,
                  "data-outcome": x?.outcome,
                  "data-running": !x && i.has(v.id) || void 0,
                  "data-strong": X(v, x) === "regression" || void 0,
                  "data-clickable": F || void 0,
                  "data-selected": m.has(v.id) || void 0,
                  "data-dim": d(v.id) || void 0,
                  onPointerEnter: () => {
                    M(v), $(!0);
                  },
                  onClick: F ? () => b(v.id) : void 0,
                  children: x && /* @__PURE__ */ n(_e, { outcome: x.outcome, className: s.glyph }, `${l}-${x.outcome}`)
                },
                v.id
              );
            })
          }
        ),
        /* @__PURE__ */ o("span", { className: s.catStats, children: [
          /* @__PURE__ */ o("span", { className: s.bar, "aria-hidden": "true", "data-tone": w ? W(A - g) : void 0, children: [
            /* @__PURE__ */ n("span", { className: s.barFill, style: { "--p": S.passed / (S.total || 1) } }),
            /* @__PURE__ */ n("span", { className: s.ghost, style: { "--b": S.baselinePassed / (S.total || 1) } })
          ] }),
          /* @__PURE__ */ n("span", { className: s.catPct, children: r === "idle" ? /* @__PURE__ */ n("span", { className: s.muted, children: "–" }) : /* @__PURE__ */ n(ge, { value: A, format: Jt, run: l, step: 1 }) }),
          /* @__PURE__ */ n("span", { className: s.catDelta, "data-on": w || void 0, children: /* @__PURE__ */ n(ve, { value: A - g }) })
        ] })
      ] }, z.name);
    }) }),
    /* @__PURE__ */ o("div", { className: s.readout, "aria-hidden": "true", children: [
      /* @__PURE__ */ o("div", { className: s.legend, "data-hidden": y || void 0, children: [
        r === "idle" ? /* @__PURE__ */ o(q, { children: [
          /* @__PURE__ */ o("span", { className: s.legendItem, children: [
            /* @__PURE__ */ n(B, { outcome: "pass" }),
            "Pass"
          ] }),
          /* @__PURE__ */ o("span", { className: s.legendItem, children: [
            /* @__PURE__ */ n(B, { outcome: "fail" }),
            "Fail"
          ] }),
          /* @__PURE__ */ o("span", { className: s.legendItem, children: [
            /* @__PURE__ */ n(B, { outcome: "error" }),
            "Error"
          ] }),
          /* @__PURE__ */ o("span", { className: s.legendItem, children: [
            /* @__PURE__ */ n(B, { outcome: "fail", strong: !0 }),
            "Regression"
          ] })
        ] }) : /* @__PURE__ */ o(q, { children: [
          /* @__PURE__ */ o("span", { className: s.legendItem, children: [
            /* @__PURE__ */ n(B, { outcome: "pass" }),
            t.passed,
            " passed"
          ] }),
          /* @__PURE__ */ o("span", { className: s.legendItem, children: [
            /* @__PURE__ */ n(B, { outcome: "fail" }),
            t.failed,
            " failed"
          ] }),
          /* @__PURE__ */ o("span", { className: s.legendItem, children: [
            /* @__PURE__ */ n(B, { outcome: "error" }),
            G(t.errors, "error", "errors")
          ] }),
          /* @__PURE__ */ o("span", { className: s.legendItem, children: [
            /* @__PURE__ */ n(B, { outcome: "fail", strong: !0 }),
            G(c, "regression", "regressions")
          ] })
        ] }),
        /* @__PURE__ */ o("span", { className: s.legendItem, children: [
          /* @__PURE__ */ n("span", { className: s.ghostKey }),
          f
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: s.hoverLine, "data-hidden": !y || void 0, children: k && /* @__PURE__ */ o(q, { children: [
        /* @__PURE__ */ n("span", { className: s.hoverTitle, children: k.title }),
        /* @__PURE__ */ o("span", { className: s.hoverOutcomes, children: [
          /* @__PURE__ */ n(B, { outcome: k.baseline }),
          f,
          /* @__PURE__ */ n(Le, { className: s.transArrow }),
          /* @__PURE__ */ n(B, { outcome: u.get(k.id)?.outcome, strong: X(k, u.get(k.id)) === "regression" }),
          I
        ] })
      ] }) })
    ] })
  ] });
}
function De(e) {
  const a = D(e);
  return a.current = e, a;
}
const Yt = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)", Qt = "opacity 100ms ease-out";
function Re(e, a = {}) {
  const t = D(null), c = he(), r = De({ open: e, onClosed: a.onClosed }), l = D(null), u = (i, d) => {
    i.style.height = d ? "auto" : "0px", d || r.current.onClosed?.();
  };
  if (!l.current) {
    const i = new me(0, { omega: 17.4, eps: 0.15 }), d = new pe((m) => {
      const h = t.current;
      return h ? (r.current.open && (i.target = h.scrollHeight), i.step(m), i.resting ? (u(h, r.current.open), !1) : (h.style.height = `${Math.max(0, i.x)}px`, !0)) : !1;
    });
    l.current = { spring: i, ticker: d, mounted: !1 };
  }
  return se(() => {
    const i = t.current, d = l.current;
    if (!i) return;
    const m = !d.mounted;
    if (d.mounted = !0, m && !(e && a.appear) || c) {
      d.ticker.stop(), i.style.transition = "", i.style.opacity = e ? "1" : "0", d.spring.snap(e ? i.scrollHeight : 0), u(i, e);
      return;
    }
    d.ticker.running || (d.spring.x = m ? 0 : i.getBoundingClientRect().height), d.spring.target = e ? i.scrollHeight : 0, i.style.height = `${d.spring.x}px`, m && (i.style.opacity = "0", i.offsetHeight), i.style.transition = e ? Yt : Qt, i.style.opacity = e ? "1" : "0", d.ticker.kick();
  }, [e, c]), ee(() => () => l.current?.ticker.stop(), []), t;
}
function ea(e, a) {
  const t = he(), c = De(t);
  se(() => {
    const r = e.current, l = a.current;
    if (!r || !l) return;
    const u = () => Math.ceil(l.getBoundingClientRect().height - 0.01), i = new me(u(), { omega: 17.4, eps: 0.15 });
    r.style.height = `${i.x}px`;
    const d = new pe((h) => (i.step(h), r.style.height = `${i.x}px`, !i.resting)), m = new ResizeObserver(() => {
      const h = u();
      if (!(Math.abs(h - i.target) < 0.5)) {
        if (c.current) {
          i.snap(h), r.style.height = `${h}px`;
          return;
        }
        i.target = h, d.kick();
      }
    });
    return m.observe(l), () => {
      m.disconnect(), d.stop();
    };
  }, [e, a]);
}
const sa = [
  { value: "all", label: "All" },
  { value: "failed", label: "Failed" },
  { value: "regressions", label: "Regressions" },
  { value: "improved", label: "Improved" }
], re = 8;
function na({ open: e, children: a, ...t }) {
  const [c, r] = E(e), l = D(a);
  return e && (l.current = a), e && !c && r(!0), c ? /* @__PURE__ */ n(ta, { open: e, onClosed: () => r(!1), ...t, children: l.current }) : null;
}
function ta({ open: e, onClosed: a, children: t, ...c }) {
  const r = Re(e, { appear: !0, onClosed: a });
  return /* @__PURE__ */ n("div", { ref: r, ...c, children: t });
}
function aa({ appear: e, open: a, children: t }) {
  const c = Re(!0, { appear: e });
  return /* @__PURE__ */ n("li", { ref: c, className: s.item, "data-open": a || void 0, children: t });
}
function ra(e) {
  const { uid: a, suite: t, status: c, filter: r, onFilter: l, counts: u, ids: i, results: d, open: m, onToggle: h, expanded: b, onExpanded: f, triage: I, busy: k, onTriage: M, onUndo: y, tracker: $, triaged: w } = e, z = `${a}-list`, S = D(null), A = D(null);
  ea(S, A);
  const g = new Map(t.cases.map((N) => [N.id, N])), v = b ? i : i.slice(0, re), x = c !== "idle", F = D(!0), Y = D(r);
  Y.current !== r && (Y.current = r, F.current = !0), ee(() => {
    F.current = !1;
  });
  const oe = !x && r !== "all" ? `Run the suite to compare every case with ${t.baseline.version}.` : "None so far.";
  return /* @__PURE__ */ o("div", { className: s.cases, children: [
    /* @__PURE__ */ o("div", { className: s.casesBar, children: [
      /* @__PURE__ */ n(
        Ye,
        {
          label: "Filter cases",
          size: "sm",
          className: s.seg,
          options: sa.map((N) => ({ ...N, accessory: u[N.value] > 0 ? /* @__PURE__ */ n("span", { className: s.segCount, children: u[N.value] }) : void 0 })),
          value: r,
          onValueChange: l
        }
      ),
      c === "done" && r === "regressions" && u.regressions > 0 && /* @__PURE__ */ o("span", { className: s.casesNote, children: [
        w,
        " of ",
        u.regressions,
        " triaged"
      ] })
    ] }),
    /* @__PURE__ */ n("div", { ref: S, className: s.autoHeight, children: /* @__PURE__ */ n("div", { ref: A, children: /* @__PURE__ */ o("div", { id: z, children: [
      v.length === 0 ? /* @__PURE__ */ n("p", { className: s.empty, children: oe }, `${r}-${x}`) : /* @__PURE__ */ n("ul", { className: s.list, children: v.map((N) => {
        const j = g.get(N);
        return /* @__PURE__ */ n(aa, { appear: !F.current && c === "running", open: m.has(N), children: /* @__PURE__ */ n(
          oa,
          {
            uid: a,
            suite: t,
            evalCase: j,
            result: d.get(N),
            open: m.has(N),
            onToggle: () => h(N),
            triage: I[N],
            busy: k.get(N),
            onTriage: M && ((H) => M(N, H)),
            onUndo: y && (() => y(N)),
            tracker: $
          }
        ) }, N);
      }) }, r),
      i.length > re && /* @__PURE__ */ o("button", { type: "button", className: s.more, "aria-controls": z, onClick: () => f(!b), children: [
        b ? "Show fewer" : `Show ${i.length - re} more`,
        /* @__PURE__ */ n(Ce, { className: s.moreIcon, "data-flip": b || void 0 })
      ] })
    ] }) }) })
  ] });
}
function oa({ uid: e, suite: a, evalCase: t, result: c, open: r, onToggle: l, triage: u, busy: i, onTriage: d, onUndo: m, tracker: h }) {
  const b = `${e}-row-${t.id}`, f = X(t, c), I = u?.kind === "expected" ? "Expected" : u?.kind === "issue" ? u.key : null, k = `. ${t.category}. ${a.baseline.version} ${t.baseline}, ${a.candidate.version} ${c ? c.outcome : "not run"}` + (f === "same" ? "" : `, ${f}`) + (u?.kind === "expected" ? ". Marked as expected" : u?.kind === "issue" ? `. Issue ${u.key}` : ""), M = /* @__PURE__ */ o(q, { children: [
    /* @__PURE__ */ o("span", { className: s.trans, "aria-hidden": "true", children: [
      /* @__PURE__ */ n(B, { outcome: t.baseline }),
      /* @__PURE__ */ n(Le, { className: s.transArrow }),
      /* @__PURE__ */ n(B, { outcome: c?.outcome, strong: f === "regression" })
    ] }),
    /* @__PURE__ */ o("span", { className: s.rowTitle, children: [
      t.title,
      /* @__PURE__ */ n("span", { className: s.srOnly, children: k })
    ] }),
    I && /* @__PURE__ */ o("span", { className: s.rowTag, "aria-hidden": "true", children: [
      u?.kind === "issue" && h?.mark ? /* @__PURE__ */ n("span", { className: s.trackerMark, children: h.mark }) : /* @__PURE__ */ n(ue, {}),
      /* @__PURE__ */ n("span", { className: s.rowTagText, children: I })
    ] }),
    /* @__PURE__ */ n("span", { className: s.rowCategory, "aria-hidden": "true", children: t.category })
  ] });
  return Se(t) ? /* @__PURE__ */ o(q, { children: [
    /* @__PURE__ */ o("button", { type: "button", id: b, className: s.rowButton, "aria-expanded": r, "aria-controls": `${b}-panel`, onClick: l, children: [
      M,
      /* @__PURE__ */ n(Ce, { className: s.chevron })
    ] }),
    /* @__PURE__ */ n(na, { open: r, id: `${b}-panel`, role: "region", "aria-labelledby": b, className: s.detailWrap, children: /* @__PURE__ */ n(Wt, { suite: a, evalCase: t, result: c, triage: u, busy: i, onTriage: d, onUndo: m, tracker: h }) })
  ] }) : /* @__PURE__ */ o("div", { id: b, className: s.rowStatic, children: [
    M,
    /* @__PURE__ */ n("span", { className: s.chevronSpace, "aria-hidden": "true" })
  ] });
}
const ca = {};
function Na({
  suite: e,
  runs: a,
  run: t,
  onRun: c,
  onStop: r,
  triage: l = ca,
  onTriage: u,
  onUndoTriage: i,
  tracker: d,
  filter: m,
  defaultFilter: h = "regressions",
  onFilterChange: b,
  className: f
}) {
  const I = Xe(), [k, M] = E(h), y = m ?? k, $ = (p) => {
    m === void 0 && M(p), p !== y && b?.(p);
  }, [w, z] = E(!1), [S, A] = E(null), g = V(() => new Set(S ? [S] : []), [S]), [v, x] = E(/* @__PURE__ */ new Map()), [F, Y] = E(!1), [oe, N] = E(""), j = t?.status ?? "idle", H = t?.id ?? "", { results: R, order: fe } = V(() => {
    const p = /* @__PURE__ */ new Map(), _ = [];
    for (const T of t?.results ?? [])
      p.has(T.caseId) || _.push(T.caseId), p.set(T.caseId, T);
    return { results: p, order: _ };
  }, [t?.results]), Be = V(
    () => new Set(j === "running" ? (t?.inFlight ?? []).filter((p) => !R.has(p)) : []),
    [j, t?.inFlight, R]
  ), L = V(() => ms(e, R, fe), [e, R, fe]), P = e.cases.length, ne = Z(L.tally.passed, P), ce = Z(L.tally.baselinePassed, P), ie = V(() => de(y, L), [y, e, L]), Ae = V(() => new Set(ie), [ie]), Fe = {
    all: P,
    failed: L.failed.length,
    regressions: L.regressions.length,
    improved: L.improved.length
  }, Ne = D(`${H}|${j}`);
  ee(() => {
    const p = `${H}|${j}`;
    if (Ne.current !== p) {
      if (Ne.current = p, j === "running") N(`Running ${P} cases`);
      else if (j === "stopped") N(`Run stopped after ${R.size} of ${P} cases`);
      else if (j === "failed") N(`Run failed${t?.error ? `: ${t.error}` : ""}. Try again.`);
      else if (j === "done") {
        const _ = ne - ce, T = W(_) === "flat" ? `level with ${e.baseline.version}` : `${_ > 0 ? "up" : "down"} ${O(Math.abs(_))} points against ${e.baseline.version}`;
        N(
          `Run finished. Score ${O(ne)} percent, ${T}. ${G(L.regressions.length, "regression", "regressions")}, ${L.improved.length} improved.`
        );
      }
    }
  });
  const Ee = async () => {
    if (!(!c || F)) {
      Y(!0);
      try {
        await c();
      } catch (p) {
        N(`The run could not start${p instanceof Error && p.message ? `: ${p.message}` : ""}.`);
      } finally {
        Y(!1);
      }
    }
  }, Oe = (p) => A((_) => _ === p ? null : p), Pe = (p) => {
    $(p), z(!1);
  }, le = D(null), He = (p) => {
    const _ = e.cases.find((C) => C.id === p);
    if (!_) return;
    let T = y;
    if (!de(T, L).includes(p)) {
      const C = X(_, R.get(p));
      T = C === "regression" ? "regressions" : C === "improved" ? "improved" : R.get(p)?.outcome !== "pass" ? "failed" : "all";
    }
    $(T), z(de(T, L).indexOf(p) >= re || T === y && w), A(p), le.current = p;
  };
  se(() => {
    const p = le.current;
    if (!p) return;
    le.current = null;
    const _ = document.getElementById(`${I}-row-${p}`);
    _?.focus({ preventScroll: !0 }), _?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  const te = (p) => e.cases.find((_) => _.id === p)?.title ?? p, je = D(l);
  ee(() => {
    const p = je.current;
    if (je.current = l, p !== l)
      for (const _ of /* @__PURE__ */ new Set([...Object.keys(p), ...Object.keys(l)])) {
        const T = p[_], C = l[_];
        if (!(T?.kind === C?.kind && (C?.kind !== "issue" || T.key === C.key)))
          if (C?.kind === "expected") N(`${te(_)} marked as expected`);
          else if (C?.kind === "issue") N(`Issue ${C.key} opened${d ? ` in ${d.name}` : ""} for ${te(_)}`);
          else {
            const ze = e.cases.find((Je) => Je.id === _), ke = ze ? X(ze, R.get(_)) : "same";
            N(`${te(_)} ${ke === "regression" ? "is a regression again" : ke === "improved" ? "is improved again" : "is no longer marked as expected"}`);
          }
      }
  }, [l]);
  const be = (p, _) => x((T) => {
    const C = new Map(T);
    return _ ? C.set(p, _) : C.delete(p), C;
  }), Ke = async (p, _) => {
    if (u) {
      be(p, _);
      try {
        await u(p, _);
      } catch {
        N(`Could not ${_ === "expected" ? "mark" : "open an issue for"} ${te(p)}. Try again.`);
      } finally {
        be(p, null);
      }
    }
  }, Ue = L.regressions.filter((p) => l[p]).length, Ve = j === "done" || j === "stopped", qe = (p) => Ve && y !== "all" && !Ae.has(p), Ge = (p) => Se(p) && R.has(p.id), J = j === "running", We = J ? "Stop run" : `${j === "idle" ? "Run" : j === "failed" ? "Try again" : "Run again"}, ${P} cases`, { candidate: K, baseline: U, judge: ye } = e;
  return /* @__PURE__ */ n("div", { className: [s.root, f].filter(Boolean).join(" "), "data-eval-suite-root": "", children: /* @__PURE__ */ o("section", { className: s.card, "aria-labelledby": `${I}-title`, "aria-busy": j === "running" || void 0, children: [
    /* @__PURE__ */ o("header", { className: s.header, children: [
      /* @__PURE__ */ n("h2", { id: `${I}-title`, className: s.title, children: e.name }),
      /* @__PURE__ */ o("p", { className: s.subtitle, children: [
        /* @__PURE__ */ o("span", { children: [
          K.version,
          " against ",
          U.version
        ] }),
        /* @__PURE__ */ n("span", { className: s.subDot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ n("span", { children: G(P, "test case", "test cases") })
      ] }),
      c && /* @__PURE__ */ o(
        ae,
        {
          size: "sm",
          variant: J ? "secondary" : "primary",
          className: s.run,
          "aria-label": We,
          loading: F,
          disabled: J && !r,
          onClick: () => J ? r?.() : void Ee(),
          children: [
            J ? /* @__PURE__ */ n(ys, { "data-fill": "" }) : j === "idle" ? /* @__PURE__ */ n(bs, { "data-fill": "" }) : /* @__PURE__ */ n(Te, {}),
            J ? "Stop" : j === "idle" ? "Run" : j === "failed" ? "Try again" : "Run again"
          ]
        }
      ),
      /* @__PURE__ */ o("div", { className: s.meta, children: [
        /* @__PURE__ */ o("span", { className: s.metaItem, children: [
          /* @__PURE__ */ n("span", { className: s.metaKey, children: K.version }),
          /* @__PURE__ */ o("span", { className: s.chip, children: [
            /* @__PURE__ */ n(Q, { model: K.model, className: s.mark }),
            /* @__PURE__ */ n("span", { className: s.chipName, children: K.model.name }),
            /* @__PURE__ */ n("span", { className: s.chipVersion, children: K.version })
          ] })
        ] }),
        /* @__PURE__ */ n("span", { className: s.metaAgainst, children: "against" }),
        /* @__PURE__ */ o("span", { className: s.metaItem, children: [
          /* @__PURE__ */ n("span", { className: s.metaKey, children: U.version }),
          /* @__PURE__ */ o("span", { className: s.chip, children: [
            /* @__PURE__ */ n(Q, { model: U.model, className: s.mark }),
            /* @__PURE__ */ n("span", { className: s.chipName, children: U.model.name }),
            /* @__PURE__ */ n("span", { className: s.chipVersion, children: U.version })
          ] })
        ] }),
        /* @__PURE__ */ n("span", { className: s.metaDivider, "aria-hidden": "true" }),
        /* @__PURE__ */ o("span", { className: s.metaItem, children: [
          /* @__PURE__ */ n("span", { className: s.metaKey, "data-keep": "", children: "Judge" }),
          /* @__PURE__ */ o("span", { className: s.chip, children: [
            /* @__PURE__ */ n(Q, { model: ye, className: s.mark }),
            /* @__PURE__ */ n("span", { className: s.chipName, children: ye.name })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o("div", { className: s.summary, children: [
      /* @__PURE__ */ n(
        Ut,
        {
          status: j,
          run: H,
          score: ne,
          baselineScore: ce,
          scored: R.size,
          total: P,
          baselineVersion: U.version
        }
      ),
      /* @__PURE__ */ n(qt, { runs: a, version: K.version, current: j === "done" ? ne : null, baselineScore: ce }),
      /* @__PURE__ */ n(Vt, { status: j, run: H, costUsd: L.costUsd, seconds: t?.seconds ?? 0, estimate: e.estimate })
    ] }),
    /* @__PURE__ */ n(
      Xt,
      {
        categories: L.categories,
        tally: L.tally,
        regressions: L.regressions.length,
        status: j,
        run: H,
        results: R,
        inFlight: Be,
        dimmed: qe,
        selected: g,
        clickable: Ge,
        onOpen: He,
        baselineVersion: U.version,
        candidateVersion: K.version
      }
    ),
    /* @__PURE__ */ n(
      ra,
      {
        uid: I,
        suite: e,
        status: j,
        filter: y,
        onFilter: Pe,
        counts: Fe,
        ids: ie,
        results: R,
        open: g,
        onToggle: Oe,
        expanded: w,
        onExpanded: z,
        triage: l,
        busy: v,
        onTriage: u && Ke,
        onUndo: i,
        tracker: d,
        triaged: Ue
      }
    ),
    /* @__PURE__ */ n("p", { className: s.srOnly, role: "status", "aria-live": "polite", children: oe })
  ] }) });
}
export {
  Na as EvalSuite
};
