import "../nav-sidebar.css";
import "../pui-foundation.css";
import { jsx as n, jsxs as i, Fragment as z } from "react/jsx-runtime";
import { c as J } from "./keyboard-CWo-RCLL.js";
import { inputHints as Y, isComposing as Z, ariaKeyshortcuts as ee, formatShortcut as ne } from "@ui-sdk/core";
import * as _ from "react";
import { useState as C, useRef as ae, useSyncExternalStore as re, useEffect as te } from "react";
import { Collapsible as b } from "@base-ui/react/collapsible";
import { IconSelector as se, IconCheck as oe, IconPlus as ce, IconSearch as le, IconX as H, IconLayoutSidebarLeftCollapse as ie, IconChevronDown as V } from "@tabler/icons-react";
import { Badge as ue } from "../badge.js";
import { c as de } from "./pui-provider-gvoA7KjG.js";
import { SegmentedControl as pe } from "../segmented-control.js";
/* empty css                        */
import { Drawer as w } from "@base-ui/react/drawer";
import { usePuiPortalProps as G } from "../theme.js";
import { Menu as p } from "@base-ui/react/menu";
import { mergeProps as he } from "@base-ui/react/merge-props";
const me = "_sidebar_zpeav_7", _e = "_switcher_zpeav_8", fe = "_menu_zpeav_9", ve = "_srOnly_zpeav_43", we = "_head_zpeav_57", be = "_iconButton_zpeav_67", ke = "_hide_zpeav_107", Ne = "_search_zpeav_118", ge = "_searchIcon_zpeav_124", Ce = "_searchInput_zpeav_134", ze = "_searchClear_zpeav_168", Se = "_searchKbd_zpeav_182", Ie = "_resultsStatus_zpeav_200", ye = "_resultsClear_zpeav_208", Oe = "_views_zpeav_236", xe = "_scroll_zpeav_242", Me = "_group_zpeav_250", Pe = "_links_zpeav_254", $e = "_tree_zpeav_255", Be = "_row_zpeav_270", Te = "_icon_zpeav_67", Le = "_label_zpeav_327", Re = "_count_zpeav_335", Ee = "_meta_zpeav_336", De = "_trail_zpeav_337", He = "_unread_zpeav_355", Ke = "_dot_zpeav_368", Fe = "_chevronBox_zpeav_383", Ve = "_chevron_zpeav_383", Ge = "_sectionTrigger_zpeav_399", We = "_fold_zpeav_404", je = "_treeItem_zpeav_462", qe = "_foot_zpeav_506", Ue = "_switcherMark_zpeav_555", Qe = "_workspaceMark_zpeav_556", Xe = "_switcherName_zpeav_574", Ae = "_switcherChevron_zpeav_581", Je = "_menuLabel_zpeav_617", Ye = "_menuHeader_zpeav_618", Ze = "_menuSeparator_zpeav_637", en = "_menuItem_zpeav_644", nn = "_workspace_zpeav_556", an = "_workspaceText_zpeav_684", rn = "_workspaceName_zpeav_689", tn = "_workspaceDescription_zpeav_698", sn = "_workspaceCheck_zpeav_709", a = {
  sidebar: me,
  switcher: _e,
  menu: fe,
  srOnly: ve,
  head: we,
  iconButton: be,
  hide: ke,
  search: Ne,
  searchIcon: ge,
  searchInput: Ce,
  searchClear: ze,
  searchKbd: Se,
  resultsStatus: Ie,
  resultsClear: ye,
  views: Oe,
  scroll: xe,
  group: Me,
  links: Pe,
  tree: $e,
  row: Be,
  icon: Te,
  label: Le,
  count: Re,
  meta: Ee,
  trail: De,
  unread: He,
  dot: Ke,
  chevronBox: Fe,
  chevron: Ve,
  sectionTrigger: Ge,
  fold: We,
  treeItem: je,
  foot: qe,
  switcherMark: Ue,
  workspaceMark: Qe,
  switcherName: Xe,
  switcherChevron: Ae,
  menuLabel: Je,
  menuHeader: Ye,
  menuSeparator: Ze,
  menuItem: en,
  workspace: nn,
  workspaceText: an,
  workspaceName: rn,
  workspaceDescription: tn,
  workspaceCheck: sn
}, on = "_backdrop_1apvx_9", cn = "_viewport_1apvx_10", ln = "_popup_1apvx_65", un = "_title_1apvx_101", O = {
  backdrop: on,
  viewport: cn,
  popup: ln,
  title: un
};
function Fn({ open: e, onOpenChange: r, side: t = "left", container: s, label: o = "Navigation", children: u }) {
  const d = G(), c = s ? "" : void 0;
  return /* @__PURE__ */ n(w.Root, { swipeDirection: t, open: e, onOpenChange: (f) => r(f), children: /* @__PURE__ */ i(w.Portal, { ...d, container: s ?? void 0, children: [
    /* @__PURE__ */ n(w.Backdrop, { "data-side": t, "data-contained": c, className: O.backdrop }),
    /* @__PURE__ */ n(w.Viewport, { "data-side": t, "data-contained": c, className: O.viewport, children: /* @__PURE__ */ i(w.Popup, { "data-side": t, initialFocus: !0, className: O.popup, children: [
      /* @__PURE__ */ n(w.Title, { className: O.title, children: o }),
      u
    ] }) })
  ] }) });
}
const W = _.createContext(!1);
function dn(e, r, t, s) {
  const [o, u] = _.useState(r ?? !1), d = e ?? o, [c, f] = _.useState(d);
  return d && !c && f(!0), {
    present: c,
    onOpenChange(h, k) {
      t?.(h, k), k.isCanceled || u(h);
    },
    onOpenChangeComplete(h) {
      h || f(!1), s?.(h);
    }
  };
}
function pn() {
  const e = _.useContext(W), [r, t] = _.useState(null), s = !!r?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return { anchor: e ? /* @__PURE__ */ n("span", { ref: t, style: { position: "fixed", zIndex: 50 } }) : null, container: e ? s ? void 0 : r : null };
}
function hn(e, r) {
  return (t, s) => {
    const o = { ...t, "data-open": s.open ? "" : void 0, "data-closed": s.open ? void 0 : "" };
    if (typeof e == "function") return e(o, s);
    if (e) {
      const u = e;
      return _.cloneElement(u, { ...he(o, u.props), ref: t.ref });
    }
    return _.createElement(r, o);
  };
}
function mn({ open: e, defaultOpen: r, onOpenChange: t, onOpenChangeComplete: s, modal: o = !1, ...u }) {
  const d = dn(e, r, t, s);
  return /* @__PURE__ */ n(W.Provider, { value: d.present, children: /* @__PURE__ */ n(p.Root, { open: e, defaultOpen: r, modal: o, onOpenChange: d.onOpenChange, onOpenChangeComplete: d.onOpenChangeComplete, ...u }) });
}
function _n({ render: e, ...r }) {
  return /* @__PURE__ */ n(p.Trigger, { "data-slot": "menu-trigger", render: hn(e, "button"), ...r });
}
function fn({ side: e, align: r = "start", sideOffset: t = 4, ...s }) {
  const o = G(), u = pn();
  return /* @__PURE__ */ i(z, { children: [
    u.anchor,
    /* @__PURE__ */ n(p.Portal, { ...o, container: u.container, children: /* @__PURE__ */ n(p.Positioner, { side: e, align: r, sideOffset: t, style: { zIndex: 50 }, children: /* @__PURE__ */ n(p.Popup, { "data-slot": "menu-content", ...s }) }) })
  ] });
}
function K({ closeOnSelect: e, onSelect: r, onClick: t, ...s }) {
  return /* @__PURE__ */ n(
    p.Item,
    {
      "data-slot": "menu-item",
      closeOnClick: e,
      onClick: (o) => {
        t?.(o), r && (r(o.nativeEvent), o.nativeEvent.defaultPrevented && o.preventBaseUIHandler());
      },
      ...s
    }
  );
}
function Vn({ closeOnSelect: e, ...r }) {
  return /* @__PURE__ */ n(p.CheckboxItem, { "data-slot": "menu-checkbox-item", closeOnClick: e, ...r });
}
function vn(e) {
  return /* @__PURE__ */ n(p.RadioGroup, { "data-slot": "menu-radio-group", ...e });
}
function wn({ closeOnSelect: e, ...r }) {
  return /* @__PURE__ */ n(p.RadioItem, { "data-slot": "menu-radio-item", closeOnClick: e, ...r });
}
function bn(e) {
  return /* @__PURE__ */ n(p.Group, { "data-slot": "menu-group", ...e });
}
function F(e) {
  return /* @__PURE__ */ n(p.Separator, { "data-slot": "menu-separator", ...e });
}
function Gn({ items: e, value: r, onValueChange: t, onCreate: s, menuHeader: o, actions: u = [] }) {
  const d = e.find((c) => c.id === r) ?? e[0];
  return d ? /* @__PURE__ */ i(mn, { children: [
    /* @__PURE__ */ i(_n, { "aria-label": `${d.label} workspace. Switch workspace`, className: a.switcher, children: [
      d.mark ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: a.switcherMark, children: d.mark }) : null,
      /* @__PURE__ */ n("span", { className: a.switcherName, children: d.label }),
      /* @__PURE__ */ n(se, { "aria-hidden": !0, className: a.switcherChevron })
    ] }),
    /* @__PURE__ */ i(fn, { align: "start", sideOffset: 6, className: a.menu, children: [
      o ? /* @__PURE__ */ i(z, { children: [
        /* @__PURE__ */ n("div", { className: a.menuHeader, children: o }),
        /* @__PURE__ */ n(F, { className: a.menuSeparator })
      ] }) : null,
      /* @__PURE__ */ i(bn, { "aria-label": "Workspaces", children: [
        /* @__PURE__ */ n("p", { "aria-hidden": !0, className: a.menuLabel, children: "Workspaces" }),
        /* @__PURE__ */ n(vn, { value: d.id, onValueChange: (c) => t(c), children: e.map((c) => /* @__PURE__ */ i(wn, { value: c.id, closeOnSelect: !0, className: `${a.menuItem} ${a.workspace}`, children: [
          c.mark ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: a.workspaceMark, children: c.mark }) : null,
          /* @__PURE__ */ i("span", { className: a.workspaceText, children: [
            /* @__PURE__ */ n("span", { className: a.workspaceName, children: c.label }),
            c.description ? /* @__PURE__ */ n("span", { className: a.workspaceDescription, children: c.description }) : null
          ] }),
          /* @__PURE__ */ n(oe, { "aria-hidden": !0, className: a.workspaceCheck })
        ] }, c.id)) })
      ] }),
      s || u.length ? /* @__PURE__ */ n(F, { className: a.menuSeparator }) : null,
      s ? /* @__PURE__ */ i(K, { onSelect: () => s(), className: a.menuItem, children: [
        /* @__PURE__ */ n(ce, { "aria-hidden": !0 }),
        "New workspace"
      ] }) : null,
      u.map((c) => /* @__PURE__ */ i(K, { onSelect: () => c.onSelect(), className: a.menuItem, children: [
        c.icon,
        c.label
      ] }, c.label))
    ] })
  ] }) : null;
}
const x = (e) => "children" in e, j = (e) => e.flatMap((r) => r.items.flatMap((t) => x(t) ? t.children : [t])), T = (e, r) => r !== void 0 && e.some((t) => t.href === r);
function kn(e) {
  const r = /* @__PURE__ */ new Map();
  for (const t of e)
    for (const s of t.groups)
      for (const o of s.items) {
        const u = s.title ?? (e.length > 1 ? t.label : void 0), d = x(o) ? o.children.map((c) => ({ link: c, icon: c.icon ?? o.icon, where: o.label })) : [{ link: o, icon: o.icon, where: u }];
        for (const c of d) r.has(c.link.href) || r.set(c.link.href, c);
      }
  return [...r.values()];
}
function q(e, r) {
  const [t, s] = C(e || r), [o, u] = C(r);
  return o !== r && (u(r), r && s(!0)), [t, s];
}
const Nn = () => () => {
}, gn = () => ne("mod+k");
function Wn(e) {
  const { label: r = "Main", current: t, search: s, header: o, secondary: u, footer: d, onHide: c, hideButtonRef: f, onClose: h, className: k } = e, m = e.views ?? [{ id: "main", label: "", groups: e.groups ?? [] }], L = (l) => m.find((v) => T(j(v.groups), l))?.id, [U, R] = C(() => e.defaultView ?? L(t) ?? m[0]?.id), [Q, X] = C(t);
  if (Q !== t) {
    X(t);
    const l = L(t);
    l && R(l);
  }
  const S = m.find((l) => l.id === U) ?? m[0], [N, P] = C(""), $ = ae(null), B = N.trim().toLowerCase(), g = B ? kn(m).filter((l) => l.link.label.toLowerCase().includes(B)) : [], A = re(Nn, gn, () => "⌘K"), I = !!s?.hotkey;
  te(() => {
    if (!I) return;
    const l = (v) => {
      const y = $.current;
      !J(v, "k") || !y?.offsetParent || (y.focus(), document.activeElement === y && (v.preventDefault(), y.select()));
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [I]);
  const E = () => {
    P(""), $.current?.focus();
  }, D = h ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Close navigation", onClick: h, className: a.iconButton, children: /* @__PURE__ */ n(H, { "aria-hidden": !0 }) }) : c ? /* @__PURE__ */ n("button", { ref: f, type: "button", "aria-label": "Hide sidebar", onClick: c, className: `${a.iconButton} ${a.hide}`, children: /* @__PURE__ */ n(ie, { "aria-hidden": !0 }) }) : null;
  return /* @__PURE__ */ i("nav", { "aria-label": r, className: k ? `${a.sidebar} ${k}` : a.sidebar, children: [
    o || D ? /* @__PURE__ */ i("div", { className: a.head, children: [
      o,
      D
    ] }) : null,
    s ? /* @__PURE__ */ i("div", { className: a.search, children: [
      /* @__PURE__ */ n(le, { "aria-hidden": !0, className: a.searchIcon }),
      /* @__PURE__ */ n(
        "input",
        {
          ref: $,
          type: "search",
          "aria-keyshortcuts": I ? ee("meta+k ctrl+k") : void 0,
          value: N,
          onChange: (l) => P(l.target.value),
          onKeyDown: (l) => {
            Z(l) || l.key === "Escape" && (N ? (l.stopPropagation(), P("")) : l.currentTarget.blur());
          },
          placeholder: s.placeholder ?? "Search",
          "aria-label": "Search the sidebar",
          ...Y("search"),
          spellCheck: !1,
          className: a.searchInput
        }
      ),
      N ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Clear search", onClick: E, className: `${a.iconButton} ${a.searchClear}`, children: /* @__PURE__ */ n(H, { "aria-hidden": !0 }) }) : I ? /* @__PURE__ */ n("kbd", { dir: "ltr", className: a.searchKbd, children: A }) : null
    ] }) : null,
    B ? (
      // Results replace the views while you type; they update in place, without motion.
      /* @__PURE__ */ i("div", { className: a.scroll, children: [
        /* @__PURE__ */ n("p", { role: "status", className: a.resultsStatus, children: g.length === 0 ? `No matches for “${N.trim()}”` : g.length === 1 ? "1 result" : `${g.length} results` }),
        g.length > 0 ? /* @__PURE__ */ n("ul", { className: a.links, children: g.map((l) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(M, { link: l.link, icon: l.icon, where: l.where, current: t }) }, l.link.href)) }) : /* @__PURE__ */ n("button", { type: "button", onClick: E, className: a.resultsClear, children: "Clear search" })
      ] })
    ) : /* @__PURE__ */ i(z, { children: [
      m.length > 1 && S ? /* @__PURE__ */ n("div", { className: a.views, children: /* @__PURE__ */ n(
        pe,
        {
          label: "Sidebar view",
          size: "sm",
          fullWidth: !0,
          value: S.id,
          onValueChange: (l) => {
            R(l), e.onViewChange?.(l);
          },
          options: m.map((l) => ({ value: l.id, label: l.label }))
        }
      ) }) : null,
      /* @__PURE__ */ n("div", { className: a.scroll, children: S?.groups.map((l, v) => /* @__PURE__ */ n(Cn, { group: l, current: t }, `${S.id}:${l.title ?? v}`)) })
    ] }),
    u?.length || d ? /* @__PURE__ */ i("div", { className: a.foot, children: [
      u?.length ? /* @__PURE__ */ n(In, { links: u, current: t }) : null,
      d ? /* @__PURE__ */ n("div", { children: d }) : null
    ] }) : null
  ] });
}
function Cn({ group: e, current: r }) {
  const t = /* @__PURE__ */ n("ul", { className: a.links, children: e.items.map((s) => /* @__PURE__ */ n("li", { children: x(s) ? /* @__PURE__ */ n(Sn, { folder: s, current: r }) : /* @__PURE__ */ n(M, { link: s, current: r }) }, x(s) ? `folder:${s.label}` : s.href)) });
  return e.title ? /* @__PURE__ */ n(zn, { title: e.title, defaultOpen: e.defaultOpen ?? !0, holdsCurrent: T(j([e]), r), children: t }) : /* @__PURE__ */ n("div", { className: a.group, children: t });
}
function zn({ title: e, defaultOpen: r, holdsCurrent: t, children: s }) {
  const [o, u] = q(r, t);
  return /* @__PURE__ */ i(b.Root, { open: o, onOpenChange: u, className: a.group, children: [
    /* @__PURE__ */ i(b.Trigger, { className: a.sectionTrigger, children: [
      e,
      /* @__PURE__ */ n(V, { "aria-hidden": !0, className: a.chevron })
    ] }),
    /* @__PURE__ */ n(b.Panel, { className: a.fold, children: s })
  ] });
}
function Sn({ folder: e, current: r }) {
  const [t, s] = q(e.defaultOpen ?? !1, T(e.children, r));
  return /* @__PURE__ */ i(b.Root, { open: t, onOpenChange: s, children: [
    /* @__PURE__ */ i(b.Trigger, { className: a.row, children: [
      e.icon ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: a.icon, children: e.icon }) : null,
      /* @__PURE__ */ n("span", { className: a.label, children: e.label }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: a.chevronBox, children: /* @__PURE__ */ n(V, { "aria-hidden": "true", className: a.chevron }) })
    ] }),
    /* @__PURE__ */ n(b.Panel, { className: a.fold, children: /* @__PURE__ */ n("ul", { className: a.tree, children: e.children.map((o) => /* @__PURE__ */ n("li", { className: a.treeItem, children: /* @__PURE__ */ n(M, { link: o, current: r }) }, o.href)) }) })
  ] });
}
function In({ links: e, current: r }) {
  return /* @__PURE__ */ n("ul", { className: a.links, children: e.map((t) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(M, { link: t, current: r }) }, t.href)) });
}
function M({ link: e, icon: r = e.icon, where: t, current: s }) {
  const o = typeof e.badge == "number";
  return /* @__PURE__ */ i(de, { href: e.href, "aria-current": e.href === s ? "page" : void 0, className: a.row, children: [
    r ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: a.icon, children: r }) : null,
    /* @__PURE__ */ n("span", { className: a.label, children: e.label }),
    e.unread && o ? /* @__PURE__ */ i(z, { children: [
      /* @__PURE__ */ n(ue, { size: "sm", pill: !0, className: a.unread, children: e.badge }),
      /* @__PURE__ */ n("span", { className: a.srOnly, children: " unread" })
    ] }) : /* @__PURE__ */ i(z, { children: [
      o ? /* @__PURE__ */ n("span", { className: a.count, children: e.badge }) : e.badge != null && e.badge !== !1 ? /* @__PURE__ */ n("span", { className: a.trail, children: e.badge }) : t ? /* @__PURE__ */ n("span", { className: a.meta, children: t }) : null,
      e.unread ? /* @__PURE__ */ n("span", { className: a.dot, children: /* @__PURE__ */ n("span", { className: a.srOnly, children: "Unread" }) }) : null
    ] })
  ] });
}
export {
  mn as M,
  Wn as N,
  _n as a,
  fn as b,
  Vn as c,
  F as d,
  K as e,
  Gn as f,
  Fn as g
};
