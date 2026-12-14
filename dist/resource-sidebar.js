import "./resource-sidebar.css";
import "./pui-foundation.css";
import { jsxs as i, jsx as n, Fragment as De } from "react/jsx-runtime";
import { u as Me } from "./chunks/use-dismiss-layer-5QotDQXy.js";
import { isComposing as Ie, matchesShortcut as qe, isRTL as le } from "@ui-sdk/core";
import { u as He } from "./chunks/use-drag-DxpD1QCo.js";
import { useRef as $, useState as F, useId as je, useEffect as G } from "react";
import { PanelLeft as Pe, MoreHorizontal as Fe, Plus as Ge, PanelLeftOpen as Ke } from "@keyline-icons/react";
import { DropdownMenu as Ue } from "./dropdown-menu.js";
import { u as L } from "./chunks/use-controllable-DzgEVa4i.js";
import { Tooltip as Xe } from "./tooltip.js";
/* empty css                               */
import { ScrollArea as w } from "@base-ui/react/scroll-area";
const Ve = "_root_15q6l_4", Oe = "_viewport_15q6l_9", Je = "_fade_15q6l_22", Qe = "_blurSoft_15q6l_32", Ye = "_blurStrong_15q6l_33", Ze = "_tint_15q6l_52", We = "_scrollbar_15q6l_60", en = "_thumb_15q6l_76", m = {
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
  const h = $(null), u = c ? (N) => h.current?.style.setProperty("--fade", String(Math.min(N.currentTarget.scrollTop / 24, 1))) : void 0;
  return /* @__PURE__ */ i(w.Root, { "data-slot": "scroll-area", className: a ? `${m.root} ${a}` : m.root, children: [
    /* @__PURE__ */ n(w.Viewport, { "data-slot": "scroll-area-viewport", onScroll: u, className: m.viewport, children: /* @__PURE__ */ n(w.Content, { "data-slot": "scroll-area-content", style: { minWidth: 0 }, children: l }) }),
    c ? /* @__PURE__ */ i("div", { ref: h, "aria-hidden": !0, className: m.fade, style: { "--fade-from": c }, children: [
      /* @__PURE__ */ n("div", { className: m.blurSoft }),
      /* @__PURE__ */ n("div", { className: m.blurStrong }),
      /* @__PURE__ */ n("div", { className: m.tint })
    ] }) : null,
    /* @__PURE__ */ n(
      w.Scrollbar,
      {
        "data-slot": "scroll-area-scrollbar",
        orientation: "vertical",
        className: m.scrollbar,
        render: (N, y) => /* @__PURE__ */ n("div", { ...N, "data-visible": y.hovering || y.scrolling ? "" : void 0 }),
        children: /* @__PURE__ */ n(w.Thumb, { "data-slot": "scroll-area-thumb", className: m.thumb })
      }
    )
  ] });
}
const tn = "_root_1hdhx_4", on = "_compact_1hdhx_20", an = "_clipped_1hdhx_26", rn = "_list_1hdhx_31", ln = "_railList_1hdhx_32", cn = "_title_1hdhx_38", sn = "_sectionTitle_1hdhx_39", dn = "_row_1hdhx_43", hn = "_railButton_1hdhx_44", un = "_iconButton_1hdhx_45", _n = "_account_1hdhx_46", pn = "_icon_1hdhx_45", mn = "_truncate_1hdhx_69", fn = "_rail_1hdhx_32", bn = "_railTop_1hdhx_84", vn = "_railGroups_1hdhx_92", Nn = "_railFoot_1hdhx_106", xn = "_chip_1hdhx_122", gn = "_chipIcon_1hdhx_133", wn = "_dot_1hdhx_139", yn = "_brand_1hdhx_151", Sn = "_accountTile_1hdhx_166", Bn = "_accountRing_1hdhx_175", An = "_panel_1hdhx_1", kn = "_railSurface_1hdhx_190", Tn = "_panelAlone_1hdhx_198", Ln = "_dock_1hdhx_206", $n = "_dockAnimated_1hdhx_216", zn = "_docked_1hdhx_220", Rn = "_overlay_1hdhx_227", En = "_overlayClosed_1hdhx_240", Cn = "_header_1hdhx_252", Dn = "_hideButton_1hdhx_280", Mn = "_showButton_1hdhx_281", In = "_addButton_1hdhx_288", qn = "_scroll_1hdhx_294", Hn = "_scrollBody_1hdhx_300", jn = "_glyph_1hdhx_326", Pn = "_label_1hdhx_335", Fn = "_count_1hdhx_342", Gn = "_emoji_1hdhx_348", Kn = "_footerAction_1hdhx_353", Un = "_section_1hdhx_39", Xn = "_sectionHead_1hdhx_362", Vn = "_footer_1hdhx_353", On = "_resize_1hdhx_386", Jn = "_resizeLine_1hdhx_397", Qn = "_resizeLineDragging_1hdhx_407", Yn = "_more_1hdhx_424", Zn = "_railSpace_1hdhx_431", Wn = "_moreSelected_1hdhx_454", e = {
  root: tn,
  compact: on,
  clipped: an,
  list: rn,
  railList: ln,
  title: cn,
  sectionTitle: sn,
  row: dn,
  railButton: hn,
  iconButton: un,
  account: _n,
  icon: pn,
  truncate: mn,
  rail: fn,
  railTop: bn,
  railGroups: vn,
  railFoot: Nn,
  chip: xn,
  chipIcon: gn,
  dot: wn,
  brand: yn,
  accountTile: Sn,
  accountRing: Bn,
  panel: An,
  railSurface: kn,
  panelAlone: Tn,
  dock: Ln,
  dockAnimated: $n,
  docked: zn,
  overlay: Rn,
  overlayClosed: En,
  header: Cn,
  hideButton: Dn,
  showButton: Mn,
  addButton: In,
  scroll: qn,
  scrollBody: Hn,
  glyph: jn,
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
}, j = 56, s = (...a) => a.filter(Boolean).join(" ");
function et(a) {
  const [c, l] = F(!1);
  return G(() => {
    if (a === !1) return l(!1);
    const h = window.matchMedia(`(max-width: ${a - 0.02}px)`), u = () => l(h.matches);
    return u(), h.addEventListener("change", u), () => h.removeEventListener("change", u);
  }, [a]), c;
}
const P = (a, c, l) => Math.min(l, Math.max(c, a));
function pt({
  title: a = "Resources",
  headerActions: c,
  rail: l = !1,
  railFooter: h = [],
  onRailAction: u,
  brand: N = /* @__PURE__ */ n(nt, {}),
  account: y = /* @__PURE__ */ n(tt, {}),
  nav: U = [],
  more: R = [],
  moreLabel: E = "More",
  sections: se = !1,
  footer: C = !1,
  onFooter: de,
  defaultPanel: he = "open",
  panel: ue,
  onPanelChange: _e,
  collapsible: pe,
  defaultSpace: me,
  space: fe,
  onSpaceChange: be,
  defaultActive: ve,
  active: Ne,
  onActiveChange: xe,
  defaultWidth: X = 260,
  width: ge,
  onWidthChange: we,
  resizable: ye = !1,
  minWidth: x = 220,
  maxWidth: g = 400,
  layout: V = "auto",
  overlayBelow: Se = 768,
  density: Be = "default",
  shortcuts: O = !1,
  className: Ae,
  railClassName: ke,
  panelClassName: D
}) {
  const [J, M] = L(ue, he, _e), [Q, Y] = L(fe, me ?? (l ? l.flat().find((t) => !t.action)?.id : void 0) ?? "", be), [S, Z] = L(Ne, ve ?? U[0]?.id ?? "", xe), [Te, B] = L(ge, X, we), [W, Le] = F({}), [ee, ne] = F(!1), te = $(null), oe = `resource-sidebar${je()}`, ae = $(null), f = l !== !1, A = et(f && V === "auto" ? Se : !1), _ = !f || J === "open", v = f && (V === "overlay" || A), $e = f && (pe ?? !0), p = P(Te, x, g), k = () => M("open"), T = (t = !1) => {
    M("hidden"), t && requestAnimationFrame(() => ae.current?.focus());
  }, I = (t) => {
    Z(t), v && T();
  }, re = $(A);
  G(() => {
    A && !re.current && J === "open" && M("hidden"), re.current = A;
  }), Me(v && _, te, T, void 0, '[role="menu"]'), G(() => {
    if (!f || !O) return;
    const t = (r) => {
      r.defaultPrevented || Ie(r) || !qe(r, "[") || r.target instanceof HTMLElement && (r.target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(r.target.tagName)) || (r.preventDefault(), _ ? T() : k());
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  });
  const ze = He(), Re = (t) => {
    if (t.button !== 0 || !t.isPrimary) return;
    t.preventDefault();
    const r = t.clientX, o = le(t.currentTarget) ? -1 : 1;
    ne(!0), ze(t, {
      onMove: ({ x: d }) => B(P(p + (d - r) * o, x, g)),
      onEnd: (d, H) => {
        H && B(p), ne(!1);
      }
    });
  }, Ee = (t) => {
    const r = le(t.currentTarget) ? -1 : 1, o = t.shiftKey ? 48 : 16, d = { ArrowRight: p + o * r, ArrowLeft: p - o * r, Home: x, End: g }[t.key];
    d !== void 0 && (t.preventDefault(), B(P(d, x, g)));
  }, Ce = (t) => {
    if (t.onAdd) return t.onAdd();
    const r = W[t.id] ?? [], o = r.length + 1, d = { id: `${t.id}-untitled-${o}`, label: o > 1 ? `Untitled ${o}` : "Untitled", emoji: "📁" };
    Le((H) => ({ ...H, [t.id]: [...r, d] })), Z(d.id), requestAnimationFrame(() => document.getElementById(`${oe}-${d.id}`)?.scrollIntoView({ block: "nearest" }));
  }, b = R.flat().find((t) => t.id === S), q = /* @__PURE__ */ i(De, { children: [
    /* @__PURE__ */ i("div", { className: e.header, children: [
      /* @__PURE__ */ n("h2", { className: e.title, children: a }),
      c,
      $e ? /* @__PURE__ */ n(z, { label: "Hide panel · [", side: "bottom", children: /* @__PURE__ */ n("button", { type: "button", "aria-label": "Hide panel", onClick: () => T(!0), className: s(e.iconButton, e.hideButton), children: /* @__PURE__ */ n(Pe, { className: e.icon, "aria-hidden": !0 }) }) }) : null
    ] }),
    /* @__PURE__ */ n(nn, { fade: "var(--pui-surface)", className: e.scroll, children: /* @__PURE__ */ i("div", { className: e.scrollBody, children: [
      /* @__PURE__ */ n("nav", { "aria-label": a, children: /* @__PURE__ */ i("ul", { className: e.list, children: [
        U.map((t) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(ce, { icon: /* @__PURE__ */ n(t.icon, { className: e.icon, "aria-hidden": !0 }), label: t.label, count: t.count, current: S === t.id, onSelect: () => I(t.id) }) }, t.id)),
        R.length ? /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
          Ue,
          {
            side: v ? "bottom" : "right",
            align: "start",
            modal: !1,
            items: R.flatMap(
              (t, r) => t.map((o, d) => ({
                label: o.label,
                icon: /* @__PURE__ */ n(o.icon, { className: e.icon, "aria-hidden": !0 }),
                current: S === o.id,
                onSelect: () => I(o.id),
                separatorBefore: r > 0 && d === 0
              }))
            ),
            trigger: /* @__PURE__ */ i("button", { type: "button", "aria-label": b ? `${E}, ${b.label} selected` : E, className: s(e.row, e.more, b && e.moreSelected), children: [
              /* @__PURE__ */ n(K, { children: b ? /* @__PURE__ */ n(b.icon, { className: e.icon, "aria-hidden": !0 }) : /* @__PURE__ */ n(Fe, { className: e.icon, "aria-hidden": !0 }) }),
              /* @__PURE__ */ n("span", { className: e.truncate, children: b ? b.label : E })
            ] })
          }
        ) }) : null
      ] }) }),
      (se || []).map((t) => {
        const r = t.addLabel ?? `Add to ${t.label}`;
        return /* @__PURE__ */ i("section", { "aria-label": t.label, className: e.section, children: [
          /* @__PURE__ */ i("div", { className: e.sectionHead, children: [
            /* @__PURE__ */ n("h3", { className: e.sectionTitle, children: t.label }),
            /* @__PURE__ */ n(z, { label: r, side: "bottom", children: /* @__PURE__ */ n("button", { type: "button", "aria-label": r, onClick: () => Ce(t), className: s(e.iconButton, e.addButton), children: /* @__PURE__ */ n(Ge, { className: e.icon, "aria-hidden": !0 }) }) })
          ] }),
          /* @__PURE__ */ n("ul", { className: e.list, children: [...t.items, ...W[t.id] ?? []].map((o) => /* @__PURE__ */ n("li", { id: `${oe}-${o.id}`, children: /* @__PURE__ */ n(
            ce,
            {
              icon: o.icon ? /* @__PURE__ */ n(o.icon, { className: e.icon, "aria-hidden": !0 }) : /* @__PURE__ */ n("span", { className: e.emoji, children: o.emoji }),
              label: o.label,
              count: o.count,
              current: S === o.id,
              onSelect: () => I(o.id)
            }
          ) }, o.id)) })
        ] }, t.id);
      })
    ] }) }),
    C ? /* @__PURE__ */ n("div", { className: e.footer, children: /* @__PURE__ */ i("button", { type: "button", onClick: de, className: s(e.row, e.footerAction), children: [
      /* @__PURE__ */ n(K, { children: /* @__PURE__ */ n(C.icon, { className: e.icon, "aria-hidden": !0 }) }),
      /* @__PURE__ */ n("span", { className: e.truncate, children: C.label })
    ] }) }) : null,
    ye && !v ? /* @__PURE__ */ n(
      "div",
      {
        role: "separator",
        "aria-orientation": "vertical",
        "aria-label": "Resize panel",
        "aria-valuemin": x,
        "aria-valuemax": g,
        "aria-valuenow": Math.round(p),
        tabIndex: 0,
        onPointerDown: Re,
        onKeyDown: Ee,
        onDoubleClick: () => B(X),
        className: e.resize,
        children: /* @__PURE__ */ n("span", { "aria-hidden": !0, className: s(e.resizeLine, ee && e.resizeLineDragging) })
      }
    ) : null
  ] });
  return /* @__PURE__ */ i("aside", { ref: te, "aria-label": `${a} navigation`, className: s(e.root, Be === "compact" && e.compact, !v && e.clipped, Ae), children: [
    f ? /* @__PURE__ */ i("nav", { "aria-label": "Spaces", style: { width: j }, className: s(e.rail, ke), children: [
      /* @__PURE__ */ n("div", { className: e.railTop, children: _ ? N : /* @__PURE__ */ n(z, { label: O ? "Show panel · [" : "Show panel", children: /* @__PURE__ */ n("button", { ref: ae, type: "button", "aria-label": "Show panel", "aria-expanded": !1, onClick: k, className: s(e.iconButton, e.showButton), children: /* @__PURE__ */ n(Ke, { className: e.icon, "aria-hidden": !0 }) }) }) }),
      /* @__PURE__ */ n("div", { className: e.railGroups, children: l.map((t, r) => /* @__PURE__ */ n("ul", { className: e.railList, children: t.map((o) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
        ie,
        {
          item: o,
          current: !o.action && Q === o.id,
          onSelect: () => {
            if (o.action) return u?.(o.id);
            Y(o.id), _ || k();
          }
        }
      ) }, o.id)) }, r)) }),
      /* @__PURE__ */ i("ul", { className: s(e.railList, e.railFoot), children: [
        h.map((t) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
          ie,
          {
            item: t,
            current: !t.action && Q === t.id,
            onSelect: () => {
              if (t.action) return u?.(t.id);
              Y(t.id), _ || k();
            }
          }
        ) }, t.id)),
        /* @__PURE__ */ n("li", { children: y })
      ] })
    ] }) : null,
    f ? v ? (
      // Floats over the page from the rail's edge; kept mounted so it can animate, inert while closed.
      /* @__PURE__ */ n(
        "div",
        {
          inert: !_,
          style: { width: `min(${p}px, calc(100vw - ${j + 16}px))`, insetInlineStart: j },
          className: s(e.panel, e.railSurface, e.overlay, !_ && e.overlayClosed, D),
          children: q
        }
      )
    ) : (
      // Docked: the wrapper's width animates between 0 and the panel's; the clip lets the shadow fall on the rail.
      /* @__PURE__ */ n("div", { style: { width: _ ? p : 0 }, className: s(e.dock, !ee && e.dockAnimated), children: /* @__PURE__ */ n("div", { inert: !_, style: { width: p }, className: s(e.panel, e.railSurface, e.docked, D), children: q }) })
    ) : /* @__PURE__ */ n("div", { style: { width: p }, className: s(e.panel, e.panelAlone, D), children: q })
  ] });
}
function K({ children: a }) {
  return /* @__PURE__ */ n("span", { className: e.glyph, children: a });
}
function ce({ icon: a, label: c, count: l, current: h, onSelect: u }) {
  return /* @__PURE__ */ i("button", { type: "button", "aria-current": h ? "page" : void 0, onClick: u, className: e.row, children: [
    /* @__PURE__ */ n(K, { children: a }),
    /* @__PURE__ */ n("span", { className: e.label, children: c }),
    l !== void 0 ? /* @__PURE__ */ n("span", { className: e.count, children: l }) : null
  ] });
}
function ie({ item: a, current: c, onSelect: l }) {
  return /* @__PURE__ */ n(z, { label: a.label, children: /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      "aria-label": a.dot ? `${a.label}, unread` : a.label,
      "aria-current": c ? "page" : void 0,
      onClick: l,
      className: s(e.railButton, !a.action && e.railSpace),
      children: [
        a.action ? /* @__PURE__ */ n("span", { className: e.chip, children: /* @__PURE__ */ n(a.icon, { className: e.chipIcon, strokeWidth: 2.25, "aria-hidden": !0 }) }) : /* @__PURE__ */ n(a.icon, { className: e.icon, "aria-hidden": !0 }),
        a.dot ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.dot }) : null
      ]
    }
  ) });
}
function z({ label: a, side: c = "right", children: l }) {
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
