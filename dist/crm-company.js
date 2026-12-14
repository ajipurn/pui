import "./crm-company.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as s, Fragment as g } from "react/jsx-runtime";
import * as N from "react";
import { createContext as Qe, useContext as Xe, useState as b, useRef as q, useId as en, useEffect as nn, useLayoutEffect as tn } from "react";
import { SlidersHorizontal as an, Check as sn, ChevronDown as on, ChevronsDownUp as cn, ChevronsUpDown as rn, ArrowRight as ln, List as dn, FileText as un, Folder as fe, SquareCheck as Ne, Square as _n, CalendarCheck as hn, X as mn, Globe as pn, ArrowUpRight as gn, Tag as fn, MapPin as Nn, Users as be, CircleDollarSign as de, Calendar as bn, User as ve, Zap as vn, MoreVertical as wn, Moon as kn, LogOut as Cn, Settings as Tn, Menu as Sn, PanelLeftOpen as Mn, PanelRight as Ln, Activity as In, Mail as we, StickyNote as yn, Star as Rn } from "@keyline-icons/react";
import { Flag as ke, SquareCheck as Ce, Folder as Te, StickyNote as Se, Mail as Me, CalendarDays as Le, ListPlus as Bn, MessageSquare as On, Clock as xn, CircleQuestion as Fn, CircleCheck as Pn, List as En, Star as Dn, Zap as $n } from "@keyline-icons/react/fill";
import { u as ue } from "./chunks/use-controllable-DzgEVa4i.js";
import "@ui-sdk/core";
import { Collapsible as I } from "@base-ui/react/collapsible";
import "@tabler/icons-react";
/* empty css                               */
import { M as Ie, a as ye, b as Re, c as Be, d as Oe, e as K, N as Hn, f as Gn, g as Wn } from "./chunks/nav-sidebar-CoKl9Xds.js";
import { Tabs as An, TabsList as Vn, TabsTrigger as Un, TabsContent as A } from "./tabs.js";
import { Tooltip as jn } from "./tooltip.js";
import { usePuiPortalProps as xe } from "./theme.js";
import { Popover as O } from "@base-ui/react/popover";
import { Drawer as M } from "@base-ui/react/drawer";
const J = [
  { id: "events", label: "Meetings", kinds: ["event"] },
  { id: "emails", label: "Emails", kinds: ["email"] },
  { id: "notes", label: "Notes and comments", kinds: ["note", "comment"] },
  { id: "files", label: "Files", kinds: ["file"] },
  { id: "tasks", label: "Tasks", kinds: ["task"] },
  { id: "changes", label: "Record changes", kinds: ["list", "stage"] }
], V = (t) => J.filter((a) => t.includes(a.id)).flatMap((a) => a.kinds), Y = (t, a) => t.reduce((c, o) => c + o.items.filter((r) => a.includes(r.kind)).length, 0), _e = (t, a) => t.map((c) => ({ ...c, items: c.items.filter((o) => a.includes(o.kind)) })).filter((c) => c.items.length > 0), zn = (t) => t.split(" ").map((a) => a[0]).join("").slice(0, 2), qn = (t) => t.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }), Kn = "_screen_170u8_4", Yn = "_srOnly_170u8_70", Zn = "_truncate_170u8_80", Jn = "_crumbName_170u8_81", Qn = "_recordName_170u8_82", Xn = "_recordMeta_170u8_83", et = "_eventTitle_170u8_84", nt = "_noteTitle_170u8_85", tt = "_guestName_170u8_86", at = "_guestRole_170u8_87", st = "_dealName_170u8_88", ot = "_detailListName_170u8_89", ct = "_filterLabel_170u8_90", rt = "_teamName_170u8_91", lt = "_teamRole_170u8_92", it = "_accountName_170u8_93", dt = "_accountEmail_170u8_94", ut = "_nums_170u8_100", _t = "_grow_170u8_104", ht = "_strong_170u8_108", mt = "_flipRtl_170u8_113", pt = "_hidden0_170u8_117", gt = "_iconButton_170u8_124", ft = "_outline_170u8_124", Nt = "_crumb_170u8_81", bt = "_token_170u8_124", vt = "_chip_170u8_124", wt = "_groupHead_170u8_124", kt = "_showMoreButton_170u8_124", Ct = "_guestsTrigger_170u8_124", Tt = "_domain_170u8_124", St = "_deal_170u8_88", Mt = "_detailList_170u8_89", Lt = "_teamEmail_170u8_124", It = "_chipButton_170u8_129", yt = "_chipFaint_170u8_208", Rt = "_pill_170u8_213", Bt = "_pillInfo_170u8_235", Ot = "_pillWarning_170u8_240", xt = "_count_170u8_246", Ft = "_countOn_170u8_261", Pt = "_tab_170u8_262", Et = "_tokenButton_170u8_291", Dt = "_card_170u8_296", $t = "_popup_170u8_306", Ht = "_fold_170u8_333", Gt = "_foldInner_170u8_348", Wt = "_swap_170u8_356", At = "_swapOver_170u8_360", Vt = "_swapOut_170u8_364", Ut = "_sectionHead_170u8_371", jt = "_sectionTitle_170u8_379", zt = "_sectionMeta_170u8_386", qt = "_logo_170u8_395", Kt = "_workspaceMark_170u8_396", Yt = "_logoInitial_170u8_407", Zt = "_companyLogo_170u8_414", Jt = "_companyLogoMark_170u8_423", Qt = "_workspaceMarkGlyph_170u8_429", Xt = "_face_170u8_436", ea = "_face16_170u8_450", na = "_face28_170u8_455", ta = "_face32_170u8_461", aa = "_face36_170u8_467", sa = "_faceRinged_170u8_473", oa = "_facesRest_170u8_474", ca = "_faces_170u8_474", ra = "_facesSlot_170u8_487", la = "_signal_170u8_506", ia = "_signalBars_170u8_510", da = "_signalBar_170u8_510", ua = "_signalBarLit_170u8_523", _a = "_rail_170u8_531", ha = "_railFolded_170u8_543", ma = "_page_170u8_551", pa = "_topbar_170u8_561", ga = "_navOpen_170u8_571", fa = "_railShow_170u8_572", Na = "_crumbs_170u8_580", ba = "_crumbList_170u8_585", va = "_crumbItem_170u8_606", wa = "_crumbHere_170u8_607", ka = "_crumbIcon_170u8_614", Ca = "_crumbSlash_170u8_625", Ta = "_crumbMark_170u8_629", Sa = "_topbarEnd_170u8_643", Ma = "_star_170u8_651", La = "_starIcons_170u8_655", Ia = "_starFill_170u8_663", ya = "_body_170u8_667", Ra = "_main_170u8_673", Ba = "_aside_170u8_679", Oa = "_record_170u8_82", xa = "_recordId_170u8_696", Fa = "_recordLogo_170u8_704", Pa = "_recordText_170u8_710", Ea = "_recordChips_170u8_727", Da = "_chipStatic_170u8_734", $a = "_strengthIcon_170u8_738", Ha = "_tabBar_170u8_744", Ga = "_tabList_170u8_753", Wa = "_tabIcon_170u8_761", Aa = "_panel_170u8_1", Va = "_detailsSheet_170u8_780", Ua = "_menuSeparator_170u8_790", ja = "_menuItem_170u8_797", za = "_filterItem_170u8_798", qa = "_filterReset_170u8_799", Ka = "_account_170u8_93", Ya = "_accountText_170u8_837", Za = "_accountTrigger_170u8_855", Ja = "_accountMenu_170u8_859", Qa = "_switchTrack_170u8_864", Xa = "_switchKnob_170u8_879", es = "_tile_170u8_896", ns = "_actor_170u8_913", ts = "_filtersMenu_170u8_921", as = "_filterBox_170u8_925", ss = "_filterCheck_170u8_941", os = "_filterGlyph_170u8_953", cs = "_filterCount_170u8_964", rs = "_empty_170u8_970", ls = "_emptyTitle_170u8_978", is = "_emptyText_170u8_984", ds = "_emptyButton_170u8_990", us = "_year_170u8_995", _s = "_groupCount_170u8_1017", hs = "_groupLine_170u8_1029", ms = "_groupLineUpcoming_170u8_1035", ps = "_groupChevron_170u8_1039", gs = "_showMore_170u8_124", fs = "_showMoreGutter_170u8_1058", Ns = "_showMoreIcons_170u8_1078", bs = "_showMoreLabels_170u8_1091", vs = "_showMoreLabel_170u8_1091", ws = "_row_170u8_1105", ks = "_rowRail_170u8_1112", Cs = "_rowBody_170u8_1122", Ts = "_rowLine_170u8_1127", Ss = "_sentence_170u8_1133", Ms = "_when_170u8_1146", Ls = "_stageDot_170u8_1151", Is = "_tokenDone_170u8_1157", ys = "_taskDoneIcon_170u8_1163", Rs = "_tokenMark_170u8_1167", Bs = "_arrow_170u8_1176", Os = "_eventCard_170u8_1182", xs = "_eventInner_170u8_1187", Fs = "_eventText_170u8_1195", Ps = "_eventTime_170u8_1208", Es = "_commentCard_170u8_1215", Ds = "_noteText_170u8_1229", $s = "_noteReplies_170u8_1240", Hs = "_guests_170u8_124", Gs = "_guestsHead_170u8_1272", Ws = "_guestsTitle_170u8_1276", As = "_guestsTally_170u8_1283", Vs = "_guest_170u8_86", Us = "_guestText_170u8_1299", js = "_rsvp_170u8_1317", zs = "_rsvpIcon_170u8_1326", qs = "_rsvpYes_170u8_1331", Ks = "_rsvpMaybe_170u8_1335", Ys = "_rsvpPending_170u8_1339", Zs = "_details_170u8_780", Js = "_detailsHead_170u8_1350", Qs = "_detailsTitle_170u8_1359", Xs = "_detailsClose_170u8_1365", eo = "_facts_170u8_1369", no = "_fact_170u8_1369", to = "_factLabel_170u8_1382", ao = "_factIcon_170u8_1391", so = "_factValue_170u8_1397", oo = "_owner_170u8_1421", co = "_detailsSection_170u8_1427", ro = "_about_170u8_1432", lo = "_dealIcon_170u8_1455", io = "_dealText_170u8_1472", uo = "_dealSub_170u8_1485", _o = "_detailLists_170u8_1493", ho = "_detailListIcon_170u8_1507", mo = "_team_170u8_91", po = "_teamRow_170u8_1523", go = "_teamText_170u8_1530", fo = "_teamSignal_170u8_1554", No = "_hideBelowSm_170u8_1587", bo = "_eventFaces_170u8_1588", vo = "_hideBelowMd_170u8_1594", wo = "_railShowVisible_170u8_1623", ko = "_detailsOpen_170u8_1629", e = {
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
  detailListName: ot,
  filterLabel: ct,
  teamName: rt,
  teamRole: lt,
  accountName: it,
  accountEmail: dt,
  nums: ut,
  grow: _t,
  strong: ht,
  flipRtl: mt,
  hidden0: pt,
  iconButton: gt,
  outline: ft,
  crumb: Nt,
  token: bt,
  chip: vt,
  groupHead: wt,
  showMoreButton: kt,
  guestsTrigger: Ct,
  domain: Tt,
  deal: St,
  detailList: Mt,
  teamEmail: Lt,
  chipButton: It,
  chipFaint: yt,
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
  facesRest: oa,
  faces: ca,
  facesSlot: ra,
  signal: la,
  signalBars: ia,
  signalBar: da,
  signalBarLit: ua,
  rail: _a,
  railFolded: ha,
  page: ma,
  topbar: pa,
  navOpen: ga,
  railShow: fa,
  crumbs: Na,
  crumbList: ba,
  crumbItem: va,
  crumbHere: wa,
  crumbIcon: ka,
  crumbSlash: Ca,
  crumbMark: Ta,
  topbarEnd: Sa,
  star: Ma,
  starIcons: La,
  starFill: Ia,
  body: ya,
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
  filterGlyph: os,
  filterCount: cs,
  empty: rs,
  emptyTitle: ls,
  emptyText: is,
  emptyButton: ds,
  year: us,
  groupCount: _s,
  groupLine: hs,
  groupLineUpcoming: ms,
  groupChevron: ps,
  showMore: gs,
  showMoreGutter: fs,
  showMoreIcons: Ns,
  showMoreLabels: bs,
  showMoreLabel: vs,
  row: ws,
  rowRail: ks,
  rowBody: Cs,
  rowLine: Ts,
  sentence: Ss,
  when: Ms,
  stageDot: Ls,
  tokenDone: Is,
  taskDoneIcon: ys,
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
  facts: eo,
  fact: no,
  factLabel: to,
  factIcon: ao,
  factValue: so,
  owner: oo,
  detailsSection: co,
  about: ro,
  dealIcon: lo,
  dealText: io,
  dealSub: uo,
  detailLists: _o,
  detailListIcon: ho,
  team: mo,
  teamRow: po,
  teamText: go,
  teamSignal: fo,
  hideBelowSm: No,
  eventFaces: bo,
  hideBelowMd: vo,
  railShowVisible: wo,
  detailsOpen: ko
}, l = (...t) => t.filter(Boolean).join(" "), Fe = Qe({}), Co = Fe.Provider;
function v(t) {
  return Xe(Fe)[t] ?? { name: t, role: "", email: "" };
}
const To = { 16: e.face16, 20: void 0, 28: e.face28, 32: e.face32, 36: e.face36 };
function So({ name: t, size: a = 20, one: c, className: o }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: l(e.face, To[a], o), children: c ? t[0] : zn(t) });
}
function y({ id: t, ...a }) {
  return /* @__PURE__ */ n(So, { name: v(t).name, ...a });
}
function Pe({ ids: t, max: a = 4 }) {
  const c = t.length - a;
  return /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.faces, children: [
    t.slice(0, a).map((o, r) => /* @__PURE__ */ n("span", { className: e.facesSlot, style: { zIndex: a - r }, children: /* @__PURE__ */ n(y, { id: o, one: !0, className: e.faceRinged }) }, o)),
    c > 0 ? /* @__PURE__ */ n("span", { className: e.facesRest, children: c }) : null
  ] });
}
function D({ logo: t, name: a, className: c }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: l(e.logo, c), children: t ?? /* @__PURE__ */ n("span", { className: e.logoInitial, children: a[0] }) });
}
function Mo({ logo: t, name: a, className: c }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: l(e.companyLogo, c), children: /* @__PURE__ */ n(D, { logo: t, name: a, className: e.companyLogoMark }) });
}
function Lo({ workspace: t, className: a }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: l(e.workspaceMark, a), style: t.tile, children: /* @__PURE__ */ n(D, { logo: t.logo, name: t.name, className: e.workspaceMarkGlyph }) });
}
const Io = { "Very strong": 4, Strong: 3, Good: 2, Weak: 1 };
function Ee({ level: t }) {
  return /* @__PURE__ */ s("span", { className: l(e.chip, e.signal), children: [
    /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.signalBars, children: [0, 1, 2, 3].map((a) => /* @__PURE__ */ n("span", { className: l(e.signalBar, a < Io[t] && e.signalBarLit), style: { height: `${4 + a * 2}px` } }, a)) }),
    t
  ] });
}
const Q = N.createContext({ present: !1 });
function yo(t, a, c, o) {
  const [r, i] = N.useState(a ?? !1), d = t ?? r, [_, m] = N.useState(d);
  return d && !_ && m(!0), {
    open: d,
    present: _,
    onOpenChange(p, h) {
      c?.(p, h), h.isCanceled || i(p);
    },
    onOpenChangeComplete(p) {
      p || m(!1), o?.(p);
    }
  };
}
function Ro({ when: t, children: a }) {
  const [c, o] = N.useState(null), r = !!c?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return /* @__PURE__ */ s(g, { children: [
    t && /* @__PURE__ */ n("span", { ref: o, style: { position: "fixed", zIndex: 50 } }),
    a(t ? r ? void 0 : c : null)
  ] });
}
function Bo({ container: t, open: a, defaultOpen: c, onOpenChange: o, onOpenChangeComplete: r, ...i }) {
  const d = yo(a, c, o, r), _ = N.useId();
  return /* @__PURE__ */ n(Q.Provider, { value: { present: d.present, container: t, triggerId: _ }, children: /* @__PURE__ */ n(O.Root, { ...i, open: d.open, onOpenChange: d.onOpenChange, onOpenChangeComplete: d.onOpenChangeComplete }) });
}
function Oo(t) {
  const { triggerId: a } = N.useContext(Q);
  return /* @__PURE__ */ n(O.Trigger, { "data-slot": "popover-trigger", id: a, render: (c, o) => /* @__PURE__ */ n("button", { ...c, "data-open": o.open ? "" : void 0, "data-closed": o.open ? void 0 : "" }), ...t });
}
function xo({ side: t = "bottom", align: a = "center", sideOffset: c = 4, alignOffset: o, collisionPadding: r = 8, arrowPadding: i, anchor: d, container: _, keepMounted: m, ...p }) {
  const h = N.useContext(Q), f = xe(), k = _ ?? h.container;
  return /* @__PURE__ */ n(Ro, { when: !k && (h.present || !!m), children: (R) => /* @__PURE__ */ n(O.Portal, { ...f, container: k ?? R, keepMounted: m, children: /* @__PURE__ */ n(
    O.Positioner,
    {
      side: t === "start" ? "inline-start" : t === "end" ? "inline-end" : t,
      align: a,
      sideOffset: c,
      alignOffset: o,
      collisionPadding: r,
      arrowPadding: i,
      anchor: d,
      positionMethod: "fixed",
      style: { zIndex: 50 },
      children: /* @__PURE__ */ n(O.Popup, { "data-slot": "popover-content", "aria-labelledby": h.triggerId, ...p })
    }
  ) }) });
}
const Fo = {
  event: { icon: Le, tone: "amber" },
  task: { icon: Ce, tone: "green" },
  email: { icon: Me, tone: "violet" },
  note: { icon: Se, tone: "teal" },
  comment: { icon: On, tone: "sky" },
  file: { icon: Te, tone: "sky" },
  list: { icon: Bn, tone: "sky" },
  stage: { icon: ke, tone: "sky" }
}, Po = { events: Le, emails: Me, notes: Se, files: Te, tasks: Ce, changes: ke };
function Eo({ kind: t }) {
  const { icon: a, tone: c } = Fo[t];
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.tile, style: { "--t": `var(--pui-tone-${c})` }, children: /* @__PURE__ */ n(a, {}) });
}
function T({ id: t }) {
  return /* @__PURE__ */ s("span", { className: e.actor, children: [
    /* @__PURE__ */ n(y, { id: t }),
    v(t).name
  ] });
}
function U({ href: t, children: a }) {
  return t ? /* @__PURE__ */ n("a", { href: t, className: e.token, children: a }) : /* @__PURE__ */ n("span", { className: e.token, children: a });
}
const L = J.map((t) => t.id);
function Do({ groups: t, shown: a, onShown: c }) {
  const o = a.length < L.length;
  return /* @__PURE__ */ s(Ie, { children: [
    /* @__PURE__ */ s(ye, { "aria-label": o ? `Filters, ${a.length} of ${L.length} types shown` : "Filters", className: e.outline, children: [
      /* @__PURE__ */ n(an, { "aria-hidden": !0 }),
      "Filters",
      o ? /* @__PURE__ */ n("span", { className: l(e.count, e.countOn), children: a.length }) : null
    ] }),
    /* @__PURE__ */ s(Re, { align: "end", sideOffset: 6, className: l(e.popup, e.filtersMenu), children: [
      J.map((r) => {
        const i = Po[r.id];
        return /* @__PURE__ */ s(
          Be,
          {
            checked: a.includes(r.id),
            onCheckedChange: (d) => c(d ? L.filter((_) => _ === r.id || a.includes(_)) : a.filter((_) => _ !== r.id)),
            className: e.filterItem,
            children: [
              /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.filterBox, children: /* @__PURE__ */ n(sn, { className: e.filterCheck, strokeWidth: 3 }) }),
              /* @__PURE__ */ n(i, { "aria-hidden": !0, className: e.filterGlyph }),
              /* @__PURE__ */ n("span", { className: e.filterLabel, children: r.label }),
              /* @__PURE__ */ n("span", { className: e.filterCount, children: Y(t, r.kinds) })
            ]
          },
          r.id
        );
      }),
      /* @__PURE__ */ n(Oe, { className: e.menuSeparator }),
      /* @__PURE__ */ n(K, { disabled: !o, onSelect: () => c(L), className: e.filterReset, children: "Show everything" })
    ] })
  ] });
}
function $o({ onReset: t }) {
  return /* @__PURE__ */ s("div", { className: e.empty, children: [
    /* @__PURE__ */ n("p", { className: e.emptyTitle, children: "Nothing matches these filters" }),
    /* @__PURE__ */ n("p", { className: e.emptyText, children: "Turn a type back on, or show everything on the record." }),
    /* @__PURE__ */ n("button", { type: "button", onClick: t, className: l(e.outline, e.emptyButton), children: "Show everything" })
  ] });
}
function he({ groups: t, company: a, onJump: c }) {
  return /* @__PURE__ */ n("div", { children: t.map((o, r) => {
    const i = o.year && o.year !== t[r - 1]?.year ? o.year : null;
    return /* @__PURE__ */ s("div", { children: [
      i ? /* @__PURE__ */ n("p", { className: e.year, children: i }) : null,
      /* @__PURE__ */ n(Ho, { group: o, company: a, onJump: c })
    ] }, o.id);
  }) });
}
function Ho({ group: t, company: a, onJump: c }) {
  const [o, ...r] = t.items, i = t.upcoming ? [o] : t.items, d = t.upcoming ? r : [];
  return /* @__PURE__ */ s(I.Root, { defaultOpen: !0, children: [
    /* @__PURE__ */ s(I.Trigger, { className: e.groupHead, children: [
      /* @__PURE__ */ n("span", { className: l(e.pill, t.upcoming && e.pillWarning), children: t.label }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.groupCount, children: t.items.length }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: l(e.groupLine, t.upcoming && e.groupLineUpcoming) }),
      /* @__PURE__ */ n(on, { "aria-hidden": !0, className: e.groupChevron })
    ] }),
    /* @__PURE__ */ n(I.Panel, { className: e.fold, children: /* @__PURE__ */ s("div", { className: e.foldInner, children: [
      /* @__PURE__ */ n("ol", { children: i.map((_, m) => /* @__PURE__ */ n(De, { item: _, rail: m < i.length - 1 || d.length > 0, company: a, onJump: c }, _.id)) }),
      d.length > 0 ? /* @__PURE__ */ n(Go, { items: d, company: a, onJump: c }) : null
    ] }) })
  ] });
}
function Go({ items: t, company: a, onJump: c }) {
  const [o, r] = b(!1), i = `${t.length} upcoming ${t.length === 1 ? "activity" : "activities"}`;
  return /* @__PURE__ */ s(I.Root, { open: o, onOpenChange: r, children: [
    /* @__PURE__ */ n(I.Panel, { className: e.fold, children: /* @__PURE__ */ n("ol", { className: e.foldInner, children: t.map((d) => /* @__PURE__ */ n(De, { item: d, rail: !0, company: a, onJump: c }, d.id)) }) }),
    /* @__PURE__ */ s("div", { className: e.showMore, children: [
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.showMoreGutter }),
      /* @__PURE__ */ s(I.Trigger, { className: e.showMoreButton, children: [
        /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.showMoreIcons, children: [
          /* @__PURE__ */ n(cn, { className: l(e.swap, e.swapOver, !o && e.swapOut) }),
          /* @__PURE__ */ n(rn, { className: l(e.swap, o && e.swapOut) })
        ] }),
        /* @__PURE__ */ s("span", { className: e.showMoreLabels, children: [
          /* @__PURE__ */ s("span", { "aria-hidden": o, className: l(e.showMoreLabel, o && e.hidden0), children: [
            "Show ",
            i
          ] }),
          /* @__PURE__ */ s("span", { "aria-hidden": !o, className: l(e.showMoreLabel, !o && e.hidden0), children: [
            "Hide ",
            i
          ] })
        ] })
      ] })
    ] })
  ] });
}
function De({ item: t, rail: a, company: c, onJump: o }) {
  return /* @__PURE__ */ s("li", { className: l(e.row, a && e.rowRail), children: [
    /* @__PURE__ */ n(Eo, { kind: t.kind }),
    /* @__PURE__ */ s("div", { className: e.rowBody, children: [
      /* @__PURE__ */ s("div", { className: e.rowLine, children: [
        /* @__PURE__ */ n("div", { className: e.sentence, children: /* @__PURE__ */ n(Ao, { item: t, company: c, onJump: o }) }),
        /* @__PURE__ */ n("time", { dateTime: t.at, className: l(e.chip, e.when), children: t.when })
      ] }),
      /* @__PURE__ */ n(Vo, { item: t })
    ] })
  ] });
}
const Wo = { Proposal: "violet", Negotiation: "amber", Won: "green" };
function Z({ stage: t }) {
  return /* @__PURE__ */ s("span", { className: e.token, children: [
    /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.stageDot, style: { background: `var(--pui-tone-${Wo[t]})` } }),
    t
  ] });
}
function Ao({ item: t, company: a, onJump: c }) {
  switch (t.kind) {
    case "event": {
      const o = t.guests.length;
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(Uo, { item: t }),
        t.status === "Scheduled" ? `${o === 1 ? "is" : "are"} invited to a meeting` : "met"
      ] });
    }
    case "task":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(T, { id: t.actor }),
        t.done ? "completed a task" : "has a task",
        /* @__PURE__ */ s("span", { className: l(e.token, t.done && e.tokenDone), children: [
          t.done ? /* @__PURE__ */ n(Ne, { "aria-hidden": !0, className: e.taskDoneIcon }) : /* @__PURE__ */ n(_n, { "aria-hidden": !0 }),
          /* @__PURE__ */ n("span", { className: e.truncate, children: t.title })
        ] })
      ] });
    case "file":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(T, { id: t.actor }),
        "added",
        /* @__PURE__ */ s(U, { href: t.href, children: [
          /* @__PURE__ */ n(un, { "aria-hidden": !0 }),
          /* @__PURE__ */ n("span", { className: e.truncate, children: t.file })
        ] }),
        "to",
        /* @__PURE__ */ s("button", { type: "button", onClick: () => c("files"), className: l(e.token, e.tokenButton), children: [
          /* @__PURE__ */ n(fe, { "aria-hidden": !0 }),
          "Files"
        ] })
      ] });
    case "list":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(T, { id: t.actor }),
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
        /* @__PURE__ */ n(T, { id: t.actor }),
        "left a comment"
      ] });
    case "note":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(T, { id: t.actor }),
        "added a note"
      ] });
    case "email":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(T, { id: t.actor }),
        "sent an email"
      ] });
    case "stage":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(T, { id: t.actor }),
        "moved",
        /* @__PURE__ */ n("span", { className: e.strong, children: t.deal }),
        "from",
        /* @__PURE__ */ n(Z, { stage: t.from }),
        /* @__PURE__ */ n(ln, { "aria-hidden": !0, className: l(e.arrow, e.flipRtl) }),
        /* @__PURE__ */ n("span", { className: e.srOnly, children: "to" }),
        /* @__PURE__ */ n(Z, { stage: t.to })
      ] });
  }
}
function Vo({ item: t }) {
  return t.kind === "event" ? /* @__PURE__ */ n("div", { className: l(e.card, e.eventCard), children: /* @__PURE__ */ s("div", { className: e.eventInner, children: [
    /* @__PURE__ */ s("div", { className: e.eventText, children: [
      /* @__PURE__ */ s("span", { className: l(e.pill, t.status === "Scheduled" && e.pillInfo), children: [
        /* @__PURE__ */ n(hn, { "aria-hidden": !0, strokeWidth: 1.5 }),
        t.status
      ] }),
      /* @__PURE__ */ n("p", { dir: "auto", className: e.eventTitle, children: t.title }),
      /* @__PURE__ */ n("p", { dir: "ltr", className: e.eventTime, children: t.time })
    ] }),
    /* @__PURE__ */ n("span", { className: e.eventFaces, children: /* @__PURE__ */ n(Pe, { ids: t.guests.map((a) => a.id), max: 4 }) })
  ] }) }) : t.kind === "comment" ? /* @__PURE__ */ n("p", { dir: "auto", className: l(e.card, e.commentCard), children: t.text }) : t.kind === "note" || t.kind === "email" ? /* @__PURE__ */ s("div", { className: e.card, children: [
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
function Uo({ item: t }) {
  const a = t.guests.length, c = ["yes", "maybe", "pending"].map((o) => [o, t.guests.filter((r) => r.rsvp === o).length]).filter(([, o]) => o > 0).map(([o, r]) => `${r} ${$e[o].label.toLowerCase()}`).join(" · ");
  return /* @__PURE__ */ s(Bo, { children: [
    /* @__PURE__ */ s(Oo, { className: e.guestsTrigger, children: [
      /* @__PURE__ */ n(Pe, { ids: t.guests.map((o) => o.id) }),
      a === 1 ? "1 person" : `${a} people`
    ] }),
    /* @__PURE__ */ s(xo, { align: "start", sideOffset: 6, "aria-label": `Guests for ${t.title}`, className: l(e.popup, e.guests), children: [
      /* @__PURE__ */ s("div", { className: e.guestsHead, children: [
        /* @__PURE__ */ n("p", { className: e.guestsTitle, children: t.title }),
        /* @__PURE__ */ n("p", { className: e.guestsTally, children: c })
      ] }),
      /* @__PURE__ */ n("ul", { children: t.guests.map((o) => /* @__PURE__ */ n(jo, { id: o.id, rsvp: o.rsvp }, o.id)) })
    ] })
  ] });
}
function jo({ id: t, rsvp: a }) {
  const c = v(t), o = $e[a];
  return /* @__PURE__ */ s("li", { className: e.guest, children: [
    /* @__PURE__ */ n(y, { id: t, size: 28 }),
    /* @__PURE__ */ s("div", { className: e.guestText, children: [
      /* @__PURE__ */ n("p", { className: e.guestName, children: c.name }),
      /* @__PURE__ */ n("p", { className: e.guestRole, children: c.role })
    ] }),
    /* @__PURE__ */ s("span", { className: e.rsvp, children: [
      /* @__PURE__ */ n(o.icon, { "aria-hidden": !0, className: l(e.rsvpIcon, o.className) }),
      o.label
    ] })
  ] });
}
function w({ icon: t, label: a, children: c }) {
  return /* @__PURE__ */ s("div", { className: e.fact, children: [
    /* @__PURE__ */ s("dt", { className: e.factLabel, children: [
      /* @__PURE__ */ n(t, { "aria-hidden": !0, className: e.factIcon, strokeWidth: "var(--pui-icon-stroke, 2)" }),
      a
    ] }),
    /* @__PURE__ */ n("dd", { className: e.factValue, children: c })
  ] });
}
function j({ title: t, children: a, aside: c }) {
  return /* @__PURE__ */ s("section", { "aria-label": t, className: e.detailsSection, children: [
    /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
      /* @__PURE__ */ n("h3", { className: e.sectionTitle, children: t }),
      c
    ] }),
    a
  ] });
}
function me({ company: t, onClose: a }) {
  const c = v(t.owner);
  return /* @__PURE__ */ s("div", { className: e.details, children: [
    /* @__PURE__ */ s("div", { className: e.detailsHead, children: [
      /* @__PURE__ */ n("h2", { className: e.detailsTitle, children: "Record details" }),
      a ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Close details", onClick: a, className: l(e.iconButton, e.detailsClose), children: /* @__PURE__ */ n(mn, { "aria-hidden": !0 }) }) : null
    ] }),
    /* @__PURE__ */ s("dl", { className: e.facts, children: [
      /* @__PURE__ */ n(w, { icon: pn, label: "Domain", children: /* @__PURE__ */ s("a", { href: `https://${t.domain}`, target: "_blank", rel: "noreferrer", className: e.domain, children: [
        t.domain,
        /* @__PURE__ */ n(gn, { "aria-hidden": !0, className: l(e.arrow, e.flipRtl) })
      ] }) }),
      /* @__PURE__ */ n(w, { icon: fn, label: "Categories", children: t.categories.map((o) => /* @__PURE__ */ n("span", { className: e.chip, children: o }, o)) }),
      /* @__PURE__ */ n(w, { icon: Nn, label: "Location", children: t.location }),
      /* @__PURE__ */ n(w, { icon: be, label: "Employees", children: /* @__PURE__ */ n("span", { className: e.nums, children: t.employees }) }),
      /* @__PURE__ */ n(w, { icon: de, label: "Est. ARR", children: /* @__PURE__ */ n("span", { className: e.nums, children: t.arr }) }),
      /* @__PURE__ */ n(w, { icon: bn, label: "Founded", children: /* @__PURE__ */ n("span", { className: e.nums, children: t.founded }) }),
      /* @__PURE__ */ n(w, { icon: ve, label: "Owner", children: /* @__PURE__ */ s("span", { className: e.owner, children: [
        /* @__PURE__ */ n(y, { id: t.owner }),
        c.name
      ] }) }),
      /* @__PURE__ */ n(w, { icon: vn, label: "Connection", children: /* @__PURE__ */ n(Ee, { level: t.strength.level }) })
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
    /* @__PURE__ */ n(j, { title: "Lists", children: /* @__PURE__ */ n("ul", { className: e.detailLists, children: t.lists.map((o) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ s("a", { href: o.href, className: e.detailList, children: [
      /* @__PURE__ */ n(En, { "aria-hidden": !0, className: e.detailListIcon }),
      /* @__PURE__ */ n("span", { className: e.detailListName, children: o.name }),
      /* @__PURE__ */ n("span", { className: e.chip, children: o.status })
    ] }) }, o.name)) }) })
  ] });
}
function zo({ team: t }) {
  return /* @__PURE__ */ n("ul", { className: e.team, children: t.map(({ id: a, strength: c }) => /* @__PURE__ */ n(qo, { id: a, strength: c }, a)) });
}
function qo({ id: t, strength: a }) {
  const c = v(t);
  return /* @__PURE__ */ s("li", { className: e.teamRow, children: [
    /* @__PURE__ */ n(y, { id: t, size: 36 }),
    /* @__PURE__ */ s("div", { className: e.teamText, children: [
      /* @__PURE__ */ n("p", { className: e.teamName, children: c.name }),
      /* @__PURE__ */ n("p", { className: e.teamRole, children: c.role })
    ] }),
    /* @__PURE__ */ n("a", { href: `mailto:${c.email}`, className: e.teamEmail, children: c.email }),
    /* @__PURE__ */ n("span", { className: e.teamSignal, children: /* @__PURE__ */ n(Ee, { level: a }) })
  ] });
}
const Ko = "_layer_dp8fg_9", Yo = "_viewport_dp8fg_9", Zo = "_backdrop_dp8fg_31", Jo = "_popup_dp8fg_73", Qo = "_title_dp8fg_108", B = {
  layer: Ko,
  viewport: Yo,
  backdrop: Zo,
  popup: Jo,
  title: Qo
}, He = N.createContext({ present: !1, container: null, side: "right" });
function Xo(t, a) {
  const [c, o] = N.useState(!1), r = t ?? c, [i, d] = N.useState(r);
  return r && !i && d(!0), {
    open: r,
    present: i,
    onOpenChange(_, m) {
      a?.(_, m), m.isCanceled || o(_);
    },
    onOpenChangeComplete(_) {
      _ || d(!1);
    }
  };
}
function ec({ side: t = "right", container: a, open: c, onOpenChange: o, ...r }) {
  const i = Xo(c, o);
  return /* @__PURE__ */ n(He.Provider, { value: { present: i.present, container: a, side: t }, children: /* @__PURE__ */ n(M.Root, { swipeDirection: t, ...r, open: i.open, onOpenChange: i.onOpenChange, onOpenChangeComplete: i.onOpenChangeComplete }) });
}
const Ge = (...t) => t.filter(Boolean).join(" ");
function nc({ className: t, initialFocus: a = !0, ...c }) {
  const o = xe(), { present: r, container: i, side: d } = N.useContext(He);
  return r ? /* @__PURE__ */ s(g, { children: [
    /* @__PURE__ */ n("span", { className: B.layer, "data-side": d, children: /* @__PURE__ */ n(M.Backdrop, { "data-slot": "drawer-backdrop", className: B.backdrop }) }),
    /* @__PURE__ */ n(M.Portal, { ...o, container: i, children: /* @__PURE__ */ n(M.Viewport, { "data-slot": "drawer-viewport", "data-side": d, className: B.viewport, children: /* @__PURE__ */ n(M.Popup, { "data-slot": "drawer-content", "data-side": d, initialFocus: a, className: Ge(B.popup, t), ...c }) }) })
  ] }) : null;
}
function tc({ className: t, ...a }) {
  return /* @__PURE__ */ n(M.Title, { "data-slot": "drawer-title", className: Ge(B.title, t), ...a });
}
function ac({ me: t, onProfile: a, onSignOut: c }) {
  const o = v(t), r = q(null), [i, d] = b(!1), _ = () => matchMedia("(prefers-color-scheme: dark)").matches, m = (h) => {
    const f = getComputedStyle(h).colorScheme.split(" ");
    return f.includes("dark") && (!f.includes("light") || _());
  }, p = (h) => {
    const f = document.documentElement;
    f.classList.toggle("dark", h), f.classList.toggle("light", !h && _()), d(h);
  };
  return /* @__PURE__ */ s("div", { ref: r, className: e.account, children: [
    /* @__PURE__ */ n(y, { id: t, size: 32 }),
    /* @__PURE__ */ s("span", { className: e.accountText, children: [
      /* @__PURE__ */ n("span", { className: e.accountName, children: o.name }),
      /* @__PURE__ */ n("span", { className: e.accountEmail, children: o.email })
    ] }),
    /* @__PURE__ */ s(Ie, { onOpenChange: (h) => h && r.current && d(m(r.current)), children: [
      /* @__PURE__ */ n(ye, { "aria-label": "Account", className: l(e.iconButton, e.accountTrigger), children: /* @__PURE__ */ n(wn, { "aria-hidden": !0 }) }),
      /* @__PURE__ */ s(Re, { align: "end", side: "top", sideOffset: 6, className: l(e.popup, e.accountMenu), children: [
        a ? /* @__PURE__ */ s(K, { onSelect: () => a(), className: e.menuItem, children: [
          /* @__PURE__ */ n(ve, { "aria-hidden": !0 }),
          "Your profile"
        ] }) : null,
        /* @__PURE__ */ s(Be, { checked: i, onCheckedChange: p, closeOnSelect: !1, className: e.menuItem, children: [
          /* @__PURE__ */ n(kn, { "aria-hidden": !0 }),
          /* @__PURE__ */ n("span", { className: e.grow, children: "Dark mode" }),
          /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.switchTrack, children: /* @__PURE__ */ n("span", { className: e.switchKnob }) })
        ] }),
        c ? /* @__PURE__ */ s(g, { children: [
          /* @__PURE__ */ n(Oe, { className: e.menuSeparator }),
          /* @__PURE__ */ s(K, { onSelect: () => c(), className: e.menuItem, children: [
            /* @__PURE__ */ n(Cn, { "aria-hidden": !0, className: e.flipRtl }),
            "Sign out"
          ] })
        ] }) : null
      ] })
    ] })
  ] });
}
function pe({ nav: t, workspaces: a, workspace: c, onWorkspace: o, onCreateWorkspace: r, onWorkspaceSettings: i, me: d, onProfile: _, onSignOut: m, onHide: p, hideButtonRef: h, onClose: f }) {
  const k = v(d).email, R = a.map((S) => ({ id: S.id, label: S.name, description: S.members, mark: /* @__PURE__ */ n(Lo, { workspace: S }) })), $ = i ? [{ label: "Workspace settings", icon: /* @__PURE__ */ n(Tn, { "aria-hidden": !0 }), onSelect: i }] : [];
  return /* @__PURE__ */ n(
    Hn,
    {
      label: "Workspace",
      current: t.current,
      header: /* @__PURE__ */ n(
        Gn,
        {
          items: R,
          value: c,
          onValueChange: o,
          onCreate: r,
          menuHeader: k ? /* @__PURE__ */ s(g, { children: [
            "Signed in as ",
            k
          ] }) : void 0,
          actions: $
        }
      ),
      search: { hotkey: !0 },
      views: t.views,
      secondary: t.secondary,
      footer: /* @__PURE__ */ n(ac, { me: d, onProfile: _, onSignOut: m }),
      onHide: p,
      hideButtonRef: h,
      onClose: f
    }
  );
}
const ge = [
  { id: "activity", label: "Activity", icon: In },
  { id: "emails", label: "Emails", icon: we, filter: "emails" },
  { id: "files", label: "Files", icon: fe, filter: "files" },
  { id: "notes", label: "Notes", icon: yn, filter: "notes" },
  { id: "team", label: "Team", icon: be },
  { id: "tasks", label: "Tasks", icon: Ne, filter: "tasks" }
];
function sc(t) {
  const [a, c] = b(null);
  return tn(() => {
    if (!t) return;
    const o = () => c(t.clientWidth);
    o();
    const r = new ResizeObserver(o);
    return r.observe(t), () => r.disconnect();
  }, [t]), a;
}
function kc({
  company: t,
  people: a,
  me: c,
  activity: o,
  breadcrumbs: r = [],
  nav: i,
  workspaces: d,
  workspace: _,
  defaultWorkspace: m,
  onWorkspaceChange: p,
  onCreateWorkspace: h,
  onWorkspaceSettings: f,
  onProfile: k,
  onSignOut: R,
  starred: $,
  defaultStarred: S = !1,
  onStarredChange: We,
  className: Ae
}) {
  const [Ve, H] = b("activity"), [X, ee] = b(L), [Ue, x] = b(!1), [je, F] = b(!1), [ze, qe] = ue(_, m ?? d[0]?.id ?? "", p), [G, Ke] = b(!0), [W, Ye] = b(null), ne = q(null), te = q(null), [Ze, Je] = ue($, S, We), P = sc(W), ae = P === null || P >= 1024, se = P === null || P >= 1280, oe = en(), ce = _e(o, V(X)), re = (u) => H(u), le = { nav: i, workspaces: d, workspace: ze, onWorkspace: qe, onCreateWorkspace: h, onWorkspaceSettings: f, me: c, onProfile: k, onSignOut: R };
  nn(() => {
    ae && x(!1), se && F(!1);
  }, [ae, se]);
  const ie = (u) => {
    Ke(u), requestAnimationFrame(() => (u ? ne : te).current?.focus());
  };
  return /* @__PURE__ */ n(Co, { value: a, children: /* @__PURE__ */ s("div", { ref: Ye, className: l(e.screen, Ae), children: [
    /* @__PURE__ */ n("div", { inert: !G, className: l(e.rail, !G && e.railFolded), children: /* @__PURE__ */ n(pe, { ...le, onHide: () => ie(!1), hideButtonRef: ne }) }),
    /* @__PURE__ */ s("div", { className: e.page, children: [
      /* @__PURE__ */ s("header", { className: e.topbar, children: [
        /* @__PURE__ */ n("button", { type: "button", "aria-label": "Open navigation", "aria-haspopup": "dialog", onClick: () => x(!0), className: l(e.iconButton, e.navOpen), children: /* @__PURE__ */ n(Sn, { "aria-hidden": !0 }) }),
        /* @__PURE__ */ n("button", { ref: te, type: "button", "aria-label": "Show sidebar", onClick: () => ie(!0), className: l(e.iconButton, e.railShow, !G && e.railShowVisible), children: /* @__PURE__ */ n(Mn, { "aria-hidden": !0, className: e.flipRtl }) }),
        /* @__PURE__ */ n("nav", { "aria-label": "Breadcrumb", className: e.crumbs, children: /* @__PURE__ */ s("ol", { className: e.crumbList, children: [
          r.map((u, C) => {
            const E = C === r.length - 1 ? e.hideBelowSm : e.hideBelowMd;
            return /* @__PURE__ */ s("li", { className: l(e.crumbItem, E), children: [
              /* @__PURE__ */ s("a", { href: u.href, className: e.crumb, children: [
                u.icon ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.crumbIcon, children: u.icon }) : null,
                u.label
              ] }),
              /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.crumbSlash, children: "/" })
            ] }, u.href);
          }),
          /* @__PURE__ */ s("li", { className: e.crumbHere, children: [
            /* @__PURE__ */ n(D, { logo: t.logo, name: t.name, className: e.crumbMark }),
            /* @__PURE__ */ n("span", { "aria-current": "page", className: e.crumbName, children: t.name })
          ] })
        ] }) }),
        /* @__PURE__ */ s("div", { className: e.topbarEnd, children: [
          /* @__PURE__ */ n(cc, { name: t.name, on: Ze, onChange: Je }),
          /* @__PURE__ */ n("button", { type: "button", "aria-label": "Show record details", "aria-haspopup": "dialog", onClick: () => F(!0), className: l(e.iconButton, e.detailsOpen), children: /* @__PURE__ */ n(Ln, { "aria-hidden": !0 }) })
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: e.body, children: [
        /* @__PURE__ */ s("main", { "aria-labelledby": oe, className: e.main, children: [
          /* @__PURE__ */ n(oc, { titleId: oe, company: t, onEmails: () => H("emails") }),
          /* @__PURE__ */ s(An, { value: Ve, onValueChange: (u) => H(u), children: [
            /* @__PURE__ */ n("div", { className: e.tabBar, children: /* @__PURE__ */ n(Vn, { "aria-label": `${t.name} record`, className: e.tabList, children: ge.map((u) => {
              const C = u.filter ? Y(o, V([u.filter])) : u.id === "team" ? t.team.length : null;
              return /* @__PURE__ */ s(Un, { value: u.id, className: e.tab, children: [
                /* @__PURE__ */ n(u.icon, { "aria-hidden": !0, className: e.tabIcon }),
                u.label,
                C !== null ? /* @__PURE__ */ n("span", { className: e.count, children: C }) : null
              ] }, u.id);
            }) }) }),
            /* @__PURE__ */ s(A, { value: "activity", className: e.panel, children: [
              /* @__PURE__ */ n(z, { title: "Activity", children: /* @__PURE__ */ n(Do, { groups: o, shown: X, onShown: ee }) }),
              ce.length === 0 ? /* @__PURE__ */ n($o, { onReset: () => ee(L) }) : /* @__PURE__ */ n(he, { groups: ce, company: t, onJump: re })
            ] }),
            ge.filter((u) => u.filter).map((u) => {
              const C = V([u.filter]), E = Y(o, C);
              return /* @__PURE__ */ s(A, { value: u.id, className: e.panel, children: [
                /* @__PURE__ */ n(z, { title: u.label, children: /* @__PURE__ */ n("p", { className: e.sectionMeta, children: E === 1 ? "1 item" : `${E} items` }) }),
                /* @__PURE__ */ n(he, { groups: _e(o, C), company: t, onJump: re })
              ] }, u.id);
            }),
            /* @__PURE__ */ s(A, { value: "team", className: e.panel, children: [
              /* @__PURE__ */ n(z, { title: "Team", children: /* @__PURE__ */ s("p", { className: e.sectionMeta, children: [
                t.team.length,
                " people"
              ] }) }),
              /* @__PURE__ */ n(zo, { team: t.team })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ n("aside", { "aria-label": "Record details", className: e.aside, children: /* @__PURE__ */ n(me, { company: t }) })
      ] })
    ] }),
    /* @__PURE__ */ n(Wn, { side: "left", container: W, open: Ue, onOpenChange: x, children: /* @__PURE__ */ n(pe, { ...le, onClose: () => x(!1) }) }),
    /* @__PURE__ */ n(ec, { side: "right", container: W, open: je, onOpenChange: F, children: /* @__PURE__ */ s(nc, { className: e.detailsSheet, children: [
      /* @__PURE__ */ n(tc, { className: e.srOnly, children: "Record details" }),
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
function oc({ titleId: t, company: a, onEmails: c }) {
  const o = a.strength, r = v(o.with).name, i = v(a.lastEmail.from).name;
  return /* @__PURE__ */ s("div", { className: e.record, children: [
    /* @__PURE__ */ s("div", { className: e.recordId, children: [
      /* @__PURE__ */ n(Mo, { logo: a.logo, name: a.name, className: e.recordLogo }),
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
      /* @__PURE__ */ n(jn, { content: o.basis, children: /* @__PURE__ */ s("button", { type: "button", className: l(e.chip, e.chipStatic), children: [
        /* @__PURE__ */ n($n, { "aria-hidden": !0, className: e.strengthIcon }),
        o.level,
        " with ",
        r
      ] }) }),
      /* @__PURE__ */ s("button", { type: "button", onClick: c, className: l(e.chip, e.chipButton), children: [
        /* @__PURE__ */ n(we, { "aria-hidden": !0, strokeWidth: 1.5 }),
        /* @__PURE__ */ n("span", { className: e.srOnly, children: "Last email from" }),
        i,
        /* @__PURE__ */ n("span", { className: e.chipFaint, children: a.lastEmail.when })
      ] })
    ] })
  ] });
}
function cc({ name: t, on: a, onChange: c }) {
  return /* @__PURE__ */ n("button", { type: "button", "aria-pressed": a, "aria-label": `Star ${t}`, onClick: () => c(!a), className: l(e.iconButton, e.star), children: /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.starIcons, children: [
    /* @__PURE__ */ n(Dn, { className: l(e.swap, e.swapOver, e.starFill, !a && e.swapOut) }),
    /* @__PURE__ */ n(Rn, { className: l(e.swap, a && e.swapOut), strokeWidth: "var(--pui-icon-stroke, 2)" })
  ] }) });
}
export {
  kc as CrmCompany,
  So as CrmFace
};
