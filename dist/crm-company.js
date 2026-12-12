import "./crm-company.css";
import "./pui-foundation.css";
import { jsx as a, jsxs as s, Fragment as f } from "react/jsx-runtime";
import * as N from "react";
import { createContext as Je, useContext as Qe, useState as b, useRef as q, useId as Xe, useEffect as ea, useLayoutEffect as aa } from "react";
import { SlidersHorizontal as na, Check as ta, ChevronDown as sa, ChevronsDownUp as oa, ChevronsUpDown as ca, ArrowRight as ra, List as la, FileText as ia, Folder as fe, SquareCheck as Ne, Square as da, CalendarCheck as _a, X as ua, Globe as ha, ArrowUpRight as ma, Tag as pa, MapPin as ga, Users as be, CircleDollarSign as de, Calendar as fa, User as ze, Zap as Na, MoreVertical as ba, Moon as za, LogOut as wa, Settings as va, Menu as ka, PanelLeftOpen as Ca, PanelRight as Ta, Activity as Sa, Mail as we, StickyNote as Ma, Star as La } from "@keyline-icons/react";
import { Flag as ve, SquareCheck as ke, Folder as Ce, StickyNote as Te, Mail as Se, CalendarDays as Me, ListPlus as Ia, MessageSquare as ya, Clock as Ra, CircleQuestion as Ba, CircleCheck as Oa, List as xa, Star as Fa, Zap as Pa } from "@keyline-icons/react/fill";
import { u as _e } from "./chunks/use-controllable-DzgEVa4i.js";
import "@ui-sdk/core";
import { Collapsible as L } from "@base-ui/react/collapsible";
import "lucide-react";
/* empty css                               */
import { M as Le, a as Ie, b as ye, c as Re, d as Be, e as K, N as Ea, f as Da, g as $a } from "./chunks/nav-sidebar-BjDozEF7.js";
import { Tabs as Ha, TabsList as Ga, TabsTrigger as Wa, TabsContent as W } from "./tabs.js";
import { Tooltip as Aa } from "./tooltip.js";
import { Popover as R } from "@base-ui/react/popover";
import { Drawer as S } from "@base-ui/react/drawer";
const J = [
  { id: "events", label: "Meetings", kinds: ["event"] },
  { id: "emails", label: "Emails", kinds: ["email"] },
  { id: "notes", label: "Notes and comments", kinds: ["note", "comment"] },
  { id: "files", label: "Files", kinds: ["file"] },
  { id: "tasks", label: "Tasks", kinds: ["task"] },
  { id: "changes", label: "Record changes", kinds: ["list", "stage"] }
], A = (n) => J.filter((t) => n.includes(t.id)).flatMap((t) => t.kinds), Y = (n, t) => n.reduce((c, o) => c + o.items.filter((r) => t.includes(r.kind)).length, 0), ue = (n, t) => n.map((c) => ({ ...c, items: c.items.filter((o) => t.includes(o.kind)) })).filter((c) => c.items.length > 0), Va = (n) => n.split(" ").map((t) => t[0]).join("").slice(0, 2), Ua = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }), ja = "_screen_11az2_4", qa = "_srOnly_11az2_70", Ka = "_truncate_11az2_80", Ya = "_crumbName_11az2_81", Za = "_recordName_11az2_82", Ja = "_recordMeta_11az2_83", Qa = "_eventTitle_11az2_84", Xa = "_noteTitle_11az2_85", en = "_guestName_11az2_86", an = "_guestRole_11az2_87", nn = "_dealName_11az2_88", tn = "_detailListName_11az2_89", sn = "_filterLabel_11az2_90", on = "_teamName_11az2_91", cn = "_teamRole_11az2_92", rn = "_accountName_11az2_93", ln = "_accountEmail_11az2_94", dn = "_nums_11az2_100", _n = "_grow_11az2_104", un = "_strong_11az2_108", hn = "_flipRtl_11az2_113", mn = "_hidden0_11az2_117", pn = "_iconButton_11az2_124", gn = "_outline_11az2_124", fn = "_crumb_11az2_81", Nn = "_token_11az2_124", bn = "_chip_11az2_124", zn = "_groupHead_11az2_124", wn = "_showMoreButton_11az2_124", vn = "_guestsTrigger_11az2_124", kn = "_domain_11az2_124", Cn = "_deal_11az2_88", Tn = "_detailList_11az2_89", Sn = "_teamEmail_11az2_124", Mn = "_chipButton_11az2_129", Ln = "_chipFaint_11az2_208", In = "_pill_11az2_213", yn = "_pillInfo_11az2_235", Rn = "_pillWarning_11az2_240", Bn = "_count_11az2_246", On = "_countOn_11az2_261", xn = "_tab_11az2_262", Fn = "_tokenButton_11az2_291", Pn = "_card_11az2_296", En = "_popup_11az2_306", Dn = "_fold_11az2_333", $n = "_foldInner_11az2_348", Hn = "_swap_11az2_356", Gn = "_swapOver_11az2_360", Wn = "_swapOut_11az2_364", An = "_sectionHead_11az2_371", Vn = "_sectionTitle_11az2_379", Un = "_sectionMeta_11az2_386", jn = "_logo_11az2_395", qn = "_workspaceMark_11az2_396", Kn = "_logoInitial_11az2_407", Yn = "_companyLogo_11az2_414", Zn = "_companyLogoMark_11az2_423", Jn = "_workspaceMarkGlyph_11az2_429", Qn = "_face_11az2_436", Xn = "_face16_11az2_450", et = "_face28_11az2_455", at = "_face32_11az2_461", nt = "_face36_11az2_467", tt = "_faceRinged_11az2_473", st = "_facesRest_11az2_474", ot = "_faces_11az2_474", ct = "_facesSlot_11az2_487", rt = "_signal_11az2_506", lt = "_signalBars_11az2_510", it = "_signalBar_11az2_510", dt = "_signalBarLit_11az2_523", _t = "_rail_11az2_531", ut = "_railFolded_11az2_543", ht = "_page_11az2_551", mt = "_topbar_11az2_561", pt = "_navOpen_11az2_571", gt = "_railShow_11az2_572", ft = "_crumbs_11az2_580", Nt = "_crumbList_11az2_585", bt = "_crumbItem_11az2_606", zt = "_crumbHere_11az2_607", wt = "_crumbIcon_11az2_614", vt = "_crumbSlash_11az2_625", kt = "_crumbMark_11az2_629", Ct = "_topbarEnd_11az2_643", Tt = "_star_11az2_651", St = "_starIcons_11az2_655", Mt = "_starFill_11az2_663", Lt = "_body_11az2_667", It = "_main_11az2_673", yt = "_aside_11az2_679", Rt = "_record_11az2_82", Bt = "_recordId_11az2_696", Ot = "_recordLogo_11az2_704", xt = "_recordText_11az2_710", Ft = "_recordChips_11az2_727", Pt = "_chipStatic_11az2_734", Et = "_strengthIcon_11az2_738", Dt = "_tabBar_11az2_744", $t = "_tabList_11az2_753", Ht = "_tabIcon_11az2_761", Gt = "_panel_11az2_1", Wt = "_detailsSheet_11az2_780", At = "_menuSeparator_11az2_790", Vt = "_menuItem_11az2_797", Ut = "_filterItem_11az2_798", jt = "_filterReset_11az2_799", qt = "_account_11az2_93", Kt = "_accountText_11az2_837", Yt = "_accountTrigger_11az2_855", Zt = "_accountMenu_11az2_859", Jt = "_switchTrack_11az2_864", Qt = "_switchKnob_11az2_879", Xt = "_tile_11az2_896", es = "_actor_11az2_913", as = "_filtersMenu_11az2_921", ns = "_filterBox_11az2_925", ts = "_filterCheck_11az2_941", ss = "_filterGlyph_11az2_953", os = "_filterCount_11az2_964", cs = "_empty_11az2_970", rs = "_emptyTitle_11az2_978", ls = "_emptyText_11az2_984", is = "_emptyButton_11az2_990", ds = "_year_11az2_995", _s = "_groupCount_11az2_1017", us = "_groupLine_11az2_1029", hs = "_groupLineUpcoming_11az2_1035", ms = "_groupChevron_11az2_1039", ps = "_showMore_11az2_124", gs = "_showMoreGutter_11az2_1058", fs = "_showMoreIcons_11az2_1078", Ns = "_showMoreLabels_11az2_1091", bs = "_showMoreLabel_11az2_1091", zs = "_row_11az2_1105", ws = "_rowRail_11az2_1112", vs = "_rowBody_11az2_1122", ks = "_rowLine_11az2_1127", Cs = "_sentence_11az2_1133", Ts = "_when_11az2_1146", Ss = "_stageDot_11az2_1151", Ms = "_tokenDone_11az2_1157", Ls = "_taskDoneIcon_11az2_1163", Is = "_tokenMark_11az2_1167", ys = "_arrow_11az2_1176", Rs = "_eventCard_11az2_1182", Bs = "_eventInner_11az2_1187", Os = "_eventText_11az2_1195", xs = "_eventTime_11az2_1208", Fs = "_commentCard_11az2_1215", Ps = "_noteText_11az2_1229", Es = "_noteReplies_11az2_1240", Ds = "_guests_11az2_124", $s = "_guestsHead_11az2_1272", Hs = "_guestsTitle_11az2_1276", Gs = "_guestsTally_11az2_1283", Ws = "_guest_11az2_86", As = "_guestText_11az2_1299", Vs = "_rsvp_11az2_1317", Us = "_rsvpIcon_11az2_1326", js = "_rsvpYes_11az2_1331", qs = "_rsvpMaybe_11az2_1335", Ks = "_rsvpPending_11az2_1339", Ys = "_details_11az2_780", Zs = "_detailsHead_11az2_1350", Js = "_detailsTitle_11az2_1359", Qs = "_detailsClose_11az2_1365", Xs = "_facts_11az2_1369", eo = "_fact_11az2_1369", ao = "_factLabel_11az2_1382", no = "_factIcon_11az2_1391", to = "_factValue_11az2_1397", so = "_owner_11az2_1421", oo = "_detailsSection_11az2_1427", co = "_about_11az2_1432", ro = "_dealIcon_11az2_1455", lo = "_dealText_11az2_1472", io = "_dealSub_11az2_1485", _o = "_detailLists_11az2_1493", uo = "_detailListIcon_11az2_1507", ho = "_team_11az2_91", mo = "_teamRow_11az2_1523", po = "_teamText_11az2_1530", go = "_teamSignal_11az2_1554", fo = "_hideBelowSm_11az2_1587", No = "_eventFaces_11az2_1588", bo = "_hideBelowMd_11az2_1594", zo = "_railShowVisible_11az2_1623", wo = "_detailsOpen_11az2_1629", e = {
  screen: ja,
  srOnly: qa,
  truncate: Ka,
  crumbName: Ya,
  recordName: Za,
  recordMeta: Ja,
  eventTitle: Qa,
  noteTitle: Xa,
  guestName: en,
  guestRole: an,
  dealName: nn,
  detailListName: tn,
  filterLabel: sn,
  teamName: on,
  teamRole: cn,
  accountName: rn,
  accountEmail: ln,
  nums: dn,
  grow: _n,
  strong: un,
  flipRtl: hn,
  hidden0: mn,
  iconButton: pn,
  outline: gn,
  crumb: fn,
  token: Nn,
  chip: bn,
  groupHead: zn,
  showMoreButton: wn,
  guestsTrigger: vn,
  domain: kn,
  deal: Cn,
  detailList: Tn,
  teamEmail: Sn,
  chipButton: Mn,
  chipFaint: Ln,
  pill: In,
  pillInfo: yn,
  pillWarning: Rn,
  count: Bn,
  countOn: On,
  tab: xn,
  tokenButton: Fn,
  card: Pn,
  popup: En,
  fold: Dn,
  foldInner: $n,
  swap: Hn,
  swapOver: Gn,
  swapOut: Wn,
  sectionHead: An,
  sectionTitle: Vn,
  sectionMeta: Un,
  logo: jn,
  workspaceMark: qn,
  logoInitial: Kn,
  companyLogo: Yn,
  companyLogoMark: Zn,
  workspaceMarkGlyph: Jn,
  face: Qn,
  face16: Xn,
  face28: et,
  face32: at,
  face36: nt,
  faceRinged: tt,
  facesRest: st,
  faces: ot,
  facesSlot: ct,
  signal: rt,
  signalBars: lt,
  signalBar: it,
  signalBarLit: dt,
  rail: _t,
  railFolded: ut,
  page: ht,
  topbar: mt,
  navOpen: pt,
  railShow: gt,
  crumbs: ft,
  crumbList: Nt,
  crumbItem: bt,
  crumbHere: zt,
  crumbIcon: wt,
  crumbSlash: vt,
  crumbMark: kt,
  topbarEnd: Ct,
  star: Tt,
  starIcons: St,
  starFill: Mt,
  body: Lt,
  main: It,
  aside: yt,
  record: Rt,
  recordId: Bt,
  recordLogo: Ot,
  recordText: xt,
  recordChips: Ft,
  chipStatic: Pt,
  strengthIcon: Et,
  tabBar: Dt,
  tabList: $t,
  tabIcon: Ht,
  panel: Gt,
  detailsSheet: Wt,
  menuSeparator: At,
  menuItem: Vt,
  filterItem: Ut,
  filterReset: jt,
  account: qt,
  accountText: Kt,
  accountTrigger: Yt,
  accountMenu: Zt,
  switchTrack: Jt,
  switchKnob: Qt,
  tile: Xt,
  actor: es,
  filtersMenu: as,
  filterBox: ns,
  filterCheck: ts,
  filterGlyph: ss,
  filterCount: os,
  empty: cs,
  emptyTitle: rs,
  emptyText: ls,
  emptyButton: is,
  year: ds,
  groupCount: _s,
  groupLine: us,
  groupLineUpcoming: hs,
  groupChevron: ms,
  showMore: ps,
  showMoreGutter: gs,
  showMoreIcons: fs,
  showMoreLabels: Ns,
  showMoreLabel: bs,
  row: zs,
  rowRail: ws,
  rowBody: vs,
  rowLine: ks,
  sentence: Cs,
  when: Ts,
  stageDot: Ss,
  tokenDone: Ms,
  taskDoneIcon: Ls,
  tokenMark: Is,
  arrow: ys,
  eventCard: Rs,
  eventInner: Bs,
  eventText: Os,
  eventTime: xs,
  commentCard: Fs,
  noteText: Ps,
  noteReplies: Es,
  guests: Ds,
  guestsHead: $s,
  guestsTitle: Hs,
  guestsTally: Gs,
  guest: Ws,
  guestText: As,
  rsvp: Vs,
  rsvpIcon: Us,
  rsvpYes: js,
  rsvpMaybe: qs,
  rsvpPending: Ks,
  details: Ys,
  detailsHead: Zs,
  detailsTitle: Js,
  detailsClose: Qs,
  facts: Xs,
  fact: eo,
  factLabel: ao,
  factIcon: no,
  factValue: to,
  owner: so,
  detailsSection: oo,
  about: co,
  dealIcon: ro,
  dealText: lo,
  dealSub: io,
  detailLists: _o,
  detailListIcon: uo,
  team: ho,
  teamRow: mo,
  teamText: po,
  teamSignal: go,
  hideBelowSm: fo,
  eventFaces: No,
  hideBelowMd: bo,
  railShowVisible: zo,
  detailsOpen: wo
}, l = (...n) => n.filter(Boolean).join(" "), Oe = Je({}), vo = Oe.Provider;
function z(n) {
  return Qe(Oe)[n] ?? { name: n, role: "", email: "" };
}
const ko = { 16: e.face16, 20: void 0, 28: e.face28, 32: e.face32, 36: e.face36 };
function Co({ name: n, size: t = 20, one: c, className: o }) {
  return /* @__PURE__ */ a("span", { "aria-hidden": !0, className: l(e.face, ko[t], o), children: c ? n[0] : Va(n) });
}
function I({ id: n, ...t }) {
  return /* @__PURE__ */ a(Co, { name: z(n).name, ...t });
}
function xe({ ids: n, max: t = 4 }) {
  const c = n.length - t;
  return /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.faces, children: [
    n.slice(0, t).map((o, r) => /* @__PURE__ */ a("span", { className: e.facesSlot, style: { zIndex: t - r }, children: /* @__PURE__ */ a(I, { id: o, one: !0, className: e.faceRinged }) }, o)),
    c > 0 ? /* @__PURE__ */ a("span", { className: e.facesRest, children: c }) : null
  ] });
}
function P({ logo: n, name: t, className: c }) {
  return /* @__PURE__ */ a("span", { "aria-hidden": !0, className: l(e.logo, c), children: n ?? /* @__PURE__ */ a("span", { className: e.logoInitial, children: t[0] }) });
}
function To({ logo: n, name: t, className: c }) {
  return /* @__PURE__ */ a("span", { "aria-hidden": !0, className: l(e.companyLogo, c), children: /* @__PURE__ */ a(P, { logo: n, name: t, className: e.companyLogoMark }) });
}
function So({ workspace: n, className: t }) {
  return /* @__PURE__ */ a("span", { "aria-hidden": !0, className: l(e.workspaceMark, t), style: n.tile, children: /* @__PURE__ */ a(P, { logo: n.logo, name: n.name, className: e.workspaceMarkGlyph }) });
}
const Mo = { "Very strong": 4, Strong: 3, Good: 2, Weak: 1 };
function Fe({ level: n }) {
  return /* @__PURE__ */ s("span", { className: l(e.chip, e.signal), children: [
    /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.signalBars, children: [0, 1, 2, 3].map((t) => /* @__PURE__ */ a("span", { className: l(e.signalBar, t < Mo[n] && e.signalBarLit), style: { height: `${4 + t * 2}px` } }, t)) }),
    n
  ] });
}
const Q = N.createContext({ present: !1 });
function Lo(n, t, c, o) {
  const [r, i] = N.useState(t ?? !1), d = n ?? r, [u, m] = N.useState(d);
  return d && !u && m(!0), {
    open: d,
    present: u,
    onOpenChange(p, h) {
      c?.(p, h), h.isCanceled || i(p);
    },
    onOpenChangeComplete(p) {
      p || m(!1), o?.(p);
    }
  };
}
function Io({ when: n, children: t }) {
  const [c, o] = N.useState(null), r = !!c?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return /* @__PURE__ */ s(f, { children: [
    n && /* @__PURE__ */ a("span", { ref: o, style: { position: "fixed", zIndex: 50 } }),
    t(n ? r ? void 0 : c : null)
  ] });
}
function yo({ container: n, open: t, defaultOpen: c, onOpenChange: o, onOpenChangeComplete: r, ...i }) {
  const d = Lo(t, c, o, r), u = N.useId();
  return /* @__PURE__ */ a(Q.Provider, { value: { present: d.present, container: n, triggerId: u }, children: /* @__PURE__ */ a(R.Root, { ...i, open: d.open, onOpenChange: d.onOpenChange, onOpenChangeComplete: d.onOpenChangeComplete }) });
}
function Ro(n) {
  const { triggerId: t } = N.useContext(Q);
  return /* @__PURE__ */ a(R.Trigger, { "data-slot": "popover-trigger", id: t, render: (c, o) => /* @__PURE__ */ a("button", { ...c, "data-open": o.open ? "" : void 0, "data-closed": o.open ? void 0 : "" }), ...n });
}
function Bo({ side: n = "bottom", align: t = "center", sideOffset: c = 4, alignOffset: o, collisionPadding: r = 8, arrowPadding: i, anchor: d, container: u, keepMounted: m, ...p }) {
  const h = N.useContext(Q), g = u ?? h.container;
  return /* @__PURE__ */ a(Io, { when: !g && (h.present || !!m), children: (C) => /* @__PURE__ */ a(R.Portal, { container: g ?? C, keepMounted: m, children: /* @__PURE__ */ a(
    R.Positioner,
    {
      side: n === "start" ? "inline-start" : n === "end" ? "inline-end" : n,
      align: t,
      sideOffset: c,
      alignOffset: o,
      collisionPadding: r,
      arrowPadding: i,
      anchor: d,
      positionMethod: "fixed",
      style: { zIndex: 50 },
      children: /* @__PURE__ */ a(R.Popup, { "data-slot": "popover-content", "aria-labelledby": h.triggerId, ...p })
    }
  ) }) });
}
const Oo = {
  event: { icon: Me, tone: "amber" },
  task: { icon: ke, tone: "green" },
  email: { icon: Se, tone: "violet" },
  note: { icon: Te, tone: "teal" },
  comment: { icon: ya, tone: "sky" },
  file: { icon: Ce, tone: "sky" },
  list: { icon: Ia, tone: "sky" },
  stage: { icon: ve, tone: "sky" }
}, xo = { events: Me, emails: Se, notes: Te, files: Ce, tasks: ke, changes: ve };
function Fo({ kind: n }) {
  const { icon: t, tone: c } = Oo[n];
  return /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.tile, style: { "--t": `var(--pui-tone-${c})` }, children: /* @__PURE__ */ a(t, {}) });
}
function k({ id: n }) {
  return /* @__PURE__ */ s("span", { className: e.actor, children: [
    /* @__PURE__ */ a(I, { id: n }),
    z(n).name
  ] });
}
function V({ href: n, children: t }) {
  return n ? /* @__PURE__ */ a("a", { href: n, className: e.token, children: t }) : /* @__PURE__ */ a("span", { className: e.token, children: t });
}
const M = J.map((n) => n.id);
function Po({ groups: n, shown: t, onShown: c }) {
  const o = t.length < M.length;
  return /* @__PURE__ */ s(Le, { children: [
    /* @__PURE__ */ s(Ie, { "aria-label": o ? `Filters, ${t.length} of ${M.length} types shown` : "Filters", className: e.outline, children: [
      /* @__PURE__ */ a(na, { "aria-hidden": !0 }),
      "Filters",
      o ? /* @__PURE__ */ a("span", { className: l(e.count, e.countOn), children: t.length }) : null
    ] }),
    /* @__PURE__ */ s(ye, { align: "end", sideOffset: 6, className: l(e.popup, e.filtersMenu), children: [
      J.map((r) => {
        const i = xo[r.id];
        return /* @__PURE__ */ s(
          Re,
          {
            checked: t.includes(r.id),
            onCheckedChange: (d) => c(d ? M.filter((u) => u === r.id || t.includes(u)) : t.filter((u) => u !== r.id)),
            className: e.filterItem,
            children: [
              /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.filterBox, children: /* @__PURE__ */ a(ta, { className: e.filterCheck, strokeWidth: 3 }) }),
              /* @__PURE__ */ a(i, { "aria-hidden": !0, className: e.filterGlyph }),
              /* @__PURE__ */ a("span", { className: e.filterLabel, children: r.label }),
              /* @__PURE__ */ a("span", { className: e.filterCount, children: Y(n, r.kinds) })
            ]
          },
          r.id
        );
      }),
      /* @__PURE__ */ a(Be, { className: e.menuSeparator }),
      /* @__PURE__ */ a(K, { disabled: !o, onSelect: () => c(M), className: e.filterReset, children: "Show everything" })
    ] })
  ] });
}
function Eo({ onReset: n }) {
  return /* @__PURE__ */ s("div", { className: e.empty, children: [
    /* @__PURE__ */ a("p", { className: e.emptyTitle, children: "Nothing matches these filters" }),
    /* @__PURE__ */ a("p", { className: e.emptyText, children: "Turn a type back on, or show everything on the record." }),
    /* @__PURE__ */ a("button", { type: "button", onClick: n, className: l(e.outline, e.emptyButton), children: "Show everything" })
  ] });
}
function he({ groups: n, company: t, onJump: c }) {
  return /* @__PURE__ */ a("div", { children: n.map((o, r) => {
    const i = o.year && o.year !== n[r - 1]?.year ? o.year : null;
    return /* @__PURE__ */ s("div", { children: [
      i ? /* @__PURE__ */ a("p", { className: e.year, children: i }) : null,
      /* @__PURE__ */ a(Do, { group: o, company: t, onJump: c })
    ] }, o.id);
  }) });
}
function Do({ group: n, company: t, onJump: c }) {
  const [o, ...r] = n.items, i = n.upcoming ? [o] : n.items, d = n.upcoming ? r : [];
  return /* @__PURE__ */ s(L.Root, { defaultOpen: !0, children: [
    /* @__PURE__ */ s(L.Trigger, { className: e.groupHead, children: [
      /* @__PURE__ */ a("span", { className: l(e.pill, n.upcoming && e.pillWarning), children: n.label }),
      /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.groupCount, children: n.items.length }),
      /* @__PURE__ */ a("span", { "aria-hidden": !0, className: l(e.groupLine, n.upcoming && e.groupLineUpcoming) }),
      /* @__PURE__ */ a(sa, { "aria-hidden": !0, className: e.groupChevron })
    ] }),
    /* @__PURE__ */ a(L.Panel, { className: e.fold, children: /* @__PURE__ */ s("div", { className: e.foldInner, children: [
      /* @__PURE__ */ a("ol", { children: i.map((u, m) => /* @__PURE__ */ a(Pe, { item: u, rail: m < i.length - 1 || d.length > 0, company: t, onJump: c }, u.id)) }),
      d.length > 0 ? /* @__PURE__ */ a($o, { items: d, company: t, onJump: c }) : null
    ] }) })
  ] });
}
function $o({ items: n, company: t, onJump: c }) {
  const [o, r] = b(!1), i = `${n.length} upcoming ${n.length === 1 ? "activity" : "activities"}`;
  return /* @__PURE__ */ s(L.Root, { open: o, onOpenChange: r, children: [
    /* @__PURE__ */ a(L.Panel, { className: e.fold, children: /* @__PURE__ */ a("ol", { className: e.foldInner, children: n.map((d) => /* @__PURE__ */ a(Pe, { item: d, rail: !0, company: t, onJump: c }, d.id)) }) }),
    /* @__PURE__ */ s("div", { className: e.showMore, children: [
      /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.showMoreGutter }),
      /* @__PURE__ */ s(L.Trigger, { className: e.showMoreButton, children: [
        /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.showMoreIcons, children: [
          /* @__PURE__ */ a(oa, { className: l(e.swap, e.swapOver, !o && e.swapOut) }),
          /* @__PURE__ */ a(ca, { className: l(e.swap, o && e.swapOut) })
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
function Pe({ item: n, rail: t, company: c, onJump: o }) {
  return /* @__PURE__ */ s("li", { className: l(e.row, t && e.rowRail), children: [
    /* @__PURE__ */ a(Fo, { kind: n.kind }),
    /* @__PURE__ */ s("div", { className: e.rowBody, children: [
      /* @__PURE__ */ s("div", { className: e.rowLine, children: [
        /* @__PURE__ */ a("div", { className: e.sentence, children: /* @__PURE__ */ a(Go, { item: n, company: c, onJump: o }) }),
        /* @__PURE__ */ a("time", { dateTime: n.at, className: l(e.chip, e.when), children: n.when })
      ] }),
      /* @__PURE__ */ a(Wo, { item: n })
    ] })
  ] });
}
const Ho = { Proposal: "violet", Negotiation: "amber", Won: "green" };
function Z({ stage: n }) {
  return /* @__PURE__ */ s("span", { className: e.token, children: [
    /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.stageDot, style: { background: `var(--pui-tone-${Ho[n]})` } }),
    n
  ] });
}
function Go({ item: n, company: t, onJump: c }) {
  switch (n.kind) {
    case "event": {
      const o = n.guests.length;
      return /* @__PURE__ */ s(f, { children: [
        /* @__PURE__ */ a(Ao, { item: n }),
        n.status === "Scheduled" ? `${o === 1 ? "is" : "are"} invited to a meeting` : "met"
      ] });
    }
    case "task":
      return /* @__PURE__ */ s(f, { children: [
        /* @__PURE__ */ a(k, { id: n.actor }),
        n.done ? "completed a task" : "has a task",
        /* @__PURE__ */ s("span", { className: l(e.token, n.done && e.tokenDone), children: [
          n.done ? /* @__PURE__ */ a(Ne, { "aria-hidden": !0, className: e.taskDoneIcon }) : /* @__PURE__ */ a(da, { "aria-hidden": !0 }),
          /* @__PURE__ */ a("span", { className: e.truncate, children: n.title })
        ] })
      ] });
    case "file":
      return /* @__PURE__ */ s(f, { children: [
        /* @__PURE__ */ a(k, { id: n.actor }),
        "added",
        /* @__PURE__ */ s(V, { href: n.href, children: [
          /* @__PURE__ */ a(ia, { "aria-hidden": !0 }),
          /* @__PURE__ */ a("span", { className: e.truncate, children: n.file })
        ] }),
        "to",
        /* @__PURE__ */ s("button", { type: "button", onClick: () => c("files"), className: l(e.token, e.tokenButton), children: [
          /* @__PURE__ */ a(fe, { "aria-hidden": !0 }),
          "Files"
        ] })
      ] });
    case "list":
      return /* @__PURE__ */ s(f, { children: [
        /* @__PURE__ */ a(k, { id: n.actor }),
        "added",
        /* @__PURE__ */ s(V, { href: t.href, children: [
          /* @__PURE__ */ a(P, { logo: t.logo, name: t.name, className: e.tokenMark }),
          t.name
        ] }),
        "to",
        /* @__PURE__ */ s(V, { href: n.href, children: [
          /* @__PURE__ */ a(la, { "aria-hidden": !0 }),
          n.list
        ] })
      ] });
    case "comment":
      return /* @__PURE__ */ s(f, { children: [
        /* @__PURE__ */ a(k, { id: n.actor }),
        "left a comment"
      ] });
    case "note":
      return /* @__PURE__ */ s(f, { children: [
        /* @__PURE__ */ a(k, { id: n.actor }),
        "added a note"
      ] });
    case "email":
      return /* @__PURE__ */ s(f, { children: [
        /* @__PURE__ */ a(k, { id: n.actor }),
        "sent an email"
      ] });
    case "stage":
      return /* @__PURE__ */ s(f, { children: [
        /* @__PURE__ */ a(k, { id: n.actor }),
        "moved",
        /* @__PURE__ */ a("span", { className: e.strong, children: n.deal }),
        "from",
        /* @__PURE__ */ a(Z, { stage: n.from }),
        /* @__PURE__ */ a(ra, { "aria-hidden": !0, className: l(e.arrow, e.flipRtl) }),
        /* @__PURE__ */ a("span", { className: e.srOnly, children: "to" }),
        /* @__PURE__ */ a(Z, { stage: n.to })
      ] });
  }
}
function Wo({ item: n }) {
  return n.kind === "event" ? /* @__PURE__ */ a("div", { className: l(e.card, e.eventCard), children: /* @__PURE__ */ s("div", { className: e.eventInner, children: [
    /* @__PURE__ */ s("div", { className: e.eventText, children: [
      /* @__PURE__ */ s("span", { className: l(e.pill, n.status === "Scheduled" && e.pillInfo), children: [
        /* @__PURE__ */ a(_a, { "aria-hidden": !0, strokeWidth: 1.5 }),
        n.status
      ] }),
      /* @__PURE__ */ a("p", { dir: "auto", className: e.eventTitle, children: n.title }),
      /* @__PURE__ */ a("p", { dir: "ltr", className: e.eventTime, children: n.time })
    ] }),
    /* @__PURE__ */ a("span", { className: e.eventFaces, children: /* @__PURE__ */ a(xe, { ids: n.guests.map((t) => t.id), max: 4 }) })
  ] }) }) : n.kind === "comment" ? /* @__PURE__ */ a("p", { dir: "auto", className: l(e.card, e.commentCard), children: n.text }) : n.kind === "note" || n.kind === "email" ? /* @__PURE__ */ s("div", { className: e.card, children: [
    /* @__PURE__ */ a("p", { dir: "auto", className: e.noteTitle, children: n.kind === "note" ? n.title : n.subject }),
    /* @__PURE__ */ a("p", { dir: "auto", className: e.noteText, children: n.kind === "note" ? n.text : n.snippet }),
    n.kind === "email" && n.replies ? /* @__PURE__ */ s("p", { className: e.noteReplies, children: [
      n.replies,
      " messages in thread"
    ] }) : null
  ] }) : null;
}
const Ee = {
  yes: { label: "Going", icon: Oa, className: e.rsvpYes },
  maybe: { label: "Maybe", icon: Ba, className: e.rsvpMaybe },
  pending: { label: "Awaiting", icon: Ra, className: e.rsvpPending }
};
function Ao({ item: n }) {
  const t = n.guests.length, c = ["yes", "maybe", "pending"].map((o) => [o, n.guests.filter((r) => r.rsvp === o).length]).filter(([, o]) => o > 0).map(([o, r]) => `${r} ${Ee[o].label.toLowerCase()}`).join(" · ");
  return /* @__PURE__ */ s(yo, { children: [
    /* @__PURE__ */ s(Ro, { className: e.guestsTrigger, children: [
      /* @__PURE__ */ a(xe, { ids: n.guests.map((o) => o.id) }),
      t === 1 ? "1 person" : `${t} people`
    ] }),
    /* @__PURE__ */ s(Bo, { align: "start", sideOffset: 6, "aria-label": `Guests for ${n.title}`, className: l(e.popup, e.guests), children: [
      /* @__PURE__ */ s("div", { className: e.guestsHead, children: [
        /* @__PURE__ */ a("p", { className: e.guestsTitle, children: n.title }),
        /* @__PURE__ */ a("p", { className: e.guestsTally, children: c })
      ] }),
      /* @__PURE__ */ a("ul", { children: n.guests.map((o) => /* @__PURE__ */ a(Vo, { id: o.id, rsvp: o.rsvp }, o.id)) })
    ] })
  ] });
}
function Vo({ id: n, rsvp: t }) {
  const c = z(n), o = Ee[t];
  return /* @__PURE__ */ s("li", { className: e.guest, children: [
    /* @__PURE__ */ a(I, { id: n, size: 28 }),
    /* @__PURE__ */ s("div", { className: e.guestText, children: [
      /* @__PURE__ */ a("p", { className: e.guestName, children: c.name }),
      /* @__PURE__ */ a("p", { className: e.guestRole, children: c.role })
    ] }),
    /* @__PURE__ */ s("span", { className: e.rsvp, children: [
      /* @__PURE__ */ a(o.icon, { "aria-hidden": !0, className: l(e.rsvpIcon, o.className) }),
      o.label
    ] })
  ] });
}
function w({ icon: n, label: t, children: c }) {
  return /* @__PURE__ */ s("div", { className: e.fact, children: [
    /* @__PURE__ */ s("dt", { className: e.factLabel, children: [
      /* @__PURE__ */ a(n, { "aria-hidden": !0, className: e.factIcon, strokeWidth: 1.75 }),
      t
    ] }),
    /* @__PURE__ */ a("dd", { className: e.factValue, children: c })
  ] });
}
function U({ title: n, children: t, aside: c }) {
  return /* @__PURE__ */ s("section", { "aria-label": n, className: e.detailsSection, children: [
    /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
      /* @__PURE__ */ a("h3", { className: e.sectionTitle, children: n }),
      c
    ] }),
    t
  ] });
}
function me({ company: n, onClose: t }) {
  const c = z(n.owner);
  return /* @__PURE__ */ s("div", { className: e.details, children: [
    /* @__PURE__ */ s("div", { className: e.detailsHead, children: [
      /* @__PURE__ */ a("h2", { className: e.detailsTitle, children: "Record details" }),
      t ? /* @__PURE__ */ a("button", { type: "button", "aria-label": "Close details", onClick: t, className: l(e.iconButton, e.detailsClose), children: /* @__PURE__ */ a(ua, { "aria-hidden": !0 }) }) : null
    ] }),
    /* @__PURE__ */ s("dl", { className: e.facts, children: [
      /* @__PURE__ */ a(w, { icon: ha, label: "Domain", children: /* @__PURE__ */ s("a", { href: `https://${n.domain}`, target: "_blank", rel: "noreferrer", className: e.domain, children: [
        n.domain,
        /* @__PURE__ */ a(ma, { "aria-hidden": !0, className: l(e.arrow, e.flipRtl) })
      ] }) }),
      /* @__PURE__ */ a(w, { icon: pa, label: "Categories", children: n.categories.map((o) => /* @__PURE__ */ a("span", { className: e.chip, children: o }, o)) }),
      /* @__PURE__ */ a(w, { icon: ga, label: "Location", children: n.location }),
      /* @__PURE__ */ a(w, { icon: be, label: "Employees", children: /* @__PURE__ */ a("span", { className: e.nums, children: n.employees }) }),
      /* @__PURE__ */ a(w, { icon: de, label: "Est. ARR", children: /* @__PURE__ */ a("span", { className: e.nums, children: n.arr }) }),
      /* @__PURE__ */ a(w, { icon: fa, label: "Founded", children: /* @__PURE__ */ a("span", { className: e.nums, children: n.founded }) }),
      /* @__PURE__ */ a(w, { icon: ze, label: "Owner", children: /* @__PURE__ */ s("span", { className: e.owner, children: [
        /* @__PURE__ */ a(I, { id: n.owner }),
        c.name
      ] }) }),
      /* @__PURE__ */ a(w, { icon: Na, label: "Connection", children: /* @__PURE__ */ a(Fe, { level: n.strength.level }) })
    ] }),
    /* @__PURE__ */ a(U, { title: "About", children: /* @__PURE__ */ a("p", { dir: "auto", className: e.about, children: n.about }) }),
    /* @__PURE__ */ a(U, { title: "Deal", aside: /* @__PURE__ */ s("span", { className: e.sectionMeta, children: [
      "Closed ",
      n.deal.closed
    ] }), children: /* @__PURE__ */ s("a", { href: n.deal.href, className: e.deal, children: [
      /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.dealIcon, children: /* @__PURE__ */ a(de, {}) }),
      /* @__PURE__ */ s("span", { className: e.dealText, children: [
        /* @__PURE__ */ a("span", { className: e.dealName, children: n.deal.name }),
        /* @__PURE__ */ s("span", { className: e.dealSub, children: [
          Ua(n.deal.value),
          " · ",
          n.deal.seats,
          " seats"
        ] })
      ] }),
      /* @__PURE__ */ a(Z, { stage: n.deal.stage })
    ] }) }),
    /* @__PURE__ */ a(U, { title: "Lists", children: /* @__PURE__ */ a("ul", { className: e.detailLists, children: n.lists.map((o) => /* @__PURE__ */ a("li", { children: /* @__PURE__ */ s("a", { href: o.href, className: e.detailList, children: [
      /* @__PURE__ */ a(xa, { "aria-hidden": !0, className: e.detailListIcon }),
      /* @__PURE__ */ a("span", { className: e.detailListName, children: o.name }),
      /* @__PURE__ */ a("span", { className: e.chip, children: o.status })
    ] }) }, o.name)) }) })
  ] });
}
function Uo({ team: n }) {
  return /* @__PURE__ */ a("ul", { className: e.team, children: n.map(({ id: t, strength: c }) => /* @__PURE__ */ a(jo, { id: t, strength: c }, t)) });
}
function jo({ id: n, strength: t }) {
  const c = z(n);
  return /* @__PURE__ */ s("li", { className: e.teamRow, children: [
    /* @__PURE__ */ a(I, { id: n, size: 36 }),
    /* @__PURE__ */ s("div", { className: e.teamText, children: [
      /* @__PURE__ */ a("p", { className: e.teamName, children: c.name }),
      /* @__PURE__ */ a("p", { className: e.teamRole, children: c.role })
    ] }),
    /* @__PURE__ */ a("a", { href: `mailto:${c.email}`, className: e.teamEmail, children: c.email }),
    /* @__PURE__ */ a("span", { className: e.teamSignal, children: /* @__PURE__ */ a(Fe, { level: t }) })
  ] });
}
const qo = "_layer_dp8fg_9", Ko = "_viewport_dp8fg_9", Yo = "_backdrop_dp8fg_31", Zo = "_popup_dp8fg_73", Jo = "_title_dp8fg_108", y = {
  layer: qo,
  viewport: Ko,
  backdrop: Yo,
  popup: Zo,
  title: Jo
}, De = N.createContext({ present: !1, container: null, side: "right" });
function Qo(n, t) {
  const [c, o] = N.useState(!1), r = n ?? c, [i, d] = N.useState(r);
  return r && !i && d(!0), {
    open: r,
    present: i,
    onOpenChange(u, m) {
      t?.(u, m), m.isCanceled || o(u);
    },
    onOpenChangeComplete(u) {
      u || d(!1);
    }
  };
}
function Xo({ side: n = "right", container: t, open: c, onOpenChange: o, ...r }) {
  const i = Qo(c, o);
  return /* @__PURE__ */ a(De.Provider, { value: { present: i.present, container: t, side: n }, children: /* @__PURE__ */ a(S.Root, { swipeDirection: n, ...r, open: i.open, onOpenChange: i.onOpenChange, onOpenChangeComplete: i.onOpenChangeComplete }) });
}
const $e = (...n) => n.filter(Boolean).join(" ");
function ec({ className: n, initialFocus: t = !0, ...c }) {
  const { present: o, container: r, side: i } = N.useContext(De);
  return o ? /* @__PURE__ */ s(f, { children: [
    /* @__PURE__ */ a("span", { className: y.layer, "data-side": i, children: /* @__PURE__ */ a(S.Backdrop, { "data-slot": "drawer-backdrop", className: y.backdrop }) }),
    /* @__PURE__ */ a(S.Portal, { container: r, children: /* @__PURE__ */ a(S.Viewport, { "data-slot": "drawer-viewport", "data-side": i, className: y.viewport, children: /* @__PURE__ */ a(S.Popup, { "data-slot": "drawer-content", "data-side": i, initialFocus: t, className: $e(y.popup, n), ...c }) }) })
  ] }) : null;
}
function ac({ className: n, ...t }) {
  return /* @__PURE__ */ a(S.Title, { "data-slot": "drawer-title", className: $e(y.title, n), ...t });
}
function nc({ me: n, onProfile: t, onSignOut: c }) {
  const o = z(n), r = q(null), [i, d] = b(!1), u = () => matchMedia("(prefers-color-scheme: dark)").matches, m = (h) => {
    const g = getComputedStyle(h).colorScheme.split(" ");
    return g.includes("dark") && (!g.includes("light") || u());
  }, p = (h) => {
    const g = document.documentElement;
    g.classList.toggle("dark", h), g.classList.toggle("light", !h && u()), d(h);
  };
  return /* @__PURE__ */ s("div", { ref: r, className: e.account, children: [
    /* @__PURE__ */ a(I, { id: n, size: 32 }),
    /* @__PURE__ */ s("span", { className: e.accountText, children: [
      /* @__PURE__ */ a("span", { className: e.accountName, children: o.name }),
      /* @__PURE__ */ a("span", { className: e.accountEmail, children: o.email })
    ] }),
    /* @__PURE__ */ s(Le, { onOpenChange: (h) => h && r.current && d(m(r.current)), children: [
      /* @__PURE__ */ a(Ie, { "aria-label": "Account", className: l(e.iconButton, e.accountTrigger), children: /* @__PURE__ */ a(ba, { "aria-hidden": !0 }) }),
      /* @__PURE__ */ s(ye, { align: "end", side: "top", sideOffset: 6, className: l(e.popup, e.accountMenu), children: [
        t ? /* @__PURE__ */ s(K, { onSelect: () => t(), className: e.menuItem, children: [
          /* @__PURE__ */ a(ze, { "aria-hidden": !0 }),
          "Your profile"
        ] }) : null,
        /* @__PURE__ */ s(Re, { checked: i, onCheckedChange: p, closeOnSelect: !1, className: e.menuItem, children: [
          /* @__PURE__ */ a(za, { "aria-hidden": !0 }),
          /* @__PURE__ */ a("span", { className: e.grow, children: "Dark mode" }),
          /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.switchTrack, children: /* @__PURE__ */ a("span", { className: e.switchKnob }) })
        ] }),
        c ? /* @__PURE__ */ s(f, { children: [
          /* @__PURE__ */ a(Be, { className: e.menuSeparator }),
          /* @__PURE__ */ s(K, { onSelect: () => c(), className: e.menuItem, children: [
            /* @__PURE__ */ a(wa, { "aria-hidden": !0, className: e.flipRtl }),
            "Sign out"
          ] })
        ] }) : null
      ] })
    ] })
  ] });
}
function pe({ nav: n, workspaces: t, workspace: c, onWorkspace: o, onCreateWorkspace: r, onWorkspaceSettings: i, me: d, onProfile: u, onSignOut: m, onHide: p, hideButtonRef: h, onClose: g }) {
  const C = z(d).email, E = t.map((T) => ({ id: T.id, label: T.name, description: T.members, mark: /* @__PURE__ */ a(So, { workspace: T }) })), D = i ? [{ label: "Workspace settings", icon: /* @__PURE__ */ a(va, { "aria-hidden": !0 }), onSelect: i }] : [];
  return /* @__PURE__ */ a(
    Ea,
    {
      label: "Workspace",
      current: n.current,
      header: /* @__PURE__ */ a(
        Da,
        {
          items: E,
          value: c,
          onValueChange: o,
          onCreate: r,
          menuHeader: C ? /* @__PURE__ */ s(f, { children: [
            "Signed in as ",
            C
          ] }) : void 0,
          actions: D
        }
      ),
      search: { hotkey: !0 },
      views: n.views,
      secondary: n.secondary,
      footer: /* @__PURE__ */ a(nc, { me: d, onProfile: u, onSignOut: m }),
      onHide: p,
      hideButtonRef: h,
      onClose: g
    }
  );
}
const ge = [
  { id: "activity", label: "Activity", icon: Sa },
  { id: "emails", label: "Emails", icon: we, filter: "emails" },
  { id: "files", label: "Files", icon: fe, filter: "files" },
  { id: "notes", label: "Notes", icon: Ma, filter: "notes" },
  { id: "team", label: "Team", icon: be },
  { id: "tasks", label: "Tasks", icon: Ne, filter: "tasks" }
];
function tc(n) {
  const [t, c] = b(null);
  return aa(() => {
    if (!n) return;
    const o = () => c(n.clientWidth);
    o();
    const r = new ResizeObserver(o);
    return r.observe(n), () => r.disconnect();
  }, [n]), t;
}
function zc({
  company: n,
  people: t,
  me: c,
  activity: o,
  breadcrumbs: r = [],
  nav: i,
  workspaces: d,
  workspace: u,
  defaultWorkspace: m,
  onWorkspaceChange: p,
  onCreateWorkspace: h,
  onWorkspaceSettings: g,
  onProfile: C,
  onSignOut: E,
  starred: D,
  defaultStarred: T = !1,
  onStarredChange: He,
  className: Ge
}) {
  const [We, $] = b("activity"), [X, ee] = b(M), [Ae, B] = b(!1), [Ve, O] = b(!1), [Ue, je] = _e(u, m ?? d[0]?.id ?? "", p), [H, qe] = b(!0), [G, Ke] = b(null), ae = q(null), ne = q(null), [Ye, Ze] = _e(D, T, He), x = tc(G), te = x === null || x >= 1024, se = x === null || x >= 1280, oe = Xe(), ce = ue(o, A(X)), re = (_) => $(_), le = { nav: i, workspaces: d, workspace: Ue, onWorkspace: je, onCreateWorkspace: h, onWorkspaceSettings: g, me: c, onProfile: C, onSignOut: E };
  ea(() => {
    te && B(!1), se && O(!1);
  }, [te, se]);
  const ie = (_) => {
    qe(_), requestAnimationFrame(() => (_ ? ae : ne).current?.focus());
  };
  return /* @__PURE__ */ a(vo, { value: t, children: /* @__PURE__ */ s("div", { ref: Ke, className: l(e.screen, Ge), children: [
    /* @__PURE__ */ a("div", { inert: !H, className: l(e.rail, !H && e.railFolded), children: /* @__PURE__ */ a(pe, { ...le, onHide: () => ie(!1), hideButtonRef: ae }) }),
    /* @__PURE__ */ s("div", { className: e.page, children: [
      /* @__PURE__ */ s("header", { className: e.topbar, children: [
        /* @__PURE__ */ a("button", { type: "button", "aria-label": "Open navigation", "aria-haspopup": "dialog", onClick: () => B(!0), className: l(e.iconButton, e.navOpen), children: /* @__PURE__ */ a(ka, { "aria-hidden": !0 }) }),
        /* @__PURE__ */ a("button", { ref: ne, type: "button", "aria-label": "Show sidebar", onClick: () => ie(!0), className: l(e.iconButton, e.railShow, !H && e.railShowVisible), children: /* @__PURE__ */ a(Ca, { "aria-hidden": !0, className: e.flipRtl }) }),
        /* @__PURE__ */ a("nav", { "aria-label": "Breadcrumb", className: e.crumbs, children: /* @__PURE__ */ s("ol", { className: e.crumbList, children: [
          r.map((_, v) => {
            const F = v === r.length - 1 ? e.hideBelowSm : e.hideBelowMd;
            return /* @__PURE__ */ s("li", { className: l(e.crumbItem, F), children: [
              /* @__PURE__ */ s("a", { href: _.href, className: e.crumb, children: [
                _.icon ? /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.crumbIcon, children: _.icon }) : null,
                _.label
              ] }),
              /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.crumbSlash, children: "/" })
            ] }, _.href);
          }),
          /* @__PURE__ */ s("li", { className: e.crumbHere, children: [
            /* @__PURE__ */ a(P, { logo: n.logo, name: n.name, className: e.crumbMark }),
            /* @__PURE__ */ a("span", { "aria-current": "page", className: e.crumbName, children: n.name })
          ] })
        ] }) }),
        /* @__PURE__ */ s("div", { className: e.topbarEnd, children: [
          /* @__PURE__ */ a(oc, { name: n.name, on: Ye, onChange: Ze }),
          /* @__PURE__ */ a("button", { type: "button", "aria-label": "Show record details", "aria-haspopup": "dialog", onClick: () => O(!0), className: l(e.iconButton, e.detailsOpen), children: /* @__PURE__ */ a(Ta, { "aria-hidden": !0 }) })
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: e.body, children: [
        /* @__PURE__ */ s("main", { "aria-labelledby": oe, className: e.main, children: [
          /* @__PURE__ */ a(sc, { titleId: oe, company: n, onEmails: () => $("emails") }),
          /* @__PURE__ */ s(Ha, { value: We, onValueChange: (_) => $(_), children: [
            /* @__PURE__ */ a("div", { className: e.tabBar, children: /* @__PURE__ */ a(Ga, { "aria-label": `${n.name} record`, className: e.tabList, children: ge.map((_) => {
              const v = _.filter ? Y(o, A([_.filter])) : _.id === "team" ? n.team.length : null;
              return /* @__PURE__ */ s(Wa, { value: _.id, className: e.tab, children: [
                /* @__PURE__ */ a(_.icon, { "aria-hidden": !0, className: e.tabIcon }),
                _.label,
                v !== null ? /* @__PURE__ */ a("span", { className: e.count, children: v }) : null
              ] }, _.id);
            }) }) }),
            /* @__PURE__ */ s(W, { value: "activity", className: e.panel, children: [
              /* @__PURE__ */ a(j, { title: "Activity", children: /* @__PURE__ */ a(Po, { groups: o, shown: X, onShown: ee }) }),
              ce.length === 0 ? /* @__PURE__ */ a(Eo, { onReset: () => ee(M) }) : /* @__PURE__ */ a(he, { groups: ce, company: n, onJump: re })
            ] }),
            ge.filter((_) => _.filter).map((_) => {
              const v = A([_.filter]), F = Y(o, v);
              return /* @__PURE__ */ s(W, { value: _.id, className: e.panel, children: [
                /* @__PURE__ */ a(j, { title: _.label, children: /* @__PURE__ */ a("p", { className: e.sectionMeta, children: F === 1 ? "1 item" : `${F} items` }) }),
                /* @__PURE__ */ a(he, { groups: ue(o, v), company: n, onJump: re })
              ] }, _.id);
            }),
            /* @__PURE__ */ s(W, { value: "team", className: e.panel, children: [
              /* @__PURE__ */ a(j, { title: "Team", children: /* @__PURE__ */ s("p", { className: e.sectionMeta, children: [
                n.team.length,
                " people"
              ] }) }),
              /* @__PURE__ */ a(Uo, { team: n.team })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ a("aside", { "aria-label": "Record details", className: e.aside, children: /* @__PURE__ */ a(me, { company: n }) })
      ] })
    ] }),
    /* @__PURE__ */ a($a, { side: "left", container: G, open: Ae, onOpenChange: B, children: /* @__PURE__ */ a(pe, { ...le, onClose: () => B(!1) }) }),
    /* @__PURE__ */ a(Xo, { side: "right", container: G, open: Ve, onOpenChange: O, children: /* @__PURE__ */ s(ec, { className: e.detailsSheet, children: [
      /* @__PURE__ */ a(ac, { className: e.srOnly, children: "Record details" }),
      /* @__PURE__ */ a(me, { company: n, onClose: () => O(!1) })
    ] }) })
  ] }) });
}
function j({ title: n, children: t }) {
  return /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
    /* @__PURE__ */ a("h2", { className: e.sectionTitle, children: n }),
    t
  ] });
}
function sc({ titleId: n, company: t, onEmails: c }) {
  const o = t.strength, r = z(o.with).name, i = z(t.lastEmail.from).name;
  return /* @__PURE__ */ s("div", { className: e.record, children: [
    /* @__PURE__ */ s("div", { className: e.recordId, children: [
      /* @__PURE__ */ a(To, { logo: t.logo, name: t.name, className: e.recordLogo }),
      /* @__PURE__ */ s("div", { className: e.recordText, children: [
        /* @__PURE__ */ a("h1", { id: n, className: e.recordName, children: t.name }),
        /* @__PURE__ */ s("p", { className: e.recordMeta, children: [
          t.categories[0],
          " · ",
          t.location
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s("div", { className: e.recordChips, children: [
      /* @__PURE__ */ a(Aa, { content: o.basis, children: /* @__PURE__ */ s("button", { type: "button", className: l(e.chip, e.chipStatic), children: [
        /* @__PURE__ */ a(Pa, { "aria-hidden": !0, className: e.strengthIcon }),
        o.level,
        " with ",
        r
      ] }) }),
      /* @__PURE__ */ s("button", { type: "button", onClick: c, className: l(e.chip, e.chipButton), children: [
        /* @__PURE__ */ a(we, { "aria-hidden": !0, strokeWidth: 1.5 }),
        /* @__PURE__ */ a("span", { className: e.srOnly, children: "Last email from" }),
        i,
        /* @__PURE__ */ a("span", { className: e.chipFaint, children: t.lastEmail.when })
      ] })
    ] })
  ] });
}
function oc({ name: n, on: t, onChange: c }) {
  return /* @__PURE__ */ a("button", { type: "button", "aria-pressed": t, "aria-label": `Star ${n}`, onClick: () => c(!t), className: l(e.iconButton, e.star), children: /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.starIcons, children: [
    /* @__PURE__ */ a(Fa, { className: l(e.swap, e.swapOver, e.starFill, !t && e.swapOut) }),
    /* @__PURE__ */ a(La, { className: l(e.swap, t && e.swapOut), strokeWidth: 1.75 })
  ] }) });
}
export {
  zc as CrmCompany,
  Co as CrmFace
};
