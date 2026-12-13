import "./eval-suite.css";
import "./pui-foundation.css";
import { jsx as t, jsxs as r, Fragment as W } from "react/jsx-runtime";
/* empty css                               */
import { useRef as R, useLayoutEffect as se, useEffect as te, useState as O, useMemo as q, Fragment as Xe, useId as Ye } from "react";
import { Button as re } from "./button.js";
import { SegmentedControl as Qe } from "./segmented-control.js";
import { isComposing as et } from "@ui-sdk/core";
import { r as tt } from "./chunks/keyboard-CWo-RCLL.js";
import { T as st } from "./chunks/text-shimmer-2YCom34d.js";
import { S as ge, T as he } from "./chunks/spring-D7E6BJgv.js";
import { u as pe } from "./chunks/use-reduced-motion-D6botKIT.js";
const X = (e, a) => a ? e / a * 100 : 0;
function Y(e, a) {
  return a ? e.baseline === "pass" && a.outcome !== "pass" ? "regression" : e.baseline !== "pass" && a.outcome === "pass" ? "improved" : "same" : "same";
}
function nt(e) {
  const a = [...e.categories ?? []];
  for (const n of e.cases) a.includes(n.category) || a.push(n.category);
  return a;
}
function Me(e, a) {
  const n = { passed: 0, failed: 0, errors: 0, scored: 0, total: e.length, baselinePassed: 0 };
  for (const l of e) {
    l.baseline === "pass" && n.baselinePassed++;
    const o = a.get(l.id);
    o && (n.scored++, o.outcome === "pass" ? n.passed++ : o.outcome === "fail" ? n.failed++ : n.errors++);
  }
  return n;
}
function at(e, a, n) {
  const l = new Map(e.cases.map((u) => [u.id, u])), i = { categories: nt(e).map((u) => {
    const c = e.cases.filter((d) => d.category === u);
    return { name: u, cases: c, tally: Me(c, a) };
  }), tally: Me(e.cases, a), regressions: [], improved: [], failed: [], costUsd: 0 };
  for (const u of n) {
    const c = l.get(u), d = a.get(u);
    if (!c || !d) continue;
    i.costUsd += d.costUsd ?? 0, d.outcome !== "pass" && i.failed.push(u);
    const m = Y(c, d);
    m === "regression" && i.regressions.push(u), m === "improved" && i.improved.push(u);
  }
  return i;
}
function ue(e, a) {
  return e === "failed" ? a.failed : e === "regressions" ? a.regressions : e === "improved" ? a.improved : a.categories.flatMap((n) => n.cases.map((l) => l.id));
}
const Ce = (e) => e.input !== void 0 || e.baselineOutput !== void 0 || e.expected !== void 0, P = (e) => (Math.round(e * 10) / 10).toFixed(1), Se = (e) => `$${e.toFixed(2)}`;
function rt(e) {
  const a = Math.max(0, Math.round(e));
  return a < 60 ? `${a}s` : `${Math.floor(a / 60)}m ${String(a % 60).padStart(2, "0")}s`;
}
function ot(e) {
  return e < 60 ? `About ${Math.round(e)}s` : `About ${Math.round(e / 60)} min`;
}
const G = (e, a, n) => `${e} ${e === 1 ? a : n}`, lt = { pass: "Pass", fail: "Fail", error: "Error" };
function ct(e, a) {
  return [`${e.label}${a ? " baseline" : ""}`, `${P(e.score)}%`, e.date].filter(Boolean).join(" · ");
}
function it(e) {
  const a = Math.min(...e) - 2, n = Math.max(...e) + 2;
  return (l) => (n - l) / (n - a || 1) * 100;
}
const dt = 0.3;
function ut(e, a) {
  const n = e.length, l = a.length, o = Array.from({ length: n + 1 }, () => new Uint16Array(l + 1));
  for (let m = n - 1; m >= 0; m--)
    for (let h = l - 1; h >= 0; h--) o[m][h] = e[m] === a[h] ? o[m + 1][h + 1] + 1 : Math.max(o[m + 1][h], o[m][h + 1]);
  const i = [], u = (m, h, y) => {
    let b = i[i.length - 1];
    (!b || b.same !== m) && i.push(b = { same: m, a: [], b: [] }), h !== null && b.a.push(h), y !== null && b.b.push(y);
  };
  let c = 0, d = 0;
  for (; c < n || d < l; )
    c < n && d < l && e[c] === a[d] ? u(!0, e[c++], a[d++]) : d >= l || c < n && o[c + 1][d] >= o[c][d + 1] ? u(!1, e[c++], null) : u(!1, null, a[d++]);
  return i;
}
function mt(e, a) {
  const n = e.split(/\s+/).filter(Boolean), l = a.split(/\s+/).filter(Boolean), o = ut(n, l);
  for (let d = 1; d < o.length - 1; d++) {
    const m = o[d];
    m.same && m.a.length < 2 && !o[d - 1].same && !o[d + 1].same && (m.same = !1);
  }
  const i = [];
  for (const d of o) {
    const m = i[i.length - 1];
    m && !m.same && !d.same ? (m.a.push(...d.a), m.b.push(...d.b)) : i.push({ same: d.same, a: [...d.a], b: [...d.b] });
  }
  if (i.reduce((d, m) => d + (m.same ? m.a.length : 0), 0) / Math.max(n.length, l.length, 1) < dt) return null;
  const c = (d, m) => i.filter((h) => h[d].length).map((h) => ({ kind: h.same ? "same" : m, text: h[d].join(" ") }));
  return { before: c("a", "del"), after: c("b", "ins") };
}
function H({ children: e, ...a }) {
  return /* @__PURE__ */ t("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...a, children: e });
}
const gt = (e) => /* @__PURE__ */ t(H, { ...e, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), ht = (e) => /* @__PURE__ */ t(H, { ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Be = (e) => /* @__PURE__ */ r(H, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), pt = (e) => /* @__PURE__ */ r(H, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "m5 12 7-7 7 7" }),
  /* @__PURE__ */ t("path", { d: "M12 19V5" })
] }), _t = (e) => /* @__PURE__ */ r(H, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M12 5v14" }),
  /* @__PURE__ */ t("path", { d: "m19 12-7 7-7-7" })
] }), De = (e) => /* @__PURE__ */ r(H, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M5 12h14" }),
  /* @__PURE__ */ t("path", { d: "m12 5 7 7-7 7" })
] }), Re = (e) => /* @__PURE__ */ t(H, { ...e, children: /* @__PURE__ */ t("path", { d: "m6 9 6 6 6-6" }) }), me = (e) => /* @__PURE__ */ t(H, { ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), ft = (e) => /* @__PURE__ */ r(H, { ...e, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), bt = {
  pass: "M3.4 6.3 5.2 8.1 8.7 4.2",
  fail: "M4 4l4 4M8 4 4 8",
  error: "M6 3.4v3.1M6 8.55v.05"
};
function _e({ outcome: e, className: a }) {
  return /* @__PURE__ */ t("svg", { className: a, viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("path", { d: bt[e] }) });
}
const vt = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z", Nt = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";
function Ie({ d: e, className: a, brand: n }) {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "", className: a, "data-brand": n, "aria-hidden": "true", children: /* @__PURE__ */ t("path", { d: e }) });
}
function ee({ model: e, className: a }) {
  return e.mark ? /* @__PURE__ */ t("span", { className: a, "aria-hidden": "true", children: e.mark }) : e.brand === "claude" ? /* @__PURE__ */ t(Ie, { d: Nt, className: a, brand: "claude" }) : e.brand === "openai" ? /* @__PURE__ */ t(Ie, { d: vt, className: a }) : null;
}
const yt = "_root_bg0tl_1", kt = "_srOnly_bg0tl_21", $t = "_card_bg0tl_33", wt = "_summary_bg0tl_57", xt = "_gridSection_bg0tl_58", Mt = "_cases_bg0tl_59", St = "_header_bg0tl_78", It = "_title_bg0tl_90", Tt = "_subtitle_bg0tl_103", Lt = "_subDot_bg0tl_115", Ct = "_run_bg0tl_120", Bt = "_meta_bg0tl_145", Dt = "_metaItem_bg0tl_157", Rt = "_metaKey_bg0tl_164", jt = "_chip_bg0tl_173", At = "_mark_bg0tl_187", Ft = "_chipName_bg0tl_203", Et = "_chipVersion_bg0tl_209", Ot = "_metaAgainst_bg0tl_214", Pt = "_metaDivider_bg0tl_219", Ht = "_spark_bg0tl_236", Kt = "_statLabel_bg0tl_241", Vt = "_scoring_bg0tl_251", zt = "_scoringCount_bg0tl_258", Ut = "_scoreLine_bg0tl_266", qt = "_scoreEmpty_bg0tl_275", Wt = "_score_bg0tl_266", Gt = "_count_bg0tl_291", Jt = "_scoreUnit_bg0tl_296", Zt = "_scoreDelta_bg0tl_302", Xt = "_catDelta_bg0tl_303", Yt = "_delta_bg0tl_321", Qt = "_deltaIcon_bg0tl_343", es = "_baselineLine_bg0tl_359", ts = "_ghostKey_bg0tl_368", ss = "_sparkReadout_bg0tl_382", ns = "_sparkPlot_bg0tl_391", as = "_sparkSvg_bg0tl_404", rs = "_sparkLine_bg0tl_413", os = "_sparkTail_bg0tl_419", ls = "_sparkSlot_bg0tl_438", cs = "_sparkDot_bg0tl_446", is = "_sparkAxis_bg0tl_485", ds = "_costStat_bg0tl_494", us = "_costValue_bg0tl_505", ms = "_rows_bg0tl_526", gs = "_catRow_bg0tl_531", hs = "_catLabel_bg0tl_541", ps = "_cells_bg0tl_550", _s = "_cell_bg0tl_550", fs = "_glyph_bg0tl_572", bs = "_mini_bg0tl_591", vs = "_catStats_bg0tl_641", Ns = "_bar_bg0tl_649", ys = "_barFill_bg0tl_656", ks = "_ghost_bg0tl_368", $s = "_catPct_bg0tl_687", ws = "_muted_bg0tl_693", xs = "_readout_bg0tl_697", Ms = "_legend_bg0tl_705", Ss = "_legendItem_bg0tl_719", Is = "_hoverLine_bg0tl_744", Ts = "_hoverTitle_bg0tl_760", Ls = "_hoverOutcomes_bg0tl_768", Cs = "_transArrow_bg0tl_776", Bs = "_casesBar_bg0tl_821", Ds = "_seg_bg0tl_830", Rs = "_segCount_bg0tl_834", js = "_casesNote_bg0tl_840", As = "_autoHeight_bg0tl_846", Fs = "_empty_bg0tl_850", Es = "_list_bg0tl_863", Os = "_item_bg0tl_870", Ps = "_rowButton_bg0tl_882", Hs = "_rowStatic_bg0tl_883", Ks = "_trans_bg0tl_776", Vs = "_rowTitle_bg0tl_929", zs = "_rowCategory_bg0tl_937", Us = "_rowTag_bg0tl_943", qs = "_trackerMark_bg0tl_956", Ws = "_chevron_bg0tl_963", Gs = "_chevronSpace_bg0tl_976", Js = "_more_bg0tl_980", Zs = "_moreIcon_bg0tl_1009", Xs = "_detailWrap_bg0tl_1022", Ys = "_detail_bg0tl_1022", Qs = "_defs_bg0tl_1032", en = "_def_bg0tl_1032", tn = "_quote_bg0tl_1051", sn = "_compare_bg0tl_1055", nn = "_pane_bg0tl_1063", an = "_paneHead_bg0tl_1071", rn = "_paneTitle_bg0tl_1082", on = "_paneModel_bg0tl_1091", ln = "_outcomeTag_bg0tl_1099", cn = "_paneBody_bg0tl_1131", dn = "_diffDel_bg0tl_1138", un = "_diffAdd_bg0tl_1139", mn = "_paneError_bg0tl_1157", gn = "_judge_bg0tl_1176", hn = "_judgeHead_bg0tl_1181", pn = "_judgeBody_bg0tl_1186", _n = "_judgeModel_bg0tl_1192", fn = "_judgeKey_bg0tl_1201", bn = "_judgeName_bg0tl_1205", vn = "_judgeLegend_bg0tl_1212", Nn = "_rubric_bg0tl_1222", yn = "_rubricRow_bg0tl_1230", kn = "_rubricName_bg0tl_1238", $n = "_rubricBar_bg0tl_1246", wn = "_rubricScore_bg0tl_1250", xn = "_rubricDelta_bg0tl_1256", Mn = "_rationale_bg0tl_1262", Sn = "_actions_bg0tl_1268", In = "_triageButton_bg0tl_1289", Tn = "_triaged_bg0tl_1295", Ln = "_triagedMain_bg0tl_1311", Cn = "_triagedIcon_bg0tl_1318", Bn = "_triagedText_bg0tl_1337", Dn = "_undo_bg0tl_1341", Rn = "_rowTagText_bg0tl_1485", s = {
  root: yt,
  srOnly: kt,
  card: $t,
  summary: wt,
  gridSection: xt,
  cases: Mt,
  header: St,
  title: It,
  subtitle: Tt,
  subDot: Lt,
  run: Ct,
  meta: Bt,
  metaItem: Dt,
  metaKey: Rt,
  chip: jt,
  mark: At,
  chipName: Ft,
  chipVersion: Et,
  metaAgainst: Ot,
  metaDivider: Pt,
  spark: Ht,
  statLabel: Kt,
  scoring: Vt,
  scoringCount: zt,
  scoreLine: Ut,
  scoreEmpty: qt,
  score: Wt,
  count: Gt,
  scoreUnit: Jt,
  scoreDelta: Zt,
  catDelta: Xt,
  delta: Yt,
  deltaIcon: Qt,
  baselineLine: es,
  ghostKey: ts,
  sparkReadout: ss,
  sparkPlot: ns,
  sparkSvg: as,
  sparkLine: rs,
  sparkTail: os,
  sparkSlot: ls,
  sparkDot: cs,
  sparkAxis: is,
  costStat: ds,
  costValue: us,
  rows: ms,
  catRow: gs,
  catLabel: hs,
  cells: ps,
  cell: _s,
  glyph: fs,
  mini: bs,
  catStats: vs,
  bar: Ns,
  barFill: ys,
  ghost: ks,
  catPct: $s,
  muted: ws,
  readout: xs,
  legend: Ms,
  legendItem: Ss,
  hoverLine: Is,
  hoverTitle: Ts,
  hoverOutcomes: Ls,
  transArrow: Cs,
  casesBar: Bs,
  seg: Ds,
  segCount: Rs,
  casesNote: js,
  autoHeight: As,
  empty: Fs,
  list: Es,
  item: Os,
  rowButton: Ps,
  rowStatic: Hs,
  trans: Ks,
  rowTitle: Vs,
  rowCategory: zs,
  rowTag: Us,
  trackerMark: qs,
  chevron: Ws,
  chevronSpace: Gs,
  more: Js,
  moreIcon: Zs,
  detailWrap: Xs,
  detail: Ys,
  defs: Qs,
  def: en,
  quote: tn,
  compare: sn,
  pane: nn,
  paneHead: an,
  paneTitle: rn,
  paneModel: on,
  outcomeTag: ln,
  paneBody: cn,
  diffDel: dn,
  diffAdd: un,
  paneError: mn,
  judge: gn,
  judgeHead: hn,
  judgeBody: pn,
  judgeModel: _n,
  judgeKey: fn,
  judgeName: bn,
  judgeLegend: vn,
  rubric: Nn,
  rubricRow: yn,
  rubricName: kn,
  rubricBar: $n,
  rubricScore: wn,
  rubricDelta: xn,
  rationale: Mn,
  actions: Sn,
  triageButton: In,
  triaged: Tn,
  triagedMain: Ln,
  triagedIcon: Cn,
  triagedText: Bn,
  undo: Dn,
  rowTagText: Rn
};
function fe({ value: e, format: a, run: n, step: l = 0.01 }) {
  const o = R(null), i = pe(), u = R(null);
  if (!u.current) {
    const c = new ge(e, { omega: 14, eps: l / 2 }), d = new he((m) => (c.step(m), o.current && (o.current.textContent = a(c.x)), !c.resting));
    u.current = { spring: c, ticker: d, run: n };
  }
  return se(() => {
    const c = u.current;
    if (i || c.run !== n) {
      c.run = n, c.ticker.stop(), c.spring.snap(e), o.current && (o.current.textContent = a(e));
      return;
    }
    c.spring.target = e, c.ticker.kick();
  }, [e, n, i]), te(() => () => u.current?.ticker.stop(), []), /* @__PURE__ */ r("span", { className: s.count, children: [
    /* @__PURE__ */ t("span", { className: s.srOnly, children: a(e) }),
    /* @__PURE__ */ t("span", { ref: o, "aria-hidden": "true", children: a(u.current.spring.x) })
  ] });
}
const J = (e) => Math.abs(e) < 0.05 ? "flat" : e > 0 ? "up" : "down";
function be({ value: e, suffix: a = "" }) {
  const n = J(e), l = e < 0 ? _t : pt;
  return /* @__PURE__ */ r("span", { className: s.delta, "data-dir": n, children: [
    n !== "flat" && /* @__PURE__ */ t(l, { className: s.deltaIcon }),
    /* @__PURE__ */ r("span", { children: [
      P(Math.abs(e)),
      a
    ] })
  ] });
}
const jn = (e, a) => J(e) === "flat" ? `level with ${a}` : `${e > 0 ? "up" : "down"} ${P(Math.abs(e))} points against ${a}`;
function An({ status: e, run: a, score: n, baselineScore: l, scored: o, total: i, baselineVersion: u }) {
  const c = n - l, d = e === "done";
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ t("div", { className: s.statLabel, children: e === "running" ? /* @__PURE__ */ r("span", { className: s.scoring, children: [
      /* @__PURE__ */ t(st, { reducedTone: "muted", children: "Scoring" }),
      /* @__PURE__ */ r("span", { className: s.scoringCount, children: [
        o,
        " of ",
        i
      ] })
    ] }) : /* @__PURE__ */ t("span", { children: e === "stopped" ? `Partial score, ${o} of ${i}` : "Score" }) }),
    /* @__PURE__ */ r("div", { className: s.scoreLine, children: [
      e === "idle" ? /* @__PURE__ */ t("span", { className: s.scoreEmpty, children: "Not run yet" }) : /* @__PURE__ */ r("span", { className: s.score, children: [
        /* @__PURE__ */ t(fe, { value: n, format: P, run: a, step: 0.1 }),
        /* @__PURE__ */ t("span", { className: s.scoreUnit, children: "%" })
      ] }),
      /* @__PURE__ */ r("span", { className: s.scoreDelta, "data-on": d || void 0, "aria-hidden": d ? void 0 : !0, children: [
        /* @__PURE__ */ t(be, { value: c, suffix: " pts" }),
        /* @__PURE__ */ t("span", { className: s.srOnly, children: jn(c, u) })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: s.baselineLine, children: [
      /* @__PURE__ */ t("span", { className: s.ghostKey, "aria-hidden": "true" }),
      /* @__PURE__ */ r("span", { children: [
        u,
        " scored ",
        P(l),
        "%"
      ] })
    ] })
  ] });
}
function Fn({ status: e, run: a, costUsd: n, seconds: l, estimate: o }) {
  const i = e === "idle";
  return /* @__PURE__ */ r("dl", { className: s.costStat, children: [
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ t("dt", { className: s.statLabel, children: "Cost" }),
      /* @__PURE__ */ t("dd", { className: s.costValue, "data-estimate": i || void 0, children: i ? o ? `About ${Se(o.costUsd)}` : "–" : /* @__PURE__ */ t(fe, { value: n, format: Se, run: a, step: 0.01 }) })
    ] }),
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ t("dt", { className: s.statLabel, children: "Time" }),
      /* @__PURE__ */ t("dd", { className: s.costValue, "data-estimate": i || void 0, children: i ? o ? ot(o.seconds) : "–" : rt(l) })
    ] })
  ] });
}
function En({ runs: e, version: a, current: n, baselineScore: l }) {
  const o = e.slice(-7), i = o.length + 1, u = n === null ? Math.max(0, o.length - 1) : o.length, [c, d] = O(null), [m, h] = O(null), y = m ?? c, b = y ?? u, I = n === null ? "flat" : J(n - l), w = it([...o.map((_) => _.score), ...n === null ? [] : [n]]), T = (_) => i > 1 ? _ / (i - 1) * 100 : 0, k = (_) => _ < o.length ? ct(o[_], _ === o.length - 1) : n === null ? `${a} · not run` : `${a} · ${P(n)}%`, x = o.map((_, f) => [T(f), w(_.score)]), M = x.map(([_, f], S) => `${S ? "L" : "M"}${_.toFixed(2)} ${f.toFixed(2)}`).join(" "), $ = x[x.length - 1], L = (_) => {
    if (et(_)) return;
    const f = _.key === "Escape" ? null : tt(_, b, 0, i - 1, 1, 5);
    f !== void 0 && (_.preventDefault(), h(null), d(f === null ? null : Math.min(i - 1, Math.max(0, f))));
  }, F = (_) => {
    const f = _.currentTarget.getBoundingClientRect(), S = u, E = Math.round((_.clientX - f.left) / f.width * (i - 1));
    h(Math.min(S, Math.max(0, E)));
  };
  return /* @__PURE__ */ r("div", { className: s.spark, children: [
    /* @__PURE__ */ r("div", { className: s.statLabel, children: [
      /* @__PURE__ */ r("span", { children: [
        "Last ",
        G(i, "run", "runs")
      ] }),
      /* @__PURE__ */ t("span", { className: s.sparkReadout, "aria-hidden": "true", children: k(b) })
    ] }),
    /* @__PURE__ */ r(
      "div",
      {
        className: s.sparkPlot,
        role: "slider",
        tabIndex: 0,
        "aria-label": "Run history",
        "aria-valuemin": 1,
        "aria-valuemax": i,
        "aria-valuenow": b + 1,
        "aria-valuetext": k(b),
        onKeyDown: L,
        onPointerMove: F,
        onPointerLeave: () => h(null),
        children: [
          /* @__PURE__ */ r("svg", { className: s.sparkSvg, viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ t("path", { className: s.sparkLine, d: M, vectorEffect: "non-scaling-stroke" }),
            n !== null && $ && /* @__PURE__ */ t(
              "path",
              {
                className: s.sparkTail,
                "data-tone": I,
                d: `M${$[0].toFixed(2)} ${$[1].toFixed(2)} L${T(o.length).toFixed(2)} ${w(n).toFixed(2)}`,
                vectorEffect: "non-scaling-stroke"
              }
            )
          ] }),
          n === null && /* @__PURE__ */ t("span", { className: s.sparkSlot, style: { left: `${T(o.length)}%` }, "aria-hidden": "true" }),
          x.map(([_, f], S) => /* @__PURE__ */ t(
            "span",
            {
              "aria-hidden": "true",
              className: s.sparkDot,
              "data-kind": S === o.length - 1 ? "baseline" : void 0,
              "data-active": y === S || void 0,
              style: { left: `${_}%`, top: `${f}%` }
            },
            o[S].id
          )),
          n !== null && /* @__PURE__ */ t(
            "span",
            {
              "aria-hidden": "true",
              className: s.sparkDot,
              "data-kind": "current",
              "data-tone": I,
              "data-active": y === o.length || void 0,
              style: { left: `${T(o.length)}%`, top: `${w(n)}%` }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ r("div", { className: s.sparkAxis, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { children: o[0]?.label }),
      /* @__PURE__ */ t("span", { children: a })
    ] })
  ] });
}
function Te({ segments: e }) {
  return /* @__PURE__ */ t(W, { children: e.map((a, n) => {
    const l = n === e.length - 1;
    if (a.kind === "same") return /* @__PURE__ */ t("span", { children: l ? a.text : `${a.text} ` }, n);
    const o = a.kind === "del" ? "del" : "ins";
    return /* @__PURE__ */ r(Xe, { children: [
      /* @__PURE__ */ t(o, { className: a.kind === "del" ? s.diffDel : s.diffAdd, children: a.text }),
      l ? null : " "
    ] }, n);
  }) });
}
function Le({ version: e, model: a, outcome: n, children: l }) {
  return /* @__PURE__ */ r("section", { className: s.pane, "aria-label": `${e} output`, children: [
    /* @__PURE__ */ r("header", { className: s.paneHead, children: [
      /* @__PURE__ */ r("span", { className: s.paneTitle, children: [
        /* @__PURE__ */ t(ee, { model: a, className: s.mark }),
        e,
        /* @__PURE__ */ t("span", { className: s.paneModel, children: a.name })
      ] }),
      n && /* @__PURE__ */ r("span", { className: s.outcomeTag, "data-outcome": n, children: [
        /* @__PURE__ */ t(_e, { outcome: n, className: s.glyph }),
        lt[n]
      ] })
    ] }),
    l
  ] });
}
function On({ name: e, score: a, base: n, candidate: l, baseline: o }) {
  const i = n === void 0 ? 0 : a - n;
  return /* @__PURE__ */ r("li", { className: s.rubricRow, children: [
    /* @__PURE__ */ t("span", { className: s.rubricName, children: e }),
    /* @__PURE__ */ r("span", { className: `${s.bar} ${s.rubricBar}`, "data-tone": n === void 0 ? void 0 : J(i), "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { className: s.barFill, style: { "--p": a / 5 } }),
      n !== void 0 && /* @__PURE__ */ t("span", { className: s.ghost, style: { "--b": n / 5 } })
    ] }),
    /* @__PURE__ */ r("span", { className: s.rubricScore, children: [
      /* @__PURE__ */ r("span", { className: s.srOnly, children: [
        l,
        " ",
        a,
        " of 5",
        n === void 0 ? "" : `, ${o} ${n}`
      ] }),
      /* @__PURE__ */ r("span", { "aria-hidden": "true", children: [
        a,
        /* @__PURE__ */ t("span", { className: s.muted, children: " / 5" })
      ] })
    ] }),
    /* @__PURE__ */ t("span", { className: s.rubricDelta, "aria-hidden": "true", children: n === void 0 ? null : i === 0 ? /* @__PURE__ */ t("span", { className: s.muted, children: "Same" }) : /* @__PURE__ */ t(be, { value: i }) })
  ] });
}
function Pn({ suite: e, evalCase: a, result: n, triage: l, busy: o, onTriage: i, onUndo: u, tracker: c }) {
  const { candidate: d, baseline: m, judge: h, rubric: y } = e, b = q(
    () => a.baselineOutput && n?.output ? mt(a.baselineOutput, n.output) : null,
    [a.baselineOutput, n?.output]
  ), I = n?.scores && n.scores.length > 0, w = R(null), T = R(l?.kind);
  se(() => {
    const x = T.current;
    if (T.current = l?.kind, x === l?.kind) return;
    const M = w.current, $ = document.activeElement;
    !M || $ && $ !== document.body && !M.contains($) || (l ? (M.querySelector("button") ?? M.querySelector("p"))?.focus() : !l && (x === "expected" || x === "issue") && M.querySelector("button")?.focus());
  }, [l?.kind]);
  let k = n?.rationale;
  return n ? n.outcome === "error" && !k && (k = "Not scored. The case errored before the judge could read a reply.") : k = "Scores appear once the case runs.", /* @__PURE__ */ r("div", { className: s.detail, children: [
    (a.input !== void 0 || a.expected !== void 0) && /* @__PURE__ */ r("dl", { className: s.defs, children: [
      a.input !== void 0 && /* @__PURE__ */ r("div", { className: s.def, children: [
        /* @__PURE__ */ t("dt", { children: "Input" }),
        /* @__PURE__ */ t("dd", { className: s.quote, children: a.input })
      ] }),
      a.expected !== void 0 && /* @__PURE__ */ r("div", { className: s.def, children: [
        /* @__PURE__ */ t("dt", { children: "Expected" }),
        /* @__PURE__ */ t("dd", { children: a.expected })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: s.compare, children: [
      /* @__PURE__ */ t(Le, { version: m.version, model: m.model, outcome: a.baseline, children: /* @__PURE__ */ t("p", { className: s.paneBody, children: b ? /* @__PURE__ */ t(Te, { segments: b.before }) : a.baselineOutput }) }),
      /* @__PURE__ */ t(Le, { version: d.version, model: d.model, outcome: n?.outcome, children: n ? n.outcome === "error" && n.error ? /* @__PURE__ */ r("p", { className: s.paneError, children: [
        /* @__PURE__ */ t(ft, {}),
        n.error
      ] }) : /* @__PURE__ */ t("p", { className: s.paneBody, children: b ? /* @__PURE__ */ t(Te, { segments: b.after }) : n.output }) : /* @__PURE__ */ t("p", { className: s.paneBody, children: /* @__PURE__ */ t("span", { className: s.muted, children: "Not run yet" }) }) })
    ] }),
    /* @__PURE__ */ r("section", { className: s.judge, "aria-label": `Judge, ${h.name}`, children: [
      /* @__PURE__ */ t("div", { className: s.judgeHead, "aria-hidden": "true", children: "Judge" }),
      /* @__PURE__ */ r("div", { className: s.judgeBody, children: [
        /* @__PURE__ */ r("p", { className: s.judgeModel, children: [
          /* @__PURE__ */ t("span", { className: s.judgeKey, children: "Judge" }),
          /* @__PURE__ */ t(ee, { model: h, className: s.mark }),
          /* @__PURE__ */ t("span", { className: s.judgeName, children: h.name }),
          I && a.baselineScores && /* @__PURE__ */ r("span", { className: s.judgeLegend, "aria-hidden": "true", children: [
            /* @__PURE__ */ t("span", { className: s.ghostKey }),
            m.version
          ] })
        ] }),
        I && /* @__PURE__ */ t("ul", { className: s.rubric, children: y.map(
          (x, M) => n.scores[M] === void 0 ? null : /* @__PURE__ */ t(On, { name: x, score: n.scores[M], base: a.baselineScores?.[M], candidate: d.version, baseline: m.version }, x)
        ) }),
        k && /* @__PURE__ */ t("p", { className: s.rationale, children: k })
      ] })
    ] }),
    (l || i) && /* @__PURE__ */ t("div", { ref: w, className: s.actions, children: l ? /* @__PURE__ */ r("p", { className: s.triaged, tabIndex: -1, children: [
      /* @__PURE__ */ r("span", { className: s.triagedMain, children: [
        /* @__PURE__ */ t("span", { className: s.triagedIcon, children: l.kind === "issue" && c?.mark ? /* @__PURE__ */ t("span", { className: s.trackerMark, children: c.mark }) : /* @__PURE__ */ t(me, {}) }),
        /* @__PURE__ */ t("span", { className: s.triagedText, children: l.kind === "expected" ? "Marked as expected. Later runs will not count it as a regression." : `${l.key} opened${c ? ` in ${c.name}` : ""}` })
      ] }),
      l.kind === "expected" && u && /* @__PURE__ */ r(re, { variant: "ghost", size: "sm", className: `${s.triageButton} ${s.undo}`, onClick: u, children: [
        /* @__PURE__ */ t(Be, {}),
        "Undo"
      ] })
    ] }) : /* @__PURE__ */ r(W, { children: [
      /* @__PURE__ */ r(re, { variant: "secondary", size: "sm", className: s.triageButton, disabled: o === "issue", loading: o === "expected", onClick: () => i?.("expected"), children: [
        /* @__PURE__ */ t(me, {}),
        "Mark as expected"
      ] }),
      /* @__PURE__ */ r(re, { variant: "secondary", size: "sm", className: s.triageButton, disabled: o === "expected", loading: o === "issue", onClick: () => i?.("issue"), children: [
        c?.mark && /* @__PURE__ */ t("span", { className: s.trackerMark, children: c.mark }),
        "Open issue"
      ] })
    ] }) })
  ] });
}
function A({ outcome: e, strong: a }) {
  return /* @__PURE__ */ t("span", { className: s.mini, "data-outcome": e, "data-strong": a || void 0, "aria-hidden": "true", children: e && /* @__PURE__ */ t(_e, { outcome: e, className: s.glyph }) });
}
const Hn = (e) => `${Math.round(e)}%`;
function Kn(e, a, n) {
  const l = e.tally;
  if (a === "idle") return `${e.name}: ${G(l.total, "case", "cases")}, not run. ${n} passed ${l.baselinePassed}.`;
  const o = `${l.passed} of ${l.total} passed, ${l.failed} failed, ${G(l.errors, "error", "errors")}`, i = X(l.passed, l.total);
  if (a === "done") {
    const u = i - X(l.baselinePassed, l.total), c = J(u) === "flat" ? `level with ${n}` : `${u > 0 ? "up" : "down"} ${P(Math.abs(u))} points against ${n}`;
    return `${e.name}: ${o}. ${Math.round(i)} percent, ${c}.`;
  }
  return `${e.name}: ${o}, ${l.total - l.scored} not scored yet. ${Math.round(i)} percent.`;
}
function Vn(e) {
  const { categories: a, tally: n, regressions: l, status: o, run: i, results: u, inFlight: c, dimmed: d, selected: m, clickable: h, onOpen: y, baselineVersion: b, candidateVersion: I } = e, [w, T] = O(null), [k, x] = O(!1), M = o === "done";
  return /* @__PURE__ */ r("div", { className: s.gridSection, children: [
    /* @__PURE__ */ t("div", { className: s.rows, "data-running": o === "running" || void 0, children: a.map(($) => {
      const L = $.tally, F = X(L.passed, L.total), _ = X(L.baselinePassed, L.total);
      return /* @__PURE__ */ r("div", { className: s.catRow, role: "img", "aria-label": Kn($, o, b), children: [
        /* @__PURE__ */ t("span", { className: s.catLabel, children: $.name }),
        /* @__PURE__ */ t(
          "span",
          {
            className: s.cells,
            style: { "--n": $.cases.length, "--half": Math.ceil($.cases.length / 2) },
            onPointerLeave: () => x(!1),
            children: $.cases.map((f) => {
              const S = u.get(f.id), E = h(f);
              return /* @__PURE__ */ t(
                "span",
                {
                  className: s.cell,
                  "data-case": f.id,
                  "data-outcome": S?.outcome,
                  "data-running": !S && c.has(f.id) || void 0,
                  "data-strong": Y(f, S) === "regression" || void 0,
                  "data-clickable": E || void 0,
                  "data-selected": m.has(f.id) || void 0,
                  "data-dim": d(f.id) || void 0,
                  onPointerEnter: () => {
                    T(f), x(!0);
                  },
                  onClick: E ? () => y(f.id) : void 0,
                  children: S && /* @__PURE__ */ t(_e, { outcome: S.outcome, className: s.glyph }, `${i}-${S.outcome}`)
                },
                f.id
              );
            })
          }
        ),
        /* @__PURE__ */ r("span", { className: s.catStats, children: [
          /* @__PURE__ */ r("span", { className: s.bar, "aria-hidden": "true", "data-tone": M ? J(F - _) : void 0, children: [
            /* @__PURE__ */ t("span", { className: s.barFill, style: { "--p": L.passed / (L.total || 1) } }),
            /* @__PURE__ */ t("span", { className: s.ghost, style: { "--b": L.baselinePassed / (L.total || 1) } })
          ] }),
          /* @__PURE__ */ t("span", { className: s.catPct, children: o === "idle" ? /* @__PURE__ */ t("span", { className: s.muted, children: "–" }) : /* @__PURE__ */ t(fe, { value: F, format: Hn, run: i, step: 1 }) }),
          /* @__PURE__ */ t("span", { className: s.catDelta, "data-on": M || void 0, children: /* @__PURE__ */ t(be, { value: F - _ }) })
        ] })
      ] }, $.name);
    }) }),
    /* @__PURE__ */ r("div", { className: s.readout, "aria-hidden": "true", children: [
      /* @__PURE__ */ r("div", { className: s.legend, "data-hidden": k || void 0, children: [
        o === "idle" ? /* @__PURE__ */ r(W, { children: [
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ t(A, { outcome: "pass" }),
            "Pass"
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ t(A, { outcome: "fail" }),
            "Fail"
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ t(A, { outcome: "error" }),
            "Error"
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ t(A, { outcome: "fail", strong: !0 }),
            "Regression"
          ] })
        ] }) : /* @__PURE__ */ r(W, { children: [
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ t(A, { outcome: "pass" }),
            n.passed,
            " passed"
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ t(A, { outcome: "fail" }),
            n.failed,
            " failed"
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ t(A, { outcome: "error" }),
            G(n.errors, "error", "errors")
          ] }),
          /* @__PURE__ */ r("span", { className: s.legendItem, children: [
            /* @__PURE__ */ t(A, { outcome: "fail", strong: !0 }),
            G(l, "regression", "regressions")
          ] })
        ] }),
        /* @__PURE__ */ r("span", { className: s.legendItem, children: [
          /* @__PURE__ */ t("span", { className: s.ghostKey }),
          b
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: s.hoverLine, "data-hidden": !k || void 0, children: w && /* @__PURE__ */ r(W, { children: [
        /* @__PURE__ */ t("span", { className: s.hoverTitle, children: w.title }),
        /* @__PURE__ */ r("span", { className: s.hoverOutcomes, children: [
          /* @__PURE__ */ t(A, { outcome: w.baseline }),
          b,
          /* @__PURE__ */ t(De, { className: s.transArrow }),
          /* @__PURE__ */ t(A, { outcome: u.get(w.id)?.outcome, strong: Y(w, u.get(w.id)) === "regression" }),
          I
        ] })
      ] }) })
    ] })
  ] });
}
function je(e) {
  const a = R(e);
  return a.current = e, a;
}
const zn = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)", Un = "opacity 100ms ease-out";
function Ae(e, a = {}) {
  const n = R(null), l = pe(), o = je({ open: e, onClosed: a.onClosed }), i = R(null), u = (c, d) => {
    c.style.height = d ? "auto" : "0px", d || o.current.onClosed?.();
  };
  if (!i.current) {
    const c = new ge(0, { omega: 17.4, eps: 0.15 }), d = new he((m) => {
      const h = n.current;
      return h ? (o.current.open && (c.target = h.scrollHeight), c.step(m), c.resting ? (u(h, o.current.open), !1) : (h.style.height = `${Math.max(0, c.x)}px`, !0)) : !1;
    });
    i.current = { spring: c, ticker: d, mounted: !1 };
  }
  return se(() => {
    const c = n.current, d = i.current;
    if (!c) return;
    const m = !d.mounted;
    if (d.mounted = !0, m && !(e && a.appear) || l) {
      d.ticker.stop(), c.style.transition = "", c.style.opacity = e ? "1" : "0", d.spring.snap(e ? c.scrollHeight : 0), u(c, e);
      return;
    }
    d.ticker.running || (d.spring.x = m ? 0 : c.getBoundingClientRect().height), d.spring.target = e ? c.scrollHeight : 0, c.style.height = `${d.spring.x}px`, m && (c.style.opacity = "0", c.offsetHeight), c.style.transition = e ? zn : Un, c.style.opacity = e ? "1" : "0", d.ticker.kick();
  }, [e, l]), te(() => () => i.current?.ticker.stop(), []), n;
}
function qn(e, a) {
  const n = pe(), l = je(n);
  se(() => {
    const o = e.current, i = a.current;
    if (!o || !i) return;
    const u = () => Math.ceil(i.getBoundingClientRect().height - 0.01), c = new ge(u(), { omega: 17.4, eps: 0.15 });
    o.style.height = `${c.x}px`;
    const d = new he((h) => (c.step(h), o.style.height = `${c.x}px`, !c.resting)), m = new ResizeObserver(() => {
      const h = u();
      if (!(Math.abs(h - c.target) < 0.5)) {
        if (l.current) {
          c.snap(h), o.style.height = `${h}px`;
          return;
        }
        c.target = h, d.kick();
      }
    });
    return m.observe(i), () => {
      m.disconnect(), d.stop();
    };
  }, [e, a]);
}
const Wn = [
  { value: "all", label: "All" },
  { value: "failed", label: "Failed" },
  { value: "regressions", label: "Regressions" },
  { value: "improved", label: "Improved" }
], oe = 8;
function Gn({ open: e, children: a, ...n }) {
  const [l, o] = O(e), i = R(a);
  return e && (i.current = a), e && !l && o(!0), l ? /* @__PURE__ */ t(Jn, { open: e, onClosed: () => o(!1), ...n, children: i.current }) : null;
}
function Jn({ open: e, onClosed: a, children: n, ...l }) {
  const o = Ae(e, { appear: !0, onClosed: a });
  return /* @__PURE__ */ t("div", { ref: o, ...l, children: n });
}
function Zn({ appear: e, open: a, children: n }) {
  const l = Ae(!0, { appear: e });
  return /* @__PURE__ */ t("li", { ref: l, className: s.item, "data-open": a || void 0, children: n });
}
function Xn(e) {
  const { uid: a, suite: n, status: l, filter: o, onFilter: i, counts: u, ids: c, results: d, open: m, onToggle: h, expanded: y, onExpanded: b, triage: I, busy: w, onTriage: T, onUndo: k, tracker: x, triaged: M } = e, $ = `${a}-list`, L = R(null), F = R(null);
  qn(L, F);
  const _ = new Map(n.cases.map((v) => [v.id, v])), f = y ? c : c.slice(0, oe), S = l !== "idle", E = R(!0), Q = R(o);
  Q.current !== o && (Q.current = o, E.current = !0), te(() => {
    E.current = !1;
  });
  const le = !S && o !== "all" ? `Run the suite to compare every case with ${n.baseline.version}.` : "None so far.";
  return /* @__PURE__ */ r("div", { className: s.cases, children: [
    /* @__PURE__ */ r("div", { className: s.casesBar, children: [
      /* @__PURE__ */ t(
        Qe,
        {
          label: "Filter cases",
          size: "sm",
          className: s.seg,
          options: Wn.map((v) => ({ ...v, accessory: u[v.value] > 0 ? /* @__PURE__ */ t("span", { className: s.segCount, children: u[v.value] }) : void 0 })),
          value: o,
          onValueChange: i
        }
      ),
      l === "done" && o === "regressions" && u.regressions > 0 && /* @__PURE__ */ r("span", { className: s.casesNote, children: [
        M,
        " of ",
        u.regressions,
        " triaged"
      ] })
    ] }),
    /* @__PURE__ */ t("div", { ref: L, className: s.autoHeight, children: /* @__PURE__ */ t("div", { ref: F, children: /* @__PURE__ */ r("div", { id: $, children: [
      f.length === 0 ? /* @__PURE__ */ t("p", { className: s.empty, children: le }, `${o}-${S}`) : /* @__PURE__ */ t("ul", { className: s.list, children: f.map((v) => {
        const N = _.get(v);
        return /* @__PURE__ */ t(Zn, { appear: !E.current && l === "running", open: m.has(v), children: /* @__PURE__ */ t(
          Yn,
          {
            uid: a,
            suite: n,
            evalCase: N,
            result: d.get(v),
            open: m.has(v),
            onToggle: () => h(v),
            triage: I[v],
            busy: w.get(v),
            onTriage: T && ((V) => T(v, V)),
            onUndo: k && (() => k(v)),
            tracker: x
          }
        ) }, v);
      }) }, o),
      c.length > oe && /* @__PURE__ */ r("button", { type: "button", className: s.more, "aria-controls": $, onClick: () => b(!y), children: [
        y ? "Show fewer" : `Show ${c.length - oe} more`,
        /* @__PURE__ */ t(Re, { className: s.moreIcon, "data-flip": y || void 0 })
      ] })
    ] }) }) })
  ] });
}
function Yn({ uid: e, suite: a, evalCase: n, result: l, open: o, onToggle: i, triage: u, busy: c, onTriage: d, onUndo: m, tracker: h }) {
  const y = `${e}-row-${n.id}`, b = Y(n, l), I = u?.kind === "expected" ? "Expected" : u?.kind === "issue" ? u.key : null, w = `. ${n.category}. ${a.baseline.version} ${n.baseline}, ${a.candidate.version} ${l ? l.outcome : "not run"}` + (b === "same" ? "" : `, ${b}`) + (u?.kind === "expected" ? ". Marked as expected" : u?.kind === "issue" ? `. Issue ${u.key}` : ""), T = /* @__PURE__ */ r(W, { children: [
    /* @__PURE__ */ r("span", { className: s.trans, "aria-hidden": "true", children: [
      /* @__PURE__ */ t(A, { outcome: n.baseline }),
      /* @__PURE__ */ t(De, { className: s.transArrow }),
      /* @__PURE__ */ t(A, { outcome: l?.outcome, strong: b === "regression" })
    ] }),
    /* @__PURE__ */ r("span", { className: s.rowTitle, children: [
      n.title,
      /* @__PURE__ */ t("span", { className: s.srOnly, children: w })
    ] }),
    I && /* @__PURE__ */ r("span", { className: s.rowTag, "aria-hidden": "true", children: [
      u?.kind === "issue" && h?.mark ? /* @__PURE__ */ t("span", { className: s.trackerMark, children: h.mark }) : /* @__PURE__ */ t(me, {}),
      /* @__PURE__ */ t("span", { className: s.rowTagText, children: I })
    ] }),
    /* @__PURE__ */ t("span", { className: s.rowCategory, "aria-hidden": "true", children: n.category })
  ] });
  return Ce(n) ? /* @__PURE__ */ r(W, { children: [
    /* @__PURE__ */ r("button", { type: "button", id: y, className: s.rowButton, "aria-expanded": o, "aria-controls": `${y}-panel`, onClick: i, children: [
      T,
      /* @__PURE__ */ t(Re, { className: s.chevron })
    ] }),
    /* @__PURE__ */ t(Gn, { open: o, id: `${y}-panel`, role: "region", "aria-labelledby": y, className: s.detailWrap, children: /* @__PURE__ */ t(Pn, { suite: a, evalCase: n, result: l, triage: u, busy: c, onTriage: d, onUndo: m, tracker: h }) })
  ] }) : /* @__PURE__ */ r("div", { id: y, className: s.rowStatic, children: [
    T,
    /* @__PURE__ */ t("span", { className: s.chevronSpace, "aria-hidden": "true" })
  ] });
}
const Qn = {};
function da({
  suite: e,
  runs: a,
  run: n,
  onRun: l,
  onStop: o,
  triage: i = Qn,
  onTriage: u,
  onUndoTriage: c,
  tracker: d,
  filter: m,
  defaultFilter: h = "regressions",
  onFilterChange: y,
  className: b
}) {
  const I = Ye(), [w, T] = O(h), k = m ?? w, x = (g) => {
    m === void 0 && T(g), g !== k && y?.(g);
  }, [M, $] = O(!1), [L, F] = O(null), _ = q(() => new Set(L ? [L] : []), [L]), [f, S] = O(/* @__PURE__ */ new Map()), [E, Q] = O(!1), [le, v] = O(""), N = n?.status ?? "idle", V = n?.id ?? "", { results: j, order: ve } = q(() => {
    const g = /* @__PURE__ */ new Map(), p = [];
    for (const C of n?.results ?? [])
      g.has(C.caseId) || p.push(C.caseId), g.set(C.caseId, C);
    return { results: g, order: p };
  }, [n?.results]), Fe = q(
    () => new Set(N === "running" ? (n?.inFlight ?? []).filter((g) => !j.has(g)) : []),
    [N, n?.inFlight, j]
  ), B = q(() => at(e, j, ve), [e, j, ve]), K = e.cases.length, ne = X(B.tally.passed, K), ce = X(B.tally.baselinePassed, K), ie = q(() => ue(k, B), [k, e, B]), Ee = q(() => new Set(ie), [ie]), Oe = {
    all: K,
    failed: B.failed.length,
    regressions: B.regressions.length,
    improved: B.improved.length
  }, Ne = R(`${V}|${N}`);
  te(() => {
    const g = `${V}|${N}`;
    if (Ne.current !== g) {
      if (Ne.current = g, N === "running") v(`Running ${K} cases`);
      else if (N === "stopped") v(`Run stopped after ${j.size} of ${K} cases`);
      else if (N === "failed") v(`Run failed${n?.error ? `: ${n.error}` : ""}. Try again.`);
      else if (N === "done") {
        const p = ne - ce, C = J(p) === "flat" ? `level with ${e.baseline.version}` : `${p > 0 ? "up" : "down"} ${P(Math.abs(p))} points against ${e.baseline.version}`;
        v(
          `Run finished. Score ${P(ne)} percent, ${C}. ${G(B.regressions.length, "regression", "regressions")}, ${B.improved.length} improved.`
        );
      }
    }
  });
  const Pe = async () => {
    if (!(!l || E)) {
      Q(!0);
      try {
        await l();
      } catch (g) {
        v(`The run could not start${g instanceof Error && g.message ? `: ${g.message}` : ""}.`);
      } finally {
        Q(!1);
      }
    }
  }, He = (g) => F((p) => p === g ? null : g), Ke = (g) => {
    x(g), $(!1);
  }, de = R(null), Ve = (g) => {
    const p = e.cases.find((D) => D.id === g);
    if (!p) return;
    let C = k;
    if (!ue(C, B).includes(g)) {
      const D = Y(p, j.get(g));
      C = D === "regression" ? "regressions" : D === "improved" ? "improved" : j.get(g)?.outcome !== "pass" ? "failed" : "all";
    }
    x(C), $(ue(C, B).indexOf(g) >= oe || C === k && M), F(g), de.current = g;
  };
  se(() => {
    const g = de.current;
    if (!g) return;
    de.current = null;
    const p = document.getElementById(`${I}-row-${g}`);
    p?.focus({ preventScroll: !0 }), p?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  const ae = (g) => e.cases.find((p) => p.id === g)?.title ?? g, ye = R(i);
  te(() => {
    const g = ye.current;
    if (ye.current = i, g !== i)
      for (const p of /* @__PURE__ */ new Set([...Object.keys(g), ...Object.keys(i)])) {
        const C = g[p], D = i[p];
        if (!(C?.kind === D?.kind && (D?.kind !== "issue" || C.key === D.key)))
          if (D?.kind === "expected") v(`${ae(p)} marked as expected`);
          else if (D?.kind === "issue") v(`Issue ${D.key} opened${d ? ` in ${d.name}` : ""} for ${ae(p)}`);
          else {
            const we = e.cases.find((Ze) => Ze.id === p), xe = we ? Y(we, j.get(p)) : "same";
            v(`${ae(p)} ${xe === "regression" ? "is a regression again" : xe === "improved" ? "is improved again" : "is no longer marked as expected"}`);
          }
      }
  }, [i]);
  const ke = (g, p) => S((C) => {
    const D = new Map(C);
    return p ? D.set(g, p) : D.delete(g), D;
  }), ze = async (g, p) => {
    if (u) {
      ke(g, p);
      try {
        await u(g, p);
      } catch {
        v(`Could not ${p === "expected" ? "mark" : "open an issue for"} ${ae(g)}. Try again.`);
      } finally {
        ke(g, null);
      }
    }
  }, Ue = B.regressions.filter((g) => i[g]).length, qe = N === "done" || N === "stopped", We = (g) => qe && k !== "all" && !Ee.has(g), Ge = (g) => Ce(g) && j.has(g.id), Z = N === "running", Je = Z ? "Stop run" : `${N === "idle" ? "Run" : N === "failed" ? "Try again" : "Run again"}, ${K} cases`, { candidate: z, baseline: U, judge: $e } = e;
  return /* @__PURE__ */ t("div", { className: [s.root, b].filter(Boolean).join(" "), "data-eval-suite-root": "", children: /* @__PURE__ */ r("section", { className: s.card, "aria-labelledby": `${I}-title`, "aria-busy": N === "running" || void 0, children: [
    /* @__PURE__ */ r("header", { className: s.header, children: [
      /* @__PURE__ */ t("h2", { id: `${I}-title`, className: s.title, children: e.name }),
      /* @__PURE__ */ r("p", { className: s.subtitle, children: [
        /* @__PURE__ */ r("span", { children: [
          z.version,
          " against ",
          U.version
        ] }),
        /* @__PURE__ */ t("span", { className: s.subDot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ t("span", { children: G(K, "test case", "test cases") })
      ] }),
      l && /* @__PURE__ */ r(
        re,
        {
          size: "sm",
          variant: Z ? "secondary" : "primary",
          className: s.run,
          "aria-label": Je,
          loading: E,
          disabled: Z && !o,
          onClick: () => Z ? o?.() : void Pe(),
          children: [
            Z ? /* @__PURE__ */ t(ht, { "data-fill": "" }) : N === "idle" ? /* @__PURE__ */ t(gt, { "data-fill": "" }) : /* @__PURE__ */ t(Be, {}),
            Z ? "Stop" : N === "idle" ? "Run" : N === "failed" ? "Try again" : "Run again"
          ]
        }
      ),
      /* @__PURE__ */ r("div", { className: s.meta, children: [
        /* @__PURE__ */ r("span", { className: s.metaItem, children: [
          /* @__PURE__ */ t("span", { className: s.metaKey, children: z.version }),
          /* @__PURE__ */ r("span", { className: s.chip, children: [
            /* @__PURE__ */ t(ee, { model: z.model, className: s.mark }),
            /* @__PURE__ */ t("span", { className: s.chipName, children: z.model.name }),
            /* @__PURE__ */ t("span", { className: s.chipVersion, children: z.version })
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: s.metaAgainst, children: "against" }),
        /* @__PURE__ */ r("span", { className: s.metaItem, children: [
          /* @__PURE__ */ t("span", { className: s.metaKey, children: U.version }),
          /* @__PURE__ */ r("span", { className: s.chip, children: [
            /* @__PURE__ */ t(ee, { model: U.model, className: s.mark }),
            /* @__PURE__ */ t("span", { className: s.chipName, children: U.model.name }),
            /* @__PURE__ */ t("span", { className: s.chipVersion, children: U.version })
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: s.metaDivider, "aria-hidden": "true" }),
        /* @__PURE__ */ r("span", { className: s.metaItem, children: [
          /* @__PURE__ */ t("span", { className: s.metaKey, "data-keep": "", children: "Judge" }),
          /* @__PURE__ */ r("span", { className: s.chip, children: [
            /* @__PURE__ */ t(ee, { model: $e, className: s.mark }),
            /* @__PURE__ */ t("span", { className: s.chipName, children: $e.name })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: s.summary, children: [
      /* @__PURE__ */ t(
        An,
        {
          status: N,
          run: V,
          score: ne,
          baselineScore: ce,
          scored: j.size,
          total: K,
          baselineVersion: U.version
        }
      ),
      /* @__PURE__ */ t(En, { runs: a, version: z.version, current: N === "done" ? ne : null, baselineScore: ce }),
      /* @__PURE__ */ t(Fn, { status: N, run: V, costUsd: B.costUsd, seconds: n?.seconds ?? 0, estimate: e.estimate })
    ] }),
    /* @__PURE__ */ t(
      Vn,
      {
        categories: B.categories,
        tally: B.tally,
        regressions: B.regressions.length,
        status: N,
        run: V,
        results: j,
        inFlight: Fe,
        dimmed: We,
        selected: _,
        clickable: Ge,
        onOpen: Ve,
        baselineVersion: U.version,
        candidateVersion: z.version
      }
    ),
    /* @__PURE__ */ t(
      Xn,
      {
        uid: I,
        suite: e,
        status: N,
        filter: k,
        onFilter: Ke,
        counts: Oe,
        ids: ie,
        results: j,
        open: _,
        onToggle: He,
        expanded: M,
        onExpanded: $,
        triage: i,
        busy: f,
        onTriage: u && ze,
        onUndo: c,
        tracker: d,
        triaged: Ue
      }
    ),
    /* @__PURE__ */ t("p", { className: s.srOnly, role: "status", "aria-live": "polite", children: le })
  ] }) });
}
export {
  da as EvalSuite
};
