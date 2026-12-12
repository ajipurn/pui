import "./eval-suite.css";
import "./pui-foundation.css";
import { jsx as s, jsxs as r, Fragment as W } from "react/jsx-runtime";
/* empty css                               */
import { useRef as R, useLayoutEffect as ne, useEffect as se, useState as O, useMemo as q, Fragment as Xe, useId as Ye } from "react";
import { Button as re } from "./button.js";
import { SegmentedControl as Qe } from "./segmented-control.js";
import { isComposing as es } from "@ui-sdk/core";
import { r as ss } from "./chunks/keyboard-CWo-RCLL.js";
import { T as ns } from "./chunks/text-shimmer-2YCom34d.js";
import { S as ge, T as he } from "./chunks/spring-D7E6BJgv.js";
import { u as pe } from "./chunks/use-reduced-motion-D6botKIT.js";
const X = (e, a) => a ? e / a * 100 : 0;
function Y(e, a) {
  return a ? e.baseline === "pass" && a.outcome !== "pass" ? "regression" : e.baseline !== "pass" && a.outcome === "pass" ? "improved" : "same" : "same";
}
function ts(e) {
  const a = [...e.categories ?? []];
  for (const t of e.cases) a.includes(t.category) || a.push(t.category);
  return a;
}
function Me(e, a) {
  const t = { passed: 0, failed: 0, errors: 0, scored: 0, total: e.length, baselinePassed: 0 };
  for (const c of e) {
    c.baseline === "pass" && t.baselinePassed++;
    const o = a.get(c.id);
    o && (t.scored++, o.outcome === "pass" ? t.passed++ : o.outcome === "fail" ? t.failed++ : t.errors++);
  }
  return t;
}
function as(e, a, t) {
  const c = new Map(e.cases.map((u) => [u.id, u])), l = { categories: ts(e).map((u) => {
    const i = e.cases.filter((d) => d.category === u);
    return { name: u, cases: i, tally: Me(i, a) };
  }), tally: Me(e.cases, a), regressions: [], improved: [], failed: [], costUsd: 0 };
  for (const u of t) {
    const i = c.get(u), d = a.get(u);
    if (!i || !d) continue;
    l.costUsd += d.costUsd ?? 0, d.outcome !== "pass" && l.failed.push(u);
    const m = Y(i, d);
    m === "regression" && l.regressions.push(u), m === "improved" && l.improved.push(u);
  }
  return l;
}
function ue(e, a) {
  return e === "failed" ? a.failed : e === "regressions" ? a.regressions : e === "improved" ? a.improved : a.categories.flatMap((t) => t.cases.map((c) => c.id));
}
const Ce = (e) => e.input !== void 0 || e.baselineOutput !== void 0 || e.expected !== void 0, P = (e) => (Math.round(e * 10) / 10).toFixed(1), Se = (e) => `$${e.toFixed(2)}`;
function rs(e) {
  const a = Math.max(0, Math.round(e));
  return a < 60 ? `${a}s` : `${Math.floor(a / 60)}m ${String(a % 60).padStart(2, "0")}s`;
}
function os(e) {
  return e < 60 ? `About ${Math.round(e)}s` : `About ${Math.round(e / 60)} min`;
}
const G = (e, a, t) => `${e} ${e === 1 ? a : t}`, cs = { pass: "Pass", fail: "Fail", error: "Error" };
function is(e, a) {
  return [`${e.label}${a ? " baseline" : ""}`, `${P(e.score)}%`, e.date].filter(Boolean).join(" · ");
}
function ls(e) {
  const a = Math.min(...e) - 2, t = Math.max(...e) + 2;
  return (c) => (t - c) / (t - a || 1) * 100;
}
const ds = 0.3;
function us(e, a) {
  const t = e.length, c = a.length, o = Array.from({ length: t + 1 }, () => new Uint16Array(c + 1));
  for (let m = t - 1; m >= 0; m--)
    for (let h = c - 1; h >= 0; h--) o[m][h] = e[m] === a[h] ? o[m + 1][h + 1] + 1 : Math.max(o[m + 1][h], o[m][h + 1]);
  const l = [], u = (m, h, y) => {
    let k = l[l.length - 1];
    (!k || k.same !== m) && l.push(k = { same: m, a: [], b: [] }), h !== null && k.a.push(h), y !== null && k.b.push(y);
  };
  let i = 0, d = 0;
  for (; i < t || d < c; )
    i < t && d < c && e[i] === a[d] ? u(!0, e[i++], a[d++]) : d >= c || i < t && o[i + 1][d] >= o[i][d + 1] ? u(!1, e[i++], null) : u(!1, null, a[d++]);
  return l;
}
function ms(e, a) {
  const t = e.split(/\s+/).filter(Boolean), c = a.split(/\s+/).filter(Boolean), o = us(t, c);
  for (let d = 1; d < o.length - 1; d++) {
    const m = o[d];
    m.same && m.a.length < 2 && !o[d - 1].same && !o[d + 1].same && (m.same = !1);
  }
  const l = [];
  for (const d of o) {
    const m = l[l.length - 1];
    m && !m.same && !d.same ? (m.a.push(...d.a), m.b.push(...d.b)) : l.push({ same: d.same, a: [...d.a], b: [...d.b] });
  }
  if (l.reduce((d, m) => d + (m.same ? m.a.length : 0), 0) / Math.max(t.length, c.length, 1) < ds) return null;
  const i = (d, m) => l.filter((h) => h[d].length).map((h) => ({ kind: h.same ? "same" : m, text: h[d].join(" ") }));
  return { before: i("a", "del"), after: i("b", "ins") };
}
function H({ children: e, ...a }) {
  return /* @__PURE__ */ s("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...a, children: e });
}
const gs = (e) => /* @__PURE__ */ s(H, { ...e, children: /* @__PURE__ */ s("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), hs = (e) => /* @__PURE__ */ s(H, { ...e, children: /* @__PURE__ */ s("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Be = (e) => /* @__PURE__ */ r(H, { ...e, children: [
  /* @__PURE__ */ s("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ s("path", { d: "M3 3v5h5" })
] }), ps = (e) => /* @__PURE__ */ r(H, { ...e, children: [
  /* @__PURE__ */ s("path", { d: "m5 12 7-7 7 7" }),
  /* @__PURE__ */ s("path", { d: "M12 19V5" })
] }), _s = (e) => /* @__PURE__ */ r(H, { ...e, children: [
  /* @__PURE__ */ s("path", { d: "M12 5v14" }),
  /* @__PURE__ */ s("path", { d: "m19 12-7 7-7-7" })
] }), De = (e) => /* @__PURE__ */ r(H, { ...e, children: [
  /* @__PURE__ */ s("path", { d: "M5 12h14" }),
  /* @__PURE__ */ s("path", { d: "m12 5 7 7-7 7" })
] }), Re = (e) => /* @__PURE__ */ s(H, { ...e, children: /* @__PURE__ */ s("path", { d: "m6 9 6 6 6-6" }) }), me = (e) => /* @__PURE__ */ s(H, { ...e, children: /* @__PURE__ */ s("path", { d: "M20 6 9 17l-5-5" }) }), fs = (e) => /* @__PURE__ */ r(H, { ...e, children: [
  /* @__PURE__ */ s("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ s("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ s("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), ks = {
  pass: "M3.4 6.3 5.2 8.1 8.7 4.2",
  fail: "M4 4l4 4M8 4 4 8",
  error: "M6 3.4v3.1M6 8.55v.05"
};
function _e({ outcome: e, className: a }) {
  return /* @__PURE__ */ s("svg", { className: a, viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ s("path", { d: ks[e] }) });
}
const vs = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z", Ns = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";
function Ie({ d: e, className: a, brand: t }) {
  return /* @__PURE__ */ s("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "", className: a, "data-brand": t, "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: e }) });
}
function ee({ model: e, className: a }) {
  return e.mark ? /* @__PURE__ */ s("span", { className: a, "aria-hidden": "true", children: e.mark }) : e.brand === "claude" ? /* @__PURE__ */ s(Ie, { d: Ns, className: a, brand: "claude" }) : e.brand === "openai" ? /* @__PURE__ */ s(Ie, { d: vs, className: a }) : null;
}
const ys = "_root_1ge4k_1", bs = "_srOnly_1ge4k_28", $s = "_card_1ge4k_40", ws = "_summary_1ge4k_64", xs = "_gridSection_1ge4k_65", Ms = "_cases_1ge4k_66", Ss = "_header_1ge4k_85", Is = "_title_1ge4k_97", Ts = "_subtitle_1ge4k_110", Ls = "_subDot_1ge4k_122", Cs = "_run_1ge4k_127", Bs = "_meta_1ge4k_152", Ds = "_metaItem_1ge4k_164", Rs = "_metaKey_1ge4k_171", js = "_chip_1ge4k_180", As = "_mark_1ge4k_194", Fs = "_chipName_1ge4k_210", Es = "_chipVersion_1ge4k_216", Os = "_metaAgainst_1ge4k_221", Ps = "_metaDivider_1ge4k_226", Hs = "_spark_1ge4k_243", Ks = "_statLabel_1ge4k_248", Vs = "_scoring_1ge4k_258", zs = "_scoringCount_1ge4k_265", Us = "_scoreLine_1ge4k_273", qs = "_scoreEmpty_1ge4k_282", Ws = "_score_1ge4k_273", Gs = "_count_1ge4k_298", Js = "_scoreUnit_1ge4k_303", Zs = "_scoreDelta_1ge4k_309", Xs = "_catDelta_1ge4k_310", Ys = "_delta_1ge4k_328", Qs = "_deltaIcon_1ge4k_350", en = "_baselineLine_1ge4k_366", sn = "_ghostKey_1ge4k_375", nn = "_sparkReadout_1ge4k_389", tn = "_sparkPlot_1ge4k_398", an = "_sparkSvg_1ge4k_411", rn = "_sparkLine_1ge4k_420", on = "_sparkTail_1ge4k_426", cn = "_sparkSlot_1ge4k_445", ln = "_sparkDot_1ge4k_453", dn = "_sparkAxis_1ge4k_492", un = "_costStat_1ge4k_501", mn = "_costValue_1ge4k_512", gn = "_rows_1ge4k_533", hn = "_catRow_1ge4k_538", pn = "_catLabel_1ge4k_548", _n = "_cells_1ge4k_557", fn = "_cell_1ge4k_557", kn = "_glyph_1ge4k_579", vn = "_mini_1ge4k_598", Nn = "_catStats_1ge4k_648", yn = "_bar_1ge4k_656", bn = "_barFill_1ge4k_663", $n = "_ghost_1ge4k_375", wn = "_catPct_1ge4k_694", xn = "_muted_1ge4k_700", Mn = "_readout_1ge4k_704", Sn = "_legend_1ge4k_712", In = "_legendItem_1ge4k_726", Tn = "_hoverLine_1ge4k_751", Ln = "_hoverTitle_1ge4k_767", Cn = "_hoverOutcomes_1ge4k_775", Bn = "_transArrow_1ge4k_783", Dn = "_casesBar_1ge4k_828", Rn = "_seg_1ge4k_837", jn = "_segCount_1ge4k_841", An = "_casesNote_1ge4k_847", Fn = "_autoHeight_1ge4k_853", En = "_empty_1ge4k_857", On = "_list_1ge4k_870", Pn = "_item_1ge4k_877", Hn = "_rowButton_1ge4k_889", Kn = "_rowStatic_1ge4k_890", Vn = "_trans_1ge4k_783", zn = "_rowTitle_1ge4k_936", Un = "_rowCategory_1ge4k_944", qn = "_rowTag_1ge4k_950", Wn = "_trackerMark_1ge4k_963", Gn = "_chevron_1ge4k_970", Jn = "_chevronSpace_1ge4k_983", Zn = "_more_1ge4k_987", Xn = "_moreIcon_1ge4k_1016", Yn = "_detailWrap_1ge4k_1029", Qn = "_detail_1ge4k_1029", et = "_defs_1ge4k_1039", st = "_def_1ge4k_1039", nt = "_quote_1ge4k_1058", tt = "_compare_1ge4k_1062", at = "_pane_1ge4k_1070", rt = "_paneHead_1ge4k_1078", ot = "_paneTitle_1ge4k_1089", ct = "_paneModel_1ge4k_1098", it = "_outcomeTag_1ge4k_1106", lt = "_paneBody_1ge4k_1138", dt = "_diffDel_1ge4k_1145", ut = "_diffAdd_1ge4k_1146", mt = "_paneError_1ge4k_1164", gt = "_judge_1ge4k_1183", ht = "_judgeHead_1ge4k_1188", pt = "_judgeBody_1ge4k_1193", _t = "_judgeModel_1ge4k_1199", ft = "_judgeKey_1ge4k_1208", kt = "_judgeName_1ge4k_1212", vt = "_judgeLegend_1ge4k_1219", Nt = "_rubric_1ge4k_1229", yt = "_rubricRow_1ge4k_1237", bt = "_rubricName_1ge4k_1245", $t = "_rubricBar_1ge4k_1253", wt = "_rubricScore_1ge4k_1257", xt = "_rubricDelta_1ge4k_1263", Mt = "_rationale_1ge4k_1269", St = "_actions_1ge4k_1275", It = "_triageButton_1ge4k_1296", Tt = "_triaged_1ge4k_1302", Lt = "_triagedMain_1ge4k_1318", Ct = "_triagedIcon_1ge4k_1325", Bt = "_triagedText_1ge4k_1344", Dt = "_undo_1ge4k_1348", Rt = "_rowTagText_1ge4k_1492", n = {
  root: ys,
  srOnly: bs,
  card: $s,
  summary: ws,
  gridSection: xs,
  cases: Ms,
  header: Ss,
  title: Is,
  subtitle: Ts,
  subDot: Ls,
  run: Cs,
  meta: Bs,
  metaItem: Ds,
  metaKey: Rs,
  chip: js,
  mark: As,
  chipName: Fs,
  chipVersion: Es,
  metaAgainst: Os,
  metaDivider: Ps,
  spark: Hs,
  statLabel: Ks,
  scoring: Vs,
  scoringCount: zs,
  scoreLine: Us,
  scoreEmpty: qs,
  score: Ws,
  count: Gs,
  scoreUnit: Js,
  scoreDelta: Zs,
  catDelta: Xs,
  delta: Ys,
  deltaIcon: Qs,
  baselineLine: en,
  ghostKey: sn,
  sparkReadout: nn,
  sparkPlot: tn,
  sparkSvg: an,
  sparkLine: rn,
  sparkTail: on,
  sparkSlot: cn,
  sparkDot: ln,
  sparkAxis: dn,
  costStat: un,
  costValue: mn,
  rows: gn,
  catRow: hn,
  catLabel: pn,
  cells: _n,
  cell: fn,
  glyph: kn,
  mini: vn,
  catStats: Nn,
  bar: yn,
  barFill: bn,
  ghost: $n,
  catPct: wn,
  muted: xn,
  readout: Mn,
  legend: Sn,
  legendItem: In,
  hoverLine: Tn,
  hoverTitle: Ln,
  hoverOutcomes: Cn,
  transArrow: Bn,
  casesBar: Dn,
  seg: Rn,
  segCount: jn,
  casesNote: An,
  autoHeight: Fn,
  empty: En,
  list: On,
  item: Pn,
  rowButton: Hn,
  rowStatic: Kn,
  trans: Vn,
  rowTitle: zn,
  rowCategory: Un,
  rowTag: qn,
  trackerMark: Wn,
  chevron: Gn,
  chevronSpace: Jn,
  more: Zn,
  moreIcon: Xn,
  detailWrap: Yn,
  detail: Qn,
  defs: et,
  def: st,
  quote: nt,
  compare: tt,
  pane: at,
  paneHead: rt,
  paneTitle: ot,
  paneModel: ct,
  outcomeTag: it,
  paneBody: lt,
  diffDel: dt,
  diffAdd: ut,
  paneError: mt,
  judge: gt,
  judgeHead: ht,
  judgeBody: pt,
  judgeModel: _t,
  judgeKey: ft,
  judgeName: kt,
  judgeLegend: vt,
  rubric: Nt,
  rubricRow: yt,
  rubricName: bt,
  rubricBar: $t,
  rubricScore: wt,
  rubricDelta: xt,
  rationale: Mt,
  actions: St,
  triageButton: It,
  triaged: Tt,
  triagedMain: Lt,
  triagedIcon: Ct,
  triagedText: Bt,
  undo: Dt,
  rowTagText: Rt
};
function fe({ value: e, format: a, run: t, step: c = 0.01 }) {
  const o = R(null), l = pe(), u = R(null);
  if (!u.current) {
    const i = new ge(e, { omega: 14, eps: c / 2 }), d = new he((m) => (i.step(m), o.current && (o.current.textContent = a(i.x)), !i.resting));
    u.current = { spring: i, ticker: d, run: t };
  }
  return ne(() => {
    const i = u.current;
    if (l || i.run !== t) {
      i.run = t, i.ticker.stop(), i.spring.snap(e), o.current && (o.current.textContent = a(e));
      return;
    }
    i.spring.target = e, i.ticker.kick();
  }, [e, t, l]), se(() => () => u.current?.ticker.stop(), []), /* @__PURE__ */ r("span", { className: n.count, children: [
    /* @__PURE__ */ s("span", { className: n.srOnly, children: a(e) }),
    /* @__PURE__ */ s("span", { ref: o, "aria-hidden": "true", children: a(u.current.spring.x) })
  ] });
}
const J = (e) => Math.abs(e) < 0.05 ? "flat" : e > 0 ? "up" : "down";
function ke({ value: e, suffix: a = "" }) {
  const t = J(e), c = e < 0 ? _s : ps;
  return /* @__PURE__ */ r("span", { className: n.delta, "data-dir": t, children: [
    t !== "flat" && /* @__PURE__ */ s(c, { className: n.deltaIcon }),
    /* @__PURE__ */ r("span", { children: [
      P(Math.abs(e)),
      a
    ] })
  ] });
}
const jt = (e, a) => J(e) === "flat" ? `level with ${a}` : `${e > 0 ? "up" : "down"} ${P(Math.abs(e))} points against ${a}`;
function At({ status: e, run: a, score: t, baselineScore: c, scored: o, total: l, baselineVersion: u }) {
  const i = t - c, d = e === "done";
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ s("div", { className: n.statLabel, children: e === "running" ? /* @__PURE__ */ r("span", { className: n.scoring, children: [
      /* @__PURE__ */ s(ns, { reducedTone: "muted", children: "Scoring" }),
      /* @__PURE__ */ r("span", { className: n.scoringCount, children: [
        o,
        " of ",
        l
      ] })
    ] }) : /* @__PURE__ */ s("span", { children: e === "stopped" ? `Partial score, ${o} of ${l}` : "Score" }) }),
    /* @__PURE__ */ r("div", { className: n.scoreLine, children: [
      e === "idle" ? /* @__PURE__ */ s("span", { className: n.scoreEmpty, children: "Not run yet" }) : /* @__PURE__ */ r("span", { className: n.score, children: [
        /* @__PURE__ */ s(fe, { value: t, format: P, run: a, step: 0.1 }),
        /* @__PURE__ */ s("span", { className: n.scoreUnit, children: "%" })
      ] }),
      /* @__PURE__ */ r("span", { className: n.scoreDelta, "data-on": d || void 0, "aria-hidden": d ? void 0 : !0, children: [
        /* @__PURE__ */ s(ke, { value: i, suffix: " pts" }),
        /* @__PURE__ */ s("span", { className: n.srOnly, children: jt(i, u) })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: n.baselineLine, children: [
      /* @__PURE__ */ s("span", { className: n.ghostKey, "aria-hidden": "true" }),
      /* @__PURE__ */ r("span", { children: [
        u,
        " scored ",
        P(c),
        "%"
      ] })
    ] })
  ] });
}
function Ft({ status: e, run: a, costUsd: t, seconds: c, estimate: o }) {
  const l = e === "idle";
  return /* @__PURE__ */ r("dl", { className: n.costStat, children: [
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ s("dt", { className: n.statLabel, children: "Cost" }),
      /* @__PURE__ */ s("dd", { className: n.costValue, "data-estimate": l || void 0, children: l ? o ? `About ${Se(o.costUsd)}` : "–" : /* @__PURE__ */ s(fe, { value: t, format: Se, run: a, step: 0.01 }) })
    ] }),
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ s("dt", { className: n.statLabel, children: "Time" }),
      /* @__PURE__ */ s("dd", { className: n.costValue, "data-estimate": l || void 0, children: l ? o ? os(o.seconds) : "–" : rs(c) })
    ] })
  ] });
}
function Et({ runs: e, version: a, current: t, baselineScore: c }) {
  const o = e.slice(-7), l = o.length + 1, u = t === null ? Math.max(0, o.length - 1) : o.length, [i, d] = O(null), [m, h] = O(null), y = m ?? i, k = y ?? u, I = t === null ? "flat" : J(t - c), w = ls([...o.map((_) => _.score), ...t === null ? [] : [t]]), T = (_) => l > 1 ? _ / (l - 1) * 100 : 0, b = (_) => _ < o.length ? is(o[_], _ === o.length - 1) : t === null ? `${a} · not run` : `${a} · ${P(t)}%`, x = o.map((_, f) => [T(f), w(_.score)]), M = x.map(([_, f], S) => `${S ? "L" : "M"}${_.toFixed(2)} ${f.toFixed(2)}`).join(" "), $ = x[x.length - 1], L = (_) => {
    if (es(_)) return;
    const f = _.key === "Escape" ? null : ss(_, k, 0, l - 1, 1, 5);
    f !== void 0 && (_.preventDefault(), h(null), d(f === null ? null : Math.min(l - 1, Math.max(0, f))));
  }, F = (_) => {
    const f = _.currentTarget.getBoundingClientRect(), S = u, E = Math.round((_.clientX - f.left) / f.width * (l - 1));
    h(Math.min(S, Math.max(0, E)));
  };
  return /* @__PURE__ */ r("div", { className: n.spark, children: [
    /* @__PURE__ */ r("div", { className: n.statLabel, children: [
      /* @__PURE__ */ r("span", { children: [
        "Last ",
        G(l, "run", "runs")
      ] }),
      /* @__PURE__ */ s("span", { className: n.sparkReadout, "aria-hidden": "true", children: b(k) })
    ] }),
    /* @__PURE__ */ r(
      "div",
      {
        className: n.sparkPlot,
        role: "slider",
        tabIndex: 0,
        "aria-label": "Run history",
        "aria-valuemin": 1,
        "aria-valuemax": l,
        "aria-valuenow": k + 1,
        "aria-valuetext": b(k),
        onKeyDown: L,
        onPointerMove: F,
        onPointerLeave: () => h(null),
        children: [
          /* @__PURE__ */ r("svg", { className: n.sparkSvg, viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ s("path", { className: n.sparkLine, d: M, vectorEffect: "non-scaling-stroke" }),
            t !== null && $ && /* @__PURE__ */ s(
              "path",
              {
                className: n.sparkTail,
                "data-tone": I,
                d: `M${$[0].toFixed(2)} ${$[1].toFixed(2)} L${T(o.length).toFixed(2)} ${w(t).toFixed(2)}`,
                vectorEffect: "non-scaling-stroke"
              }
            )
          ] }),
          t === null && /* @__PURE__ */ s("span", { className: n.sparkSlot, style: { left: `${T(o.length)}%` }, "aria-hidden": "true" }),
          x.map(([_, f], S) => /* @__PURE__ */ s(
            "span",
            {
              "aria-hidden": "true",
              className: n.sparkDot,
              "data-kind": S === o.length - 1 ? "baseline" : void 0,
              "data-active": y === S || void 0,
              style: { left: `${_}%`, top: `${f}%` }
            },
            o[S].id
          )),
          t !== null && /* @__PURE__ */ s(
            "span",
            {
              "aria-hidden": "true",
              className: n.sparkDot,
              "data-kind": "current",
              "data-tone": I,
              "data-active": y === o.length || void 0,
              style: { left: `${T(o.length)}%`, top: `${w(t)}%` }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ r("div", { className: n.sparkAxis, "aria-hidden": "true", children: [
      /* @__PURE__ */ s("span", { children: o[0]?.label }),
      /* @__PURE__ */ s("span", { children: a })
    ] })
  ] });
}
function Te({ segments: e }) {
  return /* @__PURE__ */ s(W, { children: e.map((a, t) => {
    const c = t === e.length - 1;
    if (a.kind === "same") return /* @__PURE__ */ s("span", { children: c ? a.text : `${a.text} ` }, t);
    const o = a.kind === "del" ? "del" : "ins";
    return /* @__PURE__ */ r(Xe, { children: [
      /* @__PURE__ */ s(o, { className: a.kind === "del" ? n.diffDel : n.diffAdd, children: a.text }),
      c ? null : " "
    ] }, t);
  }) });
}
function Le({ version: e, model: a, outcome: t, children: c }) {
  return /* @__PURE__ */ r("section", { className: n.pane, "aria-label": `${e} output`, children: [
    /* @__PURE__ */ r("header", { className: n.paneHead, children: [
      /* @__PURE__ */ r("span", { className: n.paneTitle, children: [
        /* @__PURE__ */ s(ee, { model: a, className: n.mark }),
        e,
        /* @__PURE__ */ s("span", { className: n.paneModel, children: a.name })
      ] }),
      t && /* @__PURE__ */ r("span", { className: n.outcomeTag, "data-outcome": t, children: [
        /* @__PURE__ */ s(_e, { outcome: t, className: n.glyph }),
        cs[t]
      ] })
    ] }),
    c
  ] });
}
function Ot({ name: e, score: a, base: t, candidate: c, baseline: o }) {
  const l = t === void 0 ? 0 : a - t;
  return /* @__PURE__ */ r("li", { className: n.rubricRow, children: [
    /* @__PURE__ */ s("span", { className: n.rubricName, children: e }),
    /* @__PURE__ */ r("span", { className: `${n.bar} ${n.rubricBar}`, "data-tone": t === void 0 ? void 0 : J(l), "aria-hidden": "true", children: [
      /* @__PURE__ */ s("span", { className: n.barFill, style: { "--p": a / 5 } }),
      t !== void 0 && /* @__PURE__ */ s("span", { className: n.ghost, style: { "--b": t / 5 } })
    ] }),
    /* @__PURE__ */ r("span", { className: n.rubricScore, children: [
      /* @__PURE__ */ r("span", { className: n.srOnly, children: [
        c,
        " ",
        a,
        " of 5",
        t === void 0 ? "" : `, ${o} ${t}`
      ] }),
      /* @__PURE__ */ r("span", { "aria-hidden": "true", children: [
        a,
        /* @__PURE__ */ s("span", { className: n.muted, children: " / 5" })
      ] })
    ] }),
    /* @__PURE__ */ s("span", { className: n.rubricDelta, "aria-hidden": "true", children: t === void 0 ? null : l === 0 ? /* @__PURE__ */ s("span", { className: n.muted, children: "Same" }) : /* @__PURE__ */ s(ke, { value: l }) })
  ] });
}
function Pt({ suite: e, evalCase: a, result: t, triage: c, busy: o, onTriage: l, onUndo: u, tracker: i }) {
  const { candidate: d, baseline: m, judge: h, rubric: y } = e, k = q(
    () => a.baselineOutput && t?.output ? ms(a.baselineOutput, t.output) : null,
    [a.baselineOutput, t?.output]
  ), I = t?.scores && t.scores.length > 0, w = R(null), T = R(c?.kind);
  ne(() => {
    const x = T.current;
    if (T.current = c?.kind, x === c?.kind) return;
    const M = w.current, $ = document.activeElement;
    !M || $ && $ !== document.body && !M.contains($) || (c ? (M.querySelector("button") ?? M.querySelector("p"))?.focus() : !c && (x === "expected" || x === "issue") && M.querySelector("button")?.focus());
  }, [c?.kind]);
  let b = t?.rationale;
  return t ? t.outcome === "error" && !b && (b = "Not scored. The case errored before the judge could read a reply.") : b = "Scores appear once the case runs.", /* @__PURE__ */ r("div", { className: n.detail, children: [
    (a.input !== void 0 || a.expected !== void 0) && /* @__PURE__ */ r("dl", { className: n.defs, children: [
      a.input !== void 0 && /* @__PURE__ */ r("div", { className: n.def, children: [
        /* @__PURE__ */ s("dt", { children: "Input" }),
        /* @__PURE__ */ s("dd", { className: n.quote, children: a.input })
      ] }),
      a.expected !== void 0 && /* @__PURE__ */ r("div", { className: n.def, children: [
        /* @__PURE__ */ s("dt", { children: "Expected" }),
        /* @__PURE__ */ s("dd", { children: a.expected })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: n.compare, children: [
      /* @__PURE__ */ s(Le, { version: m.version, model: m.model, outcome: a.baseline, children: /* @__PURE__ */ s("p", { className: n.paneBody, children: k ? /* @__PURE__ */ s(Te, { segments: k.before }) : a.baselineOutput }) }),
      /* @__PURE__ */ s(Le, { version: d.version, model: d.model, outcome: t?.outcome, children: t ? t.outcome === "error" && t.error ? /* @__PURE__ */ r("p", { className: n.paneError, children: [
        /* @__PURE__ */ s(fs, {}),
        t.error
      ] }) : /* @__PURE__ */ s("p", { className: n.paneBody, children: k ? /* @__PURE__ */ s(Te, { segments: k.after }) : t.output }) : /* @__PURE__ */ s("p", { className: n.paneBody, children: /* @__PURE__ */ s("span", { className: n.muted, children: "Not run yet" }) }) })
    ] }),
    /* @__PURE__ */ r("section", { className: n.judge, "aria-label": `Judge, ${h.name}`, children: [
      /* @__PURE__ */ s("div", { className: n.judgeHead, "aria-hidden": "true", children: "Judge" }),
      /* @__PURE__ */ r("div", { className: n.judgeBody, children: [
        /* @__PURE__ */ r("p", { className: n.judgeModel, children: [
          /* @__PURE__ */ s("span", { className: n.judgeKey, children: "Judge" }),
          /* @__PURE__ */ s(ee, { model: h, className: n.mark }),
          /* @__PURE__ */ s("span", { className: n.judgeName, children: h.name }),
          I && a.baselineScores && /* @__PURE__ */ r("span", { className: n.judgeLegend, "aria-hidden": "true", children: [
            /* @__PURE__ */ s("span", { className: n.ghostKey }),
            m.version
          ] })
        ] }),
        I && /* @__PURE__ */ s("ul", { className: n.rubric, children: y.map(
          (x, M) => t.scores[M] === void 0 ? null : /* @__PURE__ */ s(Ot, { name: x, score: t.scores[M], base: a.baselineScores?.[M], candidate: d.version, baseline: m.version }, x)
        ) }),
        b && /* @__PURE__ */ s("p", { className: n.rationale, children: b })
      ] })
    ] }),
    (c || l) && /* @__PURE__ */ s("div", { ref: w, className: n.actions, children: c ? /* @__PURE__ */ r("p", { className: n.triaged, tabIndex: -1, children: [
      /* @__PURE__ */ r("span", { className: n.triagedMain, children: [
        /* @__PURE__ */ s("span", { className: n.triagedIcon, children: c.kind === "issue" && i?.mark ? /* @__PURE__ */ s("span", { className: n.trackerMark, children: i.mark }) : /* @__PURE__ */ s(me, {}) }),
        /* @__PURE__ */ s("span", { className: n.triagedText, children: c.kind === "expected" ? "Marked as expected. Later runs will not count it as a regression." : `${c.key} opened${i ? ` in ${i.name}` : ""}` })
      ] }),
      c.kind === "expected" && u && /* @__PURE__ */ r(re, { variant: "ghost", size: "sm", className: `${n.triageButton} ${n.undo}`, onClick: u, children: [
        /* @__PURE__ */ s(Be, {}),
        "Undo"
      ] })
    ] }) : /* @__PURE__ */ r(W, { children: [
      /* @__PURE__ */ r(re, { variant: "secondary", size: "sm", className: n.triageButton, disabled: o === "issue", loading: o === "expected", onClick: () => l?.("expected"), children: [
        /* @__PURE__ */ s(me, {}),
        "Mark as expected"
      ] }),
      /* @__PURE__ */ r(re, { variant: "secondary", size: "sm", className: n.triageButton, disabled: o === "expected", loading: o === "issue", onClick: () => l?.("issue"), children: [
        i?.mark && /* @__PURE__ */ s("span", { className: n.trackerMark, children: i.mark }),
        "Open issue"
      ] })
    ] }) })
  ] });
}
function A({ outcome: e, strong: a }) {
  return /* @__PURE__ */ s("span", { className: n.mini, "data-outcome": e, "data-strong": a || void 0, "aria-hidden": "true", children: e && /* @__PURE__ */ s(_e, { outcome: e, className: n.glyph }) });
}
const Ht = (e) => `${Math.round(e)}%`;
function Kt(e, a, t) {
  const c = e.tally;
  if (a === "idle") return `${e.name}: ${G(c.total, "case", "cases")}, not run. ${t} passed ${c.baselinePassed}.`;
  const o = `${c.passed} of ${c.total} passed, ${c.failed} failed, ${G(c.errors, "error", "errors")}`, l = X(c.passed, c.total);
  if (a === "done") {
    const u = l - X(c.baselinePassed, c.total), i = J(u) === "flat" ? `level with ${t}` : `${u > 0 ? "up" : "down"} ${P(Math.abs(u))} points against ${t}`;
    return `${e.name}: ${o}. ${Math.round(l)} percent, ${i}.`;
  }
  return `${e.name}: ${o}, ${c.total - c.scored} not scored yet. ${Math.round(l)} percent.`;
}
function Vt(e) {
  const { categories: a, tally: t, regressions: c, status: o, run: l, results: u, inFlight: i, dimmed: d, selected: m, clickable: h, onOpen: y, baselineVersion: k, candidateVersion: I } = e, [w, T] = O(null), [b, x] = O(!1), M = o === "done";
  return /* @__PURE__ */ r("div", { className: n.gridSection, children: [
    /* @__PURE__ */ s("div", { className: n.rows, "data-running": o === "running" || void 0, children: a.map(($) => {
      const L = $.tally, F = X(L.passed, L.total), _ = X(L.baselinePassed, L.total);
      return /* @__PURE__ */ r("div", { className: n.catRow, role: "img", "aria-label": Kt($, o, k), children: [
        /* @__PURE__ */ s("span", { className: n.catLabel, children: $.name }),
        /* @__PURE__ */ s(
          "span",
          {
            className: n.cells,
            style: { "--n": $.cases.length, "--half": Math.ceil($.cases.length / 2) },
            onPointerLeave: () => x(!1),
            children: $.cases.map((f) => {
              const S = u.get(f.id), E = h(f);
              return /* @__PURE__ */ s(
                "span",
                {
                  className: n.cell,
                  "data-case": f.id,
                  "data-outcome": S?.outcome,
                  "data-running": !S && i.has(f.id) || void 0,
                  "data-strong": Y(f, S) === "regression" || void 0,
                  "data-clickable": E || void 0,
                  "data-selected": m.has(f.id) || void 0,
                  "data-dim": d(f.id) || void 0,
                  onPointerEnter: () => {
                    T(f), x(!0);
                  },
                  onClick: E ? () => y(f.id) : void 0,
                  children: S && /* @__PURE__ */ s(_e, { outcome: S.outcome, className: n.glyph }, `${l}-${S.outcome}`)
                },
                f.id
              );
            })
          }
        ),
        /* @__PURE__ */ r("span", { className: n.catStats, children: [
          /* @__PURE__ */ r("span", { className: n.bar, "aria-hidden": "true", "data-tone": M ? J(F - _) : void 0, children: [
            /* @__PURE__ */ s("span", { className: n.barFill, style: { "--p": L.passed / (L.total || 1) } }),
            /* @__PURE__ */ s("span", { className: n.ghost, style: { "--b": L.baselinePassed / (L.total || 1) } })
          ] }),
          /* @__PURE__ */ s("span", { className: n.catPct, children: o === "idle" ? /* @__PURE__ */ s("span", { className: n.muted, children: "–" }) : /* @__PURE__ */ s(fe, { value: F, format: Ht, run: l, step: 1 }) }),
          /* @__PURE__ */ s("span", { className: n.catDelta, "data-on": M || void 0, children: /* @__PURE__ */ s(ke, { value: F - _ }) })
        ] })
      ] }, $.name);
    }) }),
    /* @__PURE__ */ r("div", { className: n.readout, "aria-hidden": "true", children: [
      /* @__PURE__ */ r("div", { className: n.legend, "data-hidden": b || void 0, children: [
        o === "idle" ? /* @__PURE__ */ r(W, { children: [
          /* @__PURE__ */ r("span", { className: n.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "pass" }),
            "Pass"
          ] }),
          /* @__PURE__ */ r("span", { className: n.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "fail" }),
            "Fail"
          ] }),
          /* @__PURE__ */ r("span", { className: n.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "error" }),
            "Error"
          ] }),
          /* @__PURE__ */ r("span", { className: n.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "fail", strong: !0 }),
            "Regression"
          ] })
        ] }) : /* @__PURE__ */ r(W, { children: [
          /* @__PURE__ */ r("span", { className: n.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "pass" }),
            t.passed,
            " passed"
          ] }),
          /* @__PURE__ */ r("span", { className: n.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "fail" }),
            t.failed,
            " failed"
          ] }),
          /* @__PURE__ */ r("span", { className: n.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "error" }),
            G(t.errors, "error", "errors")
          ] }),
          /* @__PURE__ */ r("span", { className: n.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "fail", strong: !0 }),
            G(c, "regression", "regressions")
          ] })
        ] }),
        /* @__PURE__ */ r("span", { className: n.legendItem, children: [
          /* @__PURE__ */ s("span", { className: n.ghostKey }),
          k
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: n.hoverLine, "data-hidden": !b || void 0, children: w && /* @__PURE__ */ r(W, { children: [
        /* @__PURE__ */ s("span", { className: n.hoverTitle, children: w.title }),
        /* @__PURE__ */ r("span", { className: n.hoverOutcomes, children: [
          /* @__PURE__ */ s(A, { outcome: w.baseline }),
          k,
          /* @__PURE__ */ s(De, { className: n.transArrow }),
          /* @__PURE__ */ s(A, { outcome: u.get(w.id)?.outcome, strong: Y(w, u.get(w.id)) === "regression" }),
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
const zt = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)", Ut = "opacity 100ms ease-out";
function Ae(e, a = {}) {
  const t = R(null), c = pe(), o = je({ open: e, onClosed: a.onClosed }), l = R(null), u = (i, d) => {
    i.style.height = d ? "auto" : "0px", d || o.current.onClosed?.();
  };
  if (!l.current) {
    const i = new ge(0, { omega: 17.4, eps: 0.15 }), d = new he((m) => {
      const h = t.current;
      return h ? (o.current.open && (i.target = h.scrollHeight), i.step(m), i.resting ? (u(h, o.current.open), !1) : (h.style.height = `${Math.max(0, i.x)}px`, !0)) : !1;
    });
    l.current = { spring: i, ticker: d, mounted: !1 };
  }
  return ne(() => {
    const i = t.current, d = l.current;
    if (!i) return;
    const m = !d.mounted;
    if (d.mounted = !0, m && !(e && a.appear) || c) {
      d.ticker.stop(), i.style.transition = "", i.style.opacity = e ? "1" : "0", d.spring.snap(e ? i.scrollHeight : 0), u(i, e);
      return;
    }
    d.ticker.running || (d.spring.x = m ? 0 : i.getBoundingClientRect().height), d.spring.target = e ? i.scrollHeight : 0, i.style.height = `${d.spring.x}px`, m && (i.style.opacity = "0", i.offsetHeight), i.style.transition = e ? zt : Ut, i.style.opacity = e ? "1" : "0", d.ticker.kick();
  }, [e, c]), se(() => () => l.current?.ticker.stop(), []), t;
}
function qt(e, a) {
  const t = pe(), c = je(t);
  ne(() => {
    const o = e.current, l = a.current;
    if (!o || !l) return;
    const u = () => Math.ceil(l.getBoundingClientRect().height - 0.01), i = new ge(u(), { omega: 17.4, eps: 0.15 });
    o.style.height = `${i.x}px`;
    const d = new he((h) => (i.step(h), o.style.height = `${i.x}px`, !i.resting)), m = new ResizeObserver(() => {
      const h = u();
      if (!(Math.abs(h - i.target) < 0.5)) {
        if (c.current) {
          i.snap(h), o.style.height = `${h}px`;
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
const Wt = [
  { value: "all", label: "All" },
  { value: "failed", label: "Failed" },
  { value: "regressions", label: "Regressions" },
  { value: "improved", label: "Improved" }
], oe = 8;
function Gt({ open: e, children: a, ...t }) {
  const [c, o] = O(e), l = R(a);
  return e && (l.current = a), e && !c && o(!0), c ? /* @__PURE__ */ s(Jt, { open: e, onClosed: () => o(!1), ...t, children: l.current }) : null;
}
function Jt({ open: e, onClosed: a, children: t, ...c }) {
  const o = Ae(e, { appear: !0, onClosed: a });
  return /* @__PURE__ */ s("div", { ref: o, ...c, children: t });
}
function Zt({ appear: e, open: a, children: t }) {
  const c = Ae(!0, { appear: e });
  return /* @__PURE__ */ s("li", { ref: c, className: n.item, "data-open": a || void 0, children: t });
}
function Xt(e) {
  const { uid: a, suite: t, status: c, filter: o, onFilter: l, counts: u, ids: i, results: d, open: m, onToggle: h, expanded: y, onExpanded: k, triage: I, busy: w, onTriage: T, onUndo: b, tracker: x, triaged: M } = e, $ = `${a}-list`, L = R(null), F = R(null);
  qt(L, F);
  const _ = new Map(t.cases.map((v) => [v.id, v])), f = y ? i : i.slice(0, oe), S = c !== "idle", E = R(!0), Q = R(o);
  Q.current !== o && (Q.current = o, E.current = !0), se(() => {
    E.current = !1;
  });
  const ce = !S && o !== "all" ? `Run the suite to compare every case with ${t.baseline.version}.` : "None so far.";
  return /* @__PURE__ */ r("div", { className: n.cases, children: [
    /* @__PURE__ */ r("div", { className: n.casesBar, children: [
      /* @__PURE__ */ s(
        Qe,
        {
          label: "Filter cases",
          size: "sm",
          className: n.seg,
          options: Wt.map((v) => ({ ...v, accessory: u[v.value] > 0 ? /* @__PURE__ */ s("span", { className: n.segCount, children: u[v.value] }) : void 0 })),
          value: o,
          onValueChange: l
        }
      ),
      c === "done" && o === "regressions" && u.regressions > 0 && /* @__PURE__ */ r("span", { className: n.casesNote, children: [
        M,
        " of ",
        u.regressions,
        " triaged"
      ] })
    ] }),
    /* @__PURE__ */ s("div", { ref: L, className: n.autoHeight, children: /* @__PURE__ */ s("div", { ref: F, children: /* @__PURE__ */ r("div", { id: $, children: [
      f.length === 0 ? /* @__PURE__ */ s("p", { className: n.empty, children: ce }, `${o}-${S}`) : /* @__PURE__ */ s("ul", { className: n.list, children: f.map((v) => {
        const N = _.get(v);
        return /* @__PURE__ */ s(Zt, { appear: !E.current && c === "running", open: m.has(v), children: /* @__PURE__ */ s(
          Yt,
          {
            uid: a,
            suite: t,
            evalCase: N,
            result: d.get(v),
            open: m.has(v),
            onToggle: () => h(v),
            triage: I[v],
            busy: w.get(v),
            onTriage: T && ((V) => T(v, V)),
            onUndo: b && (() => b(v)),
            tracker: x
          }
        ) }, v);
      }) }, o),
      i.length > oe && /* @__PURE__ */ r("button", { type: "button", className: n.more, "aria-controls": $, onClick: () => k(!y), children: [
        y ? "Show fewer" : `Show ${i.length - oe} more`,
        /* @__PURE__ */ s(Re, { className: n.moreIcon, "data-flip": y || void 0 })
      ] })
    ] }) }) })
  ] });
}
function Yt({ uid: e, suite: a, evalCase: t, result: c, open: o, onToggle: l, triage: u, busy: i, onTriage: d, onUndo: m, tracker: h }) {
  const y = `${e}-row-${t.id}`, k = Y(t, c), I = u?.kind === "expected" ? "Expected" : u?.kind === "issue" ? u.key : null, w = `. ${t.category}. ${a.baseline.version} ${t.baseline}, ${a.candidate.version} ${c ? c.outcome : "not run"}` + (k === "same" ? "" : `, ${k}`) + (u?.kind === "expected" ? ". Marked as expected" : u?.kind === "issue" ? `. Issue ${u.key}` : ""), T = /* @__PURE__ */ r(W, { children: [
    /* @__PURE__ */ r("span", { className: n.trans, "aria-hidden": "true", children: [
      /* @__PURE__ */ s(A, { outcome: t.baseline }),
      /* @__PURE__ */ s(De, { className: n.transArrow }),
      /* @__PURE__ */ s(A, { outcome: c?.outcome, strong: k === "regression" })
    ] }),
    /* @__PURE__ */ r("span", { className: n.rowTitle, children: [
      t.title,
      /* @__PURE__ */ s("span", { className: n.srOnly, children: w })
    ] }),
    I && /* @__PURE__ */ r("span", { className: n.rowTag, "aria-hidden": "true", children: [
      u?.kind === "issue" && h?.mark ? /* @__PURE__ */ s("span", { className: n.trackerMark, children: h.mark }) : /* @__PURE__ */ s(me, {}),
      /* @__PURE__ */ s("span", { className: n.rowTagText, children: I })
    ] }),
    /* @__PURE__ */ s("span", { className: n.rowCategory, "aria-hidden": "true", children: t.category })
  ] });
  return Ce(t) ? /* @__PURE__ */ r(W, { children: [
    /* @__PURE__ */ r("button", { type: "button", id: y, className: n.rowButton, "aria-expanded": o, "aria-controls": `${y}-panel`, onClick: l, children: [
      T,
      /* @__PURE__ */ s(Re, { className: n.chevron })
    ] }),
    /* @__PURE__ */ s(Gt, { open: o, id: `${y}-panel`, role: "region", "aria-labelledby": y, className: n.detailWrap, children: /* @__PURE__ */ s(Pt, { suite: a, evalCase: t, result: c, triage: u, busy: i, onTriage: d, onUndo: m, tracker: h }) })
  ] }) : /* @__PURE__ */ r("div", { id: y, className: n.rowStatic, children: [
    T,
    /* @__PURE__ */ s("span", { className: n.chevronSpace, "aria-hidden": "true" })
  ] });
}
const Qt = {};
function da({
  suite: e,
  runs: a,
  run: t,
  onRun: c,
  onStop: o,
  triage: l = Qt,
  onTriage: u,
  onUndoTriage: i,
  tracker: d,
  filter: m,
  defaultFilter: h = "regressions",
  onFilterChange: y,
  className: k
}) {
  const I = Ye(), [w, T] = O(h), b = m ?? w, x = (g) => {
    m === void 0 && T(g), g !== b && y?.(g);
  }, [M, $] = O(!1), [L, F] = O(null), _ = q(() => new Set(L ? [L] : []), [L]), [f, S] = O(/* @__PURE__ */ new Map()), [E, Q] = O(!1), [ce, v] = O(""), N = t?.status ?? "idle", V = t?.id ?? "", { results: j, order: ve } = q(() => {
    const g = /* @__PURE__ */ new Map(), p = [];
    for (const C of t?.results ?? [])
      g.has(C.caseId) || p.push(C.caseId), g.set(C.caseId, C);
    return { results: g, order: p };
  }, [t?.results]), Fe = q(
    () => new Set(N === "running" ? (t?.inFlight ?? []).filter((g) => !j.has(g)) : []),
    [N, t?.inFlight, j]
  ), B = q(() => as(e, j, ve), [e, j, ve]), K = e.cases.length, te = X(B.tally.passed, K), ie = X(B.tally.baselinePassed, K), le = q(() => ue(b, B), [b, e, B]), Ee = q(() => new Set(le), [le]), Oe = {
    all: K,
    failed: B.failed.length,
    regressions: B.regressions.length,
    improved: B.improved.length
  }, Ne = R(`${V}|${N}`);
  se(() => {
    const g = `${V}|${N}`;
    if (Ne.current !== g) {
      if (Ne.current = g, N === "running") v(`Running ${K} cases`);
      else if (N === "stopped") v(`Run stopped after ${j.size} of ${K} cases`);
      else if (N === "failed") v(`Run failed${t?.error ? `: ${t.error}` : ""}. Try again.`);
      else if (N === "done") {
        const p = te - ie, C = J(p) === "flat" ? `level with ${e.baseline.version}` : `${p > 0 ? "up" : "down"} ${P(Math.abs(p))} points against ${e.baseline.version}`;
        v(
          `Run finished. Score ${P(te)} percent, ${C}. ${G(B.regressions.length, "regression", "regressions")}, ${B.improved.length} improved.`
        );
      }
    }
  });
  const Pe = async () => {
    if (!(!c || E)) {
      Q(!0);
      try {
        await c();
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
    let C = b;
    if (!ue(C, B).includes(g)) {
      const D = Y(p, j.get(g));
      C = D === "regression" ? "regressions" : D === "improved" ? "improved" : j.get(g)?.outcome !== "pass" ? "failed" : "all";
    }
    x(C), $(ue(C, B).indexOf(g) >= oe || C === b && M), F(g), de.current = g;
  };
  ne(() => {
    const g = de.current;
    if (!g) return;
    de.current = null;
    const p = document.getElementById(`${I}-row-${g}`);
    p?.focus({ preventScroll: !0 }), p?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  const ae = (g) => e.cases.find((p) => p.id === g)?.title ?? g, ye = R(l);
  se(() => {
    const g = ye.current;
    if (ye.current = l, g !== l)
      for (const p of /* @__PURE__ */ new Set([...Object.keys(g), ...Object.keys(l)])) {
        const C = g[p], D = l[p];
        if (!(C?.kind === D?.kind && (D?.kind !== "issue" || C.key === D.key)))
          if (D?.kind === "expected") v(`${ae(p)} marked as expected`);
          else if (D?.kind === "issue") v(`Issue ${D.key} opened${d ? ` in ${d.name}` : ""} for ${ae(p)}`);
          else {
            const we = e.cases.find((Ze) => Ze.id === p), xe = we ? Y(we, j.get(p)) : "same";
            v(`${ae(p)} ${xe === "regression" ? "is a regression again" : xe === "improved" ? "is improved again" : "is no longer marked as expected"}`);
          }
      }
  }, [l]);
  const be = (g, p) => S((C) => {
    const D = new Map(C);
    return p ? D.set(g, p) : D.delete(g), D;
  }), ze = async (g, p) => {
    if (u) {
      be(g, p);
      try {
        await u(g, p);
      } catch {
        v(`Could not ${p === "expected" ? "mark" : "open an issue for"} ${ae(g)}. Try again.`);
      } finally {
        be(g, null);
      }
    }
  }, Ue = B.regressions.filter((g) => l[g]).length, qe = N === "done" || N === "stopped", We = (g) => qe && b !== "all" && !Ee.has(g), Ge = (g) => Ce(g) && j.has(g.id), Z = N === "running", Je = Z ? "Stop run" : `${N === "idle" ? "Run" : N === "failed" ? "Try again" : "Run again"}, ${K} cases`, { candidate: z, baseline: U, judge: $e } = e;
  return /* @__PURE__ */ s("div", { className: [n.root, k].filter(Boolean).join(" "), "data-eval-suite-root": "", children: /* @__PURE__ */ r("section", { className: n.card, "aria-labelledby": `${I}-title`, "aria-busy": N === "running" || void 0, children: [
    /* @__PURE__ */ r("header", { className: n.header, children: [
      /* @__PURE__ */ s("h2", { id: `${I}-title`, className: n.title, children: e.name }),
      /* @__PURE__ */ r("p", { className: n.subtitle, children: [
        /* @__PURE__ */ r("span", { children: [
          z.version,
          " against ",
          U.version
        ] }),
        /* @__PURE__ */ s("span", { className: n.subDot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ s("span", { children: G(K, "test case", "test cases") })
      ] }),
      c && /* @__PURE__ */ r(
        re,
        {
          size: "sm",
          variant: Z ? "secondary" : "primary",
          className: n.run,
          "aria-label": Je,
          loading: E,
          disabled: Z && !o,
          onClick: () => Z ? o?.() : void Pe(),
          children: [
            Z ? /* @__PURE__ */ s(hs, { "data-fill": "" }) : N === "idle" ? /* @__PURE__ */ s(gs, { "data-fill": "" }) : /* @__PURE__ */ s(Be, {}),
            Z ? "Stop" : N === "idle" ? "Run" : N === "failed" ? "Try again" : "Run again"
          ]
        }
      ),
      /* @__PURE__ */ r("div", { className: n.meta, children: [
        /* @__PURE__ */ r("span", { className: n.metaItem, children: [
          /* @__PURE__ */ s("span", { className: n.metaKey, children: z.version }),
          /* @__PURE__ */ r("span", { className: n.chip, children: [
            /* @__PURE__ */ s(ee, { model: z.model, className: n.mark }),
            /* @__PURE__ */ s("span", { className: n.chipName, children: z.model.name }),
            /* @__PURE__ */ s("span", { className: n.chipVersion, children: z.version })
          ] })
        ] }),
        /* @__PURE__ */ s("span", { className: n.metaAgainst, children: "against" }),
        /* @__PURE__ */ r("span", { className: n.metaItem, children: [
          /* @__PURE__ */ s("span", { className: n.metaKey, children: U.version }),
          /* @__PURE__ */ r("span", { className: n.chip, children: [
            /* @__PURE__ */ s(ee, { model: U.model, className: n.mark }),
            /* @__PURE__ */ s("span", { className: n.chipName, children: U.model.name }),
            /* @__PURE__ */ s("span", { className: n.chipVersion, children: U.version })
          ] })
        ] }),
        /* @__PURE__ */ s("span", { className: n.metaDivider, "aria-hidden": "true" }),
        /* @__PURE__ */ r("span", { className: n.metaItem, children: [
          /* @__PURE__ */ s("span", { className: n.metaKey, "data-keep": "", children: "Judge" }),
          /* @__PURE__ */ r("span", { className: n.chip, children: [
            /* @__PURE__ */ s(ee, { model: $e, className: n.mark }),
            /* @__PURE__ */ s("span", { className: n.chipName, children: $e.name })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: n.summary, children: [
      /* @__PURE__ */ s(
        At,
        {
          status: N,
          run: V,
          score: te,
          baselineScore: ie,
          scored: j.size,
          total: K,
          baselineVersion: U.version
        }
      ),
      /* @__PURE__ */ s(Et, { runs: a, version: z.version, current: N === "done" ? te : null, baselineScore: ie }),
      /* @__PURE__ */ s(Ft, { status: N, run: V, costUsd: B.costUsd, seconds: t?.seconds ?? 0, estimate: e.estimate })
    ] }),
    /* @__PURE__ */ s(
      Vt,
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
    /* @__PURE__ */ s(
      Xt,
      {
        uid: I,
        suite: e,
        status: N,
        filter: b,
        onFilter: Ke,
        counts: Oe,
        ids: le,
        results: j,
        open: _,
        onToggle: He,
        expanded: M,
        onExpanded: $,
        triage: l,
        busy: f,
        onTriage: u && ze,
        onUndo: i,
        tracker: d,
        triaged: Ue
      }
    ),
    /* @__PURE__ */ s("p", { className: n.srOnly, role: "status", "aria-live": "polite", children: ce })
  ] }) });
}
export {
  da as EvalSuite
};
