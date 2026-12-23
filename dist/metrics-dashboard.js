import "./metrics-dashboard.css";
import "./pui-foundation.css";
import { jsxs as l, jsx as t, Fragment as Me } from "react/jsx-runtime";
import { inputHints as ct, isComposing as it } from "@ui-sdk/core";
/* empty css                               */
import { useRef as O, useState as R, useLayoutEffect as fe, useId as Pe, useEffect as ge, useCallback as Mt } from "react";
import { IconButton as dt, Button as ce } from "./button.js";
import { u as me } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as $t } from "./chunks/use-reduced-motion-D6botKIT.js";
import { A as Fe } from "./chunks/animated-counter-F8TriplE.js";
import { S as et, T as St } from "./chunks/spring-COn8k6aB.js";
import { IconRotate as Tt, IconCopy as Dt, IconX as Lt, IconWorld as At, IconLink as It, IconArrowDown as Rt, IconArrowDownRight as Vt, IconArrowUpRight as Bt, IconFilter as Ft, IconDownload as zt, IconMenu as Et, IconActivity as Pt, IconCalendarEvent as Ht, IconCalendarWeek as Ot, IconPlus as Kt, IconBookmark as Gt, IconTarget as Ut, IconDevices as Wt, IconMapPin as Xt, IconDirections as Zt, IconFileText as jt, IconLayoutDashboard as Jt, IconSearch as Qt, IconSelector as Yt, IconChevronRight as ea, IconChevronDown as ta, IconLayoutSidebar as aa } from "@tabler/icons-react";
import { u as na } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { DropdownMenu as ze } from "./dropdown-menu.js";
import { g as oa, c as sa } from "./chunks/keyboard-CWo-RCLL.js";
import { SegmentedControl as pt } from "./segmented-control.js";
import { Switch as la } from "./switch.js";
import { StatCard as ra } from "./stat-card.js";
import { SearchField as ca } from "./search-field.js";
const ia = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], da = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], He = (a) => {
  const [n, s, r] = a.split("-").map(Number);
  return new Date(n, s - 1, r);
}, tt = (a) => String(a).padStart(2, "0"), le = (a, n) => {
  const s = He(a);
  return s.setDate(s.getDate() + n), `${s.getFullYear()}-${tt(s.getMonth() + 1)}-${tt(s.getDate())}`;
}, ne = (a) => {
  const n = He(a);
  return `${ia[n.getMonth()]} ${n.getDate()}`;
}, at = (a) => `${da[He(a).getDay()]}, ${ne(a)}`, $e = (a, n) => `${ne(a)} to ${ne(n)}`, ut = [
  { key: "7d", label: "Last 7 days", short: "7d" },
  { key: "30d", label: "Last 30 days", short: "30d" },
  { key: "90d", label: "Last 90 days", short: "90d" },
  { key: "mtd", label: "Month to date", short: "MTD" },
  { key: "lastMonth", label: "Last month", short: "Last mo" }
], ht = (a) => ut.find((n) => n.key === a), Se = (a) => typeof a == "string" ? ht(a).label : $e(a.from, a.to), mt = (a) => typeof a == "string" ? ht(a).short : $e(a.from, a.to), re = (a) => typeof a == "string" ? a : `${a.from}/${a.to}`, Q = {
  page: { name: "Page", column: "Page", one: "page", many: "pages", filter: "Page", top: "Top pages" },
  entry: { name: "Entry page", column: "Entry page", one: "entry page", many: "entry pages", filter: "Entry page", top: "Top entry pages" },
  source: { name: "Source", column: "Source", one: "referrer", many: "referrers", filter: "Source", top: "Top sources" },
  campaign: { name: "Campaign", column: "Campaign", one: "campaign", many: "campaigns", filter: "Campaign", top: "Top campaigns" },
  country: { name: "Country", column: "Country", one: "country", many: "countries", filter: "Country", top: "Top countries" },
  city: { name: "City", column: "City", one: "city", many: "cities", filter: "City", top: "Top cities" },
  device: { name: "Device", column: "Device", one: "device type", many: "device types", filter: "Device", top: "Top devices" },
  browser: { name: "Browser", column: "Browser", one: "browser", many: "browsers", filter: "Browser", top: "Top browsers" },
  os: { name: "OS", column: "OS", one: "system", many: "systems", filter: "OS", top: "Top systems" }
}, pa = ["page", "source", "campaign", "country", "device", "browser", "os"], ae = (a) => `${a.dim}:${a.id}`, nt = (a) => a.map(ae).sort().join(","), ua = (a, n, s) => re(a.range) === re(n) && nt(a.filters) === nt(s), ha = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }), K = (a) => ha.format(Math.round(a)), J = (a) => `${(Math.round(a * 10) / 10).toFixed(1)}%`, ie = (a) => {
  const n = Math.round(a);
  return n < 60 ? `${n}s` : `${Math.floor(n / 60)}m ${String(n % 60).padStart(2, "0")}s`;
}, ma = (a) => {
  const n = a * 100;
  return n >= 9.95 ? `${Math.round(n)}` : (Math.round(n * 10) / 10).toFixed(1);
};
function be(a, n) {
  return a === "bounce" ? J(n) : a === "duration" ? ie(n) : K(n);
}
const ve = [
  { key: "visitors", label: "Visitors" },
  { key: "pageviews", label: "Page views" },
  { key: "signups", label: "Signups" },
  { key: "bounce", label: "Bounce rate" },
  { key: "duration", label: "Visit duration" }
], _t = (a) => a !== "bounce" && a !== "duration";
function _a(a, n, s) {
  if (a === "bounce") {
    const d = n - s;
    return { text: `${Math.abs(Math.round(d * 10) / 10).toFixed(1)} pts`, up: d >= 0, good: d < 0 };
  }
  const r = s ? n / s - 1 : 0;
  return { text: J(Math.abs(r * 100)), up: r >= 0, good: r >= 0 };
}
const Oe = (a) => ({ text: J(Math.abs(a * 100)), up: a >= 0, good: a >= 0 }), fa = [1, 2, 2.5, 5, 10];
function ot(a, n = fa, s = 0) {
  if (a <= 0) return 1;
  const r = 10 ** Math.floor(Math.log10(a));
  for (const d of n) if (d * r >= a * (1 - s)) return d * r;
  return 10 * r;
}
function ga(a, n) {
  const s = Math.max(...n, 0);
  if (_t(a)) {
    const p = ot(s / 3);
    return [0, p, 2 * p, 3 * p];
  }
  const r = n.length ? Math.min(...n) : 0, d = Math.max(s - r, a === "duration" ? 1 : 0.1), f = ot(d / 1.5, [1, 2, 5, 10], 0.02), k = Math.max(0, Math.floor((r - 0.85 * d) / f) * f);
  return [0, 1, 2, 3].map((p) => k + p * f);
}
function ba(a, n) {
  return a === "bounce" ? `${Number(n.toFixed(1))}%` : a === "duration" ? ie(n) : n >= 1e3 ? `${Number((n / 1e3).toFixed(1))}K` : `${Number(n.toFixed(1))}`;
}
function va(a, n = 7) {
  if (a <= 1) return a ? [0] : [];
  const s = Math.max(1, Math.ceil(a / Math.max(2, n))), r = [];
  for (let d = 0; d < a - 1; d += s) (a - 1 - d >= s / 2 || d === 0) && r.push(d);
  return r.push(a - 1), r;
}
function Ee(a, n) {
  const s = a.length;
  if (!s) return "";
  const r = (o) => o.toFixed(1);
  if (s === 1) return `M${r(a[0])} ${r(n[0])}`;
  const d = (o) => o < 0 ? -1 : 1, f = (o, g) => {
    const v = a[o + 1] - a[o];
    return v ? (3 * (n[o + 1] - n[o]) / v - g) / 2 : g;
  }, k = (o) => {
    const g = a[o] - a[o - 1], v = a[o + 1] - a[o], C = (n[o] - n[o - 1]) / (g || (v < 0 ? -0 : 0)), x = (n[o + 1] - n[o]) / (v || (g < 0 ? -0 : 0)), $ = (C * v + x * g) / (g + v);
    return (d(C) + d(x)) * Math.min(Math.abs(C), Math.abs(x), 0.5 * Math.abs($)) || 0;
  }, p = new Array(s);
  if (s === 2)
    p[0] = p[1] = (n[1] - n[0]) / (a[1] - a[0]);
  else {
    for (let o = 1; o < s - 1; o++) p[o] = k(o);
    p[0] = f(0, p[1]), p[s - 1] = (() => {
      const o = a[s - 1] - a[s - 2];
      return o ? (3 * (n[s - 1] - n[s - 2]) / o - p[s - 2]) / 2 : p[s - 2];
    })();
  }
  let N = `M${r(a[0])} ${r(n[0])}`;
  for (let o = 0; o < s - 1; o++) {
    const g = (a[o + 1] - a[o]) / 3;
    N += ` C${r(a[o] + g)} ${r(n[o] + g * p[o])} ${r(a[o + 1] - g)} ${r(n[o + 1] - g * p[o + 1])} ${r(a[o + 1])} ${r(n[o + 1])}`;
  }
  return N;
}
function ya(a) {
  const n = a.metrics, s = ["date,visitors,pageviews,signups,bounce,duration"];
  return n.visitors.daily.forEach((r, d) => {
    s.push(
      [le(a.from, d), Math.round(r), Math.round(n.pageviews.daily[d]), Math.round(n.signups.daily[d]), (Math.round(n.bounce.daily[d] * 10) / 10).toFixed(1), Math.round(n.duration.daily[d])].join(",")
    );
  }), s.join(`
`);
}
function Na(a) {
  const n = (r) => /[",\n]/.test(r) ? `"${r.replace(/"/g, '""')}"` : r, s = ["name,visitors,change,pageviews,bounce,duration,signups"];
  for (const r of a)
    s.push([n(r.label), Math.round(r.visitors), (r.change * 100).toFixed(1), Math.round(r.pageviews), r.bounce.toFixed(1), Math.round(r.duration), Math.round(r.signups)].join(","));
  return s.join(`
`);
}
const wa = "_screen_1qf9p_1", ka = "_srOnly_1qf9p_56", qa = "_shell_1qf9p_70", Ca = "_sidebar_1qf9p_80", xa = "_top_1qf9p_93", Ma = "_workspace_1qf9p_103", $a = "_workspaceMark_1qf9p_120", Sa = "_mark_1qf9p_131", Ta = "_railExpand_1qf9p_151", Da = "_workspaceName_1qf9p_157", La = "_workspaceChevron_1qf9p_164", Aa = "_iconButton_1qf9p_172", Ia = "_topToggle_1qf9p_186", Ra = "_searchRow_1qf9p_191", Va = "_search_1qf9p_191", Ba = "_searchIcon_1qf9p_218", Fa = "_searchInput_1qf9p_222", za = "_kbd_1qf9p_241", Ea = "_kbdKey_1qf9p_247", Pa = "_sidebarScroll_1qf9p_260", Ha = "_sidebarScrollInner_1qf9p_269", Oa = "_nav_1qf9p_276", Ka = "_views_1qf9p_277", Ga = "_item_1qf9p_283", Ua = "_viewRow_1qf9p_284", Wa = "_itemMarker_1qf9p_317", Xa = "_viewGlyph_1qf9p_318", Za = "_itemIcon_1qf9p_331", ja = "_itemLabel_1qf9p_335", Ja = "_viewLabel_1qf9p_336", Qa = "_itemCount_1qf9p_344", Ya = "_viewMeta_1qf9p_345", en = "_section_1qf9p_352", tn = "_sectionHead_1qf9p_357", an = "_sectionToggle_1qf9p_365", nn = "_sectionIcon_1qf9p_381", on = "_sectionText_1qf9p_385", sn = "_sectionChevron_1qf9p_390", ln = "_sectionAction_1qf9p_405", rn = "_sectionBody_1qf9p_421", cn = "_sectionContent_1qf9p_435", dn = "_bottom_1qf9p_440", pn = "_fold_1qf9p_447", un = "_onlineNow_1qf9p_452", hn = "_onlineIcon_1qf9p_456", mn = "_account_1qf9p_461", _n = "_avatar_1qf9p_477", fn = "_initials_1qf9p_496", gn = "_accountText_1qf9p_503", bn = "_accountName_1qf9p_510", vn = "_accountDetail_1qf9p_511", yn = "_accountChevron_1qf9p_526", Nn = "_body_1qf9p_600", wn = "_main_1qf9p_608", kn = "_header_1qf9p_622", qn = "_headerRow_1qf9p_627", Cn = "_menuButton_1qf9p_636", xn = "_crumbs_1qf9p_642", Mn = "_crumb_1qf9p_642", $n = "_crumbText_1qf9p_660", Sn = "_crumbSep_1qf9p_667", Tn = "_title_1qf9p_671", Dn = "_headerActions_1qf9p_678", Ln = "_menuAnchor_1qf9p_686", An = "_triggerLabel_1qf9p_695", In = "_triggerText_1qf9p_700", Rn = "_triggerShort_1qf9p_706", Vn = "_triggerChevron_1qf9p_711", Bn = "_trigger_1qf9p_695", Fn = "_page_1qf9p_730", zn = "_toolbar_1qf9p_738", En = "_chips_1qf9p_750", Pn = "_chipTools_1qf9p_760", Hn = "_chip_1qf9p_750", On = "_rowMarker_1qf9p_796", Kn = "_chipDim_1qf9p_802", Gn = "_chipValue_1qf9p_807", Un = "_chipX_1qf9p_815", Wn = "_toolbarNote_1qf9p_820", Xn = "_popover_1qf9p_826", Zn = "_filterSearch_1qf9p_849", jn = "_filterList_1qf9p_874", Jn = "_filterGroup_1qf9p_882", Qn = "_filterOption_1qf9p_890", Yn = "_optionMarker_1qf9p_904", eo = "_optionLabel_1qf9p_911", to = "_filterEmpty_1qf9p_919", ao = "_pageBody_1qf9p_927", no = "_scroller_1qf9p_934", oo = "_content_1qf9p_950", so = "_chartCard_1qf9p_960", lo = "_card_1qf9p_961", ro = "_tableWrap_1qf9p_962", co = "_kpiStrip_1qf9p_974", io = "_kpis_1qf9p_983", po = "_kpi_1qf9p_974", uo = "_kpiLabel_1qf9p_1019", ho = "_kpiValue_1qf9p_1026", mo = "_detailValue_1qf9p_1027", _o = "_duration_1qf9p_1040", fo = "_delta_1qf9p_1045", go = "_chartBody_1qf9p_1068", bo = "_chartHead_1qf9p_1074", vo = "_legend_1qf9p_1084", yo = "_swatch_1qf9p_1096", No = "_swatchPrevious_1qf9p_1097", wo = "_chartTools_1qf9p_1110", ko = "_chartHint_1qf9p_1117", qo = "_plot_1qf9p_1122", Co = "_yAxis_1qf9p_1130", xo = "_chartArea_1qf9p_1142", Mo = "_grid_1qf9p_1155", $o = "_band_1qf9p_1173", So = "_svg_1qf9p_1181", To = "_area_1qf9p_1196", Do = "_sparkArea_1qf9p_1197", Lo = "_previous_1qf9p_1201", Ao = "_line_1qf9p_1210", Io = "_sparkLine_1qf9p_1211", Ro = "_crosshair_1qf9p_1219", Vo = "_dot_1qf9p_1233", Bo = "_dotPrevious_1qf9p_1234", Fo = "_tooltip_1qf9p_1252", zo = "_tooltipDate_1qf9p_1269", Eo = "_tooltipRow_1qf9p_1273", Po = "_tooltipLabel_1qf9p_1281", Ho = "_tooltipValue_1qf9p_1285", Oo = "_tooltipDelta_1qf9p_1290", Ko = "_xAxis_1qf9p_1298", Go = "_cards_1qf9p_1314", Uo = "_goalsCard_1qf9p_1327", Wo = "_cardHead_1qf9p_1331", Xo = "_cardTabs_1qf9p_1340", Zo = "_cardTitle_1qf9p_1344", jo = "_cardColumn_1qf9p_1351", Jo = "_goalCols_1qf9p_1352", Qo = "_list_1qf9p_1360", Yo = "_listRow_1qf9p_1367", es = "_cellButton_1qf9p_1368", ts = "_tr_1qf9p_695", as = "_bar_1qf9p_1395", ns = "_rowName_1qf9p_1405", os = "_rowShare_1qf9p_1413", ss = "_rowValue_1qf9p_1426", ls = "_logo_1qf9p_1440", rs = "_logoMuted_1qf9p_1444", cs = "_code_1qf9p_1448", is = "_cardFoot_1qf9p_1455", ds = "_cardEmpty_1qf9p_1468", ps = "_goalRow_1qf9p_1481", us = "_goalText_1qf9p_1489", hs = "_goalDetail_1qf9p_1496", ms = "_goalRate_1qf9p_1504", _s = "_meter_1qf9p_1513", fs = "_tablePage_1qf9p_1533", gs = "_tableTools_1qf9p_1537", bs = "_tableCount_1qf9p_1547", vs = "_tableSearch_1qf9p_1551", ys = "_table_1qf9p_962", Ns = "_colName_1qf9p_1578", ws = "_sortButton_1qf9p_1608", ks = "_sortIcon_1qf9p_1623", qs = "_thText_1qf9p_1640", Cs = "_cellMuted_1qf9p_1644", xs = "_empty_1qf9p_1650", Ms = "_tableFoot_1qf9p_1656", $s = "_goalsTable_1qf9p_1662", Ss = "_detail_1qf9p_1027", Ts = "_detailClose_1qf9p_1700", Ds = "_detailBody_1qf9p_1707", Ls = "_detailScroll_1qf9p_1715", As = "_detailTitle_1qf9p_1723", Is = "_detailSub_1qf9p_1735", Rs = "_detailFigure_1qf9p_1740", Vs = "_detailUnit_1qf9p_1751", Bs = "_spark_1qf9p_1197", Fs = "_sparkAxis_1qf9p_1767", zs = "_stats_1qf9p_1775", Es = "_detailListTitle_1qf9p_1801", Ps = "_detailList_1qf9p_1801", Hs = "_detailActions_1qf9p_1825", Os = "_detailButton_1qf9p_1833", Ks = "_colSignups_1qf9p_1870", Gs = "_colDuration_1qf9p_1876", Us = "_colViews_1qf9p_1877", Ws = "_exportLabel_1qf9p_1891", Xs = "_colChange_1qf9p_1923", Zs = "_colBounce_1qf9p_1924", js = "_scrim_1qf9p_1950", e = {
  screen: wa,
  srOnly: ka,
  shell: qa,
  sidebar: Ca,
  top: xa,
  workspace: Ma,
  workspaceMark: $a,
  mark: Sa,
  railExpand: Ta,
  workspaceName: Da,
  workspaceChevron: La,
  iconButton: Aa,
  topToggle: Ia,
  searchRow: Ra,
  search: Va,
  searchIcon: Ba,
  searchInput: Fa,
  kbd: za,
  kbdKey: Ea,
  sidebarScroll: Pa,
  sidebarScrollInner: Ha,
  nav: Oa,
  views: Ka,
  item: Ga,
  viewRow: Ua,
  itemMarker: Wa,
  viewGlyph: Xa,
  itemIcon: Za,
  itemLabel: ja,
  viewLabel: Ja,
  itemCount: Qa,
  viewMeta: Ya,
  section: en,
  sectionHead: tn,
  sectionToggle: an,
  sectionIcon: nn,
  sectionText: on,
  sectionChevron: sn,
  sectionAction: ln,
  sectionBody: rn,
  sectionContent: cn,
  bottom: dn,
  fold: pn,
  onlineNow: un,
  onlineIcon: hn,
  account: mn,
  avatar: _n,
  initials: fn,
  accountText: gn,
  accountName: bn,
  accountDetail: vn,
  accountChevron: yn,
  body: Nn,
  main: wn,
  header: kn,
  headerRow: qn,
  menuButton: Cn,
  crumbs: xn,
  crumb: Mn,
  crumbText: $n,
  crumbSep: Sn,
  title: Tn,
  headerActions: Dn,
  menuAnchor: Ln,
  export: "_export_1qf9p_691",
  triggerLabel: An,
  triggerText: In,
  triggerShort: Rn,
  triggerChevron: Vn,
  trigger: Bn,
  static: "_static_1qf9p_722",
  page: Fn,
  toolbar: zn,
  chips: En,
  chipTools: Pn,
  chip: Hn,
  rowMarker: On,
  chipDim: Kn,
  chipValue: Gn,
  chipX: Un,
  toolbarNote: Wn,
  popover: Xn,
  filterSearch: Zn,
  filterList: jn,
  filterGroup: Jn,
  filterOption: Qn,
  optionMarker: Yn,
  optionLabel: eo,
  filterEmpty: to,
  pageBody: ao,
  scroller: no,
  content: oo,
  chartCard: so,
  card: lo,
  tableWrap: ro,
  kpiStrip: co,
  kpis: io,
  kpi: po,
  kpiLabel: uo,
  kpiValue: ho,
  detailValue: mo,
  duration: _o,
  delta: fo,
  chartBody: go,
  chartHead: bo,
  legend: vo,
  swatch: yo,
  swatchPrevious: No,
  chartTools: wo,
  chartHint: ko,
  plot: qo,
  yAxis: Co,
  chartArea: xo,
  grid: Mo,
  band: $o,
  svg: So,
  area: To,
  sparkArea: Do,
  previous: Lo,
  line: Ao,
  sparkLine: Io,
  crosshair: Ro,
  dot: Vo,
  dotPrevious: Bo,
  tooltip: Fo,
  tooltipDate: zo,
  tooltipRow: Eo,
  tooltipLabel: Po,
  tooltipValue: Ho,
  tooltipDelta: Oo,
  xAxis: Ko,
  cards: Go,
  goalsCard: Uo,
  cardHead: Wo,
  cardTabs: Xo,
  cardTitle: Zo,
  cardColumn: jo,
  goalCols: Jo,
  list: Qo,
  listRow: Yo,
  cellButton: es,
  tr: ts,
  bar: as,
  rowName: ns,
  rowShare: os,
  rowValue: ss,
  logo: ls,
  logoMuted: rs,
  code: cs,
  cardFoot: is,
  cardEmpty: ds,
  goalRow: ps,
  goalText: us,
  goalDetail: hs,
  goalRate: ms,
  meter: _s,
  tablePage: fs,
  tableTools: gs,
  tableCount: bs,
  tableSearch: vs,
  table: ys,
  colName: Ns,
  sortButton: ws,
  sortIcon: ks,
  thText: qs,
  cellMuted: Cs,
  empty: xs,
  tableFoot: Ms,
  goalsTable: $s,
  detail: Ss,
  detailClose: Ts,
  detailBody: Ds,
  detailScroll: Ls,
  detailTitle: As,
  detailSub: Is,
  detailFigure: Rs,
  detailUnit: Vs,
  spark: Bs,
  sparkAxis: Fs,
  stats: zs,
  detailListTitle: Es,
  detailList: Ps,
  detailActions: Hs,
  detailButton: Os,
  colSignups: Ks,
  colDuration: Gs,
  colViews: Us,
  exportLabel: Ws,
  colChange: Xs,
  colBounce: Zs,
  scrim: js
}, xe = 1e3, _e = 240, st = 17.5;
function Js({ id: a, data: n, metric: s, compare: r, dataKey: d, reduced: f, onZoom: k }) {
  const p = n.metrics[s].daily, N = n.metrics[s].previousDaily, o = p.length, g = (i) => le(n.from, i), v = ga(s, r ? [...p, ...N] : p), C = v[0], x = v[3], $ = O(null), w = O({ area: null, line: null, prev: null }), [y, I] = R({ width: 0, height: 0 }), { width: V } = y, [F, c] = R(null), [b, M] = R(null), [A, T] = R(null), [Y, _] = R(""), D = O(null), U = ve.find((i) => i.key === s).label, u = O(null), P = O(() => {
  });
  if (!u.current) {
    const i = new et(C, { omega: st, eps: 5e-4 }), h = new et(x, { omega: st, eps: 5e-4 }), q = new St((X) => (i.step(X), h.step(X), P.current(), !(i.resting && h.resting)));
    u.current = { lo: i, hi: h, ticker: q, key: d };
  }
  const z = p.map((i, h) => o > 1 ? h / (o - 1) * xe : xe / 2), Z = (i, h, q) => _e * (1 - (i - h) / (q - h || 1)), de = (i, h) => {
    const q = Ee(z, p.map((X) => Z(X, i, h)));
    return { line: q, area: `${q} L${xe} ${_e} L0 ${_e} Z`, prev: Ee(z, N.map((X) => Z(X, i, h))) };
  };
  P.current = () => {
    const i = u.current, h = de(i.lo.x, i.hi.x), q = w.current;
    q.line?.setAttribute("d", h.line), q.area?.setAttribute("d", h.area), q.prev?.setAttribute("d", h.prev);
  }, fe(() => {
    const i = u.current, h = i.key === d;
    if (i.key = d, !h || f) {
      i.ticker.stop(), i.lo.snap(C), i.hi.snap(x), P.current();
      return;
    }
    i.lo.target = C, i.hi.target = x, P.current(), i.ticker.kick();
  }, [C, x, d, f]), fe(() => () => u.current?.ticker.stop(), []), fe(() => {
    const i = $.current, h = () => I({ width: i.clientWidth, height: i.clientHeight }), q = new ResizeObserver(h);
    return q.observe(i), h(), () => q.disconnect();
  }, []), fe(() => {
    c(null), M(null), T(null), _("");
  }, [d]);
  const pe = (i) => {
    const h = $.current.getBoundingClientRect(), q = Math.min(1, Math.max(0, (i - h.left) / (h.width || 1)));
    return Math.round(q * (o - 1));
  }, G = (i) => {
    const h = be(s, p[i]);
    _(`${at(g(i))}: ${h}${r ? `, previous ${be(s, N[i])}` : ""}`);
  }, Le = (i) => {
    if (i.button !== 0 || !o) return;
    const h = pe(i.clientX);
    D.current = { from: h, moved: !1 }, $.current.setPointerCapture(i.pointerId), T(null), c(h);
  }, j = (i) => {
    const h = pe(i.clientX);
    c(h);
    const q = D.current;
    q && h !== q.from && (q.moved = !0, T(q.from), M(h));
  }, ue = (i) => {
    const h = D.current;
    if (D.current = null, !h) return;
    const q = pe(i.clientX);
    T(null), M(null), h.moved && q !== h.from && k(g(Math.min(q, h.from)), g(Math.max(q, h.from)));
  }, Ne = (i) => {
    if (!o) return;
    const h = b ?? o - 1;
    let q = null;
    if (i.key === "ArrowLeft") q = Math.max(0, h - 1);
    else if (i.key === "ArrowRight") q = Math.min(o - 1, b === null ? o - 1 : h + 1);
    else if (i.key === "Home") q = 0;
    else if (i.key === "End") q = o - 1;
    else if (i.key === "Enter" && A !== null && b !== null && A !== b) {
      i.preventDefault(), k(g(Math.min(A, b)), g(Math.max(A, b)));
      return;
    } else if (i.key === "Escape" && A !== null) {
      i.preventDefault(), i.stopPropagation(), T(null);
      return;
    }
    q !== null && (i.preventDefault(), i.shiftKey && (i.key === "ArrowLeft" || i.key === "ArrowRight") ? A === null && T(h) : T(null), M(q), G(q));
  }, oe = F ?? b, B = oe !== null && oe >= 0 && oe < o ? oe : null, we = u.current, L = (i) => o > 1 ? i / (o - 1) * V : V / 2, W = (i) => Z(i, we.lo.target, we.hi.target) / _e * y.height, ee = A !== null && b !== null && Math.max(A, b) < o ? [Math.min(A, b), Math.max(A, b)] : null, Ae = B === null ? 0 : L(B) + 12 + 168 > V ? L(B) - 12 - 168 : L(B) + 12, se = B !== null && r && _t(s) && N[B] ? p[B] / N[B] - 1 : null, te = de(C, x);
  return /* @__PURE__ */ l("div", { className: e.plot, children: [
    /* @__PURE__ */ t("div", { className: e.yAxis, "aria-hidden": "true", children: [...v].reverse().map((i, h) => /* @__PURE__ */ t("span", { children: ba(s, i) }, h)) }),
    /* @__PURE__ */ l(
      "div",
      {
        ref: $,
        className: e.chartArea,
        tabIndex: 0,
        role: "img",
        "aria-describedby": `${a}-status`,
        "aria-label": `${U} by day. Arrow keys inspect a day; hold Shift to select days, then Enter to zoom.`,
        onPointerDown: Le,
        onPointerMove: j,
        onPointerUp: ue,
        onPointerLeave: () => !D.current && c(null),
        onKeyDown: Ne,
        onBlur: () => {
          M(null), T(null);
        },
        children: [
          /* @__PURE__ */ l("div", { className: e.grid, "aria-hidden": "true", children: [
            /* @__PURE__ */ t("span", {}),
            /* @__PURE__ */ t("span", {}),
            /* @__PURE__ */ t("span", {}),
            /* @__PURE__ */ t("span", {})
          ] }),
          ee && /* @__PURE__ */ t("span", { className: e.band, style: { left: L(ee[0]), width: L(ee[1]) - L(ee[0]) }, "aria-hidden": "true" }),
          /* @__PURE__ */ l("svg", { className: e.svg, viewBox: `0 0 ${xe} ${_e}`, preserveAspectRatio: "none", "aria-hidden": "true", children: [
            /* @__PURE__ */ t("path", { ref: (i) => {
              w.current.area = i;
            }, className: e.area, d: te.area }),
            /* @__PURE__ */ t("path", { ref: (i) => {
              w.current.prev = i;
            }, className: e.previous, d: te.prev, style: { opacity: r ? 1 : 0 } }),
            /* @__PURE__ */ t("path", { ref: (i) => {
              w.current.line = i;
            }, className: e.line, d: te.line })
          ] }, d),
          B !== null && /* @__PURE__ */ l(Me, { children: [
            /* @__PURE__ */ t("span", { className: e.crosshair, style: { left: L(B) }, "aria-hidden": "true" }),
            r && /* @__PURE__ */ t("span", { className: e.dotPrevious, style: { left: L(B), top: W(N[B]) }, "aria-hidden": "true" }),
            /* @__PURE__ */ t("span", { className: e.dot, style: { left: L(B), top: W(p[B]) }, "aria-hidden": "true" }),
            /* @__PURE__ */ l("div", { className: e.tooltip, style: { left: Ae }, "aria-hidden": "true", children: [
              /* @__PURE__ */ t("span", { className: e.tooltipDate, children: at(g(B)) }),
              /* @__PURE__ */ l("span", { className: e.tooltipRow, children: [
                /* @__PURE__ */ t("i", { className: e.swatch }),
                /* @__PURE__ */ t("span", { className: e.tooltipLabel, children: U }),
                /* @__PURE__ */ t("b", { className: e.tooltipValue, children: be(s, p[B]) })
              ] }),
              r && /* @__PURE__ */ l("span", { className: e.tooltipRow, children: [
                /* @__PURE__ */ t("i", { className: e.swatchPrevious }),
                /* @__PURE__ */ t("span", { className: e.tooltipLabel, children: "Previous" }),
                /* @__PURE__ */ t("b", { className: e.tooltipValue, children: be(s, N[B]) })
              ] }),
              se !== null && /* @__PURE__ */ t("span", { className: e.tooltipDelta, "data-bad": se < 0 ? "" : void 0, children: `${se >= 0 ? "+" : "-"}${(Math.round(Math.abs(se) * 1e3) / 10).toFixed(1)}% on the previous period` })
            ] })
          ] }),
          /* @__PURE__ */ t("span", { className: e.srOnly, id: `${a}-status`, role: "status", children: Y })
        ]
      }
    ),
    /* @__PURE__ */ t("div", { className: e.xAxis, "aria-hidden": "true", children: va(o, V ? Math.min(7, Math.floor(V / 72)) : 7).map((i, h, q) => /* @__PURE__ */ t(
      "span",
      {
        style: { left: `${o > 1 ? i / (o - 1) * 100 : 50}%`, transform: `translateX(${h === 0 ? "0%" : h === q.length - 1 ? "-100%" : "-50%"})` },
        children: ne(g(i))
      },
      i
    )) })
  ] });
}
function Qs({ values: a, label: n }) {
  const d = a.length, f = Math.max(...a, 1), k = a.map((o, g) => d > 1 ? g / (d - 1) * 300 : 300 / 2), p = a.map((o) => 8 + 64 * (1 - o / f)), N = Ee(k, p);
  return /* @__PURE__ */ l("svg", { className: e.spark, viewBox: "0 0 300 72", preserveAspectRatio: "none", role: "img", "aria-label": n, children: [
    /* @__PURE__ */ t("path", { className: e.sparkArea, d: `${N} L300 72 L0 72 Z` }),
    /* @__PURE__ */ t("path", { className: e.sparkLine, d: N })
  ] });
}
const Ys = {
  panelLeft: aa,
  chevronDown: ta,
  chevronRight: ea,
  chevronsUpDown: Yt,
  search: Qt,
  layoutDashboard: Jt,
  fileText: jt,
  signpost: Zt,
  mapPin: Xt,
  monitorSmartphone: Wt,
  target: Ut,
  bookmark: Gt,
  plus: Kt,
  calendarRange: Ot,
  calendarDays: Ht,
  activity: Pt,
  menu: Et,
  download: zt,
  listFilter: Ft,
  arrowUpRight: Bt,
  arrowDownRight: Vt,
  arrowDown: Rt,
  link2: It,
  globe: At,
  x: Lt,
  copy: Dt,
  rotateCcw: Tt
};
function S({ name: a, size: n = 16, stroke: s, className: r }) {
  const d = Ys[a];
  return /* @__PURE__ */ t(d, { size: n, strokeWidth: s ?? "var(--pui-icon-stroke, 2)", className: r, "aria-hidden": "true" });
}
const el = {
  google: {
    color: "#4285F4",
    d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
  },
  x: { d: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" },
  hackernews: {
    color: "#FF6600",
    d: "M0 24V0h24v24H0zM6.951 5.896l4.112 7.708v5.064h1.583v-4.972l4.148-7.799h-1.749l-2.457 4.875c-.372.745-.688 1.434-.688 1.434s-.297-.708-.651-1.434L8.831 5.896h-1.88z"
  },
  github: {
    d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
  },
  linkedin: {
    color: "#0A66C2",
    d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
  },
  substack: { color: "#FF6719", d: "M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" },
  youtube: {
    color: "#FF0000",
    d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
  },
  bluesky: {
    color: "#1185FE",
    d: "M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"
  }
};
function ft({ id: a, size: n = 16, logoClass: s, mutedClass: r }) {
  const d = el[a];
  return d ? /* @__PURE__ */ t("svg", { width: n, height: n, viewBox: "0 0 24 24", "aria-hidden": "true", className: s, style: d.color ? { color: d.color } : void 0, children: /* @__PURE__ */ t("path", { d: d.d, fill: "currentColor" }) }) : /* @__PURE__ */ t(S, { name: a === "direct" ? "link2" : "globe", size: n, className: r });
}
function gt() {
  return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", focusable: "false", children: /* @__PURE__ */ t("path", { d: "M11.3 12.7H18.8A7.5 7.5 0 1 1 11.3 5.2ZM12.7 11.3V3.8A7.5 7.5 0 0 1 20.2 11.3Z", fill: "currentColor", fillRule: "evenodd" }) });
}
function Te({ delta: a, compact: n }) {
  return /* @__PURE__ */ l("span", { className: e.delta, "data-good": a.good ? "" : void 0, "data-bad": a.good ? void 0 : "", "data-compact": n ? "" : void 0, children: [
    /* @__PURE__ */ t(S, { name: a.up ? "arrowUpRight" : "arrowDownRight", size: 13, stroke: 2 }),
    a.text,
    /* @__PURE__ */ t("span", { className: e.srOnly, children: `${a.up ? "up" : "down"} on the previous period` })
  ] });
}
function ye({ dim: a, id: n, code: s }) {
  return a === "source" ? /* @__PURE__ */ t("span", { className: e.rowMarker, children: /* @__PURE__ */ t(ft, { id: n, logoClass: e.logo, mutedClass: e.logoMuted }) }) : s ? /* @__PURE__ */ t("span", { className: e.rowMarker, children: /* @__PURE__ */ t("span", { className: e.code, children: s }) }) : null;
}
function tl({ target: a, detailKey: n, data: s, closing: r, reduced: d, closeRef: f, onClose: k, onAddFilter: p }) {
  const [N, o] = R(""), g = s.metrics.visitors.daily.length, v = [ne(s.from), ne(le(s.from, Math.max(0, g - 1)))], C = s.metrics.visitors.total, x = async (_) => {
    try {
      await navigator.clipboard.writeText(_);
    } catch {
    }
    o("Copied"), window.setTimeout(() => o(""), 2e3);
  };
  let $, w, y, I, V, F, c, b, M, A;
  if (a.kind === "goal") {
    const _ = a.goal;
    $ = { label: _.name }, w = `Goal, ${_.detail}`, y = _.uniques, I = "uniques", V = _.change, F = _.daily, c = `Daily uniques for ${_.name}`, b = [
      ["Total events", K(_.total)],
      ["Conversion", `${((C ? _.uniques / C : 0) * 100).toFixed(2)}%`],
      ["Per visitor", (_.uniques ? _.total / _.uniques : 0).toFixed(1)],
      ["Event name", _.event]
    ], M = _.related, A = [{ label: "Copy event name", icon: "copy", run: () => x(_.event) }];
  } else {
    const { dim: _, row: D } = a;
    $ = { code: D.code, label: D.label }, w = `${Q[_].name}, ${J((C ? D.visitors / C : 0) * 100)} of visitors`, y = D.visitors, I = "visitors", V = D.change, F = D.daily, c = `Daily visitors for ${D.label}`, b = [
      ["Page views", K(D.pageviews)],
      ["Bounce rate", J(D.bounce)],
      ["Visit duration", ie(D.duration)],
      ["Signups", K(D.signups)]
    ], M = D.related;
    const U = D.url;
    A = [
      { label: "Add filter", icon: "listFilter", primary: !0, run: () => p({ dim: _ === "entry" ? "page" : _, id: D.id, label: D.label }) },
      ...U ? [{ label: "Copy URL", icon: "copy", run: () => x(U) }] : []
    ];
  }
  const T = M?.rows ?? [], Y = Math.max(...T.map((_) => _.value), 1);
  return /* @__PURE__ */ l("aside", { className: e.detail, "aria-label": `Details for ${$.label}`, "data-closing": r ? "" : void 0, children: [
    /* @__PURE__ */ t(dt, { ref: f, variant: "ghost", size: "sm", className: e.detailClose, "aria-label": "Close details", onClick: k, children: /* @__PURE__ */ t(S, { name: "x", size: 16 }) }),
    /* @__PURE__ */ t("div", { className: e.detailBody, children: /* @__PURE__ */ l("div", { className: e.detailScroll, children: [
      /* @__PURE__ */ l("h3", { className: e.detailTitle, children: [
        $.code && /* @__PURE__ */ t("span", { className: e.code, children: $.code }),
        /* @__PURE__ */ t("span", { children: $.label })
      ] }),
      /* @__PURE__ */ t("p", { className: e.detailSub, children: w }),
      /* @__PURE__ */ l("div", { className: e.detailFigure, children: [
        /* @__PURE__ */ t("span", { className: e.detailValue, children: /* @__PURE__ */ t(Fe, { value: K(y), reduced: d }) }),
        /* @__PURE__ */ t("span", { className: e.detailUnit, children: I }),
        /* @__PURE__ */ t(Te, { delta: Oe(V) })
      ] }),
      F && F.length > 1 && /* @__PURE__ */ l(Me, { children: [
        /* @__PURE__ */ t(Qs, { values: F, label: c }),
        /* @__PURE__ */ l("div", { className: e.sparkAxis, "aria-hidden": "true", children: [
          /* @__PURE__ */ t("span", { children: v[0] }),
          /* @__PURE__ */ t("span", { children: v[1] })
        ] })
      ] }),
      /* @__PURE__ */ t("dl", { className: e.stats, children: b.map(([_, D]) => /* @__PURE__ */ l("div", { children: [
        /* @__PURE__ */ t("dt", { children: _ }),
        /* @__PURE__ */ t("dd", { children: D })
      ] }, _)) }),
      M && T.length > 0 && /* @__PURE__ */ l(Me, { children: [
        /* @__PURE__ */ t("h4", { className: e.detailListTitle, children: Q[M.dim].top }),
        /* @__PURE__ */ t("ul", { className: e.detailList, children: T.map((_) => /* @__PURE__ */ l("li", { children: [
          /* @__PURE__ */ t("span", { className: e.bar, style: { transform: `scaleX(${Number((_.value / Y).toFixed(4))})` }, "aria-hidden": "true" }),
          M.dim === "source" && /* @__PURE__ */ t(ye, { dim: "source", id: _.id }),
          /* @__PURE__ */ t("span", { className: e.rowName, children: _.label }),
          /* @__PURE__ */ t("span", { className: e.rowValue, children: K(_.value) })
        ] }, _.id)) })
      ] })
    ] }) }, n),
    /* @__PURE__ */ l("div", { className: e.detailActions, children: [
      A.map((_) => /* @__PURE__ */ l(ce, { variant: _.primary ? "primary" : "secondary", size: "sm", className: e.detailButton, onClick: _.run, children: [
        /* @__PURE__ */ t(S, { name: _.icon, size: 16 }),
        _.icon === "copy" && N ? "Copied" : _.label
      ] }, _.label)),
      /* @__PURE__ */ t("span", { className: e.srOnly, "aria-live": "polite", children: N })
    ] })
  ] });
}
function al({ range: a, onChange: n }) {
  return /* @__PURE__ */ t(
    ze,
    {
      align: "end",
      items: [
        {
          type: "radio",
          // A zoomed or saved range is a pair of dates, which matches no preset.
          value: re(a),
          onValueChange: (s) => n(s),
          options: ut.map((s) => ({ value: s.key, label: s.label }))
        }
      ],
      trigger: /* @__PURE__ */ l(ce, { variant: "secondary", size: "sm", className: e.trigger, children: [
        /* @__PURE__ */ t(S, { name: "calendarDays", size: 16 }),
        /* @__PURE__ */ l("span", { className: e.triggerLabel, children: [
          /* @__PURE__ */ t("span", { className: e.triggerText, children: Se(a) }),
          /* @__PURE__ */ t("span", { className: e.triggerShort, "aria-hidden": "true", children: mt(a) })
        ] }),
        /* @__PURE__ */ t(S, { name: "chevronDown", size: 15, className: e.triggerChevron })
      ] })
    }
  );
}
function nl({ options: a, filters: n, onAdd: s }) {
  const [r, d] = R(!1), [f, k] = R(""), [p, N] = R(0), o = O(null), g = O(null), v = O(null), C = Pe();
  na(r, g, (c) => {
    d(!1), c && o.current?.focus();
  }, o);
  const x = f.trim().toLowerCase(), $ = pa.map((c) => {
    const b = new Set(n.map(ae)), M = a(c).filter((T) => !b.has(ae({ dim: c, id: T.id }))), A = x ? M.filter((T) => `${Q[c].filter} ${T.label}`.toLowerCase().includes(x)) : M.slice(0, 4);
    return { dim: c, options: A.map((T) => ({ dim: c, id: T.id, label: T.label, code: T.code })) };
  }).filter((c) => c.options.length), w = $.flatMap((c) => c.options), y = Math.min(p, Math.max(0, w.length - 1));
  fe(() => {
    v.current?.querySelector(`[data-index="${y}"]`)?.scrollIntoView({ block: "nearest" });
  }, [y]);
  const I = (c) => {
    d(!1), k(""), N(0), s({ dim: c.dim, id: c.id, label: c.label }), o.current?.focus();
  }, V = (c) => {
    if (it(c)) return;
    const b = w.length;
    if (!b) return;
    const M = c.key === "ArrowDown" ? Math.min(b - 1, y + 1) : c.key === "ArrowUp" ? Math.max(0, y - 1) : c.key === "Home" ? 0 : c.key === "End" ? b - 1 : -1;
    M >= 0 ? (c.preventDefault(), N(M)) : c.key === "Enter" && (c.preventDefault(), I(w[y]));
  };
  let F = -1;
  return /* @__PURE__ */ t("div", { className: e.chipTools, children: /* @__PURE__ */ l("div", { className: e.menuAnchor, children: [
    /* @__PURE__ */ l(
      ce,
      {
        ref: o,
        variant: "ghost",
        size: "sm",
        "aria-haspopup": "dialog",
        "aria-expanded": r,
        "data-state": r ? "open" : "closed",
        onClick: () => {
          d((c) => !c), k(""), N(0);
        },
        children: [
          /* @__PURE__ */ t(S, { name: "listFilter", size: 16 }),
          "Filter"
        ]
      }
    ),
    r && /* @__PURE__ */ l("div", { ref: g, className: `${e.popover} ${e.filterPop}`, role: "dialog", "aria-label": "Add a filter", tabIndex: -1, children: [
      /* @__PURE__ */ l("label", { className: e.filterSearch, children: [
        /* @__PURE__ */ t(S, { name: "search", size: 16 }),
        /* @__PURE__ */ t(
          "input",
          {
            autoFocus: !0,
            placeholder: "Filter by page, source, country…",
            role: "combobox",
            "aria-expanded": "true",
            "aria-controls": C,
            "aria-activedescendant": w.length ? `${C}-${y}` : void 0,
            "aria-autocomplete": "list",
            spellCheck: !1,
            ...ct("search"),
            value: f,
            onChange: (c) => {
              k(c.target.value), N(0);
            },
            onKeyDown: V
          }
        )
      ] }),
      /* @__PURE__ */ l("div", { ref: v, id: C, className: e.filterList, role: "listbox", "aria-label": "Filter values", children: [
        $.map((c) => /* @__PURE__ */ l("div", { children: [
          /* @__PURE__ */ t("div", { className: e.filterGroup, "aria-hidden": "true", children: Q[c.dim].filter }),
          c.options.map((b) => {
            F += 1;
            const M = F;
            return /* @__PURE__ */ l(
              "div",
              {
                id: `${C}-${M}`,
                role: "option",
                "aria-selected": M === y,
                "data-index": M,
                "data-active": M === y ? "" : void 0,
                className: e.filterOption,
                onPointerMove: () => N(M),
                onClick: () => I(b),
                children: [
                  /* @__PURE__ */ t("span", { className: e.optionMarker, children: /* @__PURE__ */ t(ye, { dim: b.dim, id: b.id, code: b.code }) }),
                  /* @__PURE__ */ t("span", { className: e.optionLabel, children: b.label })
                ]
              },
              b.id
            );
          })
        ] }, c.dim)),
        !w.length && /* @__PURE__ */ t("p", { className: e.filterEmpty, children: "No matches" })
      ] })
    ] })
  ] }) });
}
const Ke = [
  { group: "pages", label: "Pages", tabs: [{ value: "page", label: "Top pages" }, { value: "entry", label: "Entry pages" }] },
  { group: "sources", label: "Sources", tabs: [{ value: "source", label: "Referrers" }, { value: "campaign", label: "Campaigns" }] },
  { group: "locations", label: "Locations", tabs: [{ value: "country", label: "Countries" }, { value: "city", label: "Cities" }] },
  { group: "devices", label: "Devices", tabs: [{ value: "device", label: "Devices" }, { value: "browser", label: "Browsers" }, { value: "os", label: "Systems" }] }
], bt = (a) => a && a[0].toUpperCase() + a.slice(1);
function De(a) {
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(a.key)) return;
  const r = [...a.currentTarget.closest("[data-rows]")?.querySelectorAll("[data-row]") ?? []], d = r.indexOf(a.target);
  if (d < 0) return;
  a.preventDefault();
  const f = a.key === "Home" ? 0 : a.key === "End" ? r.length - 1 : Math.min(r.length - 1, Math.max(0, d + (a.key === "ArrowDown" ? 1 : -1)));
  r[f]?.focus();
}
function ol(a) {
  const { uid: n, data: s, metric: r, reduced: d } = a, f = O([]), k = (o, g) => {
    const v = ve.length, C = oa(o, g, v);
    C < 0 || (o.preventDefault(), a.onMetric(ve[C].key), f.current[C]?.focus());
  }, p = `${n}-chart`, N = ve.find((o) => o.key === r).label;
  return /* @__PURE__ */ l(Me, { children: [
    /* @__PURE__ */ l("section", { className: e.chartCard, "aria-label": "Key metrics", children: [
      /* @__PURE__ */ t("div", { className: e.kpiStrip, children: /* @__PURE__ */ t("div", { className: e.kpis, role: "tablist", "aria-label": "Metric", children: ve.map((o, g) => {
        const v = s.metrics[o.key].total, C = s.metrics[o.key].previousTotal, x = o.key === r;
        return /* @__PURE__ */ l(
          "button",
          {
            ref: ($) => {
              f.current[g] = $;
            },
            type: "button",
            role: "tab",
            id: `${n}-${o.key}`,
            className: e.kpi,
            "aria-selected": x,
            "aria-controls": p,
            tabIndex: x ? 0 : -1,
            onClick: () => a.onMetric(o.key),
            onKeyDown: ($) => k($, g),
            children: [
              /* @__PURE__ */ t("span", { className: e.kpiLabel, children: o.label }),
              /* @__PURE__ */ t("span", { className: e.kpiValue, children: o.key === "duration" ? /* @__PURE__ */ t("span", { className: e.duration, children: ie(v).split(" ").map(($, w) => /* @__PURE__ */ t(Fe, { value: $, reduced: d }, w)) }) : /* @__PURE__ */ t(Fe, { value: be(o.key, v), reduced: d }) }),
              /* @__PURE__ */ t(Te, { delta: _a(o.key, v, C) })
            ]
          },
          o.key
        );
      }) }) }),
      /* @__PURE__ */ l("div", { className: e.chartBody, id: p, role: "tabpanel", "aria-labelledby": `${n}-${r}`, children: [
        /* @__PURE__ */ l("div", { className: e.chartHead, children: [
          /* @__PURE__ */ l("div", { className: e.legend, children: [
            /* @__PURE__ */ l("span", { children: [
              /* @__PURE__ */ t("i", { className: e.swatch }),
              N
            ] }),
            a.compare && /* @__PURE__ */ l("span", { children: [
              /* @__PURE__ */ t("i", { className: e.swatchPrevious }),
              "Previous period"
            ] })
          ] }),
          /* @__PURE__ */ l("div", { className: e.chartTools, children: [
            a.zoomed ? /* @__PURE__ */ l(ce, { variant: "ghost", size: "sm", onClick: a.onResetZoom, children: [
              /* @__PURE__ */ t(S, { name: "rotateCcw", size: 16 }),
              "Reset zoom"
            ] }) : /* @__PURE__ */ t("span", { className: e.chartHint, children: "Drag across the chart to zoom" }),
            /* @__PURE__ */ t(la, { label: "Compare", "aria-label": "Compare with the previous period", checked: a.compare, onCheckedChange: a.onCompare })
          ] })
        ] }),
        /* @__PURE__ */ t(Js, { id: `${n}-plot`, data: s, metric: r, compare: a.compare, dataKey: a.dataKey, reduced: d, onZoom: a.onZoom })
      ] })
    ] }),
    /* @__PURE__ */ l("div", { className: e.cards, children: [
      Ke.map((o) => /* @__PURE__ */ t(sl, { ...a, group: o }, o.group)),
      /* @__PURE__ */ t(ll, { ...a })
    ] })
  ] });
}
function sl({ data: a, filters: n, tabs: s, onTab: r, onViewAll: d, openKey: f, onOpen: k, group: p }) {
  const N = s[p.group], o = a.breakdowns[N], g = a.metrics.visitors.total, v = [...o].sort((w, y) => y.visitors - w.visitors).slice(0, 7), C = v[0]?.visitors || 1, x = n.some((w) => w.dim === N), $ = Q[N];
  return /* @__PURE__ */ l("section", { className: e.card, "aria-label": p.label, children: [
    /* @__PURE__ */ l("div", { className: e.cardHead, children: [
      /* @__PURE__ */ t(pt, { label: p.label, options: p.tabs, value: N, onValueChange: (w) => r(p.group, w), className: e.cardTabs }),
      /* @__PURE__ */ t("span", { className: e.cardColumn, children: "Visitors" })
    ] }),
    /* @__PURE__ */ t("ul", { className: e.list, "data-rows": "", children: v.map((w) => {
      const y = `${N}:${w.id}`;
      return /* @__PURE__ */ t("li", { children: /* @__PURE__ */ l(
        "button",
        {
          type: "button",
          className: e.listRow,
          "data-row": "",
          "data-detail-key": y,
          "aria-current": f === y ? "true" : void 0,
          onClick: (I) => k(y, I.currentTarget, I.detail === 0),
          onKeyDown: De,
          children: [
            /* @__PURE__ */ t("span", { className: e.bar, style: { transform: `scaleX(${Number((w.visitors / C).toFixed(4))})` }, "aria-hidden": "true" }),
            /* @__PURE__ */ t(ye, { dim: N, id: w.id, code: w.code }),
            /* @__PURE__ */ t("span", { className: e.rowName, title: w.label, children: w.label }),
            /* @__PURE__ */ l("span", { className: e.rowShare, children: [
              ma(g ? w.visitors / g : 0),
              /* @__PURE__ */ t("span", { children: "%" })
            ] }),
            /* @__PURE__ */ t("span", { className: e.rowValue, children: /* @__PURE__ */ t("span", { children: K(w.visitors) }) })
          ]
        }
      ) }, y);
    }) }),
    !o.length && /* @__PURE__ */ t("p", { className: e.cardEmpty, children: `No ${$.many} in this range` }),
    /* @__PURE__ */ l("button", { type: "button", className: e.cardFoot, onClick: () => d(p.group), children: [
      x && o.length < 2 || !o.length ? "Open the full table" : `View all ${o.length} ${o.length === 1 ? $.one : $.many}`,
      /* @__PURE__ */ t(S, { name: "chevronRight", size: 13 })
    ] })
  ] });
}
function ll({ data: a, openKey: n, onOpen: s }) {
  const r = a.goals, d = a.metrics.visitors.total;
  return /* @__PURE__ */ l("section", { className: `${e.card} ${e.goalsCard}`, "aria-label": "Goals", children: [
    /* @__PURE__ */ l("div", { className: e.cardHead, children: [
      /* @__PURE__ */ t("h3", { className: e.cardTitle, children: "Goals" }),
      /* @__PURE__ */ l("span", { className: e.goalCols, children: [
        /* @__PURE__ */ t("span", { children: "Uniques" }),
        /* @__PURE__ */ t("span", { children: "Conversion" })
      ] })
    ] }),
    /* @__PURE__ */ t("ul", { className: e.list, "data-rows": "", children: r.map((f) => {
      const k = `goal:${f.id}`, p = d ? f.uniques / d : 0;
      return /* @__PURE__ */ t("li", { children: /* @__PURE__ */ l(
        "button",
        {
          type: "button",
          className: `${e.listRow} ${e.goalRow}`,
          "data-row": "",
          "data-detail-key": k,
          "aria-current": n === k ? "true" : void 0,
          onClick: (N) => s(k, N.currentTarget, N.detail === 0),
          onKeyDown: De,
          children: [
            /* @__PURE__ */ l("span", { className: e.goalText, children: [
              /* @__PURE__ */ t("span", { className: e.rowName, children: f.name }),
              /* @__PURE__ */ t("span", { className: e.goalDetail, children: bt(f.detail) })
            ] }),
            /* @__PURE__ */ t("span", { className: e.rowValue, children: /* @__PURE__ */ t("span", { children: K(f.uniques) }) }),
            /* @__PURE__ */ l("span", { className: e.goalRate, children: [
              /* @__PURE__ */ t("span", { className: e.meter, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { style: { transform: `scaleX(${Number(Math.min(1, p / 0.06).toFixed(4))})` } }) }),
              /* @__PURE__ */ t("span", { className: e.rowValue, children: `${(p * 100).toFixed(2)}%` })
            ] })
          ]
        }
      ) }, k);
    }) }),
    !r.length && /* @__PURE__ */ t("p", { className: e.cardEmpty, children: "No goals yet" })
  ] });
}
const rl = [
  { section: "overview", label: "Overview", icon: "layoutDashboard" },
  { section: "pages", label: "Pages", icon: "fileText" },
  { section: "sources", label: "Sources", icon: "signpost" },
  { section: "locations", label: "Locations", icon: "mapPin" },
  { section: "devices", label: "Devices", icon: "monitorSmartphone" },
  { section: "goals", label: "Goals", icon: "target" }
];
function cl({ view: a }) {
  const n = a.filters[0];
  return n ? n.dim === "source" ? /* @__PURE__ */ t(ft, { id: n.id, logoClass: e.logo, mutedClass: e.logoMuted }) : n.dim === "country" || n.dim === "city" ? /* @__PURE__ */ t(S, { name: "mapPin", size: 16 }) : /* @__PURE__ */ t(S, { name: "fileText", size: 16 }) : /* @__PURE__ */ t(S, { name: "calendarRange", size: 16 });
}
function il(a) {
  const n = a.filters.length ? `${a.filters.length} filter${a.filters.length === 1 ? "" : "s"}` : "No filters";
  return {
    short: typeof a.range == "string" ? mt(a.range) : ne(a.range.from),
    aria: `${a.label}, ${n}, ${Se(a.range)}`
  };
}
function dl({ sites: a, site: n, onSite: s, section: r, onSection: d, goalCount: f, views: k, currentView: p, onOpenView: N, onSaveView: o, collapsed: g, onCollapse: v, realtime: C, user: x, accountOptions: $, onAccountOption: w }) {
  const [y, I] = R(!1), [V, F] = R(!0), [c, b] = R(""), M = O(null), A = Pe();
  ge(() => {
    const u = (P) => {
      sa(P, "k") && (P.preventDefault(), g && v(!1), requestAnimationFrame(() => M.current?.focus()));
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [g, v]);
  const T = c.trim().toLowerCase(), Y = rl.filter((u) => !T || u.label.toLowerCase().includes(T)), _ = k.filter((u) => !T || u.label.toLowerCase().includes(T)), D = [
    {
      type: "radio",
      label: "Switch workspace",
      value: n.id,
      onValueChange: s,
      options: a.map((u) => ({ value: u.id, label: u.name, description: u.detail || void 0, icon: /* @__PURE__ */ t(pl, { site: u }) }))
    }
  ], U = [
    { type: "label", label: x.name, description: x.email, icon: /* @__PURE__ */ t(lt, { user: x }) },
    ...$.map(
      (u, P) => ({
        type: "checkbox",
        label: u.label,
        icon: u.icon,
        checked: u.checked,
        onCheckedChange: (z) => w?.(u.id, z),
        separatorBefore: P === 0
      })
    )
  ];
  return /* @__PURE__ */ l("aside", { className: e.sidebar, "aria-label": "Analytics", children: [
    /* @__PURE__ */ l("div", { className: e.top, children: [
      /* @__PURE__ */ t(
        ze,
        {
          align: "start",
          items: D,
          open: y,
          onOpenChange: (u) => {
            u && g ? v(!1) : I(u);
          },
          trigger: /* @__PURE__ */ l("button", { type: "button", className: e.workspace, "aria-label": g ? "Expand sidebar" : void 0, children: [
            /* @__PURE__ */ l("span", { className: e.workspaceMark, children: [
              /* @__PURE__ */ t("span", { className: e.mark, "aria-hidden": "true", children: n.logo ?? /* @__PURE__ */ t(gt, {}) }),
              /* @__PURE__ */ t(S, { name: "panelLeft", size: 16, className: e.railExpand })
            ] }),
            /* @__PURE__ */ t("span", { className: e.workspaceName, children: n.name }),
            /* @__PURE__ */ t(S, { name: "chevronDown", size: 14, className: e.workspaceChevron })
          ] })
        }
      ),
      /* @__PURE__ */ t("button", { type: "button", className: `${e.iconButton} ${e.topToggle}`, "aria-label": "Collapse sidebar", onClick: () => v(!0), children: /* @__PURE__ */ t(S, { name: "panelLeft", size: 16 }) })
    ] }),
    /* @__PURE__ */ t("div", { className: e.searchRow, children: /* @__PURE__ */ l("label", { className: e.search, onClick: () => g && v(!1), children: [
      /* @__PURE__ */ t(S, { name: "search", size: 16, className: e.searchIcon }),
      /* @__PURE__ */ t(
        "input",
        {
          ref: M,
          className: e.searchInput,
          type: "search",
          placeholder: "Search",
          "aria-label": "Search",
          "aria-keyshortcuts": "Meta+K Control+K",
          ...ct("search"),
          spellCheck: !1,
          value: c,
          onChange: (u) => b(u.target.value)
        }
      ),
      /* @__PURE__ */ t("kbd", { className: e.kbd, "aria-hidden": "true", children: /* @__PURE__ */ t("kbd", { className: e.kbdKey, children: "⌘K" }) })
    ] }) }),
    /* @__PURE__ */ t("div", { className: e.sidebarScroll, children: /* @__PURE__ */ l("div", { className: e.sidebarScrollInner, children: [
      /* @__PURE__ */ t("nav", { className: e.nav, "aria-label": "Primary", children: Y.map((u) => /* @__PURE__ */ l(
        "button",
        {
          type: "button",
          className: e.item,
          "data-ss-item": "",
          "data-kind": "nav",
          "aria-current": r === u.section ? "page" : void 0,
          "aria-label": g ? u.label : void 0,
          onClick: () => d(u.section),
          children: [
            /* @__PURE__ */ t("span", { className: e.itemMarker, children: /* @__PURE__ */ t(S, { name: u.icon, size: 16, className: e.itemIcon }) }),
            /* @__PURE__ */ t("span", { className: e.itemLabel, children: u.label }),
            u.section === "goals" && f > 0 && /* @__PURE__ */ t("span", { className: e.itemCount, children: f })
          ]
        },
        u.section
      )) }),
      /* @__PURE__ */ l("div", { className: e.section, children: [
        /* @__PURE__ */ l("div", { className: e.sectionHead, children: [
          /* @__PURE__ */ l("button", { type: "button", className: e.sectionToggle, "aria-expanded": V, "aria-controls": A, onClick: () => g ? v(!1) : F((u) => !u), children: [
            /* @__PURE__ */ t(S, { name: "bookmark", size: 16, className: e.sectionIcon }),
            /* @__PURE__ */ t("span", { className: e.sectionText, children: "Saved views" }),
            /* @__PURE__ */ t(S, { name: "chevronRight", size: 12, stroke: 2, className: e.sectionChevron })
          ] }),
          o && /* @__PURE__ */ t("button", { type: "button", className: e.sectionAction, "aria-label": "Save current view", title: "Save current view", onClick: o, children: /* @__PURE__ */ t(S, { name: "plus", size: 14 }) })
        ] }),
        /* @__PURE__ */ t("div", { className: e.sectionBody, id: A, role: "group", "aria-label": "Saved views", "data-open": V ? "" : void 0, children: /* @__PURE__ */ t("div", { className: e.sectionContent, children: /* @__PURE__ */ t("ul", { className: e.views, children: _.map((u) => {
          const P = il(u);
          return /* @__PURE__ */ t("li", { children: /* @__PURE__ */ l("button", { type: "button", className: e.viewRow, "aria-label": P.aria, "aria-current": p === u.id ? "page" : void 0, onClick: () => N(u), children: [
            /* @__PURE__ */ t("span", { className: e.viewGlyph, children: /* @__PURE__ */ t(cl, { view: u }) }),
            /* @__PURE__ */ t("span", { className: e.viewLabel, children: u.label }),
            /* @__PURE__ */ t("span", { className: e.viewMeta, children: P.short })
          ] }) }, u.id);
        }) }) }) })
      ] })
    ] }) }),
    /* @__PURE__ */ l("div", { className: e.bottom, children: [
      C && /* @__PURE__ */ t("div", { className: e.fold, children: /* @__PURE__ */ t(
        ra,
        {
          "aria-label": "Realtime",
          className: e.onlineNow,
          icon: /* @__PURE__ */ t(S, { name: "activity", size: 16, className: e.onlineIcon }),
          label: "Online now",
          value: C.online,
          bars: C.perMinute,
          axis: ["30 min ago", "Now"]
        }
      ) }),
      /* @__PURE__ */ t(
        ze,
        {
          side: "top",
          align: "start",
          items: U,
          trigger: /* @__PURE__ */ l("button", { type: "button", className: e.account, children: [
            /* @__PURE__ */ t(lt, { user: x }),
            /* @__PURE__ */ l("span", { className: e.accountText, children: [
              /* @__PURE__ */ t("span", { className: e.accountName, children: x.name }),
              /* @__PURE__ */ t("span", { className: e.accountDetail, children: x.email })
            ] }),
            /* @__PURE__ */ t(S, { name: "chevronsUpDown", size: 14, className: e.accountChevron })
          ] })
        }
      )
    ] })
  ] });
}
function pl({ site: a }) {
  return /* @__PURE__ */ t("span", { className: e.mark, "data-compact": a.detail ? void 0 : "", children: a.logo ?? /* @__PURE__ */ t(gt, {}) });
}
function lt({ user: a }) {
  const n = a.name.split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0].toUpperCase()).join("");
  return /* @__PURE__ */ t("span", { className: e.avatar, "aria-hidden": "true", children: a.avatar ? /* @__PURE__ */ t("img", { src: a.avatar, alt: "" }) : /* @__PURE__ */ t("span", { className: e.initials, children: n }) });
}
const ul = [
  { key: "visitors", label: "Visitors", cls: "" },
  { key: "change", label: "Change", cls: e.colChange },
  { key: "pageviews", label: "Page views", cls: e.colViews },
  { key: "bounce", label: "Bounce rate", cls: e.colBounce },
  { key: "duration", label: "Duration", cls: e.colDuration },
  { key: "signups", label: "Signups", cls: e.colSignups }
];
function hl({ data: a, group: n, dim: s, onTab: r, openKey: d, onOpen: f, onRows: k }) {
  const [p, N] = R(""), [o, g] = R({ key: "visitors", dir: -1 }), v = Q[s], C = Ke.find((c) => c.group === n), x = a.breakdowns[s], $ = p.trim().toLowerCase(), w = x.filter((c) => !$ || c.label.toLowerCase().includes($)).sort((c, b) => o.key === "name" ? c.label.localeCompare(b.label) * o.dir : (c[o.key] - b[o.key]) * o.dir);
  k(w);
  const y = Math.max(...x.map((c) => c.visitors), 1), I = a.metrics, V = (c) => g((b) => b.key === c ? { key: c, dir: b.dir === 1 ? -1 : 1 } : { key: c, dir: c === "name" ? 1 : -1 }), F = (c) => o.key === c ? o.dir === 1 ? "ascending" : "descending" : "none";
  return /* @__PURE__ */ l("section", { className: e.tablePage, "aria-label": C.label, children: [
    /* @__PURE__ */ l("div", { className: e.tableTools, children: [
      /* @__PURE__ */ t(pt, { label: C.label, options: C.tabs, value: s, onValueChange: (c) => r(n, c), className: e.cardTabs }),
      /* @__PURE__ */ t("span", { className: e.tableCount, children: `${w.length} of ${x.length} ${x.length === 1 ? v.one : v.many}` }),
      /* @__PURE__ */ t("div", { className: e.tableSearch, children: /* @__PURE__ */ t(ca, { label: `Search ${v.many}`, hideLabel: !0, placeholder: `Search ${v.many}`, spellCheck: !1, autoComplete: "off", value: p, onValueChange: N }) })
    ] }),
    /* @__PURE__ */ t("div", { className: e.tableWrap, children: /* @__PURE__ */ l("table", { className: e.table, children: [
      /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ l("tr", { children: [
        /* @__PURE__ */ t("th", { className: e.colName, scope: "col", "aria-sort": F("name"), children: /* @__PURE__ */ t(rt, { on: o.key === "name", up: o.dir === 1, onClick: () => V("name"), children: v.column }) }),
        ul.map((c) => /* @__PURE__ */ t("th", { className: c.cls, scope: "col", "aria-sort": F(c.key), children: /* @__PURE__ */ t(rt, { on: o.key === c.key, up: o.dir === 1, onClick: () => V(c.key), children: c.label }) }, c.key))
      ] }) }),
      /* @__PURE__ */ l("tbody", { "data-rows": "", children: [
        w.map((c) => {
          const b = `${s}:${c.id}`;
          return /* @__PURE__ */ l("tr", { className: e.tr, "aria-current": d === b ? "true" : void 0, onClick: (M) => f(b, M.currentTarget.querySelector("button"), !1), children: [
            /* @__PURE__ */ t("td", { className: e.colName, children: /* @__PURE__ */ l(
              "button",
              {
                type: "button",
                className: e.cellButton,
                "data-row": "",
                "data-detail-key": b,
                onClick: (M) => {
                  M.stopPropagation(), f(b, M.currentTarget, M.detail === 0);
                },
                onKeyDown: De,
                children: [
                  /* @__PURE__ */ t("span", { className: e.bar, style: { transform: `scaleX(${Number((c.visitors / y).toFixed(4))})` }, "aria-hidden": "true" }),
                  /* @__PURE__ */ t(ye, { dim: s, id: c.id, code: c.code }),
                  /* @__PURE__ */ t("span", { className: e.rowName, children: c.label })
                ]
              }
            ) }),
            /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t("span", { children: K(c.visitors) }) }),
            /* @__PURE__ */ t("td", { className: e.colChange, children: /* @__PURE__ */ t(Te, { delta: Oe(c.change), compact: !0 }) }),
            /* @__PURE__ */ t("td", { className: e.colViews, children: K(c.pageviews) }),
            /* @__PURE__ */ t("td", { className: e.colBounce, children: J(c.bounce) }),
            /* @__PURE__ */ t("td", { className: e.colDuration, children: ie(c.duration) }),
            /* @__PURE__ */ l("td", { className: e.colSignups, children: [
              K(c.signups),
              /* @__PURE__ */ t("span", { className: e.cellMuted, children: J(c.visitors ? c.signups / c.visitors * 100 : 0) })
            ] })
          ] }, b);
        }),
        !w.length && /* @__PURE__ */ t("tr", { children: /* @__PURE__ */ t("td", { className: e.empty, colSpan: 7, children: x.length ? `No ${v.many} match “${p.trim()}”` : `No ${v.many} in this range` }) })
      ] })
    ] }) }),
    /* @__PURE__ */ t("p", { className: e.tableFoot, children: `Averages for this range: ${ie(I.duration.total)} per visit, ${J(I.bounce.total)} bounce rate, ${(I.visitors.total ? I.pageviews.total / I.visitors.total : 0).toFixed(1)} pages per visit.` })
  ] });
}
function rt({ on: a, up: n, onClick: s, children: r }) {
  return /* @__PURE__ */ l("button", { type: "button", className: e.sortButton, "data-on": a ? "" : void 0, "data-up": a && n ? "" : void 0, onClick: s, children: [
    r,
    /* @__PURE__ */ t("span", { className: e.sortIcon, "aria-hidden": "true", children: /* @__PURE__ */ t(S, { name: "arrowDown", size: 12, stroke: 2 }) })
  ] });
}
function ml({ data: a, openKey: n, onOpen: s }) {
  const r = a.goals, d = a.metrics.visitors.total;
  return /* @__PURE__ */ l("section", { className: e.tablePage, "aria-label": "Goals", children: [
    /* @__PURE__ */ t("div", { className: e.tableTools, children: /* @__PURE__ */ t("span", { className: e.tableCount, children: `${r.length} goals, counted once per visitor` }) }),
    /* @__PURE__ */ t("div", { className: e.tableWrap, children: /* @__PURE__ */ l("table", { className: `${e.table} ${e.goalsTable}`, children: [
      /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ l("tr", { children: [
        /* @__PURE__ */ t("th", { className: e.colName, scope: "col", children: /* @__PURE__ */ t("span", { className: e.thText, children: "Goal" }) }),
        /* @__PURE__ */ t("th", { className: e.colViews, scope: "col", children: /* @__PURE__ */ t("span", { className: e.thText, children: "Uniques" }) }),
        /* @__PURE__ */ t("th", { className: e.colViews, scope: "col", children: /* @__PURE__ */ t("span", { className: e.thText, children: "Total" }) }),
        /* @__PURE__ */ t("th", { className: e.colViews, scope: "col", children: /* @__PURE__ */ t("span", { className: e.thText, children: "Conversion" }) }),
        /* @__PURE__ */ t("th", { className: e.colChange, scope: "col", children: /* @__PURE__ */ t("span", { className: e.thText, children: "Change" }) })
      ] }) }),
      /* @__PURE__ */ l("tbody", { "data-rows": "", children: [
        r.map((f) => {
          const k = `goal:${f.id}`;
          return /* @__PURE__ */ l("tr", { className: e.tr, "aria-current": n === k ? "true" : void 0, onClick: (p) => s(k, p.currentTarget.querySelector("button"), !1), children: [
            /* @__PURE__ */ t("td", { className: e.colName, children: /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                className: `${e.cellButton} ${e.goalCell}`,
                "data-row": "",
                "data-detail-key": k,
                onClick: (p) => {
                  p.stopPropagation(), s(k, p.currentTarget, p.detail === 0);
                },
                onKeyDown: De,
                children: /* @__PURE__ */ l("span", { className: e.goalText, children: [
                  /* @__PURE__ */ t("span", { className: e.rowName, children: f.name }),
                  /* @__PURE__ */ t("span", { className: e.goalDetail, children: bt(f.detail) })
                ] })
              }
            ) }),
            /* @__PURE__ */ t("td", { className: e.colViews, children: K(f.uniques) }),
            /* @__PURE__ */ t("td", { className: e.colViews, children: K(f.total) }),
            /* @__PURE__ */ t("td", { className: e.colViews, children: `${((d ? f.uniques / d : 0) * 100).toFixed(2)}%` }),
            /* @__PURE__ */ t("td", { className: e.colChange, children: /* @__PURE__ */ t(Te, { delta: Oe(f.change), compact: !0 }) })
          ] }, k);
        }),
        !r.length && /* @__PURE__ */ t("tr", { children: /* @__PURE__ */ t("td", { className: e.empty, colSpan: 5, children: "No goals yet" }) })
      ] })
    ] }) })
  ] });
}
const _l = { overview: "Overview", pages: "Pages", sources: "Sources", locations: "Locations", devices: "Devices", goals: "Goals" }, fl = (a) => typeof a?.then == "function";
function Rl({
  sites: a,
  site: n,
  defaultSite: s,
  onSiteChange: r,
  range: d,
  defaultRange: f = "30d",
  onRangeChange: k,
  filters: p,
  defaultFilters: N = [],
  onFiltersChange: o,
  metric: g,
  defaultMetric: v = "visitors",
  onMetricChange: C,
  section: x,
  defaultSection: $ = "overview",
  onSectionChange: w,
  data: y,
  user: I,
  views: V = [],
  onSaveView: F,
  realtime: c,
  accountOptions: b = [],
  onAccountOptionChange: M,
  onExport: A,
  className: T
}) {
  const Y = Pe().replace(/:/g, ""), _ = $t(), [D, U] = me(n, s ?? a[0].id, r), [u, P] = me(d, f, k), [z, Z] = me(p, N, o), [de, pe] = me(g, v, C), [G, Le] = me(x, $, w), [j, ue] = R(null), [Ne, oe] = R(!1), [B, we] = R({ pages: "page", sources: "source", locations: "country", devices: "device" }), [L, W] = R(null), [ee, Ae] = R(!1), [se, te] = R(!1), [i, h] = R("idle"), q = O(0), X = O(null), Ge = O(null), Ie = O(null), Ue = O([]), he = a.find((m) => m.id === D) ?? a[0], ke = y.metrics.visitors.daily.length, vt = le(y.from, ke - 1), We = j !== null && j.at === re(u), yt = V.find((m) => ua(m, u, z))?.id, Nt = `${he.id}|${re(u)}|${de}|${z.map(ae).join(",")}|${y.from}`, Xe = (m) => {
    P(m), ue(null);
  }, Ze = (m) => {
    z.some((E) => ae(E) === ae(m)) || Z([...z, m]);
  }, Re = Mt(() => {
    W((H) => H && { ...H, closing: !0 }), window.setTimeout(() => W((H) => H?.closing ? null : H), _ ? 0 : 160);
    const m = X.current;
    (m?.el?.isConnected ? m.el : m ? Ie.current?.querySelector(`[data-detail-key="${CSS.escape(m.key)}"]`) : null)?.focus();
  }, [_]), je = O(!1), Ve = (m, E, H) => {
    X.current = { el: E, key: m }, je.current = H, W({ key: m, closing: !1 });
  };
  ge(() => {
    L && !L.closing && je.current && Ge.current?.focus();
  }, [L?.key]), ge(() => {
    if (!L || L.closing) return;
    const m = (E) => {
      it(E) || E.key !== "Escape" || E.defaultPrevented || document.querySelector('[role="menu"]') || Ie.current?.querySelector('[role="dialog"]') || Re();
    };
    return document.addEventListener("keydown", m), () => document.removeEventListener("keydown", m);
  }, [L, Re]), ge(() => () => window.clearTimeout(q.current), []);
  const wt = (m, E) => {
    const H = { from: m, to: E };
    ue({ before: We && j ? j.before : u, at: re(H) }), P(H);
  }, kt = () => {
    j && P(j.before), ue(null);
  }, qt = (m) => {
    Xe(m.range), Z(m.filters);
  }, Ct = F && (() => F({ label: z[0]?.label ?? Se(u), range: u, filters: z })), xt = () => {
    if (!A || i === "pending") return;
    const m = G === "overview" || G === "goals" ? ya(y) : Na(Ue.current), E = () => {
      h("done"), window.clearTimeout(q.current), q.current = window.setTimeout(() => h("idle"), 2e3);
    }, H = A({ section: G, site: he, range: u, filters: z, filename: `${he.name}-${G}-${y.from}.csv`, csv: m });
    fl(H) ? (h("pending"), H.then(E, () => h("idle"))) : E();
  }, Je = (m, E) => we((H) => ({ ...H, [m]: E })), Qe = (m) => {
    Le(m), te(!1), L && W(null);
  }, qe = Ke.find((m) => m.group === G), Be = L && !L.closing ? L.key : null, Ce = L ? gl(y, L.key) : null, Ye = ke ? $e(y.from, vt) : Se(u);
  return ge(() => {
    L && !Ce && W(null);
  }, [L, Ce]), /* @__PURE__ */ t("div", { ref: Ie, className: `${e.screen} ${T ?? ""}`, children: /* @__PURE__ */ l("div", { className: e.shell, "data-collapsed": ee ? "" : void 0, "data-sheet": se ? "" : void 0, children: [
    /* @__PURE__ */ t(
      dl,
      {
        sites: a,
        site: he,
        onSite: (m) => {
          U(m), W(null);
        },
        section: G,
        onSection: Qe,
        goalCount: y.goals.length,
        views: V,
        currentView: yt,
        onOpenView: qt,
        onSaveView: Ct,
        collapsed: ee,
        onCollapse: Ae,
        realtime: c,
        user: I,
        accountOptions: b,
        onAccountOption: M
      }
    ),
    /* @__PURE__ */ t("div", { className: e.body, children: /* @__PURE__ */ l("div", { className: e.main, children: [
      /* @__PURE__ */ t("header", { className: e.header, children: /* @__PURE__ */ l("div", { className: e.headerRow, children: [
        /* @__PURE__ */ t(dt, { variant: "ghost", size: "sm", className: e.menuButton, "aria-label": "Open navigation", onClick: () => te(!0), children: /* @__PURE__ */ t(S, { name: "menu", size: 16 }) }),
        /* @__PURE__ */ l("nav", { className: e.crumbs, "aria-label": "Breadcrumb", children: [
          /* @__PURE__ */ l("span", { className: e.crumb, children: [
            /* @__PURE__ */ t("span", { className: e.crumbText, children: he.name }),
            /* @__PURE__ */ t(S, { name: "chevronRight", size: 13, className: e.crumbSep })
          ] }),
          /* @__PURE__ */ t("span", { className: e.title, "aria-current": "page", children: _l[G] })
        ] }),
        /* @__PURE__ */ l("div", { className: e.headerActions, children: [
          /* @__PURE__ */ t(al, { range: u, onChange: Xe }),
          A && /* @__PURE__ */ l(
            ce,
            {
              variant: "secondary",
              size: "sm",
              className: e.export,
              "aria-label": i === "done" ? "Exported" : "Export CSV",
              loading: i === "pending",
              onClick: xt,
              children: [
                /* @__PURE__ */ t(S, { name: "download", size: 16 }),
                /* @__PURE__ */ t("span", { className: e.exportLabel, children: i === "done" ? "Exported" : "Export" })
              ]
            }
          ),
          /* @__PURE__ */ t("span", { className: e.srOnly, "aria-live": "polite", children: i === "done" ? "CSV exported" : "" })
        ] })
      ] }) }),
      /* @__PURE__ */ t("div", { className: e.static, children: /* @__PURE__ */ l("div", { className: e.page, children: [
        /* @__PURE__ */ l("div", { className: e.toolbar, children: [
          /* @__PURE__ */ l("div", { className: e.chips, role: "group", "aria-label": "Filters", children: [
            z.map((m) => /* @__PURE__ */ l(
              "button",
              {
                type: "button",
                className: e.chip,
                "aria-label": `Remove filter: ${Q[m.dim].filter} is ${m.label}`,
                onClick: () => Z(z.filter((E) => E !== m)),
                children: [
                  m.dim === "source" && /* @__PURE__ */ t(ye, { dim: m.dim, id: m.id }),
                  /* @__PURE__ */ t("span", { className: e.chipDim, children: `${Q[m.dim].filter} is` }),
                  /* @__PURE__ */ t("span", { className: e.chipValue, children: m.label }),
                  /* @__PURE__ */ t(S, { name: "x", size: 13, className: e.chipX })
                ]
              },
              ae(m)
            )),
            /* @__PURE__ */ t(nl, { options: (m) => y.filterOptions?.[m] ?? y.breakdowns[m], filters: z, onAdd: Ze }),
            z.length > 1 && /* @__PURE__ */ t(ce, { variant: "ghost", size: "sm", onClick: () => Z([]), children: "Clear all" })
          ] }),
          /* @__PURE__ */ t("span", { className: e.toolbarNote, children: Ne && G === "overview" && ke ? `${Ye}, compared with ${$e(le(y.from, -ke), le(y.from, -1))}` : Ye })
        ] }),
        /* @__PURE__ */ l("div", { className: e.pageBody, children: [
          /* @__PURE__ */ t("div", { className: e.scroller, "data-fade-end": "", children: /* @__PURE__ */ l("div", { className: e.content, children: [
            G === "overview" && /* @__PURE__ */ t(
              ol,
              {
                uid: Y,
                data: y,
                filters: z,
                metric: de,
                onMetric: pe,
                compare: Ne,
                onCompare: oe,
                zoomed: We,
                onZoom: wt,
                onResetZoom: kt,
                dataKey: Nt,
                reduced: _,
                tabs: B,
                onTab: Je,
                onViewAll: (m) => Qe(m),
                openKey: Be,
                onOpen: Ve
              }
            ),
            qe && /* @__PURE__ */ t(
              hl,
              {
                data: y,
                group: qe.group,
                dim: B[qe.group],
                onTab: Je,
                openKey: Be,
                onOpen: Ve,
                onRows: (m) => Ue.current = m
              },
              qe.group
            ),
            G === "goals" && /* @__PURE__ */ t(ml, { data: y, openKey: Be, onOpen: Ve })
          ] }) }),
          L && Ce && /* @__PURE__ */ t(
            tl,
            {
              target: Ce,
              detailKey: L.key,
              data: y,
              closing: L.closing,
              reduced: _,
              closeRef: Ge,
              onClose: Re,
              onAddFilter: Ze
            }
          )
        ] })
      ] }) })
    ] }) }),
    /* @__PURE__ */ t("div", { className: e.scrim, "aria-hidden": "true", onClick: () => te(!1) })
  ] }) });
}
function gl(a, n) {
  const s = n.indexOf(":"), r = n.slice(0, s), d = n.slice(s + 1);
  if (r === "goal") {
    const p = a.goals.find((N) => N.id === d);
    return p ? { kind: "goal", goal: p } : null;
  }
  const f = r, k = a.breakdowns[f]?.find((p) => p.id === d);
  return k ? { kind: "row", dim: f, row: k } : null;
}
export {
  Rl as MetricsDashboard
};
