import "./eval-suite.css";
import { jsx as a, jsxs as r, Fragment as W } from "react/jsx-runtime";
import { useRef as A, useLayoutEffect as se, useEffect as ae, useState as E, useMemo as z, Fragment as Xe, useId as Ye } from "react";
import { Button as re } from "./button.js";
import { SegmentedControl as Qe } from "./segmented-control.js";
import { T as ea } from "./chunks/text-shimmer-BLfAKInS.js";
import { S as he, T as pe } from "./chunks/spring-D7E6BJgv.js";
import { u as _e } from "./chunks/use-reduced-motion-K9i__c_f.js";
const X = (e, t) => t ? e / t * 100 : 0;
function Y(e, t) {
  return t ? e.baseline === "pass" && t.outcome !== "pass" ? "regression" : e.baseline !== "pass" && t.outcome === "pass" ? "improved" : "same" : "same";
}
function aa(e) {
  const t = [...e.categories ?? []];
  for (const n of e.cases) t.includes(n.category) || t.push(n.category);
  return t;
}
function xe(e, t) {
  const n = { passed: 0, failed: 0, errors: 0, scored: 0, total: e.length, baselinePassed: 0 };
  for (const c of e) {
    c.baseline === "pass" && n.baselinePassed++;
    const o = t.get(c.id);
    o && (n.scored++, o.outcome === "pass" ? n.passed++ : o.outcome === "fail" ? n.failed++ : n.errors++);
  }
  return n;
}
function sa(e, t, n) {
  const c = new Map(e.cases.map((u) => [u.id, u])), l = { categories: aa(e).map((u) => {
    const i = e.cases.filter((d) => d.category === u);
    return { name: u, cases: i, tally: xe(i, t) };
  }), tally: xe(e.cases, t), regressions: [], improved: [], failed: [], costUsd: 0 };
  for (const u of n) {
    const i = c.get(u), d = t.get(u);
    if (!i || !d) continue;
    l.costUsd += d.costUsd ?? 0, d.outcome !== "pass" && l.failed.push(u);
    const m = Y(i, d);
    m === "regression" && l.regressions.push(u), m === "improved" && l.improved.push(u);
  }
  return l;
}
function ue(e, t) {
  return e === "failed" ? t.failed : e === "regressions" ? t.regressions : e === "improved" ? t.improved : t.categories.flatMap((n) => n.cases.map((c) => c.id));
}
const Le = (e) => e.input !== void 0 || e.baselineOutput !== void 0 || e.expected !== void 0, O = (e) => (Math.round(e * 10) / 10).toFixed(1), Me = (e) => `$${e.toFixed(2)}`;
function na(e) {
  const t = Math.max(0, Math.round(e));
  return t < 60 ? `${t}s` : `${Math.floor(t / 60)}m ${String(t % 60).padStart(2, "0")}s`;
}
function ta(e) {
  return e < 60 ? `About ${Math.round(e)}s` : `About ${Math.round(e / 60)} min`;
}
const G = (e, t, n) => `${e} ${e === 1 ? t : n}`, ra = { pass: "Pass", fail: "Fail", error: "Error" };
function oa(e, t) {
  return [`${e.label}${t ? " baseline" : ""}`, `${O(e.score)}%`, e.date].filter(Boolean).join(" · ");
}
function ca(e) {
  const t = Math.min(...e) - 2, n = Math.max(...e) + 2;
  return (c) => (n - c) / (n - t || 1) * 100;
}
const ia = 0.3;
function la(e, t) {
  const n = e.length, c = t.length, o = Array.from({ length: n + 1 }, () => new Uint16Array(c + 1));
  for (let m = n - 1; m >= 0; m--)
    for (let p = c - 1; p >= 0; p--) o[m][p] = e[m] === t[p] ? o[m + 1][p + 1] + 1 : Math.max(o[m + 1][p], o[m][p + 1]);
  const l = [], u = (m, p, k) => {
    let f = l[l.length - 1];
    (!f || f.same !== m) && l.push(f = { same: m, a: [], b: [] }), p !== null && f.a.push(p), k !== null && f.b.push(k);
  };
  let i = 0, d = 0;
  for (; i < n || d < c; )
    i < n && d < c && e[i] === t[d] ? u(!0, e[i++], t[d++]) : d >= c || i < n && o[i + 1][d] >= o[i][d + 1] ? u(!1, e[i++], null) : u(!1, null, t[d++]);
  return l;
}
function da(e, t) {
  const n = e.split(/\s+/).filter(Boolean), c = t.split(/\s+/).filter(Boolean), o = la(n, c);
  for (let d = 1; d < o.length - 1; d++) {
    const m = o[d];
    m.same && m.a.length < 2 && !o[d - 1].same && !o[d + 1].same && (m.same = !1);
  }
  const l = [];
  for (const d of o) {
    const m = l[l.length - 1];
    m && !m.same && !d.same ? (m.a.push(...d.a), m.b.push(...d.b)) : l.push({ same: d.same, a: [...d.a], b: [...d.b] });
  }
  if (l.reduce((d, m) => d + (m.same ? m.a.length : 0), 0) / Math.max(n.length, c.length, 1) < ia) return null;
  const i = (d, m) => l.filter((p) => p[d].length).map((p) => ({ kind: p.same ? "same" : m, text: p[d].join(" ") }));
  return { before: i("a", "del"), after: i("b", "ins") };
}
function P({ children: e, ...t }) {
  return /* @__PURE__ */ a("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...t, children: e });
}
const ua = (e) => /* @__PURE__ */ a(P, { ...e, children: /* @__PURE__ */ a("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), ma = (e) => /* @__PURE__ */ a(P, { ...e, children: /* @__PURE__ */ a("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Ce = (e) => /* @__PURE__ */ r(P, { ...e, children: [
  /* @__PURE__ */ a("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ a("path", { d: "M3 3v5h5" })
] }), ha = (e) => /* @__PURE__ */ r(P, { ...e, children: [
  /* @__PURE__ */ a("path", { d: "m5 12 7-7 7 7" }),
  /* @__PURE__ */ a("path", { d: "M12 19V5" })
] }), pa = (e) => /* @__PURE__ */ r(P, { ...e, children: [
  /* @__PURE__ */ a("path", { d: "M12 5v14" }),
  /* @__PURE__ */ a("path", { d: "m19 12-7 7-7-7" })
] }), Be = (e) => /* @__PURE__ */ r(P, { ...e, children: [
  /* @__PURE__ */ a("path", { d: "M5 12h14" }),
  /* @__PURE__ */ a("path", { d: "m12 5 7 7-7 7" })
] }), Ae = (e) => /* @__PURE__ */ a(P, { ...e, children: /* @__PURE__ */ a("path", { d: "m6 9 6 6 6-6" }) }), me = (e) => /* @__PURE__ */ a(P, { ...e, children: /* @__PURE__ */ a("path", { d: "M20 6 9 17l-5-5" }) }), _a = (e) => /* @__PURE__ */ r(P, { ...e, children: [
  /* @__PURE__ */ a("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ a("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ a("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), ga = {
  pass: "M3.4 6.3 5.2 8.1 8.7 4.2",
  fail: "M4 4l4 4M8 4 4 8",
  error: "M6 3.4v3.1M6 8.55v.05"
};
function ge({ outcome: e, className: t }) {
  return /* @__PURE__ */ a("svg", { className: t, viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ a("path", { d: ga[e] }) });
}
const fa = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z", ba = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";
function Se({ d: e, className: t, brand: n }) {
  return /* @__PURE__ */ a("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "", className: t, "data-brand": n, "aria-hidden": "true", children: /* @__PURE__ */ a("path", { d: e }) });
}
function ee({ model: e, className: t }) {
  return e.mark ? /* @__PURE__ */ a("span", { className: t, "aria-hidden": "true", children: e.mark }) : e.brand === "claude" ? /* @__PURE__ */ a(Se, { d: ba, className: t, brand: "claude" }) : e.brand === "openai" ? /* @__PURE__ */ a(Se, { d: fa, className: t }) : null;
}
const va = "_root_b1aq8_1", Na = "_srOnly_b1aq8_45", ya = "_card_b1aq8_57", ka = "_summary_b1aq8_81", qa = "_gridSection_b1aq8_82", $a = "_cases_b1aq8_83", wa = "_header_b1aq8_102", xa = "_title_b1aq8_114", Ma = "_subtitle_b1aq8_128", Sa = "_subDot_b1aq8_140", Ia = "_run_b1aq8_145", Ta = "_meta_b1aq8_159", La = "_metaItem_b1aq8_171", Ca = "_metaKey_b1aq8_178", Ba = "_chip_b1aq8_187", Aa = "_mark_b1aq8_201", Da = "_chipName_b1aq8_217", Ra = "_chipVersion_b1aq8_223", ja = "_metaAgainst_b1aq8_228", Fa = "_metaDivider_b1aq8_232", Ea = "_spark_b1aq8_250", Oa = "_statLabel_b1aq8_255", Pa = "_scoring_b1aq8_265", Ha = "_scoringCount_b1aq8_272", Ka = "_scoreLine_b1aq8_280", Ua = "_scoreEmpty_b1aq8_289", Va = "_score_b1aq8_280", za = "_count_b1aq8_305", Wa = "_scoreUnit_b1aq8_310", Ga = "_scoreDelta_b1aq8_316", Ja = "_catDelta_b1aq8_317", Za = "_delta_b1aq8_335", Xa = "_deltaIcon_b1aq8_357", Ya = "_baselineLine_b1aq8_373", Qa = "_ghostKey_b1aq8_382", es = "_sparkReadout_b1aq8_396", as = "_sparkPlot_b1aq8_405", ss = "_sparkSvg_b1aq8_418", ns = "_sparkLine_b1aq8_427", ts = "_sparkTail_b1aq8_433", rs = "_sparkSlot_b1aq8_452", os = "_sparkDot_b1aq8_460", cs = "_sparkAxis_b1aq8_499", is = "_costStat_b1aq8_508", ls = "_costValue_b1aq8_519", ds = "_rows_b1aq8_540", us = "_catRow_b1aq8_545", ms = "_catLabel_b1aq8_555", hs = "_cells_b1aq8_564", ps = "_cell_b1aq8_564", _s = "_glyph_b1aq8_586", gs = "_mini_b1aq8_605", fs = "_catStats_b1aq8_659", bs = "_bar_b1aq8_667", vs = "_barFill_b1aq8_674", Ns = "_ghost_b1aq8_382", ys = "_catPct_b1aq8_705", ks = "_muted_b1aq8_711", qs = "_readout_b1aq8_715", $s = "_legend_b1aq8_723", ws = "_legendItem_b1aq8_737", xs = "_hoverLine_b1aq8_762", Ms = "_hoverTitle_b1aq8_778", Ss = "_hoverOutcomes_b1aq8_786", Is = "_transArrow_b1aq8_794", Ts = "_casesBar_b1aq8_808", Ls = "_seg_b1aq8_817", Cs = "_segCount_b1aq8_821", Bs = "_casesNote_b1aq8_827", As = "_autoHeight_b1aq8_833", Ds = "_empty_b1aq8_837", Rs = "_list_b1aq8_850", js = "_item_b1aq8_857", Fs = "_rowButton_b1aq8_869", Es = "_rowStatic_b1aq8_870", Os = "_trans_b1aq8_794", Ps = "_rowTitle_b1aq8_915", Hs = "_rowCategory_b1aq8_923", Ks = "_rowTag_b1aq8_929", Us = "_trackerMark_b1aq8_942", Vs = "_chevron_b1aq8_949", zs = "_chevronSpace_b1aq8_962", Ws = "_more_b1aq8_966", Gs = "_moreIcon_b1aq8_994", Js = "_detailWrap_b1aq8_1007", Zs = "_detail_b1aq8_1007", Xs = "_defs_b1aq8_1017", Ys = "_def_b1aq8_1017", Qs = "_quote_b1aq8_1036", en = "_compare_b1aq8_1040", an = "_pane_b1aq8_1048", sn = "_paneHead_b1aq8_1056", nn = "_paneTitle_b1aq8_1067", tn = "_paneModel_b1aq8_1076", rn = "_outcomeTag_b1aq8_1084", on = "_paneBody_b1aq8_1116", cn = "_diffDel_b1aq8_1123", ln = "_diffAdd_b1aq8_1124", dn = "_paneError_b1aq8_1142", un = "_judge_b1aq8_1161", mn = "_judgeHead_b1aq8_1166", hn = "_judgeBody_b1aq8_1171", pn = "_judgeModel_b1aq8_1177", _n = "_judgeKey_b1aq8_1186", gn = "_judgeName_b1aq8_1190", fn = "_judgeLegend_b1aq8_1197", bn = "_rubric_b1aq8_1207", vn = "_rubricRow_b1aq8_1215", Nn = "_rubricName_b1aq8_1223", yn = "_rubricBar_b1aq8_1231", kn = "_rubricScore_b1aq8_1235", qn = "_rubricDelta_b1aq8_1241", $n = "_rationale_b1aq8_1247", wn = "_actions_b1aq8_1253", xn = "_triageButton_b1aq8_1274", Mn = "_triaged_b1aq8_1280", Sn = "_triagedMain_b1aq8_1296", In = "_triagedIcon_b1aq8_1303", Tn = "_triagedText_b1aq8_1322", Ln = "_undo_b1aq8_1326", Cn = "_rowTagText_b1aq8_1473", s = {
  root: va,
  srOnly: Na,
  card: ya,
  summary: ka,
  gridSection: qa,
  cases: $a,
  header: wa,
  title: xa,
  subtitle: Ma,
  subDot: Sa,
  run: Ia,
  meta: Ta,
  metaItem: La,
  metaKey: Ca,
  chip: Ba,
  mark: Aa,
  chipName: Da,
  chipVersion: Ra,
  metaAgainst: ja,
  metaDivider: Fa,
  spark: Ea,
  statLabel: Oa,
  scoring: Pa,
  scoringCount: Ha,
  scoreLine: Ka,
  scoreEmpty: Ua,
  score: Va,
  count: za,
  scoreUnit: Wa,
  scoreDelta: Ga,
  catDelta: Ja,
  delta: Za,
  deltaIcon: Xa,
  baselineLine: Ya,
  ghostKey: Qa,
  sparkReadout: es,
  sparkPlot: as,
  sparkSvg: ss,
  sparkLine: ns,
  sparkTail: ts,
  sparkSlot: rs,
  sparkDot: os,
  sparkAxis: cs,
  costStat: is,
  costValue: ls,
  rows: ds,
  catRow: us,
  catLabel: ms,
  cells: hs,
  cell: ps,
  glyph: _s,
  mini: gs,
  catStats: fs,
  bar: bs,
  barFill: vs,
  ghost: Ns,
  catPct: ys,
  muted: ks,
  readout: qs,
  legend: $s,
  legendItem: ws,
  hoverLine: xs,
  hoverTitle: Ms,
  hoverOutcomes: Ss,
  transArrow: Is,
  casesBar: Ts,
  seg: Ls,
  segCount: Cs,
  casesNote: Bs,
  autoHeight: As,
  empty: Ds,
  list: Rs,
  item: js,
  rowButton: Fs,
  rowStatic: Es,
  trans: Os,
  rowTitle: Ps,
  rowCategory: Hs,
  rowTag: Ks,
  trackerMark: Us,
  chevron: Vs,
  chevronSpace: zs,
  more: Ws,
  moreIcon: Gs,
  detailWrap: Js,
  detail: Zs,
  defs: Xs,
  def: Ys,
  quote: Qs,
  compare: en,
  pane: an,
  paneHead: sn,
  paneTitle: nn,
  paneModel: tn,
  outcomeTag: rn,
  paneBody: on,
  diffDel: cn,
  diffAdd: ln,
  paneError: dn,
  judge: un,
  judgeHead: mn,
  judgeBody: hn,
  judgeModel: pn,
  judgeKey: _n,
  judgeName: gn,
  judgeLegend: fn,
  rubric: bn,
  rubricRow: vn,
  rubricName: Nn,
  rubricBar: yn,
  rubricScore: kn,
  rubricDelta: qn,
  rationale: $n,
  actions: wn,
  triageButton: xn,
  triaged: Mn,
  triagedMain: Sn,
  triagedIcon: In,
  triagedText: Tn,
  undo: Ln,
  rowTagText: Cn
};
function fe({ value: e, format: t, run: n, step: c = 0.01 }) {
  const o = A(null), l = _e(), u = A(null);
  if (!u.current) {
    const i = new he(e, { omega: 14, eps: c / 2 }), d = new pe((m) => (i.step(m), o.current && (o.current.textContent = t(i.x)), !i.resting));
    u.current = { spring: i, ticker: d, run: n };
  }
  return se(() => {
    const i = u.current;
    if (l || i.run !== n) {
      i.run = n, i.ticker.stop(), i.spring.snap(e), o.current && (o.current.textContent = t(e));
      return;
    }
    i.spring.target = e, i.ticker.kick();
  }, [e, n, l]), ae(() => () => u.current?.ticker.stop(), []), /* @__PURE__ */ r("span", { className: s.count, children: [
    /* @__PURE__ */ a("span", { className: s.srOnly, children: t(e) }),
    /* @__PURE__ */ a("span", { ref: o, "aria-hidden": "true", children: t(u.current.spring.x) })
  ] });
}
const J = (e) => Math.abs(e) < 0.05 ? "flat" : e > 0 ? "up" : "down";
function be({ value: e, suffix: t = "" }) {
  const n = J(e), c = e < 0 ? pa : ha;
  return /* @__PURE__ */ r("span", { className: s.delta, "data-dir": n, children: [
    n !== "flat" && /* @__PURE__ */ a(c, { className: s.deltaIcon }),
    /* @__PURE__ */ r("span", { children: [
      O(Math.abs(e)),
      t
    ] })
  ] });
}
const Bn = (e, t) => J(e) === "flat" ? `level with ${t}` : `${e > 0 ? "up" : "down"} ${O(Math.abs(e))} points against ${t}`;
function An({ status: e, run: t, score: n, baselineScore: c, scored: o, total: l, baselineVersion: u }) {
  const i = n - c, d = e === "done";
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ a("div", { className: s.statLabel, children: e === "running" ? /* @__PURE__ */ r("span", { className: s.scoring, children: [
      /* @__PURE__ */ a(ea, { reducedTone: "muted", children: "Scoring" }),
      /* @__PURE__ */ r("span", { className: s.scoringCount, children: [
        o,
        " of ",
        l
      ] })
    ] }) : /* @__PURE__ */ a("span", { children: e === "stopped" ? `Partial score, ${o} of ${l}` : "Score" }) }),
    /* @__PURE__ */ r("div", { className: s.scoreLine, children: [
      e === "idle" ? /* @__PURE__ */ a("span", { className: s.scoreEmpty, children: "Not run yet" }) : /* @__PURE__ */ r("span", { className: s.score, children: [
        /* @__PURE__ */ a(fe, { value: n, format: O, run: t, step: 0.1 }),
        /* @__PURE__ */ a("span", { className: s.scoreUnit, children: "%" })
      ] }),
      /* @__PURE__ */ r("span", { className: s.scoreDelta, "data-on": d || void 0, "aria-hidden": d ? void 0 : !0, children: [
        /* @__PURE__ */ a(be, { value: i, suffix: " pts" }),
        /* @__PURE__ */ a("span", { className: s.srOnly, children: Bn(i, u) })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: s.baselineLine, children: [
      /* @__PURE__ */ a("span", { className: s.ghostKey, "aria-hidden": "true" }),
      /* @__PURE__ */ r("span", { children: [
        u,
        " scored ",
        O(c),
        "%"
      ] })
    ] })
  ] });
}
function Dn({ status: e, run: t, costUsd: n, seconds: c, estimate: o }) {
  const l = e === "idle";
  return /* @__PURE__ */ r("dl", { className: s.costStat, children: [
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ a("dt", { className: s.statLabel, children: "Cost" }),
      /* @__PURE__ */ a("dd", { className: s.costValue, "data-estimate": l || void 0, children: l ? o ? `About ${Me(o.costUsd)}` : "–" : /* @__PURE__ */ a(fe, { value: n, format: Me, run: t, step: 0.01 }) })
    ] }),
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ a("dt", { className: s.statLabel, children: "Time" }),
      /* @__PURE__ */ a("dd", { className: s.costValue, "data-estimate": l || void 0, children: l ? o ? ta(o.seconds) : "–" : na(c) })
    ] })
  ] });
}
function Rn({ runs: e, version: t, current: n, baselineScore: c }) {
  const o = e.slice(-7), l = o.length + 1, u = n === null ? Math.max(0, o.length - 1) : o.length, [i, d] = E(null), [m, p] = E(null), k = m ?? i, f = k ?? u, S = n === null ? "flat" : J(n - c), w = ca([...o.map((_) => _.score), ...n === null ? [] : [n]]), I = (_) => l > 1 ? _ / (l - 1) * 100 : 0, q = (_) => _ < o.length ? oa(o[_], _ === o.length - 1) : n === null ? `${t} · not run` : `${t} · ${O(n)}%`, x = o.map((_, b) => [I(b), w(_.score)]), M = x.map(([_, b], N) => `${N ? "L" : "M"}${_.toFixed(2)} ${b.toFixed(2)}`).join(" "), $ = x[x.length - 1], T = (_) => {
    const b = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 };
    let N;
    _.key in b ? N = Math.min(l - 1, Math.max(0, f + b[_.key])) : _.key === "Home" ? N = 0 : _.key === "End" ? N = l - 1 : _.key === "Escape" && (N = null), N !== void 0 && (_.preventDefault(), p(null), d(N));
  }, j = (_) => {
    const b = _.currentTarget.getBoundingClientRect(), N = u, F = Math.round((_.clientX - b.left) / b.width * (l - 1));
    p(Math.min(N, Math.max(0, F)));
  };
  return /* @__PURE__ */ r("div", { className: s.spark, children: [
    /* @__PURE__ */ r("div", { className: s.statLabel, children: [
      /* @__PURE__ */ r("span", { children: [
        "Last ",
        G(l, "run", "runs")
      ] }),
      /* @__PURE__ */ a("span", { className: s.sparkReadout, "aria-hidden": "true", children: q(f) })
    ] }),
    /* @__PURE__ */ r(
      "div",
      {
        className: s.sparkPlot,
        role: "slider",
        tabIndex: 0,
        "aria-label": "Run history",
        "aria-valuemin": 1,
        "aria-valuemax": l,
        "aria-valuenow": f + 1,
        "aria-valuetext": q(f),
        onKeyDown: T,
        onPointerMove: j,
        onPointerLeave: () => p(null),
        children: [
          /* @__PURE__ */ r("svg", { className: s.sparkSvg, viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ a("path", { className: s.sparkLine, d: M, vectorEffect: "non-scaling-stroke" }),
            n !== null && $ && /* @__PURE__ */ a(
              "path",
              {
                className: s.sparkTail,
                "data-tone": S,
                d: `M${$[0].toFixed(2)} ${$[1].toFixed(2)} L${I(o.length).toFixed(2)} ${w(n).toFixed(2)}`,
                vectorEffect: "non-scaling-stroke"
              }
            )
          ] }),
          n === null && /* @__PURE__ */ a("span", { className: s.sparkSlot, style: { left: `${I(o.length)}%` }, "aria-hidden": "true" }),
          x.map(([_, b], N) => /* @__PURE__ */ a(
            "span",
            {
              "aria-hidden": "true",
              className: s.sparkDot,
              "data-kind": N === o.length - 1 ? "baseline" : void 0,
              "data-active": k === N || void 0,
              style: { left: `${_}%`, top: `${b}%` }
            },
            o[N].id
          )),
          n !== null && /* @__PURE__ */ a(
            "span",
            {
              "aria-hidden": "true",
              className: s.sparkDot,
              "data-kind": "current",
              "data-tone": S,
              "data-active": k === o.length || void 0,
              style: { left: `${I(o.length)}%`, top: `${w(n)}%` }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ r("div", { className: s.sparkAxis, "aria-hidden": "true", children: [
      /* @__PURE__ */ a("span", { children: o[0]?.label }),
      /* @__PURE__ */ a("span", { children: t })
    ] })
  ] });
}
function Ie({ segments: e }) {
  return /* @__PURE__ */ a(W, { children: e.map((t, n) => {
    const c = n === e.length - 1;
    if (t.kind === "same") return /* @__PURE__ */ a("span", { children: c ? t.text : `${t.text} ` }, n);
    const o = t.kind === "del" ? "del" : "ins";
    return /* @__PURE__ */ r(Xe, { children: [
      /* @__PURE__ */ a(o, { className: t.kind === "del" ? s.diffDel : s.diffAdd, children: t.text }),
      c ? null : " "
    ] }, n);
  }) });
}
function Te({ version: e, model: t, outcome: n, children: c }) {
  return /* @__PURE__ */ r("section", { className: s.pane, "aria-label": `${e} output`, children: [
    /* @__PURE__ */ r("header", { className: s.paneHead, children: [
      /* @__PURE__ */ r("span", { className: s.paneTitle, children: [
        /* @__PURE__ */ a(ee, { model: t, className: s.mark }),
        e,
        /* @__PURE__ */ a("span", { className: s.paneModel, children: t.name })
      ] }),
      n && /* @__PURE__ */ r("span", { className: s.outcomeTag, "data-outcome": n, children: [
        /* @__PURE__ */ a(ge, { outcome: n, className: s.glyph }),
        ra[n]
      ] })
    ] }),
    c
  ] });
}
function jn({ name: e, score: t, base: n, candidate: c, baseline: o }) {
  const l = n === void 0 ? 0 : t - n;
  return /* @__PURE__ */ r("li", { className: s.rubricRow, children: [
    /* @__PURE__ */ a("span", { className: s.rubricName, children: e }),
    /* @__PURE__ */ r("span", { className: `${s.bar} ${s.rubricBar}`, "data-tone": n === void 0 ? void 0 : J(l), "aria-hidden": "true", children: [
      /* @__PURE__ */ a("span", { className: s.barFill, style: { "--p": t / 5 } }),
      n !== void 0 && /* @__PURE__ */ a("span", { className: s.ghost, style: { "--b": n / 5 } })
    ] }),
    /* @__PURE__ */ r("span", { className: s.rubricScore, children: [
      /* @__PURE__ */ r("span", { className: s.srOnly, children: [
        c,
        " ",
        t,
        " of 5",
        n === void 0 ? "" : `, ${o} ${n}`
      ] }),
      /* @__PURE__ */ r("span", { "aria-hidden": "true", children: [
        t,
        /* @__PURE__ */ a("span", { className: s.muted, children: " / 5" })
      ] })
    ] }),
    /* @__PURE__ */ a("span", { className: s.rubricDelta, "aria-hidden": "true", children: n === void 0 ? null : l === 0 ? /* @__PURE__ */ a("span", { className: s.muted, children: "Same" }) : /* @__PURE__ */ a(be, { value: l }) })
  ] });
}
function Fn({ suite: e, evalCase: t, result: n, triage: c, busy: o, onTriage: l, onUndo: u, tracker: i }) {
  const { candidate: d, baseline: m, judge: p, rubric: k } = e, f = z(
    () => t.baselineOutput && n?.output ? da(t.baselineOutput, n.output) : null,
    [t.baselineOutput, n?.output]
  ), S = n?.scores && n.scores.length > 0, w = A(null), I = A(c?.kind);
  se(() => {
    const x = I.current;
    if (I.current = c?.kind, x === c?.kind) return;
    const M = w.current, $ = document.activeElement;
    !M || $ && $ !== document.body && !M.contains($) || (c ? (M.querySelector("button") ?? M.querySelector("p"))?.focus() : !c && (x === "expected" || x === "issue") && M.querySelector("button")?.focus());
  }, [c?.kind]);
  let q = n?.rationale;
  return n ? n.outcome === "error" && !q && (q = "Not scored. The case errored before the judge could read a reply.") : q = "Scores appear once the case runs.", /* @__PURE__ */ r("div", { className: s.detail, children: [
    (t.input !== void 0 || t.expected !== void 0) && /* @__PURE__ */ r("dl", { className: s.defs, children: [
      t.input !== void 0 && /* @__PURE__ */ r("div", { className: s.def, children: [
        /* @__PURE__ */ a("dt", { children: "Input" }),
        /* @__PURE__ */ a("dd", { className: s.quote, children: t.input })
      ] }),
      t.expected !== void 0 && /* @__PURE__ */ r("div", { className: s.def, children: [
        /* @__PURE__ */ a("dt", { children: "Expected" }),
        /* @__PURE__ */ a("dd", { children: t.expected })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: s.compare, children: [
      /* @__PURE__ */ a(Te, { version: m.version, model: m.model, outcome: t.baseline, children: /* @__PURE__ */ a("p", { className: s.paneBody, children: f ? /* @__PURE__ */ a(Ie, { segments: f.before }) : t.baselineOutput }) }),
      /* @__PURE__ */ a(Te, { version: d.version, model: d.model, outcome: n?.outcome, children: n ? n.outcome === "error" && n.error ? /* @__PURE__ */ r("p", { className: s.paneError, children: [
        /* @__PURE__ */ a(_a, {}),
        n.error
      ] }) : /* @__PURE__ */ a("p", { className: s.paneBody, children: f ? /* @__PURE__ */ a(Ie, { segments: f.after }) : n.output }) : /* @__PURE__ */ a("p", { className: s.paneBody, children: /* @__PURE__ */ a("span", { className: s.muted, children: "Not run yet" }) }) })
    ] }),
    /* @__PURE__ */ r("section", { className: s.judge, "aria-label": `Judge, ${p.name}`, children: [
      /* @__PURE__ */ a("div", { className: s.judgeHead, "aria-hidden": "true", children: "Judge" }),
      /* @__PURE__ */ r("div", { className: s.judgeBody, children: [
        /* @__PURE__ */ r("p", { className: s.judgeModel, children: [
          /* @__PURE__ */ a("span", { className: s.judgeKey, children: "Judge" }),
          /* @__PURE__ */ a(ee, { model: p, className: s.mark }),
          /* @__PURE__ */ a("span", { className: s.judgeName, children: p.name }),
          S && t.baselineScores && /* @__PURE__ */ r("span", { className: s.judgeLegend, "aria-hidden": "true", children: [
            /* @__PURE__ */ a("span", { className: s.ghostKey }),
            m.version
          ] })
        ] }),
        S && /* @__PURE__ */ a("ul", { className: s.rubric, children: k.map(
          (x, M) => n.scores[M] === void 0 ? null : /* @__PURE__ */ a(jn, { name: x, score: n.scores[M], base: t.baselineScores?.[M], candidate: d.version, baseline: m.version }, x)
        ) }),
        q && /* @__PURE__ */ a("p", { className: s.rationale, children: q })
      ] })
    ] }),
    (c || l) && /* @__PURE__ */ a("div", { ref: w, className: s.actions, children: c ? /* @__PURE__ */ r("p", { className: s.triaged, tabIndex: -1, children: [
      /* @__PURE__ */ r("span", { className: s.triagedMain, children: [
        /* @__PURE__ */ a("span", { className: s.triagedIcon, children: c.kind === "issue" && i?.mark ? /* @__PURE__ */ a("span", { className: s.trackerMark, children: i.mark }) : /* @__PURE__ */ a(me, {}) }),
        /* @__PURE__ */ a("span", { className: s.triagedText, children: c.kind === "expected" ? "Marked as expected. Later runs will not count it as a regression." : `${c.key} opened${i ? ` in ${i.name}` : ""}` })
      ] }),
      c.kind === "expected" && u && /* @__PURE__ */ r(re, { variant: "ghost", size: "sm", className: `${s.triageButton} ${s.undo}`, onClick: u, children: [
        /* @__PURE__ */ a(Ce, {}),
        "Undo"
      ] })
    ] }) : /* @__PURE__ */ r(W, { children: [
      /* @__PURE__ */ r(re, { variant: "secondary", size: "sm", className: s.triageButton, disabled: o === "issue", loading: o === "expected", onClick: () => l?.("expected"), children: [
        /* @__PURE__ */ a(me, {}),
        "Mark as expected"
      ] }),
      /* @__PURE__ */ r(re, { variant: "secondary", size: "sm", className: s.triageButton, disabled: o === "expected", loading: o === "issue", onClick: () => l?.("issue"), children: [
        i?.mark && /* @__PURE__ */ a("span", { className: s.trackerMark, children: i.mark }),
        "Open issue"
      ] })
    ] }) })
  ] });
}
function R({ outcome: e, strong: t }) {
  return /* @__PURE__ */ a("span", { className: s.mini, "data-outcome": e, "data-strong": t || void 0, "aria-hidden": "true", children: e && /* @__PURE__ */ a(ge, { outcome: e, className: s.glyph }) });
}
const En = (e) => `${Math.round(e)}%`;
function On(e, t, n) {
  const c = e.tally;
  if (t === "idle") return `${e.name}: ${G(c.total, "case", "cases")}, not run. ${n} passed ${c.baselinePassed}.`;
  const o = `${c.passed} of ${c.total} passed, ${c.failed} failed, ${G(c.errors, "error", "errors")}`, l = X(c.passed, c.total);
  if (t === "done") {
    const u = l - X(c.baselinePassed, c.total), i = J(u) === "flat" ? `level with ${n}` : `${u > 0 ? "up" : "down"} ${O(Math.abs(u))} points against ${n}`;
    return `${e.name}: ${o}. ${Math.round(l)} percent, ${i}.`;
  }
  return `${e.name}: ${o}, ${c.total - c.scored} not scored yet. ${Math.round(l)} percent.`;
}
function Pn(e) {
  const { categories: t, tally: n, regressions: c, status: o, run: l, results: u, inFlight: i, dimmed: d, selected: m, clickable: p, onOpen: k, baselineVersion: f, candidateVersion: S } = e, [w, I] = E(null), [q, x] = E(!1), M = o === "done";
  return /* @__PURE__ */ r("div", { className: s.gridSection, children: [
    /* @__PURE__ */ a("div", { className: s.rows, "data-running": o === "running" || void 0, children: t.map(($) => {
      const T = $.tally, j = X(T.passed, T.total), _ = X(T.baselinePassed, T.total);
      return /* @__PURE__ */ r("div", { className: s.catRow, role: "img", "aria-label": On($, o, f), children: [
        /* @__PURE__ */ a("span", { className: s.catLabel, children: $.name }),
        /* @__PURE__ */ a(
          "span",
          {
            className: s.cells,
            style: { "--n": $.cases.length, "--half": Math.ceil($.cases.length / 2) },
            onPointerLeave: () => x(!1),
            children: $.cases.map((b) => {
              const N = u.get(b.id), F = p(b);
              return /* @__PURE__ */ a(
                "span",
                {
                  className: s.cell,
                  "data-case": b.id,
                  "data-outcome": N?.outcome,
                  "data-running": !N && i.has(b.id) || void 0,
                  "data-strong": Y(b, N) === "regression" || void 0,
                  "data-clickable": F || void 0,
                  "data-selected": m.has(b.id) || void 0,
                  "data-dim": d(b.id) || void 0,
                  onPointerEnter: () => {
                    I(b), x(!0);
                  },
                  onClick: F ? () => k(b.id) : void 0,
                  children: N && /* @__PURE__ */ a(ge, { outcome: N.outcome, className: s.glyph }, `${l}-${N.outcome}`)
                },
                b.id
              );
            })
          }
        ),
        /* @__PURE__ */ r("span", { className: s.catStats, children: [
          /* @__PURE__ */ r("span", { className: s.bar, "aria-hidden": "true", "data-tone": M ? J(j - _) : void 0, children: [
            /* @__PURE__ */ a("span", { className: s.barFill, style: { "--p": T.passed / (T.total || 1) } }),
            /* @__PURE__ */ a("span", { className: s.ghost, style: { "--b": T.baselinePassed / (T.total || 1) } })
          ] }),
          /* @__PURE__ */ a("span", { className: s.catPct, children: o === "idle" ? /* @__PURE__ */ a("span", { className: s.muted, children: "–" }) : /* @__PURE__ */ a(fe, { value: j, format: En, run: l, step: 1 }) }),
          /* @__PURE__ */ a("span", { className: s.catDelta, "data-on": M || void 0, children: /* @__PURE__ */ a(be, { value: j - _ }) })
        ] })
      ] }, $.name);
    }) }),
    /* @__PURE__ */ r("div", { className: s.readout, "aria-hidden": "true", children: [
      /* @__PURE__ */ r("div", { className: s.legend, "data-hidden": q || void 0, children: [
        o === "idle" ? /* @__PURE__ */ r(W, { children: [
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ a(R, { outcome: "pass" }),
            "Pass"
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ a(R, { outcome: "fail" }),
            "Fail"
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ a(R, { outcome: "error" }),
            "Error"
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ a(R, { outcome: "fail", strong: !0 }),
            "Regression"
          ] })
        ] }) : /* @__PURE__ */ r(W, { children: [
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ a(R, { outcome: "pass" }),
            n.passed,
            " passed"
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ a(R, { outcome: "fail" }),
            n.failed,
            " failed"
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ a(R, { outcome: "error" }),
            G(n.errors, "error", "errors")
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ a(R, { outcome: "fail", strong: !0 }),
            G(c, "regression", "regressions")
          ] })
        ] }),
        /* @__PURE__ */ r("span", { className: s.legendItem, children: [
          /* @__PURE__ */ a("span", { className: s.ghostKey }),
          f
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: s.hoverLine, "data-hidden": !q || void 0, children: w && /* @__PURE__ */ r(W, { children: [
        /* @__PURE__ */ a("span", { className: s.hoverTitle, children: w.title }),
        /* @__PURE__ */ r("span", { className: s.hoverOutcomes, children: [
          /* @__PURE__ */ a(R, { outcome: w.baseline }),
          f,
          /* @__PURE__ */ a(Be, { className: s.transArrow }),
          /* @__PURE__ */ a(R, { outcome: u.get(w.id)?.outcome, strong: Y(w, u.get(w.id)) === "regression" }),
          S
        ] })
      ] }) })
    ] })
  ] });
}
function De(e) {
  const t = A(e);
  return t.current = e, t;
}
const Hn = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)", Kn = "opacity 100ms ease-out";
function Re(e, t = {}) {
  const n = A(null), c = _e(), o = De({ open: e, onClosed: t.onClosed }), l = A(null), u = (i, d) => {
    i.style.height = d ? "auto" : "0px", d || o.current.onClosed?.();
  };
  if (!l.current) {
    const i = new he(0, { omega: 17.4, eps: 0.15 }), d = new pe((m) => {
      const p = n.current;
      return p ? (o.current.open && (i.target = p.scrollHeight), i.step(m), i.resting ? (u(p, o.current.open), !1) : (p.style.height = `${Math.max(0, i.x)}px`, !0)) : !1;
    });
    l.current = { spring: i, ticker: d, mounted: !1 };
  }
  return se(() => {
    const i = n.current, d = l.current;
    if (!i) return;
    const m = !d.mounted;
    if (d.mounted = !0, m && !(e && t.appear) || c) {
      d.ticker.stop(), i.style.transition = "", i.style.opacity = e ? "1" : "0", d.spring.snap(e ? i.scrollHeight : 0), u(i, e);
      return;
    }
    d.ticker.running || (d.spring.x = m ? 0 : i.getBoundingClientRect().height), d.spring.target = e ? i.scrollHeight : 0, i.style.height = `${d.spring.x}px`, m && (i.style.opacity = "0", i.offsetHeight), i.style.transition = e ? Hn : Kn, i.style.opacity = e ? "1" : "0", d.ticker.kick();
  }, [e, c]), ae(() => () => l.current?.ticker.stop(), []), n;
}
function Un(e, t) {
  const n = _e(), c = De(n);
  se(() => {
    const o = e.current, l = t.current;
    if (!o || !l) return;
    const u = () => Math.ceil(l.getBoundingClientRect().height - 0.01), i = new he(u(), { omega: 17.4, eps: 0.15 });
    o.style.height = `${i.x}px`;
    const d = new pe((p) => (i.step(p), o.style.height = `${i.x}px`, !i.resting)), m = new ResizeObserver(() => {
      const p = u();
      if (!(Math.abs(p - i.target) < 0.5)) {
        if (c.current) {
          i.snap(p), o.style.height = `${p}px`;
          return;
        }
        i.target = p, d.kick();
      }
    });
    return m.observe(l), () => {
      m.disconnect(), d.stop();
    };
  }, [e, t]);
}
const Vn = [
  { value: "all", label: "All" },
  { value: "failed", label: "Failed" },
  { value: "regressions", label: "Regressions" },
  { value: "improved", label: "Improved" }
], oe = 8;
function zn({ open: e, children: t, ...n }) {
  const [c, o] = E(e), l = A(t);
  return e && (l.current = t), e && !c && o(!0), c ? /* @__PURE__ */ a(Wn, { open: e, onClosed: () => o(!1), ...n, children: l.current }) : null;
}
function Wn({ open: e, onClosed: t, children: n, ...c }) {
  const o = Re(e, { appear: !0, onClosed: t });
  return /* @__PURE__ */ a("div", { ref: o, ...c, children: n });
}
function Gn({ appear: e, open: t, children: n }) {
  const c = Re(!0, { appear: e });
  return /* @__PURE__ */ a("li", { ref: c, className: s.item, "data-open": t || void 0, children: n });
}
function Jn(e) {
  const { uid: t, suite: n, status: c, filter: o, onFilter: l, counts: u, ids: i, results: d, open: m, onToggle: p, expanded: k, onExpanded: f, triage: S, busy: w, onTriage: I, onUndo: q, tracker: x, triaged: M } = e, $ = `${t}-list`, T = A(null), j = A(null);
  Un(T, j);
  const _ = new Map(n.cases.map((v) => [v.id, v])), b = k ? i : i.slice(0, oe), N = c !== "idle", F = A(!0), Q = A(o);
  Q.current !== o && (Q.current = o, F.current = !0), ae(() => {
    F.current = !1;
  });
  const ce = !N && o !== "all" ? `Run the suite to compare every case with ${n.baseline.version}.` : "None so far.";
  return /* @__PURE__ */ r("div", { className: s.cases, children: [
    /* @__PURE__ */ r("div", { className: s.casesBar, children: [
      /* @__PURE__ */ a(
        Qe,
        {
          label: "Filter cases",
          size: "sm",
          className: s.seg,
          options: Vn.map((v) => ({ ...v, accessory: u[v.value] > 0 ? /* @__PURE__ */ a("span", { className: s.segCount, children: u[v.value] }) : void 0 })),
          value: o,
          onValueChange: l
        }
      ),
      c === "done" && o === "regressions" && u.regressions > 0 && /* @__PURE__ */ r("span", { className: s.casesNote, children: [
        M,
        " of ",
        u.regressions,
        " triaged"
      ] })
    ] }),
    /* @__PURE__ */ a("div", { ref: T, className: s.autoHeight, children: /* @__PURE__ */ a("div", { ref: j, children: /* @__PURE__ */ r("div", { id: $, children: [
      b.length === 0 ? /* @__PURE__ */ a("p", { className: s.empty, children: ce }, `${o}-${N}`) : /* @__PURE__ */ a("ul", { className: s.list, children: b.map((v) => {
        const y = _.get(v);
        return /* @__PURE__ */ a(Gn, { appear: !F.current && c === "running", open: m.has(v), children: /* @__PURE__ */ a(
          Zn,
          {
            uid: t,
            suite: n,
            evalCase: y,
            result: d.get(v),
            open: m.has(v),
            onToggle: () => p(v),
            triage: S[v],
            busy: w.get(v),
            onTriage: I && ((K) => I(v, K)),
            onUndo: q && (() => q(v)),
            tracker: x
          }
        ) }, v);
      }) }, o),
      i.length > oe && /* @__PURE__ */ r("button", { type: "button", className: s.more, "aria-controls": $, onClick: () => f(!k), children: [
        k ? "Show fewer" : `Show ${i.length - oe} more`,
        /* @__PURE__ */ a(Ae, { className: s.moreIcon, "data-flip": k || void 0 })
      ] })
    ] }) }) })
  ] });
}
function Zn({ uid: e, suite: t, evalCase: n, result: c, open: o, onToggle: l, triage: u, busy: i, onTriage: d, onUndo: m, tracker: p }) {
  const k = `${e}-row-${n.id}`, f = Y(n, c), S = u?.kind === "expected" ? "Expected" : u?.kind === "issue" ? u.key : null, w = `. ${n.category}. ${t.baseline.version} ${n.baseline}, ${t.candidate.version} ${c ? c.outcome : "not run"}` + (f === "same" ? "" : `, ${f}`) + (u?.kind === "expected" ? ". Marked as expected" : u?.kind === "issue" ? `. Issue ${u.key}` : ""), I = /* @__PURE__ */ r(W, { children: [
    /* @__PURE__ */ r("span", { className: s.trans, "aria-hidden": "true", children: [
      /* @__PURE__ */ a(R, { outcome: n.baseline }),
      /* @__PURE__ */ a(Be, { className: s.transArrow }),
      /* @__PURE__ */ a(R, { outcome: c?.outcome, strong: f === "regression" })
    ] }),
    /* @__PURE__ */ r("span", { className: s.rowTitle, children: [
      n.title,
      /* @__PURE__ */ a("span", { className: s.srOnly, children: w })
    ] }),
    S && /* @__PURE__ */ r("span", { className: s.rowTag, "aria-hidden": "true", children: [
      u?.kind === "issue" && p?.mark ? /* @__PURE__ */ a("span", { className: s.trackerMark, children: p.mark }) : /* @__PURE__ */ a(me, {}),
      /* @__PURE__ */ a("span", { className: s.rowTagText, children: S })
    ] }),
    /* @__PURE__ */ a("span", { className: s.rowCategory, "aria-hidden": "true", children: n.category })
  ] });
  return Le(n) ? /* @__PURE__ */ r(W, { children: [
    /* @__PURE__ */ r("button", { type: "button", id: k, className: s.rowButton, "aria-expanded": o, "aria-controls": `${k}-panel`, onClick: l, children: [
      I,
      /* @__PURE__ */ a(Ae, { className: s.chevron })
    ] }),
    /* @__PURE__ */ a(zn, { open: o, id: `${k}-panel`, role: "region", "aria-labelledby": k, className: s.detailWrap, children: /* @__PURE__ */ a(Fn, { suite: t, evalCase: n, result: c, triage: u, busy: i, onTriage: d, onUndo: m, tracker: p }) })
  ] }) : /* @__PURE__ */ r("div", { id: k, className: s.rowStatic, children: [
    I,
    /* @__PURE__ */ a("span", { className: s.chevronSpace, "aria-hidden": "true" })
  ] });
}
const Xn = {};
function rt({
  suite: e,
  runs: t,
  run: n,
  onRun: c,
  onStop: o,
  triage: l = Xn,
  onTriage: u,
  onUndoTriage: i,
  tracker: d,
  filter: m,
  defaultFilter: p = "regressions",
  onFilterChange: k,
  className: f
}) {
  const S = Ye(), [w, I] = E(p), q = m ?? w, x = (h) => {
    m === void 0 && I(h), h !== q && k?.(h);
  }, [M, $] = E(!1), [T, j] = E(null), _ = z(() => new Set(T ? [T] : []), [T]), [b, N] = E(/* @__PURE__ */ new Map()), [F, Q] = E(!1), [ce, v] = E(""), y = n?.status ?? "idle", K = n?.id ?? "", { results: D, order: ve } = z(() => {
    const h = /* @__PURE__ */ new Map(), g = [];
    for (const L of n?.results ?? [])
      h.has(L.caseId) || g.push(L.caseId), h.set(L.caseId, L);
    return { results: h, order: g };
  }, [n?.results]), je = z(
    () => new Set(y === "running" ? (n?.inFlight ?? []).filter((h) => !D.has(h)) : []),
    [y, n?.inFlight, D]
  ), C = z(() => sa(e, D, ve), [e, D, ve]), H = e.cases.length, ne = X(C.tally.passed, H), ie = X(C.tally.baselinePassed, H), le = z(() => ue(q, C), [q, e, C]), Fe = z(() => new Set(le), [le]), Ee = {
    all: H,
    failed: C.failed.length,
    regressions: C.regressions.length,
    improved: C.improved.length
  }, Ne = A(`${K}|${y}`);
  ae(() => {
    const h = `${K}|${y}`;
    if (Ne.current !== h) {
      if (Ne.current = h, y === "running") v(`Running ${H} cases`);
      else if (y === "stopped") v(`Run stopped after ${D.size} of ${H} cases`);
      else if (y === "failed") v(`Run failed${n?.error ? `: ${n.error}` : ""}. Try again.`);
      else if (y === "done") {
        const g = ne - ie, L = J(g) === "flat" ? `level with ${e.baseline.version}` : `${g > 0 ? "up" : "down"} ${O(Math.abs(g))} points against ${e.baseline.version}`;
        v(
          `Run finished. Score ${O(ne)} percent, ${L}. ${G(C.regressions.length, "regression", "regressions")}, ${C.improved.length} improved.`
        );
      }
    }
  });
  const Oe = async () => {
    if (!(!c || F)) {
      Q(!0);
      try {
        await c();
      } catch (h) {
        v(`The run could not start${h instanceof Error && h.message ? `: ${h.message}` : ""}.`);
      } finally {
        Q(!1);
      }
    }
  }, Pe = (h) => j((g) => g === h ? null : h), He = (h) => {
    x(h), $(!1);
  }, de = A(null), Ke = (h) => {
    const g = e.cases.find((B) => B.id === h);
    if (!g) return;
    let L = q;
    if (!ue(L, C).includes(h)) {
      const B = Y(g, D.get(h));
      L = B === "regression" ? "regressions" : B === "improved" ? "improved" : D.get(h)?.outcome !== "pass" ? "failed" : "all";
    }
    x(L), $(ue(L, C).indexOf(h) >= oe || L === q && M), j(h), de.current = h;
  };
  se(() => {
    const h = de.current;
    if (!h) return;
    de.current = null;
    const g = document.getElementById(`${S}-row-${h}`);
    g?.focus({ preventScroll: !0 }), g?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  const te = (h) => e.cases.find((g) => g.id === h)?.title ?? h, ye = A(l);
  ae(() => {
    const h = ye.current;
    if (ye.current = l, h !== l)
      for (const g of /* @__PURE__ */ new Set([...Object.keys(h), ...Object.keys(l)])) {
        const L = h[g], B = l[g];
        if (!(L?.kind === B?.kind && (B?.kind !== "issue" || L.key === B.key)))
          if (B?.kind === "expected") v(`${te(g)} marked as expected`);
          else if (B?.kind === "issue") v(`Issue ${B.key} opened${d ? ` in ${d.name}` : ""} for ${te(g)}`);
          else {
            const $e = e.cases.find((Ze) => Ze.id === g), we = $e ? Y($e, D.get(g)) : "same";
            v(`${te(g)} ${we === "regression" ? "is a regression again" : we === "improved" ? "is improved again" : "is no longer marked as expected"}`);
          }
      }
  }, [l]);
  const ke = (h, g) => N((L) => {
    const B = new Map(L);
    return g ? B.set(h, g) : B.delete(h), B;
  }), Ue = async (h, g) => {
    if (u) {
      ke(h, g);
      try {
        await u(h, g);
      } catch {
        v(`Could not ${g === "expected" ? "mark" : "open an issue for"} ${te(h)}. Try again.`);
      } finally {
        ke(h, null);
      }
    }
  }, Ve = C.regressions.filter((h) => l[h]).length, ze = y === "done" || y === "stopped", We = (h) => ze && q !== "all" && !Fe.has(h), Ge = (h) => Le(h) && D.has(h.id), Z = y === "running", Je = Z ? "Stop run" : `${y === "idle" ? "Run" : y === "failed" ? "Try again" : "Run again"}, ${H} cases`, { candidate: U, baseline: V, judge: qe } = e;
  return /* @__PURE__ */ a("div", { className: [s.root, f].filter(Boolean).join(" "), "data-eval-suite-root": "", children: /* @__PURE__ */ r("section", { className: s.card, "aria-labelledby": `${S}-title`, "aria-busy": y === "running" || void 0, children: [
    /* @__PURE__ */ r("header", { className: s.header, children: [
      /* @__PURE__ */ a("h2", { id: `${S}-title`, className: s.title, children: e.name }),
      /* @__PURE__ */ r("p", { className: s.subtitle, children: [
        /* @__PURE__ */ r("span", { children: [
          U.version,
          " against ",
          V.version
        ] }),
        /* @__PURE__ */ a("span", { className: s.subDot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ a("span", { children: G(H, "test case", "test cases") })
      ] }),
      c && /* @__PURE__ */ r(
        re,
        {
          size: "sm",
          variant: Z ? "secondary" : "primary",
          className: s.run,
          "aria-label": Je,
          loading: F,
          disabled: Z && !o,
          onClick: () => Z ? o?.() : void Oe(),
          children: [
            Z ? /* @__PURE__ */ a(ma, { "data-fill": "" }) : y === "idle" ? /* @__PURE__ */ a(ua, { "data-fill": "" }) : /* @__PURE__ */ a(Ce, {}),
            Z ? "Stop" : y === "idle" ? "Run" : y === "failed" ? "Try again" : "Run again"
          ]
        }
      ),
      /* @__PURE__ */ r("div", { className: s.meta, children: [
        /* @__PURE__ */ r("span", { className: s.metaItem, children: [
          /* @__PURE__ */ a("span", { className: s.metaKey, children: U.version }),
          /* @__PURE__ */ r("span", { className: s.chip, children: [
            /* @__PURE__ */ a(ee, { model: U.model, className: s.mark }),
            /* @__PURE__ */ a("span", { className: s.chipName, children: U.model.name }),
            /* @__PURE__ */ a("span", { className: s.chipVersion, children: U.version })
          ] })
        ] }),
        /* @__PURE__ */ a("span", { className: s.metaAgainst, children: "against" }),
        /* @__PURE__ */ r("span", { className: s.metaItem, children: [
          /* @__PURE__ */ a("span", { className: s.metaKey, children: V.version }),
          /* @__PURE__ */ r("span", { className: s.chip, children: [
            /* @__PURE__ */ a(ee, { model: V.model, className: s.mark }),
            /* @__PURE__ */ a("span", { className: s.chipName, children: V.model.name }),
            /* @__PURE__ */ a("span", { className: s.chipVersion, children: V.version })
          ] })
        ] }),
        /* @__PURE__ */ a("span", { className: s.metaDivider, "aria-hidden": "true" }),
        /* @__PURE__ */ r("span", { className: s.metaItem, children: [
          /* @__PURE__ */ a("span", { className: s.metaKey, "data-keep": "", children: "Judge" }),
          /* @__PURE__ */ r("span", { className: s.chip, children: [
            /* @__PURE__ */ a(ee, { model: qe, className: s.mark }),
            /* @__PURE__ */ a("span", { className: s.chipName, children: qe.name })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: s.summary, children: [
      /* @__PURE__ */ a(
        An,
        {
          status: y,
          run: K,
          score: ne,
          baselineScore: ie,
          scored: D.size,
          total: H,
          baselineVersion: V.version
        }
      ),
      /* @__PURE__ */ a(Rn, { runs: t, version: U.version, current: y === "done" ? ne : null, baselineScore: ie }),
      /* @__PURE__ */ a(Dn, { status: y, run: K, costUsd: C.costUsd, seconds: n?.seconds ?? 0, estimate: e.estimate })
    ] }),
    /* @__PURE__ */ a(
      Pn,
      {
        categories: C.categories,
        tally: C.tally,
        regressions: C.regressions.length,
        status: y,
        run: K,
        results: D,
        inFlight: je,
        dimmed: We,
        selected: _,
        clickable: Ge,
        onOpen: Ke,
        baselineVersion: V.version,
        candidateVersion: U.version
      }
    ),
    /* @__PURE__ */ a(
      Jn,
      {
        uid: S,
        suite: e,
        status: y,
        filter: q,
        onFilter: He,
        counts: Ee,
        ids: le,
        results: D,
        open: _,
        onToggle: Pe,
        expanded: M,
        onExpanded: $,
        triage: l,
        busy: b,
        onTriage: u && Ue,
        onUndo: i,
        tracker: d,
        triaged: Ve
      }
    ),
    /* @__PURE__ */ a("p", { className: s.srOnly, role: "status", "aria-live": "polite", children: ce })
  ] }) });
}
export {
  rt as EvalSuite
};
