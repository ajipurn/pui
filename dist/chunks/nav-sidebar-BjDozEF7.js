import "../nav-sidebar.css";
import "../pui-foundation.css";
import { jsx as n, jsxs as i, Fragment as g } from "react/jsx-runtime";
import { c as A } from "./keyboard-CWo-RCLL.js";
import { inputHints as J, isComposing as Y, ariaKeyshortcuts as Z, formatShortcut as ee } from "@ui-sdk/core";
import * as _ from "react";
import { useState as v, useRef as ne, useSyncExternalStore as se, useEffect as ae } from "react";
import { Collapsible as b } from "@base-ui/react/collapsible";
import { ChevronsUpDown as re, Check as te, Plus as oe, Search as ce, X as H, PanelLeftClose as le, ChevronDown as V } from "lucide-react";
import { Badge as ie } from "../badge.js";
import { c as de } from "./pui-provider-gvoA7KjG.js";
import { SegmentedControl as ue } from "../segmented-control.js";
/* empty css                        */
import { Drawer as w } from "@base-ui/react/drawer";
import { Menu as p } from "@base-ui/react/menu";
import { mergeProps as pe } from "@base-ui/react/merge-props";
const he = "_sidebar_spjdy_7", me = "_switcher_spjdy_8", _e = "_menu_spjdy_9", fe = "_srOnly_spjdy_43", we = "_head_spjdy_57", be = "_iconButton_spjdy_67", ke = "_hide_spjdy_107", Ne = "_search_spjdy_118", ye = "_searchIcon_spjdy_124", ve = "_searchInput_spjdy_134", ge = "_searchClear_spjdy_168", Ce = "_searchKbd_spjdy_182", je = "_resultsStatus_spjdy_200", Se = "_resultsClear_spjdy_208", Ie = "_views_spjdy_236", Oe = "_scroll_spjdy_242", xe = "_group_spjdy_250", Me = "_links_spjdy_254", Pe = "_tree_spjdy_255", $e = "_row_spjdy_270", Be = "_icon_spjdy_67", Te = "_label_spjdy_327", Le = "_count_spjdy_335", Re = "_meta_spjdy_336", Ee = "_trail_spjdy_337", De = "_unread_spjdy_355", He = "_dot_spjdy_368", Ke = "_chevronBox_spjdy_383", Fe = "_chevron_spjdy_383", Ve = "_sectionTrigger_spjdy_399", Ge = "_fold_spjdy_404", ze = "_treeItem_spjdy_462", Ue = "_foot_spjdy_506", We = "_switcherMark_spjdy_555", qe = "_workspaceMark_spjdy_556", Qe = "_switcherName_spjdy_574", Xe = "_switcherChevron_spjdy_581", Ae = "_menuLabel_spjdy_617", Je = "_menuHeader_spjdy_618", Ye = "_menuSeparator_spjdy_637", Ze = "_menuItem_spjdy_644", en = "_workspace_spjdy_556", nn = "_workspaceText_spjdy_684", sn = "_workspaceName_spjdy_689", an = "_workspaceDescription_spjdy_698", rn = "_workspaceCheck_spjdy_709", s = {
  sidebar: he,
  switcher: me,
  menu: _e,
  srOnly: fe,
  head: we,
  iconButton: be,
  hide: ke,
  search: Ne,
  searchIcon: ye,
  searchInput: ve,
  searchClear: ge,
  searchKbd: Ce,
  resultsStatus: je,
  resultsClear: Se,
  views: Ie,
  scroll: Oe,
  group: xe,
  links: Me,
  tree: Pe,
  row: $e,
  icon: Be,
  label: Te,
  count: Le,
  meta: Re,
  trail: Ee,
  unread: De,
  dot: He,
  chevronBox: Ke,
  chevron: Fe,
  sectionTrigger: Ve,
  fold: Ge,
  treeItem: ze,
  foot: Ue,
  switcherMark: We,
  workspaceMark: qe,
  switcherName: Qe,
  switcherChevron: Xe,
  menuLabel: Ae,
  menuHeader: Je,
  menuSeparator: Ye,
  menuItem: Ze,
  workspace: en,
  workspaceText: nn,
  workspaceName: sn,
  workspaceDescription: an,
  workspaceCheck: rn
}, tn = "_backdrop_1apvx_9", on = "_viewport_1apvx_10", cn = "_popup_1apvx_65", ln = "_title_1apvx_101", O = {
  backdrop: tn,
  viewport: on,
  popup: cn,
  title: ln
};
function Hn({ open: e, onOpenChange: a, side: r = "left", container: t, label: o = "Navigation", children: u }) {
  const d = t ? "" : void 0;
  return /* @__PURE__ */ n(w.Root, { swipeDirection: r, open: e, onOpenChange: (l) => a(l), children: /* @__PURE__ */ i(w.Portal, { container: t ?? void 0, children: [
    /* @__PURE__ */ n(w.Backdrop, { "data-side": r, "data-contained": d, className: O.backdrop }),
    /* @__PURE__ */ n(w.Viewport, { "data-side": r, "data-contained": d, className: O.viewport, children: /* @__PURE__ */ i(w.Popup, { "data-side": r, initialFocus: !0, className: O.popup, children: [
      /* @__PURE__ */ n(w.Title, { className: O.title, children: o }),
      u
    ] }) })
  ] }) });
}
const G = _.createContext(!1);
function dn(e, a, r, t) {
  const [o, u] = _.useState(a ?? !1), d = e ?? o, [l, C] = _.useState(d);
  return d && !l && C(!0), {
    present: l,
    onOpenChange(h, k) {
      r?.(h, k), k.isCanceled || u(h);
    },
    onOpenChangeComplete(h) {
      h || C(!1), t?.(h);
    }
  };
}
function un() {
  const e = _.useContext(G), [a, r] = _.useState(null), t = !!a?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return { anchor: e ? /* @__PURE__ */ n("span", { ref: r, style: { position: "fixed", zIndex: 50 } }) : null, container: e ? t ? void 0 : a : null };
}
function pn(e, a) {
  return (r, t) => {
    const o = { ...r, "data-open": t.open ? "" : void 0, "data-closed": t.open ? void 0 : "" };
    if (typeof e == "function") return e(o, t);
    if (e) {
      const u = e;
      return _.cloneElement(u, { ...pe(o, u.props), ref: r.ref });
    }
    return _.createElement(a, o);
  };
}
function hn({ open: e, defaultOpen: a, onOpenChange: r, onOpenChangeComplete: t, modal: o = !1, ...u }) {
  const d = dn(e, a, r, t);
  return /* @__PURE__ */ n(G.Provider, { value: d.present, children: /* @__PURE__ */ n(p.Root, { open: e, defaultOpen: a, modal: o, onOpenChange: d.onOpenChange, onOpenChangeComplete: d.onOpenChangeComplete, ...u }) });
}
function mn({ render: e, ...a }) {
  return /* @__PURE__ */ n(p.Trigger, { "data-slot": "menu-trigger", render: pn(e, "button"), ...a });
}
function _n({ side: e, align: a = "start", sideOffset: r = 4, ...t }) {
  const o = un();
  return /* @__PURE__ */ i(g, { children: [
    o.anchor,
    /* @__PURE__ */ n(p.Portal, { container: o.container, children: /* @__PURE__ */ n(p.Positioner, { side: e, align: a, sideOffset: r, style: { zIndex: 50 }, children: /* @__PURE__ */ n(p.Popup, { "data-slot": "menu-content", ...t }) }) })
  ] });
}
function K({ closeOnSelect: e, onSelect: a, onClick: r, ...t }) {
  return /* @__PURE__ */ n(
    p.Item,
    {
      "data-slot": "menu-item",
      closeOnClick: e,
      onClick: (o) => {
        r?.(o), a && (a(o.nativeEvent), o.nativeEvent.defaultPrevented && o.preventBaseUIHandler());
      },
      ...t
    }
  );
}
function Kn({ closeOnSelect: e, ...a }) {
  return /* @__PURE__ */ n(p.CheckboxItem, { "data-slot": "menu-checkbox-item", closeOnClick: e, ...a });
}
function fn(e) {
  return /* @__PURE__ */ n(p.RadioGroup, { "data-slot": "menu-radio-group", ...e });
}
function wn({ closeOnSelect: e, ...a }) {
  return /* @__PURE__ */ n(p.RadioItem, { "data-slot": "menu-radio-item", closeOnClick: e, ...a });
}
function bn(e) {
  return /* @__PURE__ */ n(p.Group, { "data-slot": "menu-group", ...e });
}
function F(e) {
  return /* @__PURE__ */ n(p.Separator, { "data-slot": "menu-separator", ...e });
}
function Fn({ items: e, value: a, onValueChange: r, onCreate: t, menuHeader: o, actions: u = [] }) {
  const d = e.find((l) => l.id === a) ?? e[0];
  return d ? /* @__PURE__ */ i(hn, { children: [
    /* @__PURE__ */ i(mn, { "aria-label": `${d.label} workspace. Switch workspace`, className: s.switcher, children: [
      d.mark ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: s.switcherMark, children: d.mark }) : null,
      /* @__PURE__ */ n("span", { className: s.switcherName, children: d.label }),
      /* @__PURE__ */ n(re, { "aria-hidden": !0, className: s.switcherChevron })
    ] }),
    /* @__PURE__ */ i(_n, { align: "start", sideOffset: 6, className: s.menu, children: [
      o ? /* @__PURE__ */ i(g, { children: [
        /* @__PURE__ */ n("div", { className: s.menuHeader, children: o }),
        /* @__PURE__ */ n(F, { className: s.menuSeparator })
      ] }) : null,
      /* @__PURE__ */ i(bn, { "aria-label": "Workspaces", children: [
        /* @__PURE__ */ n("p", { "aria-hidden": !0, className: s.menuLabel, children: "Workspaces" }),
        /* @__PURE__ */ n(fn, { value: d.id, onValueChange: (l) => r(l), children: e.map((l) => /* @__PURE__ */ i(wn, { value: l.id, closeOnSelect: !0, className: `${s.menuItem} ${s.workspace}`, children: [
          l.mark ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: s.workspaceMark, children: l.mark }) : null,
          /* @__PURE__ */ i("span", { className: s.workspaceText, children: [
            /* @__PURE__ */ n("span", { className: s.workspaceName, children: l.label }),
            l.description ? /* @__PURE__ */ n("span", { className: s.workspaceDescription, children: l.description }) : null
          ] }),
          /* @__PURE__ */ n(te, { "aria-hidden": !0, className: s.workspaceCheck })
        ] }, l.id)) })
      ] }),
      t || u.length ? /* @__PURE__ */ n(F, { className: s.menuSeparator }) : null,
      t ? /* @__PURE__ */ i(K, { onSelect: () => t(), className: s.menuItem, children: [
        /* @__PURE__ */ n(oe, { "aria-hidden": !0 }),
        "New workspace"
      ] }) : null,
      u.map((l) => /* @__PURE__ */ i(K, { onSelect: () => l.onSelect(), className: s.menuItem, children: [
        l.icon,
        l.label
      ] }, l.label))
    ] })
  ] }) : null;
}
const x = (e) => "children" in e, z = (e) => e.flatMap((a) => a.items.flatMap((r) => x(r) ? r.children : [r])), T = (e, a) => a !== void 0 && e.some((r) => r.href === a);
function kn(e) {
  const a = /* @__PURE__ */ new Map();
  for (const r of e)
    for (const t of r.groups)
      for (const o of t.items) {
        const u = t.title ?? (e.length > 1 ? r.label : void 0), d = x(o) ? o.children.map((l) => ({ link: l, icon: l.icon ?? o.icon, where: o.label })) : [{ link: o, icon: o.icon, where: u }];
        for (const l of d) a.has(l.link.href) || a.set(l.link.href, l);
      }
  return [...a.values()];
}
function U(e, a) {
  const [r, t] = v(e || a), [o, u] = v(a);
  return o !== a && (u(a), a && t(!0)), [r, t];
}
const Nn = () => () => {
}, yn = () => ee("mod+k");
function Vn(e) {
  const { label: a = "Main", current: r, search: t, header: o, secondary: u, footer: d, onHide: l, hideButtonRef: C, onClose: h, className: k } = e, m = e.views ?? [{ id: "main", label: "", groups: e.groups ?? [] }], L = (c) => m.find((f) => T(z(f.groups), c))?.id, [W, R] = v(() => e.defaultView ?? L(r) ?? m[0]?.id), [q, Q] = v(r);
  if (q !== r) {
    Q(r);
    const c = L(r);
    c && R(c);
  }
  const j = m.find((c) => c.id === W) ?? m[0], [N, P] = v(""), $ = ne(null), B = N.trim().toLowerCase(), y = B ? kn(m).filter((c) => c.link.label.toLowerCase().includes(B)) : [], X = se(Nn, yn, () => "⌘K"), S = !!t?.hotkey;
  ae(() => {
    if (!S) return;
    const c = (f) => {
      const I = $.current;
      !A(f, "k") || !I?.offsetParent || (I.focus(), document.activeElement === I && (f.preventDefault(), I.select()));
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [S]);
  const E = () => {
    P(""), $.current?.focus();
  }, D = h ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Close navigation", onClick: h, className: s.iconButton, children: /* @__PURE__ */ n(H, { "aria-hidden": !0 }) }) : l ? /* @__PURE__ */ n("button", { ref: C, type: "button", "aria-label": "Hide sidebar", onClick: l, className: `${s.iconButton} ${s.hide}`, children: /* @__PURE__ */ n(le, { "aria-hidden": !0 }) }) : null;
  return /* @__PURE__ */ i("nav", { "aria-label": a, className: k ? `${s.sidebar} ${k}` : s.sidebar, children: [
    o || D ? /* @__PURE__ */ i("div", { className: s.head, children: [
      o,
      D
    ] }) : null,
    t ? /* @__PURE__ */ i("div", { className: s.search, children: [
      /* @__PURE__ */ n(ce, { "aria-hidden": !0, className: s.searchIcon }),
      /* @__PURE__ */ n(
        "input",
        {
          ref: $,
          type: "search",
          "aria-keyshortcuts": S ? Z("meta+k ctrl+k") : void 0,
          value: N,
          onChange: (c) => P(c.target.value),
          onKeyDown: (c) => {
            Y(c) || c.key === "Escape" && (N ? (c.stopPropagation(), P("")) : c.currentTarget.blur());
          },
          placeholder: t.placeholder ?? "Search",
          "aria-label": "Search the sidebar",
          ...J("search"),
          spellCheck: !1,
          className: s.searchInput
        }
      ),
      N ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Clear search", onClick: E, className: `${s.iconButton} ${s.searchClear}`, children: /* @__PURE__ */ n(H, { "aria-hidden": !0 }) }) : S ? /* @__PURE__ */ n("kbd", { dir: "ltr", className: s.searchKbd, children: X }) : null
    ] }) : null,
    B ? (
      // Results replace the views while you type; they update in place, without motion.
      /* @__PURE__ */ i("div", { className: s.scroll, children: [
        /* @__PURE__ */ n("p", { role: "status", className: s.resultsStatus, children: y.length === 0 ? `No matches for “${N.trim()}”` : y.length === 1 ? "1 result" : `${y.length} results` }),
        y.length > 0 ? /* @__PURE__ */ n("ul", { className: s.links, children: y.map((c) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(M, { link: c.link, icon: c.icon, where: c.where, current: r }) }, c.link.href)) }) : /* @__PURE__ */ n("button", { type: "button", onClick: E, className: s.resultsClear, children: "Clear search" })
      ] })
    ) : /* @__PURE__ */ i(g, { children: [
      m.length > 1 && j ? /* @__PURE__ */ n("div", { className: s.views, children: /* @__PURE__ */ n(
        ue,
        {
          label: "Sidebar view",
          size: "sm",
          fullWidth: !0,
          value: j.id,
          onValueChange: (c) => {
            R(c), e.onViewChange?.(c);
          },
          options: m.map((c) => ({ value: c.id, label: c.label }))
        }
      ) }) : null,
      /* @__PURE__ */ n("div", { className: s.scroll, children: j?.groups.map((c, f) => /* @__PURE__ */ n(vn, { group: c, current: r }, `${j.id}:${c.title ?? f}`)) })
    ] }),
    u?.length || d ? /* @__PURE__ */ i("div", { className: s.foot, children: [
      u?.length ? /* @__PURE__ */ n(jn, { links: u, current: r }) : null,
      d ? /* @__PURE__ */ n("div", { children: d }) : null
    ] }) : null
  ] });
}
function vn({ group: e, current: a }) {
  const r = /* @__PURE__ */ n("ul", { className: s.links, children: e.items.map((t) => /* @__PURE__ */ n("li", { children: x(t) ? /* @__PURE__ */ n(Cn, { folder: t, current: a }) : /* @__PURE__ */ n(M, { link: t, current: a }) }, x(t) ? `folder:${t.label}` : t.href)) });
  return e.title ? /* @__PURE__ */ n(gn, { title: e.title, defaultOpen: e.defaultOpen ?? !0, holdsCurrent: T(z([e]), a), children: r }) : /* @__PURE__ */ n("div", { className: s.group, children: r });
}
function gn({ title: e, defaultOpen: a, holdsCurrent: r, children: t }) {
  const [o, u] = U(a, r);
  return /* @__PURE__ */ i(b.Root, { open: o, onOpenChange: u, className: s.group, children: [
    /* @__PURE__ */ i(b.Trigger, { className: s.sectionTrigger, children: [
      e,
      /* @__PURE__ */ n(V, { "aria-hidden": !0, className: s.chevron })
    ] }),
    /* @__PURE__ */ n(b.Panel, { className: s.fold, children: t })
  ] });
}
function Cn({ folder: e, current: a }) {
  const [r, t] = U(e.defaultOpen ?? !1, T(e.children, a));
  return /* @__PURE__ */ i(b.Root, { open: r, onOpenChange: t, children: [
    /* @__PURE__ */ i(b.Trigger, { className: s.row, children: [
      e.icon ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: s.icon, children: e.icon }) : null,
      /* @__PURE__ */ n("span", { className: s.label, children: e.label }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: s.chevronBox, children: /* @__PURE__ */ n(V, { className: s.chevron }) })
    ] }),
    /* @__PURE__ */ n(b.Panel, { className: s.fold, children: /* @__PURE__ */ n("ul", { className: s.tree, children: e.children.map((o) => /* @__PURE__ */ n("li", { className: s.treeItem, children: /* @__PURE__ */ n(M, { link: o, current: a }) }, o.href)) }) })
  ] });
}
function jn({ links: e, current: a }) {
  return /* @__PURE__ */ n("ul", { className: s.links, children: e.map((r) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(M, { link: r, current: a }) }, r.href)) });
}
function M({ link: e, icon: a = e.icon, where: r, current: t }) {
  const o = typeof e.badge == "number";
  return /* @__PURE__ */ i(de, { href: e.href, "aria-current": e.href === t ? "page" : void 0, className: s.row, children: [
    a ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: s.icon, children: a }) : null,
    /* @__PURE__ */ n("span", { className: s.label, children: e.label }),
    e.unread && o ? /* @__PURE__ */ i(g, { children: [
      /* @__PURE__ */ n(ie, { size: "sm", pill: !0, className: s.unread, children: e.badge }),
      /* @__PURE__ */ n("span", { className: s.srOnly, children: " unread" })
    ] }) : /* @__PURE__ */ i(g, { children: [
      o ? /* @__PURE__ */ n("span", { className: s.count, children: e.badge }) : e.badge != null && e.badge !== !1 ? /* @__PURE__ */ n("span", { className: s.trail, children: e.badge }) : r ? /* @__PURE__ */ n("span", { className: s.meta, children: r }) : null,
      e.unread ? /* @__PURE__ */ n("span", { className: s.dot, children: /* @__PURE__ */ n("span", { className: s.srOnly, children: "Unread" }) }) : null
    ] })
  ] });
}
export {
  hn as M,
  Vn as N,
  mn as a,
  _n as b,
  Kn as c,
  F as d,
  K as e,
  Fn as f,
  Hn as g
};
