import "./crm-company.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as s, Fragment as g } from "react/jsx-runtime";
import * as f from "react";
import { createContext as Je, useContext as Qe, useState as N, useRef as q, useId as Xe, useEffect as en, useLayoutEffect as nn } from "react";
import { SlidersHorizontal as tn, Check as an, ChevronDown as sn, ChevronsDownUp as ln, ChevronsUpDown as on, ArrowRight as cn, List as rn, FileText as dn, Folder as ge, SquareCheck as fe, Square as mn, CalendarCheck as _n, X as un, Globe as hn, ArrowUpRight as pn, Tag as kn, MapPin as gn, Users as Ne, CircleDollarSign as de, Calendar as fn, User as be, Zap as Nn, MoreVertical as bn, Moon as vn, LogOut as wn, Settings as Cn, Menu as Sn, PanelLeftOpen as Tn, PanelRight as Ln, Activity as Mn, Mail as ve, StickyNote as In, Star as yn } from "@keyline-icons/react";
import { Flag as we, SquareCheck as Ce, Folder as Se, StickyNote as Te, Mail as Le, CalendarDays as Me, ListPlus as Rn, MessageSquare as Bn, Clock as On, CircleQuestion as xn, CircleCheck as Fn, List as Pn, Star as Dn, Zap as $n } from "@keyline-icons/react/fill";
import { u as me } from "./chunks/use-controllable-DzgEVa4i.js";
import { Collapsible as I } from "@base-ui/react/collapsible";
import "lucide-react";
import "./badge.js";
import "motion/react";
/* empty css                               */
import { M as Ie, a as ye, b as Re, c as Be, d as Oe, e as K, N as En, f as Hn, g as Gn } from "./chunks/nav-sidebar-B38IQ1eI.js";
import { Tabs as An, TabsList as Un, TabsTrigger as Vn, TabsContent as U } from "./tabs.js";
import { Tooltip as Wn } from "./tooltip.js";
import { Popover as B } from "@base-ui/react/popover";
import { Drawer as L } from "@base-ui/react/drawer";
const J = [
  { id: "events", label: "Meetings", kinds: ["event"] },
  { id: "emails", label: "Emails", kinds: ["email"] },
  { id: "notes", label: "Notes and comments", kinds: ["note", "comment"] },
  { id: "files", label: "Files", kinds: ["file"] },
  { id: "tasks", label: "Tasks", kinds: ["task"] },
  { id: "changes", label: "Record changes", kinds: ["list", "stage"] }
], V = (t) => J.filter((a) => t.includes(a.id)).flatMap((a) => a.kinds), Y = (t, a) => t.reduce((o, l) => o + l.items.filter((c) => a.includes(c.kind)).length, 0), _e = (t, a) => t.map((o) => ({ ...o, items: o.items.filter((l) => a.includes(l.kind)) })).filter((o) => o.items.length > 0), jn = (t) => t.split(" ").map((a) => a[0]).join("").slice(0, 2), zn = (t) => t.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }), qn = "_screen_1klmd_9", Kn = "_srOnly_1klmd_190", Yn = "_truncate_1klmd_202", Zn = "_nums_1klmd_208", Jn = "_grow_1klmd_212", Qn = "_strong_1klmd_216", Xn = "_flipRtl_1klmd_221", et = "_hidden0_1klmd_225", nt = "_focusRing_1klmd_231", tt = "_press_1klmd_240", at = "_iconButton_1klmd_245", st = "_outline_1klmd_277", lt = "_chip_1klmd_325", ot = "_token_1klmd_346", ct = "_tokenStatic_1klmd_380", rt = "_tokenButton_1klmd_384", it = "_card_1klmd_389", dt = "_popup_1klmd_396", mt = "_fold_1klmd_424", _t = "_groupLabel_1klmd_440", ut = "_swap_1klmd_450", ht = "_swapOver_1klmd_454", pt = "_swapOut_1klmd_458", kt = "_logo_1klmd_467", gt = "_logoInitial_1klmd_478", ft = "_companyLogo_1klmd_485", Nt = "_companyLogoMark_1klmd_494", bt = "_workspaceMark_1klmd_499", vt = "_workspaceMarkGlyph_1klmd_506", wt = "_face_1klmd_512", Ct = "_faceInitials_1klmd_519", St = "_face16_1klmd_528", Tt = "_face28_1klmd_533", Lt = "_face32_1klmd_539", Mt = "_face36_1klmd_544", It = "_faceRinged_1klmd_550", yt = "_faces_1klmd_554", Rt = "_facesSlot_1klmd_563", Bt = "_facesRest_1klmd_568", Ot = "_signal_1klmd_583", xt = "_signalBars_1klmd_587", Ft = "_signalBar_1klmd_587", Pt = "_signalBarLit_1klmd_600", Dt = "_rail_1klmd_607", $t = "_railFolded_1klmd_615", Et = "_page_1klmd_619", Ht = "_topbar_1klmd_630", Gt = "_navOpen_1klmd_641", At = "_railShow_1klmd_645", Ut = "_crumbs_1klmd_650", Vt = "_crumbList_1klmd_655", Wt = "_crumb_1klmd_650", jt = "_crumbItem_1klmd_685", zt = "_crumbIcon_1klmd_692", qt = "_crumbSlash_1klmd_703", Kt = "_crumbHere_1klmd_707", Yt = "_crumbMark_1klmd_714", Zt = "_crumbName_1klmd_720", Jt = "_topbarEnd_1klmd_727", Qt = "_detailsOpen_1klmd_734", Xt = "_star_1klmd_738", ea = "_starIcons_1klmd_742", na = "_starFill_1klmd_750", ta = "_body_1klmd_754", aa = "_main_1klmd_760", sa = "_aside_1klmd_767", la = "_record_1klmd_778", oa = "_recordId_1klmd_786", ca = "_recordLogo_1klmd_794", ra = "_recordText_1klmd_800", ia = "_recordName_1klmd_804", da = "_recordMeta_1klmd_814", ma = "_recordChips_1klmd_823", _a = "_chipStatic_1klmd_830", ua = "_strengthIcon_1klmd_834", ha = "_chipButton_1klmd_838", pa = "_chipFaint_1klmd_848", ka = "_tabBar_1klmd_853", ga = "_tab_1klmd_853", fa = "_tabIcon_1klmd_867", Na = "_tabCount_1klmd_873", ba = "_panel_1klmd_1", va = "_panelHead_1klmd_901", wa = "_panelTitle_1klmd_910", Ca = "_panelCount_1klmd_917", Sa = "_detailsSheet_1klmd_923", Ta = "_menuSeparator_1klmd_932", La = "_menuItem_1klmd_939", Ma = "_account_1klmd_966", Ia = "_accountText_1klmd_973", ya = "_accountName_1klmd_979", Ra = "_accountEmail_1klmd_988", Ba = "_accountTrigger_1klmd_997", Oa = "_accountMenu_1klmd_1006", xa = "_switchTrack_1klmd_1011", Fa = "_switchKnob_1klmd_1026", Pa = "_foldSlack_1klmd_1042", Da = "_tile_1klmd_1050", $a = "_actor_1klmd_1067", Ea = "_filtersBadge_1klmd_1075", Ha = "_filtersMenu_1klmd_1090", Ga = "_filterItem_1klmd_1094", Aa = "_filterReset_1klmd_1095", Ua = "_filterBox_1klmd_1122", Va = "_filterCheck_1klmd_1138", Wa = "_filterGlyph_1klmd_1150", ja = "_filterLabel_1klmd_1157", za = "_filterCount_1klmd_1164", qa = "_empty_1klmd_1170", Ka = "_emptyTitle_1klmd_1178", Ya = "_emptyText_1klmd_1184", Za = "_emptyButton_1klmd_1190", Ja = "_year_1klmd_1195", Qa = "_groupHead_1klmd_1205", Xa = "_groupPill_1klmd_1216", es = "_groupPillUpcoming_1klmd_1229", ns = "_groupCount_1klmd_1235", ts = "_groupLine_1klmd_1247", as = "_groupLineUpcoming_1klmd_1253", ss = "_groupChevron_1klmd_1257", ls = "_showMore_1klmd_1274", os = "_showMoreGutter_1klmd_1280", cs = "_showMoreButton_1klmd_1285", rs = "_showMoreIcons_1klmd_1314", is = "_showMoreLabels_1klmd_1327", ds = "_showMoreLabel_1klmd_1327", ms = "_row_1klmd_1341", _s = "_rowRail_1klmd_1348", us = "_rowBody_1klmd_1358", hs = "_rowLine_1klmd_1363", ps = "_sentence_1klmd_1369", ks = "_when_1klmd_1382", gs = "_stageDot_1klmd_1387", fs = "_tokenDone_1klmd_1393", Ns = "_taskDoneIcon_1klmd_1399", bs = "_tokenMark_1klmd_1403", vs = "_arrow_1klmd_1412", ws = "_eventCard_1klmd_1418", Cs = "_eventInner_1klmd_1423", Ss = "_eventText_1klmd_1431", Ts = "_statusScheduled_1klmd_1436", Ls = "_statusDone_1klmd_1442", Ms = "_eventTitle_1klmd_1446", Is = "_eventTime_1klmd_1457", ys = "_commentCard_1klmd_1465", Rs = "_noteCard_1klmd_1473", Bs = "_noteTitle_1klmd_1478", Os = "_noteText_1klmd_1488", xs = "_noteReplies_1klmd_1499", Fs = "_guestsTrigger_1klmd_1508", Ps = "_guests_1klmd_1508", Ds = "_guestsHead_1klmd_1537", $s = "_guestsTitle_1klmd_1541", Es = "_guestsTally_1klmd_1548", Hs = "_guest_1klmd_1508", Gs = "_guestText_1klmd_1564", As = "_guestName_1klmd_1569", Us = "_guestRole_1klmd_1579", Vs = "_rsvp_1klmd_1588", Ws = "_rsvpIcon_1klmd_1597", js = "_rsvpYes_1klmd_1602", zs = "_rsvpMaybe_1klmd_1606", qs = "_rsvpPending_1klmd_1610", Ks = "_details_1klmd_734", Ys = "_detailsHead_1klmd_1620", Zs = "_detailsTitle_1klmd_1628", Js = "_detailsClose_1klmd_1635", Qs = "_facts_1klmd_1639", Xs = "_fact_1klmd_1639", el = "_factLabel_1klmd_1653", nl = "_factIcon_1klmd_1662", tl = "_factValue_1klmd_1668", al = "_domain_1klmd_1679", sl = "_owner_1klmd_1694", ll = "_detailsSection_1klmd_1700", ol = "_detailsSectionHead_1klmd_1706", cl = "_about_1klmd_1713", rl = "_dealClosed_1klmd_1719", il = "_deal_1klmd_1719", dl = "_detailList_1klmd_1726", ml = "_dealIcon_1klmd_1746", _l = "_dealText_1klmd_1763", ul = "_dealName_1klmd_1768", hl = "_dealSub_1klmd_1779", pl = "_detailLists_1klmd_1787", kl = "_detailListIcon_1klmd_1800", gl = "_detailListName_1klmd_1807", fl = "_team_1klmd_1815", Nl = "_teamRow_1klmd_1820", bl = "_teamText_1klmd_1827", vl = "_teamName_1klmd_1832", wl = "_teamRole_1klmd_1841", Cl = "_teamEmail_1klmd_1850", Sl = "_teamSignal_1klmd_1865", Tl = "_hideBelowSm_1klmd_1874", Ll = "_eventFaces_1klmd_1875", Ml = "_hideBelowMd_1klmd_1881", Il = "_pageFolded_1klmd_1920", yl = "_railShowVisible_1klmd_1928", e = {
  screen: qn,
  srOnly: Kn,
  truncate: Yn,
  nums: Zn,
  grow: Jn,
  strong: Qn,
  flipRtl: Xn,
  hidden0: et,
  focusRing: nt,
  press: tt,
  iconButton: at,
  outline: st,
  chip: lt,
  token: ot,
  tokenStatic: ct,
  tokenButton: rt,
  card: it,
  popup: dt,
  fold: mt,
  groupLabel: _t,
  swap: ut,
  swapOver: ht,
  swapOut: pt,
  logo: kt,
  logoInitial: gt,
  companyLogo: ft,
  companyLogoMark: Nt,
  workspaceMark: bt,
  workspaceMarkGlyph: vt,
  face: wt,
  faceInitials: Ct,
  face16: St,
  face28: Tt,
  face32: Lt,
  face36: Mt,
  faceRinged: It,
  faces: yt,
  facesSlot: Rt,
  facesRest: Bt,
  signal: Ot,
  signalBars: xt,
  signalBar: Ft,
  signalBarLit: Pt,
  rail: Dt,
  railFolded: $t,
  page: Et,
  topbar: Ht,
  navOpen: Gt,
  railShow: At,
  crumbs: Ut,
  crumbList: Vt,
  crumb: Wt,
  crumbItem: jt,
  crumbIcon: zt,
  crumbSlash: qt,
  crumbHere: Kt,
  crumbMark: Yt,
  crumbName: Zt,
  topbarEnd: Jt,
  detailsOpen: Qt,
  star: Xt,
  starIcons: ea,
  starFill: na,
  body: ta,
  main: aa,
  aside: sa,
  record: la,
  recordId: oa,
  recordLogo: ca,
  recordText: ra,
  recordName: ia,
  recordMeta: da,
  recordChips: ma,
  chipStatic: _a,
  strengthIcon: ua,
  chipButton: ha,
  chipFaint: pa,
  tabBar: ka,
  tab: ga,
  tabIcon: fa,
  tabCount: Na,
  panel: ba,
  panelHead: va,
  panelTitle: wa,
  panelCount: Ca,
  detailsSheet: Sa,
  menuSeparator: Ta,
  menuItem: La,
  account: Ma,
  accountText: Ia,
  accountName: ya,
  accountEmail: Ra,
  accountTrigger: Ba,
  accountMenu: Oa,
  switchTrack: xa,
  switchKnob: Fa,
  foldSlack: Pa,
  tile: Da,
  actor: $a,
  filtersBadge: Ea,
  filtersMenu: Ha,
  filterItem: Ga,
  filterReset: Aa,
  filterBox: Ua,
  filterCheck: Va,
  filterGlyph: Wa,
  filterLabel: ja,
  filterCount: za,
  empty: qa,
  emptyTitle: Ka,
  emptyText: Ya,
  emptyButton: Za,
  year: Ja,
  groupHead: Qa,
  groupPill: Xa,
  groupPillUpcoming: es,
  groupCount: ns,
  groupLine: ts,
  groupLineUpcoming: as,
  groupChevron: ss,
  showMore: ls,
  showMoreGutter: os,
  showMoreButton: cs,
  showMoreIcons: rs,
  showMoreLabels: is,
  showMoreLabel: ds,
  row: ms,
  rowRail: _s,
  rowBody: us,
  rowLine: hs,
  sentence: ps,
  when: ks,
  stageDot: gs,
  tokenDone: fs,
  taskDoneIcon: Ns,
  tokenMark: bs,
  arrow: vs,
  eventCard: ws,
  eventInner: Cs,
  eventText: Ss,
  statusScheduled: Ts,
  statusDone: Ls,
  eventTitle: Ms,
  eventTime: Is,
  commentCard: ys,
  noteCard: Rs,
  noteTitle: Bs,
  noteText: Os,
  noteReplies: xs,
  guestsTrigger: Fs,
  guests: Ps,
  guestsHead: Ds,
  guestsTitle: $s,
  guestsTally: Es,
  guest: Hs,
  guestText: Gs,
  guestName: As,
  guestRole: Us,
  rsvp: Vs,
  rsvpIcon: Ws,
  rsvpYes: js,
  rsvpMaybe: zs,
  rsvpPending: qs,
  details: Ks,
  detailsHead: Ys,
  detailsTitle: Zs,
  detailsClose: Js,
  facts: Qs,
  fact: Xs,
  factLabel: el,
  factIcon: nl,
  factValue: tl,
  domain: al,
  owner: sl,
  detailsSection: ll,
  detailsSectionHead: ol,
  about: cl,
  dealClosed: rl,
  deal: il,
  detailList: dl,
  dealIcon: ml,
  dealText: _l,
  dealName: ul,
  dealSub: hl,
  detailLists: pl,
  detailListIcon: kl,
  detailListName: gl,
  team: fl,
  teamRow: Nl,
  teamText: bl,
  teamName: vl,
  teamRole: wl,
  teamEmail: Cl,
  teamSignal: Sl,
  hideBelowSm: Tl,
  eventFaces: Ll,
  hideBelowMd: Ml,
  pageFolded: Il,
  railShowVisible: yl
}, r = (...t) => t.filter(Boolean).join(" "), xe = Je({}), Rl = xe.Provider;
function b(t) {
  return Qe(xe)[t] ?? { name: t, role: "", email: "" };
}
const Bl = { 16: e.face16, 20: void 0, 28: e.face28, 32: e.face32, 36: e.face36 };
function Ol({ name: t, size: a = 20, one: o, className: l }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r(e.face, e.faceInitials, Bl[a], l), children: o ? t[0] : jn(t) });
}
function y({ id: t, ...a }) {
  return /* @__PURE__ */ n(Ol, { name: b(t).name, ...a });
}
function Fe({ ids: t, max: a = 4 }) {
  const o = t.length - a;
  return /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.faces, children: [
    t.slice(0, a).map((l, c) => /* @__PURE__ */ n("span", { className: e.facesSlot, style: { zIndex: a - c }, children: /* @__PURE__ */ n(y, { id: l, one: !0, className: e.faceRinged }) }, l)),
    o > 0 ? /* @__PURE__ */ n("span", { className: e.facesRest, children: o }) : null
  ] });
}
function $({ logo: t, name: a, className: o }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r(e.logo, o), children: t ?? /* @__PURE__ */ n("span", { className: e.logoInitial, children: a[0] }) });
}
function xl({ logo: t, name: a, className: o }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r(e.companyLogo, o), children: /* @__PURE__ */ n($, { logo: t, name: a, className: e.companyLogoMark }) });
}
function Fl({ workspace: t, className: a }) {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r(e.workspaceMark, a), style: t.tile, children: /* @__PURE__ */ n($, { logo: t.logo, name: t.name, className: e.workspaceMarkGlyph }) });
}
const Pl = { "Very strong": 4, Strong: 3, Good: 2, Weak: 1 };
function Pe({ level: t }) {
  return /* @__PURE__ */ s("span", { className: r(e.chip, e.signal), children: [
    /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.signalBars, children: [0, 1, 2, 3].map((a) => /* @__PURE__ */ n("span", { className: r(e.signalBar, a < Pl[t] && e.signalBarLit), style: { height: `${4 + a * 2}px` } }, a)) }),
    t
  ] });
}
const Q = f.createContext({ present: !1 });
function Dl(t, a, o, l) {
  const [c, i] = f.useState(a ?? !1), d = t ?? c, [_, h] = f.useState(d);
  return d && !_ && h(!0), {
    open: d,
    present: _,
    onOpenChange(p, u) {
      o?.(p, u), u.isCanceled || i(p);
    },
    onOpenChangeComplete(p) {
      p || h(!1), l?.(p);
    }
  };
}
function $l({ when: t, children: a }) {
  const [o, l] = f.useState(null), c = !!o?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return /* @__PURE__ */ s(g, { children: [
    t && /* @__PURE__ */ n("span", { ref: l, style: { position: "fixed", zIndex: 50 } }),
    a(t ? c ? void 0 : o : null)
  ] });
}
function El({ container: t, open: a, defaultOpen: o, onOpenChange: l, onOpenChangeComplete: c, ...i }) {
  const d = Dl(a, o, l, c), _ = f.useId();
  return /* @__PURE__ */ n(Q.Provider, { value: { present: d.present, container: t, triggerId: _ }, children: /* @__PURE__ */ n(B.Root, { ...i, open: d.open, onOpenChange: d.onOpenChange, onOpenChangeComplete: d.onOpenChangeComplete }) });
}
function Hl(t) {
  const { triggerId: a } = f.useContext(Q);
  return /* @__PURE__ */ n(B.Trigger, { "data-slot": "popover-trigger", id: a, render: (o, l) => /* @__PURE__ */ n("button", { ...o, "data-open": l.open ? "" : void 0, "data-closed": l.open ? void 0 : "" }), ...t });
}
function Gl({ side: t = "bottom", align: a = "center", sideOffset: o = 4, alignOffset: l, collisionPadding: c = 8, arrowPadding: i, anchor: d, container: _, keepMounted: h, ...p }) {
  const u = f.useContext(Q), k = _ ?? u.container;
  return /* @__PURE__ */ n($l, { when: !k && (u.present || !!h), children: (S) => /* @__PURE__ */ n(B.Portal, { container: k ?? S, keepMounted: h, children: /* @__PURE__ */ n(
    B.Positioner,
    {
      side: t === "start" ? "inline-start" : t === "end" ? "inline-end" : t,
      align: a,
      sideOffset: o,
      alignOffset: l,
      collisionPadding: c,
      arrowPadding: i,
      anchor: d,
      positionMethod: "fixed",
      style: { zIndex: 50 },
      children: /* @__PURE__ */ n(B.Popup, { "data-slot": "popover-content", "aria-labelledby": u.triggerId, ...p })
    }
  ) }) });
}
const Al = {
  event: { icon: Me, tone: "orange" },
  task: { icon: Ce, tone: "green" },
  email: { icon: Le, tone: "violet" },
  note: { icon: Te, tone: "cyan" },
  comment: { icon: Bn, tone: "blue" },
  file: { icon: Se, tone: "blue" },
  list: { icon: Rn, tone: "blue" },
  stage: { icon: we, tone: "blue" }
}, Ul = { events: Me, emails: Le, notes: Te, files: Se, tasks: Ce, changes: we };
function Vl({ kind: t }) {
  const { icon: a, tone: o } = Al[t];
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.tile, style: { "--t-bg": `var(--tone-${o}-bg)`, "--t-line": `var(--tone-${o}-border)`, "--t-solid": `var(--tone-${o}-solid)` }, children: /* @__PURE__ */ n(a, {}) });
}
function C({ id: t }) {
  return /* @__PURE__ */ s("span", { className: e.actor, children: [
    /* @__PURE__ */ n(y, { id: t }),
    b(t).name
  ] });
}
function W({ href: t, children: a }) {
  return t ? /* @__PURE__ */ n("a", { href: t, className: e.token, children: a }) : /* @__PURE__ */ n("span", { className: r(e.token, e.tokenStatic), children: a });
}
const M = J.map((t) => t.id);
function Wl({ groups: t, shown: a, onShown: o }) {
  const l = a.length < M.length;
  return /* @__PURE__ */ s(Ie, { children: [
    /* @__PURE__ */ s(ye, { "aria-label": l ? `Filters, ${a.length} of ${M.length} types shown` : "Filters", className: e.outline, children: [
      /* @__PURE__ */ n(tn, { "aria-hidden": !0 }),
      "Filters",
      l ? /* @__PURE__ */ n("span", { className: e.filtersBadge, children: a.length }) : null
    ] }),
    /* @__PURE__ */ s(Re, { align: "end", sideOffset: 6, className: r(e.popup, e.filtersMenu), children: [
      J.map((c) => {
        const i = Ul[c.id];
        return /* @__PURE__ */ s(
          Be,
          {
            checked: a.includes(c.id),
            onCheckedChange: (d) => o(d ? M.filter((_) => _ === c.id || a.includes(_)) : a.filter((_) => _ !== c.id)),
            className: e.filterItem,
            children: [
              /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.filterBox, children: /* @__PURE__ */ n(an, { className: e.filterCheck, strokeWidth: 3 }) }),
              /* @__PURE__ */ n(i, { "aria-hidden": !0, className: e.filterGlyph }),
              /* @__PURE__ */ n("span", { className: e.filterLabel, children: c.label }),
              /* @__PURE__ */ n("span", { className: e.filterCount, children: Y(t, c.kinds) })
            ]
          },
          c.id
        );
      }),
      /* @__PURE__ */ n(Oe, { className: e.menuSeparator }),
      /* @__PURE__ */ n(K, { disabled: !l, onSelect: () => o(M), className: e.filterReset, children: "Show everything" })
    ] })
  ] });
}
function jl({ onReset: t }) {
  return /* @__PURE__ */ s("div", { className: e.empty, children: [
    /* @__PURE__ */ n("p", { className: e.emptyTitle, children: "Nothing matches these filters" }),
    /* @__PURE__ */ n("p", { className: e.emptyText, children: "Turn a type back on, or show everything on the record." }),
    /* @__PURE__ */ n("button", { type: "button", onClick: t, className: r(e.outline, e.emptyButton), children: "Show everything" })
  ] });
}
function ue({ groups: t, company: a, onJump: o }) {
  return /* @__PURE__ */ n("div", { children: t.map((l, c) => {
    const i = l.year && l.year !== t[c - 1]?.year ? l.year : null;
    return /* @__PURE__ */ s("div", { children: [
      i ? /* @__PURE__ */ n("p", { className: e.year, children: i }) : null,
      /* @__PURE__ */ n(zl, { group: l, company: a, onJump: o })
    ] }, l.id);
  }) });
}
function zl({ group: t, company: a, onJump: o }) {
  const [l, ...c] = t.items, i = t.upcoming ? [l] : t.items, d = t.upcoming ? c : [];
  return /* @__PURE__ */ s(I.Root, { defaultOpen: !0, children: [
    /* @__PURE__ */ s(I.Trigger, { className: r(e.groupHead, e.focusRing), children: [
      /* @__PURE__ */ n("span", { className: r(e.groupPill, t.upcoming && e.groupPillUpcoming), children: t.label }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.groupCount, children: t.items.length }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r(e.groupLine, t.upcoming && e.groupLineUpcoming) }),
      /* @__PURE__ */ n(sn, { "aria-hidden": !0, className: e.groupChevron })
    ] }),
    /* @__PURE__ */ s(I.Panel, { className: r(e.fold, e.foldSlack), children: [
      /* @__PURE__ */ n("ol", { children: i.map((_, h) => /* @__PURE__ */ n(De, { item: _, rail: h < i.length - 1 || d.length > 0, company: a, onJump: o }, _.id)) }),
      d.length > 0 ? /* @__PURE__ */ n(ql, { items: d, company: a, onJump: o }) : null
    ] })
  ] });
}
function ql({ items: t, company: a, onJump: o }) {
  const [l, c] = N(!1), i = `${t.length} upcoming ${t.length === 1 ? "activity" : "activities"}`;
  return /* @__PURE__ */ s(I.Root, { open: l, onOpenChange: c, children: [
    /* @__PURE__ */ n(I.Panel, { className: r(e.fold, e.foldSlack), children: /* @__PURE__ */ n("ol", { children: t.map((d) => /* @__PURE__ */ n(De, { item: d, rail: !0, company: a, onJump: o }, d.id)) }) }),
    /* @__PURE__ */ s("div", { className: e.showMore, children: [
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.showMoreGutter }),
      /* @__PURE__ */ s(I.Trigger, { className: e.showMoreButton, children: [
        /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.showMoreIcons, children: [
          /* @__PURE__ */ n(ln, { className: r(e.swap, e.swapOver, !l && e.swapOut) }),
          /* @__PURE__ */ n(on, { className: r(e.swap, l && e.swapOut) })
        ] }),
        /* @__PURE__ */ s("span", { className: e.showMoreLabels, children: [
          /* @__PURE__ */ s("span", { "aria-hidden": l, className: r(e.showMoreLabel, l && e.hidden0), children: [
            "Show ",
            i
          ] }),
          /* @__PURE__ */ s("span", { "aria-hidden": !l, className: r(e.showMoreLabel, !l && e.hidden0), children: [
            "Hide ",
            i
          ] })
        ] })
      ] })
    ] })
  ] });
}
function De({ item: t, rail: a, company: o, onJump: l }) {
  return /* @__PURE__ */ s("li", { className: r(e.row, a && e.rowRail), children: [
    /* @__PURE__ */ n(Vl, { kind: t.kind }),
    /* @__PURE__ */ s("div", { className: e.rowBody, children: [
      /* @__PURE__ */ s("div", { className: e.rowLine, children: [
        /* @__PURE__ */ n("div", { className: e.sentence, children: /* @__PURE__ */ n(Yl, { item: t, company: o, onJump: l }) }),
        /* @__PURE__ */ n("time", { dateTime: t.at, className: r(e.chip, e.when), children: t.when })
      ] }),
      /* @__PURE__ */ n(Zl, { item: t })
    ] })
  ] });
}
const Kl = { Proposal: "violet", Negotiation: "orange", Won: "green" };
function Z({ stage: t }) {
  return /* @__PURE__ */ s("span", { className: r(e.token, e.tokenStatic), children: [
    /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.stageDot, style: { background: `var(--tone-${Kl[t]}-solid)` } }),
    t
  ] });
}
function Yl({ item: t, company: a, onJump: o }) {
  switch (t.kind) {
    case "event": {
      const l = t.guests.length;
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(Jl, { item: t }),
        t.status === "Scheduled" ? `${l === 1 ? "is" : "are"} invited to a meeting` : "met"
      ] });
    }
    case "task":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(C, { id: t.actor }),
        t.done ? "completed a task" : "has a task",
        /* @__PURE__ */ s("span", { className: r(e.token, e.tokenStatic, t.done && e.tokenDone), children: [
          t.done ? /* @__PURE__ */ n(fe, { "aria-hidden": !0, className: e.taskDoneIcon }) : /* @__PURE__ */ n(mn, { "aria-hidden": !0 }),
          /* @__PURE__ */ n("span", { className: e.truncate, children: t.title })
        ] })
      ] });
    case "file":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(C, { id: t.actor }),
        "added",
        /* @__PURE__ */ s(W, { href: t.href, children: [
          /* @__PURE__ */ n(dn, { "aria-hidden": !0 }),
          /* @__PURE__ */ n("span", { className: e.truncate, children: t.file })
        ] }),
        "to",
        /* @__PURE__ */ s("button", { type: "button", onClick: () => o("files"), className: r(e.token, e.tokenButton), children: [
          /* @__PURE__ */ n(ge, { "aria-hidden": !0 }),
          "Files"
        ] })
      ] });
    case "list":
      return /* @__PURE__ */ s(g, { children: [
        /* @__PURE__ */ n(C, { id: t.actor }),
        "added",
        /* @__PURE__ */ s(W, { href: a.href, children: [
          /* @__PURE__ */ n($, { logo: a.logo, name: a.name, className: e.tokenMark }),
          a.name
        ] }),
        "to",
        /* @__PURE__ */ s(W, { href: t.href, children: [
          /* @__PURE__ */ n(rn, { "aria-hidden": !0 }),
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
        /* @__PURE__ */ n(cn, { "aria-hidden": !0, className: r(e.arrow, e.flipRtl) }),
        /* @__PURE__ */ n("span", { className: e.srOnly, children: "to" }),
        /* @__PURE__ */ n(Z, { stage: t.to })
      ] });
  }
}
function Zl({ item: t }) {
  return t.kind === "event" ? /* @__PURE__ */ n("div", { className: r(e.card, e.eventCard), children: /* @__PURE__ */ s("div", { className: e.eventInner, children: [
    /* @__PURE__ */ s("div", { className: e.eventText, children: [
      /* @__PURE__ */ s("span", { className: r(e.chip, t.status === "Scheduled" ? e.statusScheduled : e.statusDone), children: [
        /* @__PURE__ */ n(_n, { "aria-hidden": !0, strokeWidth: 1.5 }),
        t.status
      ] }),
      /* @__PURE__ */ n("p", { dir: "auto", className: e.eventTitle, children: t.title }),
      /* @__PURE__ */ n("p", { dir: "ltr", className: e.eventTime, children: t.time })
    ] }),
    /* @__PURE__ */ n("span", { className: e.eventFaces, children: /* @__PURE__ */ n(Fe, { ids: t.guests.map((a) => a.id), max: 4 }) })
  ] }) }) : t.kind === "comment" ? /* @__PURE__ */ n("p", { dir: "auto", className: r(e.card, e.commentCard), children: t.text }) : t.kind === "note" || t.kind === "email" ? /* @__PURE__ */ s("div", { className: r(e.card, e.noteCard), children: [
    /* @__PURE__ */ n("p", { dir: "auto", className: e.noteTitle, children: t.kind === "note" ? t.title : t.subject }),
    /* @__PURE__ */ n("p", { dir: "auto", className: e.noteText, children: t.kind === "note" ? t.text : t.snippet }),
    t.kind === "email" && t.replies ? /* @__PURE__ */ s("p", { className: e.noteReplies, children: [
      t.replies,
      " messages in thread"
    ] }) : null
  ] }) : null;
}
const $e = {
  yes: { label: "Going", icon: Fn, className: e.rsvpYes },
  maybe: { label: "Maybe", icon: xn, className: e.rsvpMaybe },
  pending: { label: "Awaiting", icon: On, className: e.rsvpPending }
};
function Jl({ item: t }) {
  const a = t.guests.length, o = ["yes", "maybe", "pending"].map((l) => [l, t.guests.filter((c) => c.rsvp === l).length]).filter(([, l]) => l > 0).map(([l, c]) => `${c} ${$e[l].label.toLowerCase()}`).join(" · ");
  return /* @__PURE__ */ s(El, { children: [
    /* @__PURE__ */ s(Hl, { className: e.guestsTrigger, children: [
      /* @__PURE__ */ n(Fe, { ids: t.guests.map((l) => l.id) }),
      a === 1 ? "1 person" : `${a} people`
    ] }),
    /* @__PURE__ */ s(Gl, { align: "start", sideOffset: 6, "aria-label": `Guests for ${t.title}`, className: r(e.popup, e.guests), children: [
      /* @__PURE__ */ s("div", { className: e.guestsHead, children: [
        /* @__PURE__ */ n("p", { className: e.guestsTitle, children: t.title }),
        /* @__PURE__ */ n("p", { className: e.guestsTally, children: o })
      ] }),
      /* @__PURE__ */ n("ul", { children: t.guests.map((l) => /* @__PURE__ */ n(Ql, { id: l.id, rsvp: l.rsvp }, l.id)) })
    ] })
  ] });
}
function Ql({ id: t, rsvp: a }) {
  const o = b(t), l = $e[a];
  return /* @__PURE__ */ s("li", { className: e.guest, children: [
    /* @__PURE__ */ n(y, { id: t, size: 28 }),
    /* @__PURE__ */ s("div", { className: e.guestText, children: [
      /* @__PURE__ */ n("p", { className: e.guestName, children: o.name }),
      /* @__PURE__ */ n("p", { className: e.guestRole, children: o.role })
    ] }),
    /* @__PURE__ */ s("span", { className: e.rsvp, children: [
      /* @__PURE__ */ n(l.icon, { "aria-hidden": !0, className: r(e.rsvpIcon, l.className) }),
      l.label
    ] })
  ] });
}
function v({ icon: t, label: a, children: o }) {
  return /* @__PURE__ */ s("div", { className: e.fact, children: [
    /* @__PURE__ */ s("dt", { className: e.factLabel, children: [
      /* @__PURE__ */ n(t, { "aria-hidden": !0, className: e.factIcon, strokeWidth: 1.75 }),
      a
    ] }),
    /* @__PURE__ */ n("dd", { className: e.factValue, children: o })
  ] });
}
function j({ title: t, children: a, aside: o }) {
  return /* @__PURE__ */ s("section", { "aria-label": t, className: e.detailsSection, children: [
    /* @__PURE__ */ s("div", { className: e.detailsSectionHead, children: [
      /* @__PURE__ */ n("h3", { className: e.groupLabel, children: t }),
      o
    ] }),
    a
  ] });
}
function he({ company: t, onClose: a }) {
  const o = b(t.owner);
  return /* @__PURE__ */ s("div", { className: e.details, children: [
    /* @__PURE__ */ s("div", { className: e.detailsHead, children: [
      /* @__PURE__ */ n("h2", { className: e.detailsTitle, children: "Record details" }),
      a ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Close details", onClick: a, className: r(e.iconButton, e.detailsClose), children: /* @__PURE__ */ n(un, { "aria-hidden": !0 }) }) : null
    ] }),
    /* @__PURE__ */ s("dl", { className: e.facts, children: [
      /* @__PURE__ */ n(v, { icon: hn, label: "Domain", children: /* @__PURE__ */ s("a", { href: `https://${t.domain}`, target: "_blank", rel: "noreferrer", className: r(e.domain, e.focusRing), children: [
        t.domain,
        /* @__PURE__ */ n(pn, { "aria-hidden": !0, className: r(e.arrow, e.flipRtl) })
      ] }) }),
      /* @__PURE__ */ n(v, { icon: kn, label: "Categories", children: t.categories.map((l) => /* @__PURE__ */ n("span", { className: e.chip, children: l }, l)) }),
      /* @__PURE__ */ n(v, { icon: gn, label: "Location", children: t.location }),
      /* @__PURE__ */ n(v, { icon: Ne, label: "Employees", children: /* @__PURE__ */ n("span", { className: e.nums, children: t.employees }) }),
      /* @__PURE__ */ n(v, { icon: de, label: "Est. ARR", children: /* @__PURE__ */ n("span", { className: e.nums, children: t.arr }) }),
      /* @__PURE__ */ n(v, { icon: fn, label: "Founded", children: /* @__PURE__ */ n("span", { className: e.nums, children: t.founded }) }),
      /* @__PURE__ */ n(v, { icon: be, label: "Owner", children: /* @__PURE__ */ s("span", { className: e.owner, children: [
        /* @__PURE__ */ n(y, { id: t.owner }),
        o.name
      ] }) }),
      /* @__PURE__ */ n(v, { icon: Nn, label: "Connection", children: /* @__PURE__ */ n(Pe, { level: t.strength.level }) })
    ] }),
    /* @__PURE__ */ n(j, { title: "About", children: /* @__PURE__ */ n("p", { dir: "auto", className: e.about, children: t.about }) }),
    /* @__PURE__ */ n(j, { title: "Deal", aside: /* @__PURE__ */ s("span", { className: e.dealClosed, children: [
      "Closed ",
      t.deal.closed
    ] }), children: /* @__PURE__ */ s("a", { href: t.deal.href, className: r(e.deal, e.focusRing), children: [
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.dealIcon, children: /* @__PURE__ */ n(de, {}) }),
      /* @__PURE__ */ s("span", { className: e.dealText, children: [
        /* @__PURE__ */ n("span", { className: e.dealName, children: t.deal.name }),
        /* @__PURE__ */ s("span", { className: e.dealSub, children: [
          zn(t.deal.value),
          " · ",
          t.deal.seats,
          " seats"
        ] })
      ] }),
      /* @__PURE__ */ n(Z, { stage: t.deal.stage })
    ] }) }),
    /* @__PURE__ */ n(j, { title: "Lists", children: /* @__PURE__ */ n("ul", { className: e.detailLists, children: t.lists.map((l) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ s("a", { href: l.href, className: r(e.detailList, e.focusRing), children: [
      /* @__PURE__ */ n(Pn, { "aria-hidden": !0, className: e.detailListIcon }),
      /* @__PURE__ */ n("span", { className: e.detailListName, children: l.name }),
      /* @__PURE__ */ n("span", { className: e.chip, children: l.status })
    ] }) }, l.name)) }) })
  ] });
}
function Xl({ team: t }) {
  return /* @__PURE__ */ n("ul", { className: e.team, children: t.map(({ id: a, strength: o }) => /* @__PURE__ */ n(eo, { id: a, strength: o }, a)) });
}
function eo({ id: t, strength: a }) {
  const o = b(t);
  return /* @__PURE__ */ s("li", { className: e.teamRow, children: [
    /* @__PURE__ */ n(y, { id: t, size: 36 }),
    /* @__PURE__ */ s("div", { className: e.teamText, children: [
      /* @__PURE__ */ n("p", { className: e.teamName, children: o.name }),
      /* @__PURE__ */ n("p", { className: e.teamRole, children: o.role })
    ] }),
    /* @__PURE__ */ n("a", { href: `mailto:${o.email}`, className: r(e.teamEmail, e.focusRing), children: o.email }),
    /* @__PURE__ */ n("span", { className: e.teamSignal, children: /* @__PURE__ */ n(Pe, { level: a }) })
  ] });
}
const no = "_layer_un5np_8", to = "_viewport_un5np_8", ao = "_backdrop_un5np_32", so = "_popup_un5np_74", lo = "_title_un5np_109", R = {
  layer: no,
  viewport: to,
  backdrop: ao,
  popup: so,
  title: lo
}, Ee = f.createContext({ present: !1, container: null, side: "right" });
function oo(t, a) {
  const [o, l] = f.useState(!1), c = t ?? o, [i, d] = f.useState(c);
  return c && !i && d(!0), {
    open: c,
    present: i,
    onOpenChange(_, h) {
      a?.(_, h), h.isCanceled || l(_);
    },
    onOpenChangeComplete(_) {
      _ || d(!1);
    }
  };
}
function co({ side: t = "right", container: a, open: o, onOpenChange: l, ...c }) {
  const i = oo(o, l);
  return /* @__PURE__ */ n(Ee.Provider, { value: { present: i.present, container: a, side: t }, children: /* @__PURE__ */ n(L.Root, { swipeDirection: t, ...c, open: i.open, onOpenChange: i.onOpenChange, onOpenChangeComplete: i.onOpenChangeComplete }) });
}
const He = (...t) => t.filter(Boolean).join(" ");
function ro({ className: t, initialFocus: a = !0, ...o }) {
  const { present: l, container: c, side: i } = f.useContext(Ee);
  return l ? /* @__PURE__ */ s(g, { children: [
    /* @__PURE__ */ n("span", { className: R.layer, "data-side": i, children: /* @__PURE__ */ n(L.Backdrop, { "data-slot": "drawer-backdrop", className: R.backdrop }) }),
    /* @__PURE__ */ n(L.Portal, { container: c, children: /* @__PURE__ */ n(L.Viewport, { "data-slot": "drawer-viewport", "data-side": i, className: R.viewport, children: /* @__PURE__ */ n(L.Popup, { "data-slot": "drawer-content", "data-side": i, initialFocus: a, className: He(R.popup, t), ...o }) }) })
  ] }) : null;
}
function io({ className: t, ...a }) {
  return /* @__PURE__ */ n(L.Title, { "data-slot": "drawer-title", className: He(R.title, t), ...a });
}
function mo({ me: t, onProfile: a, onSignOut: o }) {
  const l = b(t), c = q(null), [i, d] = N(!1), _ = () => matchMedia("(prefers-color-scheme: dark)").matches, h = (u) => {
    const k = getComputedStyle(u).colorScheme.split(" ");
    return k.includes("dark") && (!k.includes("light") || _());
  }, p = (u) => {
    const k = document.documentElement;
    k.classList.toggle("dark", u), k.classList.toggle("light", !u && _()), d(u);
  };
  return /* @__PURE__ */ s("div", { ref: c, className: e.account, children: [
    /* @__PURE__ */ n(y, { id: t, size: 32 }),
    /* @__PURE__ */ s("span", { className: e.accountText, children: [
      /* @__PURE__ */ n("span", { className: e.accountName, children: l.name }),
      /* @__PURE__ */ n("span", { className: e.accountEmail, children: l.email })
    ] }),
    /* @__PURE__ */ s(Ie, { onOpenChange: (u) => u && c.current && d(h(c.current)), children: [
      /* @__PURE__ */ n(ye, { "aria-label": "Account", className: r(e.iconButton, e.accountTrigger), children: /* @__PURE__ */ n(bn, { "aria-hidden": !0 }) }),
      /* @__PURE__ */ s(Re, { align: "end", side: "top", sideOffset: 6, className: r(e.popup, e.accountMenu), children: [
        a ? /* @__PURE__ */ s(K, { onSelect: () => a(), className: e.menuItem, children: [
          /* @__PURE__ */ n(be, { "aria-hidden": !0 }),
          "Your profile"
        ] }) : null,
        /* @__PURE__ */ s(Be, { checked: i, onCheckedChange: p, closeOnSelect: !1, className: e.menuItem, children: [
          /* @__PURE__ */ n(vn, { "aria-hidden": !0 }),
          /* @__PURE__ */ n("span", { className: e.grow, children: "Dark mode" }),
          /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.switchTrack, children: /* @__PURE__ */ n("span", { className: e.switchKnob }) })
        ] }),
        o ? /* @__PURE__ */ s(g, { children: [
          /* @__PURE__ */ n(Oe, { className: e.menuSeparator }),
          /* @__PURE__ */ s(K, { onSelect: () => o(), className: e.menuItem, children: [
            /* @__PURE__ */ n(wn, { "aria-hidden": !0, className: e.flipRtl }),
            "Sign out"
          ] })
        ] }) : null
      ] })
    ] })
  ] });
}
function pe({ nav: t, workspaces: a, workspace: o, onWorkspace: l, onCreateWorkspace: c, onWorkspaceSettings: i, me: d, onProfile: _, onSignOut: h, onHide: p, hideButtonRef: u, onClose: k }) {
  const S = b(d).email, E = a.map((T) => ({ id: T.id, label: T.name, description: T.members, mark: /* @__PURE__ */ n(Fl, { workspace: T }) })), H = i ? [{ label: "Workspace settings", icon: /* @__PURE__ */ n(Cn, { "aria-hidden": !0 }), onSelect: i }] : [];
  return /* @__PURE__ */ n(
    En,
    {
      label: "Workspace",
      current: t.current,
      header: /* @__PURE__ */ n(
        Hn,
        {
          items: E,
          value: o,
          onValueChange: l,
          onCreate: c,
          menuHeader: S ? /* @__PURE__ */ s(g, { children: [
            "Signed in as ",
            S
          ] }) : void 0,
          actions: H
        }
      ),
      search: { hotkey: !0 },
      views: t.views,
      secondary: t.secondary,
      footer: /* @__PURE__ */ n(mo, { me: d, onProfile: _, onSignOut: h }),
      onHide: p,
      hideButtonRef: u,
      onClose: k
    }
  );
}
const ke = [
  { id: "activity", label: "Activity", icon: Mn },
  { id: "emails", label: "Emails", icon: ve, filter: "emails" },
  { id: "files", label: "Files", icon: ge, filter: "files" },
  { id: "notes", label: "Notes", icon: In, filter: "notes" },
  { id: "team", label: "Team", icon: Ne },
  { id: "tasks", label: "Tasks", icon: fe, filter: "tasks" }
];
function _o(t) {
  const [a, o] = N(null);
  return nn(() => {
    if (!t) return;
    const l = () => o(t.clientWidth);
    l();
    const c = new ResizeObserver(l);
    return c.observe(t), () => c.disconnect();
  }, [t]), a;
}
function Ro({
  company: t,
  people: a,
  me: o,
  activity: l,
  breadcrumbs: c = [],
  nav: i,
  workspaces: d,
  workspace: _,
  defaultWorkspace: h,
  onWorkspaceChange: p,
  onCreateWorkspace: u,
  onWorkspaceSettings: k,
  onProfile: S,
  onSignOut: E,
  starred: H,
  defaultStarred: T = !1,
  onStarredChange: Ge,
  className: Ae
}) {
  const [Ue, G] = N("activity"), [X, ee] = N(M), [Ve, O] = N(!1), [We, x] = N(!1), [je, ze] = me(_, h ?? d[0]?.id ?? "", p), [F, qe] = N(!0), [A, Ke] = N(null), ne = q(null), te = q(null), [Ye, Ze] = me(H, T, Ge), P = _o(A), ae = P === null || P >= 1024, se = P === null || P >= 1280, le = Xe(), oe = _e(l, V(X)), ce = (m) => G(m), re = { nav: i, workspaces: d, workspace: je, onWorkspace: ze, onCreateWorkspace: u, onWorkspaceSettings: k, me: o, onProfile: S, onSignOut: E };
  en(() => {
    ae && O(!1), se && x(!1);
  }, [ae, se]);
  const ie = (m) => {
    qe(m), requestAnimationFrame(() => (m ? ne : te).current?.focus());
  };
  return /* @__PURE__ */ n(Rl, { value: a, children: /* @__PURE__ */ s("div", { ref: Ke, className: r(e.screen, Ae), children: [
    /* @__PURE__ */ n("div", { inert: !F, className: r(e.rail, !F && e.railFolded), children: /* @__PURE__ */ n(pe, { ...re, onHide: () => ie(!1), hideButtonRef: ne }) }),
    /* @__PURE__ */ s("div", { className: r(e.page, !F && e.pageFolded), children: [
      /* @__PURE__ */ s("header", { className: e.topbar, children: [
        /* @__PURE__ */ n("button", { type: "button", "aria-label": "Open navigation", "aria-haspopup": "dialog", onClick: () => O(!0), className: r(e.iconButton, e.navOpen), children: /* @__PURE__ */ n(Sn, { "aria-hidden": !0 }) }),
        /* @__PURE__ */ n("button", { ref: te, type: "button", "aria-label": "Show sidebar", onClick: () => ie(!0), className: r(e.iconButton, e.railShow, !F && e.railShowVisible), children: /* @__PURE__ */ n(Tn, { "aria-hidden": !0, className: e.flipRtl }) }),
        /* @__PURE__ */ n("nav", { "aria-label": "Breadcrumb", className: e.crumbs, children: /* @__PURE__ */ s("ol", { className: e.crumbList, children: [
          c.map((m, w) => {
            const D = w === c.length - 1 ? e.hideBelowSm : e.hideBelowMd;
            return /* @__PURE__ */ s("li", { className: r(e.crumbItem, D), children: [
              /* @__PURE__ */ s("a", { href: m.href, className: e.crumb, children: [
                m.icon ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.crumbIcon, children: m.icon }) : null,
                m.label
              ] }),
              /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.crumbSlash, children: "/" })
            ] }, m.href);
          }),
          /* @__PURE__ */ s("li", { className: e.crumbHere, children: [
            /* @__PURE__ */ n($, { logo: t.logo, name: t.name, className: e.crumbMark }),
            /* @__PURE__ */ n("span", { "aria-current": "page", className: e.crumbName, children: t.name })
          ] })
        ] }) }),
        /* @__PURE__ */ s("div", { className: e.topbarEnd, children: [
          /* @__PURE__ */ n(ho, { name: t.name, on: Ye, onChange: Ze }),
          /* @__PURE__ */ n("button", { type: "button", "aria-label": "Show record details", "aria-haspopup": "dialog", onClick: () => x(!0), className: r(e.iconButton, e.detailsOpen), children: /* @__PURE__ */ n(Ln, { "aria-hidden": !0 }) })
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: e.body, children: [
        /* @__PURE__ */ s("main", { "aria-labelledby": le, className: e.main, children: [
          /* @__PURE__ */ n(uo, { titleId: le, company: t, onEmails: () => G("emails") }),
          /* @__PURE__ */ s(An, { value: Ue, onValueChange: (m) => G(m), children: [
            /* @__PURE__ */ n("div", { className: e.tabBar, children: /* @__PURE__ */ n(Un, { "aria-label": `${t.name} record`, children: ke.map((m) => {
              const w = m.filter ? Y(l, V([m.filter])) : m.id === "team" ? t.team.length : null;
              return /* @__PURE__ */ s(Vn, { value: m.id, className: e.tab, children: [
                /* @__PURE__ */ n(m.icon, { "aria-hidden": !0, className: e.tabIcon }),
                m.label,
                w !== null ? /* @__PURE__ */ n("span", { className: e.tabCount, children: w }) : null
              ] }, m.id);
            }) }) }),
            /* @__PURE__ */ s(U, { value: "activity", className: e.panel, children: [
              /* @__PURE__ */ n(z, { title: "Activity", children: /* @__PURE__ */ n(Wl, { groups: l, shown: X, onShown: ee }) }),
              oe.length === 0 ? /* @__PURE__ */ n(jl, { onReset: () => ee(M) }) : /* @__PURE__ */ n(ue, { groups: oe, company: t, onJump: ce })
            ] }),
            ke.filter((m) => m.filter).map((m) => {
              const w = V([m.filter]), D = Y(l, w);
              return /* @__PURE__ */ s(U, { value: m.id, className: e.panel, children: [
                /* @__PURE__ */ n(z, { title: m.label, children: /* @__PURE__ */ n("p", { className: e.panelCount, children: D === 1 ? "1 item" : `${D} items` }) }),
                /* @__PURE__ */ n(ue, { groups: _e(l, w), company: t, onJump: ce })
              ] }, m.id);
            }),
            /* @__PURE__ */ s(U, { value: "team", className: e.panel, children: [
              /* @__PURE__ */ n(z, { title: "Team", children: /* @__PURE__ */ s("p", { className: e.panelCount, children: [
                t.team.length,
                " people"
              ] }) }),
              /* @__PURE__ */ n(Xl, { team: t.team })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ n("aside", { "aria-label": "Record details", className: e.aside, children: /* @__PURE__ */ n(he, { company: t }) })
      ] })
    ] }),
    /* @__PURE__ */ n(Gn, { side: "left", container: A, open: Ve, onOpenChange: O, children: /* @__PURE__ */ n(pe, { ...re, onClose: () => O(!1) }) }),
    /* @__PURE__ */ n(co, { side: "right", container: A, open: We, onOpenChange: x, children: /* @__PURE__ */ s(ro, { className: e.detailsSheet, children: [
      /* @__PURE__ */ n(io, { className: e.srOnly, children: "Record details" }),
      /* @__PURE__ */ n(he, { company: t, onClose: () => x(!1) })
    ] }) })
  ] }) });
}
function z({ title: t, children: a }) {
  return /* @__PURE__ */ s("div", { className: e.panelHead, children: [
    /* @__PURE__ */ n("h2", { className: e.panelTitle, children: t }),
    a
  ] });
}
function uo({ titleId: t, company: a, onEmails: o }) {
  const l = a.strength, c = b(l.with).name, i = b(a.lastEmail.from).name;
  return /* @__PURE__ */ s("div", { className: e.record, children: [
    /* @__PURE__ */ s("div", { className: e.recordId, children: [
      /* @__PURE__ */ n(xl, { logo: a.logo, name: a.name, className: e.recordLogo }),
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
      /* @__PURE__ */ n(Wn, { content: l.basis, children: /* @__PURE__ */ s("button", { type: "button", className: r(e.chip, e.chipStatic, e.focusRing), children: [
        /* @__PURE__ */ n($n, { "aria-hidden": !0, className: e.strengthIcon }),
        l.level,
        " with ",
        c
      ] }) }),
      /* @__PURE__ */ s("button", { type: "button", onClick: o, className: r(e.chip, e.chipButton, e.press, e.focusRing), children: [
        /* @__PURE__ */ n(ve, { "aria-hidden": !0, strokeWidth: 1.5 }),
        /* @__PURE__ */ n("span", { className: e.srOnly, children: "Last email from" }),
        i,
        /* @__PURE__ */ n("span", { className: e.chipFaint, children: a.lastEmail.when })
      ] })
    ] })
  ] });
}
function ho({ name: t, on: a, onChange: o }) {
  return /* @__PURE__ */ n("button", { type: "button", "aria-pressed": a, "aria-label": `Star ${t}`, onClick: () => o(!a), className: r(e.iconButton, e.star), children: /* @__PURE__ */ s("span", { "aria-hidden": !0, className: e.starIcons, children: [
    /* @__PURE__ */ n(Dn, { className: r(e.swap, e.swapOver, e.starFill, !a && e.swapOut) }),
    /* @__PURE__ */ n(yn, { className: r(e.swap, a && e.swapOut), strokeWidth: 1.75 })
  ] }) });
}
export {
  Ro as CrmCompany,
  Ol as CrmFace
};
