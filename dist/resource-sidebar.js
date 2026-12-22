import "./resource-sidebar.css";
import "./pui-foundation.css";
import { jsxs as s, jsx as n, Fragment as Me } from "react/jsx-runtime";
import { u as Ie } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { isComposing as qe, matchesShortcut as He, isRTL as le } from "@ui-sdk/core";
import { u as je } from "./chunks/use-drag-DxpD1QCo.js";
import { useRef as z, useState as F, useId as xe, useEffect as G } from "react";
import { PanelLeft as Pe, MoreHorizontal as Fe, Plus as Ge, PanelLeftOpen as Ke } from "@keyline-icons/react";
import { DropdownMenu as Ue } from "./dropdown-menu.js";
import { u as $ } from "./chunks/use-controllable-DzgEVa4i.js";
import { Tooltip as Xe } from "./tooltip.js";
/* empty css                               */
import { ScrollArea as y } from "@base-ui/react/scroll-area";
const Ve = "_root_15q6l_4", Oe = "_viewport_15q6l_9", Je = "_fade_15q6l_22", Qe = "_blurSoft_15q6l_32", Ye = "_blurStrong_15q6l_33", Ze = "_tint_15q6l_52", We = "_scrollbar_15q6l_60", en = "_thumb_15q6l_76", g = {
  root: Ve,
  viewport: Oe,
  fade: Je,
  blurSoft: Qe,
  blurStrong: Ye,
  tint: Ze,
  scrollbar: We,
  thumb: en
};
function nn({ className: a, fade: c, children: l }) {
  const u = z(null), _ = c ? (v) => u.current?.style.setProperty("--fade", String(Math.min(v.currentTarget.scrollTop / 24, 1))) : void 0;
  return /* @__PURE__ */ s(y.Root, { "data-slot": "scroll-area", className: a ? `${g.root} ${a}` : g.root, children: [
    /* @__PURE__ */ n(y.Viewport, { "data-slot": "scroll-area-viewport", onScroll: _, className: g.viewport, children: /* @__PURE__ */ n(y.Content, { "data-slot": "scroll-area-content", style: { minWidth: 0 }, children: l }) }),
    c ? /* @__PURE__ */ s("div", { ref: u, "aria-hidden": !0, className: g.fade, style: { "--fade-from": c }, children: [
      /* @__PURE__ */ n("div", { className: g.blurSoft }),
      /* @__PURE__ */ n("div", { className: g.blurStrong }),
      /* @__PURE__ */ n("div", { className: g.tint })
    ] }) : null,
    /* @__PURE__ */ n(
      y.Scrollbar,
      {
        "data-slot": "scroll-area-scrollbar",
        orientation: "vertical",
        className: g.scrollbar,
        render: (v, S) => /* @__PURE__ */ n("div", { ...v, "data-visible": S.hovering || S.scrolling ? "" : void 0 }),
        children: /* @__PURE__ */ n(y.Thumb, { "data-slot": "scroll-area-thumb", className: g.thumb })
      }
    )
  ] });
}
const tn = "_root_gs598_4", on = "_compact_gs598_20", an = "_clipped_gs598_26", rn = "_list_gs598_31", ln = "_railList_gs598_32", cn = "_title_gs598_38", sn = "_sectionTitle_gs598_39", dn = "_row_gs598_43", un = "_railButton_gs598_44", _n = "_iconButton_gs598_45", hn = "_account_gs598_46", pn = "_icon_gs598_45", gn = "_truncate_gs598_69", mn = "_rail_gs598_32", fn = "_railTop_gs598_84", bn = "_railGroups_gs598_92", vn = "_railFoot_gs598_106", Nn = "_chip_gs598_122", wn = "_chipIcon_gs598_133", yn = "_dot_gs598_139", Sn = "_brand_gs598_151", Bn = "_accountTile_gs598_166", An = "_accountRing_gs598_175", kn = "_panel_gs598_1", Tn = "_railSurface_gs598_190", Ln = "_panelAlone_gs598_198", $n = "_dock_gs598_206", zn = "_dockAnimated_gs598_216", Rn = "_docked_gs598_220", En = "_overlay_gs598_227", Cn = "_overlayClosed_gs598_240", Dn = "_header_gs598_252", Mn = "_hideButton_gs598_280", In = "_showButton_gs598_281", qn = "_addButton_gs598_288", Hn = "_scroll_gs598_294", jn = "_scrollBody_gs598_300", xn = "_glyph_gs598_326", Pn = "_label_gs598_335", Fn = "_count_gs598_342", Gn = "_emoji_gs598_348", Kn = "_footerAction_gs598_353", Un = "_section_gs598_39", Xn = "_sectionHead_gs598_362", Vn = "_footer_gs598_353", On = "_resize_gs598_386", Jn = "_resizeLine_gs598_397", Qn = "_resizeLineDragging_gs598_407", Yn = "_more_gs598_424", Zn = "_railSpace_gs598_431", Wn = "_moreSelected_gs598_454", e = {
  root: tn,
  compact: on,
  clipped: an,
  list: rn,
  railList: ln,
  title: cn,
  sectionTitle: sn,
  row: dn,
  railButton: un,
  iconButton: _n,
  account: hn,
  icon: pn,
  truncate: gn,
  rail: mn,
  railTop: fn,
  railGroups: bn,
  railFoot: vn,
  chip: Nn,
  chipIcon: wn,
  dot: yn,
  brand: Sn,
  accountTile: Bn,
  accountRing: An,
  panel: kn,
  railSurface: Tn,
  panelAlone: Ln,
  dock: $n,
  dockAnimated: zn,
  docked: Rn,
  overlay: En,
  overlayClosed: Cn,
  header: Dn,
  hideButton: Mn,
  showButton: In,
  addButton: qn,
  scroll: Hn,
  scrollBody: jn,
  glyph: xn,
  label: Pn,
  count: Fn,
  emoji: Gn,
  footerAction: Kn,
  section: Un,
  sectionHead: Xn,
  footer: Vn,
  resize: On,
  resizeLine: Jn,
  resizeLineDragging: Qn,
  more: Yn,
  railSpace: Zn,
  moreSelected: Wn
}, x = 56, i = (...a) => a.filter(Boolean).join(" ");
function et(a) {
  const [c, l] = F(!1);
  return G(() => {
    if (a === !1) return l(!1);
    const u = window.matchMedia(`(max-width: ${a - 0.02}px)`), _ = () => l(u.matches);
    return _(), u.addEventListener("change", _), () => u.removeEventListener("change", _);
  }, [a]), c;
}
const P = (a, c, l) => Math.min(l, Math.max(c, a));
function pt({
  title: a = "Resources",
  headerActions: c,
  rail: l = !1,
  railFooter: u = [],
  onRailAction: _,
  brand: v = /* @__PURE__ */ n(nt, {}),
  account: S = /* @__PURE__ */ n(tt, {}),
  nav: U = [],
  more: E = [],
  moreLabel: C = "More",
  sections: ie = !1,
  footer: D = !1,
  onFooter: de,
  defaultPanel: ue = "open",
  panel: _e,
  onPanelChange: he,
  collapsible: pe,
  defaultSpace: ge,
  space: me,
  onSpaceChange: fe,
  defaultActive: be,
  active: ve,
  onActiveChange: Ne,
  defaultWidth: X = 260,
  width: we,
  onWidthChange: ye,
  resizable: Se = !1,
  minWidth: N = 220,
  maxWidth: w = 400,
  layout: V = "auto",
  overlayBelow: Be = 768,
  density: Ae = "default",
  shortcuts: O = !1,
  className: ke,
  railClassName: Te,
  panelClassName: M
}) {
  const [J, I] = $(_e, ue, he), [Q, Y] = $(me, ge ?? (l ? l.flat().find((t) => !t.action)?.id : void 0) ?? "", fe), [B, Z] = $(ve, be ?? U[0]?.id ?? "", Ne), [Le, A] = $(we, X, ye), [W, $e] = F({}), [ee, ne] = F(!1), te = z(null), oe = `resource-sidebar${xe()}`, ae = z(null), m = l !== !1, k = et(m && V === "auto" ? Be : !1), h = !m || J === "open", b = m && (V === "overlay" || k), ze = m && (pe ?? !0), p = P(Le, N, w), T = () => I("open"), L = (t = !1) => {
    I("hidden"), t && requestAnimationFrame(() => ae.current?.focus());
  }, q = (t) => {
    Z(t), b && L();
  }, re = z(k);
  G(() => {
    k && !re.current && J === "open" && I("hidden"), re.current = k;
  }), Ie(b && h, te, L, void 0, '[role="menu"]'), G(() => {
    if (!m || !O) return;
    const t = (r) => {
      r.defaultPrevented || qe(r) || !He(r, "[") || r.target instanceof HTMLElement && (r.target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(r.target.tagName)) || (r.preventDefault(), h ? L() : T());
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  });
  const Re = je(), Ee = (t) => {
    if (t.button !== 0 || !t.isPrimary) return;
    t.preventDefault();
    const r = t.clientX, o = le(t.currentTarget) ? -1 : 1;
    ne(!0), Re(t, {
      onMove: ({ x: d }) => A(P(p + (d - r) * o, N, w)),
      onEnd: (d, j) => {
        j && A(p), ne(!1);
      }
    });
  }, Ce = (t) => {
    const r = le(t.currentTarget) ? -1 : 1, o = t.shiftKey ? 48 : 16, d = { ArrowRight: p + o * r, ArrowLeft: p - o * r, Home: N, End: w }[t.key];
    d !== void 0 && (t.preventDefault(), A(P(d, N, w)));
  }, De = (t) => {
    if (t.onAdd) return t.onAdd();
    const r = W[t.id] ?? [], o = r.length + 1, d = { id: `${t.id}-untitled-${o}`, label: o > 1 ? `Untitled ${o}` : "Untitled", emoji: "📁" };
    $e((j) => ({ ...j, [t.id]: [...r, d] })), Z(d.id), requestAnimationFrame(() => document.getElementById(`${oe}-${d.id}`)?.scrollIntoView({ block: "nearest" }));
  }, f = E.flat().find((t) => t.id === B), H = /* @__PURE__ */ s(Me, { children: [
    /* @__PURE__ */ s("div", { className: e.header, children: [
      /* @__PURE__ */ n("h2", { className: e.title, children: a }),
      c,
      ze ? /* @__PURE__ */ n(R, { label: "Hide panel · [", side: "bottom", children: /* @__PURE__ */ n("button", { type: "button", "aria-label": "Hide panel", onClick: () => L(!0), className: i(e.iconButton, e.hideButton), children: /* @__PURE__ */ n(Pe, { className: e.icon, "aria-hidden": !0 }) }) }) : null
    ] }),
    /* @__PURE__ */ n(nn, { fade: "var(--pui-surface)", className: e.scroll, children: /* @__PURE__ */ s("div", { className: e.scrollBody, children: [
      /* @__PURE__ */ n("nav", { "aria-label": a, children: /* @__PURE__ */ s("ul", { className: e.list, children: [
        U.map((t) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(ce, { icon: /* @__PURE__ */ n(t.icon, { className: e.icon, "aria-hidden": !0 }), label: t.label, count: t.count, current: B === t.id, onSelect: () => q(t.id) }) }, t.id)),
        E.length ? /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
          Ue,
          {
            side: b ? "bottom" : "right",
            align: "start",
            modal: !1,
            items: E.flatMap(
              (t, r) => t.map((o, d) => ({
                label: o.label,
                icon: /* @__PURE__ */ n(o.icon, { className: e.icon, "aria-hidden": !0 }),
                current: B === o.id,
                onSelect: () => q(o.id),
                separatorBefore: r > 0 && d === 0
              }))
            ),
            trigger: /* @__PURE__ */ s("button", { type: "button", "aria-label": f ? `${C}, ${f.label} selected` : C, className: i(e.row, e.more, f && e.moreSelected), children: [
              /* @__PURE__ */ n(K, { children: f ? /* @__PURE__ */ n(f.icon, { className: e.icon, "aria-hidden": !0 }) : /* @__PURE__ */ n(Fe, { className: e.icon, "aria-hidden": !0 }) }),
              /* @__PURE__ */ n("span", { className: e.truncate, children: f ? f.label : C })
            ] })
          }
        ) }) : null
      ] }) }),
      (ie || []).map((t) => {
        const r = t.addLabel ?? `Add to ${t.label}`;
        return /* @__PURE__ */ s("section", { "aria-label": t.label, className: e.section, children: [
          /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
            /* @__PURE__ */ n("h3", { className: e.sectionTitle, children: t.label }),
            /* @__PURE__ */ n(R, { label: r, side: "bottom", children: /* @__PURE__ */ n("button", { type: "button", "aria-label": r, onClick: () => De(t), className: i(e.iconButton, e.addButton), children: /* @__PURE__ */ n(Ge, { className: e.icon, "aria-hidden": !0 }) }) })
          ] }),
          /* @__PURE__ */ n("ul", { className: e.list, children: [...t.items, ...W[t.id] ?? []].map((o) => /* @__PURE__ */ n("li", { id: `${oe}-${o.id}`, children: /* @__PURE__ */ n(
            ce,
            {
              icon: o.icon ? /* @__PURE__ */ n(o.icon, { className: e.icon, "aria-hidden": !0 }) : /* @__PURE__ */ n("span", { className: e.emoji, children: o.emoji }),
              label: o.label,
              count: o.count,
              current: B === o.id,
              onSelect: () => q(o.id)
            }
          ) }, o.id)) })
        ] }, t.id);
      })
    ] }) }),
    D ? /* @__PURE__ */ n("div", { className: e.footer, children: /* @__PURE__ */ s("button", { type: "button", onClick: de, className: i(e.row, e.footerAction), children: [
      /* @__PURE__ */ n(K, { children: /* @__PURE__ */ n(D.icon, { className: e.icon, "aria-hidden": !0 }) }),
      /* @__PURE__ */ n("span", { className: e.truncate, children: D.label })
    ] }) }) : null,
    Se && !b ? /* @__PURE__ */ n(
      "div",
      {
        role: "separator",
        "aria-orientation": "vertical",
        "aria-label": "Resize panel",
        "aria-valuemin": N,
        "aria-valuemax": w,
        "aria-valuenow": Math.round(p),
        tabIndex: 0,
        onPointerDown: Ee,
        onKeyDown: Ce,
        onDoubleClick: () => A(X),
        className: e.resize,
        children: /* @__PURE__ */ n("span", { "aria-hidden": !0, className: i(e.resizeLine, ee && e.resizeLineDragging) })
      }
    ) : null
  ] });
  return /* @__PURE__ */ s("aside", { ref: te, "aria-label": `${a} navigation`, className: i(e.root, Ae === "compact" && e.compact, !b && e.clipped, ke), children: [
    m ? /* @__PURE__ */ s("nav", { "aria-label": "Spaces", style: { width: x }, className: i(e.rail, Te), children: [
      /* @__PURE__ */ n("div", { className: e.railTop, children: h ? v : /* @__PURE__ */ n(R, { label: O ? "Show panel · [" : "Show panel", children: /* @__PURE__ */ n("button", { ref: ae, type: "button", "aria-label": "Show panel", "aria-expanded": !1, onClick: T, className: i(e.iconButton, e.showButton), children: /* @__PURE__ */ n(Ke, { className: e.icon, "aria-hidden": !0 }) }) }) }),
      /* @__PURE__ */ n("div", { className: e.railGroups, children: l.map((t, r) => /* @__PURE__ */ n("ul", { className: e.railList, children: t.map((o) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
        se,
        {
          item: o,
          current: !o.action && Q === o.id,
          onSelect: () => {
            if (o.action) return _?.(o.id);
            Y(o.id), h || T();
          }
        }
      ) }, o.id)) }, r)) }),
      /* @__PURE__ */ s("ul", { className: i(e.railList, e.railFoot), children: [
        u.map((t) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
          se,
          {
            item: t,
            current: !t.action && Q === t.id,
            onSelect: () => {
              if (t.action) return _?.(t.id);
              Y(t.id), h || T();
            }
          }
        ) }, t.id)),
        /* @__PURE__ */ n("li", { children: S })
      ] })
    ] }) : null,
    m ? b ? (
      // Floats over the page from the rail's edge; kept mounted so it can animate, inert while closed.
      /* @__PURE__ */ n(
        "div",
        {
          inert: !h,
          style: { width: `min(${p}px, calc(100vw - ${x + 16}px))`, insetInlineStart: x },
          className: i(e.panel, e.railSurface, e.overlay, !h && e.overlayClosed, M),
          children: H
        }
      )
    ) : (
      // Docked: the wrapper's width animates between 0 and the panel's; the clip lets the shadow fall on the rail.
      /* @__PURE__ */ n("div", { style: { width: h ? p : 0 }, className: i(e.dock, !ee && e.dockAnimated), children: /* @__PURE__ */ n("div", { inert: !h, style: { width: p }, className: i(e.panel, e.railSurface, e.docked, M), children: H }) })
    ) : /* @__PURE__ */ n("div", { style: { width: p }, className: i(e.panel, e.panelAlone, M), children: H })
  ] });
}
function K({ children: a }) {
  return /* @__PURE__ */ n("span", { className: e.glyph, children: a });
}
function ce({ icon: a, label: c, count: l, current: u, onSelect: _ }) {
  return /* @__PURE__ */ s("button", { type: "button", "aria-current": u ? "page" : void 0, onClick: _, className: e.row, children: [
    /* @__PURE__ */ n(K, { children: a }),
    /* @__PURE__ */ n("span", { className: e.label, children: c }),
    l !== void 0 ? /* @__PURE__ */ n("span", { className: e.count, children: l }) : null
  ] });
}
function se({ item: a, current: c, onSelect: l }) {
  return /* @__PURE__ */ n(R, { label: a.label, children: /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      "aria-label": a.dot ? `${a.label}, unread` : a.label,
      "aria-current": c ? "page" : void 0,
      onClick: l,
      className: i(e.railButton, !a.action && e.railSpace),
      children: [
        a.action ? /* @__PURE__ */ n("span", { className: e.chip, children: /* @__PURE__ */ n(a.icon, { className: e.chipIcon, strokeWidth: 2.25, "aria-hidden": !0 }) }) : /* @__PURE__ */ n(a.icon, { className: e.icon, "aria-hidden": !0 }),
        a.dot ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.dot }) : null
      ]
    }
  ) });
}
function R({ label: a, side: c = "right", children: l }) {
  return /* @__PURE__ */ n(Xe, { content: a, side: c, children: l });
}
function nt() {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.brand });
}
function tt() {
  return /* @__PURE__ */ n("button", { type: "button", "aria-label": "Account", className: e.account, children: /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.accountTile, children: /* @__PURE__ */ n("span", { className: e.accountRing }) }) });
}
export {
  pt as ResourceSidebar
};
