import "../nav-sidebar.css";
import "../pui-foundation.css";
import { jsx as n, jsxs as i, Fragment as C } from "react/jsx-runtime";
import { c as J } from "./keyboard-CWo-RCLL.js";
import { inputHints as Y, isComposing as Z, ariaKeyshortcuts as ee, formatShortcut as ne } from "@ui-sdk/core";
import * as _ from "react";
import { useState as g, useRef as re, useSyncExternalStore as ae, useEffect as te } from "react";
import { Collapsible as k } from "@base-ui/react/collapsible";
import { IconSelector as se, IconCheck as oe, IconPlus as ce, IconSearch as le, IconX as K, IconLayoutSidebarLeftCollapse as ie, IconChevronDown as G } from "@tabler/icons-react";
import { Badge as ue } from "../badge.js";
import { c as de } from "./pui-provider-gvoA7KjG.js";
import { SegmentedControl as he } from "../segmented-control.js";
/* empty css                        */
import { Drawer as b } from "@base-ui/react/drawer";
import { usePuiPortalProps as z } from "../theme.js";
import { Menu as h } from "@base-ui/react/menu";
import { mergeProps as pe } from "@base-ui/react/merge-props";
const me = "_sidebar_1xr8u_7", _e = "_switcher_1xr8u_8", fe = "_menu_1xr8u_9", we = "_srOnly_1xr8u_43", be = "_head_1xr8u_57", ke = "_iconButton_1xr8u_67", Ne = "_hide_1xr8u_107", ve = "_search_1xr8u_118", xe = "_searchIcon_1xr8u_124", ge = "_searchInput_1xr8u_134", Ce = "_searchClear_1xr8u_168", Se = "_searchKbd_1xr8u_182", Ie = "_resultsStatus_1xr8u_200", ye = "_resultsClear_1xr8u_208", Oe = "_views_1xr8u_236", Me = "_scroll_1xr8u_242", Pe = "_group_1xr8u_250", $e = "_links_1xr8u_254", Be = "_tree_1xr8u_255", Te = "_row_1xr8u_270", Le = "_icon_1xr8u_67", Re = "_label_1xr8u_328", Ee = "_count_1xr8u_336", De = "_meta_1xr8u_337", He = "_trail_1xr8u_338", Ke = "_unread_1xr8u_356", Fe = "_dot_1xr8u_369", Ve = "_chevronBox_1xr8u_384", Ge = "_chevron_1xr8u_384", ze = "_sectionTrigger_1xr8u_400", We = "_fold_1xr8u_405", je = "_treeItem_1xr8u_463", qe = "_foot_1xr8u_507", Ue = "_switcherMark_1xr8u_557", Qe = "_workspaceMark_1xr8u_558", Xe = "_switcherName_1xr8u_576", Ae = "_switcherChevron_1xr8u_583", Je = "_menuLabel_1xr8u_619", Ye = "_menuHeader_1xr8u_620", Ze = "_menuSeparator_1xr8u_639", en = "_menuItem_1xr8u_646", nn = "_workspace_1xr8u_558", rn = "_workspaceText_1xr8u_686", an = "_workspaceName_1xr8u_691", tn = "_workspaceDescription_1xr8u_700", sn = "_workspaceCheck_1xr8u_711", r = {
  sidebar: me,
  switcher: _e,
  menu: fe,
  srOnly: we,
  head: be,
  iconButton: ke,
  hide: Ne,
  search: ve,
  searchIcon: xe,
  searchInput: ge,
  searchClear: Ce,
  searchKbd: Se,
  resultsStatus: Ie,
  resultsClear: ye,
  views: Oe,
  scroll: Me,
  group: Pe,
  links: $e,
  tree: Be,
  row: Te,
  icon: Le,
  label: Re,
  count: Ee,
  meta: De,
  trail: He,
  unread: Ke,
  dot: Fe,
  chevronBox: Ve,
  chevron: Ge,
  sectionTrigger: ze,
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
  workspaceText: rn,
  workspaceName: an,
  workspaceDescription: tn,
  workspaceCheck: sn
}, on = "_backdrop_1apvx_9", cn = "_viewport_1apvx_10", ln = "_popup_1apvx_65", un = "_title_1apvx_101", O = {
  backdrop: on,
  viewport: cn,
  popup: ln,
  title: un
};
function Vn({ open: e, onOpenChange: a, side: t = "left", container: s, label: o = "Navigation", children: u }) {
  const d = z(), c = s ? "" : void 0;
  return /* @__PURE__ */ n(b.Root, { swipeDirection: t, open: e, onOpenChange: (f) => a(f), children: /* @__PURE__ */ i(b.Portal, { ...d, container: s ?? void 0, children: [
    /* @__PURE__ */ n(b.Backdrop, { "data-side": t, "data-contained": c, className: O.backdrop }),
    /* @__PURE__ */ n(b.Viewport, { "data-side": t, "data-contained": c, className: O.viewport, children: /* @__PURE__ */ i(b.Popup, { "data-side": t, initialFocus: !0, className: O.popup, children: [
      /* @__PURE__ */ n(b.Title, { className: O.title, children: o }),
      u
    ] }) })
  ] }) });
}
const W = _.createContext(!1);
function dn(e, a, t, s) {
  const [o, u] = _.useState(a ?? !1), d = e ?? o, [c, f] = _.useState(d);
  return d && !c && f(!0), {
    present: c,
    onOpenChange(p, N) {
      t?.(p, N), N.isCanceled || u(p);
    },
    onOpenChangeComplete(p) {
      p || f(!1), s?.(p);
    }
  };
}
function hn() {
  const e = _.useContext(W), [a, t] = _.useState(null), s = !!a?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return { anchor: e ? /* @__PURE__ */ n("span", { ref: t, style: { position: "fixed", zIndex: 50 } }) : null, container: e ? s ? void 0 : a : null };
}
function pn(e, a) {
  return (t, s) => {
    const o = { ...t, "data-open": s.open ? "" : void 0, "data-closed": s.open ? void 0 : "" };
    if (typeof e == "function") return e(o, s);
    if (e) {
      const u = e;
      return _.cloneElement(u, { ...pe(o, u.props), ref: t.ref });
    }
    return _.createElement(a, o);
  };
}
function mn({ open: e, defaultOpen: a, onOpenChange: t, onOpenChangeComplete: s, modal: o = !1, ...u }) {
  const d = dn(e, a, t, s);
  return /* @__PURE__ */ n(W.Provider, { value: d.present, children: /* @__PURE__ */ n(h.Root, { open: e, defaultOpen: a, modal: o, onOpenChange: d.onOpenChange, onOpenChangeComplete: d.onOpenChangeComplete, ...u }) });
}
function _n({ render: e, ...a }) {
  return /* @__PURE__ */ n(h.Trigger, { "data-slot": "menu-trigger", render: pn(e, "button"), ...a });
}
function fn({ side: e, align: a = "start", sideOffset: t = 4, ...s }) {
  const o = z(), u = hn();
  return /* @__PURE__ */ i(C, { children: [
    u.anchor,
    /* @__PURE__ */ n(h.Portal, { ...o, container: u.container, children: /* @__PURE__ */ n(h.Positioner, { side: e, align: a, sideOffset: t, style: { zIndex: 50 }, children: /* @__PURE__ */ n(h.Popup, { "data-slot": "menu-content", ...s }) }) })
  ] });
}
function F({ closeOnSelect: e, onSelect: a, onClick: t, ...s }) {
  return /* @__PURE__ */ n(
    h.Item,
    {
      "data-slot": "menu-item",
      closeOnClick: e,
      onClick: (o) => {
        t?.(o), a && (a(o.nativeEvent), o.nativeEvent.defaultPrevented && o.preventBaseUIHandler());
      },
      ...s
    }
  );
}
function Gn({ closeOnSelect: e, ...a }) {
  return /* @__PURE__ */ n(h.CheckboxItem, { "data-slot": "menu-checkbox-item", closeOnClick: e, ...a });
}
function wn(e) {
  return /* @__PURE__ */ n(h.RadioGroup, { "data-slot": "menu-radio-group", ...e });
}
function bn({ closeOnSelect: e, ...a }) {
  return /* @__PURE__ */ n(h.RadioItem, { "data-slot": "menu-radio-item", closeOnClick: e, ...a });
}
function kn(e) {
  return /* @__PURE__ */ n(h.Group, { "data-slot": "menu-group", ...e });
}
function V(e) {
  return /* @__PURE__ */ n(h.Separator, { "data-slot": "menu-separator", ...e });
}
function zn({ items: e, value: a, onValueChange: t, onCreate: s, menuHeader: o, actions: u = [] }) {
  const d = e.find((c) => c.id === a) ?? e[0];
  return d ? /* @__PURE__ */ i(mn, { children: [
    /* @__PURE__ */ i(_n, { "aria-label": `${d.label} workspace. Switch workspace`, className: r.switcher, children: [
      d.mark ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r.switcherMark, children: d.mark }) : null,
      /* @__PURE__ */ n("span", { className: r.switcherName, children: d.label }),
      /* @__PURE__ */ n(se, { "aria-hidden": !0, className: r.switcherChevron })
    ] }),
    /* @__PURE__ */ i(fn, { align: "start", sideOffset: 6, className: r.menu, children: [
      o ? /* @__PURE__ */ i(C, { children: [
        /* @__PURE__ */ n("div", { className: r.menuHeader, children: o }),
        /* @__PURE__ */ n(V, { className: r.menuSeparator })
      ] }) : null,
      /* @__PURE__ */ i(kn, { "aria-label": "Workspaces", children: [
        /* @__PURE__ */ n("p", { "aria-hidden": !0, className: r.menuLabel, children: "Workspaces" }),
        /* @__PURE__ */ n(wn, { value: d.id, onValueChange: (c) => t(c), children: e.map((c) => /* @__PURE__ */ i(bn, { value: c.id, closeOnSelect: !0, className: `${r.menuItem} ${r.workspace}`, children: [
          c.mark ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r.workspaceMark, children: c.mark }) : null,
          /* @__PURE__ */ i("span", { className: r.workspaceText, children: [
            /* @__PURE__ */ n("span", { className: r.workspaceName, children: c.label }),
            c.description ? /* @__PURE__ */ n("span", { className: r.workspaceDescription, children: c.description }) : null
          ] }),
          /* @__PURE__ */ n(oe, { "aria-hidden": !0, className: r.workspaceCheck })
        ] }, c.id)) })
      ] }),
      s || u.length ? /* @__PURE__ */ n(V, { className: r.menuSeparator }) : null,
      s ? /* @__PURE__ */ i(F, { onSelect: () => s(), className: r.menuItem, children: [
        /* @__PURE__ */ n(ce, { "aria-hidden": !0 }),
        "New workspace"
      ] }) : null,
      u.map((c) => /* @__PURE__ */ i(F, { onSelect: () => c.onSelect(), className: r.menuItem, children: [
        c.icon,
        c.label
      ] }, c.label))
    ] })
  ] }) : null;
}
const M = (e) => "children" in e, j = (e) => e.flatMap((a) => a.items.flatMap((t) => M(t) ? t.children : [t])), L = (e, a) => a !== void 0 && e.some((t) => t.href === a);
function Nn(e) {
  const a = /* @__PURE__ */ new Map();
  for (const t of e)
    for (const s of t.groups)
      for (const o of s.items) {
        const u = s.title ?? (e.length > 1 ? t.label : void 0), d = M(o) ? o.children.map((c) => ({ link: c, icon: c.icon ?? o.icon, where: o.label })) : [{ link: o, icon: o.icon, where: u }];
        for (const c of d) a.has(c.link.href) || a.set(c.link.href, c);
      }
  return [...a.values()];
}
function q(e, a) {
  const [t, s] = g(e || a), [o, u] = g(a);
  return o !== a && (u(a), a && s(!0)), [t, s];
}
const vn = () => () => {
}, xn = () => ne("mod+k");
function Wn(e) {
  const { label: a = "Main", current: t, search: s, header: o, secondary: u, footer: d, onHide: c, hideButtonRef: f, onClose: p, className: N } = e, m = e.views ?? [{ id: "main", label: "", groups: e.groups ?? [] }], R = (l) => m.find((w) => L(j(w.groups), l))?.id, [U, E] = g(() => e.defaultView ?? R(t) ?? m[0]?.id), [Q, X] = g(t);
  if (Q !== t) {
    X(t);
    const l = R(t);
    l && E(l);
  }
  const S = m.find((l) => l.id === U) ?? m[0], [v, $] = g(""), B = re(null), T = v.trim().toLowerCase(), x = T ? Nn(m).filter((l) => l.link.label.toLowerCase().includes(T)) : [], A = ae(vn, xn, () => "⌘K"), I = !!s?.hotkey;
  te(() => {
    if (!I) return;
    const l = (w) => {
      const y = B.current;
      !J(w, "k") || !y?.offsetParent || (y.focus(), document.activeElement === y && (w.preventDefault(), y.select()));
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [I]);
  const D = () => {
    $(""), B.current?.focus();
  }, H = p ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Close navigation", onClick: p, className: r.iconButton, children: /* @__PURE__ */ n(K, { "aria-hidden": !0 }) }) : c ? /* @__PURE__ */ n("button", { ref: f, type: "button", "aria-label": "Hide sidebar", onClick: c, className: `${r.iconButton} ${r.hide}`, children: /* @__PURE__ */ n(ie, { "aria-hidden": !0 }) }) : null;
  return /* @__PURE__ */ i("nav", { "aria-label": a, className: N ? `${r.sidebar} ${N}` : r.sidebar, children: [
    o || H ? /* @__PURE__ */ i("div", { className: r.head, children: [
      o,
      H
    ] }) : null,
    s ? /* @__PURE__ */ i("div", { className: r.search, children: [
      /* @__PURE__ */ n(le, { "aria-hidden": !0, className: r.searchIcon }),
      /* @__PURE__ */ n(
        "input",
        {
          ref: B,
          type: "search",
          "aria-keyshortcuts": I ? ee("meta+k ctrl+k") : void 0,
          value: v,
          onChange: (l) => $(l.target.value),
          onKeyDown: (l) => {
            Z(l) || l.key === "Escape" && (v ? (l.stopPropagation(), $("")) : l.currentTarget.blur());
          },
          placeholder: s.placeholder ?? "Search",
          "aria-label": "Search the sidebar",
          ...Y("search"),
          spellCheck: !1,
          className: r.searchInput
        }
      ),
      v ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Clear search", onClick: D, className: `${r.iconButton} ${r.searchClear}`, children: /* @__PURE__ */ n(K, { "aria-hidden": !0 }) }) : I ? /* @__PURE__ */ n("kbd", { dir: "ltr", className: r.searchKbd, children: A }) : null
    ] }) : null,
    T ? (
      // Results replace the views while you type; they update in place, without motion.
      /* @__PURE__ */ i("div", { className: r.scroll, children: [
        /* @__PURE__ */ n("p", { role: "status", className: r.resultsStatus, children: x.length === 0 ? `No matches for “${v.trim()}”` : x.length === 1 ? "1 result" : `${x.length} results` }),
        x.length > 0 ? /* @__PURE__ */ n("ul", { className: r.links, children: x.map((l) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(P, { link: l.link, icon: l.icon, where: l.where, current: t }) }, l.link.href)) }) : /* @__PURE__ */ n("button", { type: "button", onClick: D, className: r.resultsClear, children: "Clear search" })
      ] })
    ) : /* @__PURE__ */ i(C, { children: [
      m.length > 1 && S ? /* @__PURE__ */ n("div", { className: r.views, children: /* @__PURE__ */ n(
        he,
        {
          label: "Sidebar view",
          size: "sm",
          fullWidth: !0,
          value: S.id,
          onValueChange: (l) => {
            E(l), e.onViewChange?.(l);
          },
          options: m.map((l) => ({ value: l.id, label: l.label }))
        }
      ) }) : null,
      /* @__PURE__ */ n("div", { className: r.scroll, children: S?.groups.map((l, w) => /* @__PURE__ */ n(gn, { group: l, current: t }, `${S.id}:${l.title ?? w}`)) })
    ] }),
    u?.length || d ? /* @__PURE__ */ i("div", { className: r.foot, children: [
      u?.length ? /* @__PURE__ */ n(In, { links: u, current: t }) : null,
      d ? /* @__PURE__ */ n("div", { children: d }) : null
    ] }) : null
  ] });
}
function gn({ group: e, current: a }) {
  const t = /* @__PURE__ */ n("ul", { className: r.links, children: e.items.map((s) => /* @__PURE__ */ n("li", { children: M(s) ? /* @__PURE__ */ n(Sn, { folder: s, current: a }) : /* @__PURE__ */ n(P, { link: s, current: a }) }, M(s) ? `folder:${s.label}` : s.href)) });
  return e.title ? /* @__PURE__ */ n(Cn, { title: e.title, defaultOpen: e.defaultOpen ?? !0, holdsCurrent: L(j([e]), a), children: t }) : /* @__PURE__ */ n("div", { className: r.group, children: t });
}
function Cn({ title: e, defaultOpen: a, holdsCurrent: t, children: s }) {
  const [o, u] = q(a, t);
  return /* @__PURE__ */ i(k.Root, { open: o, onOpenChange: u, className: r.group, children: [
    /* @__PURE__ */ i(k.Trigger, { className: r.sectionTrigger, children: [
      e,
      /* @__PURE__ */ n(G, { "aria-hidden": !0, className: r.chevron })
    ] }),
    /* @__PURE__ */ n(k.Panel, { className: r.fold, children: s })
  ] });
}
function Sn({ folder: e, current: a }) {
  const [t, s] = q(e.defaultOpen ?? !1, L(e.children, a));
  return /* @__PURE__ */ i(k.Root, { open: t, onOpenChange: s, children: [
    /* @__PURE__ */ i(k.Trigger, { className: r.row, children: [
      e.icon ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r.icon, children: e.icon }) : null,
      /* @__PURE__ */ n("span", { className: r.label, children: e.label }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r.chevronBox, children: /* @__PURE__ */ n(G, { "aria-hidden": "true", className: r.chevron }) })
    ] }),
    /* @__PURE__ */ n(k.Panel, { className: r.fold, children: /* @__PURE__ */ n("ul", { className: r.tree, children: e.children.map((o) => /* @__PURE__ */ n("li", { className: r.treeItem, children: /* @__PURE__ */ n(P, { link: o, current: a }) }, o.href)) }) })
  ] });
}
function In({ links: e, current: a }) {
  return /* @__PURE__ */ n("ul", { className: r.links, children: e.map((t) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(P, { link: t, current: a }) }, t.href)) });
}
function P({ link: e, icon: a = e.icon, where: t, current: s }) {
  const o = typeof e.badge == "number";
  return /* @__PURE__ */ i(de, { href: e.href, "aria-current": e.href === s ? "page" : void 0, className: r.row, children: [
    a ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: r.icon, children: a }) : null,
    /* @__PURE__ */ n("span", { className: r.label, children: e.label }),
    e.unread && o ? /* @__PURE__ */ i(C, { children: [
      /* @__PURE__ */ n(ue, { size: "sm", pill: !0, className: r.unread, children: e.badge }),
      /* @__PURE__ */ n("span", { className: r.srOnly, children: " unread" })
    ] }) : /* @__PURE__ */ i(C, { children: [
      o ? /* @__PURE__ */ n("span", { className: r.count, children: e.badge }) : e.badge != null && e.badge !== !1 ? /* @__PURE__ */ n("span", { className: r.trail, children: e.badge }) : t ? /* @__PURE__ */ n("span", { className: r.meta, children: t }) : null,
      e.unread ? /* @__PURE__ */ n("span", { className: r.dot, children: /* @__PURE__ */ n("span", { className: r.srOnly, children: "Unread" }) }) : null
    ] })
  ] });
}
export {
  mn as M,
  Wn as N,
  _n as a,
  fn as b,
  Gn as c,
  V as d,
  F as e,
  zn as f,
  Vn as g
};
