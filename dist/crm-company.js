import "./crm-company.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as s, Fragment as g } from "react/jsx-runtime";
import * as y from "react";
import { createContext as Qe, useContext as Xe, useState as N, useRef as q, useId as en, useEffect as nn, useLayoutEffect as tn } from "react";
import { SlidersHorizontal as an, Check as sn, ChevronDown as on, ChevronsDownUp as cn, ChevronsUpDown as rn, ArrowRight as ln, List as dn, FileText as hn, Folder as fe, SquareCheck as ye, Square as _n, CalendarCheck as un, X as mn, Globe as pn, ArrowUpRight as gn, Tag as fn, MapPin as yn, Users as Ne, CircleDollarSign as de, Calendar as Nn, User as be, Zap as bn, MoreVertical as vn, Moon as wn, LogOut as kn, Settings as Cn, Menu as Tn, PanelLeftOpen as Sn, PanelRight as Mn, Activity as Ln, Mail as ve, StickyNote as In, Star as Rn } from "@keyline-icons/react";
import { Flag as we, SquareCheck as ke, Folder as Ce, StickyNote as Te, Mail as Se, CalendarDays as Me, ListPlus as Bn, MessageSquare as On, Clock as xn, CircleQuestion as Fn, CircleCheck as Pn, List as En, Star as Dn, Zap as $n } from "@keyline-icons/react/fill";
import { u as he } from "./chunks/use-controllable-DzgEVa4i.js";
import "@ui-sdk/core";
import { Collapsible as L } from "@base-ui/react/collapsible";
import "@tabler/icons-react";
/* empty css                               */
import { M as Le, a as Ie, b as Re, c as Be, d as Oe, e as K, N as Hn, f as Gn, g as Wn } from "./chunks/nav-sidebar-CwO3H_9Q.js";
import { Tabs as An, TabsList as Vn, TabsTrigger as Un, TabsContent as A } from "./tabs.js";
import { Tooltip as jn } from "./tooltip.js";
import { usePuiPortalProps as xe } from "./theme.js";
import { Popover as O } from "@base-ui/react/popover";
import { Drawer as S } from "@base-ui/react/drawer";
const J = [
  { id: "events", label: "Meetings", kinds: ["event"] },
  { id: "emails", label: "Emails", kinds: ["email"] },
  { id: "notes", label: "Notes and comments", kinds: ["note", "comment"] },
  { id: "files", label: "Files", kinds: ["file"] },
  { id: "tasks", label: "Tasks", kinds: ["task"] },
  { id: "changes", label: "Record changes", kinds: ["list", "stage"] }
], V = (t) => J.filter((a) => t.includes(a.id)).flatMap((a) => a.kinds), Y = (t, a) => t.reduce((o, i) => o + i.items.filter((c) => a.includes(c.kind)).length, 0), _e = (t, a) => t.map((o) => ({ ...o, items: o.items.filter((i) => a.includes(i.kind)) })).filter((o) => o.items.length > 0), zn = (t) => t.split(" ").map((a) => a[0]).join("").slice(0, 2), qn = (t) => t.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }), Kn = "_screen_4hy6i_4", Yn = "_srOnly_4hy6i_70", Zn = "_truncate_4hy6i_80", Jn = "_crumbName_4hy6i_81", Qn = "_recordName_4hy6i_82", Xn = "_recordMeta_4hy6i_83", et = "_eventTitle_4hy6i_84", nt = "_noteTitle_4hy6i_85", tt = "_guestName_4hy6i_86", at = "_guestRole_4hy6i_87", st = "_dealName_4hy6i_88", it = "_detailListName_4hy6i_89", ot = "_filterLabel_4hy6i_90", ct = "_teamName_4hy6i_91", rt = "_teamRole_4hy6i_92", lt = "_accountName_4hy6i_93", dt = "_accountEmail_4hy6i_94", ht = "_nums_4hy6i_100", _t = "_grow_4hy6i_104", ut = "_strong_4hy6i_108", mt = "_flipRtl_4hy6i_113", pt = "_hidden0_4hy6i_117", gt = "_iconButton_4hy6i_124", ft = "_outline_4hy6i_124", yt = "_crumb_4hy6i_81", Nt = "_token_4hy6i_124", bt = "_chip_4hy6i_124", vt = "_groupHead_4hy6i_124", wt = "_showMoreButton_4hy6i_124", kt = "_guestsTrigger_4hy6i_124", Ct = "_domain_4hy6i_124", Tt = "_deal_4hy6i_88", St = "_detailList_4hy6i_89", Mt = "_teamEmail_4hy6i_124", Lt = "_chipButton_4hy6i_129", It = "_chipFaint_4hy6i_208", Rt = "_pill_4hy6i_213", Bt = "_pillInfo_4hy6i_235", Ot = "_pillWarning_4hy6i_240", xt = "_count_4hy6i_246", Ft = "_countOn_4hy6i_261", Pt = "_tab_4hy6i_262", Et = "_tokenButton_4hy6i_292", Dt = "_card_4hy6i_297", $t = "_popup_4hy6i_307", Ht = "_fold_4hy6i_334", Gt = "_foldInner_4hy6i_349", Wt = "_swap_4hy6i_357", At = "_swapOver_4hy6i_361", Vt = "_swapOut_4hy6i_365", Ut = "_sectionHead_4hy6i_372", jt = "_sectionTitle_4hy6i_380", zt = "_sectionMeta_4hy6i_387", qt = "_logo_4hy6i_396", Kt = "_workspaceMark_4hy6i_397", Yt = "_logoInitial_4hy6i_408", Zt = "_companyLogo_4hy6i_415", Jt = "_companyLogoMark_4hy6i_424", Qt = "_workspaceMarkGlyph_4hy6i_430", Xt = "_face_4hy6i_437", ea = "_face16_4hy6i_451", na = "_face28_4hy6i_456", ta = "_face32_4hy6i_462", aa = "_face36_4hy6i_468", sa = "_faceRinged_4hy6i_474", ia = "_facesRest_4hy6i_475", oa = "_faces_4hy6i_475", ca = "_facesSlot_4hy6i_488", ra = "_signal_4hy6i_507", la = "_signalBars_4hy6i_511", da = "_signalBar_4hy6i_511", ha = "_signalBarLit_4hy6i_524", _a = "_rail_4hy6i_532", ua = "_railFolded_4hy6i_544", ma = "_page_4hy6i_552", pa = "_topbar_4hy6i_562", ga = "_navOpen_4hy6i_572", fa = "_railShow_4hy6i_573", ya = "_crumbs_4hy6i_581", Na = "_crumbList_4hy6i_586", ba = "_crumbItem_4hy6i_607", va = "_crumbHere_4hy6i_608", wa = "_crumbIcon_4hy6i_615", ka = "_crumbSlash_4hy6i_626", Ca = "_crumbMark_4hy6i_630", Ta = "_topbarEnd_4hy6i_644", Sa = "_star_4hy6i_652", Ma = "_starIcons_4hy6i_656", La = "_starFill_4hy6i_664", Ia = "_body_4hy6i_668", Ra = "_main_4hy6i_674", Ba = "_aside_4hy6i_680", Oa = "_record_4hy6i_82", xa = "_recordId_4hy6i_697", Fa = "_recordLogo_4hy6i_705", Pa = "_recordText_4hy6i_711", Ea = "_recordChips_4hy6i_728", Da = "_chipStatic_4hy6i_735", $a = "_strengthIcon_4hy6i_739", Ha = "_tabBar_4hy6i_745", Ga = "_tabList_4hy6i_754", Wa = "_tabIcon_4hy6i_762", Aa = "_panel_4hy6i_1", Va = "_detailsSheet_4hy6i_781", Ua = "_menuSeparator_4hy6i_791", ja = "_menuItem_4hy6i_798", za = "_filterItem_4hy6i_799", qa = "_filterReset_4hy6i_800", Ka = "_account_4hy6i_93", Ya = "_accountText_4hy6i_838", Za = "_accountTrigger_4hy6i_856", Ja = "_accountMenu_4hy6i_860", Qa = "_switchTrack_4hy6i_865", Xa = "_switchKnob_4hy6i_880", es = "_tile_4hy6i_897", ns = "_actor_4hy6i_914", ts = "_filtersMenu_4hy6i_922", as = "_filterBox_4hy6i_926", ss = "_filterCheck_4hy6i_942", is = "_filterGlyph_4hy6i_954", os = "_filterCount_4hy6i_965", cs = "_empty_4hy6i_971", rs = "_emptyTitle_4hy6i_979", ls = "_emptyText_4hy6i_985", ds = "_emptyButton_4hy6i_991", hs = "_year_4hy6i_996", _s = "_groupCount_4hy6i_1018", us = "_groupLine_4hy6i_1030", ms = "_groupLineUpcoming_4hy6i_1036", ps = "_groupChevron_4hy6i_1040", gs = "_showMore_4hy6i_124", fs = "_showMoreGutter_4hy6i_1059", ys = "_showMoreIcons_4hy6i_1079", Ns = "_showMoreLabels_4hy6i_1092", bs = "_showMoreLabel_4hy6i_1092", vs = "_row_4hy6i_1106", ws = "_rowRail_4hy6i_1113", ks = "_rowBody_4hy6i_1123", Cs = "_rowLine_4hy6i_1128", Ts = "_sentence_4hy6i_1134", Ss = "_when_4hy6i_1147", Ms = "_stageDot_4hy6i_1152", Ls = "_tokenDone_4hy6i_1158", Is = "_taskDoneIcon_4hy6i_1164", Rs = "_tokenMark_4hy6i_1168", Bs = "_arrow_4hy6i_1177", Os = "_eventCard_4hy6i_1183", xs = "_eventInner_4hy6i_1188", Fs = "_eventText_4hy6i_1196", Ps = "_eventTime_4hy6i_1209", Es = "_commentCard_4hy6i_1216", Ds = "_noteText_4hy6i_1230", $s = "_noteReplies_4hy6i_1241", Hs = "_guests_4hy6i_124", Gs = "_guestsHead_4hy6i_1273", Ws = "_guestsTitle_4hy6i_1277", As = "_guestsTally_4hy6i_1284", Vs = "_guest_4hy6i_86", Us = "_guestText_4hy6i_1300", js = "_rsvp_4hy6i_1318", zs = "_rsvpIcon_4hy6i_1327", qs = "_rsvpYes_4hy6i_1332", Ks = "_rsvpMaybe_4hy6i_1336", Ys = "_rsvpPending_4hy6i_1340", Zs = "_details_4hy6i_781", Js = "_detailsHead_4hy6i_1351", Qs = "_detailsTitle_4hy6i_1360", Xs = "_detailsClose_4hy6i_1366", ei = "_facts_4hy6i_1370", ni = "_fact_4hy6i_1370", ti = "_factLabel_4hy6i_1383", ai = "_factIcon_4hy6i_1392", si = "_factValue_4hy6i_1398", ii = "_owner_4hy6i_1422", oi = "_detailsSection_4hy6i_1428", ci = "_about_4hy6i_1433", ri = "_dealIcon_4hy6i_1456", li = "_dealText_4hy6i_1473", di = "_dealSub_4hy6i_1486", hi = "_detailLists_4hy6i_1494", _i = "_detailListIcon_4hy6i_1508", ui = "_team_4hy6i_91", mi = "_teamRow_4hy6i_1524", pi = "_teamText_4hy6i_1531", gi = "_teamSignal_4hy6i_1555", fi = "_hideBelowSm_4hy6i_1588", yi = "_eventFaces_4hy6i_1589", Ni = "_hideBelowMd_4hy6i_1595", bi = "_railShowVisible_4hy6i_1624", vi = "_detailsOpen_4hy6i_1630", e = {
  screen: Kn,
  srOnly: Yn,
  truncate: Zn,
  crumbName: Jn,
  recordName: Qn,
  recordMeta: Xn,
  eventTitle: et,
  noteTitle: nt,
  guestName: tt,
  guestRole: at,
  dealName: st,
  detailListName: it,
  filterLabel: ot,
  teamName: ct,
  teamRole: rt,
  accountName: lt,
  accountEmail: dt,
  nums: ht,
  grow: _t,
  strong: ut,
  flipRtl: mt,
  hidden0: pt,
  iconButton: gt,
  outline: ft,
  crumb: yt,
  token: Nt,
  chip: bt,
  groupHead: vt,
  showMoreButton: wt,
  guestsTrigger: kt,
  domain: Ct,
  deal: Tt,
  detailList: St,
  teamEmail: Mt,
  chipButton: Lt,
  chipFaint: It,
  pill: Rt,
  pillInfo: Bt,
  pillWarning: Ot,
  count: xt,
  countOn: Ft,
  tab: Pt,
  tokenButton: Et,
  card: Dt,
  popup: $t,
  fold: Ht,
  foldInner: Gt,
  swap: Wt,
  swapOver: At,
  swapOut: Vt,
  sectionHead: Ut,
  sectionTitle: jt,
  sectionMeta: zt,
  logo: qt,
  workspaceMark: Kt,
  logoInitial: Yt,
  companyLogo: Zt,
  companyLogoMark: Jt,
  workspaceMarkGlyph: Qt,
  face: Xt,
  face16: ea,
  face28: na,
  face32: ta,
  face36: aa,
  faceRinged: sa,
  facesRest: ia,
  faces: oa,
  facesSlot: ca,
  signal: ra,
  signalBars: la,
  signalBar: da,
  signalBarLit: ha,
  rail: _a,
  railFolded: ua,
  page: ma,
  topbar: pa,
  navOpen: ga,
  railShow: fa,
  crumbs: ya,
  crumbList: Na,
  crumbItem: ba,
  crumbHere: va,
  crumbIcon: wa,
  crumbSlash: ka,
  crumbMark: Ca,
  topbarEnd: Ta,
  star: Sa,
  starIcons: Ma,
  starFill: La,
  body: Ia,
  main: Ra,
  aside: Ba,
  record: Oa,
  recordId: xa,
  recordLogo: Fa,
  recordText: Pa,
  recordChips: Ea,
  chipStatic: Da,
  strengthIcon: $a,
  tabBar: Ha,
  tabList: Ga,
  tabIcon: Wa,
  panel: Aa,
  detailsSheet: Va,
  menuSeparator: Ua,
  menuItem: ja,
  filterItem: za,
  filterReset: qa,
  account: Ka,
  accountText: Ya,
  accountTrigger: Za,
  accountMenu: Ja,
  switchTrack: Qa,
  switchKnob: Xa,
  tile: es,
  actor: ns,
  filtersMenu: ts,
  filterBox: as,
  filterCheck: ss,
  filterGlyph: is,
  filterCount: os,
  empty: cs,
  emptyTitle: rs,
  emptyText: ls,
  emptyButton: ds,
  year: hs,
  groupCount: _s,
  groupLine: us,
  groupLineUpcoming: ms,
  groupChevron: ps,
  showMore: gs,
  showMoreGutter: fs,
  showMoreIcons: ys,
  showMoreLabels: Ns,
  showMoreLabel: bs,
  row: vs,
  rowRail: ws,
  rowBody: ks,
  rowLine: Cs,
  sentence: Ts,
  when: Ss,
  stageDot: Ms,
  tokenDone: Ls,
  taskDoneIcon: Is,
  tokenMark: Rs,
  arrow: Bs,
  eventCard: Os,
  eventInner: xs,
  eventText: Fs,
  eventTime: Ps,
  commentCard: Es,
  noteText: Ds,
  noteReplies: $s,
  guests: Hs,
  guestsHead: Gs,
  guestsTitle: Ws,
  guestsTally: As,
  guest: Vs,
  guestText: Us,
  rsvp: js,
  rsvpIcon: zs,
  rsvpYes: qs,
  rsvpMaybe: Ks,
  rsvpPending: Ys,
  details: Zs,
  detailsHead: Js,
  detailsTitle: Qs,
  detailsClose: Xs,
  facts: ei,
  fact: ni,
  factLabel: ti,
  factIcon: ai,
  factValue: si,
  owner: ii,
  detailsSection: oi,
  about: ci,
  dealIcon: ri,
  dealText: li,
  dealSub: di,
  detailLists: hi,
  detailListIcon: _i,
  team: ui,
  teamRow: mi,
  teamText: pi,
  teamSignal: gi,
  hideBelowSm: fi,
  eventFaces: yi,
  hideBelowMd: Ni,
  railShowVisible: bi,
  detailsOpen: vi
}, r = (...t) => t.filter(Boolean).join(" "), Fe = Qe({}), wi = Fe.Provider;
function b(t) {
  return Xe(Fe)[t] ?? { name: t, role: "", email: "" };
}
const ki = { 16: e.face16, 20: void 0, 28: e.face28, 32: e.face32, 36: e.face36 };
function Ci({ name: t, size: a = 20, one: o, className: i }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r(e.face, ki[a], i), children: o ? t[0] : zn(t) });
}
function I({ id: t, ...a }) {
  return /* @__PURE__ */ n(Ci, { name: b(t).name, ...a });
}
function Pe({ ids: t, max: a = 4 }) {
  const o = t.length - a;
  return /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.faces, children: [
    t.slice(0, a).map((i, c) => /* @__PURE__ */ n("span", { className: e.facesSlot, style: { zIndex: a - c }, children: /* @__PURE__ */ n(I, { id: i, one: !0, className: e.faceRinged }) }, i)),
    o > 0 ? /* @__PURE__ */ n("span", { className: e.facesRest, children: o }) : null
  ] });
}
function D({ logo: t, name: a, className: o }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r(e.logo, o), children: t ?? /* @__PURE__ */ n("span", { className: e.logoInitial, children: a[0] }) });
}
function Ti({ logo: t, name: a, className: o }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r(e.companyLogo, o), children: /* @__PURE__ */ n(D, { logo: t, name: a, className: e.companyLogoMark }) });
}
function Si({ workspace: t, className: a }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r(e.workspaceMark, a), style: t.tile, children: /* @__PURE__ */ n(D, { logo: t.logo, name: t.name, className: e.workspaceMarkGlyph }) });
}
const Mi = { "Very strong": 4, Strong: 3, Good: 2, Weak: 1 };
function Ee({ level: t }) {
  return /* @__PURE__ */ s("span", { className: r(e.chip, e.signal), children: [
    /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.signalBars, children: [0, 1, 2, 3].map((a) => /* @__PURE__ */ n("span", { className: r(e.signalBar, a < Mi[t] && e.signalBarLit), style: { height: `${4 + a * 2}px` } }, a)) }),
    t
  ] });
}
const Q = y.createContext({ present: !1 });
function Li(t, a, o, i) {
  const [c, l] = y.useState(a ?? !1), d = t ?? c, [_, m] = y.useState(d);
  return d && !_ && m(!0), {
    open: d,
    present: _,
    onOpenChange(p, u) {
      o?.(p, u), u.isCanceled || l(p);
    },
    onOpenChangeComplete(p) {
      p || m(!1), i?.(p);
    }
  };
}
function Ii({ when: t, children: a }) {
  const [o, i] = y.useState(null), c = !!o?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return /* @__PURE__ */ s(g, { children: [
    t && /* @__PURE__ */ n("span", { ref: i, style: { position: "fixed", zIndex: 50 } }),
    a(t ? c ? void 0 : o : null)
  ] });
}
function Ri({ container: t, open: a, defaultOpen: o, onOpenChange: i, onOpenChangeComplete: c, ...l }) {
  const d = Li(a, o, i, c), _ = y.useId();
  return /* @__PURE__ */ n(Q.Provider, { value: { present: d.present, container: t, triggerId: _ }, children: /* @__PURE__ */ n(O.Root, { ...l, open: d.open, onOpenChange: d.onOpenChange, onOpenChangeComplete: d.onOpenChangeComplete }) });
}
function Bi(t) {
  const { triggerId: a } = y.useContext(Q);
  return /* @__PURE__ */ n(O.Trigger, { "data-slot": "popover-trigger", id: a, render: (o, i) => /* @__PURE__ */ n("button", { ...o, "data-open": i.open ? "" : void 0, "data-closed": i.open ? void 0 : "" }), ...t });
}
function Oi({ side: t = "bottom", align: a = "center", sideOffset: o = 4, alignOffset: i, collisionPadding: c = 8, arrowPadding: l, anchor: d, container: _, keepMounted: m, ...p }) {
  const u = y.useContext(Q), f = xe(), w = _ ?? u.container;
  return /* @__PURE__ */ n(Ii, { when: !w && (u.present || !!m), children: (R) => /* @__PURE__ */ n(O.Portal, { ...f, container: w ?? R, keepMounted: m, children: /* @__PURE__ */ n(
    O.Positioner,
    {
      side: t === "start" ? "inline-start" : t === "end" ? "inline-end" : t,
      align: a,
      sideOffset: o,
      alignOffset: i,
      collisionPadding: c,
      arrowPadding: l,
      anchor: d,
      positionMethod: "fixed",
      style: { zIndex: 50 },
      children: /* @__PURE__ */ n(O.Popup, { "data-slot": "popover-content", "aria-labelledby": u.triggerId, ...p })
    }
  ) }) });
}
const xi = {
  event: { icon: Me, tone: "amber" },
  task: { icon: ke, tone: "green" },
  email: { icon: Se, tone: "violet" },
  note: { icon: Te, tone: "teal" },
  comment: { icon: On, tone: "sky" },
  file: { icon: Ce, tone: "sky" },
  list: { icon: Bn, tone: "sky" },
  stage: { icon: we, tone: "sky" }
}, Fi = { events: Me, emails: Se, notes: Te, files: Ce, tasks: ke, changes: we };
function Pi({ kind: t }) {
  const { icon: a, tone: o } = xi[t];
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.tile, style: { "--t": `var(--pui-tone-${o})` }, children: /* @__PURE__ */ n(a, {}) });
}
function C({ id: t }) {
  return /* @__PURE__ */ s("span", { className: e.actor, children: [
    /* @__PURE__ */ n(I, { id: t }),
    b(t).name
  ] });
}
function U({ href: t, children: a }) {
  return t ? /* @__PURE__ */ n("a", { href: t, className: e.token, children: a }) : /* @__PURE__ */ n("span", { className: e.token, children: a });
}
const M = J.map((t) => t.id);
function Ei({ groups: t, shown: a, onShown: o }) {
  const i = a.length < M.length;
  return /* @__PURE__ */ s(Le, { children: [
    /* @__PURE__ */ s(Ie, { "aria-label": i ? `Filters, ${a.length} of ${M.length} types shown` : "Filters", className: e.outline, children: [
      /* @__PURE__ */ n(an, { "aria-hidden": !0 }),
      "Filters",
      i ? /* @__PURE__ */ n("span", { className: r(e.count, e.countOn), children: a.length }) : null
    ] }),
    /* @__PURE__ */ s(Re, { align: "end", sideOffset: 6, className: r(e.popup, e.filtersMenu), children: [
      J.map((c) => {
        const l = Fi[c.id];
        return /* @__PURE__ */ s(
          Be,
          {
            checked: a.includes(c.id),
            onCheckedChange: (d) => o(d ? M.filter((_) => _ === c.id || a.includes(_)) : a.filter((_) => _ !== c.id)),
            className: e.filterItem,
            children: [
              /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.filterBox, children: /* @__PURE__ */ n(sn, { className: e.filterCheck, strokeWidth: 3 }) }),
              /* @__PURE__ */ n(l, { "aria-hidden": !0, className: e.filterGlyph }),
              /* @__PURE__ */ n("span", { className: e.filterLabel, children: c.label }),
              /* @__PURE__ */ n("span", { className: e.filterCount, children: Y(t, c.kinds) })
            ]
          },
          c.id
        );
      }),
      /* @__PURE__ */ n(Oe, { className: e.menuSeparator }),
      /* @__PURE__ */ n(K, { disabled: !i, onSelect: () => o(M), className: e.filterReset, children: "Show everything" })
    ] })
  ] });
}
function Di({ onReset: t }) {
  return /* @__PURE__ */ s("div", { className: e.empty, children: [
    /* @__PURE__ */ n("p", { className: e.emptyTitle, children: "Nothing matches these filters" }),
    /* @__PURE__ */ n("p", { className: e.emptyText, children: "Turn a type back on, or show everything on the record." }),
    /* @__PURE__ */ n("button", { type: "button", onClick: t, className: r(e.outline, e.emptyButton), children: "Show everything" })
  ] });
}
function ue({ groups: t, company: a, onJump: o }) {
  return /* @__PURE__ */ n("div", { children: t.map((i, c) => {
    const l = i.year && i.year !== t[c - 1]?.year ? i.year : null;
    return /* @__PURE__ */ s("div", { children: [
      l ? /* @__PURE__ */ n("p", { className: e.year, children: l }) : null,
      /* @__PURE__ */ n($i, { group: i, company: a, onJump: o })
    ] }, i.id);
  }) });
}
function $i({ group: t, company: a, onJump: o }) {
  const [i, ...c] = t.items, l = t.upcoming ? [i] : t.items, d = t.upcoming ? c : [];
  return /* @__PURE__ */ s(L.Root, { defaultOpen: !0, children: [
    /* @__PURE__ */ s(L.Trigger, { className: e.groupHead, children: [
      /* @__PURE__ */ n("span", { className: r(e.pill, t.upcoming && e.pillWarning), children: t.label }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.groupCount, children: t.items.length }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r(e.groupLine, t.upcoming && e.groupLineUpcoming) }),
      /* @__PURE__ */ n(on, { "aria-hidden": !0, className: e.groupChevron })
    ] }),
    /* @__PURE__ */ n(L.Panel, { className: e.fold, children: /* @__PURE__ */ s("div", { className: e.foldInner, children: [
      /* @__PURE__ */ n("ol", { children: l.map((_, m) => /* @__PURE__ */ n(De, { item: _, rail: m < l.length - 1 || d.length > 0, company: a, onJump: o }, _.id)) }),
      d.length > 0 ? /* @__PURE__ */ n(Hi, { items: d, company: a, onJump: o }) : null
    ] }) })
  ] });
}
function Hi({ items: t, company: a, onJump: o }) {
  const [i, c] = N(!1), l = `${t.length} upcoming ${t.length === 1 ? "activity" : "activities"}`;
  return /* @__PURE__ */ s(L.Root, { open: i, onOpenChange: c, children: [
    /* @__PURE__ */ n(L.Panel, { className: e.fold, children: /* @__PURE__ */ n("ol", { className: e.foldInner, children: t.map((d) => /* @__PURE__ */ n(De, { item: d, rail: !0, company: a, onJump: o }, d.id)) }) }),
    /* @__PURE__ */ s("div", { className: e.showMore, children: [
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.showMoreGutter }),
      /* @__PURE__ */ s(L.Trigger, { className: e.showMoreButton, children: [
        /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.showMoreIcons, children: [
          /* @__PURE__ */ n(cn, { className: r(e.swap, e.swapOver, !i && e.swapOut) }),
          /* @__PURE__ */ n(rn, { className: r(e.swap, i && e.swapOut) })
        ] }),
        /* @__PURE__ */ s("span", { className: e.showMoreLabels, children: [
          /* @__PURE__ */ s("span", { "aria-hidden": i, className: r(e.showMoreLabel, i && e.hidden0), children: [
            "Show ",
            l
          ] }),
          /* @__PURE__ */ s("span", { "aria-hidden": !i, className: r(e.showMoreLabel, !i && e.hidden0), children: [
            "Hide ",
            l
          ] })
        ] })
      ] })
    ] })
  ] });
}
function De({ item: t, rail: a, company: o, onJump: i }) {
  return /* @__PURE__ */ s("li", { className: r(e.row, a && e.rowRail), children: [
    /* @__PURE__ */ n(Pi, { kind: t.kind }),
    /* @__PURE__ */ s("div", { className: e.rowBody, children: [
      /* @__PURE__ */ s("div", { className: e.rowLine, children: [
        /* @__PURE__ */ n("div", { className: e.sentence, children: /* @__PURE__ */ n(Wi, { item: t, company: o, onJump: i }) }),
        /* @__PURE__ */ n("time", { dateTime: t.at, className: r(e.chip, e.when), children: t.when })
      ] }),
      /* @__PURE__ */ n(Ai, { item: t })
    ] })
  ] });
}
const Gi = { Proposal: "violet", Negotiation: "amber", Won: "green" };
function Z({ stage: t }) {
  return /* @__PURE__ */ s("span", { className: e.token, children: [
    /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.stageDot, style: { background: `var(--pui-tone-${Gi[t]})` } }),
    t
  ] });
}
function Wi({ item: t, company: a, onJump: o }) {
  switch (t.kind) {
    case "event": {
      const i = t.guests.length;
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(Vi, { item: t }),
        t.status === "Scheduled" ? `${i === 1 ? "is" : "are"} invited to a meeting` : "met"
      ] });
    }
    case "task":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(C, { id: t.actor }),
        t.done ? "completed a task" : "has a task",
        /* @__PURE__ */ s("span", { className: r(e.token, t.done && e.tokenDone), children: [
          t.done ? /* @__PURE__ */ n(ye, { "aria-hidden": !0, className: e.taskDoneIcon }) : /* @__PURE__ */ n(_n, { "aria-hidden": !0 }),
          /* @__PURE__ */ n("span", { className: e.truncate, children: t.title })
        ] })
      ] });
    case "file":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(C, { id: t.actor }),
        "added",
        /* @__PURE__ */ s(U, { href: t.href, children: [
          /* @__PURE__ */ n(hn, { "aria-hidden": !0 }),
          /* @__PURE__ */ n("span", { className: e.truncate, children: t.file })
        ] }),
        "to",
        /* @__PURE__ */ s("button", { type: "button", onClick: () => o("files"), className: r(e.token, e.tokenButton), children: [
          /* @__PURE__ */ n(fe, { "aria-hidden": !0 }),
          "Files"
        ] })
      ] });
    case "list":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(C, { id: t.actor }),
        "added",
        /* @__PURE__ */ s(U, { href: a.href, children: [
          /* @__PURE__ */ n(D, { logo: a.logo, name: a.name, className: e.tokenMark }),
          a.name
        ] }),
        "to",
        /* @__PURE__ */ s(U, { href: t.href, children: [
          /* @__PURE__ */ n(dn, { "aria-hidden": !0 }),
          t.list
        ] })
      ] });
    case "comment":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(C, { id: t.actor }),
        "left a comment"
      ] });
    case "note":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(C, { id: t.actor }),
        "added a note"
      ] });
    case "email":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(C, { id: t.actor }),
        "sent an email"
      ] });
    case "stage":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(C, { id: t.actor }),
        "moved",
        /* @__PURE__ */ n("span", { className: e.strong, children: t.deal }),
        "from",
        /* @__PURE__ */ n(Z, { stage: t.from }),
        /* @__PURE__ */ n(ln, { "aria-hidden": !0, className: r(e.arrow, e.flipRtl) }),
        /* @__PURE__ */ n("span", { className: e.srOnly, children: "to" }),
        /* @__PURE__ */ n(Z, { stage: t.to })
      ] });
  }
}
function Ai({ item: t }) {
  return t.kind === "event" ? /* @__PURE__ */ n("div", { className: r(e.card, e.eventCard), children: /* @__PURE__ */ s("div", { className: e.eventInner, children: [
    /* @__PURE__ */ s("div", { className: e.eventText, children: [
      /* @__PURE__ */ s("span", { className: r(e.pill, t.status === "Scheduled" && e.pillInfo), children: [
        /* @__PURE__ */ n(un, { "aria-hidden": !0, strokeWidth: 1.5 }),
        t.status
      ] }),
      /* @__PURE__ */ n("p", { dir: "auto", className: e.eventTitle, children: t.title }),
      /* @__PURE__ */ n("p", { dir: "ltr", className: e.eventTime, children: t.time })
    ] }),
    /* @__PURE__ */ n("span", { className: e.eventFaces, children: /* @__PURE__ */ n(Pe, { ids: t.guests.map((a) => a.id), max: 4 }) })
  ] }) }) : t.kind === "comment" ? /* @__PURE__ */ n("p", { dir: "auto", className: r(e.card, e.commentCard), children: t.text }) : t.kind === "note" || t.kind === "email" ? /* @__PURE__ */ s("div", { className: e.card, children: [
    /* @__PURE__ */ n("p", { dir: "auto", className: e.noteTitle, children: t.kind === "note" ? t.title : t.subject }),
    /* @__PURE__ */ n("p", { dir: "auto", className: e.noteText, children: t.kind === "note" ? t.text : t.snippet }),
    t.kind === "email" && t.replies ? /* @__PURE__ */ s("p", { className: e.noteReplies, children: [
      t.replies,
      " messages in thread"
    ] }) : null
  ] }) : null;
}
const $e = {
  yes: { label: "Going", icon: Pn, className: e.rsvpYes },
  maybe: { label: "Maybe", icon: Fn, className: e.rsvpMaybe },
  pending: { label: "Awaiting", icon: xn, className: e.rsvpPending }
};
function Vi({ item: t }) {
  const a = t.guests.length, o = ["yes", "maybe", "pending"].map((i) => [i, t.guests.filter((c) => c.rsvp === i).length]).filter(([, i]) => i > 0).map(([i, c]) => `${c} ${$e[i].label.toLowerCase()}`).join(" · ");
  return /* @__PURE__ */ s(Ri, { children: [
    /* @__PURE__ */ s(Bi, { className: e.guestsTrigger, children: [
      /* @__PURE__ */ n(Pe, { ids: t.guests.map((i) => i.id) }),
      a === 1 ? "1 person" : `${a} people`
    ] }),
    /* @__PURE__ */ s(Oi, { align: "start", sideOffset: 6, "aria-label": `Guests for ${t.title}`, className: r(e.popup, e.guests), children: [
      /* @__PURE__ */ s("div", { className: e.guestsHead, children: [
        /* @__PURE__ */ n("p", { className: e.guestsTitle, children: t.title }),
        /* @__PURE__ */ n("p", { className: e.guestsTally, children: o })
      ] }),
      /* @__PURE__ */ n("ul", { children: t.guests.map((i) => /* @__PURE__ */ n(Ui, { id: i.id, rsvp: i.rsvp }, i.id)) })
    ] })
  ] });
}
function Ui({ id: t, rsvp: a }) {
  const o = b(t), i = $e[a];
  return /* @__PURE__ */ s("li", { className: e.guest, children: [
    /* @__PURE__ */ n(I, { id: t, size: 28 }),
    /* @__PURE__ */ s("div", { className: e.guestText, children: [
      /* @__PURE__ */ n("p", { className: e.guestName, children: o.name }),
      /* @__PURE__ */ n("p", { className: e.guestRole, children: o.role })
    ] }),
    /* @__PURE__ */ s("span", { className: e.rsvp, children: [
      /* @__PURE__ */ n(i.icon, { "aria-hidden": !0, className: r(e.rsvpIcon, i.className) }),
      i.label
    ] })
  ] });
}
function v({ icon: t, label: a, children: o }) {
  return /* @__PURE__ */ s("div", { className: e.fact, children: [
    /* @__PURE__ */ s("dt", { className: e.factLabel, children: [
      /* @__PURE__ */ n(t, { "aria-hidden": !0, className: e.factIcon, strokeWidth: "var(--pui-icon-stroke, 2)" }),
      a
    ] }),
    /* @__PURE__ */ n("dd", { className: e.factValue, children: o })
  ] });
}
function j({ title: t, children: a, aside: o }) {
  return /* @__PURE__ */ s("section", { "aria-label": t, className: e.detailsSection, children: [
    /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
      /* @__PURE__ */ n("h3", { className: e.sectionTitle, children: t }),
      o
    ] }),
    a
  ] });
}
function me({ company: t, onClose: a }) {
  const o = b(t.owner);
  return /* @__PURE__ */ s("div", { className: e.details, children: [
    /* @__PURE__ */ s("div", { className: e.detailsHead, children: [
      /* @__PURE__ */ n("h2", { className: e.detailsTitle, children: "Record details" }),
      a ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Close details", onClick: a, className: r(e.iconButton, e.detailsClose), children: /* @__PURE__ */ n(mn, { "aria-hidden": !0 }) }) : null
    ] }),
    /* @__PURE__ */ s("dl", { className: e.facts, children: [
      /* @__PURE__ */ n(v, { icon: pn, label: "Domain", children: /* @__PURE__ */ s("a", { href: `https://${t.domain}`, target: "_blank", rel: "noreferrer", className: e.domain, children: [
        t.domain,
        /* @__PURE__ */ n(gn, { "aria-hidden": !0, className: r(e.arrow, e.flipRtl) })
      ] }) }),
      /* @__PURE__ */ n(v, { icon: fn, label: "Categories", children: t.categories.map((i) => /* @__PURE__ */ n("span", { className: e.chip, children: i }, i)) }),
      /* @__PURE__ */ n(v, { icon: yn, label: "Location", children: t.location }),
      /* @__PURE__ */ n(v, { icon: Ne, label: "Employees", children: /* @__PURE__ */ n("span", { className: e.nums, children: t.employees }) }),
      /* @__PURE__ */ n(v, { icon: de, label: "Est. ARR", children: /* @__PURE__ */ n("span", { className: e.nums, children: t.arr }) }),
      /* @__PURE__ */ n(v, { icon: Nn, label: "Founded", children: /* @__PURE__ */ n("span", { className: e.nums, children: t.founded }) }),
      /* @__PURE__ */ n(v, { icon: be, label: "Owner", children: /* @__PURE__ */ s("span", { className: e.owner, children: [
        /* @__PURE__ */ n(I, { id: t.owner }),
        o.name
      ] }) }),
      /* @__PURE__ */ n(v, { icon: bn, label: "Connection", children: /* @__PURE__ */ n(Ee, { level: t.strength.level }) })
    ] }),
    /* @__PURE__ */ n(j, { title: "About", children: /* @__PURE__ */ n("p", { dir: "auto", className: e.about, children: t.about }) }),
    /* @__PURE__ */ n(j, { title: "Deal", aside: /* @__PURE__ */ s("span", { className: e.sectionMeta, children: [
      "Closed ",
      t.deal.closed
    ] }), children: /* @__PURE__ */ s("a", { href: t.deal.href, className: e.deal, children: [
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.dealIcon, children: /* @__PURE__ */ n(de, {}) }),
      /* @__PURE__ */ s("span", { className: e.dealText, children: [
        /* @__PURE__ */ n("span", { className: e.dealName, children: t.deal.name }),
        /* @__PURE__ */ s("span", { className: e.dealSub, children: [
          qn(t.deal.value),
          " · ",
          t.deal.seats,
          " seats"
        ] })
      ] }),
      /* @__PURE__ */ n(Z, { stage: t.deal.stage })
    ] }) }),
    /* @__PURE__ */ n(j, { title: "Lists", children: /* @__PURE__ */ n("ul", { className: e.detailLists, children: t.lists.map((i) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ s("a", { href: i.href, className: e.detailList, children: [
      /* @__PURE__ */ n(En, { "aria-hidden": !0, className: e.detailListIcon }),
      /* @__PURE__ */ n("span", { className: e.detailListName, children: i.name }),
      /* @__PURE__ */ n("span", { className: e.chip, children: i.status })
    ] }) }, i.name)) }) })
  ] });
}
function ji({ team: t }) {
  return /* @__PURE__ */ n("ul", { className: e.team, children: t.map(({ id: a, strength: o }) => /* @__PURE__ */ n(zi, { id: a, strength: o }, a)) });
}
function zi({ id: t, strength: a }) {
  const o = b(t);
  return /* @__PURE__ */ s("li", { className: e.teamRow, children: [
    /* @__PURE__ */ n(I, { id: t, size: 36 }),
    /* @__PURE__ */ s("div", { className: e.teamText, children: [
      /* @__PURE__ */ n("p", { className: e.teamName, children: o.name }),
      /* @__PURE__ */ n("p", { className: e.teamRole, children: o.role })
    ] }),
    /* @__PURE__ */ n("a", { href: `mailto:${o.email}`, className: e.teamEmail, children: o.email }),
    /* @__PURE__ */ n("span", { className: e.teamSignal, children: /* @__PURE__ */ n(Ee, { level: a }) })
  ] });
}
const qi = "_layer_dp8fg_9", Ki = "_viewport_dp8fg_9", Yi = "_backdrop_dp8fg_31", Zi = "_popup_dp8fg_73", Ji = "_title_dp8fg_108", B = {
  layer: qi,
  viewport: Ki,
  backdrop: Yi,
  popup: Zi,
  title: Ji
}, He = y.createContext({ present: !1, container: null, side: "right" });
function Qi(t, a) {
  const [o, i] = y.useState(!1), c = t ?? o, [l, d] = y.useState(c);
  return c && !l && d(!0), {
    open: c,
    present: l,
    onOpenChange(_, m) {
      a?.(_, m), m.isCanceled || i(_);
    },
    onOpenChangeComplete(_) {
      _ || d(!1);
    }
  };
}
function Xi({ side: t = "right", container: a, open: o, onOpenChange: i, ...c }) {
  const l = Qi(o, i);
  return /* @__PURE__ */ n(He.Provider, { value: { present: l.present, container: a, side: t }, children: /* @__PURE__ */ n(S.Root, { swipeDirection: t, ...c, open: l.open, onOpenChange: l.onOpenChange, onOpenChangeComplete: l.onOpenChangeComplete }) });
}
const Ge = (...t) => t.filter(Boolean).join(" ");
function eo({ className: t, initialFocus: a = !0, ...o }) {
  const i = xe(), { present: c, container: l, side: d } = y.useContext(He);
  return c ? /* @__PURE__ */ s(g, { children: [
    /* @__PURE__ */ n("span", { className: B.layer, "data-side": d, children: /* @__PURE__ */ n(S.Backdrop, { "data-slot": "drawer-backdrop", className: B.backdrop }) }),
    /* @__PURE__ */ n(S.Portal, { ...i, container: l, children: /* @__PURE__ */ n(S.Viewport, { "data-slot": "drawer-viewport", "data-side": d, className: B.viewport, children: /* @__PURE__ */ n(S.Popup, { "data-slot": "drawer-content", "data-side": d, initialFocus: a, className: Ge(B.popup, t), ...o }) }) })
  ] }) : null;
}
function no({ className: t, ...a }) {
  return /* @__PURE__ */ n(S.Title, { "data-slot": "drawer-title", className: Ge(B.title, t), ...a });
}
function to({ me: t, onProfile: a, onSignOut: o }) {
  const i = b(t), c = q(null), [l, d] = N(!1), _ = () => matchMedia("(prefers-color-scheme: dark)").matches, m = (u) => {
    const f = getComputedStyle(u).colorScheme.split(" ");
    return f.includes("dark") && (!f.includes("light") || _());
  }, p = (u) => {
    const f = document.documentElement;
    f.classList.toggle("dark", u), f.classList.toggle("light", !u && _()), d(u);
  };
  return /* @__PURE__ */ s("div", { ref: c, className: e.account, children: [
    /* @__PURE__ */ n(I, { id: t, size: 32 }),
    /* @__PURE__ */ s("span", { className: e.accountText, children: [
      /* @__PURE__ */ n("span", { className: e.accountName, children: i.name }),
      /* @__PURE__ */ n("span", { className: e.accountEmail, children: i.email })
    ] }),
    /* @__PURE__ */ s(Le, { onOpenChange: (u) => u && c.current && d(m(c.current)), children: [
      /* @__PURE__ */ n(Ie, { "aria-label": "Account", className: r(e.iconButton, e.accountTrigger), children: /* @__PURE__ */ n(vn, { "aria-hidden": !0 }) }),
      /* @__PURE__ */ s(Re, { align: "end", side: "top", sideOffset: 6, className: r(e.popup, e.accountMenu), children: [
        a ? /* @__PURE__ */ s(K, { onSelect: () => a(), className: e.menuItem, children: [
          /* @__PURE__ */ n(be, { "aria-hidden": !0 }),
          "Your profile"
        ] }) : null,
        /* @__PURE__ */ s(Be, { checked: l, onCheckedChange: p, closeOnSelect: !1, className: e.menuItem, children: [
          /* @__PURE__ */ n(wn, { "aria-hidden": !0 }),
          /* @__PURE__ */ n("span", { className: e.grow, children: "Dark mode" }),
          /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.switchTrack, children: /* @__PURE__ */ n("span", { className: e.switchKnob }) })
        ] }),
        o ? /* @__PURE__ */ s(g, { children: [
          /* @__PURE__ */ n(Oe, { className: e.menuSeparator }),
          /* @__PURE__ */ s(K, { onSelect: () => o(), className: e.menuItem, children: [
            /* @__PURE__ */ n(kn, { "aria-hidden": !0, className: e.flipRtl }),
            "Sign out"
          ] })
        ] }) : null
      ] })
    ] })
  ] });
}
function pe({ nav: t, workspaces: a, workspace: o, onWorkspace: i, onCreateWorkspace: c, onWorkspaceSettings: l, me: d, onProfile: _, onSignOut: m, onHide: p, hideButtonRef: u, onClose: f }) {
  const w = b(d).email, R = a.map((T) => ({ id: T.id, label: T.name, description: T.members, mark: /* @__PURE__ */ n(Si, { workspace: T }) })), $ = l ? [{ label: "Workspace settings", icon: /* @__PURE__ */ n(Cn, { "aria-hidden": !0 }), onSelect: l }] : [];
  return /* @__PURE__ */ n(
    Hn,
    {
      label: "Workspace",
      current: t.current,
      header: /* @__PURE__ */ n(
        Gn,
        {
          items: R,
          value: o,
          onValueChange: i,
          onCreate: c,
          menuHeader: w ? /* @__PURE__ */ s(g, { children: [
            "Signed in as ",
            w
          ] }) : void 0,
          actions: $
        }
      ),
      search: { hotkey: !0 },
      views: t.views,
      secondary: t.secondary,
      footer: /* @__PURE__ */ n(to, { me: d, onProfile: _, onSignOut: m }),
      onHide: p,
      hideButtonRef: u,
      onClose: f
    }
  );
}
const ge = [
  { id: "activity", label: "Activity", icon: Ln },
  { id: "emails", label: "Emails", icon: ve, filter: "emails" },
  { id: "files", label: "Files", icon: fe, filter: "files" },
  { id: "notes", label: "Notes", icon: In, filter: "notes" },
  { id: "team", label: "Team", icon: Ne },
  { id: "tasks", label: "Tasks", icon: ye, filter: "tasks" }
];
function ao(t) {
  const [a, o] = N(null);
  return tn(() => {
    if (!t) return;
    const i = () => o(t.clientWidth);
    i();
    const c = new ResizeObserver(i);
    return c.observe(t), () => c.disconnect();
  }, [t]), a;
}
function wo({
  company: t,
  people: a,
  me: o,
  activity: i,
  breadcrumbs: c = [],
  nav: l,
  workspaces: d,
  workspace: _,
  defaultWorkspace: m,
  onWorkspaceChange: p,
  onCreateWorkspace: u,
  onWorkspaceSettings: f,
  onProfile: w,
  onSignOut: R,
  starred: $,
  defaultStarred: T = !1,
  onStarredChange: We,
  className: Ae
}) {
  const [Ve, H] = N("activity"), [X, ee] = N(M), [Ue, x] = N(!1), [je, F] = N(!1), [ze, qe] = he(_, m ?? d[0]?.id ?? "", p), [G, Ke] = N(!0), [W, Ye] = N(null), ne = q(null), te = q(null), [Ze, Je] = he($, T, We), P = ao(W), ae = P === null || P >= 1024, se = P === null || P >= 1280, ie = en(), oe = _e(i, V(X)), ce = (h) => H(h), re = { nav: l, workspaces: d, workspace: ze, onWorkspace: qe, onCreateWorkspace: u, onWorkspaceSettings: f, me: o, onProfile: w, onSignOut: R };
  nn(() => {
    ae && x(!1), se && F(!1);
  }, [ae, se]);
  const le = (h) => {
    Ke(h), requestAnimationFrame(() => (h ? ne : te).current?.focus());
  };
  return /* @__PURE__ */ n(wi, { value: a, children: /* @__PURE__ */ s("div", { ref: Ye, className: r(e.screen, Ae), children: [
    /* @__PURE__ */ n("div", { inert: !G, className: r(e.rail, !G && e.railFolded), children: /* @__PURE__ */ n(pe, { ...re, onHide: () => le(!1), hideButtonRef: ne }) }),
    /* @__PURE__ */ s("div", { className: e.page, children: [
      /* @__PURE__ */ s("header", { className: e.topbar, children: [
        /* @__PURE__ */ n("button", { type: "button", "aria-label": "Open navigation", "aria-haspopup": "dialog", onClick: () => x(!0), className: r(e.iconButton, e.navOpen), children: /* @__PURE__ */ n(Tn, { "aria-hidden": !0 }) }),
        /* @__PURE__ */ n("button", { ref: te, type: "button", "aria-label": "Show sidebar", onClick: () => le(!0), className: r(e.iconButton, e.railShow, !G && e.railShowVisible), children: /* @__PURE__ */ n(Sn, { "aria-hidden": !0, className: e.flipRtl }) }),
        /* @__PURE__ */ n("nav", { "aria-label": "Breadcrumb", className: e.crumbs, children: /* @__PURE__ */ s("ol", { className: e.crumbList, children: [
          c.map((h, k) => {
            const E = k === c.length - 1 ? e.hideBelowSm : e.hideBelowMd;
            return /* @__PURE__ */ s("li", { className: r(e.crumbItem, E), children: [
              /* @__PURE__ */ s("a", { href: h.href, className: e.crumb, children: [
                h.icon ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.crumbIcon, children: h.icon }) : null,
                h.label
              ] }),
              /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.crumbSlash, children: "/" })
            ] }, h.href);
          }),
          /* @__PURE__ */ s("li", { className: e.crumbHere, children: [
            /* @__PURE__ */ n(D, { logo: t.logo, name: t.name, className: e.crumbMark }),
            /* @__PURE__ */ n("span", { "aria-current": "page", className: e.crumbName, children: t.name })
          ] })
        ] }) }),
        /* @__PURE__ */ s("div", { className: e.topbarEnd, children: [
          /* @__PURE__ */ n(io, { name: t.name, on: Ze, onChange: Je }),
          /* @__PURE__ */ n("button", { type: "button", "aria-label": "Show record details", "aria-haspopup": "dialog", onClick: () => F(!0), className: r(e.iconButton, e.detailsOpen), children: /* @__PURE__ */ n(Mn, { "aria-hidden": !0 }) })
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: e.body, children: [
        /* @__PURE__ */ s("main", { "aria-labelledby": ie, className: e.main, children: [
          /* @__PURE__ */ n(so, { titleId: ie, company: t, onEmails: () => H("emails") }),
          /* @__PURE__ */ s(An, { value: Ve, onValueChange: (h) => H(h), children: [
            /* @__PURE__ */ n("div", { className: e.tabBar, children: /* @__PURE__ */ n(Vn, { "aria-label": `${t.name} record`, className: e.tabList, children: ge.map((h) => {
              const k = h.filter ? Y(i, V([h.filter])) : h.id === "team" ? t.team.length : null;
              return /* @__PURE__ */ s(Un, { value: h.id, className: e.tab, children: [
                /* @__PURE__ */ n(h.icon, { "aria-hidden": !0, className: e.tabIcon }),
                h.label,
                k !== null ? /* @__PURE__ */ n("span", { className: e.count, children: k }) : null
              ] }, h.id);
            }) }) }),
            /* @__PURE__ */ s(A, { value: "activity", className: e.panel, children: [
              /* @__PURE__ */ n(z, { title: "Activity", children: /* @__PURE__ */ n(Ei, { groups: i, shown: X, onShown: ee }) }),
              oe.length === 0 ? /* @__PURE__ */ n(Di, { onReset: () => ee(M) }) : /* @__PURE__ */ n(ue, { groups: oe, company: t, onJump: ce })
            ] }),
            ge.filter((h) => h.filter).map((h) => {
              const k = V([h.filter]), E = Y(i, k);
              return /* @__PURE__ */ s(A, { value: h.id, className: e.panel, children: [
                /* @__PURE__ */ n(z, { title: h.label, children: /* @__PURE__ */ n("p", { className: e.sectionMeta, children: E === 1 ? "1 item" : `${E} items` }) }),
                /* @__PURE__ */ n(ue, { groups: _e(i, k), company: t, onJump: ce })
              ] }, h.id);
            }),
            /* @__PURE__ */ s(A, { value: "team", className: e.panel, children: [
              /* @__PURE__ */ n(z, { title: "Team", children: /* @__PURE__ */ s("p", { className: e.sectionMeta, children: [
                t.team.length,
                " people"
              ] }) }),
              /* @__PURE__ */ n(ji, { team: t.team })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ n("aside", { "aria-label": "Record details", className: e.aside, children: /* @__PURE__ */ n(me, { company: t }) })
      ] })
    ] }),
    /* @__PURE__ */ n(Wn, { side: "left", container: W, open: Ue, onOpenChange: x, children: /* @__PURE__ */ n(pe, { ...re, onClose: () => x(!1) }) }),
    /* @__PURE__ */ n(Xi, { side: "right", container: W, open: je, onOpenChange: F, children: /* @__PURE__ */ s(eo, { className: e.detailsSheet, children: [
      /* @__PURE__ */ n(no, { className: e.srOnly, children: "Record details" }),
      /* @__PURE__ */ n(me, { company: t, onClose: () => F(!1) })
    ] }) })
  ] }) });
}
function z({ title: t, children: a }) {
  return /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
    /* @__PURE__ */ n("h2", { className: e.sectionTitle, children: t }),
    a
  ] });
}
function so({ titleId: t, company: a, onEmails: o }) {
  const i = a.strength, c = b(i.with).name, l = b(a.lastEmail.from).name;
  return /* @__PURE__ */ s("div", { className: e.record, children: [
    /* @__PURE__ */ s("div", { className: e.recordId, children: [
      /* @__PURE__ */ n(Ti, { logo: a.logo, name: a.name, className: e.recordLogo }),
      /* @__PURE__ */ s("div", { className: e.recordText, children: [
        /* @__PURE__ */ n("h1", { id: t, className: e.recordName, children: a.name }),
        /* @__PURE__ */ s("p", { className: e.recordMeta, children: [
          a.categories[0],
          " · ",
          a.location
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s("div", { className: e.recordChips, children: [
      /* @__PURE__ */ n(jn, { content: i.basis, children: /* @__PURE__ */ s("button", { type: "button", className: r(e.chip, e.chipStatic), children: [
        /* @__PURE__ */ n($n, { "aria-hidden": !0, className: e.strengthIcon }),
        i.level,
        " with ",
        c
      ] }) }),
      /* @__PURE__ */ s("button", { type: "button", onClick: o, className: r(e.chip, e.chipButton), children: [
        /* @__PURE__ */ n(ve, { "aria-hidden": !0, strokeWidth: 1.5 }),
        /* @__PURE__ */ n("span", { className: e.srOnly, children: "Last email from" }),
        l,
        /* @__PURE__ */ n("span", { className: e.chipFaint, children: a.lastEmail.when })
      ] })
    ] })
  ] });
}
function io({ name: t, on: a, onChange: o }) {
  return /* @__PURE__ */ n("button", { type: "button", "aria-pressed": a, "aria-label": `Star ${t}`, onClick: () => o(!a), className: r(e.iconButton, e.star), children: /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.starIcons, children: [
    /* @__PURE__ */ n(Dn, { className: r(e.swap, e.swapOver, e.starFill, !a && e.swapOut) }),
    /* @__PURE__ */ n(Rn, { className: r(e.swap, a && e.swapOut), strokeWidth: "var(--pui-icon-stroke, 2)" })
  ] }) });
}
export {
  wo as CrmCompany,
  Ci as CrmFace
};
