import "./crm-company.css";
import "./pui-foundation.css";
import { jsx as a, jsxs as s, Fragment as g } from "react/jsx-runtime";
import * as N from "react";
import { createContext as Qe, useContext as Xe, useState as b, useRef as q, useId as ea, useEffect as aa, useLayoutEffect as na } from "react";
import { SlidersHorizontal as ta, Check as sa, ChevronDown as oa, ChevronsDownUp as ca, ChevronsUpDown as ra, ArrowRight as la, List as ia, FileText as da, Folder as fe, SquareCheck as Ne, Square as _a, CalendarCheck as ua, X as ha, Globe as ma, ArrowUpRight as pa, Tag as ga, MapPin as fa, Users as be, CircleDollarSign as de, Calendar as Na, User as ze, Zap as ba, MoreVertical as za, Moon as wa, LogOut as va, Settings as ka, Menu as Ca, PanelLeftOpen as Ta, PanelRight as Sa, Activity as Ma, Mail as we, StickyNote as La, Star as Ia } from "@keyline-icons/react";
import { Flag as ve, SquareCheck as ke, Folder as Ce, StickyNote as Te, Mail as Se, CalendarDays as Me, ListPlus as ya, MessageSquare as Ra, Clock as Ba, CircleQuestion as Oa, CircleCheck as xa, List as Fa, Star as Pa, Zap as Ea } from "@keyline-icons/react/fill";
import { u as _e } from "./chunks/use-controllable-DzgEVa4i.js";
import "@ui-sdk/core";
import { Collapsible as L } from "@base-ui/react/collapsible";
import "lucide-react";
/* empty css                               */
import { M as Le, a as Ie, b as ye, c as Re, d as Be, e as K, N as Da, f as $a, g as Ha } from "./chunks/nav-sidebar-BIq8IxOk.js";
import { Tabs as Ga, TabsList as Wa, TabsTrigger as Aa, TabsContent as W } from "./tabs.js";
import { Tooltip as Va } from "./tooltip.js";
import { usePuiPortalProps as Oe } from "./theme.js";
import { Popover as B } from "@base-ui/react/popover";
import { Drawer as S } from "@base-ui/react/drawer";
const J = [
  { id: "events", label: "Meetings", kinds: ["event"] },
  { id: "emails", label: "Emails", kinds: ["email"] },
  { id: "notes", label: "Notes and comments", kinds: ["note", "comment"] },
  { id: "files", label: "Files", kinds: ["file"] },
  { id: "tasks", label: "Tasks", kinds: ["task"] },
  { id: "changes", label: "Record changes", kinds: ["list", "stage"] }
], A = (n) => J.filter((t) => n.includes(t.id)).flatMap((t) => t.kinds), Y = (n, t) => n.reduce((c, o) => c + o.items.filter((r) => t.includes(r.kind)).length, 0), ue = (n, t) => n.map((c) => ({ ...c, items: c.items.filter((o) => t.includes(o.kind)) })).filter((c) => c.items.length > 0), Ua = (n) => n.split(" ").map((t) => t[0]).join("").slice(0, 2), ja = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }), qa = "_screen_11az2_4", Ka = "_srOnly_11az2_70", Ya = "_truncate_11az2_80", Za = "_crumbName_11az2_81", Ja = "_recordName_11az2_82", Qa = "_recordMeta_11az2_83", Xa = "_eventTitle_11az2_84", en = "_noteTitle_11az2_85", an = "_guestName_11az2_86", nn = "_guestRole_11az2_87", tn = "_dealName_11az2_88", sn = "_detailListName_11az2_89", on = "_filterLabel_11az2_90", cn = "_teamName_11az2_91", rn = "_teamRole_11az2_92", ln = "_accountName_11az2_93", dn = "_accountEmail_11az2_94", _n = "_nums_11az2_100", un = "_grow_11az2_104", hn = "_strong_11az2_108", mn = "_flipRtl_11az2_113", pn = "_hidden0_11az2_117", gn = "_iconButton_11az2_124", fn = "_outline_11az2_124", Nn = "_crumb_11az2_81", bn = "_token_11az2_124", zn = "_chip_11az2_124", wn = "_groupHead_11az2_124", vn = "_showMoreButton_11az2_124", kn = "_guestsTrigger_11az2_124", Cn = "_domain_11az2_124", Tn = "_deal_11az2_88", Sn = "_detailList_11az2_89", Mn = "_teamEmail_11az2_124", Ln = "_chipButton_11az2_129", In = "_chipFaint_11az2_208", yn = "_pill_11az2_213", Rn = "_pillInfo_11az2_235", Bn = "_pillWarning_11az2_240", On = "_count_11az2_246", xn = "_countOn_11az2_261", Fn = "_tab_11az2_262", Pn = "_tokenButton_11az2_291", En = "_card_11az2_296", Dn = "_popup_11az2_306", $n = "_fold_11az2_333", Hn = "_foldInner_11az2_348", Gn = "_swap_11az2_356", Wn = "_swapOver_11az2_360", An = "_swapOut_11az2_364", Vn = "_sectionHead_11az2_371", Un = "_sectionTitle_11az2_379", jn = "_sectionMeta_11az2_386", qn = "_logo_11az2_395", Kn = "_workspaceMark_11az2_396", Yn = "_logoInitial_11az2_407", Zn = "_companyLogo_11az2_414", Jn = "_companyLogoMark_11az2_423", Qn = "_workspaceMarkGlyph_11az2_429", Xn = "_face_11az2_436", et = "_face16_11az2_450", at = "_face28_11az2_455", nt = "_face32_11az2_461", tt = "_face36_11az2_467", st = "_faceRinged_11az2_473", ot = "_facesRest_11az2_474", ct = "_faces_11az2_474", rt = "_facesSlot_11az2_487", lt = "_signal_11az2_506", it = "_signalBars_11az2_510", dt = "_signalBar_11az2_510", _t = "_signalBarLit_11az2_523", ut = "_rail_11az2_531", ht = "_railFolded_11az2_543", mt = "_page_11az2_551", pt = "_topbar_11az2_561", gt = "_navOpen_11az2_571", ft = "_railShow_11az2_572", Nt = "_crumbs_11az2_580", bt = "_crumbList_11az2_585", zt = "_crumbItem_11az2_606", wt = "_crumbHere_11az2_607", vt = "_crumbIcon_11az2_614", kt = "_crumbSlash_11az2_625", Ct = "_crumbMark_11az2_629", Tt = "_topbarEnd_11az2_643", St = "_star_11az2_651", Mt = "_starIcons_11az2_655", Lt = "_starFill_11az2_663", It = "_body_11az2_667", yt = "_main_11az2_673", Rt = "_aside_11az2_679", Bt = "_record_11az2_82", Ot = "_recordId_11az2_696", xt = "_recordLogo_11az2_704", Ft = "_recordText_11az2_710", Pt = "_recordChips_11az2_727", Et = "_chipStatic_11az2_734", Dt = "_strengthIcon_11az2_738", $t = "_tabBar_11az2_744", Ht = "_tabList_11az2_753", Gt = "_tabIcon_11az2_761", Wt = "_panel_11az2_1", At = "_detailsSheet_11az2_780", Vt = "_menuSeparator_11az2_790", Ut = "_menuItem_11az2_797", jt = "_filterItem_11az2_798", qt = "_filterReset_11az2_799", Kt = "_account_11az2_93", Yt = "_accountText_11az2_837", Zt = "_accountTrigger_11az2_855", Jt = "_accountMenu_11az2_859", Qt = "_switchTrack_11az2_864", Xt = "_switchKnob_11az2_879", es = "_tile_11az2_896", as = "_actor_11az2_913", ns = "_filtersMenu_11az2_921", ts = "_filterBox_11az2_925", ss = "_filterCheck_11az2_941", os = "_filterGlyph_11az2_953", cs = "_filterCount_11az2_964", rs = "_empty_11az2_970", ls = "_emptyTitle_11az2_978", is = "_emptyText_11az2_984", ds = "_emptyButton_11az2_990", _s = "_year_11az2_995", us = "_groupCount_11az2_1017", hs = "_groupLine_11az2_1029", ms = "_groupLineUpcoming_11az2_1035", ps = "_groupChevron_11az2_1039", gs = "_showMore_11az2_124", fs = "_showMoreGutter_11az2_1058", Ns = "_showMoreIcons_11az2_1078", bs = "_showMoreLabels_11az2_1091", zs = "_showMoreLabel_11az2_1091", ws = "_row_11az2_1105", vs = "_rowRail_11az2_1112", ks = "_rowBody_11az2_1122", Cs = "_rowLine_11az2_1127", Ts = "_sentence_11az2_1133", Ss = "_when_11az2_1146", Ms = "_stageDot_11az2_1151", Ls = "_tokenDone_11az2_1157", Is = "_taskDoneIcon_11az2_1163", ys = "_tokenMark_11az2_1167", Rs = "_arrow_11az2_1176", Bs = "_eventCard_11az2_1182", Os = "_eventInner_11az2_1187", xs = "_eventText_11az2_1195", Fs = "_eventTime_11az2_1208", Ps = "_commentCard_11az2_1215", Es = "_noteText_11az2_1229", Ds = "_noteReplies_11az2_1240", $s = "_guests_11az2_124", Hs = "_guestsHead_11az2_1272", Gs = "_guestsTitle_11az2_1276", Ws = "_guestsTally_11az2_1283", As = "_guest_11az2_86", Vs = "_guestText_11az2_1299", Us = "_rsvp_11az2_1317", js = "_rsvpIcon_11az2_1326", qs = "_rsvpYes_11az2_1331", Ks = "_rsvpMaybe_11az2_1335", Ys = "_rsvpPending_11az2_1339", Zs = "_details_11az2_780", Js = "_detailsHead_11az2_1350", Qs = "_detailsTitle_11az2_1359", Xs = "_detailsClose_11az2_1365", eo = "_facts_11az2_1369", ao = "_fact_11az2_1369", no = "_factLabel_11az2_1382", to = "_factIcon_11az2_1391", so = "_factValue_11az2_1397", oo = "_owner_11az2_1421", co = "_detailsSection_11az2_1427", ro = "_about_11az2_1432", lo = "_dealIcon_11az2_1455", io = "_dealText_11az2_1472", _o = "_dealSub_11az2_1485", uo = "_detailLists_11az2_1493", ho = "_detailListIcon_11az2_1507", mo = "_team_11az2_91", po = "_teamRow_11az2_1523", go = "_teamText_11az2_1530", fo = "_teamSignal_11az2_1554", No = "_hideBelowSm_11az2_1587", bo = "_eventFaces_11az2_1588", zo = "_hideBelowMd_11az2_1594", wo = "_railShowVisible_11az2_1623", vo = "_detailsOpen_11az2_1629", e = {
  screen: qa,
  srOnly: Ka,
  truncate: Ya,
  crumbName: Za,
  recordName: Ja,
  recordMeta: Qa,
  eventTitle: Xa,
  noteTitle: en,
  guestName: an,
  guestRole: nn,
  dealName: tn,
  detailListName: sn,
  filterLabel: on,
  teamName: cn,
  teamRole: rn,
  accountName: ln,
  accountEmail: dn,
  nums: _n,
  grow: un,
  strong: hn,
  flipRtl: mn,
  hidden0: pn,
  iconButton: gn,
  outline: fn,
  crumb: Nn,
  token: bn,
  chip: zn,
  groupHead: wn,
  showMoreButton: vn,
  guestsTrigger: kn,
  domain: Cn,
  deal: Tn,
  detailList: Sn,
  teamEmail: Mn,
  chipButton: Ln,
  chipFaint: In,
  pill: yn,
  pillInfo: Rn,
  pillWarning: Bn,
  count: On,
  countOn: xn,
  tab: Fn,
  tokenButton: Pn,
  card: En,
  popup: Dn,
  fold: $n,
  foldInner: Hn,
  swap: Gn,
  swapOver: Wn,
  swapOut: An,
  sectionHead: Vn,
  sectionTitle: Un,
  sectionMeta: jn,
  logo: qn,
  workspaceMark: Kn,
  logoInitial: Yn,
  companyLogo: Zn,
  companyLogoMark: Jn,
  workspaceMarkGlyph: Qn,
  face: Xn,
  face16: et,
  face28: at,
  face32: nt,
  face36: tt,
  faceRinged: st,
  facesRest: ot,
  faces: ct,
  facesSlot: rt,
  signal: lt,
  signalBars: it,
  signalBar: dt,
  signalBarLit: _t,
  rail: ut,
  railFolded: ht,
  page: mt,
  topbar: pt,
  navOpen: gt,
  railShow: ft,
  crumbs: Nt,
  crumbList: bt,
  crumbItem: zt,
  crumbHere: wt,
  crumbIcon: vt,
  crumbSlash: kt,
  crumbMark: Ct,
  topbarEnd: Tt,
  star: St,
  starIcons: Mt,
  starFill: Lt,
  body: It,
  main: yt,
  aside: Rt,
  record: Bt,
  recordId: Ot,
  recordLogo: xt,
  recordText: Ft,
  recordChips: Pt,
  chipStatic: Et,
  strengthIcon: Dt,
  tabBar: $t,
  tabList: Ht,
  tabIcon: Gt,
  panel: Wt,
  detailsSheet: At,
  menuSeparator: Vt,
  menuItem: Ut,
  filterItem: jt,
  filterReset: qt,
  account: Kt,
  accountText: Yt,
  accountTrigger: Zt,
  accountMenu: Jt,
  switchTrack: Qt,
  switchKnob: Xt,
  tile: es,
  actor: as,
  filtersMenu: ns,
  filterBox: ts,
  filterCheck: ss,
  filterGlyph: os,
  filterCount: cs,
  empty: rs,
  emptyTitle: ls,
  emptyText: is,
  emptyButton: ds,
  year: _s,
  groupCount: us,
  groupLine: hs,
  groupLineUpcoming: ms,
  groupChevron: ps,
  showMore: gs,
  showMoreGutter: fs,
  showMoreIcons: Ns,
  showMoreLabels: bs,
  showMoreLabel: zs,
  row: ws,
  rowRail: vs,
  rowBody: ks,
  rowLine: Cs,
  sentence: Ts,
  when: Ss,
  stageDot: Ms,
  tokenDone: Ls,
  taskDoneIcon: Is,
  tokenMark: ys,
  arrow: Rs,
  eventCard: Bs,
  eventInner: Os,
  eventText: xs,
  eventTime: Fs,
  commentCard: Ps,
  noteText: Es,
  noteReplies: Ds,
  guests: $s,
  guestsHead: Hs,
  guestsTitle: Gs,
  guestsTally: Ws,
  guest: As,
  guestText: Vs,
  rsvp: Us,
  rsvpIcon: js,
  rsvpYes: qs,
  rsvpMaybe: Ks,
  rsvpPending: Ys,
  details: Zs,
  detailsHead: Js,
  detailsTitle: Qs,
  detailsClose: Xs,
  facts: eo,
  fact: ao,
  factLabel: no,
  factIcon: to,
  factValue: so,
  owner: oo,
  detailsSection: co,
  about: ro,
  dealIcon: lo,
  dealText: io,
  dealSub: _o,
  detailLists: uo,
  detailListIcon: ho,
  team: mo,
  teamRow: po,
  teamText: go,
  teamSignal: fo,
  hideBelowSm: No,
  eventFaces: bo,
  hideBelowMd: zo,
  railShowVisible: wo,
  detailsOpen: vo
}, l = (...n) => n.filter(Boolean).join(" "), xe = Qe({}), ko = xe.Provider;
function z(n) {
  return Xe(xe)[n] ?? { name: n, role: "", email: "" };
}
const Co = { 16: e.face16, 20: void 0, 28: e.face28, 32: e.face32, 36: e.face36 };
function To({ name: n, size: t = 20, one: c, className: o }) {
  return /* @__PURE__ */ a("span", { "aria-hidden": !0, className: l(e.face, Co[t], o), children: c ? n[0] : Ua(n) });
}
function I({ id: n, ...t }) {
  return /* @__PURE__ */ a(To, { name: z(n).name, ...t });
}
function Fe({ ids: n, max: t = 4 }) {
  const c = n.length - t;
  return /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.faces, children: [
    n.slice(0, t).map((o, r) => /* @__PURE__ */ a("span", { className: e.facesSlot, style: { zIndex: t - r }, children: /* @__PURE__ */ a(I, { id: o, one: !0, className: e.faceRinged }) }, o)),
    c > 0 ? /* @__PURE__ */ a("span", { className: e.facesRest, children: c }) : null
  ] });
}
function E({ logo: n, name: t, className: c }) {
  return /* @__PURE__ */ a("span", { "aria-hidden": !0, className: l(e.logo, c), children: n ?? /* @__PURE__ */ a("span", { className: e.logoInitial, children: t[0] }) });
}
function So({ logo: n, name: t, className: c }) {
  return /* @__PURE__ */ a("span", { "aria-hidden": !0, className: l(e.companyLogo, c), children: /* @__PURE__ */ a(E, { logo: n, name: t, className: e.companyLogoMark }) });
}
function Mo({ workspace: n, className: t }) {
  return /* @__PURE__ */ a("span", { "aria-hidden": !0, className: l(e.workspaceMark, t), style: n.tile, children: /* @__PURE__ */ a(E, { logo: n.logo, name: n.name, className: e.workspaceMarkGlyph }) });
}
const Lo = { "Very strong": 4, Strong: 3, Good: 2, Weak: 1 };
function Pe({ level: n }) {
  return /* @__PURE__ */ s("span", { className: l(e.chip, e.signal), children: [
    /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.signalBars, children: [0, 1, 2, 3].map((t) => /* @__PURE__ */ a("span", { className: l(e.signalBar, t < Lo[n] && e.signalBarLit), style: { height: `${4 + t * 2}px` } }, t)) }),
    n
  ] });
}
const Q = N.createContext({ present: !1 });
function Io(n, t, c, o) {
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
function yo({ when: n, children: t }) {
  const [c, o] = N.useState(null), r = !!c?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return /* @__PURE__ */ s(g, { children: [
    n && /* @__PURE__ */ a("span", { ref: o, style: { position: "fixed", zIndex: 50 } }),
    t(n ? r ? void 0 : c : null)
  ] });
}
function Ro({ container: n, open: t, defaultOpen: c, onOpenChange: o, onOpenChangeComplete: r, ...i }) {
  const d = Io(t, c, o, r), u = N.useId();
  return /* @__PURE__ */ a(Q.Provider, { value: { present: d.present, container: n, triggerId: u }, children: /* @__PURE__ */ a(B.Root, { ...i, open: d.open, onOpenChange: d.onOpenChange, onOpenChangeComplete: d.onOpenChangeComplete }) });
}
function Bo(n) {
  const { triggerId: t } = N.useContext(Q);
  return /* @__PURE__ */ a(B.Trigger, { "data-slot": "popover-trigger", id: t, render: (c, o) => /* @__PURE__ */ a("button", { ...c, "data-open": o.open ? "" : void 0, "data-closed": o.open ? void 0 : "" }), ...n });
}
function Oo({ side: n = "bottom", align: t = "center", sideOffset: c = 4, alignOffset: o, collisionPadding: r = 8, arrowPadding: i, anchor: d, container: u, keepMounted: m, ...p }) {
  const h = N.useContext(Q), f = Oe(), v = u ?? h.container;
  return /* @__PURE__ */ a(yo, { when: !v && (h.present || !!m), children: (y) => /* @__PURE__ */ a(B.Portal, { ...f, container: v ?? y, keepMounted: m, children: /* @__PURE__ */ a(
    B.Positioner,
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
      children: /* @__PURE__ */ a(B.Popup, { "data-slot": "popover-content", "aria-labelledby": h.triggerId, ...p })
    }
  ) }) });
}
const xo = {
  event: { icon: Me, tone: "amber" },
  task: { icon: ke, tone: "green" },
  email: { icon: Se, tone: "violet" },
  note: { icon: Te, tone: "teal" },
  comment: { icon: Ra, tone: "sky" },
  file: { icon: Ce, tone: "sky" },
  list: { icon: ya, tone: "sky" },
  stage: { icon: ve, tone: "sky" }
}, Fo = { events: Me, emails: Se, notes: Te, files: Ce, tasks: ke, changes: ve };
function Po({ kind: n }) {
  const { icon: t, tone: c } = xo[n];
  return /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.tile, style: { "--t": `var(--pui-tone-${c})` }, children: /* @__PURE__ */ a(t, {}) });
}
function C({ id: n }) {
  return /* @__PURE__ */ s("span", { className: e.actor, children: [
    /* @__PURE__ */ a(I, { id: n }),
    z(n).name
  ] });
}
function V({ href: n, children: t }) {
  return n ? /* @__PURE__ */ a("a", { href: n, className: e.token, children: t }) : /* @__PURE__ */ a("span", { className: e.token, children: t });
}
const M = J.map((n) => n.id);
function Eo({ groups: n, shown: t, onShown: c }) {
  const o = t.length < M.length;
  return /* @__PURE__ */ s(Le, { children: [
    /* @__PURE__ */ s(Ie, { "aria-label": o ? `Filters, ${t.length} of ${M.length} types shown` : "Filters", className: e.outline, children: [
      /* @__PURE__ */ a(ta, { "aria-hidden": !0 }),
      "Filters",
      o ? /* @__PURE__ */ a("span", { className: l(e.count, e.countOn), children: t.length }) : null
    ] }),
    /* @__PURE__ */ s(ye, { align: "end", sideOffset: 6, className: l(e.popup, e.filtersMenu), children: [
      J.map((r) => {
        const i = Fo[r.id];
        return /* @__PURE__ */ s(
          Re,
          {
            checked: t.includes(r.id),
            onCheckedChange: (d) => c(d ? M.filter((u) => u === r.id || t.includes(u)) : t.filter((u) => u !== r.id)),
            className: e.filterItem,
            children: [
              /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.filterBox, children: /* @__PURE__ */ a(sa, { className: e.filterCheck, strokeWidth: 3 }) }),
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
function Do({ onReset: n }) {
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
      /* @__PURE__ */ a($o, { group: o, company: t, onJump: c })
    ] }, o.id);
  }) });
}
function $o({ group: n, company: t, onJump: c }) {
  const [o, ...r] = n.items, i = n.upcoming ? [o] : n.items, d = n.upcoming ? r : [];
  return /* @__PURE__ */ s(L.Root, { defaultOpen: !0, children: [
    /* @__PURE__ */ s(L.Trigger, { className: e.groupHead, children: [
      /* @__PURE__ */ a("span", { className: l(e.pill, n.upcoming && e.pillWarning), children: n.label }),
      /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.groupCount, children: n.items.length }),
      /* @__PURE__ */ a("span", { "aria-hidden": !0, className: l(e.groupLine, n.upcoming && e.groupLineUpcoming) }),
      /* @__PURE__ */ a(oa, { "aria-hidden": !0, className: e.groupChevron })
    ] }),
    /* @__PURE__ */ a(L.Panel, { className: e.fold, children: /* @__PURE__ */ s("div", { className: e.foldInner, children: [
      /* @__PURE__ */ a("ol", { children: i.map((u, m) => /* @__PURE__ */ a(Ee, { item: u, rail: m < i.length - 1 || d.length > 0, company: t, onJump: c }, u.id)) }),
      d.length > 0 ? /* @__PURE__ */ a(Ho, { items: d, company: t, onJump: c }) : null
    ] }) })
  ] });
}
function Ho({ items: n, company: t, onJump: c }) {
  const [o, r] = b(!1), i = `${n.length} upcoming ${n.length === 1 ? "activity" : "activities"}`;
  return /* @__PURE__ */ s(L.Root, { open: o, onOpenChange: r, children: [
    /* @__PURE__ */ a(L.Panel, { className: e.fold, children: /* @__PURE__ */ a("ol", { className: e.foldInner, children: n.map((d) => /* @__PURE__ */ a(Ee, { item: d, rail: !0, company: t, onJump: c }, d.id)) }) }),
    /* @__PURE__ */ s("div", { className: e.showMore, children: [
      /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.showMoreGutter }),
      /* @__PURE__ */ s(L.Trigger, { className: e.showMoreButton, children: [
        /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.showMoreIcons, children: [
          /* @__PURE__ */ a(ca, { className: l(e.swap, e.swapOver, !o && e.swapOut) }),
          /* @__PURE__ */ a(ra, { className: l(e.swap, o && e.swapOut) })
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
function Ee({ item: n, rail: t, company: c, onJump: o }) {
  return /* @__PURE__ */ s("li", { className: l(e.row, t && e.rowRail), children: [
    /* @__PURE__ */ a(Po, { kind: n.kind }),
    /* @__PURE__ */ s("div", { className: e.rowBody, children: [
      /* @__PURE__ */ s("div", { className: e.rowLine, children: [
        /* @__PURE__ */ a("div", { className: e.sentence, children: /* @__PURE__ */ a(Wo, { item: n, company: c, onJump: o }) }),
        /* @__PURE__ */ a("time", { dateTime: n.at, className: l(e.chip, e.when), children: n.when })
      ] }),
      /* @__PURE__ */ a(Ao, { item: n })
    ] })
  ] });
}
const Go = { Proposal: "violet", Negotiation: "amber", Won: "green" };
function Z({ stage: n }) {
  return /* @__PURE__ */ s("span", { className: e.token, children: [
    /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.stageDot, style: { background: `var(--pui-tone-${Go[n]})` } }),
    n
  ] });
}
function Wo({ item: n, company: t, onJump: c }) {
  switch (n.kind) {
    case "event": {
      const o = n.guests.length;
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ a(Vo, { item: n }),
        n.status === "Scheduled" ? `${o === 1 ? "is" : "are"} invited to a meeting` : "met"
      ] });
    }
    case "task":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ a(C, { id: n.actor }),
        n.done ? "completed a task" : "has a task",
        /* @__PURE__ */ s("span", { className: l(e.token, n.done && e.tokenDone), children: [
          n.done ? /* @__PURE__ */ a(Ne, { "aria-hidden": !0, className: e.taskDoneIcon }) : /* @__PURE__ */ a(_a, { "aria-hidden": !0 }),
          /* @__PURE__ */ a("span", { className: e.truncate, children: n.title })
        ] })
      ] });
    case "file":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ a(C, { id: n.actor }),
        "added",
        /* @__PURE__ */ s(V, { href: n.href, children: [
          /* @__PURE__ */ a(da, { "aria-hidden": !0 }),
          /* @__PURE__ */ a("span", { className: e.truncate, children: n.file })
        ] }),
        "to",
        /* @__PURE__ */ s("button", { type: "button", onClick: () => c("files"), className: l(e.token, e.tokenButton), children: [
          /* @__PURE__ */ a(fe, { "aria-hidden": !0 }),
          "Files"
        ] })
      ] });
    case "list":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ a(C, { id: n.actor }),
        "added",
        /* @__PURE__ */ s(V, { href: t.href, children: [
          /* @__PURE__ */ a(E, { logo: t.logo, name: t.name, className: e.tokenMark }),
          t.name
        ] }),
        "to",
        /* @__PURE__ */ s(V, { href: n.href, children: [
          /* @__PURE__ */ a(ia, { "aria-hidden": !0 }),
          n.list
        ] })
      ] });
    case "comment":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ a(C, { id: n.actor }),
        "left a comment"
      ] });
    case "note":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ a(C, { id: n.actor }),
        "added a note"
      ] });
    case "email":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ a(C, { id: n.actor }),
        "sent an email"
      ] });
    case "stage":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ a(C, { id: n.actor }),
        "moved",
        /* @__PURE__ */ a("span", { className: e.strong, children: n.deal }),
        "from",
        /* @__PURE__ */ a(Z, { stage: n.from }),
        /* @__PURE__ */ a(la, { "aria-hidden": !0, className: l(e.arrow, e.flipRtl) }),
        /* @__PURE__ */ a("span", { className: e.srOnly, children: "to" }),
        /* @__PURE__ */ a(Z, { stage: n.to })
      ] });
  }
}
function Ao({ item: n }) {
  return n.kind === "event" ? /* @__PURE__ */ a("div", { className: l(e.card, e.eventCard), children: /* @__PURE__ */ s("div", { className: e.eventInner, children: [
    /* @__PURE__ */ s("div", { className: e.eventText, children: [
      /* @__PURE__ */ s("span", { className: l(e.pill, n.status === "Scheduled" && e.pillInfo), children: [
        /* @__PURE__ */ a(ua, { "aria-hidden": !0, strokeWidth: 1.5 }),
        n.status
      ] }),
      /* @__PURE__ */ a("p", { dir: "auto", className: e.eventTitle, children: n.title }),
      /* @__PURE__ */ a("p", { dir: "ltr", className: e.eventTime, children: n.time })
    ] }),
    /* @__PURE__ */ a("span", { className: e.eventFaces, children: /* @__PURE__ */ a(Fe, { ids: n.guests.map((t) => t.id), max: 4 }) })
  ] }) }) : n.kind === "comment" ? /* @__PURE__ */ a("p", { dir: "auto", className: l(e.card, e.commentCard), children: n.text }) : n.kind === "note" || n.kind === "email" ? /* @__PURE__ */ s("div", { className: e.card, children: [
    /* @__PURE__ */ a("p", { dir: "auto", className: e.noteTitle, children: n.kind === "note" ? n.title : n.subject }),
    /* @__PURE__ */ a("p", { dir: "auto", className: e.noteText, children: n.kind === "note" ? n.text : n.snippet }),
    n.kind === "email" && n.replies ? /* @__PURE__ */ s("p", { className: e.noteReplies, children: [
      n.replies,
      " messages in thread"
    ] }) : null
  ] }) : null;
}
const De = {
  yes: { label: "Going", icon: xa, className: e.rsvpYes },
  maybe: { label: "Maybe", icon: Oa, className: e.rsvpMaybe },
  pending: { label: "Awaiting", icon: Ba, className: e.rsvpPending }
};
function Vo({ item: n }) {
  const t = n.guests.length, c = ["yes", "maybe", "pending"].map((o) => [o, n.guests.filter((r) => r.rsvp === o).length]).filter(([, o]) => o > 0).map(([o, r]) => `${r} ${De[o].label.toLowerCase()}`).join(" · ");
  return /* @__PURE__ */ s(Ro, { children: [
    /* @__PURE__ */ s(Bo, { className: e.guestsTrigger, children: [
      /* @__PURE__ */ a(Fe, { ids: n.guests.map((o) => o.id) }),
      t === 1 ? "1 person" : `${t} people`
    ] }),
    /* @__PURE__ */ s(Oo, { align: "start", sideOffset: 6, "aria-label": `Guests for ${n.title}`, className: l(e.popup, e.guests), children: [
      /* @__PURE__ */ s("div", { className: e.guestsHead, children: [
        /* @__PURE__ */ a("p", { className: e.guestsTitle, children: n.title }),
        /* @__PURE__ */ a("p", { className: e.guestsTally, children: c })
      ] }),
      /* @__PURE__ */ a("ul", { children: n.guests.map((o) => /* @__PURE__ */ a(Uo, { id: o.id, rsvp: o.rsvp }, o.id)) })
    ] })
  ] });
}
function Uo({ id: n, rsvp: t }) {
  const c = z(n), o = De[t];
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
      t ? /* @__PURE__ */ a("button", { type: "button", "aria-label": "Close details", onClick: t, className: l(e.iconButton, e.detailsClose), children: /* @__PURE__ */ a(ha, { "aria-hidden": !0 }) }) : null
    ] }),
    /* @__PURE__ */ s("dl", { className: e.facts, children: [
      /* @__PURE__ */ a(w, { icon: ma, label: "Domain", children: /* @__PURE__ */ s("a", { href: `https://${n.domain}`, target: "_blank", rel: "noreferrer", className: e.domain, children: [
        n.domain,
        /* @__PURE__ */ a(pa, { "aria-hidden": !0, className: l(e.arrow, e.flipRtl) })
      ] }) }),
      /* @__PURE__ */ a(w, { icon: ga, label: "Categories", children: n.categories.map((o) => /* @__PURE__ */ a("span", { className: e.chip, children: o }, o)) }),
      /* @__PURE__ */ a(w, { icon: fa, label: "Location", children: n.location }),
      /* @__PURE__ */ a(w, { icon: be, label: "Employees", children: /* @__PURE__ */ a("span", { className: e.nums, children: n.employees }) }),
      /* @__PURE__ */ a(w, { icon: de, label: "Est. ARR", children: /* @__PURE__ */ a("span", { className: e.nums, children: n.arr }) }),
      /* @__PURE__ */ a(w, { icon: Na, label: "Founded", children: /* @__PURE__ */ a("span", { className: e.nums, children: n.founded }) }),
      /* @__PURE__ */ a(w, { icon: ze, label: "Owner", children: /* @__PURE__ */ s("span", { className: e.owner, children: [
        /* @__PURE__ */ a(I, { id: n.owner }),
        c.name
      ] }) }),
      /* @__PURE__ */ a(w, { icon: ba, label: "Connection", children: /* @__PURE__ */ a(Pe, { level: n.strength.level }) })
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
          ja(n.deal.value),
          " · ",
          n.deal.seats,
          " seats"
        ] })
      ] }),
      /* @__PURE__ */ a(Z, { stage: n.deal.stage })
    ] }) }),
    /* @__PURE__ */ a(U, { title: "Lists", children: /* @__PURE__ */ a("ul", { className: e.detailLists, children: n.lists.map((o) => /* @__PURE__ */ a("li", { children: /* @__PURE__ */ s("a", { href: o.href, className: e.detailList, children: [
      /* @__PURE__ */ a(Fa, { "aria-hidden": !0, className: e.detailListIcon }),
      /* @__PURE__ */ a("span", { className: e.detailListName, children: o.name }),
      /* @__PURE__ */ a("span", { className: e.chip, children: o.status })
    ] }) }, o.name)) }) })
  ] });
}
function jo({ team: n }) {
  return /* @__PURE__ */ a("ul", { className: e.team, children: n.map(({ id: t, strength: c }) => /* @__PURE__ */ a(qo, { id: t, strength: c }, t)) });
}
function qo({ id: n, strength: t }) {
  const c = z(n);
  return /* @__PURE__ */ s("li", { className: e.teamRow, children: [
    /* @__PURE__ */ a(I, { id: n, size: 36 }),
    /* @__PURE__ */ s("div", { className: e.teamText, children: [
      /* @__PURE__ */ a("p", { className: e.teamName, children: c.name }),
      /* @__PURE__ */ a("p", { className: e.teamRole, children: c.role })
    ] }),
    /* @__PURE__ */ a("a", { href: `mailto:${c.email}`, className: e.teamEmail, children: c.email }),
    /* @__PURE__ */ a("span", { className: e.teamSignal, children: /* @__PURE__ */ a(Pe, { level: t }) })
  ] });
}
const Ko = "_layer_dp8fg_9", Yo = "_viewport_dp8fg_9", Zo = "_backdrop_dp8fg_31", Jo = "_popup_dp8fg_73", Qo = "_title_dp8fg_108", R = {
  layer: Ko,
  viewport: Yo,
  backdrop: Zo,
  popup: Jo,
  title: Qo
}, $e = N.createContext({ present: !1, container: null, side: "right" });
function Xo(n, t) {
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
function ec({ side: n = "right", container: t, open: c, onOpenChange: o, ...r }) {
  const i = Xo(c, o);
  return /* @__PURE__ */ a($e.Provider, { value: { present: i.present, container: t, side: n }, children: /* @__PURE__ */ a(S.Root, { swipeDirection: n, ...r, open: i.open, onOpenChange: i.onOpenChange, onOpenChangeComplete: i.onOpenChangeComplete }) });
}
const He = (...n) => n.filter(Boolean).join(" ");
function ac({ className: n, initialFocus: t = !0, ...c }) {
  const o = Oe(), { present: r, container: i, side: d } = N.useContext($e);
  return r ? /* @__PURE__ */ s(g, { children: [
    /* @__PURE__ */ a("span", { className: R.layer, "data-side": d, children: /* @__PURE__ */ a(S.Backdrop, { "data-slot": "drawer-backdrop", className: R.backdrop }) }),
    /* @__PURE__ */ a(S.Portal, { ...o, container: i, children: /* @__PURE__ */ a(S.Viewport, { "data-slot": "drawer-viewport", "data-side": d, className: R.viewport, children: /* @__PURE__ */ a(S.Popup, { "data-slot": "drawer-content", "data-side": d, initialFocus: t, className: He(R.popup, n), ...c }) }) })
  ] }) : null;
}
function nc({ className: n, ...t }) {
  return /* @__PURE__ */ a(S.Title, { "data-slot": "drawer-title", className: He(R.title, n), ...t });
}
function tc({ me: n, onProfile: t, onSignOut: c }) {
  const o = z(n), r = q(null), [i, d] = b(!1), u = () => matchMedia("(prefers-color-scheme: dark)").matches, m = (h) => {
    const f = getComputedStyle(h).colorScheme.split(" ");
    return f.includes("dark") && (!f.includes("light") || u());
  }, p = (h) => {
    const f = document.documentElement;
    f.classList.toggle("dark", h), f.classList.toggle("light", !h && u()), d(h);
  };
  return /* @__PURE__ */ s("div", { ref: r, className: e.account, children: [
    /* @__PURE__ */ a(I, { id: n, size: 32 }),
    /* @__PURE__ */ s("span", { className: e.accountText, children: [
      /* @__PURE__ */ a("span", { className: e.accountName, children: o.name }),
      /* @__PURE__ */ a("span", { className: e.accountEmail, children: o.email })
    ] }),
    /* @__PURE__ */ s(Le, { onOpenChange: (h) => h && r.current && d(m(r.current)), children: [
      /* @__PURE__ */ a(Ie, { "aria-label": "Account", className: l(e.iconButton, e.accountTrigger), children: /* @__PURE__ */ a(za, { "aria-hidden": !0 }) }),
      /* @__PURE__ */ s(ye, { align: "end", side: "top", sideOffset: 6, className: l(e.popup, e.accountMenu), children: [
        t ? /* @__PURE__ */ s(K, { onSelect: () => t(), className: e.menuItem, children: [
          /* @__PURE__ */ a(ze, { "aria-hidden": !0 }),
          "Your profile"
        ] }) : null,
        /* @__PURE__ */ s(Re, { checked: i, onCheckedChange: p, closeOnSelect: !1, className: e.menuItem, children: [
          /* @__PURE__ */ a(wa, { "aria-hidden": !0 }),
          /* @__PURE__ */ a("span", { className: e.grow, children: "Dark mode" }),
          /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.switchTrack, children: /* @__PURE__ */ a("span", { className: e.switchKnob }) })
        ] }),
        c ? /* @__PURE__ */ s(g, { children: [
          /* @__PURE__ */ a(Be, { className: e.menuSeparator }),
          /* @__PURE__ */ s(K, { onSelect: () => c(), className: e.menuItem, children: [
            /* @__PURE__ */ a(va, { "aria-hidden": !0, className: e.flipRtl }),
            "Sign out"
          ] })
        ] }) : null
      ] })
    ] })
  ] });
}
function pe({ nav: n, workspaces: t, workspace: c, onWorkspace: o, onCreateWorkspace: r, onWorkspaceSettings: i, me: d, onProfile: u, onSignOut: m, onHide: p, hideButtonRef: h, onClose: f }) {
  const v = z(d).email, y = t.map((T) => ({ id: T.id, label: T.name, description: T.members, mark: /* @__PURE__ */ a(Mo, { workspace: T }) })), D = i ? [{ label: "Workspace settings", icon: /* @__PURE__ */ a(ka, { "aria-hidden": !0 }), onSelect: i }] : [];
  return /* @__PURE__ */ a(
    Da,
    {
      label: "Workspace",
      current: n.current,
      header: /* @__PURE__ */ a(
        $a,
        {
          items: y,
          value: c,
          onValueChange: o,
          onCreate: r,
          menuHeader: v ? /* @__PURE__ */ s(g, { children: [
            "Signed in as ",
            v
          ] }) : void 0,
          actions: D
        }
      ),
      search: { hotkey: !0 },
      views: n.views,
      secondary: n.secondary,
      footer: /* @__PURE__ */ a(tc, { me: d, onProfile: u, onSignOut: m }),
      onHide: p,
      hideButtonRef: h,
      onClose: f
    }
  );
}
const ge = [
  { id: "activity", label: "Activity", icon: Ma },
  { id: "emails", label: "Emails", icon: we, filter: "emails" },
  { id: "files", label: "Files", icon: fe, filter: "files" },
  { id: "notes", label: "Notes", icon: La, filter: "notes" },
  { id: "team", label: "Team", icon: be },
  { id: "tasks", label: "Tasks", icon: Ne, filter: "tasks" }
];
function sc(n) {
  const [t, c] = b(null);
  return na(() => {
    if (!n) return;
    const o = () => c(n.clientWidth);
    o();
    const r = new ResizeObserver(o);
    return r.observe(n), () => r.disconnect();
  }, [n]), t;
}
function vc({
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
  onWorkspaceSettings: f,
  onProfile: v,
  onSignOut: y,
  starred: D,
  defaultStarred: T = !1,
  onStarredChange: Ge,
  className: We
}) {
  const [Ae, $] = b("activity"), [X, ee] = b(M), [Ve, O] = b(!1), [Ue, x] = b(!1), [je, qe] = _e(u, m ?? d[0]?.id ?? "", p), [H, Ke] = b(!0), [G, Ye] = b(null), ae = q(null), ne = q(null), [Ze, Je] = _e(D, T, Ge), F = sc(G), te = F === null || F >= 1024, se = F === null || F >= 1280, oe = ea(), ce = ue(o, A(X)), re = (_) => $(_), le = { nav: i, workspaces: d, workspace: je, onWorkspace: qe, onCreateWorkspace: h, onWorkspaceSettings: f, me: c, onProfile: v, onSignOut: y };
  aa(() => {
    te && O(!1), se && x(!1);
  }, [te, se]);
  const ie = (_) => {
    Ke(_), requestAnimationFrame(() => (_ ? ae : ne).current?.focus());
  };
  return /* @__PURE__ */ a(ko, { value: t, children: /* @__PURE__ */ s("div", { ref: Ye, className: l(e.screen, We), children: [
    /* @__PURE__ */ a("div", { inert: !H, className: l(e.rail, !H && e.railFolded), children: /* @__PURE__ */ a(pe, { ...le, onHide: () => ie(!1), hideButtonRef: ae }) }),
    /* @__PURE__ */ s("div", { className: e.page, children: [
      /* @__PURE__ */ s("header", { className: e.topbar, children: [
        /* @__PURE__ */ a("button", { type: "button", "aria-label": "Open navigation", "aria-haspopup": "dialog", onClick: () => O(!0), className: l(e.iconButton, e.navOpen), children: /* @__PURE__ */ a(Ca, { "aria-hidden": !0 }) }),
        /* @__PURE__ */ a("button", { ref: ne, type: "button", "aria-label": "Show sidebar", onClick: () => ie(!0), className: l(e.iconButton, e.railShow, !H && e.railShowVisible), children: /* @__PURE__ */ a(Ta, { "aria-hidden": !0, className: e.flipRtl }) }),
        /* @__PURE__ */ a("nav", { "aria-label": "Breadcrumb", className: e.crumbs, children: /* @__PURE__ */ s("ol", { className: e.crumbList, children: [
          r.map((_, k) => {
            const P = k === r.length - 1 ? e.hideBelowSm : e.hideBelowMd;
            return /* @__PURE__ */ s("li", { className: l(e.crumbItem, P), children: [
              /* @__PURE__ */ s("a", { href: _.href, className: e.crumb, children: [
                _.icon ? /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.crumbIcon, children: _.icon }) : null,
                _.label
              ] }),
              /* @__PURE__ */ a("span", { "aria-hidden": !0, className: e.crumbSlash, children: "/" })
            ] }, _.href);
          }),
          /* @__PURE__ */ s("li", { className: e.crumbHere, children: [
            /* @__PURE__ */ a(E, { logo: n.logo, name: n.name, className: e.crumbMark }),
            /* @__PURE__ */ a("span", { "aria-current": "page", className: e.crumbName, children: n.name })
          ] })
        ] }) }),
        /* @__PURE__ */ s("div", { className: e.topbarEnd, children: [
          /* @__PURE__ */ a(cc, { name: n.name, on: Ze, onChange: Je }),
          /* @__PURE__ */ a("button", { type: "button", "aria-label": "Show record details", "aria-haspopup": "dialog", onClick: () => x(!0), className: l(e.iconButton, e.detailsOpen), children: /* @__PURE__ */ a(Sa, { "aria-hidden": !0 }) })
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: e.body, children: [
        /* @__PURE__ */ s("main", { "aria-labelledby": oe, className: e.main, children: [
          /* @__PURE__ */ a(oc, { titleId: oe, company: n, onEmails: () => $("emails") }),
          /* @__PURE__ */ s(Ga, { value: Ae, onValueChange: (_) => $(_), children: [
            /* @__PURE__ */ a("div", { className: e.tabBar, children: /* @__PURE__ */ a(Wa, { "aria-label": `${n.name} record`, className: e.tabList, children: ge.map((_) => {
              const k = _.filter ? Y(o, A([_.filter])) : _.id === "team" ? n.team.length : null;
              return /* @__PURE__ */ s(Aa, { value: _.id, className: e.tab, children: [
                /* @__PURE__ */ a(_.icon, { "aria-hidden": !0, className: e.tabIcon }),
                _.label,
                k !== null ? /* @__PURE__ */ a("span", { className: e.count, children: k }) : null
              ] }, _.id);
            }) }) }),
            /* @__PURE__ */ s(W, { value: "activity", className: e.panel, children: [
              /* @__PURE__ */ a(j, { title: "Activity", children: /* @__PURE__ */ a(Eo, { groups: o, shown: X, onShown: ee }) }),
              ce.length === 0 ? /* @__PURE__ */ a(Do, { onReset: () => ee(M) }) : /* @__PURE__ */ a(he, { groups: ce, company: n, onJump: re })
            ] }),
            ge.filter((_) => _.filter).map((_) => {
              const k = A([_.filter]), P = Y(o, k);
              return /* @__PURE__ */ s(W, { value: _.id, className: e.panel, children: [
                /* @__PURE__ */ a(j, { title: _.label, children: /* @__PURE__ */ a("p", { className: e.sectionMeta, children: P === 1 ? "1 item" : `${P} items` }) }),
                /* @__PURE__ */ a(he, { groups: ue(o, k), company: n, onJump: re })
              ] }, _.id);
            }),
            /* @__PURE__ */ s(W, { value: "team", className: e.panel, children: [
              /* @__PURE__ */ a(j, { title: "Team", children: /* @__PURE__ */ s("p", { className: e.sectionMeta, children: [
                n.team.length,
                " people"
              ] }) }),
              /* @__PURE__ */ a(jo, { team: n.team })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ a("aside", { "aria-label": "Record details", className: e.aside, children: /* @__PURE__ */ a(me, { company: n }) })
      ] })
    ] }),
    /* @__PURE__ */ a(Ha, { side: "left", container: G, open: Ve, onOpenChange: O, children: /* @__PURE__ */ a(pe, { ...le, onClose: () => O(!1) }) }),
    /* @__PURE__ */ a(ec, { side: "right", container: G, open: Ue, onOpenChange: x, children: /* @__PURE__ */ s(ac, { className: e.detailsSheet, children: [
      /* @__PURE__ */ a(nc, { className: e.srOnly, children: "Record details" }),
      /* @__PURE__ */ a(me, { company: n, onClose: () => x(!1) })
    ] }) })
  ] }) });
}
function j({ title: n, children: t }) {
  return /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
    /* @__PURE__ */ a("h2", { className: e.sectionTitle, children: n }),
    t
  ] });
}
function oc({ titleId: n, company: t, onEmails: c }) {
  const o = t.strength, r = z(o.with).name, i = z(t.lastEmail.from).name;
  return /* @__PURE__ */ s("div", { className: e.record, children: [
    /* @__PURE__ */ s("div", { className: e.recordId, children: [
      /* @__PURE__ */ a(So, { logo: t.logo, name: t.name, className: e.recordLogo }),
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
      /* @__PURE__ */ a(Va, { content: o.basis, children: /* @__PURE__ */ s("button", { type: "button", className: l(e.chip, e.chipStatic), children: [
        /* @__PURE__ */ a(Ea, { "aria-hidden": !0, className: e.strengthIcon }),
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
function cc({ name: n, on: t, onChange: c }) {
  return /* @__PURE__ */ a("button", { type: "button", "aria-pressed": t, "aria-label": `Star ${n}`, onClick: () => c(!t), className: l(e.iconButton, e.star), children: /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.starIcons, children: [
    /* @__PURE__ */ a(Pa, { className: l(e.swap, e.swapOver, e.starFill, !t && e.swapOut) }),
    /* @__PURE__ */ a(Ia, { className: l(e.swap, t && e.swapOut), strokeWidth: 1.75 })
  ] }) });
}
export {
  vc as CrmCompany,
  To as CrmFace
};
