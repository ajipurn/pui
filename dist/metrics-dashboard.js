import "./metrics-dashboard.css";
import { jsxs as o, jsx as e, Fragment as L } from "react/jsx-runtime";
import { useRef as I, useState as V, useLayoutEffect as ve, useId as He, useEffect as le, useCallback as Mt } from "react";
import { IconButton as rt, Button as de } from "./button.js";
import { u as ge } from "./chunks/use-controllable-DzgEVa4i.js";
import { u as Ct } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { A as ze } from "./chunks/animated-counter-DY0HqEAo.js";
import { S as et, T as $t } from "./chunks/spring-D7E6BJgv.js";
import { DropdownMenu as Ee } from "./dropdown-menu.js";
import { SegmentedControl as ct } from "./segmented-control.js";
import { Switch as St } from "./switch.js";
import { StatCard as Tt } from "./stat-card.js";
import { SearchField as Lt } from "./search-field.js";
const Dt = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], At = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Pe = (a) => {
  const [n, s, l] = a.split("-").map(Number);
  return new Date(n, s - 1, l);
}, tt = (a) => String(a).padStart(2, "0"), re = (a, n) => {
  const s = Pe(a);
  return s.setDate(s.getDate() + n), `${s.getFullYear()}-${tt(s.getMonth() + 1)}-${tt(s.getDate())}`;
}, oe = (a) => {
  const n = Pe(a);
  return `${Dt[n.getMonth()]} ${n.getDate()}`;
}, at = (a) => `${At[Pe(a).getDay()]}, ${oe(a)}`, $e = (a, n) => `${oe(a)} to ${oe(n)}`, dt = [
  { key: "7d", label: "Last 7 days", short: "7d" },
  { key: "30d", label: "Last 30 days", short: "30d" },
  { key: "90d", label: "Last 90 days", short: "90d" },
  { key: "mtd", label: "Month to date", short: "MTD" },
  { key: "lastMonth", label: "Last month", short: "Last mo" }
], ht = (a) => dt.find((n) => n.key === a), Se = (a) => typeof a == "string" ? ht(a).label : $e(a.from, a.to), ut = (a) => typeof a == "string" ? ht(a).short : $e(a.from, a.to), ce = (a) => typeof a == "string" ? a : `${a.from}/${a.to}`, ee = {
  page: { name: "Page", column: "Page", one: "page", many: "pages", filter: "Page", top: "Top pages" },
  entry: { name: "Entry page", column: "Entry page", one: "entry page", many: "entry pages", filter: "Entry page", top: "Top entry pages" },
  source: { name: "Source", column: "Source", one: "referrer", many: "referrers", filter: "Source", top: "Top sources" },
  campaign: { name: "Campaign", column: "Campaign", one: "campaign", many: "campaigns", filter: "Campaign", top: "Top campaigns" },
  country: { name: "Country", column: "Country", one: "country", many: "countries", filter: "Country", top: "Top countries" },
  city: { name: "City", column: "City", one: "city", many: "cities", filter: "City", top: "Top cities" },
  device: { name: "Device", column: "Device", one: "device type", many: "device types", filter: "Device", top: "Top devices" },
  browser: { name: "Browser", column: "Browser", one: "browser", many: "browsers", filter: "Browser", top: "Top browsers" },
  os: { name: "OS", column: "OS", one: "system", many: "systems", filter: "OS", top: "Top systems" }
}, Rt = ["page", "source", "campaign", "country", "device", "browser", "os"], ne = (a) => `${a.dim}:${a.id}`, nt = (a) => a.map(ne).sort().join(","), Vt = (a, n, s) => ce(a.range) === ce(n) && nt(a.filters) === nt(s), Bt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }), W = (a) => Bt.format(Math.round(a)), Y = (a) => `${(Math.round(a * 10) / 10).toFixed(1)}%`, he = (a) => {
  const n = Math.round(a);
  return n < 60 ? `${n}s` : `${Math.floor(n / 60)}m ${String(n % 60).padStart(2, "0")}s`;
}, Ft = (a) => {
  const n = a * 100;
  return n >= 9.95 ? `${Math.round(n)}` : (Math.round(n * 10) / 10).toFixed(1);
};
function xe(a, n) {
  return a === "bounce" ? Y(n) : a === "duration" ? he(n) : W(n);
}
const fe = [
  { key: "visitors", label: "Visitors" },
  { key: "pageviews", label: "Page views" },
  { key: "signups", label: "Signups" },
  { key: "bounce", label: "Bounce rate" },
  { key: "duration", label: "Visit duration" }
], pt = (a) => a !== "bounce" && a !== "duration";
function zt(a, n, s) {
  if (a === "bounce") {
    const c = n - s;
    return { text: `${Math.abs(Math.round(c * 10) / 10).toFixed(1)} pts`, up: c >= 0, good: c < 0 };
  }
  const l = s ? n / s - 1 : 0;
  return { text: Y(Math.abs(l * 100)), up: l >= 0, good: l >= 0 };
}
const Oe = (a) => ({ text: Y(Math.abs(a * 100)), up: a >= 0, good: a >= 0 }), Et = [1, 2, 2.5, 5, 10];
function ot(a, n = Et, s = 0) {
  if (a <= 0) return 1;
  const l = 10 ** Math.floor(Math.log10(a));
  for (const c of n) if (c * l >= a * (1 - s)) return c * l;
  return 10 * l;
}
function It(a, n) {
  const s = Math.max(...n, 0);
  if (pt(a)) {
    const d = ot(s / 3);
    return [0, d, 2 * d, 3 * d];
  }
  const l = n.length ? Math.min(...n) : 0, c = Math.max(s - l, a === "duration" ? 1 : 0.1), b = ot(c / 1.5, [1, 2, 5, 10], 0.02), f = Math.max(0, Math.floor((l - 0.85 * c) / b) * b);
  return [0, 1, 2, 3].map((d) => f + d * b);
}
function Ht(a, n) {
  return a === "bounce" ? `${Number(n.toFixed(1))}%` : a === "duration" ? he(n) : n >= 1e3 ? `${Number((n / 1e3).toFixed(1))}K` : `${Number(n.toFixed(1))}`;
}
function Pt(a, n = 7) {
  if (a <= 1) return a ? [0] : [];
  const s = Math.max(1, Math.ceil(a / Math.max(2, n))), l = [];
  for (let c = 0; c < a - 1; c += s) (a - 1 - c >= s / 2 || c === 0) && l.push(c);
  return l.push(a - 1), l;
}
function Ie(a, n) {
  const s = a.length;
  if (!s) return "";
  const l = (i) => i.toFixed(1);
  if (s === 1) return `M${l(a[0])} ${l(n[0])}`;
  const c = (i) => i < 0 ? -1 : 1, b = (i, v) => {
    const x = a[i + 1] - a[i];
    return x ? (3 * (n[i + 1] - n[i]) / x - v) / 2 : v;
  }, f = (i) => {
    const v = a[i] - a[i - 1], x = a[i + 1] - a[i], k = (n[i] - n[i - 1]) / (v || (x < 0 ? -0 : 0)), $ = (n[i + 1] - n[i]) / (x || (v < 0 ? -0 : 0)), S = (k * x + $ * v) / (v + x);
    return (c(k) + c($)) * Math.min(Math.abs(k), Math.abs($), 0.5 * Math.abs(S)) || 0;
  }, d = new Array(s);
  if (s === 2)
    d[0] = d[1] = (n[1] - n[0]) / (a[1] - a[0]);
  else {
    for (let i = 1; i < s - 1; i++) d[i] = f(i);
    d[0] = b(0, d[1]), d[s - 1] = (() => {
      const i = a[s - 1] - a[s - 2];
      return i ? (3 * (n[s - 1] - n[s - 2]) / i - d[s - 2]) / 2 : d[s - 2];
    })();
  }
  let w = `M${l(a[0])} ${l(n[0])}`;
  for (let i = 0; i < s - 1; i++) {
    const v = (a[i + 1] - a[i]) / 3;
    w += ` C${l(a[i] + v)} ${l(n[i] + v * d[i])} ${l(a[i + 1] - v)} ${l(n[i + 1] - v * d[i + 1])} ${l(a[i + 1])} ${l(n[i + 1])}`;
  }
  return w;
}
function Ot(a) {
  const n = a.metrics, s = ["date,visitors,pageviews,signups,bounce,duration"];
  return n.visitors.daily.forEach((l, c) => {
    s.push(
      [re(a.from, c), Math.round(l), Math.round(n.pageviews.daily[c]), Math.round(n.signups.daily[c]), (Math.round(n.bounce.daily[c] * 10) / 10).toFixed(1), Math.round(n.duration.daily[c])].join(",")
    );
  }), s.join(`
`);
}
function Kt(a) {
  const n = (l) => /[",\n]/.test(l) ? `"${l.replace(/"/g, '""')}"` : l, s = ["name,visitors,change,pageviews,bounce,duration,signups"];
  for (const l of a)
    s.push([n(l.label), Math.round(l.visitors), (l.change * 100).toFixed(1), Math.round(l.pageviews), l.bounce.toFixed(1), Math.round(l.duration), Math.round(l.signups)].join(","));
  return s.join(`
`);
}
const it = 17.5, qt = "_screen_110ix_1", Gt = "_srOnly_110ix_87", Ut = "_shell_110ix_101", Wt = "_sidebar_110ix_113", Xt = "_top_110ix_126", Zt = "_workspace_110ix_135", jt = "_workspaceMark_110ix_156", Jt = "_mark_110ix_167", Qt = "_railExpand_110ix_180", Yt = "_workspaceName_110ix_186", ea = "_workspaceChevron_110ix_195", ta = "_iconButton_110ix_204", aa = "_topToggle_110ix_223", na = "_searchRow_110ix_229", oa = "_search_110ix_229", ia = "_searchIcon_110ix_248", sa = "_searchInput_110ix_252", la = "_kbd_110ix_275", ra = "_kbdKey_110ix_286", ca = "_sidebarScroll_110ix_301", da = "_sidebarScrollInner_110ix_310", ha = "_nav_110ix_317", ua = "_item_110ix_322", pa = "_itemActive_110ix_345", ma = "_itemMarker_110ix_353", _a = "_itemIcon_110ix_363", ga = "_itemLabel_110ix_371", ba = "_itemCount_110ix_382", va = "_section_110ix_396", xa = "_sectionHead_110ix_401", fa = "_sectionToggle_110ix_409", ya = "_sectionIcon_110ix_422", wa = "_sectionText_110ix_426", Na = "_sectionChevron_110ix_432", ka = "_sectionAction_110ix_447", Ma = "_sectionBody_110ix_464", Ca = "_sectionContent_110ix_478", $a = "_views_110ix_483", Sa = "_viewRow_110ix_488", Ta = "_viewGlyph_110ix_512", La = "_viewLabel_110ix_521", Da = "_viewMeta_110ix_529", Aa = "_bottom_110ix_536", Ra = "_fold_110ix_543", Va = "_onlineNow_110ix_548", Ba = "_onlineIcon_110ix_552", Fa = "_account_110ix_556", za = "_avatar_110ix_573", Ea = "_initials_110ix_592", Ia = "_accountText_110ix_599", Ha = "_accountName_110ix_606", Pa = "_accountDetail_110ix_614", Oa = "_accountChevron_110ix_623", Ka = "_inMenu_110ix_628", qa = "_body_110ix_683", Ga = "_main_110ix_691", Ua = "_header_110ix_705", Wa = "_headerRow_110ix_710", Xa = "_crumbs_110ix_719", Za = "_crumb_110ix_719", ja = "_crumbText_110ix_738", Ja = "_crumbSep_110ix_745", Qa = "_title_110ix_750", Ya = "_headerActions_110ix_757", en = "_menuAnchor_110ix_765", tn = "_triggerLabel_110ix_774", an = "_triggerText_110ix_779", nn = "_triggerShort_110ix_785", on = "_triggerChevron_110ix_790", sn = "_trigger_110ix_774", ln = "_popover_110ix_799", rn = "_filterPop_110ix_821", cn = "_filterSearch_110ix_825", dn = "_filterList_110ix_850", hn = "_filterGroup_110ix_858", un = "_filterOption_110ix_865", pn = "_optionMarker_110ix_880", mn = "_optionLabel_110ix_887", _n = "_filterEmpty_110ix_895", gn = "_page_110ix_910", bn = "_toolbar_110ix_918", vn = "_chips_110ix_930", xn = "_chipTools_110ix_939", fn = "_chip_110ix_930", yn = "_rowMarker_110ix_970", wn = "_chipDim_110ix_980", Nn = "_chipValue_110ix_985", kn = "_chipX_110ix_993", Mn = "_toolbarNote_110ix_1002", Cn = "_pageBody_110ix_1010", $n = "_scroller_110ix_1017", Sn = "_content_110ix_1033", Tn = "_chartCard_110ix_1043", Ln = "_kpiStrip_110ix_1051", Dn = "_kpis_110ix_1058", An = "_kpi_110ix_1051", Rn = "_kpiLabel_110ix_1090", Vn = "_kpiValue_110ix_1098", Bn = "_duration_110ix_1108", Fn = "_delta_110ix_1113", zn = "_chartBody_110ix_1137", En = "_chartHead_110ix_1143", In = "_legend_110ix_1153", Hn = "_swatch_110ix_1167", Pn = "_swatchPrevious_110ix_1168", On = "_chartTools_110ix_1181", Kn = "_chartHint_110ix_1188", qn = "_plot_110ix_1194", Gn = "_yAxis_110ix_1201", Un = "_chartArea_110ix_1213", Wn = "_grid_110ix_1226", Xn = "_band_110ix_1244", Zn = "_svg_110ix_1252", jn = "_area_110ix_1267", Jn = "_previous_110ix_1271", Qn = "_line_110ix_1280", Yn = "_crosshair_110ix_1287", eo = "_dot_110ix_1301", to = "_dotPrevious_110ix_1302", ao = "_tooltip_110ix_1319", no = "_tooltipDate_110ix_1337", oo = "_tooltipRow_110ix_1342", io = "_tooltipLabel_110ix_1350", so = "_tooltipValue_110ix_1354", lo = "_tooltipDelta_110ix_1359", ro = "_xAxis_110ix_1368", co = "_cards_110ix_1384", ho = "_card_110ix_1384", uo = "_goalsCard_110ix_1400", po = "_cardHead_110ix_1404", mo = "_cardTabs_110ix_1413", _o = "_cardColumn_110ix_1417", go = "_list_110ix_1424", bo = "_listRow_110ix_1431", vo = "_cellButton_110ix_1432", xo = "_tr_110ix_774", fo = "_bar_110ix_1455", yo = "_rowName_110ix_1465", wo = "_rowShare_110ix_1473", No = "_rowValue_110ix_1488", ko = "_logo_110ix_1502", Mo = "_logoMuted_110ix_1506", Co = "_code_110ix_1510", $o = "_cardFoot_110ix_1518", So = "_cardEmpty_110ix_1531", To = "_cardTitle_110ix_1543", Lo = "_goalCols_110ix_1553", Do = "_goalRow_110ix_1562", Ao = "_goalText_110ix_1570", Ro = "_goalDetail_110ix_1577", Vo = "_goalRate_110ix_1586", Bo = "_meter_110ix_1595", Fo = "_tablePage_110ix_1615", zo = "_tableTools_110ix_1619", Eo = "_tableCount_110ix_1629", Io = "_tableSearch_110ix_1635", Ho = "_tableWrap_110ix_1640", Po = "_table_110ix_1615", Oo = "_colName_110ix_1666", Ko = "_goalCell_110ix_1702", qo = "_sortButton_110ix_1706", Go = "_sortIcon_110ix_1723", Uo = "_thText_110ix_1740", Wo = "_cellMuted_110ix_1744", Xo = "_empty_110ix_1751", Zo = "_tableFoot_110ix_1757", jo = "_goalsTable_110ix_1764", Jo = "_detail_110ix_1770", Qo = "_detailClose_110ix_1802", Yo = "_detailBody_110ix_1809", ei = "_detailScroll_110ix_1817", ti = "_detailTitle_110ix_1825", ai = "_detailSub_110ix_1843", ni = "_detailFigure_110ix_1850", oi = "_detailValue_110ix_1857", ii = "_detailUnit_110ix_1865", si = "_spark_110ix_1873", li = "_sparkArea_110ix_1881", ri = "_sparkLine_110ix_1885", ci = "_sparkAxis_110ix_1892", di = "_stats_110ix_1901", hi = "_detailListTitle_110ix_1930", ui = "_detailList_110ix_1930", pi = "_detailActions_110ix_1953", mi = "_detailButton_110ix_1961", _i = "_colSignups_110ix_1975", gi = "_colDuration_110ix_1989", bi = "_colViews_110ix_1990", vi = "_exportLabel_110ix_1997", xi = "_colChange_110ix_2029", fi = "_colBounce_110ix_2030", yi = "_menuButton_110ix_2046", wi = "_scrim_110ix_2052", t = {
  screen: qt,
  srOnly: Gt,
  shell: Ut,
  sidebar: Wt,
  top: Xt,
  workspace: Zt,
  workspaceMark: jt,
  mark: Jt,
  railExpand: Qt,
  workspaceName: Yt,
  workspaceChevron: ea,
  iconButton: ta,
  topToggle: aa,
  searchRow: na,
  search: oa,
  searchIcon: ia,
  searchInput: sa,
  kbd: la,
  kbdKey: ra,
  sidebarScroll: ca,
  sidebarScrollInner: da,
  nav: ha,
  item: ua,
  itemActive: pa,
  itemMarker: ma,
  itemIcon: _a,
  itemLabel: ga,
  itemCount: ba,
  section: va,
  sectionHead: xa,
  sectionToggle: fa,
  sectionIcon: ya,
  sectionText: wa,
  sectionChevron: Na,
  sectionAction: ka,
  sectionBody: Ma,
  sectionContent: Ca,
  views: $a,
  viewRow: Sa,
  viewGlyph: Ta,
  viewLabel: La,
  viewMeta: Da,
  bottom: Aa,
  fold: Ra,
  onlineNow: Va,
  onlineIcon: Ba,
  account: Fa,
  avatar: za,
  initials: Ea,
  accountText: Ia,
  accountName: Ha,
  accountDetail: Pa,
  accountChevron: Oa,
  inMenu: Ka,
  body: qa,
  main: Ga,
  header: Ua,
  headerRow: Wa,
  crumbs: Xa,
  crumb: Za,
  crumbText: ja,
  crumbSep: Ja,
  title: Qa,
  headerActions: Ya,
  menuAnchor: en,
  export: "_export_110ix_770",
  triggerLabel: tn,
  triggerText: an,
  triggerShort: nn,
  triggerChevron: on,
  trigger: sn,
  popover: ln,
  filterPop: rn,
  filterSearch: cn,
  filterList: dn,
  filterGroup: hn,
  filterOption: un,
  optionMarker: pn,
  optionLabel: mn,
  filterEmpty: _n,
  static: "_static_110ix_902",
  page: gn,
  toolbar: bn,
  chips: vn,
  chipTools: xn,
  chip: fn,
  rowMarker: yn,
  chipDim: wn,
  chipValue: Nn,
  chipX: kn,
  toolbarNote: Mn,
  pageBody: Cn,
  scroller: $n,
  content: Sn,
  chartCard: Tn,
  kpiStrip: Ln,
  kpis: Dn,
  kpi: An,
  kpiLabel: Rn,
  kpiValue: Vn,
  duration: Bn,
  delta: Fn,
  chartBody: zn,
  chartHead: En,
  legend: In,
  swatch: Hn,
  swatchPrevious: Pn,
  chartTools: On,
  chartHint: Kn,
  plot: qn,
  yAxis: Gn,
  chartArea: Un,
  grid: Wn,
  band: Xn,
  svg: Zn,
  area: jn,
  previous: Jn,
  line: Qn,
  crosshair: Yn,
  dot: eo,
  dotPrevious: to,
  tooltip: ao,
  tooltipDate: no,
  tooltipRow: oo,
  tooltipLabel: io,
  tooltipValue: so,
  tooltipDelta: lo,
  xAxis: ro,
  cards: co,
  card: ho,
  goalsCard: uo,
  cardHead: po,
  cardTabs: mo,
  cardColumn: _o,
  list: go,
  listRow: bo,
  cellButton: vo,
  tr: xo,
  bar: fo,
  rowName: yo,
  rowShare: wo,
  rowValue: No,
  logo: ko,
  logoMuted: Mo,
  code: Co,
  cardFoot: $o,
  cardEmpty: So,
  cardTitle: To,
  goalCols: Lo,
  goalRow: Do,
  goalText: Ao,
  goalDetail: Ro,
  goalRate: Vo,
  meter: Bo,
  tablePage: Fo,
  tableTools: zo,
  tableCount: Eo,
  tableSearch: Io,
  tableWrap: Ho,
  table: Po,
  colName: Oo,
  goalCell: Ko,
  sortButton: qo,
  sortIcon: Go,
  thText: Uo,
  cellMuted: Wo,
  empty: Xo,
  tableFoot: Zo,
  goalsTable: jo,
  detail: Jo,
  detailClose: Qo,
  detailBody: Yo,
  detailScroll: ei,
  detailTitle: ti,
  detailSub: ai,
  detailFigure: ni,
  detailValue: oi,
  detailUnit: ii,
  spark: si,
  sparkArea: li,
  sparkLine: ri,
  sparkAxis: ci,
  stats: di,
  detailListTitle: hi,
  detailList: ui,
  detailActions: pi,
  detailButton: mi,
  colSignups: _i,
  colDuration: gi,
  colViews: bi,
  exportLabel: vi,
  colChange: xi,
  colBounce: fi,
  menuButton: yi,
  scrim: wi
}, Ce = 1e3, be = 240;
function Ni({ id: a, data: n, metric: s, compare: l, dataKey: c, reduced: b, onZoom: f }) {
  const d = n.metrics[s].daily, w = n.metrics[s].previousDaily, i = d.length, v = (r) => re(n.from, r), x = It(s, l ? [...d, ...w] : d), k = x[0], $ = x[3], S = I(null), M = I({ area: null, line: null, prev: null }), [y, D] = V(0), [H, B] = V(null), [h, u] = V(null), [N, T] = V(null), [G, P] = V(""), _ = I(null), R = fe.find((r) => r.key === s).label, U = I(null), p = I(() => {
  });
  if (!U.current) {
    const r = new et(k, { omega: it, eps: 5e-4 }), m = new et($, { omega: it, eps: 5e-4 }), C = new $t((J) => (r.step(J), m.step(J), p.current(), !(r.resting && m.resting)));
    U.current = { lo: r, hi: m, ticker: C, key: c };
  }
  const O = d.map((r, m) => i > 1 ? m / (i - 1) * Ce : Ce / 2), E = (r, m, C) => be * (1 - (r - m) / (C - m || 1)), te = (r, m) => {
    const C = Ie(O, d.map((J) => E(J, r, m)));
    return { line: C, area: `${C} L${Ce} ${be} L0 ${be} Z`, prev: Ie(O, w.map((J) => E(J, r, m))) };
  };
  p.current = () => {
    const r = U.current, m = te(r.lo.x, r.hi.x), C = M.current;
    C.line?.setAttribute("d", m.line), C.area?.setAttribute("d", m.area), C.prev?.setAttribute("d", m.prev);
  }, ve(() => {
    const r = U.current, m = r.key === c;
    if (r.key = c, !m || b) {
      r.ticker.stop(), r.lo.snap(k), r.hi.snap($), p.current();
      return;
    }
    r.lo.target = k, r.hi.target = $, p.current(), r.ticker.kick();
  }, [k, $, c, b]), ve(() => () => U.current?.ticker.stop(), []), ve(() => {
    const r = S.current, m = new ResizeObserver(() => D(r.clientWidth));
    return m.observe(r), D(r.clientWidth), () => m.disconnect();
  }, []), ve(() => {
    B(null), u(null), T(null), P("");
  }, [c]);
  const ie = (r) => {
    const m = S.current.getBoundingClientRect(), C = Math.min(1, Math.max(0, (r - m.left) / (m.width || 1)));
    return Math.round(C * (i - 1));
  }, De = (r) => {
    const m = xe(s, d[r]);
    P(`${at(v(r))}: ${m}${l ? `, previous ${xe(s, w[r])}` : ""}`);
  }, X = (r) => {
    if (r.button !== 0 || !i) return;
    const m = ie(r.clientX);
    _.current = { from: m, moved: !1 }, S.current.setPointerCapture(r.pointerId), T(null), B(m);
  }, Ae = (r) => {
    const m = ie(r.clientX);
    B(m);
    const C = _.current;
    C && m !== C.from && (C.moved = !0, T(C.from), u(m));
  }, Q = (r) => {
    const m = _.current;
    if (_.current = null, !m) return;
    const C = ie(r.clientX);
    T(null), u(null), m.moved && C !== m.from && f(v(Math.min(C, m.from)), v(Math.max(C, m.from)));
  }, ue = (r) => {
    if (!i) return;
    const m = h ?? i - 1;
    let C = null;
    if (r.key === "ArrowLeft") C = Math.max(0, m - 1);
    else if (r.key === "ArrowRight") C = Math.min(i - 1, h === null ? i - 1 : m + 1);
    else if (r.key === "Home") C = 0;
    else if (r.key === "End") C = i - 1;
    else if (r.key === "Enter" && N !== null && h !== null && N !== h) {
      r.preventDefault(), f(v(Math.min(N, h)), v(Math.max(N, h)));
      return;
    } else if (r.key === "Escape" && N !== null) {
      r.preventDefault(), r.stopPropagation(), T(null);
      return;
    }
    C !== null && (r.preventDefault(), r.shiftKey && (r.key === "ArrowLeft" || r.key === "ArrowRight") ? N === null && T(m) : T(null), u(C), De(C));
  }, ae = H ?? h, z = ae !== null && ae >= 0 && ae < i ? ae : null, pe = U.current, Z = (r) => i > 1 ? r / (i - 1) * y : y / 2, F = (r) => E(r, pe.lo.target, pe.hi.target) / be * 232, j = N !== null && h !== null && Math.max(N, h) < i ? [Math.min(N, h), Math.max(N, h)] : null, we = z === null ? 0 : Z(z) + 12 + 168 > y ? Z(z) - 12 - 168 : Z(z) + 12, se = z !== null && l && pt(s) && w[z] ? d[z] / w[z] - 1 : null, me = te(k, $);
  return /* @__PURE__ */ o("div", { className: t.plot, children: [
    /* @__PURE__ */ e("div", { className: t.yAxis, "aria-hidden": "true", children: [...x].reverse().map((r, m) => /* @__PURE__ */ e("span", { children: Ht(s, r) }, m)) }),
    /* @__PURE__ */ o(
      "div",
      {
        ref: S,
        className: t.chartArea,
        tabIndex: 0,
        role: "img",
        "aria-describedby": `${a}-status`,
        "aria-label": `${R} by day. Arrow keys inspect a day; hold Shift to select days, then Enter to zoom.`,
        onPointerDown: X,
        onPointerMove: Ae,
        onPointerUp: Q,
        onPointerLeave: () => !_.current && B(null),
        onKeyDown: ue,
        onBlur: () => {
          u(null), T(null);
        },
        children: [
          /* @__PURE__ */ o("div", { className: t.grid, "aria-hidden": "true", children: [
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {})
          ] }),
          j && /* @__PURE__ */ e("span", { className: t.band, style: { left: Z(j[0]), width: Z(j[1]) - Z(j[0]) }, "aria-hidden": "true" }),
          /* @__PURE__ */ o("svg", { className: t.svg, viewBox: `0 0 ${Ce} ${be}`, preserveAspectRatio: "none", "aria-hidden": "true", children: [
            /* @__PURE__ */ e("path", { ref: (r) => {
              M.current.area = r;
            }, className: t.area, d: me.area }),
            /* @__PURE__ */ e("path", { ref: (r) => {
              M.current.prev = r;
            }, className: t.previous, d: me.prev, style: { opacity: l ? 1 : 0 } }),
            /* @__PURE__ */ e("path", { ref: (r) => {
              M.current.line = r;
            }, className: t.line, d: me.line })
          ] }, c),
          z !== null && /* @__PURE__ */ o(L, { children: [
            /* @__PURE__ */ e("span", { className: t.crosshair, style: { left: Z(z) }, "aria-hidden": "true" }),
            l && /* @__PURE__ */ e("span", { className: t.dotPrevious, style: { left: Z(z), top: F(w[z]) }, "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: t.dot, style: { left: Z(z), top: F(d[z]) }, "aria-hidden": "true" }),
            /* @__PURE__ */ o("div", { className: t.tooltip, style: { left: we }, "aria-hidden": "true", children: [
              /* @__PURE__ */ e("span", { className: t.tooltipDate, children: at(v(z)) }),
              /* @__PURE__ */ o("span", { className: t.tooltipRow, children: [
                /* @__PURE__ */ e("i", { className: t.swatch }),
                /* @__PURE__ */ e("span", { className: t.tooltipLabel, children: R }),
                /* @__PURE__ */ e("b", { className: t.tooltipValue, children: xe(s, d[z]) })
              ] }),
              l && /* @__PURE__ */ o("span", { className: t.tooltipRow, children: [
                /* @__PURE__ */ e("i", { className: t.swatchPrevious }),
                /* @__PURE__ */ e("span", { className: t.tooltipLabel, children: "Previous" }),
                /* @__PURE__ */ e("b", { className: t.tooltipValue, children: xe(s, w[z]) })
              ] }),
              se !== null && /* @__PURE__ */ e("span", { className: t.tooltipDelta, "data-bad": se < 0 ? "" : void 0, children: `${se >= 0 ? "+" : "-"}${(Math.round(Math.abs(se) * 1e3) / 10).toFixed(1)}% on the previous period` })
            ] })
          ] }),
          /* @__PURE__ */ e("span", { className: t.srOnly, id: `${a}-status`, role: "status", children: G })
        ]
      }
    ),
    /* @__PURE__ */ e("div", { className: t.xAxis, "aria-hidden": "true", children: Pt(i, y ? Math.min(7, Math.floor(y / 72)) : 7).map((r, m, C) => /* @__PURE__ */ e(
      "span",
      {
        style: { left: `${i > 1 ? r / (i - 1) * 100 : 50}%`, transform: `translateX(${m === 0 ? "0%" : m === C.length - 1 ? "-100%" : "-50%"})` },
        children: oe(v(r))
      },
      r
    )) })
  ] });
}
function ki({ values: a, label: n }) {
  const c = a.length, b = Math.max(...a, 1), f = a.map((i, v) => c > 1 ? v / (c - 1) * 300 : 300 / 2), d = a.map((i) => 8 + 64 * (1 - i / b)), w = Ie(f, d);
  return /* @__PURE__ */ o("svg", { className: t.spark, viewBox: "0 0 300 72", preserveAspectRatio: "none", role: "img", "aria-label": n, children: [
    /* @__PURE__ */ e("path", { className: t.sparkArea, d: `${w} L300 72 L0 72 Z` }),
    /* @__PURE__ */ e("path", { className: t.sparkLine, d: w })
  ] });
}
const Mi = {
  panelLeft: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }),
    /* @__PURE__ */ e("path", { d: "M9 3v18" })
  ] }),
  chevronDown: /* @__PURE__ */ e("path", { d: "m6 9 6 6 6-6" }),
  chevronRight: /* @__PURE__ */ e("path", { d: "m9 18 6-6-6-6" }),
  chevronsUpDown: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "m7 15 5 5 5-5" }),
    /* @__PURE__ */ e("path", { d: "m7 9 5-5 5 5" })
  ] }),
  search: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ e("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  layoutDashboard: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("rect", { width: "7", height: "9", x: "3", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "5", x: "14", y: "3", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "9", x: "14", y: "12", rx: "1" }),
    /* @__PURE__ */ e("rect", { width: "7", height: "5", x: "3", y: "16", rx: "1" })
  ] }),
  fileText: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ e("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ e("path", { d: "M10 9H8" }),
    /* @__PURE__ */ e("path", { d: "M16 13H8" }),
    /* @__PURE__ */ e("path", { d: "M16 17H8" })
  ] }),
  signpost: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M12 13v8" }),
    /* @__PURE__ */ e("path", { d: "M12 3v3" }),
    /* @__PURE__ */ e("path", { d: "M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z" })
  ] }),
  mapPin: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "10", r: "3" })
  ] }),
  monitorSmartphone: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" }),
    /* @__PURE__ */ e("path", { d: "M10 19v-3.96 3.15" }),
    /* @__PURE__ */ e("path", { d: "M7 19h5" }),
    /* @__PURE__ */ e("rect", { width: "6", height: "10", x: "16", y: "12", rx: "2" })
  ] }),
  target: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "6" }),
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "2" })
  ] }),
  bookmark: /* @__PURE__ */ e("path", { d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" }),
  plus: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M5 12h14" }),
    /* @__PURE__ */ e("path", { d: "M12 5v14" })
  ] }),
  calendarRange: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
    /* @__PURE__ */ e("path", { d: "M16 2v3" }),
    /* @__PURE__ */ e("path", { d: "M3 9h18" }),
    /* @__PURE__ */ e("path", { d: "M8 2v3" }),
    /* @__PURE__ */ e("path", { d: "M17 13h-6" }),
    /* @__PURE__ */ e("path", { d: "M13 17H7" }),
    /* @__PURE__ */ e("path", { d: "M7 13h.01" }),
    /* @__PURE__ */ e("path", { d: "M17 17h.01" })
  ] }),
  calendarDays: /* @__PURE__ */ o(L, { children: [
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
  menu: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M4 5h16" }),
    /* @__PURE__ */ e("path", { d: "M4 12h16" }),
    /* @__PURE__ */ e("path", { d: "M4 19h16" })
  ] }),
  download: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M12 15V3" }),
    /* @__PURE__ */ e("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
    /* @__PURE__ */ e("path", { d: "m7 10 5 5 5-5" })
  ] }),
  listFilter: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M2 5h20" }),
    /* @__PURE__ */ e("path", { d: "M6 12h12" }),
    /* @__PURE__ */ e("path", { d: "M9 19h6" })
  ] }),
  arrowUpRight: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M7 7h10v10" }),
    /* @__PURE__ */ e("path", { d: "M7 17 17 7" })
  ] }),
  arrowDownRight: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "m7 7 10 10" }),
    /* @__PURE__ */ e("path", { d: "M17 7v10H7" })
  ] }),
  arrowDown: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M12 5v14" }),
    /* @__PURE__ */ e("path", { d: "m19 12-7 7-7-7" })
  ] }),
  link2: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M9 17H7A5 5 0 0 1 7 7h2" }),
    /* @__PURE__ */ e("path", { d: "M15 7h2a5 5 0 1 1 0 10h-2" }),
    /* @__PURE__ */ e("line", { x1: "8", x2: "16", y1: "12", y2: "12" })
  ] }),
  globe: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ e("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
    /* @__PURE__ */ e("path", { d: "M2 12h20" })
  ] }),
  check: /* @__PURE__ */ e("path", { d: "M20 6 9 17l-5-5" }),
  mail: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }),
    /* @__PURE__ */ e("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" })
  ] }),
  shieldCheck: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
    /* @__PURE__ */ e("path", { d: "m9 12 2 2 4-4" })
  ] }),
  x: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ e("path", { d: "m6 6 12 12" })
  ] }),
  copy: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }),
    /* @__PURE__ */ e("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })
  ] }),
  rotateCcw: /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
    /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
  ] })
};
function A({ name: a, size: n = 16, stroke: s = 1.75, className: l }) {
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
      className: l,
      "aria-hidden": "true",
      children: Mi[a]
    }
  );
}
const Ci = {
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
function mt({ id: a, size: n = 16, logoClass: s, mutedClass: l }) {
  const c = Ci[a];
  return c ? /* @__PURE__ */ e("svg", { width: n, height: n, viewBox: "0 0 24 24", "aria-hidden": "true", className: s, style: c.color ? { color: c.color } : void 0, children: /* @__PURE__ */ e("path", { d: c.d, fill: "currentColor" }) }) : /* @__PURE__ */ e(A, { name: a === "direct" ? "link2" : "globe", size: n, className: l });
}
function _t() {
  return /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M11.3 12.7H18.8A7.5 7.5 0 1 1 11.3 5.2ZM12.7 11.3V3.8A7.5 7.5 0 0 1 20.2 11.3Z", fill: "currentColor", fillRule: "evenodd" }) });
}
function Te({ delta: a, compact: n }) {
  return /* @__PURE__ */ o("span", { className: t.delta, "data-good": a.good ? "" : void 0, "data-bad": a.good ? void 0 : "", "data-compact": n ? "" : void 0, children: [
    /* @__PURE__ */ e(A, { name: a.up ? "arrowUpRight" : "arrowDownRight", size: 13, stroke: 2 }),
    a.text,
    /* @__PURE__ */ e("span", { className: t.srOnly, children: `${a.up ? "up" : "down"} on the previous period` })
  ] });
}
function ye({ dim: a, id: n, code: s }) {
  return a === "source" ? /* @__PURE__ */ e("span", { className: t.rowMarker, children: /* @__PURE__ */ e(mt, { id: n, logoClass: t.logo, mutedClass: t.logoMuted }) }) : s ? /* @__PURE__ */ e("span", { className: t.rowMarker, children: /* @__PURE__ */ e("span", { className: t.code, children: s }) }) : null;
}
function $i({ target: a, detailKey: n, data: s, closing: l, reduced: c, closeRef: b, onClose: f, onAddFilter: d }) {
  const [w, i] = V(""), v = s.metrics.visitors.daily.length, x = [oe(s.from), oe(re(s.from, Math.max(0, v - 1)))], k = s.metrics.visitors.total, $ = async (_) => {
    try {
      await navigator.clipboard.writeText(_);
    } catch {
    }
    i("Copied"), window.setTimeout(() => i(""), 2e3);
  };
  let S, M, y, D, H, B, h, u, N, T;
  if (a.kind === "goal") {
    const _ = a.goal;
    S = { label: _.name }, M = `Goal, ${_.detail}`, y = _.uniques, D = "uniques", H = _.change, B = _.daily, h = `Daily uniques for ${_.name}`, u = [
      ["Total events", W(_.total)],
      ["Conversion", `${((k ? _.uniques / k : 0) * 100).toFixed(2)}%`],
      ["Per visitor", (_.uniques ? _.total / _.uniques : 0).toFixed(1)],
      ["Event name", _.event]
    ], N = _.related, T = [{ label: "Copy event name", icon: "copy", run: () => $(_.event) }];
  } else {
    const { dim: _, row: R } = a;
    S = { code: R.code, label: R.label }, M = `${ee[_].name}, ${Y((k ? R.visitors / k : 0) * 100)} of visitors`, y = R.visitors, D = "visitors", H = R.change, B = R.daily, h = `Daily visitors for ${R.label}`, u = [
      ["Page views", W(R.pageviews)],
      ["Bounce rate", Y(R.bounce)],
      ["Visit duration", he(R.duration)],
      ["Signups", W(R.signups)]
    ], N = R.related;
    const U = R.url;
    T = [
      { label: "Add filter", icon: "listFilter", primary: !0, run: () => d({ dim: _ === "entry" ? "page" : _, id: R.id, label: R.label }) },
      ...U ? [{ label: "Copy URL", icon: "copy", run: () => $(U) }] : []
    ];
  }
  const G = N?.rows ?? [], P = Math.max(...G.map((_) => _.value), 1);
  return /* @__PURE__ */ o("aside", { className: t.detail, "aria-label": `Details for ${S.label}`, "data-closing": l ? "" : void 0, children: [
    /* @__PURE__ */ e(rt, { ref: b, variant: "ghost", size: "sm", className: t.detailClose, "aria-label": "Close details", onClick: f, children: /* @__PURE__ */ e(A, { name: "x", size: 16 }) }),
    /* @__PURE__ */ e("div", { className: t.detailBody, children: /* @__PURE__ */ o("div", { className: t.detailScroll, children: [
      /* @__PURE__ */ o("h3", { className: t.detailTitle, children: [
        S.code && /* @__PURE__ */ e("span", { className: t.code, children: S.code }),
        /* @__PURE__ */ e("span", { children: S.label })
      ] }),
      /* @__PURE__ */ e("p", { className: t.detailSub, children: M }),
      /* @__PURE__ */ o("div", { className: t.detailFigure, children: [
        /* @__PURE__ */ e("span", { className: t.detailValue, children: /* @__PURE__ */ e(ze, { value: W(y), reduced: c }) }),
        /* @__PURE__ */ e("span", { className: t.detailUnit, children: D }),
        /* @__PURE__ */ e(Te, { delta: Oe(H) })
      ] }),
      B && B.length > 1 && /* @__PURE__ */ o(L, { children: [
        /* @__PURE__ */ e(ki, { values: B, label: h }),
        /* @__PURE__ */ o("div", { className: t.sparkAxis, "aria-hidden": "true", children: [
          /* @__PURE__ */ e("span", { children: x[0] }),
          /* @__PURE__ */ e("span", { children: x[1] })
        ] })
      ] }),
      /* @__PURE__ */ e("dl", { className: t.stats, children: u.map(([_, R]) => /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("dt", { children: _ }),
        /* @__PURE__ */ e("dd", { children: R })
      ] }, _)) }),
      N && G.length > 0 && /* @__PURE__ */ o(L, { children: [
        /* @__PURE__ */ e("h4", { className: t.detailListTitle, children: ee[N.dim].top }),
        /* @__PURE__ */ e("ul", { className: t.detailList, children: G.map((_) => /* @__PURE__ */ o("li", { children: [
          /* @__PURE__ */ e("span", { className: t.bar, style: { transform: `scaleX(${Number((_.value / P).toFixed(4))})` }, "aria-hidden": "true" }),
          N.dim === "source" && /* @__PURE__ */ e(ye, { dim: "source", id: _.id }),
          /* @__PURE__ */ e("span", { className: t.rowName, children: _.label }),
          /* @__PURE__ */ e("span", { className: t.rowValue, children: W(_.value) })
        ] }, _.id)) })
      ] })
    ] }) }, n),
    /* @__PURE__ */ o("div", { className: t.detailActions, children: [
      T.map((_) => /* @__PURE__ */ o(de, { variant: _.primary ? "primary" : "secondary", size: "sm", className: t.detailButton, onClick: _.run, children: [
        /* @__PURE__ */ e(A, { name: _.icon, size: 16 }),
        _.icon === "copy" && w ? "Copied" : _.label
      ] }, _.label)),
      /* @__PURE__ */ e("span", { className: t.srOnly, "aria-live": "polite", children: w })
    ] })
  ] });
}
function Si(a, n, s) {
  const l = I(n);
  l.current = n, le(() => {
    if (!a) return;
    const c = (f) => {
      s.some((d) => d.current?.contains(f.target)) || l.current(!1);
    }, b = (f) => {
      f.key === "Escape" && (f.preventDefault(), l.current(!0));
    };
    return document.addEventListener("pointerdown", c, !0), document.addEventListener("keydown", b), () => {
      document.removeEventListener("pointerdown", c, !0), document.removeEventListener("keydown", b);
    };
  }, [a, s]);
}
function Ti({ range: a, onChange: n }) {
  return /* @__PURE__ */ e(
    Ee,
    {
      align: "end",
      items: [
        {
          type: "radio",
          // A zoomed or saved range is a pair of dates, which matches no preset.
          value: ce(a),
          onValueChange: (s) => n(s),
          options: dt.map((s) => ({ value: s.key, label: s.label }))
        }
      ],
      trigger: /* @__PURE__ */ o(de, { variant: "secondary", size: "sm", className: t.trigger, children: [
        /* @__PURE__ */ e(A, { name: "calendarDays", size: 16 }),
        /* @__PURE__ */ o("span", { className: t.triggerLabel, children: [
          /* @__PURE__ */ e("span", { className: t.triggerText, children: Se(a) }),
          /* @__PURE__ */ e("span", { className: t.triggerShort, "aria-hidden": "true", children: ut(a) })
        ] }),
        /* @__PURE__ */ e(A, { name: "chevronDown", size: 15, className: t.triggerChevron })
      ] })
    }
  );
}
function Li({ options: a, filters: n, onAdd: s }) {
  const [l, c] = V(!1), [b, f] = V(""), [d, w] = V(0), i = I(null), v = I(null), x = I(null), k = He(), $ = I([i, v]).current;
  Si(l, (u) => {
    c(!1), u && i.current?.focus();
  }, $);
  const S = b.trim().toLowerCase(), M = Rt.map((u) => {
    const N = new Set(n.map(ne)), T = a(u).filter((P) => !N.has(ne({ dim: u, id: P.id }))), G = S ? T.filter((P) => `${ee[u].filter} ${P.label}`.toLowerCase().includes(S)) : T.slice(0, 4);
    return { dim: u, options: G.map((P) => ({ dim: u, id: P.id, label: P.label, code: P.code })) };
  }).filter((u) => u.options.length), y = M.flatMap((u) => u.options), D = Math.min(d, Math.max(0, y.length - 1));
  ve(() => {
    x.current?.querySelector(`[data-index="${D}"]`)?.scrollIntoView({ block: "nearest" });
  }, [D]);
  const H = (u) => {
    c(!1), f(""), w(0), s({ dim: u.dim, id: u.id, label: u.label }), i.current?.focus();
  }, B = (u) => {
    const N = y.length;
    if (!N) return;
    const T = u.key === "ArrowDown" ? Math.min(N - 1, D + 1) : u.key === "ArrowUp" ? Math.max(0, D - 1) : u.key === "Home" ? 0 : u.key === "End" ? N - 1 : -1;
    T >= 0 ? (u.preventDefault(), w(T)) : u.key === "Enter" && (u.preventDefault(), H(y[D]));
  };
  let h = -1;
  return /* @__PURE__ */ e("div", { className: t.chipTools, children: /* @__PURE__ */ o("div", { className: t.menuAnchor, children: [
    /* @__PURE__ */ o(
      de,
      {
        ref: i,
        variant: "ghost",
        size: "sm",
        "aria-haspopup": "dialog",
        "aria-expanded": l,
        "data-state": l ? "open" : "closed",
        onClick: () => {
          c((u) => !u), f(""), w(0);
        },
        children: [
          /* @__PURE__ */ e(A, { name: "listFilter", size: 16 }),
          "Filter"
        ]
      }
    ),
    l && /* @__PURE__ */ o("div", { ref: v, className: `${t.popover} ${t.filterPop}`, role: "dialog", "aria-label": "Add a filter", tabIndex: -1, children: [
      /* @__PURE__ */ o("label", { className: t.filterSearch, children: [
        /* @__PURE__ */ e(A, { name: "search", size: 16 }),
        /* @__PURE__ */ e(
          "input",
          {
            autoFocus: !0,
            placeholder: "Filter by page, source, country…",
            role: "combobox",
            "aria-expanded": "true",
            "aria-controls": k,
            "aria-activedescendant": y.length ? `${k}-${D}` : void 0,
            "aria-autocomplete": "list",
            spellCheck: !1,
            autoComplete: "off",
            value: b,
            onChange: (u) => {
              f(u.target.value), w(0);
            },
            onKeyDown: B
          }
        )
      ] }),
      /* @__PURE__ */ o("div", { ref: x, id: k, className: t.filterList, role: "listbox", "aria-label": "Filter values", children: [
        M.map((u) => /* @__PURE__ */ o("div", { children: [
          /* @__PURE__ */ e("div", { className: t.filterGroup, "aria-hidden": "true", children: ee[u.dim].filter }),
          u.options.map((N) => {
            h += 1;
            const T = h;
            return /* @__PURE__ */ o(
              "div",
              {
                id: `${k}-${T}`,
                role: "option",
                "aria-selected": T === D,
                "data-index": T,
                "data-active": T === D ? "" : void 0,
                className: t.filterOption,
                onPointerMove: () => w(T),
                onClick: () => H(N),
                children: [
                  /* @__PURE__ */ e("span", { className: t.optionMarker, children: /* @__PURE__ */ e(ye, { dim: N.dim, id: N.id, code: N.code }) }),
                  /* @__PURE__ */ e("span", { className: t.optionLabel, children: N.label })
                ]
              },
              N.id
            );
          })
        ] }, u.dim)),
        !y.length && /* @__PURE__ */ e("p", { className: t.filterEmpty, children: "No matches" })
      ] })
    ] })
  ] }) });
}
const Ke = [
  { group: "pages", label: "Pages", tabs: [{ value: "page", label: "Top pages" }, { value: "entry", label: "Entry pages" }] },
  { group: "sources", label: "Sources", tabs: [{ value: "source", label: "Referrers" }, { value: "campaign", label: "Campaigns" }] },
  { group: "locations", label: "Locations", tabs: [{ value: "country", label: "Countries" }, { value: "city", label: "Cities" }] },
  { group: "devices", label: "Devices", tabs: [{ value: "device", label: "Devices" }, { value: "browser", label: "Browsers" }, { value: "os", label: "Systems" }] }
], gt = (a) => a && a[0].toUpperCase() + a.slice(1);
function Le(a) {
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(a.key)) return;
  const l = [...a.currentTarget.closest("[data-rows]")?.querySelectorAll("[data-row]") ?? []], c = l.indexOf(a.target);
  if (c < 0) return;
  a.preventDefault();
  const b = a.key === "Home" ? 0 : a.key === "End" ? l.length - 1 : Math.min(l.length - 1, Math.max(0, c + (a.key === "ArrowDown" ? 1 : -1)));
  l[b]?.focus();
}
function Di(a) {
  const { uid: n, data: s, metric: l, reduced: c } = a, b = I([]), f = (i, v) => {
    const x = fe.length, k = i.key === "ArrowRight" ? (v + 1) % x : i.key === "ArrowLeft" ? (v - 1 + x) % x : i.key === "Home" ? 0 : i.key === "End" ? x - 1 : -1;
    k < 0 || (i.preventDefault(), a.onMetric(fe[k].key), b.current[k]?.focus());
  }, d = `${n}-chart`, w = fe.find((i) => i.key === l).label;
  return /* @__PURE__ */ o(L, { children: [
    /* @__PURE__ */ o("section", { className: t.chartCard, "aria-label": "Key metrics", children: [
      /* @__PURE__ */ e("div", { className: t.kpiStrip, children: /* @__PURE__ */ e("div", { className: t.kpis, role: "tablist", "aria-label": "Metric", children: fe.map((i, v) => {
        const x = s.metrics[i.key].total, k = s.metrics[i.key].previousTotal, $ = i.key === l;
        return /* @__PURE__ */ o(
          "button",
          {
            ref: (S) => {
              b.current[v] = S;
            },
            type: "button",
            role: "tab",
            id: `${n}-${i.key}`,
            className: t.kpi,
            "aria-selected": $,
            "aria-controls": d,
            tabIndex: $ ? 0 : -1,
            onClick: () => a.onMetric(i.key),
            onKeyDown: (S) => f(S, v),
            children: [
              /* @__PURE__ */ e("span", { className: t.kpiLabel, children: i.label }),
              /* @__PURE__ */ e("span", { className: t.kpiValue, children: i.key === "duration" ? /* @__PURE__ */ e("span", { className: t.duration, children: he(x).split(" ").map((S, M) => /* @__PURE__ */ e(ze, { value: S, reduced: c }, M)) }) : /* @__PURE__ */ e(ze, { value: xe(i.key, x), reduced: c }) }),
              /* @__PURE__ */ e(Te, { delta: zt(i.key, x, k) })
            ]
          },
          i.key
        );
      }) }) }),
      /* @__PURE__ */ o("div", { className: t.chartBody, id: d, role: "tabpanel", "aria-labelledby": `${n}-${l}`, children: [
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
            a.zoomed ? /* @__PURE__ */ o(de, { variant: "ghost", size: "sm", onClick: a.onResetZoom, children: [
              /* @__PURE__ */ e(A, { name: "rotateCcw", size: 16 }),
              "Reset zoom"
            ] }) : /* @__PURE__ */ e("span", { className: t.chartHint, children: "Drag across the chart to zoom" }),
            /* @__PURE__ */ e(St, { label: "Compare", "aria-label": "Compare with the previous period", checked: a.compare, onCheckedChange: a.onCompare })
          ] })
        ] }),
        /* @__PURE__ */ e(Ni, { id: `${n}-plot`, data: s, metric: l, compare: a.compare, dataKey: a.dataKey, reduced: c, onZoom: a.onZoom })
      ] })
    ] }),
    /* @__PURE__ */ o("div", { className: t.cards, children: [
      Ke.map((i) => /* @__PURE__ */ e(Ai, { ...a, group: i }, i.group)),
      /* @__PURE__ */ e(Ri, { ...a })
    ] })
  ] });
}
function Ai({ data: a, filters: n, tabs: s, onTab: l, onViewAll: c, openKey: b, onOpen: f, group: d }) {
  const w = s[d.group], i = a.breakdowns[w], v = a.metrics.visitors.total, x = [...i].sort((M, y) => y.visitors - M.visitors).slice(0, 7), k = x[0]?.visitors || 1, $ = n.some((M) => M.dim === w), S = ee[w];
  return /* @__PURE__ */ o("section", { className: t.card, "aria-label": d.label, children: [
    /* @__PURE__ */ o("div", { className: t.cardHead, children: [
      /* @__PURE__ */ e(ct, { label: d.label, options: d.tabs, value: w, onValueChange: (M) => l(d.group, M), className: t.cardTabs }),
      /* @__PURE__ */ e("span", { className: t.cardColumn, children: "Visitors" })
    ] }),
    /* @__PURE__ */ e("ul", { className: t.list, "data-rows": "", children: x.map((M) => {
      const y = `${w}:${M.id}`;
      return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: t.listRow,
          "data-row": "",
          "data-detail-key": y,
          "aria-current": b === y ? "true" : void 0,
          onClick: (D) => f(y, D.currentTarget, D.detail === 0),
          onKeyDown: Le,
          children: [
            /* @__PURE__ */ e("span", { className: t.bar, style: { transform: `scaleX(${Number((M.visitors / k).toFixed(4))})` }, "aria-hidden": "true" }),
            /* @__PURE__ */ e(ye, { dim: w, id: M.id, code: M.code }),
            /* @__PURE__ */ e("span", { className: t.rowName, title: M.label, children: M.label }),
            /* @__PURE__ */ o("span", { className: t.rowShare, children: [
              Ft(v ? M.visitors / v : 0),
              /* @__PURE__ */ e("span", { children: "%" })
            ] }),
            /* @__PURE__ */ e("span", { className: t.rowValue, children: /* @__PURE__ */ e("span", { children: W(M.visitors) }) })
          ]
        }
      ) }, y);
    }) }),
    !i.length && /* @__PURE__ */ e("p", { className: t.cardEmpty, children: `No ${S.many} in this range` }),
    /* @__PURE__ */ o("button", { type: "button", className: t.cardFoot, onClick: () => c(d.group), children: [
      $ && i.length < 2 || !i.length ? "Open the full table" : `View all ${i.length} ${i.length === 1 ? S.one : S.many}`,
      /* @__PURE__ */ e(A, { name: "chevronRight", size: 13 })
    ] })
  ] });
}
function Ri({ data: a, openKey: n, onOpen: s }) {
  const l = a.goals, c = a.metrics.visitors.total;
  return /* @__PURE__ */ o("section", { className: `${t.card} ${t.goalsCard}`, "aria-label": "Goals", children: [
    /* @__PURE__ */ o("div", { className: t.cardHead, children: [
      /* @__PURE__ */ e("h3", { className: t.cardTitle, children: "Goals" }),
      /* @__PURE__ */ o("span", { className: t.goalCols, children: [
        /* @__PURE__ */ e("span", { children: "Uniques" }),
        /* @__PURE__ */ e("span", { children: "Conversion" })
      ] })
    ] }),
    /* @__PURE__ */ e("ul", { className: t.list, "data-rows": "", children: l.map((b) => {
      const f = `goal:${b.id}`, d = c ? b.uniques / c : 0;
      return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: `${t.listRow} ${t.goalRow}`,
          "data-row": "",
          "data-detail-key": f,
          "aria-current": n === f ? "true" : void 0,
          onClick: (w) => s(f, w.currentTarget, w.detail === 0),
          onKeyDown: Le,
          children: [
            /* @__PURE__ */ o("span", { className: t.goalText, children: [
              /* @__PURE__ */ e("span", { className: t.rowName, children: b.name }),
              /* @__PURE__ */ e("span", { className: t.goalDetail, children: gt(b.detail) })
            ] }),
            /* @__PURE__ */ e("span", { className: t.rowValue, children: /* @__PURE__ */ e("span", { children: W(b.uniques) }) }),
            /* @__PURE__ */ o("span", { className: t.goalRate, children: [
              /* @__PURE__ */ e("span", { className: t.meter, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { style: { transform: `scaleX(${Number(Math.min(1, d / 0.06).toFixed(4))})` } }) }),
              /* @__PURE__ */ e("span", { className: t.rowValue, children: `${(d * 100).toFixed(2)}%` })
            ] })
          ]
        }
      ) }, f);
    }) }),
    !l.length && /* @__PURE__ */ e("p", { className: t.cardEmpty, children: "No goals yet" })
  ] });
}
const Vi = [
  { section: "overview", label: "Overview", icon: "layoutDashboard" },
  { section: "pages", label: "Pages", icon: "fileText" },
  { section: "sources", label: "Sources", icon: "signpost" },
  { section: "locations", label: "Locations", icon: "mapPin" },
  { section: "devices", label: "Devices", icon: "monitorSmartphone" },
  { section: "goals", label: "Goals", icon: "target" }
];
function Bi({ view: a }) {
  const n = a.filters[0];
  return n ? n.dim === "source" ? /* @__PURE__ */ e(mt, { id: n.id, logoClass: t.logo, mutedClass: t.logoMuted }) : n.dim === "country" || n.dim === "city" ? /* @__PURE__ */ e(A, { name: "mapPin", size: 16 }) : /* @__PURE__ */ e(A, { name: "fileText", size: 16 }) : /* @__PURE__ */ e(A, { name: "calendarRange", size: 16 });
}
function Fi(a) {
  const n = a.filters.length ? `${a.filters.length} filter${a.filters.length === 1 ? "" : "s"}` : "No filters";
  return {
    short: typeof a.range == "string" ? ut(a.range) : oe(a.range.from),
    aria: `${a.label}, ${n}, ${Se(a.range)}`
  };
}
function zi({ sites: a, site: n, onSite: s, section: l, onSection: c, goalCount: b, views: f, currentView: d, onOpenView: w, onSaveView: i, collapsed: v, onCollapse: x, realtime: k, user: $, accountOptions: S, onAccountOption: M }) {
  const [y, D] = V(!1), [H, B] = V(!0), [h, u] = V(""), N = I(null), T = He();
  le(() => {
    const p = (O) => {
      (O.metaKey || O.ctrlKey) && O.key.toLowerCase() === "k" && (O.preventDefault(), v && x(!1), requestAnimationFrame(() => N.current?.focus()));
    };
    return window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p);
  }, [v, x]);
  const G = h.trim().toLowerCase(), P = Vi.filter((p) => !G || p.label.toLowerCase().includes(G)), _ = f.filter((p) => !G || p.label.toLowerCase().includes(G)), R = [
    {
      type: "radio",
      label: "Switch workspace",
      value: n.id,
      onValueChange: s,
      options: a.map((p) => ({ value: p.id, label: p.name, description: p.detail || void 0, icon: /* @__PURE__ */ e(Ei, { site: p }) }))
    }
  ], U = [
    { type: "label", label: $.name, description: $.email, icon: /* @__PURE__ */ e(st, { user: $, inMenu: !0 }) },
    ...S.map(
      (p, O) => ({
        type: "checkbox",
        label: p.label,
        icon: p.icon,
        checked: p.checked,
        onCheckedChange: (E) => M?.(p.id, E),
        separatorBefore: O === 0
      })
    )
  ];
  return /* @__PURE__ */ o("aside", { className: t.sidebar, "aria-label": "Analytics", children: [
    /* @__PURE__ */ o("div", { className: t.top, children: [
      /* @__PURE__ */ e(
        Ee,
        {
          align: "start",
          items: R,
          open: y,
          onOpenChange: (p) => {
            p && v ? x(!1) : D(p);
          },
          trigger: /* @__PURE__ */ o("button", { type: "button", className: t.workspace, "aria-label": v ? "Expand sidebar" : void 0, children: [
            /* @__PURE__ */ o("span", { className: t.workspaceMark, children: [
              /* @__PURE__ */ e("span", { className: t.mark, "aria-hidden": "true", children: n.logo ?? /* @__PURE__ */ e(_t, {}) }),
              /* @__PURE__ */ e(A, { name: "panelLeft", size: 16, className: t.railExpand })
            ] }),
            /* @__PURE__ */ e("span", { className: t.workspaceName, children: n.name }),
            /* @__PURE__ */ e(A, { name: "chevronDown", size: 14, className: t.workspaceChevron })
          ] })
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: `${t.iconButton} ${t.topToggle}`, "aria-label": "Collapse sidebar", onClick: () => x(!0), children: /* @__PURE__ */ e(A, { name: "panelLeft", size: 16 }) })
    ] }),
    /* @__PURE__ */ e("div", { className: t.searchRow, children: /* @__PURE__ */ o("label", { className: t.search, onClick: () => v && x(!1), children: [
      /* @__PURE__ */ e(A, { name: "search", size: 16, className: t.searchIcon }),
      /* @__PURE__ */ e(
        "input",
        {
          ref: N,
          className: t.searchInput,
          type: "search",
          placeholder: "Search",
          "aria-label": "Search",
          "aria-keyshortcuts": "Meta+K Control+K",
          autoComplete: "off",
          spellCheck: !1,
          value: h,
          onChange: (p) => u(p.target.value)
        }
      ),
      /* @__PURE__ */ e("kbd", { className: t.kbd, "aria-hidden": "true", children: /* @__PURE__ */ e("kbd", { className: t.kbdKey, children: "⌘K" }) })
    ] }) }),
    /* @__PURE__ */ e("div", { className: t.sidebarScroll, children: /* @__PURE__ */ o("div", { className: t.sidebarScrollInner, children: [
      /* @__PURE__ */ e("nav", { className: t.nav, "aria-label": "Primary", children: P.map((p) => /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: t.item,
          "data-ss-item": "",
          "data-kind": "nav",
          "aria-current": l === p.section ? "page" : void 0,
          "aria-label": v ? p.label : void 0,
          onClick: () => c(p.section),
          children: [
            l === p.section && /* @__PURE__ */ e("span", { className: t.itemActive, "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: t.itemMarker, children: /* @__PURE__ */ e(A, { name: p.icon, size: 16, className: t.itemIcon }) }),
            /* @__PURE__ */ e("span", { className: t.itemLabel, children: p.label }),
            p.section === "goals" && b > 0 && /* @__PURE__ */ e("span", { className: t.itemCount, children: b })
          ]
        },
        p.section
      )) }),
      /* @__PURE__ */ o("div", { className: t.section, children: [
        /* @__PURE__ */ o("div", { className: t.sectionHead, children: [
          /* @__PURE__ */ o("button", { type: "button", className: t.sectionToggle, "aria-expanded": H, "aria-controls": T, onClick: () => v ? x(!1) : B((p) => !p), children: [
            /* @__PURE__ */ e(A, { name: "bookmark", size: 16, className: t.sectionIcon }),
            /* @__PURE__ */ e("span", { className: t.sectionText, children: "Saved views" }),
            /* @__PURE__ */ e(A, { name: "chevronRight", size: 12, stroke: 2, className: t.sectionChevron })
          ] }),
          i && /* @__PURE__ */ e("button", { type: "button", className: t.sectionAction, "aria-label": "Save current view", title: "Save current view", onClick: i, children: /* @__PURE__ */ e(A, { name: "plus", size: 14 }) })
        ] }),
        /* @__PURE__ */ e("div", { className: t.sectionBody, id: T, role: "group", "aria-label": "Saved views", "data-open": H ? "" : void 0, children: /* @__PURE__ */ e("div", { className: t.sectionContent, children: /* @__PURE__ */ e("ul", { className: t.views, children: _.map((p) => {
          const O = Fi(p);
          return /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o("button", { type: "button", className: t.viewRow, "aria-label": O.aria, "aria-current": d === p.id ? "page" : void 0, onClick: () => w(p), children: [
            /* @__PURE__ */ e("span", { className: t.viewGlyph, children: /* @__PURE__ */ e(Bi, { view: p }) }),
            /* @__PURE__ */ e("span", { className: t.viewLabel, children: p.label }),
            /* @__PURE__ */ e("span", { className: t.viewMeta, children: O.short })
          ] }) }, p.id);
        }) }) }) })
      ] })
    ] }) }),
    /* @__PURE__ */ o("div", { className: t.bottom, children: [
      k && /* @__PURE__ */ e("div", { className: t.fold, children: /* @__PURE__ */ e(
        Tt,
        {
          "aria-label": "Realtime",
          className: t.onlineNow,
          icon: /* @__PURE__ */ e(A, { name: "activity", size: 16, className: t.onlineIcon }),
          label: "Online now",
          value: k.online,
          bars: k.perMinute,
          axis: ["30 min ago", "Now"]
        }
      ) }),
      /* @__PURE__ */ e(
        Ee,
        {
          side: "top",
          align: "start",
          items: U,
          trigger: /* @__PURE__ */ o("button", { type: "button", className: t.account, children: [
            /* @__PURE__ */ e(st, { user: $ }),
            /* @__PURE__ */ o("span", { className: t.accountText, children: [
              /* @__PURE__ */ e("span", { className: t.accountName, children: $.name }),
              /* @__PURE__ */ e("span", { className: t.accountDetail, children: $.email })
            ] }),
            /* @__PURE__ */ e(A, { name: "chevronsUpDown", size: 14, className: t.accountChevron })
          ] })
        }
      )
    ] })
  ] });
}
function Ei({ site: a }) {
  return /* @__PURE__ */ e("span", { className: `${t.mark} ${t.inMenu}`, "data-compact": a.detail ? void 0 : "", children: a.logo ?? /* @__PURE__ */ e(_t, {}) });
}
function st({ user: a, inMenu: n }) {
  const s = a.name.split(/\s+/).filter(Boolean).slice(0, 2).map((l) => l[0].toUpperCase()).join("");
  return /* @__PURE__ */ e("span", { className: n ? `${t.avatar} ${t.inMenu}` : t.avatar, "aria-hidden": "true", children: a.avatar ? /* @__PURE__ */ e("img", { src: a.avatar, alt: "" }) : /* @__PURE__ */ e("span", { className: t.initials, children: s }) });
}
const Ii = [
  { key: "visitors", label: "Visitors", cls: "" },
  { key: "change", label: "Change", cls: t.colChange },
  { key: "pageviews", label: "Page views", cls: t.colViews },
  { key: "bounce", label: "Bounce rate", cls: t.colBounce },
  { key: "duration", label: "Duration", cls: t.colDuration },
  { key: "signups", label: "Signups", cls: t.colSignups }
];
function Hi({ data: a, group: n, dim: s, onTab: l, openKey: c, onOpen: b, onRows: f }) {
  const [d, w] = V(""), [i, v] = V({ key: "visitors", dir: -1 }), x = ee[s], k = Ke.find((h) => h.group === n), $ = a.breakdowns[s], S = d.trim().toLowerCase(), M = $.filter((h) => !S || h.label.toLowerCase().includes(S)).sort((h, u) => i.key === "name" ? h.label.localeCompare(u.label) * i.dir : (h[i.key] - u[i.key]) * i.dir);
  f(M);
  const y = Math.max(...$.map((h) => h.visitors), 1), D = a.metrics, H = (h) => v((u) => u.key === h ? { key: h, dir: u.dir === 1 ? -1 : 1 } : { key: h, dir: h === "name" ? 1 : -1 }), B = (h) => i.key === h ? i.dir === 1 ? "ascending" : "descending" : "none";
  return /* @__PURE__ */ o("section", { className: t.tablePage, "aria-label": k.label, children: [
    /* @__PURE__ */ o("div", { className: t.tableTools, children: [
      /* @__PURE__ */ e(ct, { label: k.label, options: k.tabs, value: s, onValueChange: (h) => l(n, h), className: t.cardTabs }),
      /* @__PURE__ */ e("span", { className: t.tableCount, children: `${M.length} of ${$.length} ${$.length === 1 ? x.one : x.many}` }),
      /* @__PURE__ */ e("div", { className: t.tableSearch, children: /* @__PURE__ */ e(Lt, { label: `Search ${x.many}`, hideLabel: !0, placeholder: `Search ${x.many}`, spellCheck: !1, autoComplete: "off", value: d, onValueChange: w }) })
    ] }),
    /* @__PURE__ */ e("div", { className: t.tableWrap, children: /* @__PURE__ */ o("table", { className: t.table, children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ o("tr", { children: [
        /* @__PURE__ */ e("th", { className: t.colName, scope: "col", "aria-sort": B("name"), children: /* @__PURE__ */ e(lt, { on: i.key === "name", up: i.dir === 1, onClick: () => H("name"), children: x.column }) }),
        Ii.map((h) => /* @__PURE__ */ e("th", { className: h.cls, scope: "col", "aria-sort": B(h.key), children: /* @__PURE__ */ e(lt, { on: i.key === h.key, up: i.dir === 1, onClick: () => H(h.key), children: h.label }) }, h.key))
      ] }) }),
      /* @__PURE__ */ o("tbody", { "data-rows": "", children: [
        M.map((h) => {
          const u = `${s}:${h.id}`;
          return /* @__PURE__ */ o("tr", { className: t.tr, "aria-current": c === u ? "true" : void 0, onClick: (N) => b(u, N.currentTarget.querySelector("button"), !1), children: [
            /* @__PURE__ */ e("td", { className: t.colName, children: /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: t.cellButton,
                "data-row": "",
                "data-detail-key": u,
                onClick: (N) => {
                  N.stopPropagation(), b(u, N.currentTarget, N.detail === 0);
                },
                onKeyDown: Le,
                children: [
                  /* @__PURE__ */ e("span", { className: t.bar, style: { transform: `scaleX(${Number((h.visitors / y).toFixed(4))})` }, "aria-hidden": "true" }),
                  /* @__PURE__ */ e(ye, { dim: s, id: h.id, code: h.code }),
                  /* @__PURE__ */ e("span", { className: t.rowName, children: h.label })
                ]
              }
            ) }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { children: W(h.visitors) }) }),
            /* @__PURE__ */ e("td", { className: t.colChange, children: /* @__PURE__ */ e(Te, { delta: Oe(h.change), compact: !0 }) }),
            /* @__PURE__ */ e("td", { className: t.colViews, children: W(h.pageviews) }),
            /* @__PURE__ */ e("td", { className: t.colBounce, children: Y(h.bounce) }),
            /* @__PURE__ */ e("td", { className: t.colDuration, children: he(h.duration) }),
            /* @__PURE__ */ o("td", { className: t.colSignups, children: [
              W(h.signups),
              /* @__PURE__ */ e("span", { className: t.cellMuted, children: Y(h.visitors ? h.signups / h.visitors * 100 : 0) })
            ] })
          ] }, u);
        }),
        !M.length && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { className: t.empty, colSpan: 7, children: $.length ? `No ${x.many} match “${d.trim()}”` : `No ${x.many} in this range` }) })
      ] })
    ] }) }),
    /* @__PURE__ */ e("p", { className: t.tableFoot, children: `Averages for this range: ${he(D.duration.total)} per visit, ${Y(D.bounce.total)} bounce rate, ${(D.visitors.total ? D.pageviews.total / D.visitors.total : 0).toFixed(1)} pages per visit.` })
  ] });
}
function lt({ on: a, up: n, onClick: s, children: l }) {
  return /* @__PURE__ */ o("button", { type: "button", className: t.sortButton, "data-on": a ? "" : void 0, "data-up": a && n ? "" : void 0, onClick: s, children: [
    l,
    /* @__PURE__ */ e("span", { className: t.sortIcon, "aria-hidden": "true", children: /* @__PURE__ */ e(A, { name: "arrowDown", size: 12, stroke: 2 }) })
  ] });
}
function Pi({ data: a, openKey: n, onOpen: s }) {
  const l = a.goals, c = a.metrics.visitors.total;
  return /* @__PURE__ */ o("section", { className: `${t.tablePage} ${t.goalsPage}`, "aria-label": "Goals", children: [
    /* @__PURE__ */ e("div", { className: t.tableTools, children: /* @__PURE__ */ e("span", { className: t.tableCount, children: `${l.length} goals, counted once per visitor` }) }),
    /* @__PURE__ */ e("div", { className: t.tableWrap, children: /* @__PURE__ */ o("table", { className: `${t.table} ${t.goalsTable}`, children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ o("tr", { children: [
        /* @__PURE__ */ e("th", { className: t.colName, scope: "col", children: /* @__PURE__ */ e("span", { className: t.thText, children: "Goal" }) }),
        /* @__PURE__ */ e("th", { className: t.colViews, scope: "col", children: /* @__PURE__ */ e("span", { className: t.thText, children: "Uniques" }) }),
        /* @__PURE__ */ e("th", { className: t.colViews, scope: "col", children: /* @__PURE__ */ e("span", { className: t.thText, children: "Total" }) }),
        /* @__PURE__ */ e("th", { className: t.colViews, scope: "col", children: /* @__PURE__ */ e("span", { className: t.thText, children: "Conversion" }) }),
        /* @__PURE__ */ e("th", { className: t.colChange, scope: "col", children: /* @__PURE__ */ e("span", { className: t.thText, children: "Change" }) })
      ] }) }),
      /* @__PURE__ */ o("tbody", { "data-rows": "", children: [
        l.map((b) => {
          const f = `goal:${b.id}`;
          return /* @__PURE__ */ o("tr", { className: t.tr, "aria-current": n === f ? "true" : void 0, onClick: (d) => s(f, d.currentTarget.querySelector("button"), !1), children: [
            /* @__PURE__ */ e("td", { className: t.colName, children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: `${t.cellButton} ${t.goalCell}`,
                "data-row": "",
                "data-detail-key": f,
                onClick: (d) => {
                  d.stopPropagation(), s(f, d.currentTarget, d.detail === 0);
                },
                onKeyDown: Le,
                children: /* @__PURE__ */ o("span", { className: t.goalText, children: [
                  /* @__PURE__ */ e("span", { className: t.rowName, children: b.name }),
                  /* @__PURE__ */ e("span", { className: t.goalDetail, children: gt(b.detail) })
                ] })
              }
            ) }),
            /* @__PURE__ */ e("td", { className: t.colViews, children: W(b.uniques) }),
            /* @__PURE__ */ e("td", { className: t.colViews, children: W(b.total) }),
            /* @__PURE__ */ e("td", { className: t.colViews, children: `${((c ? b.uniques / c : 0) * 100).toFixed(2)}%` }),
            /* @__PURE__ */ e("td", { className: t.colChange, children: /* @__PURE__ */ e(Te, { delta: Oe(b.change), compact: !0 }) })
          ] }, f);
        }),
        !l.length && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { className: t.empty, colSpan: 5, children: "No goals yet" }) })
      ] })
    ] }) })
  ] });
}
const Oi = { overview: "Overview", pages: "Pages", sources: "Sources", locations: "Locations", devices: "Devices", goals: "Goals" }, Ki = (a) => typeof a?.then == "function";
function ns({
  sites: a,
  site: n,
  defaultSite: s,
  onSiteChange: l,
  range: c,
  defaultRange: b = "30d",
  onRangeChange: f,
  filters: d,
  defaultFilters: w = [],
  onFiltersChange: i,
  metric: v,
  defaultMetric: x = "visitors",
  onMetricChange: k,
  section: $,
  defaultSection: S = "overview",
  onSectionChange: M,
  data: y,
  user: D,
  views: H = [],
  onSaveView: B,
  realtime: h,
  accountOptions: u = [],
  onAccountOptionChange: N,
  onExport: T,
  className: G
}) {
  const P = He().replace(/:/g, ""), _ = Ct(), [R, U] = ge(n, s ?? a[0].id, l), [p, O] = ge(c, b, f), [E, te] = ge(d, w, i), [ie, De] = ge(v, x, k), [X, Ae] = ge($, S, M), [Q, ue] = V(null), [ae, z] = V(!1), [pe, Z] = V({ pages: "page", sources: "source", locations: "country", devices: "device" }), [F, j] = V(null), [we, se] = V(!1), [me, r] = V(!1), [m, C] = V("idle"), J = I(0), qe = I(null), Ge = I(null), Re = I(null), Ue = I([]), _e = a.find((g) => g.id === R) ?? a[0], Ne = y.metrics.visitors.daily.length, bt = re(y.from, Ne - 1), We = Q !== null && Q.at === ce(p), vt = H.find((g) => Vt(g, p, E))?.id, xt = `${_e.id}|${ce(p)}|${ie}|${E.map(ne).join(",")}|${y.from}`, Xe = (g) => {
    O(g), ue(null);
  }, Ze = (g) => {
    E.some((K) => ne(K) === ne(g)) || te([...E, g]);
  }, Ve = Mt(() => {
    j((q) => q && { ...q, closing: !0 }), window.setTimeout(() => j((q) => q?.closing ? null : q), _ ? 0 : 160);
    const g = qe.current;
    (g?.el?.isConnected ? g.el : g ? Re.current?.querySelector(`[data-detail-key="${CSS.escape(g.key)}"]`) : null)?.focus();
  }, [_]), je = I(!1), Be = (g, K, q) => {
    qe.current = { el: K, key: g }, je.current = q, j({ key: g, closing: !1 });
  };
  le(() => {
    F && !F.closing && je.current && Ge.current?.focus();
  }, [F?.key]), le(() => {
    if (!F || F.closing) return;
    const g = (K) => {
      K.key !== "Escape" || K.defaultPrevented || document.querySelector('[role="menu"]') || Re.current?.querySelector('[role="dialog"]') || Ve();
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [F, Ve]), le(() => () => window.clearTimeout(J.current), []);
  const ft = (g, K) => {
    const q = { from: g, to: K };
    ue({ before: We && Q ? Q.before : p, at: ce(q) }), O(q);
  }, yt = () => {
    Q && O(Q.before), ue(null);
  }, wt = (g) => {
    Xe(g.range), te(g.filters);
  }, Nt = B && (() => B({ label: E[0]?.label ?? Se(p), range: p, filters: E })), kt = () => {
    if (!T || m === "pending") return;
    const g = X === "overview" || X === "goals" ? Ot(y) : Kt(Ue.current), K = () => {
      C("done"), window.clearTimeout(J.current), J.current = window.setTimeout(() => C("idle"), 2e3);
    }, q = T({ section: X, site: _e, range: p, filters: E, filename: `${_e.name}-${X}-${y.from}.csv`, csv: g });
    Ki(q) ? (C("pending"), q.then(K, () => C("idle"))) : K();
  }, Je = (g, K) => Z((q) => ({ ...q, [g]: K })), Qe = (g) => {
    Ae(g), r(!1), F && j(null);
  }, ke = Ke.find((g) => g.group === X), Fe = F && !F.closing ? F.key : null, Me = F ? qi(y, F.key) : null, Ye = Ne ? $e(y.from, bt) : Se(p);
  return le(() => {
    F && !Me && j(null);
  }, [F, Me]), /* @__PURE__ */ e("div", { ref: Re, className: `${t.screen} ${G ?? ""}`, children: /* @__PURE__ */ o("div", { className: t.shell, "data-collapsed": we ? "" : void 0, "data-sheet": me ? "" : void 0, children: [
    /* @__PURE__ */ e(
      zi,
      {
        sites: a,
        site: _e,
        onSite: (g) => {
          U(g), j(null);
        },
        section: X,
        onSection: Qe,
        goalCount: y.goals.length,
        views: H,
        currentView: vt,
        onOpenView: wt,
        onSaveView: Nt,
        collapsed: we,
        onCollapse: se,
        realtime: h,
        user: D,
        accountOptions: u,
        onAccountOption: N
      }
    ),
    /* @__PURE__ */ e("div", { className: t.body, children: /* @__PURE__ */ o("div", { className: t.main, children: [
      /* @__PURE__ */ e("header", { className: t.header, children: /* @__PURE__ */ o("div", { className: t.headerRow, children: [
        /* @__PURE__ */ e(rt, { variant: "ghost", size: "sm", className: t.menuButton, "aria-label": "Open navigation", onClick: () => r(!0), children: /* @__PURE__ */ e(A, { name: "menu", size: 16 }) }),
        /* @__PURE__ */ o("nav", { className: t.crumbs, "aria-label": "Breadcrumb", children: [
          /* @__PURE__ */ o("span", { className: t.crumb, children: [
            /* @__PURE__ */ e("span", { className: t.crumbText, children: _e.name }),
            /* @__PURE__ */ e(A, { name: "chevronRight", size: 13, className: t.crumbSep })
          ] }),
          /* @__PURE__ */ e("span", { className: t.title, "aria-current": "page", children: Oi[X] })
        ] }),
        /* @__PURE__ */ o("div", { className: t.headerActions, children: [
          /* @__PURE__ */ e(Ti, { range: p, onChange: Xe }),
          T && /* @__PURE__ */ o(
            de,
            {
              variant: "secondary",
              size: "sm",
              className: t.export,
              "aria-label": m === "done" ? "Exported" : "Export CSV",
              loading: m === "pending",
              onClick: kt,
              children: [
                /* @__PURE__ */ e(A, { name: "download", size: 16 }),
                /* @__PURE__ */ e("span", { className: t.exportLabel, children: m === "done" ? "Exported" : "Export" })
              ]
            }
          ),
          /* @__PURE__ */ e("span", { className: t.srOnly, "aria-live": "polite", children: m === "done" ? "CSV exported" : "" })
        ] })
      ] }) }),
      /* @__PURE__ */ e("div", { className: t.static, children: /* @__PURE__ */ o("div", { className: t.page, children: [
        /* @__PURE__ */ o("div", { className: t.toolbar, children: [
          /* @__PURE__ */ o("div", { className: t.chips, role: "group", "aria-label": "Filters", children: [
            E.map((g) => /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: t.chip,
                "aria-label": `Remove filter: ${ee[g.dim].filter} is ${g.label}`,
                onClick: () => te(E.filter((K) => K !== g)),
                children: [
                  g.dim === "source" && /* @__PURE__ */ e(ye, { dim: g.dim, id: g.id }),
                  /* @__PURE__ */ e("span", { className: t.chipDim, children: `${ee[g.dim].filter} is` }),
                  /* @__PURE__ */ e("span", { className: t.chipValue, children: g.label }),
                  /* @__PURE__ */ e(A, { name: "x", size: 13, className: t.chipX })
                ]
              },
              ne(g)
            )),
            /* @__PURE__ */ e(Li, { options: (g) => y.filterOptions?.[g] ?? y.breakdowns[g], filters: E, onAdd: Ze }),
            E.length > 1 && /* @__PURE__ */ e(de, { variant: "ghost", size: "sm", onClick: () => te([]), children: "Clear all" })
          ] }),
          /* @__PURE__ */ e("span", { className: t.toolbarNote, children: ae && X === "overview" && Ne ? `${Ye}, compared with ${$e(re(y.from, -Ne), re(y.from, -1))}` : Ye })
        ] }),
        /* @__PURE__ */ o("div", { className: t.pageBody, children: [
          /* @__PURE__ */ e("div", { className: t.scroller, "data-fade-end": "", children: /* @__PURE__ */ o("div", { className: t.content, children: [
            X === "overview" && /* @__PURE__ */ e(
              Di,
              {
                uid: P,
                data: y,
                filters: E,
                metric: ie,
                onMetric: De,
                compare: ae,
                onCompare: z,
                zoomed: We,
                onZoom: ft,
                onResetZoom: yt,
                dataKey: xt,
                reduced: _,
                tabs: pe,
                onTab: Je,
                onViewAll: (g) => Qe(g),
                openKey: Fe,
                onOpen: Be
              }
            ),
            ke && /* @__PURE__ */ e(
              Hi,
              {
                data: y,
                group: ke.group,
                dim: pe[ke.group],
                onTab: Je,
                openKey: Fe,
                onOpen: Be,
                onRows: (g) => Ue.current = g
              },
              ke.group
            ),
            X === "goals" && /* @__PURE__ */ e(Pi, { data: y, openKey: Fe, onOpen: Be })
          ] }) }),
          F && Me && /* @__PURE__ */ e(
            $i,
            {
              target: Me,
              detailKey: F.key,
              data: y,
              closing: F.closing,
              reduced: _,
              closeRef: Ge,
              onClose: Ve,
              onAddFilter: Ze
            }
          )
        ] })
      ] }) })
    ] }) }),
    /* @__PURE__ */ e("div", { className: t.scrim, "aria-hidden": "true", onClick: () => r(!1) })
  ] }) });
}
function qi(a, n) {
  const s = n.indexOf(":"), l = n.slice(0, s), c = n.slice(s + 1);
  if (l === "goal") {
    const d = a.goals.find((w) => w.id === c);
    return d ? { kind: "goal", goal: d } : null;
  }
  const b = l, f = a.breakdowns[b]?.find((d) => d.id === c);
  return f ? { kind: "row", dim: b, row: f } : null;
}
export {
  ns as MetricsDashboard
};
