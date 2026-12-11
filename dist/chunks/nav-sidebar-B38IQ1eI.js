import "../nav-sidebar.css";
import "../pui-foundation.css";
import { jsx as n, jsxs as i, Fragment as v } from "react/jsx-runtime";
import * as f from "react";
import { useState as g, useRef as X, useSyncExternalStore as J, useEffect as Y } from "react";
import { Collapsible as b } from "@base-ui/react/collapsible";
import { ChevronsUpDown as Z, Check as ee, Plus as ne, Search as te, X as D, PanelLeftClose as se, ChevronDown as V } from "lucide-react";
import { Badge as ae } from "../badge.js";
import { c as re } from "./pui-provider-I59CZoQA.js";
import { SegmentedControl as oe } from "../segmented-control.js";
/* empty css                        */
import { Drawer as w } from "@base-ui/react/drawer";
import { Menu as h } from "@base-ui/react/menu";
import { mergeProps as ce } from "@base-ui/react/merge-props";
const le = "_sidebar_jyits_7", ie = "_switcher_jyits_8", de = "_menu_jyits_9", ue = "_srOnly_jyits_45", he = "_head_jyits_59", pe = "_iconButton_jyits_69", me = "_hide_jyits_107", _e = "_search_jyits_118", fe = "_searchIcon_jyits_124", we = "_searchInput_jyits_134", be = "_searchClear_jyits_168", Ne = "_searchKbd_jyits_182", ke = "_resultsStatus_jyits_200", ye = "_resultsClear_jyits_208", ge = "_views_jyits_234", ve = "_scroll_jyits_240", Ce = "_group_jyits_248", je = "_links_jyits_252", Se = "_tree_jyits_253", Ie = "_row_jyits_268", Oe = "_icon_jyits_69", Me = "_label_jyits_322", xe = "_count_jyits_330", Pe = "_meta_jyits_331", $e = "_trail_jyits_332", Be = "_unread_jyits_350", Te = "_dot_jyits_363", Ke = "_chevronBox_jyits_378", Le = "_chevron_jyits_378", Re = "_sectionTrigger_jyits_394", Ee = "_fold_jyits_399", De = "_treeItem_jyits_452", He = "_foot_jyits_488", Fe = "_switcherMark_jyits_535", Ve = "_workspaceMark_jyits_536", Ge = "_switcherName_jyits_554", ze = "_switcherChevron_jyits_563", Ue = "_menuLabel_jyits_599", We = "_menuHeader_jyits_607", qe = "_menuSeparator_jyits_617", Ae = "_menuItem_jyits_624", Qe = "_workspace_jyits_536", Xe = "_workspaceText_jyits_661", Je = "_workspaceName_jyits_666", Ye = "_workspaceDescription_jyits_676", Ze = "_workspaceCheck_jyits_686", t = {
  sidebar: le,
  switcher: ie,
  menu: de,
  srOnly: ue,
  head: he,
  iconButton: pe,
  hide: me,
  search: _e,
  searchIcon: fe,
  searchInput: we,
  searchClear: be,
  searchKbd: Ne,
  resultsStatus: ke,
  resultsClear: ye,
  views: ge,
  scroll: ve,
  group: Ce,
  links: je,
  tree: Se,
  row: Ie,
  icon: Oe,
  label: Me,
  count: xe,
  meta: Pe,
  trail: $e,
  unread: Be,
  dot: Te,
  chevronBox: Ke,
  chevron: Le,
  sectionTrigger: Re,
  fold: Ee,
  treeItem: De,
  foot: He,
  switcherMark: Fe,
  workspaceMark: Ve,
  switcherName: Ge,
  switcherChevron: ze,
  menuLabel: Ue,
  menuHeader: We,
  menuSeparator: qe,
  menuItem: Ae,
  workspace: Qe,
  workspaceText: Xe,
  workspaceName: Je,
  workspaceDescription: Ye,
  workspaceCheck: Ze
}, en = "_backdrop_6cudj_8", nn = "_viewport_6cudj_8", tn = "_popup_6cudj_75", sn = "_title_6cudj_111", I = {
  backdrop: en,
  viewport: nn,
  popup: tn,
  title: sn
};
function $n({ open: e, onOpenChange: s, side: a = "left", container: r, label: o = "Navigation", children: u }) {
  const d = r ? "" : void 0;
  return /* @__PURE__ */ n(w.Root, { swipeDirection: a, open: e, onOpenChange: (c) => s(c), children: /* @__PURE__ */ i(w.Portal, { container: r ?? void 0, children: [
    /* @__PURE__ */ n(w.Backdrop, { "data-side": a, "data-contained": d, className: I.backdrop }),
    /* @__PURE__ */ n(w.Viewport, { "data-side": a, "data-contained": d, className: I.viewport, children: /* @__PURE__ */ i(w.Popup, { "data-side": a, initialFocus: !0, className: I.popup, children: [
      /* @__PURE__ */ n(w.Title, { className: I.title, children: o }),
      u
    ] }) })
  ] }) });
}
const G = f.createContext(!1);
function an(e, s, a, r) {
  const [o, u] = f.useState(s ?? !1), d = e ?? o, [c, C] = f.useState(d);
  return d && !c && C(!0), {
    present: c,
    onOpenChange(m, N) {
      a?.(m, N), N.isCanceled || u(m);
    },
    onOpenChangeComplete(m) {
      m || C(!1), r?.(m);
    }
  };
}
function rn() {
  const e = f.useContext(G), [s, a] = f.useState(null), r = !!s?.parentElement?.closest("[data-base-ui-portal] [data-align]");
  return { anchor: e ? /* @__PURE__ */ n("span", { ref: a, style: { position: "fixed", zIndex: 50 } }) : null, container: e ? r ? void 0 : s : null };
}
function on(e, s) {
  return (a, r) => {
    const o = { ...a, "data-open": r.open ? "" : void 0, "data-closed": r.open ? void 0 : "" };
    if (typeof e == "function") return e(o, r);
    if (e) {
      const u = e;
      return f.cloneElement(u, { ...ce(o, u.props), ref: a.ref });
    }
    return f.createElement(s, o);
  };
}
function cn({ open: e, defaultOpen: s, onOpenChange: a, onOpenChangeComplete: r, modal: o = !1, ...u }) {
  const d = an(e, s, a, r);
  return /* @__PURE__ */ n(G.Provider, { value: d.present, children: /* @__PURE__ */ n(h.Root, { open: e, defaultOpen: s, modal: o, onOpenChange: d.onOpenChange, onOpenChangeComplete: d.onOpenChangeComplete, ...u }) });
}
function ln({ render: e, ...s }) {
  return /* @__PURE__ */ n(h.Trigger, { "data-slot": "menu-trigger", render: on(e, "button"), ...s });
}
function dn({ side: e, align: s = "start", sideOffset: a = 4, ...r }) {
  const o = rn();
  return /* @__PURE__ */ i(v, { children: [
    o.anchor,
    /* @__PURE__ */ n(h.Portal, { container: o.container, children: /* @__PURE__ */ n(h.Positioner, { side: e, align: s, sideOffset: a, style: { zIndex: 50 }, children: /* @__PURE__ */ n(h.Popup, { "data-slot": "menu-content", ...r }) }) })
  ] });
}
function H({ closeOnSelect: e, onSelect: s, onClick: a, ...r }) {
  return /* @__PURE__ */ n(
    h.Item,
    {
      "data-slot": "menu-item",
      closeOnClick: e,
      onClick: (o) => {
        a?.(o), s && (s(o.nativeEvent), o.nativeEvent.defaultPrevented && o.preventBaseUIHandler());
      },
      ...r
    }
  );
}
function Bn({ closeOnSelect: e, ...s }) {
  return /* @__PURE__ */ n(h.CheckboxItem, { "data-slot": "menu-checkbox-item", closeOnClick: e, ...s });
}
function un(e) {
  return /* @__PURE__ */ n(h.RadioGroup, { "data-slot": "menu-radio-group", ...e });
}
function hn({ closeOnSelect: e, ...s }) {
  return /* @__PURE__ */ n(h.RadioItem, { "data-slot": "menu-radio-item", closeOnClick: e, ...s });
}
function pn(e) {
  return /* @__PURE__ */ n(h.Group, { "data-slot": "menu-group", ...e });
}
function F(e) {
  return /* @__PURE__ */ n(h.Separator, { "data-slot": "menu-separator", ...e });
}
function Tn({ items: e, value: s, onValueChange: a, onCreate: r, menuHeader: o, actions: u = [] }) {
  const d = e.find((c) => c.id === s) ?? e[0];
  return d ? /* @__PURE__ */ i(cn, { children: [
    /* @__PURE__ */ i(ln, { "aria-label": `${d.label} workspace. Switch workspace`, className: t.switcher, children: [
      d.mark ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: t.switcherMark, children: d.mark }) : null,
      /* @__PURE__ */ n("span", { className: t.switcherName, children: d.label }),
      /* @__PURE__ */ n(Z, { "aria-hidden": !0, className: t.switcherChevron })
    ] }),
    /* @__PURE__ */ i(dn, { align: "start", sideOffset: 6, className: t.menu, children: [
      o ? /* @__PURE__ */ i(v, { children: [
        /* @__PURE__ */ n("div", { className: t.menuHeader, children: o }),
        /* @__PURE__ */ n(F, { className: t.menuSeparator })
      ] }) : null,
      /* @__PURE__ */ i(pn, { "aria-label": "Workspaces", children: [
        /* @__PURE__ */ n("p", { "aria-hidden": !0, className: t.menuLabel, children: "Workspaces" }),
        /* @__PURE__ */ n(un, { value: d.id, onValueChange: (c) => a(c), children: e.map((c) => /* @__PURE__ */ i(hn, { value: c.id, closeOnSelect: !0, className: `${t.menuItem} ${t.workspace}`, children: [
          c.mark ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: t.workspaceMark, children: c.mark }) : null,
          /* @__PURE__ */ i("span", { className: t.workspaceText, children: [
            /* @__PURE__ */ n("span", { className: t.workspaceName, children: c.label }),
            c.description ? /* @__PURE__ */ n("span", { className: t.workspaceDescription, children: c.description }) : null
          ] }),
          /* @__PURE__ */ n(ee, { "aria-hidden": !0, className: t.workspaceCheck })
        ] }, c.id)) })
      ] }),
      r || u.length ? /* @__PURE__ */ n(F, { className: t.menuSeparator }) : null,
      r ? /* @__PURE__ */ i(H, { onSelect: () => r(), className: t.menuItem, children: [
        /* @__PURE__ */ n(ne, { "aria-hidden": !0 }),
        "New workspace"
      ] }) : null,
      u.map((c) => /* @__PURE__ */ i(H, { onSelect: () => c.onSelect(), className: t.menuItem, children: [
        c.icon,
        c.label
      ] }, c.label))
    ] })
  ] }) : null;
}
const O = (e) => "children" in e, z = (e) => e.flatMap((s) => s.items.flatMap((a) => O(a) ? a.children : [a])), T = (e, s) => s !== void 0 && e.some((a) => a.href === s);
function mn(e) {
  const s = /* @__PURE__ */ new Map();
  for (const a of e)
    for (const r of a.groups)
      for (const o of r.items) {
        const u = r.title ?? (e.length > 1 ? a.label : void 0), d = O(o) ? o.children.map((c) => ({ link: c, icon: c.icon ?? o.icon, where: o.label })) : [{ link: o, icon: o.icon, where: u }];
        for (const c of d) s.has(c.link.href) || s.set(c.link.href, c);
      }
  return [...s.values()];
}
function U(e, s) {
  const [a, r] = g(e || s), [o, u] = g(s);
  return o !== s && (u(s), s && r(!0)), [a, r];
}
const _n = () => () => {
}, fn = () => /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K";
function Kn(e) {
  const { label: s = "Main", current: a, search: r, header: o, secondary: u, footer: d, onHide: c, hideButtonRef: C, onClose: m, className: N } = e, _ = e.views ?? [{ id: "main", label: "", groups: e.groups ?? [] }], K = (l) => _.find((p) => T(z(p.groups), l))?.id, [W, L] = g(() => e.defaultView ?? K(a) ?? _[0]?.id), [q, A] = g(a);
  if (q !== a) {
    A(a);
    const l = K(a);
    l && L(l);
  }
  const j = _.find((l) => l.id === W) ?? _[0], [k, x] = g(""), P = X(null), $ = k.trim().toLowerCase(), y = $ ? mn(_).filter((l) => l.link.label.toLowerCase().includes($)) : [], Q = J(_n, fn, () => "⌘K"), B = !!r?.hotkey;
  Y(() => {
    if (!B) return;
    const l = (p) => {
      const S = P.current;
      !(p.metaKey || p.ctrlKey) || p.altKey || p.shiftKey || p.key.toLowerCase() !== "k" || !S?.offsetParent || (S.focus(), document.activeElement === S && (p.preventDefault(), S.select()));
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [B]);
  const R = () => {
    x(""), P.current?.focus();
  }, E = m ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Close navigation", onClick: m, className: t.iconButton, children: /* @__PURE__ */ n(D, { "aria-hidden": !0 }) }) : c ? /* @__PURE__ */ n("button", { ref: C, type: "button", "aria-label": "Hide sidebar", onClick: c, className: `${t.iconButton} ${t.hide}`, children: /* @__PURE__ */ n(se, { "aria-hidden": !0 }) }) : null;
  return /* @__PURE__ */ i("nav", { "aria-label": s, className: N ? `${t.sidebar} ${N}` : t.sidebar, children: [
    o || E ? /* @__PURE__ */ i("div", { className: t.head, children: [
      o,
      E
    ] }) : null,
    r ? /* @__PURE__ */ i("div", { className: t.search, children: [
      /* @__PURE__ */ n(te, { "aria-hidden": !0, className: t.searchIcon }),
      /* @__PURE__ */ n(
        "input",
        {
          ref: P,
          type: "search",
          value: k,
          onChange: (l) => x(l.target.value),
          onKeyDown: (l) => {
            l.key === "Escape" && (k ? (l.stopPropagation(), x("")) : l.currentTarget.blur());
          },
          placeholder: r.placeholder ?? "Search",
          "aria-label": "Search the sidebar",
          autoComplete: "off",
          spellCheck: !1,
          className: t.searchInput
        }
      ),
      k ? /* @__PURE__ */ n("button", { type: "button", "aria-label": "Clear search", onClick: R, className: `${t.iconButton} ${t.searchClear}`, children: /* @__PURE__ */ n(D, { "aria-hidden": !0 }) }) : B ? /* @__PURE__ */ n("kbd", { dir: "ltr", className: t.searchKbd, children: Q }) : null
    ] }) : null,
    $ ? (
      // Results replace the views while you type; they update in place, without motion.
      /* @__PURE__ */ i("div", { className: t.scroll, children: [
        /* @__PURE__ */ n("p", { role: "status", className: t.resultsStatus, children: y.length === 0 ? `No matches for “${k.trim()}”` : y.length === 1 ? "1 result" : `${y.length} results` }),
        y.length > 0 ? /* @__PURE__ */ n("ul", { className: t.links, children: y.map((l) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(M, { link: l.link, icon: l.icon, where: l.where, current: a }) }, l.link.href)) }) : /* @__PURE__ */ n("button", { type: "button", onClick: R, className: t.resultsClear, children: "Clear search" })
      ] })
    ) : /* @__PURE__ */ i(v, { children: [
      _.length > 1 && j ? /* @__PURE__ */ n("div", { className: t.views, children: /* @__PURE__ */ n(
        oe,
        {
          label: "Sidebar view",
          size: "sm",
          fullWidth: !0,
          value: j.id,
          onValueChange: (l) => {
            L(l), e.onViewChange?.(l);
          },
          options: _.map((l) => ({ value: l.id, label: l.label }))
        }
      ) }) : null,
      /* @__PURE__ */ n("div", { className: t.scroll, children: j?.groups.map((l, p) => /* @__PURE__ */ n(wn, { group: l, current: a }, `${j.id}:${l.title ?? p}`)) })
    ] }),
    u?.length || d ? /* @__PURE__ */ i("div", { className: t.foot, children: [
      u?.length ? /* @__PURE__ */ n(kn, { links: u, current: a }) : null,
      d ? /* @__PURE__ */ n("div", { children: d }) : null
    ] }) : null
  ] });
}
function wn({ group: e, current: s }) {
  const a = /* @__PURE__ */ n("ul", { className: t.links, children: e.items.map((r) => /* @__PURE__ */ n("li", { children: O(r) ? /* @__PURE__ */ n(Nn, { folder: r, current: s }) : /* @__PURE__ */ n(M, { link: r, current: s }) }, O(r) ? `folder:${r.label}` : r.href)) });
  return e.title ? /* @__PURE__ */ n(bn, { title: e.title, defaultOpen: e.defaultOpen ?? !0, holdsCurrent: T(z([e]), s), children: a }) : /* @__PURE__ */ n("div", { className: t.group, children: a });
}
function bn({ title: e, defaultOpen: s, holdsCurrent: a, children: r }) {
  const [o, u] = U(s, a);
  return /* @__PURE__ */ i(b.Root, { open: o, onOpenChange: u, className: t.group, children: [
    /* @__PURE__ */ i(b.Trigger, { className: t.sectionTrigger, children: [
      e,
      /* @__PURE__ */ n(V, { "aria-hidden": !0, className: t.chevron })
    ] }),
    /* @__PURE__ */ n(b.Panel, { className: t.fold, children: r })
  ] });
}
function Nn({ folder: e, current: s }) {
  const [a, r] = U(e.defaultOpen ?? !1, T(e.children, s));
  return /* @__PURE__ */ i(b.Root, { open: a, onOpenChange: r, children: [
    /* @__PURE__ */ i(b.Trigger, { className: t.row, children: [
      e.icon ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: t.icon, children: e.icon }) : null,
      /* @__PURE__ */ n("span", { className: t.label, children: e.label }),
      /* @__PURE__ */ n("span", { "aria-hidden": !0, className: t.chevronBox, children: /* @__PURE__ */ n(V, { className: t.chevron }) })
    ] }),
    /* @__PURE__ */ n(b.Panel, { className: t.fold, children: /* @__PURE__ */ n("ul", { className: t.tree, children: e.children.map((o) => /* @__PURE__ */ n("li", { className: t.treeItem, children: /* @__PURE__ */ n(M, { link: o, current: s }) }, o.href)) }) })
  ] });
}
function kn({ links: e, current: s }) {
  return /* @__PURE__ */ n("ul", { className: t.links, children: e.map((a) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(M, { link: a, current: s }) }, a.href)) });
}
function M({ link: e, icon: s = e.icon, where: a, current: r }) {
  const o = typeof e.badge == "number";
  return /* @__PURE__ */ i(re, { href: e.href, "aria-current": e.href === r ? "page" : void 0, className: t.row, children: [
    s ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: t.icon, children: s }) : null,
    /* @__PURE__ */ n("span", { className: t.label, children: e.label }),
    e.unread && o ? /* @__PURE__ */ i(v, { children: [
      /* @__PURE__ */ n(ae, { size: "sm", pill: !0, className: t.unread, children: e.badge }),
      /* @__PURE__ */ n("span", { className: t.srOnly, children: " unread" })
    ] }) : /* @__PURE__ */ i(v, { children: [
      o ? /* @__PURE__ */ n("span", { className: t.count, children: e.badge }) : e.badge != null && e.badge !== !1 ? /* @__PURE__ */ n("span", { className: t.trail, children: e.badge }) : a ? /* @__PURE__ */ n("span", { className: t.meta, children: a }) : null,
      e.unread ? /* @__PURE__ */ n("span", { className: t.dot, children: /* @__PURE__ */ n("span", { className: t.srOnly, children: "Unread" }) }) : null
    ] })
  ] });
}
export {
  cn as M,
  Kn as N,
  ln as a,
  dn as b,
  Bn as c,
  F as d,
  H as e,
  Tn as f,
  $n as g
};
