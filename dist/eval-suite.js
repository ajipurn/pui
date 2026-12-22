import "./eval-suite.css";
import "./pui-foundation.css";
import { jsx as s, jsxs as o, Fragment as q } from "react/jsx-runtime";
/* empty css                               */
import { useRef as R, useLayoutEffect as te, useEffect as ee, useState as E, useMemo as V, Fragment as Ze, useId as Xe } from "react";
import { Button as ae } from "./button.js";
import { SegmentedControl as Ye } from "./segmented-control.js";
import { IconSquare as Qe, IconPlayerPlay as et, IconRotate as tt, IconArrowRight as st, IconChevronDown as nt, IconArrowDown as at, IconArrowUp as rt, IconCheck as ot, IconAlertCircle as it } from "@tabler/icons-react";
import { isComposing as ct } from "@ui-sdk/core";
import { r as dt } from "./chunks/keyboard-CWo-RCLL.js";
import { T as lt } from "./chunks/text-shimmer-2YCom34d.js";
import { S as me, T as pe } from "./chunks/spring-COn8k6aB.js";
import { u as he } from "./chunks/use-reduced-motion-D6botKIT.js";
const Z = (e, a) => a ? e / a * 100 : 0;
function X(e, a) {
  return a ? e.baseline === "pass" && a.outcome !== "pass" ? "regression" : e.baseline !== "pass" && a.outcome === "pass" ? "improved" : "same" : "same";
}
function ut(e) {
  const a = [...e.categories ?? []];
  for (const n of e.cases) a.includes(n.category) || a.push(n.category);
  return a;
}
function we(e, a) {
  const n = { passed: 0, failed: 0, errors: 0, scored: 0, total: e.length, baselinePassed: 0 };
  for (const i of e) {
    i.baseline === "pass" && n.baselinePassed++;
    const r = a.get(i.id);
    r && (n.scored++, r.outcome === "pass" ? n.passed++ : r.outcome === "fail" ? n.failed++ : n.errors++);
  }
  return n;
}
function mt(e, a, n) {
  const i = new Map(e.cases.map((u) => [u.id, u])), d = { categories: ut(e).map((u) => {
    const c = e.cases.filter((l) => l.category === u);
    return { name: u, cases: c, tally: we(c, a) };
  }), tally: we(e.cases, a), regressions: [], improved: [], failed: [], costUsd: 0 };
  for (const u of n) {
    const c = i.get(u), l = a.get(u);
    if (!c || !l) continue;
    d.costUsd += l.costUsd ?? 0, l.outcome !== "pass" && d.failed.push(u);
    const m = X(c, l);
    m === "regression" && d.regressions.push(u), m === "improved" && d.improved.push(u);
  }
  return d;
}
function le(e, a) {
  return e === "failed" ? a.failed : e === "regressions" ? a.regressions : e === "improved" ? a.improved : a.categories.flatMap((n) => n.cases.map((i) => i.id));
}
const Te = (e) => e.input !== void 0 || e.baselineOutput !== void 0 || e.expected !== void 0, O = (e) => (Math.round(e * 10) / 10).toFixed(1), xe = (e) => `$${e.toFixed(2)}`;
function pt(e) {
  const a = Math.max(0, Math.round(e));
  return a < 60 ? `${a}s` : `${Math.floor(a / 60)}m ${String(a % 60).padStart(2, "0")}s`;
}
function ht(e) {
  return e < 60 ? `About ${Math.round(e)}s` : `About ${Math.round(e / 60)} min`;
}
const G = (e, a, n) => `${e} ${e === 1 ? a : n}`, _t = { pass: "Pass", fail: "Fail", error: "Error" };
function gt(e, a) {
  return [`${e.label}${a ? " baseline" : ""}`, `${O(e.score)}%`, e.date].filter(Boolean).join(" · ");
}
function ft(e) {
  const a = Math.min(...e) - 2, n = Math.max(...e) + 2;
  return (i) => (n - i) / (n - a || 1) * 100;
}
const vt = 0.3;
function Nt(e, a) {
  const n = e.length, i = a.length, r = Array.from({ length: n + 1 }, () => new Uint16Array(i + 1));
  for (let m = n - 1; m >= 0; m--)
    for (let h = i - 1; h >= 0; h--) r[m][h] = e[m] === a[h] ? r[m + 1][h + 1] + 1 : Math.max(r[m + 1][h], r[m][h + 1]);
  const d = [], u = (m, h, y) => {
    let v = d[d.length - 1];
    (!v || v.same !== m) && d.push(v = { same: m, a: [], b: [] }), h !== null && v.a.push(h), y !== null && v.b.push(y);
  };
  let c = 0, l = 0;
  for (; c < n || l < i; )
    c < n && l < i && e[c] === a[l] ? u(!0, e[c++], a[l++]) : l >= i || c < n && r[c + 1][l] >= r[c][l + 1] ? u(!1, e[c++], null) : u(!1, null, a[l++]);
  return d;
}
function bt(e, a) {
  const n = e.split(/\s+/).filter(Boolean), i = a.split(/\s+/).filter(Boolean), r = Nt(n, i);
  for (let l = 1; l < r.length - 1; l++) {
    const m = r[l];
    m.same && m.a.length < 2 && !r[l - 1].same && !r[l + 1].same && (m.same = !1);
  }
  const d = [];
  for (const l of r) {
    const m = d[d.length - 1];
    m && !m.same && !l.same ? (m.a.push(...l.a), m.b.push(...l.b)) : d.push({ same: l.same, a: [...l.a], b: [...l.b] });
  }
  if (d.reduce((l, m) => l + (m.same ? m.a.length : 0), 0) / Math.max(n.length, i.length, 1) < vt) return null;
  const c = (l, m) => d.filter((h) => h[l].length).map((h) => ({ kind: h.same ? "same" : m, text: h[l].join(" ") }));
  return { before: c("a", "del"), after: c("b", "ins") };
}
const yt = (e) => /* @__PURE__ */ s(et, { "aria-hidden": "true", ...e }), zt = (e) => /* @__PURE__ */ s(Qe, { "aria-hidden": "true", ...e }), Le = (e) => /* @__PURE__ */ s(tt, { "aria-hidden": "true", ...e }), kt = (e) => /* @__PURE__ */ s(rt, { "aria-hidden": "true", ...e }), $t = (e) => /* @__PURE__ */ s(at, { "aria-hidden": "true", ...e }), Ce = (e) => /* @__PURE__ */ s(st, { "aria-hidden": "true", ...e }), De = (e) => /* @__PURE__ */ s(nt, { "aria-hidden": "true", ...e }), ue = (e) => /* @__PURE__ */ s(ot, { "aria-hidden": "true", ...e }), wt = (e) => /* @__PURE__ */ s(it, { "aria-hidden": "true", ...e }), xt = {
  pass: "M3.4 6.3 5.2 8.1 8.7 4.2",
  fail: "M4 4l4 4M8 4 4 8",
  error: "M6 3.4v3.1M6 8.55v.05"
};
function _e({ outcome: e, className: a }) {
  return /* @__PURE__ */ s("svg", { className: a, viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ s("path", { d: xt[e] }) });
}
const It = "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z", Mt = "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";
function Ie({ d: e, className: a, brand: n }) {
  return /* @__PURE__ */ s("svg", { viewBox: "0 0 24 24", fill: "currentColor", role: "img", "aria-label": "", className: a, "data-brand": n, "aria-hidden": "true", children: /* @__PURE__ */ s("path", { d: e }) });
}
function Q({ model: e, className: a }) {
  return e.mark ? /* @__PURE__ */ s("span", { className: a, "aria-hidden": "true", children: e.mark }) : e.brand === "claude" ? /* @__PURE__ */ s(Ie, { d: Mt, className: a, brand: "claude" }) : e.brand === "openai" ? /* @__PURE__ */ s(Ie, { d: It, className: a }) : null;
}
const St = "_root_tdidz_1", Tt = "_srOnly_tdidz_21", Lt = "_card_tdidz_33", Ct = "_summary_tdidz_57", Dt = "_gridSection_tdidz_58", Rt = "_cases_tdidz_59", Bt = "_header_tdidz_78", At = "_title_tdidz_90", jt = "_subtitle_tdidz_103", Ft = "_subDot_tdidz_115", Et = "_run_tdidz_120", Ot = "_meta_tdidz_141", Pt = "_metaItem_tdidz_153", Ht = "_metaKey_tdidz_160", Kt = "_chip_tdidz_169", Ut = "_mark_tdidz_184", Vt = "_chipName_tdidz_200", qt = "_chipVersion_tdidz_206", Gt = "_metaAgainst_tdidz_211", Wt = "_metaDivider_tdidz_216", Jt = "_spark_tdidz_233", Zt = "_statLabel_tdidz_238", Xt = "_scoring_tdidz_248", Yt = "_scoringCount_tdidz_255", Qt = "_scoreLine_tdidz_263", es = "_scoreEmpty_tdidz_272", ts = "_score_tdidz_263", ss = "_count_tdidz_288", ns = "_scoreUnit_tdidz_293", as = "_scoreDelta_tdidz_299", rs = "_catDelta_tdidz_300", os = "_delta_tdidz_318", is = "_deltaIcon_tdidz_340", cs = "_baselineLine_tdidz_356", ds = "_ghostKey_tdidz_365", ls = "_sparkReadout_tdidz_380", us = "_sparkPlot_tdidz_389", ms = "_sparkSvg_tdidz_402", ps = "_sparkLine_tdidz_411", hs = "_sparkTail_tdidz_417", _s = "_sparkSlot_tdidz_436", gs = "_sparkDot_tdidz_444", fs = "_sparkAxis_tdidz_483", vs = "_costStat_tdidz_492", Ns = "_costValue_tdidz_503", bs = "_rows_tdidz_524", ys = "_catRow_tdidz_529", zs = "_catLabel_tdidz_539", ks = "_cells_tdidz_548", $s = "_cell_tdidz_548", ws = "_glyph_tdidz_570", xs = "_mini_tdidz_589", Is = "_catStats_tdidz_639", Ms = "_bar_tdidz_647", Ss = "_barFill_tdidz_654", Ts = "_ghost_tdidz_365", Ls = "_catPct_tdidz_685", Cs = "_muted_tdidz_691", Ds = "_readout_tdidz_695", Rs = "_legend_tdidz_703", Bs = "_legendItem_tdidz_717", As = "_hoverLine_tdidz_742", js = "_hoverTitle_tdidz_758", Fs = "_hoverOutcomes_tdidz_766", Es = "_transArrow_tdidz_774", Os = "_casesBar_tdidz_817", Ps = "_seg_tdidz_826", Hs = "_segCount_tdidz_830", Ks = "_casesNote_tdidz_836", Us = "_autoHeight_tdidz_842", Vs = "_empty_tdidz_846", qs = "_list_tdidz_859", Gs = "_item_tdidz_866", Ws = "_rowButton_tdidz_878", Js = "_rowStatic_tdidz_879", Zs = "_trans_tdidz_774", Xs = "_rowTitle_tdidz_925", Ys = "_rowCategory_tdidz_933", Qs = "_rowTag_tdidz_939", en = "_trackerMark_tdidz_952", tn = "_chevron_tdidz_959", sn = "_chevronSpace_tdidz_972", nn = "_more_tdidz_976", an = "_moreIcon_tdidz_1005", rn = "_detailWrap_tdidz_1018", on = "_detail_tdidz_1018", cn = "_defs_tdidz_1028", dn = "_def_tdidz_1028", ln = "_quote_tdidz_1047", un = "_compare_tdidz_1051", mn = "_pane_tdidz_1059", pn = "_paneHead_tdidz_1067", hn = "_paneTitle_tdidz_1078", _n = "_paneModel_tdidz_1087", gn = "_outcomeTag_tdidz_1095", fn = "_paneBody_tdidz_1127", vn = "_diffDel_tdidz_1134", Nn = "_diffAdd_tdidz_1135", bn = "_paneError_tdidz_1153", yn = "_judge_tdidz_1172", zn = "_judgeHead_tdidz_1177", kn = "_judgeBody_tdidz_1182", $n = "_judgeModel_tdidz_1188", wn = "_judgeKey_tdidz_1197", xn = "_judgeName_tdidz_1201", In = "_judgeLegend_tdidz_1208", Mn = "_rubric_tdidz_1218", Sn = "_rubricRow_tdidz_1226", Tn = "_rubricName_tdidz_1234", Ln = "_rubricBar_tdidz_1242", Cn = "_rubricScore_tdidz_1246", Dn = "_rubricDelta_tdidz_1252", Rn = "_rationale_tdidz_1258", Bn = "_actions_tdidz_1264", An = "_triageButton_tdidz_1285", jn = "_triaged_tdidz_1291", Fn = "_triagedMain_tdidz_1307", En = "_triagedIcon_tdidz_1314", On = "_triagedText_tdidz_1333", Pn = "_undo_tdidz_1337", Hn = "_rowTagText_tdidz_1482", t = {
  root: St,
  srOnly: Tt,
  card: Lt,
  summary: Ct,
  gridSection: Dt,
  cases: Rt,
  header: Bt,
  title: At,
  subtitle: jt,
  subDot: Ft,
  run: Et,
  meta: Ot,
  metaItem: Pt,
  metaKey: Ht,
  chip: Kt,
  mark: Ut,
  chipName: Vt,
  chipVersion: qt,
  metaAgainst: Gt,
  metaDivider: Wt,
  spark: Jt,
  statLabel: Zt,
  scoring: Xt,
  scoringCount: Yt,
  scoreLine: Qt,
  scoreEmpty: es,
  score: ts,
  count: ss,
  scoreUnit: ns,
  scoreDelta: as,
  catDelta: rs,
  delta: os,
  deltaIcon: is,
  baselineLine: cs,
  ghostKey: ds,
  sparkReadout: ls,
  sparkPlot: us,
  sparkSvg: ms,
  sparkLine: ps,
  sparkTail: hs,
  sparkSlot: _s,
  sparkDot: gs,
  sparkAxis: fs,
  costStat: vs,
  costValue: Ns,
  rows: bs,
  catRow: ys,
  catLabel: zs,
  cells: ks,
  cell: $s,
  glyph: ws,
  mini: xs,
  catStats: Is,
  bar: Ms,
  barFill: Ss,
  ghost: Ts,
  catPct: Ls,
  muted: Cs,
  readout: Ds,
  legend: Rs,
  legendItem: Bs,
  hoverLine: As,
  hoverTitle: js,
  hoverOutcomes: Fs,
  transArrow: Es,
  casesBar: Os,
  seg: Ps,
  segCount: Hs,
  casesNote: Ks,
  autoHeight: Us,
  empty: Vs,
  list: qs,
  item: Gs,
  rowButton: Ws,
  rowStatic: Js,
  trans: Zs,
  rowTitle: Xs,
  rowCategory: Ys,
  rowTag: Qs,
  trackerMark: en,
  chevron: tn,
  chevronSpace: sn,
  more: nn,
  moreIcon: an,
  detailWrap: rn,
  detail: on,
  defs: cn,
  def: dn,
  quote: ln,
  compare: un,
  pane: mn,
  paneHead: pn,
  paneTitle: hn,
  paneModel: _n,
  outcomeTag: gn,
  paneBody: fn,
  diffDel: vn,
  diffAdd: Nn,
  paneError: bn,
  judge: yn,
  judgeHead: zn,
  judgeBody: kn,
  judgeModel: $n,
  judgeKey: wn,
  judgeName: xn,
  judgeLegend: In,
  rubric: Mn,
  rubricRow: Sn,
  rubricName: Tn,
  rubricBar: Ln,
  rubricScore: Cn,
  rubricDelta: Dn,
  rationale: Rn,
  actions: Bn,
  triageButton: An,
  triaged: jn,
  triagedMain: Fn,
  triagedIcon: En,
  triagedText: On,
  undo: Pn,
  rowTagText: Hn
};
function ge({ value: e, format: a, run: n, step: i = 0.01 }) {
  const r = R(null), d = he(), u = R(null);
  if (!u.current) {
    const c = new me(e, { omega: 14, eps: i / 2 }), l = new pe((m) => (c.step(m), r.current && (r.current.textContent = a(c.x)), !c.resting));
    u.current = { spring: c, ticker: l, run: n };
  }
  return te(() => {
    const c = u.current;
    if (d || c.run !== n) {
      c.run = n, c.ticker.stop(), c.spring.snap(e), r.current && (r.current.textContent = a(e));
      return;
    }
    c.spring.target = e, c.ticker.kick();
  }, [e, n, d]), ee(() => () => u.current?.ticker.stop(), []), /* @__PURE__ */ o("span", { className: t.count, children: [
    /* @__PURE__ */ s("span", { className: t.srOnly, children: a(e) }),
    /* @__PURE__ */ s("span", { ref: r, "aria-hidden": "true", children: a(u.current.spring.x) })
  ] });
}
const W = (e) => Math.abs(e) < 0.05 ? "flat" : e > 0 ? "up" : "down";
function fe({ value: e, suffix: a = "" }) {
  const n = W(e), i = e < 0 ? $t : kt;
  return /* @__PURE__ */ o("span", { className: t.delta, "data-dir": n, children: [
    n !== "flat" && /* @__PURE__ */ s(i, { className: t.deltaIcon }),
    /* @__PURE__ */ o("span", { children: [
      O(Math.abs(e)),
      a
    ] })
  ] });
}
const Kn = (e, a) => W(e) === "flat" ? `level with ${a}` : `${e > 0 ? "up" : "down"} ${O(Math.abs(e))} points against ${a}`;
function Un({ status: e, run: a, score: n, baselineScore: i, scored: r, total: d, baselineVersion: u }) {
  const c = n - i, l = e === "done";
  return /* @__PURE__ */ o("div", { children: [
    /* @__PURE__ */ s("div", { className: t.statLabel, children: e === "running" ? /* @__PURE__ */ o("span", { className: t.scoring, children: [
      /* @__PURE__ */ s(lt, { reducedTone: "muted", children: "Scoring" }),
      /* @__PURE__ */ o("span", { className: t.scoringCount, children: [
        r,
        " of ",
        d
      ] })
    ] }) : /* @__PURE__ */ s("span", { children: e === "stopped" ? `Partial score, ${r} of ${d}` : "Score" }) }),
    /* @__PURE__ */ o("div", { className: t.scoreLine, children: [
      e === "idle" ? /* @__PURE__ */ s("span", { className: t.scoreEmpty, children: "Not run yet" }) : /* @__PURE__ */ o("span", { className: t.score, children: [
        /* @__PURE__ */ s(ge, { value: n, format: O, run: a, step: 0.1 }),
        /* @__PURE__ */ s("span", { className: t.scoreUnit, children: "%" })
      ] }),
      /* @__PURE__ */ o("span", { className: t.scoreDelta, "data-on": l || void 0, "aria-hidden": l ? void 0 : !0, children: [
        /* @__PURE__ */ s(fe, { value: c, suffix: " pts" }),
        /* @__PURE__ */ s("span", { className: t.srOnly, children: Kn(c, u) })
      ] })
    ] }),
    /* @__PURE__ */ o("div", { className: t.baselineLine, children: [
      /* @__PURE__ */ s("span", { className: t.ghostKey, "aria-hidden": "true" }),
      /* @__PURE__ */ o("span", { children: [
        u,
        " scored ",
        O(i),
        "%"
      ] })
    ] })
  ] });
}
function Vn({ status: e, run: a, costUsd: n, seconds: i, estimate: r }) {
  const d = e === "idle";
  return /* @__PURE__ */ o("dl", { className: t.costStat, children: [
    /* @__PURE__ */ o("div", { children: [
      /* @__PURE__ */ s("dt", { className: t.statLabel, children: "Cost" }),
      /* @__PURE__ */ s("dd", { className: t.costValue, "data-estimate": d || void 0, children: d ? r ? `About ${xe(r.costUsd)}` : "–" : /* @__PURE__ */ s(ge, { value: n, format: xe, run: a, step: 0.01 }) })
    ] }),
    /* @__PURE__ */ o("div", { children: [
      /* @__PURE__ */ s("dt", { className: t.statLabel, children: "Time" }),
      /* @__PURE__ */ s("dd", { className: t.costValue, "data-estimate": d || void 0, children: d ? r ? ht(r.seconds) : "–" : pt(i) })
    ] })
  ] });
}
function qn({ runs: e, version: a, current: n, baselineScore: i }) {
  const r = e.slice(-7), d = r.length + 1, u = n === null ? Math.max(0, r.length - 1) : r.length, [c, l] = E(null), [m, h] = E(null), y = m ?? c, v = y ?? u, M = n === null ? "flat" : W(n - i), $ = ft([...r.map((g) => g.score), ...n === null ? [] : [n]]), S = (g) => d > 1 ? g / (d - 1) * 100 : 0, z = (g) => g < r.length ? gt(r[g], g === r.length - 1) : n === null ? `${a} · not run` : `${a} · ${O(n)}%`, w = r.map((g, f) => [S(f), $(g.score)]), x = w.map(([g, f], I) => `${I ? "L" : "M"}${g.toFixed(2)} ${f.toFixed(2)}`).join(" "), k = w[w.length - 1], T = (g) => {
    if (ct(g)) return;
    const f = g.key === "Escape" ? null : dt(g, v, 0, d - 1, 1, 5);
    f !== void 0 && (g.preventDefault(), h(null), l(f === null ? null : Math.min(d - 1, Math.max(0, f))));
  }, j = (g) => {
    const f = g.currentTarget.getBoundingClientRect(), I = u, F = Math.round((g.clientX - f.left) / f.width * (d - 1));
    h(Math.min(I, Math.max(0, F)));
  };
  return /* @__PURE__ */ o("div", { className: t.spark, children: [
    /* @__PURE__ */ o("div", { className: t.statLabel, children: [
      /* @__PURE__ */ o("span", { children: [
        "Last ",
        G(d, "run", "runs")
      ] }),
      /* @__PURE__ */ s("span", { className: t.sparkReadout, "aria-hidden": "true", children: z(v) })
    ] }),
    /* @__PURE__ */ o(
      "div",
      {
        className: t.sparkPlot,
        role: "slider",
        tabIndex: 0,
        "aria-label": "Run history",
        "aria-valuemin": 1,
        "aria-valuemax": d,
        "aria-valuenow": v + 1,
        "aria-valuetext": z(v),
        onKeyDown: T,
        onPointerMove: j,
        onPointerLeave: () => h(null),
        children: [
          /* @__PURE__ */ o("svg", { className: t.sparkSvg, viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ s("path", { className: t.sparkLine, d: x, vectorEffect: "non-scaling-stroke" }),
            n !== null && k && /* @__PURE__ */ s(
              "path",
              {
                className: t.sparkTail,
                "data-tone": M,
                d: `M${k[0].toFixed(2)} ${k[1].toFixed(2)} L${S(r.length).toFixed(2)} ${$(n).toFixed(2)}`,
                vectorEffect: "non-scaling-stroke"
              }
            )
          ] }),
          n === null && /* @__PURE__ */ s("span", { className: t.sparkSlot, style: { left: `${S(r.length)}%` }, "aria-hidden": "true" }),
          w.map(([g, f], I) => /* @__PURE__ */ s(
            "span",
            {
              "aria-hidden": "true",
              className: t.sparkDot,
              "data-kind": I === r.length - 1 ? "baseline" : void 0,
              "data-active": y === I || void 0,
              style: { left: `${g}%`, top: `${f}%` }
            },
            r[I].id
          )),
          n !== null && /* @__PURE__ */ s(
            "span",
            {
              "aria-hidden": "true",
              className: t.sparkDot,
              "data-kind": "current",
              "data-tone": M,
              "data-active": y === r.length || void 0,
              style: { left: `${S(r.length)}%`, top: `${$(n)}%` }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ o("div", { className: t.sparkAxis, "aria-hidden": "true", children: [
      /* @__PURE__ */ s("span", { children: r[0]?.label }),
      /* @__PURE__ */ s("span", { children: a })
    ] })
  ] });
}
function Me({ segments: e }) {
  return /* @__PURE__ */ s(q, { children: e.map((a, n) => {
    const i = n === e.length - 1;
    if (a.kind === "same") return /* @__PURE__ */ s("span", { children: i ? a.text : `${a.text} ` }, n);
    const r = a.kind === "del" ? "del" : "ins";
    return /* @__PURE__ */ o(Ze, { children: [
      /* @__PURE__ */ s(r, { className: a.kind === "del" ? t.diffDel : t.diffAdd, children: a.text }),
      i ? null : " "
    ] }, n);
  }) });
}
function Se({ version: e, model: a, outcome: n, children: i }) {
  return /* @__PURE__ */ o("section", { className: t.pane, "aria-label": `${e} output`, children: [
    /* @__PURE__ */ o("header", { className: t.paneHead, children: [
      /* @__PURE__ */ o("span", { className: t.paneTitle, children: [
        /* @__PURE__ */ s(Q, { model: a, className: t.mark }),
        e,
        /* @__PURE__ */ s("span", { className: t.paneModel, children: a.name })
      ] }),
      n && /* @__PURE__ */ o("span", { className: t.outcomeTag, "data-outcome": n, children: [
        /* @__PURE__ */ s(_e, { outcome: n, className: t.glyph }),
        _t[n]
      ] })
    ] }),
    i
  ] });
}
function Gn({ name: e, score: a, base: n, candidate: i, baseline: r }) {
  const d = n === void 0 ? 0 : a - n;
  return /* @__PURE__ */ o("li", { className: t.rubricRow, children: [
    /* @__PURE__ */ s("span", { className: t.rubricName, children: e }),
    /* @__PURE__ */ o("span", { className: `${t.bar} ${t.rubricBar}`, "data-tone": n === void 0 ? void 0 : W(d), "aria-hidden": "true", children: [
      /* @__PURE__ */ s("span", { className: t.barFill, style: { "--p": a / 5 } }),
      n !== void 0 && /* @__PURE__ */ s("span", { className: t.ghost, style: { "--b": n / 5 } })
    ] }),
    /* @__PURE__ */ o("span", { className: t.rubricScore, children: [
      /* @__PURE__ */ o("span", { className: t.srOnly, children: [
        i,
        " ",
        a,
        " of 5",
        n === void 0 ? "" : `, ${r} ${n}`
      ] }),
      /* @__PURE__ */ o("span", { "aria-hidden": "true", children: [
        a,
        /* @__PURE__ */ s("span", { className: t.muted, children: " / 5" })
      ] })
    ] }),
    /* @__PURE__ */ s("span", { className: t.rubricDelta, "aria-hidden": "true", children: n === void 0 ? null : d === 0 ? /* @__PURE__ */ s("span", { className: t.muted, children: "Same" }) : /* @__PURE__ */ s(fe, { value: d }) })
  ] });
}
function Wn({ suite: e, evalCase: a, result: n, triage: i, busy: r, onTriage: d, onUndo: u, tracker: c }) {
  const { candidate: l, baseline: m, judge: h, rubric: y } = e, v = V(
    () => a.baselineOutput && n?.output ? bt(a.baselineOutput, n.output) : null,
    [a.baselineOutput, n?.output]
  ), M = n?.scores && n.scores.length > 0, $ = R(null), S = R(i?.kind);
  te(() => {
    const w = S.current;
    if (S.current = i?.kind, w === i?.kind) return;
    const x = $.current, k = document.activeElement;
    !x || k && k !== document.body && !x.contains(k) || (i ? (x.querySelector("button") ?? x.querySelector("p"))?.focus() : !i && (w === "expected" || w === "issue") && x.querySelector("button")?.focus());
  }, [i?.kind]);
  let z = n?.rationale;
  return n ? n.outcome === "error" && !z && (z = "Not scored. The case errored before the judge could read a reply.") : z = "Scores appear once the case runs.", /* @__PURE__ */ o("div", { className: t.detail, children: [
    (a.input !== void 0 || a.expected !== void 0) && /* @__PURE__ */ o("dl", { className: t.defs, children: [
      a.input !== void 0 && /* @__PURE__ */ o("div", { className: t.def, children: [
        /* @__PURE__ */ s("dt", { children: "Input" }),
        /* @__PURE__ */ s("dd", { className: t.quote, children: a.input })
      ] }),
      a.expected !== void 0 && /* @__PURE__ */ o("div", { className: t.def, children: [
        /* @__PURE__ */ s("dt", { children: "Expected" }),
        /* @__PURE__ */ s("dd", { children: a.expected })
      ] })
    ] }),
    /* @__PURE__ */ o("div", { className: t.compare, children: [
      /* @__PURE__ */ s(Se, { version: m.version, model: m.model, outcome: a.baseline, children: /* @__PURE__ */ s("p", { className: t.paneBody, children: v ? /* @__PURE__ */ s(Me, { segments: v.before }) : a.baselineOutput }) }),
      /* @__PURE__ */ s(Se, { version: l.version, model: l.model, outcome: n?.outcome, children: n ? n.outcome === "error" && n.error ? /* @__PURE__ */ o("p", { className: t.paneError, children: [
        /* @__PURE__ */ s(wt, {}),
        n.error
      ] }) : /* @__PURE__ */ s("p", { className: t.paneBody, children: v ? /* @__PURE__ */ s(Me, { segments: v.after }) : n.output }) : /* @__PURE__ */ s("p", { className: t.paneBody, children: /* @__PURE__ */ s("span", { className: t.muted, children: "Not run yet" }) }) })
    ] }),
    /* @__PURE__ */ o("section", { className: t.judge, "aria-label": `Judge, ${h.name}`, children: [
      /* @__PURE__ */ s("div", { className: t.judgeHead, "aria-hidden": "true", children: "Judge" }),
      /* @__PURE__ */ o("div", { className: t.judgeBody, children: [
        /* @__PURE__ */ o("p", { className: t.judgeModel, children: [
          /* @__PURE__ */ s("span", { className: t.judgeKey, children: "Judge" }),
          /* @__PURE__ */ s(Q, { model: h, className: t.mark }),
          /* @__PURE__ */ s("span", { className: t.judgeName, children: h.name }),
          M && a.baselineScores && /* @__PURE__ */ o("span", { className: t.judgeLegend, "aria-hidden": "true", children: [
            /* @__PURE__ */ s("span", { className: t.ghostKey }),
            m.version
          ] })
        ] }),
        M && /* @__PURE__ */ s("ul", { className: t.rubric, children: y.map(
          (w, x) => n.scores[x] === void 0 ? null : /* @__PURE__ */ s(Gn, { name: w, score: n.scores[x], base: a.baselineScores?.[x], candidate: l.version, baseline: m.version }, w)
        ) }),
        z && /* @__PURE__ */ s("p", { className: t.rationale, children: z })
      ] })
    ] }),
    (i || d) && /* @__PURE__ */ s("div", { ref: $, className: t.actions, children: i ? /* @__PURE__ */ o("p", { className: t.triaged, tabIndex: -1, children: [
      /* @__PURE__ */ o("span", { className: t.triagedMain, children: [
        /* @__PURE__ */ s("span", { className: t.triagedIcon, children: i.kind === "issue" && c?.mark ? /* @__PURE__ */ s("span", { className: t.trackerMark, children: c.mark }) : /* @__PURE__ */ s(ue, {}) }),
        /* @__PURE__ */ s("span", { className: t.triagedText, children: i.kind === "expected" ? "Marked as expected. Later runs will not count it as a regression." : `${i.key} opened${c ? ` in ${c.name}` : ""}` })
      ] }),
      i.kind === "expected" && u && /* @__PURE__ */ o(ae, { variant: "ghost", size: "sm", className: `${t.triageButton} ${t.undo}`, onClick: u, children: [
        /* @__PURE__ */ s(Le, {}),
        "Undo"
      ] })
    ] }) : /* @__PURE__ */ o(q, { children: [
      /* @__PURE__ */ o(ae, { variant: "secondary", size: "sm", className: t.triageButton, disabled: r === "issue", loading: r === "expected", onClick: () => d?.("expected"), children: [
        /* @__PURE__ */ s(ue, {}),
        "Mark as expected"
      ] }),
      /* @__PURE__ */ o(ae, { variant: "secondary", size: "sm", className: t.triageButton, disabled: r === "expected", loading: r === "issue", onClick: () => d?.("issue"), children: [
        c?.mark && /* @__PURE__ */ s("span", { className: t.trackerMark, children: c.mark }),
        "Open issue"
      ] })
    ] }) })
  ] });
}
function A({ outcome: e, strong: a }) {
  return /* @__PURE__ */ s("span", { className: t.mini, "data-outcome": e, "data-strong": a || void 0, "aria-hidden": "true", children: e && /* @__PURE__ */ s(_e, { outcome: e, className: t.glyph }) });
}
const Jn = (e) => `${Math.round(e)}%`;
function Zn(e, a, n) {
  const i = e.tally;
  if (a === "idle") return `${e.name}: ${G(i.total, "case", "cases")}, not run. ${n} passed ${i.baselinePassed}.`;
  const r = `${i.passed} of ${i.total} passed, ${i.failed} failed, ${G(i.errors, "error", "errors")}`, d = Z(i.passed, i.total);
  if (a === "done") {
    const u = d - Z(i.baselinePassed, i.total), c = W(u) === "flat" ? `level with ${n}` : `${u > 0 ? "up" : "down"} ${O(Math.abs(u))} points against ${n}`;
    return `${e.name}: ${r}. ${Math.round(d)} percent, ${c}.`;
  }
  return `${e.name}: ${r}, ${i.total - i.scored} not scored yet. ${Math.round(d)} percent.`;
}
function Xn(e) {
  const { categories: a, tally: n, regressions: i, status: r, run: d, results: u, inFlight: c, dimmed: l, selected: m, clickable: h, onOpen: y, baselineVersion: v, candidateVersion: M } = e, [$, S] = E(null), [z, w] = E(!1), x = r === "done";
  return /* @__PURE__ */ o("div", { className: t.gridSection, children: [
    /* @__PURE__ */ s("div", { className: t.rows, "data-running": r === "running" || void 0, children: a.map((k) => {
      const T = k.tally, j = Z(T.passed, T.total), g = Z(T.baselinePassed, T.total);
      return /* @__PURE__ */ o("div", { className: t.catRow, role: "img", "aria-label": Zn(k, r, v), children: [
        /* @__PURE__ */ s("span", { className: t.catLabel, children: k.name }),
        /* @__PURE__ */ s(
          "span",
          {
            className: t.cells,
            style: { "--n": k.cases.length, "--half": Math.ceil(k.cases.length / 2) },
            onPointerLeave: () => w(!1),
            children: k.cases.map((f) => {
              const I = u.get(f.id), F = h(f);
              return /* @__PURE__ */ s(
                "span",
                {
                  className: t.cell,
                  "data-case": f.id,
                  "data-outcome": I?.outcome,
                  "data-running": !I && c.has(f.id) || void 0,
                  "data-strong": X(f, I) === "regression" || void 0,
                  "data-clickable": F || void 0,
                  "data-selected": m.has(f.id) || void 0,
                  "data-dim": l(f.id) || void 0,
                  onPointerEnter: () => {
                    S(f), w(!0);
                  },
                  onClick: F ? () => y(f.id) : void 0,
                  children: I && /* @__PURE__ */ s(_e, { outcome: I.outcome, className: t.glyph }, `${d}-${I.outcome}`)
                },
                f.id
              );
            })
          }
        ),
        /* @__PURE__ */ o("span", { className: t.catStats, children: [
          /* @__PURE__ */ o("span", { className: t.bar, "aria-hidden": "true", "data-tone": x ? W(j - g) : void 0, children: [
            /* @__PURE__ */ s("span", { className: t.barFill, style: { "--p": T.passed / (T.total || 1) } }),
            /* @__PURE__ */ s("span", { className: t.ghost, style: { "--b": T.baselinePassed / (T.total || 1) } })
          ] }),
          /* @__PURE__ */ s("span", { className: t.catPct, children: r === "idle" ? /* @__PURE__ */ s("span", { className: t.muted, children: "–" }) : /* @__PURE__ */ s(ge, { value: j, format: Jn, run: d, step: 1 }) }),
          /* @__PURE__ */ s("span", { className: t.catDelta, "data-on": x || void 0, children: /* @__PURE__ */ s(fe, { value: j - g }) })
        ] })
      ] }, k.name);
    }) }),
    /* @__PURE__ */ o("div", { className: t.readout, "aria-hidden": "true", children: [
      /* @__PURE__ */ o("div", { className: t.legend, "data-hidden": z || void 0, children: [
        r === "idle" ? /* @__PURE__ */ o(q, { children: [
          /* @__PURE__ */ o("span", { className: t.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "pass" }),
            "Pass"
          ] }),
          /* @__PURE__ */ o("span", { className: t.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "fail" }),
            "Fail"
          ] }),
          /* @__PURE__ */ o("span", { className: t.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "error" }),
            "Error"
          ] }),
          /* @__PURE__ */ o("span", { className: t.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "fail", strong: !0 }),
            "Regression"
          ] })
        ] }) : /* @__PURE__ */ o(q, { children: [
          /* @__PURE__ */ o("span", { className: t.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "pass" }),
            n.passed,
            " passed"
          ] }),
          /* @__PURE__ */ o("span", { className: t.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "fail" }),
            n.failed,
            " failed"
          ] }),
          /* @__PURE__ */ o("span", { className: t.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "error" }),
            G(n.errors, "error", "errors")
          ] }),
          /* @__PURE__ */ o("span", { className: t.legendItem, children: [
            /* @__PURE__ */ s(A, { outcome: "fail", strong: !0 }),
            G(i, "regression", "regressions")
          ] })
        ] }),
        /* @__PURE__ */ o("span", { className: t.legendItem, children: [
          /* @__PURE__ */ s("span", { className: t.ghostKey }),
          v
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: t.hoverLine, "data-hidden": !z || void 0, children: $ && /* @__PURE__ */ o(q, { children: [
        /* @__PURE__ */ s("span", { className: t.hoverTitle, children: $.title }),
        /* @__PURE__ */ o("span", { className: t.hoverOutcomes, children: [
          /* @__PURE__ */ s(A, { outcome: $.baseline }),
          v,
          /* @__PURE__ */ s(Ce, { className: t.transArrow }),
          /* @__PURE__ */ s(A, { outcome: u.get($.id)?.outcome, strong: X($, u.get($.id)) === "regression" }),
          M
        ] })
      ] }) })
    ] })
  ] });
}
function Re(e) {
  const a = R(e);
  return a.current = e, a;
}
const Yn = "opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)", Qn = "opacity 100ms ease-out";
function Be(e, a = {}) {
  const n = R(null), i = he(), r = Re({ open: e, onClosed: a.onClosed }), d = R(null), u = (c, l) => {
    c.style.height = l ? "auto" : "0px", l || r.current.onClosed?.();
  };
  if (!d.current) {
    const c = new me(0, { omega: 17.4, eps: 0.15 }), l = new pe((m) => {
      const h = n.current;
      return h ? (r.current.open && (c.target = h.scrollHeight), c.step(m), c.resting ? (u(h, r.current.open), !1) : (h.style.height = `${Math.max(0, c.x)}px`, !0)) : !1;
    });
    d.current = { spring: c, ticker: l, mounted: !1 };
  }
  return te(() => {
    const c = n.current, l = d.current;
    if (!c) return;
    const m = !l.mounted;
    if (l.mounted = !0, m && !(e && a.appear) || i) {
      l.ticker.stop(), c.style.transition = "", c.style.opacity = e ? "1" : "0", l.spring.snap(e ? c.scrollHeight : 0), u(c, e);
      return;
    }
    l.ticker.running || (l.spring.x = m ? 0 : c.getBoundingClientRect().height), l.spring.target = e ? c.scrollHeight : 0, c.style.height = `${l.spring.x}px`, m && (c.style.opacity = "0", c.offsetHeight), c.style.transition = e ? Yn : Qn, c.style.opacity = e ? "1" : "0", l.ticker.kick();
  }, [e, i]), ee(() => () => d.current?.ticker.stop(), []), n;
}
function ea(e, a) {
  const n = he(), i = Re(n);
  te(() => {
    const r = e.current, d = a.current;
    if (!r || !d) return;
    const u = () => Math.ceil(d.getBoundingClientRect().height - 0.01), c = new me(u(), { omega: 17.4, eps: 0.15 });
    r.style.height = `${c.x}px`;
    const l = new pe((h) => (c.step(h), r.style.height = `${c.x}px`, !c.resting)), m = new ResizeObserver(() => {
      const h = u();
      if (!(Math.abs(h - c.target) < 0.5)) {
        if (i.current) {
          c.snap(h), r.style.height = `${h}px`;
          return;
        }
        c.target = h, l.kick();
      }
    });
    return m.observe(d), () => {
      m.disconnect(), l.stop();
    };
  }, [e, a]);
}
const ta = [
  { value: "all", label: "All" },
  { value: "failed", label: "Failed" },
  { value: "regressions", label: "Regressions" },
  { value: "improved", label: "Improved" }
], re = 8;
function sa({ open: e, children: a, ...n }) {
  const [i, r] = E(e), d = R(a);
  return e && (d.current = a), e && !i && r(!0), i ? /* @__PURE__ */ s(na, { open: e, onClosed: () => r(!1), ...n, children: d.current }) : null;
}
function na({ open: e, onClosed: a, children: n, ...i }) {
  const r = Be(e, { appear: !0, onClosed: a });
  return /* @__PURE__ */ s("div", { ref: r, ...i, children: n });
}
function aa({ appear: e, open: a, children: n }) {
  const i = Be(!0, { appear: e });
  return /* @__PURE__ */ s("li", { ref: i, className: t.item, "data-open": a || void 0, children: n });
}
function ra(e) {
  const { uid: a, suite: n, status: i, filter: r, onFilter: d, counts: u, ids: c, results: l, open: m, onToggle: h, expanded: y, onExpanded: v, triage: M, busy: $, onTriage: S, onUndo: z, tracker: w, triaged: x } = e, k = `${a}-list`, T = R(null), j = R(null);
  ea(T, j);
  const g = new Map(n.cases.map((N) => [N.id, N])), f = y ? c : c.slice(0, re), I = i !== "idle", F = R(!0), Y = R(r);
  Y.current !== r && (Y.current = r, F.current = !0), ee(() => {
    F.current = !1;
  });
  const oe = !I && r !== "all" ? `Run the suite to compare every case with ${n.baseline.version}.` : "None so far.";
  return /* @__PURE__ */ o("div", { className: t.cases, children: [
    /* @__PURE__ */ o("div", { className: t.casesBar, children: [
      /* @__PURE__ */ s(
        Ye,
        {
          label: "Filter cases",
          size: "sm",
          className: t.seg,
          options: ta.map((N) => ({ ...N, accessory: u[N.value] > 0 ? /* @__PURE__ */ s("span", { className: t.segCount, children: u[N.value] }) : void 0 })),
          value: r,
          onValueChange: d
        }
      ),
      i === "done" && r === "regressions" && u.regressions > 0 && /* @__PURE__ */ o("span", { className: t.casesNote, children: [
        x,
        " of ",
        u.regressions,
        " triaged"
      ] })
    ] }),
    /* @__PURE__ */ s("div", { ref: T, className: t.autoHeight, children: /* @__PURE__ */ s("div", { ref: j, children: /* @__PURE__ */ o("div", { id: k, children: [
      f.length === 0 ? /* @__PURE__ */ s("p", { className: t.empty, children: oe }, `${r}-${I}`) : /* @__PURE__ */ s("ul", { className: t.list, children: f.map((N) => {
        const b = g.get(N);
        return /* @__PURE__ */ s(aa, { appear: !F.current && i === "running", open: m.has(N), children: /* @__PURE__ */ s(
          oa,
          {
            uid: a,
            suite: n,
            evalCase: b,
            result: l.get(N),
            open: m.has(N),
            onToggle: () => h(N),
            triage: M[N],
            busy: $.get(N),
            onTriage: S && ((H) => S(N, H)),
            onUndo: z && (() => z(N)),
            tracker: w
          }
        ) }, N);
      }) }, r),
      c.length > re && /* @__PURE__ */ o("button", { type: "button", className: t.more, "aria-controls": k, onClick: () => v(!y), children: [
        y ? "Show fewer" : `Show ${c.length - re} more`,
        /* @__PURE__ */ s(De, { className: t.moreIcon, "data-flip": y || void 0 })
      ] })
    ] }) }) })
  ] });
}
function oa({ uid: e, suite: a, evalCase: n, result: i, open: r, onToggle: d, triage: u, busy: c, onTriage: l, onUndo: m, tracker: h }) {
  const y = `${e}-row-${n.id}`, v = X(n, i), M = u?.kind === "expected" ? "Expected" : u?.kind === "issue" ? u.key : null, $ = `. ${n.category}. ${a.baseline.version} ${n.baseline}, ${a.candidate.version} ${i ? i.outcome : "not run"}` + (v === "same" ? "" : `, ${v}`) + (u?.kind === "expected" ? ". Marked as expected" : u?.kind === "issue" ? `. Issue ${u.key}` : ""), S = /* @__PURE__ */ o(q, { children: [
    /* @__PURE__ */ o("span", { className: t.trans, "aria-hidden": "true", children: [
      /* @__PURE__ */ s(A, { outcome: n.baseline }),
      /* @__PURE__ */ s(Ce, { className: t.transArrow }),
      /* @__PURE__ */ s(A, { outcome: i?.outcome, strong: v === "regression" })
    ] }),
    /* @__PURE__ */ o("span", { className: t.rowTitle, children: [
      n.title,
      /* @__PURE__ */ s("span", { className: t.srOnly, children: $ })
    ] }),
    M && /* @__PURE__ */ o("span", { className: t.rowTag, "aria-hidden": "true", children: [
      u?.kind === "issue" && h?.mark ? /* @__PURE__ */ s("span", { className: t.trackerMark, children: h.mark }) : /* @__PURE__ */ s(ue, {}),
      /* @__PURE__ */ s("span", { className: t.rowTagText, children: M })
    ] }),
    /* @__PURE__ */ s("span", { className: t.rowCategory, "aria-hidden": "true", children: n.category })
  ] });
  return Te(n) ? /* @__PURE__ */ o(q, { children: [
    /* @__PURE__ */ o("button", { type: "button", id: y, className: t.rowButton, "aria-expanded": r, "aria-controls": `${y}-panel`, onClick: d, children: [
      S,
      /* @__PURE__ */ s(De, { className: t.chevron })
    ] }),
    /* @__PURE__ */ s(sa, { open: r, id: `${y}-panel`, role: "region", "aria-labelledby": y, className: t.detailWrap, children: /* @__PURE__ */ s(Wn, { suite: a, evalCase: n, result: i, triage: u, busy: c, onTriage: l, onUndo: m, tracker: h }) })
  ] }) : /* @__PURE__ */ o("div", { id: y, className: t.rowStatic, children: [
    S,
    /* @__PURE__ */ s("span", { className: t.chevronSpace, "aria-hidden": "true" })
  ] });
}
const ia = {};
function Na({
  suite: e,
  runs: a,
  run: n,
  onRun: i,
  onStop: r,
  triage: d = ia,
  onTriage: u,
  onUndoTriage: c,
  tracker: l,
  filter: m,
  defaultFilter: h = "regressions",
  onFilterChange: y,
  className: v
}) {
  const M = Xe(), [$, S] = E(h), z = m ?? $, w = (p) => {
    m === void 0 && S(p), p !== z && y?.(p);
  }, [x, k] = E(!1), [T, j] = E(null), g = V(() => new Set(T ? [T] : []), [T]), [f, I] = E(/* @__PURE__ */ new Map()), [F, Y] = E(!1), [oe, N] = E(""), b = n?.status ?? "idle", H = n?.id ?? "", { results: B, order: ve } = V(() => {
    const p = /* @__PURE__ */ new Map(), _ = [];
    for (const L of n?.results ?? [])
      p.has(L.caseId) || _.push(L.caseId), p.set(L.caseId, L);
    return { results: p, order: _ };
  }, [n?.results]), Ae = V(
    () => new Set(b === "running" ? (n?.inFlight ?? []).filter((p) => !B.has(p)) : []),
    [b, n?.inFlight, B]
  ), C = V(() => mt(e, B, ve), [e, B, ve]), P = e.cases.length, se = Z(C.tally.passed, P), ie = Z(C.tally.baselinePassed, P), ce = V(() => le(z, C), [z, e, C]), je = V(() => new Set(ce), [ce]), Fe = {
    all: P,
    failed: C.failed.length,
    regressions: C.regressions.length,
    improved: C.improved.length
  }, Ne = R(`${H}|${b}`);
  ee(() => {
    const p = `${H}|${b}`;
    if (Ne.current !== p) {
      if (Ne.current = p, b === "running") N(`Running ${P} cases`);
      else if (b === "stopped") N(`Run stopped after ${B.size} of ${P} cases`);
      else if (b === "failed") N(`Run failed${n?.error ? `: ${n.error}` : ""}. Try again.`);
      else if (b === "done") {
        const _ = se - ie, L = W(_) === "flat" ? `level with ${e.baseline.version}` : `${_ > 0 ? "up" : "down"} ${O(Math.abs(_))} points against ${e.baseline.version}`;
        N(
          `Run finished. Score ${O(se)} percent, ${L}. ${G(C.regressions.length, "regression", "regressions")}, ${C.improved.length} improved.`
        );
      }
    }
  });
  const Ee = async () => {
    if (!(!i || F)) {
      Y(!0);
      try {
        await i();
      } catch (p) {
        N(`The run could not start${p instanceof Error && p.message ? `: ${p.message}` : ""}.`);
      } finally {
        Y(!1);
      }
    }
  }, Oe = (p) => j((_) => _ === p ? null : p), Pe = (p) => {
    w(p), k(!1);
  }, de = R(null), He = (p) => {
    const _ = e.cases.find((D) => D.id === p);
    if (!_) return;
    let L = z;
    if (!le(L, C).includes(p)) {
      const D = X(_, B.get(p));
      L = D === "regression" ? "regressions" : D === "improved" ? "improved" : B.get(p)?.outcome !== "pass" ? "failed" : "all";
    }
    w(L), k(le(L, C).indexOf(p) >= re || L === z && x), j(p), de.current = p;
  };
  te(() => {
    const p = de.current;
    if (!p) return;
    de.current = null;
    const _ = document.getElementById(`${M}-row-${p}`);
    _?.focus({ preventScroll: !0 }), _?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  const ne = (p) => e.cases.find((_) => _.id === p)?.title ?? p, be = R(d);
  ee(() => {
    const p = be.current;
    if (be.current = d, p !== d)
      for (const _ of /* @__PURE__ */ new Set([...Object.keys(p), ...Object.keys(d)])) {
        const L = p[_], D = d[_];
        if (!(L?.kind === D?.kind && (D?.kind !== "issue" || L.key === D.key)))
          if (D?.kind === "expected") N(`${ne(_)} marked as expected`);
          else if (D?.kind === "issue") N(`Issue ${D.key} opened${l ? ` in ${l.name}` : ""} for ${ne(_)}`);
          else {
            const ke = e.cases.find((Je) => Je.id === _), $e = ke ? X(ke, B.get(_)) : "same";
            N(`${ne(_)} ${$e === "regression" ? "is a regression again" : $e === "improved" ? "is improved again" : "is no longer marked as expected"}`);
          }
      }
  }, [d]);
  const ye = (p, _) => I((L) => {
    const D = new Map(L);
    return _ ? D.set(p, _) : D.delete(p), D;
  }), Ke = async (p, _) => {
    if (u) {
      ye(p, _);
      try {
        await u(p, _);
      } catch {
        N(`Could not ${_ === "expected" ? "mark" : "open an issue for"} ${ne(p)}. Try again.`);
      } finally {
        ye(p, null);
      }
    }
  }, Ue = C.regressions.filter((p) => d[p]).length, Ve = b === "done" || b === "stopped", qe = (p) => Ve && z !== "all" && !je.has(p), Ge = (p) => Te(p) && B.has(p.id), J = b === "running", We = J ? "Stop run" : `${b === "idle" ? "Run" : b === "failed" ? "Try again" : "Run again"}, ${P} cases`, { candidate: K, baseline: U, judge: ze } = e;
  return /* @__PURE__ */ s("div", { className: [t.root, v].filter(Boolean).join(" "), "data-eval-suite-root": "", children: /* @__PURE__ */ o("section", { className: t.card, "aria-labelledby": `${M}-title`, "aria-busy": b === "running" || void 0, children: [
    /* @__PURE__ */ o("header", { className: t.header, children: [
      /* @__PURE__ */ s("h2", { id: `${M}-title`, className: t.title, children: e.name }),
      /* @__PURE__ */ o("p", { className: t.subtitle, children: [
        /* @__PURE__ */ o("span", { children: [
          K.version,
          " against ",
          U.version
        ] }),
        /* @__PURE__ */ s("span", { className: t.subDot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ s("span", { children: G(P, "test case", "test cases") })
      ] }),
      i && /* @__PURE__ */ o(
        ae,
        {
          size: "sm",
          variant: J ? "secondary" : "primary",
          className: t.run,
          "aria-label": We,
          loading: F,
          disabled: J && !r,
          onClick: () => J ? r?.() : void Ee(),
          children: [
            J ? /* @__PURE__ */ s(zt, { "data-fill": "" }) : b === "idle" ? /* @__PURE__ */ s(yt, { "data-fill": "" }) : /* @__PURE__ */ s(Le, {}),
            J ? "Stop" : b === "idle" ? "Run" : b === "failed" ? "Try again" : "Run again"
          ]
        }
      ),
      /* @__PURE__ */ o("div", { className: t.meta, children: [
        /* @__PURE__ */ o("span", { className: t.metaItem, children: [
          /* @__PURE__ */ s("span", { className: t.metaKey, children: K.version }),
          /* @__PURE__ */ o("span", { className: t.chip, children: [
            /* @__PURE__ */ s(Q, { model: K.model, className: t.mark }),
            /* @__PURE__ */ s("span", { className: t.chipName, children: K.model.name }),
            /* @__PURE__ */ s("span", { className: t.chipVersion, children: K.version })
          ] })
        ] }),
        /* @__PURE__ */ s("span", { className: t.metaAgainst, children: "against" }),
        /* @__PURE__ */ o("span", { className: t.metaItem, children: [
          /* @__PURE__ */ s("span", { className: t.metaKey, children: U.version }),
          /* @__PURE__ */ o("span", { className: t.chip, children: [
            /* @__PURE__ */ s(Q, { model: U.model, className: t.mark }),
            /* @__PURE__ */ s("span", { className: t.chipName, children: U.model.name }),
            /* @__PURE__ */ s("span", { className: t.chipVersion, children: U.version })
          ] })
        ] }),
        /* @__PURE__ */ s("span", { className: t.metaDivider, "aria-hidden": "true" }),
        /* @__PURE__ */ o("span", { className: t.metaItem, children: [
          /* @__PURE__ */ s("span", { className: t.metaKey, "data-keep": "", children: "Judge" }),
          /* @__PURE__ */ o("span", { className: t.chip, children: [
            /* @__PURE__ */ s(Q, { model: ze, className: t.mark }),
            /* @__PURE__ */ s("span", { className: t.chipName, children: ze.name })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o("div", { className: t.summary, children: [
      /* @__PURE__ */ s(
        Un,
        {
          status: b,
          run: H,
          score: se,
          baselineScore: ie,
          scored: B.size,
          total: P,
          baselineVersion: U.version
        }
      ),
      /* @__PURE__ */ s(qn, { runs: a, version: K.version, current: b === "done" ? se : null, baselineScore: ie }),
      /* @__PURE__ */ s(Vn, { status: b, run: H, costUsd: C.costUsd, seconds: n?.seconds ?? 0, estimate: e.estimate })
    ] }),
    /* @__PURE__ */ s(
      Xn,
      {
        categories: C.categories,
        tally: C.tally,
        regressions: C.regressions.length,
        status: b,
        run: H,
        results: B,
        inFlight: Ae,
        dimmed: qe,
        selected: g,
        clickable: Ge,
        onOpen: He,
        baselineVersion: U.version,
        candidateVersion: K.version
      }
    ),
    /* @__PURE__ */ s(
      ra,
      {
        uid: M,
        suite: e,
        status: b,
        filter: z,
        onFilter: Pe,
        counts: Fe,
        ids: ce,
        results: B,
        open: g,
        onToggle: Oe,
        expanded: x,
        onExpanded: k,
        triage: d,
        busy: f,
        onTriage: u && Ke,
        onUndo: c,
        tracker: l,
        triaged: Ue
      }
    ),
    /* @__PURE__ */ s("p", { className: t.srOnly, role: "status", "aria-live": "polite", children: oe })
  ] }) });
}
export {
  Na as EvalSuite
};
