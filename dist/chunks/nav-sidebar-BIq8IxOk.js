import "../nav-sidebar.css";
import "../pui-foundation.css";
import { jsx as n, jsxs as l, Fragment as S } from "react/jsx-runtime";
import { c as J } from "./keyboard-CWo-RCLL.js";
import { inputHints as Y, isComposing as Z, ariaKeyshortcuts as ee, formatShortcut as ne } from "@ui-sdk/core";
import * as f from "react";
import { useState as C, useRef as ae, useSyncExternalStore as re, useEffect as te } from "react";
import { Collapsible as k } from "@base-ui/react/collapsible";
import { ChevronsUpDown as ce, Check as se, Plus as oe, Search as ie, X as K, PanelLeftClose as le, ChevronDown as G } from "lucide-react";
import { Badge as ue } from "../badge.js";
import { c as de } from "./pui-provider-gvoA7KjG.js";
import { SegmentedControl as he } from "../segmented-control.js";
/* empty css                        */
import { Drawer as b } from "@base-ui/react/drawer";
import { usePuiPortalProps as z } from "../theme.js";
import { Menu as h } from "@base-ui/react/menu";
import { mergeProps as pe } from "@base-ui/react/merge-props";
const me = "_sidebar_fi6uc_7", fe = "_switcher_fi6uc_8", _e = "_menu_fi6uc_9", we = "_srOnly_fi6uc_43", be = "_head_fi6uc_57", ke = "_iconButton_fi6uc_67", Ne = "_hide_fi6uc_107", ve = "_search_fi6uc_118", ge = "_searchIcon_fi6uc_124", Ce = "_searchInput_fi6uc_134", Se = "_searchClear_fi6uc_168", Ie = "_searchKbd_fi6uc_182", ye = "_resultsStatus_fi6uc_200", Oe = "_resultsClear_fi6uc_208", xe = "_views_fi6uc_236", Me = "_scroll_fi6uc_242", Pe = "_group_fi6uc_250", $e = "_links_fi6uc_254", Be = "_tree_fi6uc_255", Te = "_row_fi6uc_270", Le = "_icon_fi6uc_67", Re = "_label_fi6uc_327", Ee = "_count_fi6uc_335", De = "_meta_fi6uc_336", He = "_trail_fi6uc_337", Ke = "_unread_fi6uc_355", Fe = "_dot_fi6uc_368", Ve = "_chevronBox_fi6uc_383", Ge = "_chevron_fi6uc_383", ze = "_sectionTrigger_fi6uc_399", Ue = "_fold_fi6uc_404", We = "_treeItem_fi6uc_462", je = "_foot_fi6uc_506", qe = "_switcherMark_fi6uc_555", Qe = "_workspaceMark_fi6uc_556", Xe = "_switcherName_fi6uc_574", Ae = "_switcherChevron_fi6uc_581", Je = "_menuLabel_fi6uc_617", Ye = "_menuHeader_fi6uc_618", Ze = "_menuSeparator_fi6uc_637", en = "_menuItem_fi6uc_644", nn = "_workspace_fi6uc_556", an = "_workspaceText_fi6uc_684", rn = "_workspaceName_fi6uc_689", tn = "_workspaceDescription_fi6uc_698", cn = "_workspaceCheck_fi6uc_709", a = {
  sidebar: me,
  switcher: fe,
  menu: _e,
  srOnly: we,
  head: be,
  iconButton: ke,
  hide: Ne,
  search: ve,
  searchIcon: ge,
  searchInput: Ce,
  searchClear: Se,
  searchKbd: Ie,
  resultsStatus: ye,
  resultsClear: Oe,
  views: xe,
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
  fold: Ue,
  treeItem: We,
  foot: je,
  switcherMark: qe,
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
  workspaceCheck: cn
}, sn = "_backdrop_1apvx_9", on = "_viewport_1apvx_10", ln = "_popup_1apvx_65", un = "_title_1apvx_101", x = {
  backdrop: sn,
  viewport: on,
  popup: ln,
  title: un
};
function Vn({ open: e, onOpenChange: r, side: t = "left", container: c, label: s = "Navigation", children: u }) {
  const d = z(), o = c ? "" : void 0;
  return /* @__PURE__ */ n(b.Root, { swipeDirection: t, open: e, onOpenChange: (_) => r(_), children: /* @__PURE__ */ l(b.Portal, { ...d, container: c ?? void 0, children: [
    /* @__PURE__ */ n(b.Backdrop, { "data-side": t, "data-contained": o, className: x.backdrop }),
    /* @__PURE__ */ n(b.Viewport, { "data-side": t, "data-contained": o, className: x.viewport, children: /* @__PURE__ */ l(b.Popup, { "data-side": t, initialFocus: !0, className: x.popup, children: [
      /* @__PURE__ */ n(b.Title, { className: x.title, children: s }),
      u
    ] }) })
  ] }) });
}
const U = f.createContext(!1);
function dn(e, r, t, c) {
  const [s, u] = f.useState(r ?? !1), d = e ?? s, [o, _] = f.useState(d);
  return d && !o && _(!0), {
    present: o,
    onOpenChange(p, N) {
      t?.(p, N), N.isCanceled || u(p);
    },
    onOpenChangeComplete(p) {
      p || _(!1), c?.(p);
    }
  };
}
function hn() {
  const e = f.useContext(U), [r, t] = f.useState(null), c = !!r?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return { anchor: e ? /* @__PURE__ */ n("span", { ref: t, style: { position: "fixed", zIndex: 50 } }) : null, container: e ? c ? void 0 : r : null };
}
function pn(e, r) {
  return (t, c) => {
    const s = { ...t, "data-open": c.open ? "" : void 0, "data-closed": c.open ? void 0 : "" };
    if (typeof e == "function") return e(s, c);
    if (e) {
      const u = e;
      return f.cloneElement(u, { ...pe(s, u.props), ref: t.ref });
    }
    return f.createElement(r, s);
  };
}
function mn({ open: e, defaultOpen: r, onOpenChange: t, onOpenChangeComplete: c, modal: s = !1, ...u }) {
  const d = dn(e, r, t, c);
  return /* @__PURE__ */ n(U.Provider, { value: d.present, children: /* @__PURE__ */ n(h.Root, { open: e, defaultOpen: r, modal: s, onOpenChange: d.onOpenChange, onOpenChangeComplete: d.onOpenChangeComplete, ...u }) });
}
function fn({ render: e, ...r }) {
  return /* @__PURE__ */ n(h.Trigger, { "data-slot": "menu-trigger", render: pn(e, "button"), ...r });
}
function _n({ side: e, align: r = "start", sideOffset: t = 4, ...c }) {
  const s = z(), u = hn();
  return /* @__PURE__ */ l(S, { children: [
    u.anchor,
    /* @__PURE__ */ n(h.Portal, { ...s, container: u.container, children: /* @__PURE__ */ n(h.Positioner, { side: e, align: r, sideOffset: t, style: { zIndex: 50 }, children: /* @__PURE__ */ n(h.Popup, { "data-slot": "menu-content", ...c }) }) })
  ] });
}
function F({ closeOnSelect: e, onSelect: r, onClick: t, ...c }) {
  return /* @__PURE__ */ n(
    h.Item,
    {
      "data-slot": "menu-item",
      closeOnClick: e,
      onClick: (s) => {
        t?.(s), r && (r(s.nativeEvent), s.nativeEvent.defaultPrevented && s.preventBaseUIHandler());
      },
      ...c
    }
  );
}
function Gn({ closeOnSelect: e, ...r }) {
  return /* @__PURE__ */ n(h.CheckboxItem, { "data-slot": "menu-checkbox-item", closeOnClick: e, ...r });
}
function wn(e) {
  return /* @__PURE__ */ n(h.RadioGroup, { "data-slot": "menu-radio-group", ...e });
}
function bn({ closeOnSelect: e, ...r }) {
  return /* @__PURE__ */ n(h.RadioItem, { "data-slot": "menu-radio-item", closeOnClick: e, ...r });
}
function kn(e) {
  return /* @__PURE__ */ n(h.Group, { "data-slot": "menu-group", ...e });
}
function V(e) {
  return /* @__PURE__ */ n(h.Separator, { "data-slot": "menu-separator", ...e });
}
function zn({ items: e, value: r, onValueChange: t, onCreate: c, menuHeader: s, actions: u = [] }) {
  const d = e.find((o) => o.id === r) ?? e[0];
  return d ? /* @__PURE__ */ l(mn, { children: [
    /* @__PURE__ */ l(fn, { "aria-label": `${d.label} workspace. Switch workspace`, className: a.switcher, children: [
      d.mark ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: a.switcherMark, children: d.mark }) : null,
      /* @__PURE__ */ n("span", { className: a.switcherName, children: d.label }),
      /* @__PURE__ */ n(ce, { "aria-hidden": !0, className: a.switcherChevron })
    ] }),
    /* @__PURE__ */ l(_n, { align: "start", sideOffset: 6, className: a.menu, children: [
      s ? /* @__PURE__ */ l(S, { children: [
        /* @__PURE__ */ n("div", { className: a.menuHeader, children: s }),
        /* @__PURE__ */ n(V, { className: a.menuSeparator })
      ] }) : null,
      /* @__PURE__ */ l(kn, { "aria-label": "Workspaces", children: [
        /* @__PURE__ */ n("p", { "aria-hidden": !0, className: a.menuLabel, children: "Workspaces" }),
        /* @__PURE__ */ n(wn, { value: d.id, onValueChange: (o) => t(o), children: e.map((o) => /* @__PURE__ */ l(bn, { value: o.id, closeOnSelect: !0, className: `${a.menuItem} ${a.workspace}`, children: [
          o.mark ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: a.workspaceMark, children: o.mark }) : null,
          /* @__PURE__ */ l("span", { className: a.workspaceText, children: [
            /* @__PURE__ */ n("span", { className: a.workspaceName, children: o.label }),
            o.description ? /* @__PURE__ */ n("span", { className: a.workspaceDescription, children: o.description }) : null
          ] }),
          /* @__PURE__ */ n(se, { "aria-hidden": !0, className: a.workspaceCheck })
        ] }, o.id)) })
      ] }),
      c || u.length ? /* @__PURE__ */ n(V, { className: a.menuSeparator }) : null,
      c ? /* @__PURE__ */ l(F, { onSelect: () => c(), className: a.menuItem, children: [
        /* @__PURE__ */ n(oe, { "aria-hidden": !0 }),
        "New workspace"
      ] }) : null,
      u.map((o) => /* @__PURE__ */ l(F, { onSelect: () => o.onSelect(), className: a.menuItem, children: [
        o.icon,
        o.label
      ] }, o.label))
    ] })
  ] }) : null;
}
const M = (e) => "children" in e, W = (e) => e.flatMap((r) => r.items.flatMap((t) => M(t) ? t.children : [t])), L = (e, r) => r !== void 0 && e.some((t) => t.href === r);
function Nn(e) {
  const r = /* @__PURE__ */ new Map();
  for (const t of e)
    for (const c of t.groups)
      for (const s of c.items) {
        const u = c.title ?? (e.length > 1 ? t.label : void 0), d = M(s) ? s.children.map((o) => ({ link: o, icon: o.icon ?? s.icon, where: s.label })) : [{ link: s, icon: s.icon, where: u }];
        for (const o of d) r.has(o.link.href) || r.set(o.link.href, o);
      }
  return [...r.values()];
}
function j(e, r) {
  const [t, c] = C(e || r), [s, u] = C(r);
  return s !== r && (u(r), r && c(!0)), [t, c];
}
const vn = () => () => {
}, gn = () => ne("mod+k");
function Un(e) {
  const { label: r = "Main", current: t, search: c, header: s, secondary: u, footer: d, onHide: o, hideButtonRef: _, onClose: p, className: N } = e, m = e.views ?? [{ id: "main", label: "", groups: e.groups ?? [] }], R = (i) => m.find((w) => L(W(w.groups), i))?.id, [q, E] = C(() => e.defaultView ?? R(t) ?? m[0]?.id), [Q, X] = C(t);
  if (Q !== t) {
    X(t);
    const i = R(t);
    i && E(i);
  }
  const I = m.find((i) => i.id === q) ?? m[0], [v, $] = C(""), B = ae(null), T = v.trim().toLowerCase(), g = T ? Nn(m).filter((i) => i.link.label.toLowerCase().includes(T)) : [], A = re(vn, gn, () => "⌘K"), y = !!c?.hotkey;
  te(() => {
    if (!y) return;
    const i = (w) => {
      const O = B.current;
      !J(w, "k") || !O?.offsetParent || (O.focus(), document.activeElement === O && (w.preventDefault(), O.select()));
    };
    return window.addEventListener("keydown", i), () => window.removeEventListener("keydown", i);
  }, [y]);
  const D = () => {
    $(""), B.current?.focus();
  }, H = p ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Close navigation", onClick: p, className: a.iconButton, children: /* @__PURE__ */ n(K, { "aria-hidden": !0 }) }) : o ? /* @__PURE__ */ n("button", { ref: _, type: "button", "aria-label": "Hide sidebar", onClick: o, className: `${a.iconButton} ${a.hide}`, children: /* @__PURE__ */ n(le, { "aria-hidden": !0 }) }) : null;
  return /* @__PURE__ */ l("nav", { "aria-label": r, className: N ? `${a.sidebar} ${N}` : a.sidebar, children: [
    s || H ? /* @__PURE__ */ l("div", { className: a.head, children: [
      s,
      H
    ] }) : null,
    c ? /* @__PURE__ */ l("div", { className: a.search, children: [
      /* @__PURE__ */ n(ie, { "aria-hidden": !0, className: a.searchIcon }),
      /* @__PURE__ */ n(
        "input",
        {
          ref: B,
          type: "search",
          "aria-keyshortcuts": y ? ee("meta+k ctrl+k") : void 0,
          value: v,
          onChange: (i) => $(i.target.value),
          onKeyDown: (i) => {
            Z(i) || i.key === "Escape" && (v ? (i.stopPropagation(), $("")) : i.currentTarget.blur());
          },
          placeholder: c.placeholder ?? "Search",
          "aria-label": "Search the sidebar",
          ...Y("search"),
          spellCheck: !1,
          className: a.searchInput
        }
      ),
      v ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Clear search", onClick: D, className: `${a.iconButton} ${a.searchClear}`, children: /* @__PURE__ */ n(K, { "aria-hidden": !0 }) }) : y ? /* @__PURE__ */ n("kbd", { dir: "ltr", className: a.searchKbd, children: A }) : null
    ] }) : null,
    T ? (
      // Results replace the views while you type; they update in place, without motion.
      /* @__PURE__ */ l("div", { className: a.scroll, children: [
        /* @__PURE__ */ n("p", { role: "status", className: a.resultsStatus, children: g.length === 0 ? `No matches for “${v.trim()}”` : g.length === 1 ? "1 result" : `${g.length} results` }),
        g.length > 0 ? /* @__PURE__ */ n("ul", { className: a.links, children: g.map((i) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(P, { link: i.link, icon: i.icon, where: i.where, current: t }) }, i.link.href)) }) : /* @__PURE__ */ n("button", { type: "button", onClick: D, className: a.resultsClear, children: "Clear search" })
      ] })
    ) : /* @__PURE__ */ l(S, { children: [
      m.length > 1 && I ? /* @__PURE__ */ n("div", { className: a.views, children: /* @__PURE__ */ n(
        he,
        {
          label: "Sidebar view",
          size: "sm",
          fullWidth: !0,
          value: I.id,
          onValueChange: (i) => {
            E(i), e.onViewChange?.(i);
          },
          options: m.map((i) => ({ value: i.id, label: i.label }))
        }
      ) }) : null,
      /* @__PURE__ */ n("div", { className: a.scroll, children: I?.groups.map((i, w) => /* @__PURE__ */ n(Cn, { group: i, current: t }, `${I.id}:${i.title ?? w}`)) })
    ] }),
    u?.length || d ? /* @__PURE__ */ l("div", { className: a.foot, children: [
      u?.length ? /* @__PURE__ */ n(yn, { links: u, current: t }) : null,
      d ? /* @__PURE__ */ n("div", { children: d }) : null
    ] }) : null
  ] });
}
function Cn({ group: e, current: r }) {
  const t = /* @__PURE__ */ n("ul", { className: a.links, children: e.items.map((c) => /* @__PURE__ */ n("li", { children: M(c) ? /* @__PURE__ */ n(In, { folder: c, current: r }) : /* @__PURE__ */ n(P, { link: c, current: r }) }, M(c) ? `folder:${c.label}` : c.href)) });
  return e.title ? /* @__PURE__ */ n(Sn, { title: e.title, defaultOpen: e.defaultOpen ?? !0, holdsCurrent: L(W([e]), r), children: t }) : /* @__PURE__ */ n("div", { className: a.group, children: t });
}
function Sn({ title: e, defaultOpen: r, holdsCurrent: t, children: c }) {
  const [s, u] = j(r, t);
  return /* @__PURE__ */ l(k.Root, { open: s, onOpenChange: u, className: a.group, children: [
    /* @__PURE__ */ l(k.Trigger, { className: a.sectionTrigger, children: [
      e,
      /* @__PURE__ */ n(G, { "aria-hidden": !0, className: a.chevron })
    ] }),
    /* @__PURE__ */ n(k.Panel, { className: a.fold, children: c })
  ] });
}
function In({ folder: e, current: r }) {
  const [t, c] = j(e.defaultOpen ?? !1, L(e.children, r));
  return /* @__PURE__ */ l(k.Root, { open: t, onOpenChange: c, children: [
    /* @__PURE__ */ l(k.Trigger, { className: a.row, children: [
      e.icon ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: a.icon, children: e.icon }) : null,
      /* @__PURE__ */ n("span", { className: a.label, children: e.label }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: a.chevronBox, children: /* @__PURE__ */ n(G, { className: a.chevron }) })
    ] }),
    /* @__PURE__ */ n(k.Panel, { className: a.fold, children: /* @__PURE__ */ n("ul", { className: a.tree, children: e.children.map((s) => /* @__PURE__ */ n("li", { className: a.treeItem, children: /* @__PURE__ */ n(P, { link: s, current: r }) }, s.href)) }) })
  ] });
}
function yn({ links: e, current: r }) {
  return /* @__PURE__ */ n("ul", { className: a.links, children: e.map((t) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(P, { link: t, current: r }) }, t.href)) });
}
function P({ link: e, icon: r = e.icon, where: t, current: c }) {
  const s = typeof e.badge == "number";
  return /* @__PURE__ */ l(de, { href: e.href, "aria-current": e.href === c ? "page" : void 0, className: a.row, children: [
    r ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: a.icon, children: r }) : null,
    /* @__PURE__ */ n("span", { className: a.label, children: e.label }),
    e.unread && s ? /* @__PURE__ */ l(S, { children: [
      /* @__PURE__ */ n(ue, { size: "sm", pill: !0, className: a.unread, children: e.badge }),
      /* @__PURE__ */ n("span", { className: a.srOnly, children: " unread" })
    ] }) : /* @__PURE__ */ l(S, { children: [
      s ? /* @__PURE__ */ n("span", { className: a.count, children: e.badge }) : e.badge != null && e.badge !== !1 ? /* @__PURE__ */ n("span", { className: a.trail, children: e.badge }) : t ? /* @__PURE__ */ n("span", { className: a.meta, children: t }) : null,
      e.unread ? /* @__PURE__ */ n("span", { className: a.dot, children: /* @__PURE__ */ n("span", { className: a.srOnly, children: "Unread" }) }) : null
    ] })
  ] });
}
export {
  mn as M,
  Un as N,
  fn as a,
  _n as b,
  Gn as c,
  V as d,
  F as e,
  zn as f,
  Vn as g
};
