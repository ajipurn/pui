import "./metrics-dashboard.css";
import "./pui-foundation.css";
import { jsxs as o, jsx as e, Fragment as T } from "react/jsx-runtime";
import { inputHints as ct, isComposing as it } from "@ui-sdk/core";
/* empty css                               */
import { useRef as K, useState as F, useLayoutEffect as be, useId as Pe, useEffect as ve, useCallback as $t } from "react";
import { IconButton as dt, Button as ie } from "./button.js";
import { u as _e } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as St } from "./chunks/use-reduced-motion-D6botKIT.js";
import { A as Ie } from "./chunks/animated-counter-BHkXhAFd.js";
import { S as et, T as Tt } from "./chunks/spring-D7E6BJgv.js";
import { u as Lt } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { DropdownMenu as He } from "./dropdown-menu.js";
import { g as Dt, c as At } from "./chunks/keyboard-CWo-RCLL.js";
import { SegmentedControl as ht } from "./segmented-control.js";
import { Switch as Rt } from "./switch.js";
import { StatCard as Vt } from "./stat-card.js";
import { SearchField as Bt } from "./search-field.js";
const Ft = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], zt = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Oe = (a) => {
  const [n, s, r] = a.split("-").map(Number);
  return new Date(n, s - 1, r);
}, tt = (a) => String(a).padStart(2, "0"), re = (a, n) => {
  const s = Oe(a);
  return s.setDate(s.getDate() + n), `${s.getFullYear()}-${tt(s.getMonth() + 1)}-${tt(s.getDate())}`;
}, oe = (a) => {
  const n = Oe(a);
  return `${Ft[n.getMonth()]} ${n.getDate()}`;
}, at = (a) => `${zt[Oe(a).getDay()]}, ${oe(a)}`, Se = (a, n) => `${oe(a)} to ${oe(n)}`, ut = [
  { key: "7d", label: "Last 7 days", short: "7d" },
  { key: "30d", label: "Last 30 days", short: "30d" },
  { key: "90d", label: "Last 90 days", short: "90d" },
  { key: "mtd", label: "Month to date", short: "MTD" },
  { key: "lastMonth", label: "Last month", short: "Last mo" }
], pt = (a) => ut.find((n) => n.key === a), Te = (a) => typeof a == "string" ? pt(a).label : Se(a.from, a.to), mt = (a) => typeof a == "string" ? pt(a).short : Se(a.from, a.to), ce = (a) => typeof a == "string" ? a : `${a.from}/${a.to}`, Y = {
  page: { name: "Page", column: "Page", one: "page", many: "pages", filter: "Page", top: "Top pages" },
  entry: { name: "Entry page", column: "Entry page", one: "entry page", many: "entry pages", filter: "Entry page", top: "Top entry pages" },
  source: { name: "Source", column: "Source", one: "referrer", many: "referrers", filter: "Source", top: "Top sources" },
  campaign: { name: "Campaign", column: "Campaign", one: "campaign", many: "campaigns", filter: "Campaign", top: "Top campaigns" },
  country: { name: "Country", column: "Country", one: "country", many: "countries", filter: "Country", top: "Top countries" },
  city: { name: "City", column: "City", one: "city", many: "cities", filter: "City", top: "Top cities" },
  device: { name: "Device", column: "Device", one: "device type", many: "device types", filter: "Device", top: "Top devices" },
  browser: { name: "Browser", column: "Browser", one: "browser", many: "browsers", filter: "Browser", top: "Top browsers" },
  os: { name: "OS", column: "OS", one: "system", many: "systems", filter: "OS", top: "Top systems" }
}, It = ["page", "source", "campaign", "country", "device", "browser", "os"], ne = (a) => `${a.dim}:${a.id}`, nt = (a) => a.map(ne).sort().join(","), Ht = (a, n, s) => ce(a.range) === ce(n) && nt(a.filters) === nt(s), Et = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }), G = (a) => Et.format(Math.round(a)), Q = (a) => `${(Math.round(a * 10) / 10).toFixed(1)}%`, de = (a) => {
  const n = Math.round(a);
  return n < 60 ? `${n}s` : `${Math.floor(n / 60)}m ${String(n % 60).padStart(2, "0")}s`;
}, Pt = (a) => {
  const n = a * 100;
  return n >= 9.95 ? `${Math.round(n)}` : (Math.round(n * 10) / 10).toFixed(1);
};
function fe(a, n) {
  return a === "bounce" ? Q(n) : a === "duration" ? de(n) : G(n);
}
const ye = [
  { key: "visitors", label: "Visitors" },
  { key: "pageviews", label: "Page views" },
  { key: "signups", label: "Signups" },
  { key: "bounce", label: "Bounce rate" },
  { key: "duration", label: "Visit duration" }
], _t = (a) => a !== "bounce" && a !== "duration";
function Ot(a, n, s) {
  if (a === "bounce") {
    const d = n - s;
    return { text: `${Math.abs(Math.round(d * 10) / 10).toFixed(1)} pts`, up: d >= 0, good: d < 0 };
  }
  const r = s ? n / s - 1 : 0;
  return { text: Q(Math.abs(r * 100)), up: r >= 0, good: r >= 0 };
}
const qe = (a) => ({ text: Q(Math.abs(a * 100)), up: a >= 0, good: a >= 0 }), qt = [1, 2, 2.5, 5, 10];
function ot(a, n = qt, s = 0) {
  if (a <= 0) return 1;
  const r = 10 ** Math.floor(Math.log10(a));
  for (const d of n) if (d * r >= a * (1 - s)) return d * r;
  return 10 * r;
}
function Kt(a, n) {
  const s = Math.max(...n, 0);
  if (_t(a)) {
    const h = ot(s / 3);
    return [0, h, 2 * h, 3 * h];
  }
  const r = n.length ? Math.min(...n) : 0, d = Math.max(s - r, a === "duration" ? 1 : 0.1), g = ot(d / 1.5, [1, 2, 5, 10], 0.02), k = Math.max(0, Math.floor((r - 0.85 * d) / g) * g);
  return [0, 1, 2, 3].map((h) => k + h * g);
}
function Gt(a, n) {
  return a === "bounce" ? `${Number(n.toFixed(1))}%` : a === "duration" ? de(n) : n >= 1e3 ? `${Number((n / 1e3).toFixed(1))}K` : `${Number(n.toFixed(1))}`;
}
function Ut(a, n = 7) {
  if (a <= 1) return a ? [0] : [];
  const s = Math.max(1, Math.ceil(a / Math.max(2, n))), r = [];
  for (let d = 0; d < a - 1; d += s) (a - 1 - d >= s / 2 || d === 0) && r.push(d);
  return r.push(a - 1), r;
}
function Ee(a, n) {
  const s = a.length;
  if (!s) return "";
  const r = (l) => l.toFixed(1);
  if (s === 1) return `M${r(a[0])} ${r(n[0])}`;
  const d = (l) => l < 0 ? -1 : 1, g = (l, b) => {
    const f = a[l + 1] - a[l];
    return f ? (3 * (n[l + 1] - n[l]) / f - b) / 2 : b;
  }, k = (l) => {
    const b = a[l] - a[l - 1], f = a[l + 1] - a[l], C = (n[l] - n[l - 1]) / (b || (f < 0 ? -0 : 0)), x = (n[l + 1] - n[l]) / (f || (b < 0 ? -0 : 0)), S = (C * f + x * b) / (b + f);
    return (d(C) + d(x)) * Math.min(Math.abs(C), Math.abs(x), 0.5 * Math.abs(S)) || 0;
  }, h = new Array(s);
  if (s === 2)
    h[0] = h[1] = (n[1] - n[0]) / (a[1] - a[0]);
  else {
    for (let l = 1; l < s - 1; l++) h[l] = k(l);
    h[0] = g(0, h[1]), h[s - 1] = (() => {
      const l = a[s - 1] - a[s - 2];
      return l ? (3 * (n[s - 1] - n[s - 2]) / l - h[s - 2]) / 2 : h[s - 2];
    })();
  }
  let w = `M${r(a[0])} ${r(n[0])}`;
  for (let l = 0; l < s - 1; l++) {
    const b = (a[l + 1] - a[l]) / 3;
    w += ` C${r(a[l] + b)} ${r(n[l] + b * h[l])} ${r(a[l + 1] - b)} ${r(n[l + 1] - b * h[l + 1])} ${r(a[l + 1])} ${r(n[l + 1])}`;
  }
  return w;
}
function Wt(a) {
  const n = a.metrics, s = ["date,visitors,pageviews,signups,bounce,duration"];
  return n.visitors.daily.forEach((r, d) => {
    s.push(
      [re(a.from, d), Math.round(r), Math.round(n.pageviews.daily[d]), Math.round(n.signups.daily[d]), (Math.round(n.bounce.daily[d] * 10) / 10).toFixed(1), Math.round(n.duration.daily[d])].join(",")
    );
  }), s.join(`
`);
}
function Xt(a) {
  const n = (r) => /[",\n]/.test(r) ? `"${r.replace(/"/g, '""')}"` : r, s = ["name,visitors,change,pageviews,bounce,duration,signups"];
  for (const r of a)
    s.push([n(r.label), Math.round(r.visitors), (r.change * 100).toFixed(1), Math.round(r.pageviews), r.bounce.toFixed(1), Math.round(r.duration), Math.round(r.signups)].join(","));
  return s.join(`
`);
}
const Zt = "_screen_105l7_1", jt = "_srOnly_105l7_56", Jt = "_shell_105l7_70", Qt = "_sidebar_105l7_80", Yt = "_top_105l7_93", ea = "_workspace_105l7_103", ta = "_workspaceMark_105l7_120", aa = "_mark_105l7_131", na = "_railExpand_105l7_151", oa = "_workspaceName_105l7_157", la = "_workspaceChevron_105l7_164", sa = "_iconButton_105l7_172", ra = "_topToggle_105l7_186", ca = "_searchRow_105l7_191", ia = "_search_105l7_191", da = "_searchIcon_105l7_218", ha = "_searchInput_105l7_222", ua = "_kbd_105l7_241", pa = "_kbdKey_105l7_247", ma = "_sidebarScroll_105l7_260", _a = "_sidebarScrollInner_105l7_269", ga = "_nav_105l7_276", ba = "_views_105l7_277", va = "_item_105l7_283", fa = "_viewRow_105l7_284", ya = "_itemMarker_105l7_317", wa = "_viewGlyph_105l7_318", Na = "_itemIcon_105l7_331", ka = "_itemLabel_105l7_335", Ma = "_viewLabel_105l7_336", Ca = "_itemCount_105l7_344", xa = "_viewMeta_105l7_345", $a = "_section_105l7_352", Sa = "_sectionHead_105l7_357", Ta = "_sectionToggle_105l7_365", La = "_sectionIcon_105l7_381", Da = "_sectionText_105l7_385", Aa = "_sectionChevron_105l7_390", Ra = "_sectionAction_105l7_405", Va = "_sectionBody_105l7_421", Ba = "_sectionContent_105l7_435", Fa = "_bottom_105l7_440", za = "_fold_105l7_447", Ia = "_onlineNow_105l7_452", Ha = "_onlineIcon_105l7_456", Ea = "_account_105l7_461", Pa = "_avatar_105l7_477", Oa = "_initials_105l7_496", qa = "_accountText_105l7_503", Ka = "_accountName_105l7_510", Ga = "_accountDetail_105l7_511", Ua = "_accountChevron_105l7_526", Wa = "_body_105l7_600", Xa = "_main_105l7_608", Za = "_header_105l7_622", ja = "_headerRow_105l7_627", Ja = "_menuButton_105l7_636", Qa = "_crumbs_105l7_642", Ya = "_crumb_105l7_642", en = "_crumbText_105l7_660", tn = "_crumbSep_105l7_667", an = "_title_105l7_671", nn = "_headerActions_105l7_678", on = "_menuAnchor_105l7_686", ln = "_triggerLabel_105l7_695", sn = "_triggerText_105l7_700", rn = "_triggerShort_105l7_706", cn = "_triggerChevron_105l7_711", dn = "_trigger_105l7_695", hn = "_page_105l7_730", un = "_toolbar_105l7_738", pn = "_chips_105l7_750", mn = "_chipTools_105l7_760", _n = "_chip_105l7_750", gn = "_rowMarker_105l7_796", bn = "_chipDim_105l7_802", vn = "_chipValue_105l7_807", fn = "_chipX_105l7_815", yn = "_toolbarNote_105l7_820", wn = "_popover_105l7_826", Nn = "_filterSearch_105l7_849", kn = "_filterList_105l7_874", Mn = "_filterGroup_105l7_882", Cn = "_filterOption_105l7_890", xn = "_optionMarker_105l7_904", $n = "_optionLabel_105l7_911", Sn = "_filterEmpty_105l7_919", Tn = "_pageBody_105l7_927", Ln = "_scroller_105l7_934", Dn = "_content_105l7_950", An = "_chartCard_105l7_960", Rn = "_card_105l7_961", Vn = "_tableWrap_105l7_962", Bn = "_kpiStrip_105l7_974", Fn = "_kpis_105l7_983", zn = "_kpi_105l7_974", In = "_kpiLabel_105l7_1019", Hn = "_kpiValue_105l7_1026", En = "_detailValue_105l7_1027", Pn = "_duration_105l7_1040", On = "_delta_105l7_1045", qn = "_chartBody_105l7_1068", Kn = "_chartHead_105l7_1074", Gn = "_legend_105l7_1084", Un = "_swatch_105l7_1096", Wn = "_swatchPrevious_105l7_1097", Xn = "_chartTools_105l7_1110", Zn = "_chartHint_105l7_1117", jn = "_plot_105l7_1122", Jn = "_yAxis_105l7_1130", Qn = "_chartArea_105l7_1142", Yn = "_grid_105l7_1155", eo = "_band_105l7_1173", to = "_svg_105l7_1181", ao = "_area_105l7_1196", no = "_sparkArea_105l7_1197", oo = "_previous_105l7_1201", lo = "_line_105l7_1210", so = "_sparkLine_105l7_1211", ro = "_crosshair_105l7_1219", co = "_dot_105l7_1233", io = "_dotPrevious_105l7_1234", ho = "_tooltip_105l7_1252", uo = "_tooltipDate_105l7_1269", po = "_tooltipRow_105l7_1273", mo = "_tooltipLabel_105l7_1281", _o = "_tooltipValue_105l7_1285", go = "_tooltipDelta_105l7_1290", bo = "_xAxis_105l7_1298", vo = "_cards_105l7_1314", fo = "_goalsCard_105l7_1327", yo = "_cardHead_105l7_1331", wo = "_cardTabs_105l7_1340", No = "_cardTitle_105l7_1344", ko = "_cardColumn_105l7_1351", Mo = "_goalCols_105l7_1352", Co = "_list_105l7_1360", xo = "_listRow_105l7_1367", $o = "_cellButton_105l7_1368", So = "_tr_105l7_695", To = "_bar_105l7_1395", Lo = "_rowName_105l7_1405", Do = "_rowShare_105l7_1413", Ao = "_rowValue_105l7_1426", Ro = "_logo_105l7_1440", Vo = "_logoMuted_105l7_1444", Bo = "_code_105l7_1448", Fo = "_cardFoot_105l7_1455", zo = "_cardEmpty_105l7_1468", Io = "_goalRow_105l7_1481", Ho = "_goalText_105l7_1489", Eo = "_goalDetail_105l7_1496", Po = "_goalRate_105l7_1504", Oo = "_meter_105l7_1513", qo = "_tablePage_105l7_1533", Ko = "_tableTools_105l7_1537", Go = "_tableCount_105l7_1547", Uo = "_tableSearch_105l7_1551", Wo = "_table_105l7_962", Xo = "_colName_105l7_1578", Zo = "_sortButton_105l7_1608", jo = "_sortIcon_105l7_1623", Jo = "_thText_105l7_1640", Qo = "_cellMuted_105l7_1644", Yo = "_empty_105l7_1650", el = "_tableFoot_105l7_1656", tl = "_goalsTable_105l7_1662", al = "_detail_105l7_1027", nl = "_detailClose_105l7_1700", ol = "_detailBody_105l7_1707", ll = "_detailScroll_105l7_1715", sl = "_detailTitle_105l7_1723", rl = "_detailSub_105l7_1735", cl = "_detailFigure_105l7_1740", il = "_detailUnit_105l7_1751", dl = "_spark_105l7_1197", hl = "_sparkAxis_105l7_1767", ul = "_stats_105l7_1775", pl = "_detailListTitle_105l7_1801", ml = "_detailList_105l7_1801", _l = "_detailActions_105l7_1825", gl = "_detailButton_105l7_1833", bl = "_colSignups_105l7_1870", vl = "_colDuration_105l7_1876", fl = "_colViews_105l7_1877", yl = "_exportLabel_105l7_1891", wl = "_colChange_105l7_1923", Nl = "_colBounce_105l7_1924", kl = "_scrim_105l7_1950", t = {
  screen: Zt,
  srOnly: jt,
  shell: Jt,
  sidebar: Qt,
  top: Yt,
  workspace: ea,
  workspaceMark: ta,
  mark: aa,
  railExpand: na,
  workspaceName: oa,
  workspaceChevron: la,
  iconButton: sa,
  topToggle: ra,
  searchRow: ca,
  search: ia,
  searchIcon: da,
  searchInput: ha,
  kbd: ua,
  kbdKey: pa,
  sidebarScroll: ma,
  sidebarScrollInner: _a,
  nav: ga,
  views: ba,
  item: va,
  viewRow: fa,
  itemMarker: ya,
  viewGlyph: wa,
  itemIcon: Na,
  itemLabel: ka,
  viewLabel: Ma,
  itemCount: Ca,
  viewMeta: xa,
  section: $a,
  sectionHead: Sa,
  sectionToggle: Ta,
  sectionIcon: La,
  sectionText: Da,
  sectionChevron: Aa,
  sectionAction: Ra,
  sectionBody: Va,
  sectionContent: Ba,
  bottom: Fa,
  fold: za,
  onlineNow: Ia,
  onlineIcon: Ha,
  account: Ea,
  avatar: Pa,
  initials: Oa,
  accountText: qa,
  accountName: Ka,
  accountDetail: Ga,
  accountChevron: Ua,
  body: Wa,
  main: Xa,
  header: Za,
  headerRow: ja,
  menuButton: Ja,
  crumbs: Qa,
  crumb: Ya,
  crumbText: en,
  crumbSep: tn,
  title: an,
  headerActions: nn,
  menuAnchor: on,
  export: "_export_105l7_691",
  triggerLabel: ln,
  triggerText: sn,
  triggerShort: rn,
  triggerChevron: cn,
  trigger: dn,
  static: "_static_105l7_722",
  page: hn,
  toolbar: un,
  chips: pn,
  chipTools: mn,
  chip: _n,
  rowMarker: gn,
  chipDim: bn,
  chipValue: vn,
  chipX: fn,
  toolbarNote: yn,
  popover: wn,
  filterSearch: Nn,
  filterList: kn,
  filterGroup: Mn,
  filterOption: Cn,
  optionMarker: xn,
  optionLabel: $n,
  filterEmpty: Sn,
  pageBody: Tn,
  scroller: Ln,
  content: Dn,
  chartCard: An,
  card: Rn,
  tableWrap: Vn,
  kpiStrip: Bn,
  kpis: Fn,
  kpi: zn,
  kpiLabel: In,
  kpiValue: Hn,
  detailValue: En,
  duration: Pn,
  delta: On,
  chartBody: qn,
  chartHead: Kn,
  legend: Gn,
  swatch: Un,
  swatchPrevious: Wn,
  chartTools: Xn,
  chartHint: Zn,
  plot: jn,
  yAxis: Jn,
  chartArea: Qn,
  grid: Yn,
  band: eo,
  svg: to,
  area: ao,
  sparkArea: no,
  previous: oo,
  line: lo,
  sparkLine: so,
  crosshair: ro,
  dot: co,
  dotPrevious: io,
  tooltip: ho,
  tooltipDate: uo,
  tooltipRow: po,
  tooltipLabel: mo,
  tooltipValue: _o,
  tooltipDelta: go,
  xAxis: bo,
  cards: vo,
  goalsCard: fo,
  cardHead: yo,
  cardTabs: wo,
  cardTitle: No,
  cardColumn: ko,
  goalCols: Mo,
  list: Co,
  listRow: xo,
  cellButton: $o,
  tr: So,
  bar: To,
  rowName: Lo,
  rowShare: Do,
  rowValue: Ao,
  logo: Ro,
  logoMuted: Vo,
  code: Bo,
  cardFoot: Fo,
  cardEmpty: zo,
  goalRow: Io,
  goalText: Ho,
  goalDetail: Eo,
  goalRate: Po,
  meter: Oo,
  tablePage: qo,
  tableTools: Ko,
  tableCount: Go,
  tableSearch: Uo,
  table: Wo,
  colName: Xo,
  sortButton: Zo,
  sortIcon: jo,
  thText: Jo,
  cellMuted: Qo,
  empty: Yo,
  tableFoot: el,
  goalsTable: tl,
  detail: al,
  detailClose: nl,
  detailBody: ol,
  detailScroll: ll,
  detailTitle: sl,
  detailSub: rl,
  detailFigure: cl,
  detailUnit: il,
  spark: dl,
  sparkAxis: hl,
  stats: ul,
  detailListTitle: pl,
  detailList: ml,
  detailActions: _l,
  detailButton: gl,
  colSignups: bl,
  colDuration: vl,
  colViews: fl,
  exportLabel: yl,
  colChange: wl,
  colBounce: Nl,
  scrim: kl
}, $e = 1e3, ge = 240, lt = 17.5;
function Ml({ id: a, data: n, metric: s, compare: r, dataKey: d, reduced: g, onZoom: k }) {
  const h = n.metrics[s].daily, w = n.metrics[s].previousDaily, l = h.length, b = (i) => re(n.from, i), f = Kt(s, r ? [...h, ...w] : h), C = f[0], x = f[3], S = K(null), N = K({ area: null, line: null, prev: null }), [y, B] = F({ width: 0, height: 0 }), { width: z } = y, [H, c] = F(null), [v, $] = F(null), [V, D] = F(null), [ee, _] = F(""), A = K(null), W = ye.find((i) => i.key === s).label, u = K(null), O = K(() => {
  });
  if (!u.current) {
    const i = new et(C, { omega: lt, eps: 5e-4 }), p = new et(x, { omega: lt, eps: 5e-4 }), M = new Tt((Z) => (i.step(Z), p.step(Z), O.current(), !(i.resting && p.resting)));
    u.current = { lo: i, hi: p, ticker: M, key: d };
  }
  const E = h.map((i, p) => l > 1 ? p / (l - 1) * $e : $e / 2), j = (i, p, M) => ge * (1 - (i - p) / (M - p || 1)), he = (i, p) => {
    const M = Ee(E, h.map((Z) => j(Z, i, p)));
    return { line: M, area: `${M} L${$e} ${ge} L0 ${ge} Z`, prev: Ee(E, w.map((Z) => j(Z, i, p))) };
  };
  O.current = () => {
    const i = u.current, p = he(i.lo.x, i.hi.x), M = N.current;
    M.line?.setAttribute("d", p.line), M.area?.setAttribute("d", p.area), M.prev?.setAttribute("d", p.prev);
  }, be(() => {
    const i = u.current, p = i.key === d;
    if (i.key = d, !p || g) {
      i.ticker.stop(), i.lo.snap(C), i.hi.snap(x), O.current();
      return;
    }
    i.lo.target = C, i.hi.target = x, O.current(), i.ticker.kick();
  }, [C, x, d, g]), be(() => () => u.current?.ticker.stop(), []), be(() => {
    const i = S.current, p = () => B({ width: i.clientWidth, height: i.clientHeight }), M = new ResizeObserver(p);
    return M.observe(i), p(), () => M.disconnect();
  }, []), be(() => {
    c(null), $(null), D(null), _("");
  }, [d]);
  const ue = (i) => {
    const p = S.current.getBoundingClientRect(), M = Math.min(1, Math.max(0, (i - p.left) / (p.width || 1)));
    return Math.round(M * (l - 1));
  }, U = (i) => {
    const p = fe(s, h[i]);
    _(`${at(b(i))}: ${p}${r ? `, previous ${fe(s, w[i])}` : ""}`);
  }, Ae = (i) => {
    if (i.button !== 0 || !l) return;
    const p = ue(i.clientX);
    A.current = { from: p, moved: !1 }, S.current.setPointerCapture(i.pointerId), D(null), c(p);
  }, J = (i) => {
    const p = ue(i.clientX);
    c(p);
    const M = A.current;
    M && p !== M.from && (M.moved = !0, D(M.from), $(p));
  }, pe = (i) => {
    const p = A.current;
    if (A.current = null, !p) return;
    const M = ue(i.clientX);
    D(null), $(null), p.moved && M !== p.from && k(b(Math.min(M, p.from)), b(Math.max(M, p.from)));
  }, Ne = (i) => {
    if (!l) return;
    const p = v ?? l - 1;
    let M = null;
    if (i.key === "ArrowLeft") M = Math.max(0, p - 1);
    else if (i.key === "ArrowRight") M = Math.min(l - 1, v === null ? l - 1 : p + 1);
    else if (i.key === "Home") M = 0;
    else if (i.key === "End") M = l - 1;
    else if (i.key === "Enter" && V !== null && v !== null && V !== v) {
      i.preventDefault(), k(b(Math.min(V, v)), b(Math.max(V, v)));
      return;
    } else if (i.key === "Escape" && V !== null) {
      i.preventDefault(), i.stopPropagation(), D(null);
      return;
    }
    M !== null && (i.preventDefault(), i.shiftKey && (i.key === "ArrowLeft" || i.key === "ArrowRight") ? V === null && D(p) : D(null), $(M), U(M));
  }, le = H ?? v, I = le !== null && le >= 0 && le < l ? le : null, ke = u.current, R = (i) => l > 1 ? i / (l - 1) * z : z / 2, X = (i) => j(i, ke.lo.target, ke.hi.target) / ge * y.height, te = V !== null && v !== null && Math.max(V, v) < l ? [Math.min(V, v), Math.max(V, v)] : null, Re = I === null ? 0 : R(I) + 12 + 168 > z ? R(I) - 12 - 168 : R(I) + 12, se = I !== null && r && _t(s) && w[I] ? h[I] / w[I] - 1 : null, ae = he(C, x);
  return /* @__PURE__ */ o("div", { className: t.plot, children: [
    /* @__PURE__ */ e("div", { className: t.yAxis, "aria-hidden": "true", children: [...f].reverse().map((i, p) => /* @__PURE__ */ e("span", { children: Gt(s, i) }, p)) }),
    /* @__PURE__ */ o(
      "div",
      {
        ref: S,
        className: t.chartArea,
        tabIndex: 0,
        role: "img",
        "aria-describedby": `${a}-status`,
        "aria-label": `${W} by day. Arrow keys inspect a day; hold Shift to select days, then Enter to zoom.`,
        onPointerDown: Ae,
        onPointerMove: J,
        onPointerUp: pe,
        onPointerLeave: () => !A.current && c(null),
        onKeyDown: Ne,
        onBlur: () => {
          $(null), D(null);
        },
        children: [
          /* @__PURE__ */ o("div", { className: t.grid, "aria-hidden": "true", children: [
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {})
          ] }),
          te && /* @__PURE__ */ e("span", { className: t.band, style: { left: R(te[0]), width: R(te[1]) - R(te[0]) }, "aria-hidden": "true" }),
          /* @__PURE__ */ o("svg", { className: t.svg, viewBox: `0 0 ${$e} ${ge}`, preserveAspectRatio: "none", "aria-hidden": "true", children: [
            /* @__PURE__ */ e("path", { ref: (i) => {
              N.current.area = i;
            }, className: t.area, d: ae.area }),
            /* @__PURE__ */ e("path", { ref: (i) => {
              N.current.prev = i;
            }, className: t.previous, d: ae.prev, style: { opacity: r ? 1 : 0 } }),
            /* @__PURE__ */ e("path", { ref: (i) => {
              N.current.line = i;
            }, className: t.line, d: ae.line })
          ] }, d),
          I !== null && /* @__PURE__ */ o(T, { children: [
            /* @__PURE__ */ e("span", { className: t.crosshair, style: { left: R(I) }, "aria-hidden": "true" }),
            r && /* @__PURE__ */ e("span", { className: t.dotPrevious, style: { left: R(I), top: X(w[I]) }, "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: t.dot, style: { left: R(I), top: X(h[I]) }, "aria-hidden": "true" }),
            /* @__PURE__ */ o("div", { className: t.tooltip, style: { left: Re }, "aria-hidden": "true", children: [
              /* @__PURE__ */ e("span", { className: t.tooltipDate, children: at(b(I)) }),
              /* @__PURE__ */ o("span", { className: t.tooltipRow, children: [
                /* @__PURE__ */ e("i", { className: t.swatch }),
                /* @__PURE__ */ e("span", { className: t.tooltipLabel, children: W }),
                /* @__PURE__ */ e("b", { className: t.tooltipValue, children: fe(s, h[I]) })
              ] }),
              r && /* @__PURE__ */ o("span", { className: t.tooltipRow, children: [
                /* @__PURE__ */ e("i", { className: t.swatchPrevious }),
                /* @__PURE__ */ e("span", { className: t.tooltipLabel, children: "Previous" }),
                /* @__PURE__ */ e("b", { className: t.tooltipValue, children: fe(s, w[I]) })
              ] }),
              se !== null && /* @__PURE__ */ e("span", { className: t.tooltipDelta, "data-bad": se < 0 ? "" : void 0, children: `${se >= 0 ? "+" : "-"}${(Math.round(Math.abs(se) * 1e3) / 10).toFixed(1)}% on the previous period` })
            ] })
          ] }),
          /* @__PURE__ */ e("span", { className: t.srOnly, id: `${a}-status`, role: "status", children: ee })
        ]
      }
    ),
    /* @__PURE__ */ e("div", { className: t.xAxis, "aria-hidden": "true", children: Ut(l, z ? Math.min(7, Math.floor(z / 72)) : 7).map((i, p, M) => /* @__PURE__ */ e(
      "span",
      {
        style: { left: `${l > 1 ? i / (l - 1) * 100 : 50}%`, transform: `translateX(${p === 0 ? "0%" : p === M.length - 1 ? "-100%" : "-50%"})` },
        children: oe(b(i))
      },
      i
    )) })
  ] });
}
function Cl({ values: a, label: n }) {
  const d = a.length, g = Math.max(...a, 1), k = a.map((l, b) => d > 1 ? b / (d - 1) * 300 : 300 / 2), h = a.map((l) => 8 + 64 * (1 - l / g)), w = Ee(k, h);
  return /* @__PURE__ */ o("svg", { className: t.spark, viewBox: "0 0 300 72", preserveAspectRatio: "none", role: "img", "aria-label": n, children: [
    /* @__PURE__ */ e("path", { className: t.sparkArea, d: `${w} L300 72 L0 72 Z` }),
    /* @__PURE__ */ e("path", { className: t.sparkLine, d: w })
  ] });
}
const xl = {
  panelLeft: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }),
    /* @__PURE__ */ e("path", { d: "M9 3v18" })
  ] }),
  chevronDown: /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }),
  chevronRight: /* @__PURE__ */ e("path", { d: "m9 18 6-6-6-6" }),
  chevronsUpDown: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "m7 15 5 5 5-5" }),
    /* @__PURE__ */ e("path", { d: "m7 9 5-5 5 5" })
  ] }),
  search: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  layoutDashboard: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("rect", { width: "7", height: "9", x: "3", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "5", x: "14", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "9", x: "14", y: "12", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "5", x: "3", y: "16", rx: "1" })
  ] }),
  fileText: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  signpost: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M12 13v8" }),
    /* @__PURE__ */ e("path", { d: "M12 3v3" }),
    /* @__PURE__ */ e("path", { d: "M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z" })
  ] }),
  mapPin: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "10", r: "3" })
  ] }),
  monitorSmartphone: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" }),
    /* @__PURE__ */ e("path", { d: "M10 19v-3.96 3.15" }),
    /* @__PURE__ */ e("path", { d: "M7 19h5" }),
    /* @__PURE__ */ e("rect", { width: "6", height: "10", x: "16", y: "12", rx: "2" })
  ] }),
  target: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "6" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "2" })
  ] }),
  bookmark: /* @__PURE__ */ e("path", { d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" }),
  plus: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M5 12h14" }),
    /* @__PURE__ */ e("path", { d: "M12 5v14" })
  ] }),
  calendarRange: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
    /* @__PURE__ */ e("path", { d: "M16 2v3" }),
    /* @__PURE__ */ e("path", { d: "M3 9h18" }),
    /* @__PURE__ */ e("path", { d: "M8 2v3" }),
    /* @__PURE__ */ e("path", { d: "M17 13h-6" }),
    /* @__PURE__ */ e("path", { d: "M13 17H7" }),
    /* @__PURE__ */ e("path", { d: "M7 13h.01" }),
    /* @__PURE__ */ e("path", { d: "M17 17h.01" })
  ] }),
  calendarDays: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M8 2v3" }),
    /* @__PURE__ */ e("path", { d: "M16 2v3" }),
    /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
    /* @__PURE__ */ e("path", { d: "M3 9h18" }),
    /* @__PURE__ */ e("path", { d: "M8 13h.01" }),
    /* @__PURE__ */ e("path", { d: "M12 13h.01" }),
    /* @__PURE__ */ e("path", { d: "M16 13h.01" }),
    /* @__PURE__ */ e("path", { d: "M8 17h.01" }),
    /* @__PURE__ */ e("path", { d: "M12 17h.01" }),
    /* @__PURE__ */ e("path", { d: "M16 17h.01" })
  ] }),
  activity: /* @__PURE__ */ e("path", { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" }),
  menu: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M4 5h16" }),
    /* @__PURE__ */ e("path", { d: "M4 12h16" }),
    /* @__PURE__ */ e("path", { d: "M4 19h16" })
  ] }),
  download: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M12 15V3" }),
    /* @__PURE__ */ e("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
    /* @__PURE__ */ e("path", { d: "m7 10 5 5 5-5" })
  ] }),
  listFilter: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M2 5h20" }),
    /* @__PURE__ */ e("path", { d: "M6 12h12" }),
    /* @__PURE__ */ e("path", { d: "M9 19h6" })
  ] }),
  arrowUpRight: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M7 7h10v10" }),
    /* @__PURE__ */ e("path", { d: "M7 17 17 7" })
  ] }),
  arrowDownRight: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "m7 7 10 10" }),
    /* @__PURE__ */ e("path", { d: "M17 7v10H7" })
  ] }),
  arrowDown: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M12 5v14" }),
    /* @__PURE__ */ e("path", { d: "m19 12-7 7-7-7" })
  ] }),
  link2: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M9 17H7A5 5 0 0 1 7 7h2" }),
    /* @__PURE__ */ e("path", { d: "M15 7h2a5 5 0 1 1 0 10h-2" }),
    /* @__PURE__ */ e("line", { x1: "8", x2: "16", y1: "12", y2: "12" })
  ] }),
  globe: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
    /* @__PURE__ */ e("path", { d: "M2 12h20" })
  ] }),
  check: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }),
  mail: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
    /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
  ] }),
  shieldCheck: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
    /* @__PURE__ */ e("path", { d: "m9 12 2 2 4-4" })
  ] }),
  x: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
  ] }),
  copy: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }),
    /* @__PURE__ */ e("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })
  ] }),
  rotateCcw: /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
    /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
  ] })
};
function L({ name: a, size: n = 16, stroke: s = 1.75, className: r }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      width: n,
      height: n,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: s,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: r,
      "aria-hidden": "true",
      children: xl[a]
    }
  );
}
const $l = {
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
function gt({ id: a, size: n = 16, logoClass: s, mutedClass: r }) {
  const d = $l[a];
  return d ? /* @__PURE__ */ e("svg", { width: n, height: n, viewBox: "0 0 24 24", "aria-hidden": "true", className: s, style: d.color ? { color: d.color } : void 0, children: /* @__PURE__ */ e("path", { d: d.d, fill: "currentColor" }) }) : /* @__PURE__ */ e(L, { name: a === "direct" ? "link2" : "globe", size: n, className: r });
}
function bt() {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M11.3 12.7H18.8A7.5 7.5 0 1 1 11.3 5.2ZM12.7 11.3V3.8A7.5 7.5 0 0 1 20.2 11.3Z", fill: "currentColor", fillRule: "evenodd" }) });
}
function Le({ delta: a, compact: n }) {
  return /* @__PURE__ */ o("span", { className: t.delta, "data-good": a.good ? "" : void 0, "data-bad": a.good ? void 0 : "", "data-compact": n ? "" : void 0, children: [
    /* @__PURE__ */ e(L, { name: a.up ? "arrowUpRight" : "arrowDownRight", size: 13, stroke: 2 }),
    a.text,
    /* @__PURE__ */ e("span", { className: t.srOnly, children: `${a.up ? "up" : "down"} on the previous period` })
  ] });
}
function we({ dim: a, id: n, code: s }) {
  return a === "source" ? /* @__PURE__ */ e("span", { className: t.rowMarker, children: /* @__PURE__ */ e(gt, { id: n, logoClass: t.logo, mutedClass: t.logoMuted }) }) : s ? /* @__PURE__ */ e("span", { className: t.rowMarker, children: /* @__PURE__ */ e("span", { className: t.code, children: s }) }) : null;
}
function Sl({ target: a, detailKey: n, data: s, closing: r, reduced: d, closeRef: g, onClose: k, onAddFilter: h }) {
  const [w, l] = F(""), b = s.metrics.visitors.daily.length, f = [oe(s.from), oe(re(s.from, Math.max(0, b - 1)))], C = s.metrics.visitors.total, x = async (_) => {
    try {
      await navigator.clipboard.writeText(_);
    } catch {
    }
    l("Copied"), window.setTimeout(() => l(""), 2e3);
  };
  let S, N, y, B, z, H, c, v, $, V;
  if (a.kind === "goal") {
    const _ = a.goal;
    S = { label: _.name }, N = `Goal, ${_.detail}`, y = _.uniques, B = "uniques", z = _.change, H = _.daily, c = `Daily uniques for ${_.name}`, v = [
      ["Total events", G(_.total)],
      ["Conversion", `${((C ? _.uniques / C : 0) * 100).toFixed(2)}%`],
      ["Per visitor", (_.uniques ? _.total / _.uniques : 0).toFixed(1)],
      ["Event name", _.event]
    ], $ = _.related, V = [{ label: "Copy event name", icon: "copy", run: () => x(_.event) }];
  } else {
    const { dim: _, row: A } = a;
    S = { code: A.code, label: A.label }, N = `${Y[_].name}, ${Q((C ? A.visitors / C : 0) * 100)} of visitors`, y = A.visitors, B = "visitors", z = A.change, H = A.daily, c = `Daily visitors for ${A.label}`, v = [
      ["Page views", G(A.pageviews)],
      ["Bounce rate", Q(A.bounce)],
      ["Visit duration", de(A.duration)],
      ["Signups", G(A.signups)]
    ], $ = A.related;
    const W = A.url;
    V = [
      { label: "Add filter", icon: "listFilter", primary: !0, run: () => h({ dim: _ === "entry" ? "page" : _, id: A.id, label: A.label }) },
      ...W ? [{ label: "Copy URL", icon: "copy", run: () => x(W) }] : []
    ];
  }
  const D = $?.rows ?? [], ee = Math.max(...D.map((_) => _.value), 1);
  return /* @__PURE__ */ o("aside", { className: t.detail, "aria-label": `Details for ${S.label}`, "data-closing": r ? "" : void 0, children: [
    /* @__PURE__ */ e(dt, { ref: g, variant: "ghost", size: "sm", className: t.detailClose, "aria-label": "Close details", onClick: k, children: /* @__PURE__ */ e(L, { name: "x", size: 16 }) }),
    /* @__PURE__ */ e("div", { className: t.detailBody, children: /* @__PURE__ */ o("div", { className: t.detailScroll, children: [
      /* @__PURE__ */ o("h3", { className: t.detailTitle, children: [
        S.code && /* @__PURE__ */ e("span", { className: t.code, children: S.code }),
        /* @__PURE__ */ e("span", { children: S.label })
      ] }),
      /* @__PURE__ */ e("p", { className: t.detailSub, children: N }),
      /* @__PURE__ */ o("div", { className: t.detailFigure, children: [
        /* @__PURE__ */ e("span", { className: t.detailValue, children: /* @__PURE__ */ e(Ie, { value: G(y), reduced: d }) }),
        /* @__PURE__ */ e("span", { className: t.detailUnit, children: B }),
        /* @__PURE__ */ e(Le, { delta: qe(z) })
      ] }),
      H && H.length > 1 && /* @__PURE__ */ o(T, { children: [
        /* @__PURE__ */ e(Cl, { values: H, label: c }),
        /* @__PURE__ */ o("div", { className: t.sparkAxis, "aria-hidden": "true", children: [
          /* @__PURE__ */ e("span", { children: f[0] }),
          /* @__PURE__ */ e("span", { children: f[1] })
        ] })
      ] }),
      /* @__PURE__ */ e("dl", { className: t.stats, children: v.map(([_, A]) => /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("dt", { children: _ }),
        /* @__PURE__ */ e("dd", { children: A })
      ] }, _)) }),
      $ && D.length > 0 && /* @__PURE__ */ o(T, { children: [
        /* @__PURE__ */ e("h4", { className: t.detailListTitle, children: Y[$.dim].top }),
        /* @__PURE__ */ e("ul", { className: t.detailList, children: D.map((_) => /* @__PURE__ */ o("li", { children: [
          /* @__PURE__ */ e("span", { className: t.bar, style: { transform: `scaleX(${Number((_.value / ee).toFixed(4))})` }, "aria-hidden": "true" }),
          $.dim === "source" && /* @__PURE__ */ e(we, { dim: "source", id: _.id }),
          /* @__PURE__ */ e("span", { className: t.rowName, children: _.label }),
          /* @__PURE__ */ e("span", { className: t.rowValue, children: G(_.value) })
        ] }, _.id)) })
      ] })
    ] }) }, n),
    /* @__PURE__ */ o("div", { className: t.detailActions, children: [
      V.map((_) => /* @__PURE__ */ o(ie, { variant: _.primary ? "primary" : "secondary", size: "sm", className: t.detailButton, onClick: _.run, children: [
        /* @__PURE__ */ e(L, { name: _.icon, size: 16 }),
        _.icon === "copy" && w ? "Copied" : _.label
      ] }, _.label)),
      /* @__PURE__ */ e("span", { className: t.srOnly, "aria-live": "polite", children: w })
    ] })
  ] });
}
function Tl({ range: a, onChange: n }) {
  return /* @__PURE__ */ e(
    He,
    {
      align: "end",
      items: [
        {
          type: "radio",
          // A zoomed or saved range is a pair of dates, which matches no preset.
          value: ce(a),
          onValueChange: (s) => n(s),
          options: ut.map((s) => ({ value: s.key, label: s.label }))
        }
      ],
      trigger: /* @__PURE__ */ o(ie, { variant: "secondary", size: "sm", className: t.trigger, children: [
        /* @__PURE__ */ e(L, { name: "calendarDays", size: 16 }),
        /* @__PURE__ */ o("span", { className: t.triggerLabel, children: [
          /* @__PURE__ */ e("span", { className: t.triggerText, children: Te(a) }),
          /* @__PURE__ */ e("span", { className: t.triggerShort, "aria-hidden": "true", children: mt(a) })
        ] }),
        /* @__PURE__ */ e(L, { name: "chevronDown", size: 15, className: t.triggerChevron })
      ] })
    }
  );
}
function Ll({ options: a, filters: n, onAdd: s }) {
  const [r, d] = F(!1), [g, k] = F(""), [h, w] = F(0), l = K(null), b = K(null), f = K(null), C = Pe();
  Lt(r, b, (c) => {
    d(!1), c && l.current?.focus();
  }, l);
  const x = g.trim().toLowerCase(), S = It.map((c) => {
    const v = new Set(n.map(ne)), $ = a(c).filter((D) => !v.has(ne({ dim: c, id: D.id }))), V = x ? $.filter((D) => `${Y[c].filter} ${D.label}`.toLowerCase().includes(x)) : $.slice(0, 4);
    return { dim: c, options: V.map((D) => ({ dim: c, id: D.id, label: D.label, code: D.code })) };
  }).filter((c) => c.options.length), N = S.flatMap((c) => c.options), y = Math.min(h, Math.max(0, N.length - 1));
  be(() => {
    f.current?.querySelector(`[data-index="${y}"]`)?.scrollIntoView({ block: "nearest" });
  }, [y]);
  const B = (c) => {
    d(!1), k(""), w(0), s({ dim: c.dim, id: c.id, label: c.label }), l.current?.focus();
  }, z = (c) => {
    if (it(c)) return;
    const v = N.length;
    if (!v) return;
    const $ = c.key === "ArrowDown" ? Math.min(v - 1, y + 1) : c.key === "ArrowUp" ? Math.max(0, y - 1) : c.key === "Home" ? 0 : c.key === "End" ? v - 1 : -1;
    $ >= 0 ? (c.preventDefault(), w($)) : c.key === "Enter" && (c.preventDefault(), B(N[y]));
  };
  let H = -1;
  return /* @__PURE__ */ e("div", { className: t.chipTools, children: /* @__PURE__ */ o("div", { className: t.menuAnchor, children: [
    /* @__PURE__ */ o(
      ie,
      {
        ref: l,
        variant: "ghost",
        size: "sm",
        "aria-haspopup": "dialog",
        "aria-expanded": r,
        "data-state": r ? "open" : "closed",
        onClick: () => {
          d((c) => !c), k(""), w(0);
        },
        children: [
          /* @__PURE__ */ e(L, { name: "listFilter", size: 16 }),
          "Filter"
        ]
      }
    ),
    r && /* @__PURE__ */ o("div", { ref: b, className: `${t.popover} ${t.filterPop}`, role: "dialog", "aria-label": "Add a filter", tabIndex: -1, children: [
      /* @__PURE__ */ o("label", { className: t.filterSearch, children: [
        /* @__PURE__ */ e(L, { name: "search", size: 16 }),
        /* @__PURE__ */ e(
          "input",
          {
            autoFocus: !0,
            placeholder: "Filter by page, source, country…",
            role: "combobox",
            "aria-expanded": "true",
            "aria-controls": C,
            "aria-activedescendant": N.length ? `${C}-${y}` : void 0,
            "aria-autocomplete": "list",
            spellCheck: !1,
            ...ct("search"),
            value: g,
            onChange: (c) => {
              k(c.target.value), w(0);
            },
            onKeyDown: z
          }
        )
      ] }),
      /* @__PURE__ */ o("div", { ref: f, id: C, className: t.filterList, role: "listbox", "aria-label": "Filter values", children: [
        S.map((c) => /* @__PURE__ */ o("div", { children: [
          /* @__PURE__ */ e("div", { className: t.filterGroup, "aria-hidden": "true", children: Y[c.dim].filter }),
          c.options.map((v) => {
            H += 1;
            const $ = H;
            return /* @__PURE__ */ o(
              "div",
              {
                id: `${C}-${$}`,
                role: "option",
                "aria-selected": $ === y,
                "data-index": $,
                "data-active": $ === y ? "" : void 0,
                className: t.filterOption,
                onPointerMove: () => w($),
                onClick: () => B(v),
                children: [
                  /* @__PURE__ */ e("span", { className: t.optionMarker, children: /* @__PURE__ */ e(we, { dim: v.dim, id: v.id, code: v.code }) }),
                  /* @__PURE__ */ e("span", { className: t.optionLabel, children: v.label })
                ]
              },
              v.id
            );
          })
        ] }, c.dim)),
        !N.length && /* @__PURE__ */ e("p", { className: t.filterEmpty, children: "No matches" })
      ] })
    ] })
  ] }) });
}
const Ke = [
  { group: "pages", label: "Pages", tabs: [{ value: "page", label: "Top pages" }, { value: "entry", label: "Entry pages" }] },
  { group: "sources", label: "Sources", tabs: [{ value: "source", label: "Referrers" }, { value: "campaign", label: "Campaigns" }] },
  { group: "locations", label: "Locations", tabs: [{ value: "country", label: "Countries" }, { value: "city", label: "Cities" }] },
  { group: "devices", label: "Devices", tabs: [{ value: "device", label: "Devices" }, { value: "browser", label: "Browsers" }, { value: "os", label: "Systems" }] }
], vt = (a) => a && a[0].toUpperCase() + a.slice(1);
function De(a) {
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(a.key)) return;
  const r = [...a.currentTarget.closest("[data-rows]")?.querySelectorAll("[data-row]") ?? []], d = r.indexOf(a.target);
  if (d < 0) return;
  a.preventDefault();
  const g = a.key === "Home" ? 0 : a.key === "End" ? r.length - 1 : Math.min(r.length - 1, Math.max(0, d + (a.key === "ArrowDown" ? 1 : -1)));
  r[g]?.focus();
}
function Dl(a) {
  const { uid: n, data: s, metric: r, reduced: d } = a, g = K([]), k = (l, b) => {
    const f = ye.length, C = Dt(l, b, f);
    C < 0 || (l.preventDefault(), a.onMetric(ye[C].key), g.current[C]?.focus());
  }, h = `${n}-chart`, w = ye.find((l) => l.key === r).label;
  return /* @__PURE__ */ o(T, { children: [
    /* @__PURE__ */ o("section", { className: t.chartCard, "aria-label": "Key metrics", children: [
      /* @__PURE__ */ e("div", { className: t.kpiStrip, children: /* @__PURE__ */ e("div", { className: t.kpis, role: "tablist", "aria-label": "Metric", children: ye.map((l, b) => {
        const f = s.metrics[l.key].total, C = s.metrics[l.key].previousTotal, x = l.key === r;
        return /* @__PURE__ */ o(
          "button",
          {
            ref: (S) => {
              g.current[b] = S;
            },
            type: "button",
            role: "tab",
            id: `${n}-${l.key}`,
            className: t.kpi,
            "aria-selected": x,
            "aria-controls": h,
            tabIndex: x ? 0 : -1,
            onClick: () => a.onMetric(l.key),
            onKeyDown: (S) => k(S, b),
            children: [
              /* @__PURE__ */ e("span", { className: t.kpiLabel, children: l.label }),
              /* @__PURE__ */ e("span", { className: t.kpiValue, children: l.key === "duration" ? /* @__PURE__ */ e("span", { className: t.duration, children: de(f).split(" ").map((S, N) => /* @__PURE__ */ e(Ie, { value: S, reduced: d }, N)) }) : /* @__PURE__ */ e(Ie, { value: fe(l.key, f), reduced: d }) }),
              /* @__PURE__ */ e(Le, { delta: Ot(l.key, f, C) })
            ]
          },
          l.key
        );
      }) }) }),
      /* @__PURE__ */ o("div", { className: t.chartBody, id: h, role: "tabpanel", "aria-labelledby": `${n}-${r}`, children: [
        /* @__PURE__ */ o("div", { className: t.chartHead, children: [
          /* @__PURE__ */ o("div", { className: t.legend, children: [
            /* @__PURE__ */ o("span", { children: [
              /* @__PURE__ */ e("i", { className: t.swatch }),
              w
            ] }),
            a.compare && /* @__PURE__ */ o("span", { children: [
              /* @__PURE__ */ e("i", { className: t.swatchPrevious }),
              "Previous period"
            ] })
          ] }),
          /* @__PURE__ */ o("div", { className: t.chartTools, children: [
            a.zoomed ? /* @__PURE__ */ o(ie, { variant: "ghost", size: "sm", onClick: a.onResetZoom, children: [
              /* @__PURE__ */ e(L, { name: "rotateCcw", size: 16 }),
              "Reset zoom"
            ] }) : /* @__PURE__ */ e("span", { className: t.chartHint, children: "Drag across the chart to zoom" }),
            /* @__PURE__ */ e(Rt, { label: "Compare", "aria-label": "Compare with the previous period", checked: a.compare, onCheckedChange: a.onCompare })
          ] })
        ] }),
        /* @__PURE__ */ e(Ml, { id: `${n}-plot`, data: s, metric: r, compare: a.compare, dataKey: a.dataKey, reduced: d, onZoom: a.onZoom })
      ] })
    ] }),
    /* @__PURE__ */ o("div", { className: t.cards, children: [
      Ke.map((l) => /* @__PURE__ */ e(Al, { ...a, group: l }, l.group)),
      /* @__PURE__ */ e(Rl, { ...a })
    ] })
  ] });
}
function Al({ data: a, filters: n, tabs: s, onTab: r, onViewAll: d, openKey: g, onOpen: k, group: h }) {
  const w = s[h.group], l = a.breakdowns[w], b = a.metrics.visitors.total, f = [...l].sort((N, y) => y.visitors - N.visitors).slice(0, 7), C = f[0]?.visitors || 1, x = n.some((N) => N.dim === w), S = Y[w];
  return /* @__PURE__ */ o("section", { className: t.card, "aria-label": h.label, children: [
    /* @__PURE__ */ o("div", { className: t.cardHead, children: [
      /* @__PURE__ */ e(ht, { label: h.label, options: h.tabs, value: w, onValueChange: (N) => r(h.group, N), className: t.cardTabs }),
      /* @__PURE__ */ e("span", { className: t.cardColumn, children: "Visitors" })
    ] }),
    /* @__PURE__ */ e("ul", { className: t.list, "data-rows": "", children: f.map((N) => {
      const y = `${w}:${N.id}`;
      return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: t.listRow,
          "data-row": "",
          "data-detail-key": y,
          "aria-current": g === y ? "true" : void 0,
          onClick: (B) => k(y, B.currentTarget, B.detail === 0),
          onKeyDown: De,
          children: [
            /* @__PURE__ */ e("span", { className: t.bar, style: { transform: `scaleX(${Number((N.visitors / C).toFixed(4))})` }, "aria-hidden": "true" }),
            /* @__PURE__ */ e(we, { dim: w, id: N.id, code: N.code }),
            /* @__PURE__ */ e("span", { className: t.rowName, title: N.label, children: N.label }),
            /* @__PURE__ */ o("span", { className: t.rowShare, children: [
              Pt(b ? N.visitors / b : 0),
              /* @__PURE__ */ e("span", { children: "%" })
            ] }),
            /* @__PURE__ */ e("span", { className: t.rowValue, children: /* @__PURE__ */ e("span", { children: G(N.visitors) }) })
          ]
        }
      ) }, y);
    }) }),
    !l.length && /* @__PURE__ */ e("p", { className: t.cardEmpty, children: `No ${S.many} in this range` }),
    /* @__PURE__ */ o("button", { type: "button", className: t.cardFoot, onClick: () => d(h.group), children: [
      x && l.length < 2 || !l.length ? "Open the full table" : `View all ${l.length} ${l.length === 1 ? S.one : S.many}`,
      /* @__PURE__ */ e(L, { name: "chevronRight", size: 13 })
    ] })
  ] });
}
function Rl({ data: a, openKey: n, onOpen: s }) {
  const r = a.goals, d = a.metrics.visitors.total;
  return /* @__PURE__ */ o("section", { className: `${t.card} ${t.goalsCard}`, "aria-label": "Goals", children: [
    /* @__PURE__ */ o("div", { className: t.cardHead, children: [
      /* @__PURE__ */ e("h3", { className: t.cardTitle, children: "Goals" }),
      /* @__PURE__ */ o("span", { className: t.goalCols, children: [
        /* @__PURE__ */ e("span", { children: "Uniques" }),
        /* @__PURE__ */ e("span", { children: "Conversion" })
      ] })
    ] }),
    /* @__PURE__ */ e("ul", { className: t.list, "data-rows": "", children: r.map((g) => {
      const k = `goal:${g.id}`, h = d ? g.uniques / d : 0;
      return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: `${t.listRow} ${t.goalRow}`,
          "data-row": "",
          "data-detail-key": k,
          "aria-current": n === k ? "true" : void 0,
          onClick: (w) => s(k, w.currentTarget, w.detail === 0),
          onKeyDown: De,
          children: [
            /* @__PURE__ */ o("span", { className: t.goalText, children: [
              /* @__PURE__ */ e("span", { className: t.rowName, children: g.name }),
              /* @__PURE__ */ e("span", { className: t.goalDetail, children: vt(g.detail) })
            ] }),
            /* @__PURE__ */ e("span", { className: t.rowValue, children: /* @__PURE__ */ e("span", { children: G(g.uniques) }) }),
            /* @__PURE__ */ o("span", { className: t.goalRate, children: [
              /* @__PURE__ */ e("span", { className: t.meter, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { style: { transform: `scaleX(${Number(Math.min(1, h / 0.06).toFixed(4))})` } }) }),
              /* @__PURE__ */ e("span", { className: t.rowValue, children: `${(h * 100).toFixed(2)}%` })
            ] })
          ]
        }
      ) }, k);
    }) }),
    !r.length && /* @__PURE__ */ e("p", { className: t.cardEmpty, children: "No goals yet" })
  ] });
}
const Vl = [
  { section: "overview", label: "Overview", icon: "layoutDashboard" },
  { section: "pages", label: "Pages", icon: "fileText" },
  { section: "sources", label: "Sources", icon: "signpost" },
  { section: "locations", label: "Locations", icon: "mapPin" },
  { section: "devices", label: "Devices", icon: "monitorSmartphone" },
  { section: "goals", label: "Goals", icon: "target" }
];
function Bl({ view: a }) {
  const n = a.filters[0];
  return n ? n.dim === "source" ? /* @__PURE__ */ e(gt, { id: n.id, logoClass: t.logo, mutedClass: t.logoMuted }) : n.dim === "country" || n.dim === "city" ? /* @__PURE__ */ e(L, { name: "mapPin", size: 16 }) : /* @__PURE__ */ e(L, { name: "fileText", size: 16 }) : /* @__PURE__ */ e(L, { name: "calendarRange", size: 16 });
}
function Fl(a) {
  const n = a.filters.length ? `${a.filters.length} filter${a.filters.length === 1 ? "" : "s"}` : "No filters";
  return {
    short: typeof a.range == "string" ? mt(a.range) : oe(a.range.from),
    aria: `${a.label}, ${n}, ${Te(a.range)}`
  };
}
function zl({ sites: a, site: n, onSite: s, section: r, onSection: d, goalCount: g, views: k, currentView: h, onOpenView: w, onSaveView: l, collapsed: b, onCollapse: f, realtime: C, user: x, accountOptions: S, onAccountOption: N }) {
  const [y, B] = F(!1), [z, H] = F(!0), [c, v] = F(""), $ = K(null), V = Pe();
  ve(() => {
    const u = (O) => {
      At(O, "k") && (O.preventDefault(), b && f(!1), requestAnimationFrame(() => $.current?.focus()));
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [b, f]);
  const D = c.trim().toLowerCase(), ee = Vl.filter((u) => !D || u.label.toLowerCase().includes(D)), _ = k.filter((u) => !D || u.label.toLowerCase().includes(D)), A = [
    {
      type: "radio",
      label: "Switch workspace",
      value: n.id,
      onValueChange: s,
      options: a.map((u) => ({ value: u.id, label: u.name, description: u.detail || void 0, icon: /* @__PURE__ */ e(Il, { site: u }) }))
    }
  ], W = [
    { type: "label", label: x.name, description: x.email, icon: /* @__PURE__ */ e(st, { user: x }) },
    ...S.map(
      (u, O) => ({
        type: "checkbox",
        label: u.label,
        icon: u.icon,
        checked: u.checked,
        onCheckedChange: (E) => N?.(u.id, E),
        separatorBefore: O === 0
      })
    )
  ];
  return /* @__PURE__ */ o("aside", { className: t.sidebar, "aria-label": "Analytics", children: [
    /* @__PURE__ */ o("div", { className: t.top, children: [
      /* @__PURE__ */ e(
        He,
        {
          align: "start",
          items: A,
          open: y,
          onOpenChange: (u) => {
            u && b ? f(!1) : B(u);
          },
          trigger: /* @__PURE__ */ o("button", { type: "button", className: t.workspace, "aria-label": b ? "Expand sidebar" : void 0, children: [
            /* @__PURE__ */ o("span", { className: t.workspaceMark, children: [
              /* @__PURE__ */ e("span", { className: t.mark, "aria-hidden": "true", children: n.logo ?? /* @__PURE__ */ e(bt, {}) }),
              /* @__PURE__ */ e(L, { name: "panelLeft", size: 16, className: t.railExpand })
            ] }),
            /* @__PURE__ */ e("span", { className: t.workspaceName, children: n.name }),
            /* @__PURE__ */ e(L, { name: "chevronDown", size: 14, className: t.workspaceChevron })
          ] })
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: `${t.iconButton} ${t.topToggle}`, "aria-label": "Collapse sidebar", onClick: () => f(!0), children: /* @__PURE__ */ e(L, { name: "panelLeft", size: 16 }) })
    ] }),
    /* @__PURE__ */ e("div", { className: t.searchRow, children: /* @__PURE__ */ o("label", { className: t.search, onClick: () => b && f(!1), children: [
      /* @__PURE__ */ e(L, { name: "search", size: 16, className: t.searchIcon }),
      /* @__PURE__ */ e(
        "input",
        {
          ref: $,
          className: t.searchInput,
          type: "search",
          placeholder: "Search",
          "aria-label": "Search",
          "aria-keyshortcuts": "Meta+K Control+K",
          ...ct("search"),
          spellCheck: !1,
          value: c,
          onChange: (u) => v(u.target.value)
        }
      ),
      /* @__PURE__ */ e("kbd", { className: t.kbd, "aria-hidden": "true", children: /* @__PURE__ */ e("kbd", { className: t.kbdKey, children: "⌘K" }) })
    ] }) }),
    /* @__PURE__ */ e("div", { className: t.sidebarScroll, children: /* @__PURE__ */ o("div", { className: t.sidebarScrollInner, children: [
      /* @__PURE__ */ e("nav", { className: t.nav, "aria-label": "Primary", children: ee.map((u) => /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: t.item,
          "data-ss-item": "",
          "data-kind": "nav",
          "aria-current": r === u.section ? "page" : void 0,
          "aria-label": b ? u.label : void 0,
          onClick: () => d(u.section),
          children: [
            /* @__PURE__ */ e("span", { className: t.itemMarker, children: /* @__PURE__ */ e(L, { name: u.icon, size: 16, className: t.itemIcon }) }),
            /* @__PURE__ */ e("span", { className: t.itemLabel, children: u.label }),
            u.section === "goals" && g > 0 && /* @__PURE__ */ e("span", { className: t.itemCount, children: g })
          ]
        },
        u.section
      )) }),
      /* @__PURE__ */ o("div", { className: t.section, children: [
        /* @__PURE__ */ o("div", { className: t.sectionHead, children: [
          /* @__PURE__ */ o("button", { type: "button", className: t.sectionToggle, "aria-expanded": z, "aria-controls": V, onClick: () => b ? f(!1) : H((u) => !u), children: [
            /* @__PURE__ */ e(L, { name: "bookmark", size: 16, className: t.sectionIcon }),
            /* @__PURE__ */ e("span", { className: t.sectionText, children: "Saved views" }),
            /* @__PURE__ */ e(L, { name: "chevronRight", size: 12, stroke: 2, className: t.sectionChevron })
          ] }),
          l && /* @__PURE__ */ e("button", { type: "button", className: t.sectionAction, "aria-label": "Save current view", title: "Save current view", onClick: l, children: /* @__PURE__ */ e(L, { name: "plus", size: 14 }) })
        ] }),
        /* @__PURE__ */ e("div", { className: t.sectionBody, id: V, role: "group", "aria-label": "Saved views", "data-open": z ? "" : void 0, children: /* @__PURE__ */ e("div", { className: t.sectionContent, children: /* @__PURE__ */ e("ul", { className: t.views, children: _.map((u) => {
          const O = Fl(u);
          return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o("button", { type: "button", className: t.viewRow, "aria-label": O.aria, "aria-current": h === u.id ? "page" : void 0, onClick: () => w(u), children: [
            /* @__PURE__ */ e("span", { className: t.viewGlyph, children: /* @__PURE__ */ e(Bl, { view: u }) }),
            /* @__PURE__ */ e("span", { className: t.viewLabel, children: u.label }),
            /* @__PURE__ */ e("span", { className: t.viewMeta, children: O.short })
          ] }) }, u.id);
        }) }) }) })
      ] })
    ] }) }),
    /* @__PURE__ */ o("div", { className: t.bottom, children: [
      C && /* @__PURE__ */ e("div", { className: t.fold, children: /* @__PURE__ */ e(
        Vt,
        {
          "aria-label": "Realtime",
          className: t.onlineNow,
          icon: /* @__PURE__ */ e(L, { name: "activity", size: 16, className: t.onlineIcon }),
          label: "Online now",
          value: C.online,
          bars: C.perMinute,
          axis: ["30 min ago", "Now"]
        }
      ) }),
      /* @__PURE__ */ e(
        He,
        {
          side: "top",
          align: "start",
          items: W,
          trigger: /* @__PURE__ */ o("button", { type: "button", className: t.account, children: [
            /* @__PURE__ */ e(st, { user: x }),
            /* @__PURE__ */ o("span", { className: t.accountText, children: [
              /* @__PURE__ */ e("span", { className: t.accountName, children: x.name }),
              /* @__PURE__ */ e("span", { className: t.accountDetail, children: x.email })
            ] }),
            /* @__PURE__ */ e(L, { name: "chevronsUpDown", size: 14, className: t.accountChevron })
          ] })
        }
      )
    ] })
  ] });
}
function Il({ site: a }) {
  return /* @__PURE__ */ e("span", { className: t.mark, "data-compact": a.detail ? void 0 : "", children: a.logo ?? /* @__PURE__ */ e(bt, {}) });
}
function st({ user: a }) {
  const n = a.name.split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0].toUpperCase()).join("");
  return /* @__PURE__ */ e("span", { className: t.avatar, "aria-hidden": "true", children: a.avatar ? /* @__PURE__ */ e("img", { src: a.avatar, alt: "" }) : /* @__PURE__ */ e("span", { className: t.initials, children: n }) });
}
const Hl = [
  { key: "visitors", label: "Visitors", cls: "" },
  { key: "change", label: "Change", cls: t.colChange },
  { key: "pageviews", label: "Page views", cls: t.colViews },
  { key: "bounce", label: "Bounce rate", cls: t.colBounce },
  { key: "duration", label: "Duration", cls: t.colDuration },
  { key: "signups", label: "Signups", cls: t.colSignups }
];
function El({ data: a, group: n, dim: s, onTab: r, openKey: d, onOpen: g, onRows: k }) {
  const [h, w] = F(""), [l, b] = F({ key: "visitors", dir: -1 }), f = Y[s], C = Ke.find((c) => c.group === n), x = a.breakdowns[s], S = h.trim().toLowerCase(), N = x.filter((c) => !S || c.label.toLowerCase().includes(S)).sort((c, v) => l.key === "name" ? c.label.localeCompare(v.label) * l.dir : (c[l.key] - v[l.key]) * l.dir);
  k(N);
  const y = Math.max(...x.map((c) => c.visitors), 1), B = a.metrics, z = (c) => b((v) => v.key === c ? { key: c, dir: v.dir === 1 ? -1 : 1 } : { key: c, dir: c === "name" ? 1 : -1 }), H = (c) => l.key === c ? l.dir === 1 ? "ascending" : "descending" : "none";
  return /* @__PURE__ */ o("section", { className: t.tablePage, "aria-label": C.label, children: [
    /* @__PURE__ */ o("div", { className: t.tableTools, children: [
      /* @__PURE__ */ e(ht, { label: C.label, options: C.tabs, value: s, onValueChange: (c) => r(n, c), className: t.cardTabs }),
      /* @__PURE__ */ e("span", { className: t.tableCount, children: `${N.length} of ${x.length} ${x.length === 1 ? f.one : f.many}` }),
      /* @__PURE__ */ e("div", { className: t.tableSearch, children: /* @__PURE__ */ e(Bt, { label: `Search ${f.many}`, hideLabel: !0, placeholder: `Search ${f.many}`, spellCheck: !1, autoComplete: "off", value: h, onValueChange: w }) })
    ] }),
    /* @__PURE__ */ e("div", { className: t.tableWrap, children: /* @__PURE__ */ o("table", { className: t.table, children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ o("tr", { children: [
        /* @__PURE__ */ e("th", { className: t.colName, scope: "col", "aria-sort": H("name"), children: /* @__PURE__ */ e(rt, { on: l.key === "name", up: l.dir === 1, onClick: () => z("name"), children: f.column }) }),
        Hl.map((c) => /* @__PURE__ */ e("th", { className: c.cls, scope: "col", "aria-sort": H(c.key), children: /* @__PURE__ */ e(rt, { on: l.key === c.key, up: l.dir === 1, onClick: () => z(c.key), children: c.label }) }, c.key))
      ] }) }),
      /* @__PURE__ */ o("tbody", { "data-rows": "", children: [
        N.map((c) => {
          const v = `${s}:${c.id}`;
          return /* @__PURE__ */ o("tr", { className: t.tr, "aria-current": d === v ? "true" : void 0, onClick: ($) => g(v, $.currentTarget.querySelector("button"), !1), children: [
            /* @__PURE__ */ e("td", { className: t.colName, children: /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: t.cellButton,
                "data-row": "",
                "data-detail-key": v,
                onClick: ($) => {
                  $.stopPropagation(), g(v, $.currentTarget, $.detail === 0);
                },
                onKeyDown: De,
                children: [
                  /* @__PURE__ */ e("span", { className: t.bar, style: { transform: `scaleX(${Number((c.visitors / y).toFixed(4))})` }, "aria-hidden": "true" }),
                  /* @__PURE__ */ e(we, { dim: s, id: c.id, code: c.code }),
                  /* @__PURE__ */ e("span", { className: t.rowName, children: c.label })
                ]
              }
            ) }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { children: G(c.visitors) }) }),
            /* @__PURE__ */ e("td", { className: t.colChange, children: /* @__PURE__ */ e(Le, { delta: qe(c.change), compact: !0 }) }),
            /* @__PURE__ */ e("td", { className: t.colViews, children: G(c.pageviews) }),
            /* @__PURE__ */ e("td", { className: t.colBounce, children: Q(c.bounce) }),
            /* @__PURE__ */ e("td", { className: t.colDuration, children: de(c.duration) }),
            /* @__PURE__ */ o("td", { className: t.colSignups, children: [
              G(c.signups),
              /* @__PURE__ */ e("span", { className: t.cellMuted, children: Q(c.visitors ? c.signups / c.visitors * 100 : 0) })
            ] })
          ] }, v);
        }),
        !N.length && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { className: t.empty, colSpan: 7, children: x.length ? `No ${f.many} match “${h.trim()}”` : `No ${f.many} in this range` }) })
      ] })
    ] }) }),
    /* @__PURE__ */ e("p", { className: t.tableFoot, children: `Averages for this range: ${de(B.duration.total)} per visit, ${Q(B.bounce.total)} bounce rate, ${(B.visitors.total ? B.pageviews.total / B.visitors.total : 0).toFixed(1)} pages per visit.` })
  ] });
}
function rt({ on: a, up: n, onClick: s, children: r }) {
  return /* @__PURE__ */ o("button", { type: "button", className: t.sortButton, "data-on": a ? "" : void 0, "data-up": a && n ? "" : void 0, onClick: s, children: [
    r,
    /* @__PURE__ */ e("span", { className: t.sortIcon, "aria-hidden": "true", children: /* @__PURE__ */ e(L, { name: "arrowDown", size: 12, stroke: 2 }) })
  ] });
}
function Pl({ data: a, openKey: n, onOpen: s }) {
  const r = a.goals, d = a.metrics.visitors.total;
  return /* @__PURE__ */ o("section", { className: t.tablePage, "aria-label": "Goals", children: [
    /* @__PURE__ */ e("div", { className: t.tableTools, children: /* @__PURE__ */ e("span", { className: t.tableCount, children: `${r.length} goals, counted once per visitor` }) }),
    /* @__PURE__ */ e("div", { className: t.tableWrap, children: /* @__PURE__ */ o("table", { className: `${t.table} ${t.goalsTable}`, children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ o("tr", { children: [
        /* @__PURE__ */ e("th", { className: t.colName, scope: "col", children: /* @__PURE__ */ e("span", { className: t.thText, children: "Goal" }) }),
        /* @__PURE__ */ e("th", { className: t.colViews, scope: "col", children: /* @__PURE__ */ e("span", { className: t.thText, children: "Uniques" }) }),
        /* @__PURE__ */ e("th", { className: t.colViews, scope: "col", children: /* @__PURE__ */ e("span", { className: t.thText, children: "Total" }) }),
        /* @__PURE__ */ e("th", { className: t.colViews, scope: "col", children: /* @__PURE__ */ e("span", { className: t.thText, children: "Conversion" }) }),
        /* @__PURE__ */ e("th", { className: t.colChange, scope: "col", children: /* @__PURE__ */ e("span", { className: t.thText, children: "Change" }) })
      ] }) }),
      /* @__PURE__ */ o("tbody", { "data-rows": "", children: [
        r.map((g) => {
          const k = `goal:${g.id}`;
          return /* @__PURE__ */ o("tr", { className: t.tr, "aria-current": n === k ? "true" : void 0, onClick: (h) => s(k, h.currentTarget.querySelector("button"), !1), children: [
            /* @__PURE__ */ e("td", { className: t.colName, children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: `${t.cellButton} ${t.goalCell}`,
                "data-row": "",
                "data-detail-key": k,
                onClick: (h) => {
                  h.stopPropagation(), s(k, h.currentTarget, h.detail === 0);
                },
                onKeyDown: De,
                children: /* @__PURE__ */ o("span", { className: t.goalText, children: [
                  /* @__PURE__ */ e("span", { className: t.rowName, children: g.name }),
                  /* @__PURE__ */ e("span", { className: t.goalDetail, children: vt(g.detail) })
                ] })
              }
            ) }),
            /* @__PURE__ */ e("td", { className: t.colViews, children: G(g.uniques) }),
            /* @__PURE__ */ e("td", { className: t.colViews, children: G(g.total) }),
            /* @__PURE__ */ e("td", { className: t.colViews, children: `${((d ? g.uniques / d : 0) * 100).toFixed(2)}%` }),
            /* @__PURE__ */ e("td", { className: t.colChange, children: /* @__PURE__ */ e(Le, { delta: qe(g.change), compact: !0 }) })
          ] }, k);
        }),
        !r.length && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { className: t.empty, colSpan: 5, children: "No goals yet" }) })
      ] })
    ] }) })
  ] });
}
const Ol = { overview: "Overview", pages: "Pages", sources: "Sources", locations: "Locations", devices: "Devices", goals: "Goals" }, ql = (a) => typeof a?.then == "function";
function rs({
  sites: a,
  site: n,
  defaultSite: s,
  onSiteChange: r,
  range: d,
  defaultRange: g = "30d",
  onRangeChange: k,
  filters: h,
  defaultFilters: w = [],
  onFiltersChange: l,
  metric: b,
  defaultMetric: f = "visitors",
  onMetricChange: C,
  section: x,
  defaultSection: S = "overview",
  onSectionChange: N,
  data: y,
  user: B,
  views: z = [],
  onSaveView: H,
  realtime: c,
  accountOptions: v = [],
  onAccountOptionChange: $,
  onExport: V,
  className: D
}) {
  const ee = Pe().replace(/:/g, ""), _ = St(), [A, W] = _e(n, s ?? a[0].id, r), [u, O] = _e(d, g, k), [E, j] = _e(h, w, l), [he, ue] = _e(b, f, C), [U, Ae] = _e(x, S, N), [J, pe] = F(null), [Ne, le] = F(!1), [I, ke] = F({ pages: "page", sources: "source", locations: "country", devices: "device" }), [R, X] = F(null), [te, Re] = F(!1), [se, ae] = F(!1), [i, p] = F("idle"), M = K(0), Z = K(null), Ge = K(null), Ve = K(null), Ue = K([]), me = a.find((m) => m.id === A) ?? a[0], Me = y.metrics.visitors.daily.length, ft = re(y.from, Me - 1), We = J !== null && J.at === ce(u), yt = z.find((m) => Ht(m, u, E))?.id, wt = `${me.id}|${ce(u)}|${he}|${E.map(ne).join(",")}|${y.from}`, Xe = (m) => {
    O(m), pe(null);
  }, Ze = (m) => {
    E.some((P) => ne(P) === ne(m)) || j([...E, m]);
  }, Be = $t(() => {
    X((q) => q && { ...q, closing: !0 }), window.setTimeout(() => X((q) => q?.closing ? null : q), _ ? 0 : 160);
    const m = Z.current;
    (m?.el?.isConnected ? m.el : m ? Ve.current?.querySelector(`[data-detail-key="${CSS.escape(m.key)}"]`) : null)?.focus();
  }, [_]), je = K(!1), Fe = (m, P, q) => {
    Z.current = { el: P, key: m }, je.current = q, X({ key: m, closing: !1 });
  };
  ve(() => {
    R && !R.closing && je.current && Ge.current?.focus();
  }, [R?.key]), ve(() => {
    if (!R || R.closing) return;
    const m = (P) => {
      it(P) || P.key !== "Escape" || P.defaultPrevented || document.querySelector('[role="menu"]') || Ve.current?.querySelector('[role="dialog"]') || Be();
    };
    return document.addEventListener("keydown", m), () => document.removeEventListener("keydown", m);
  }, [R, Be]), ve(() => () => window.clearTimeout(M.current), []);
  const Nt = (m, P) => {
    const q = { from: m, to: P };
    pe({ before: We && J ? J.before : u, at: ce(q) }), O(q);
  }, kt = () => {
    J && O(J.before), pe(null);
  }, Mt = (m) => {
    Xe(m.range), j(m.filters);
  }, Ct = H && (() => H({ label: E[0]?.label ?? Te(u), range: u, filters: E })), xt = () => {
    if (!V || i === "pending") return;
    const m = U === "overview" || U === "goals" ? Wt(y) : Xt(Ue.current), P = () => {
      p("done"), window.clearTimeout(M.current), M.current = window.setTimeout(() => p("idle"), 2e3);
    }, q = V({ section: U, site: me, range: u, filters: E, filename: `${me.name}-${U}-${y.from}.csv`, csv: m });
    ql(q) ? (p("pending"), q.then(P, () => p("idle"))) : P();
  }, Je = (m, P) => ke((q) => ({ ...q, [m]: P })), Qe = (m) => {
    Ae(m), ae(!1), R && X(null);
  }, Ce = Ke.find((m) => m.group === U), ze = R && !R.closing ? R.key : null, xe = R ? Kl(y, R.key) : null, Ye = Me ? Se(y.from, ft) : Te(u);
  return ve(() => {
    R && !xe && X(null);
  }, [R, xe]), /* @__PURE__ */ e("div", { ref: Ve, className: `${t.screen} ${D ?? ""}`, children: /* @__PURE__ */ o("div", { className: t.shell, "data-collapsed": te ? "" : void 0, "data-sheet": se ? "" : void 0, children: [
    /* @__PURE__ */ e(
      zl,
      {
        sites: a,
        site: me,
        onSite: (m) => {
          W(m), X(null);
        },
        section: U,
        onSection: Qe,
        goalCount: y.goals.length,
        views: z,
        currentView: yt,
        onOpenView: Mt,
        onSaveView: Ct,
        collapsed: te,
        onCollapse: Re,
        realtime: c,
        user: B,
        accountOptions: v,
        onAccountOption: $
      }
    ),
    /* @__PURE__ */ e("div", { className: t.body, children: /* @__PURE__ */ o("div", { className: t.main, children: [
      /* @__PURE__ */ e("header", { className: t.header, children: /* @__PURE__ */ o("div", { className: t.headerRow, children: [
        /* @__PURE__ */ e(dt, { variant: "ghost", size: "sm", className: t.menuButton, "aria-label": "Open navigation", onClick: () => ae(!0), children: /* @__PURE__ */ e(L, { name: "menu", size: 16 }) }),
        /* @__PURE__ */ o("nav", { className: t.crumbs, "aria-label": "Breadcrumb", children: [
          /* @__PURE__ */ o("span", { className: t.crumb, children: [
            /* @__PURE__ */ e("span", { className: t.crumbText, children: me.name }),
            /* @__PURE__ */ e(L, { name: "chevronRight", size: 13, className: t.crumbSep })
          ] }),
          /* @__PURE__ */ e("span", { className: t.title, "aria-current": "page", children: Ol[U] })
        ] }),
        /* @__PURE__ */ o("div", { className: t.headerActions, children: [
          /* @__PURE__ */ e(Tl, { range: u, onChange: Xe }),
          V && /* @__PURE__ */ o(
            ie,
            {
              variant: "secondary",
              size: "sm",
              className: t.export,
              "aria-label": i === "done" ? "Exported" : "Export CSV",
              loading: i === "pending",
              onClick: xt,
              children: [
                /* @__PURE__ */ e(L, { name: "download", size: 16 }),
                /* @__PURE__ */ e("span", { className: t.exportLabel, children: i === "done" ? "Exported" : "Export" })
              ]
            }
          ),
          /* @__PURE__ */ e("span", { className: t.srOnly, "aria-live": "polite", children: i === "done" ? "CSV exported" : "" })
        ] })
      ] }) }),
      /* @__PURE__ */ e("div", { className: t.static, children: /* @__PURE__ */ o("div", { className: t.page, children: [
        /* @__PURE__ */ o("div", { className: t.toolbar, children: [
          /* @__PURE__ */ o("div", { className: t.chips, role: "group", "aria-label": "Filters", children: [
            E.map((m) => /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: t.chip,
                "aria-label": `Remove filter: ${Y[m.dim].filter} is ${m.label}`,
                onClick: () => j(E.filter((P) => P !== m)),
                children: [
                  m.dim === "source" && /* @__PURE__ */ e(we, { dim: m.dim, id: m.id }),
                  /* @__PURE__ */ e("span", { className: t.chipDim, children: `${Y[m.dim].filter} is` }),
                  /* @__PURE__ */ e("span", { className: t.chipValue, children: m.label }),
                  /* @__PURE__ */ e(L, { name: "x", size: 13, className: t.chipX })
                ]
              },
              ne(m)
            )),
            /* @__PURE__ */ e(Ll, { options: (m) => y.filterOptions?.[m] ?? y.breakdowns[m], filters: E, onAdd: Ze }),
            E.length > 1 && /* @__PURE__ */ e(ie, { variant: "ghost", size: "sm", onClick: () => j([]), children: "Clear all" })
          ] }),
          /* @__PURE__ */ e("span", { className: t.toolbarNote, children: Ne && U === "overview" && Me ? `${Ye}, compared with ${Se(re(y.from, -Me), re(y.from, -1))}` : Ye })
        ] }),
        /* @__PURE__ */ o("div", { className: t.pageBody, children: [
          /* @__PURE__ */ e("div", { className: t.scroller, "data-fade-end": "", children: /* @__PURE__ */ o("div", { className: t.content, children: [
            U === "overview" && /* @__PURE__ */ e(
              Dl,
              {
                uid: ee,
                data: y,
                filters: E,
                metric: he,
                onMetric: ue,
                compare: Ne,
                onCompare: le,
                zoomed: We,
                onZoom: Nt,
                onResetZoom: kt,
                dataKey: wt,
                reduced: _,
                tabs: I,
                onTab: Je,
                onViewAll: (m) => Qe(m),
                openKey: ze,
                onOpen: Fe
              }
            ),
            Ce && /* @__PURE__ */ e(
              El,
              {
                data: y,
                group: Ce.group,
                dim: I[Ce.group],
                onTab: Je,
                openKey: ze,
                onOpen: Fe,
                onRows: (m) => Ue.current = m
              },
              Ce.group
            ),
            U === "goals" && /* @__PURE__ */ e(Pl, { data: y, openKey: ze, onOpen: Fe })
          ] }) }),
          R && xe && /* @__PURE__ */ e(
            Sl,
            {
              target: xe,
              detailKey: R.key,
              data: y,
              closing: R.closing,
              reduced: _,
              closeRef: Ge,
              onClose: Be,
              onAddFilter: Ze
            }
          )
        ] })
      ] }) })
    ] }) }),
    /* @__PURE__ */ e("div", { className: t.scrim, "aria-hidden": "true", onClick: () => ae(!1) })
  ] }) });
}
function Kl(a, n) {
  const s = n.indexOf(":"), r = n.slice(0, s), d = n.slice(s + 1);
  if (r === "goal") {
    const h = a.goals.find((w) => w.id === d);
    return h ? { kind: "goal", goal: h } : null;
  }
  const g = r, k = a.breakdowns[g]?.find((h) => h.id === d);
  return k ? { kind: "row", dim: g, row: k } : null;
}
export {
  rs as MetricsDashboard
};
