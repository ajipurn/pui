import "./resource-sidebar.css";
import "./pui-foundation.css";
import { jsxs as i, jsx as n, Fragment as De } from "react/jsx-runtime";
import { useRef as E, useState as X, useId as Me, useEffect as q } from "react";
import { PanelLeft as He, MoreHorizontal as Pe, Plus as xe, PanelLeftOpen as Fe } from "@keyline-icons/react";
import { DropdownMenu as Ke } from "./dropdown-menu.js";
import { u as T } from "./chunks/use-controllable-DzgEVa4i.js";
import { Tooltip as Ge } from "./tooltip.js";
/* empty css                               */
import { ScrollArea as y } from "@base-ui/react/scroll-area";
const Xe = "_root_e6pcd_4", qe = "_viewport_e6pcd_10", Ue = "_fade_e6pcd_25", Ve = "_blurSoft_e6pcd_35", Oe = "_blurStrong_e6pcd_36", Je = "_tint_e6pcd_55", Qe = "_scrollbar_e6pcd_63", Ye = "_thumb_e6pcd_79", h = {
  root: Xe,
  viewport: qe,
  fade: Ue,
  blurSoft: Ve,
  blurStrong: Oe,
  tint: Je,
  scrollbar: Qe,
  thumb: Ye
};
function Ze({ className: a, fade: l, children: c }) {
  const u = E(null), _ = l ? (v) => u.current?.style.setProperty("--fade", String(Math.min(v.currentTarget.scrollTop / 24, 1))) : void 0;
  return /* @__PURE__ */ i(y.Root, { "data-slot": "scroll-area", className: a ? `${h.root} ${a}` : h.root, children: [
    /* @__PURE__ */ n(y.Viewport, { "data-slot": "scroll-area-viewport", onScroll: _, className: h.viewport, children: /* @__PURE__ */ n(y.Content, { "data-slot": "scroll-area-content", style: { minWidth: 0 }, children: c }) }),
    l ? /* @__PURE__ */ i("div", { ref: u, "aria-hidden": !0, className: h.fade, style: { "--fade-from": l }, children: [
      /* @__PURE__ */ n("div", { className: h.blurSoft }),
      /* @__PURE__ */ n("div", { className: h.blurStrong }),
      /* @__PURE__ */ n("div", { className: h.tint })
    ] }) : null,
    /* @__PURE__ */ n(
      y.Scrollbar,
      {
        "data-slot": "scroll-area-scrollbar",
        orientation: "vertical",
        className: h.scrollbar,
        render: (v, S) => /* @__PURE__ */ n("div", { ...v, "data-visible": S.hovering || S.scrolling ? "" : void 0 }),
        children: /* @__PURE__ */ n(y.Thumb, { "data-slot": "scroll-area-thumb", className: h.thumb })
      }
    )
  ] });
}
const We = "_root_wuj78_5", en = "_compact_wuj78_66", nn = "_clipped_wuj78_72", tn = "_list_wuj78_77", on = "_railList_wuj78_78", an = "_title_wuj78_84", rn = "_sectionTitle_wuj78_85", cn = "_row_wuj78_89", ln = "_railButton_wuj78_90", sn = "_iconButton_wuj78_91", dn = "_account_wuj78_92", un = "_icon_wuj78_91", _n = "_truncate_wuj78_113", pn = "_rail_wuj78_78", hn = "_railTop_wuj78_128", wn = "_railGroups_wuj78_138", mn = "_railFoot_wuj78_154", fn = "_railSpace_wuj78_178", bn = "_chip_wuj78_192", vn = "_chipIcon_wuj78_211", Nn = "_dot_wuj78_218", gn = "_brand_wuj78_230", jn = "_accountTile_wuj78_254", yn = "_accountRing_wuj78_264", Sn = "_panel_wuj78_1", Bn = "_railSurface_wuj78_279", Ln = "_panelAlone_wuj78_287", An = "_dock_wuj78_295", kn = "_dockAnimated_wuj78_305", Tn = "_docked_wuj78_310", En = "_overlay_wuj78_318", $n = "_overlayClosed_wuj78_334", zn = "_header_wuj78_352", Cn = "_hideButton_wuj78_392", Rn = "_addButton_wuj78_399", In = "_showButton_wuj78_406", Dn = "_scroll_wuj78_413", Mn = "_scrollBody_wuj78_420", Hn = "_moreSelected_wuj78_453", Pn = "_more_wuj78_453", xn = "_footerAction_wuj78_476", Fn = "_glyph_wuj78_505", Kn = "_label_wuj78_515", Gn = "_count_wuj78_523", Xn = "_emoji_wuj78_530", qn = "_section_wuj78_85", Un = "_sectionHead_wuj78_541", Vn = "_footer_wuj78_476", On = "_resize_wuj78_567", Jn = "_resizeLine_wuj78_580", Qn = "_resizeLineDragging_wuj78_592", e = {
  root: We,
  compact: en,
  clipped: nn,
  list: tn,
  railList: on,
  title: an,
  sectionTitle: rn,
  row: cn,
  railButton: ln,
  iconButton: sn,
  account: dn,
  icon: un,
  truncate: _n,
  rail: pn,
  railTop: hn,
  railGroups: wn,
  railFoot: mn,
  railSpace: fn,
  chip: bn,
  chipIcon: vn,
  dot: Nn,
  brand: gn,
  accountTile: jn,
  accountRing: yn,
  panel: Sn,
  railSurface: Bn,
  panelAlone: Ln,
  dock: An,
  dockAnimated: kn,
  docked: Tn,
  overlay: En,
  overlayClosed: $n,
  header: zn,
  hideButton: Cn,
  addButton: Rn,
  showButton: In,
  scroll: Dn,
  scrollBody: Mn,
  moreSelected: Hn,
  more: Pn,
  footerAction: xn,
  glyph: Fn,
  label: Kn,
  count: Gn,
  emoji: Xn,
  section: qn,
  sectionHead: Un,
  footer: Vn,
  resize: On,
  resizeLine: Jn,
  resizeLineDragging: Qn
}, K = 56, s = (...a) => a.filter(Boolean).join(" ");
function Yn(a) {
  const [l, c] = X(!1);
  return q(() => {
    if (a === !1) return c(!1);
    const u = window.matchMedia(`(max-width: ${a - 0.02}px)`), _ = () => c(u.matches);
    return _(), u.addEventListener("change", _), () => u.removeEventListener("change", _);
  }, [a]), l;
}
const G = (a, l, c) => Math.min(c, Math.max(l, a));
function it({
  title: a = "Resources",
  headerActions: l,
  rail: c = !1,
  railFooter: u = [],
  onRailAction: _,
  brand: v = /* @__PURE__ */ n(Zn, {}),
  account: S = /* @__PURE__ */ n(Wn, {}),
  nav: V = [],
  more: z = [],
  moreLabel: C = "More",
  sections: de = !1,
  footer: R = !1,
  onFooter: ue,
  defaultPanel: _e = "open",
  panel: pe,
  onPanelChange: he,
  collapsible: we,
  defaultSpace: me,
  space: fe,
  onSpaceChange: be,
  defaultActive: ve,
  active: Ne,
  onActiveChange: ge,
  defaultWidth: O = 260,
  width: je,
  onWidthChange: ye,
  resizable: Se = !1,
  minWidth: N = 220,
  maxWidth: g = 400,
  layout: J = "auto",
  overlayBelow: Be = 768,
  density: Le = "default",
  shortcuts: Q = !1,
  className: Ae,
  railClassName: ke,
  panelClassName: I
}) {
  const [Y, D] = T(pe, _e, he), [Z, W] = T(fe, me ?? (c ? c.flat().find((t) => !t.action)?.id : void 0) ?? "", be), [B, ee] = T(Ne, ve ?? V[0]?.id ?? "", ge), [Te, M] = T(je, O, ye), [ne, Ee] = X({}), [te, oe] = X(!1), H = E(null), ae = `resource-sidebar${Me()}`, re = E(null), m = c !== !1, L = Yn(m && J === "auto" ? Be : !1), p = !m || Y === "open", f = m && (J === "overlay" || L), $e = m && (we ?? !0), w = G(Te, N, g), A = () => D("open"), j = (t = !1) => {
    D("hidden"), t && requestAnimationFrame(() => re.current?.focus());
  }, P = (t) => {
    ee(t), f && j();
  }, ce = E(L);
  q(() => {
    L && !ce.current && Y === "open" && D("hidden"), ce.current = L;
  }), q(() => {
    if (!m) return;
    const t = (o) => {
      const d = o.target instanceof HTMLElement && (o.target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(o.target.tagName));
      if (f && p && o.key === "Escape") return o.defaultPrevented ? void 0 : j(!0);
      !Q || d || o.metaKey || o.ctrlKey || o.altKey || o.key !== "[" || (o.preventDefault(), p ? j() : A());
    }, r = (o) => {
      f && p && H.current && !H.current.contains(o.target) && !o.target.closest?.('[role="menu"]') && j();
    };
    return window.addEventListener("keydown", t), window.addEventListener("pointerdown", r), () => {
      window.removeEventListener("keydown", t), window.removeEventListener("pointerdown", r);
    };
  });
  const ze = (t) => {
    if (t.button !== 0) return;
    t.preventDefault();
    const r = t.currentTarget;
    r.setPointerCapture(t.pointerId);
    const o = t.clientX, d = w, F = getComputedStyle(r).direction === "rtl" ? -1 : 1;
    oe(!0);
    const le = (Ie) => M(G(d + (Ie.clientX - o) * F, N, g)), k = () => {
      oe(!1), r.removeEventListener("pointermove", le), r.removeEventListener("pointerup", k), r.removeEventListener("pointercancel", k);
    };
    r.addEventListener("pointermove", le), r.addEventListener("pointerup", k), r.addEventListener("pointercancel", k);
  }, Ce = (t) => {
    const r = getComputedStyle(t.currentTarget).direction === "rtl" ? -1 : 1, o = t.shiftKey ? 48 : 16, d = { ArrowRight: w + o * r, ArrowLeft: w - o * r, Home: N, End: g }[t.key];
    d !== void 0 && (t.preventDefault(), M(G(d, N, g)));
  }, Re = (t) => {
    if (t.onAdd) return t.onAdd();
    const r = ne[t.id] ?? [], o = r.length + 1, d = { id: `${t.id}-untitled-${o}`, label: o > 1 ? `Untitled ${o}` : "Untitled", emoji: "📁" };
    Ee((F) => ({ ...F, [t.id]: [...r, d] })), ee(d.id), requestAnimationFrame(() => document.getElementById(`${ae}-${d.id}`)?.scrollIntoView({ block: "nearest" }));
  }, b = z.flat().find((t) => t.id === B), x = /* @__PURE__ */ i(De, { children: [
    /* @__PURE__ */ i("div", { className: e.header, children: [
      /* @__PURE__ */ n("h2", { className: e.title, children: a }),
      l,
      $e ? /* @__PURE__ */ n($, { label: "Hide panel · [", side: "bottom", children: /* @__PURE__ */ n("button", { type: "button", "aria-label": "Hide panel", onClick: () => j(!0), className: s(e.iconButton, e.hideButton), children: /* @__PURE__ */ n(He, { className: e.icon, "aria-hidden": !0 }) }) }) : null
    ] }),
    /* @__PURE__ */ n(Ze, { fade: "var(--rs-background)", className: e.scroll, children: /* @__PURE__ */ i("div", { className: e.scrollBody, children: [
      /* @__PURE__ */ n("nav", { "aria-label": a, children: /* @__PURE__ */ i("ul", { className: e.list, children: [
        V.map((t) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(ie, { icon: /* @__PURE__ */ n(t.icon, { className: e.icon, "aria-hidden": !0 }), label: t.label, count: t.count, current: B === t.id, onSelect: () => P(t.id) }) }, t.id)),
        z.length ? /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
          Ke,
          {
            side: f ? "bottom" : "right",
            align: "start",
            modal: !1,
            items: z.flatMap(
              (t, r) => t.map((o, d) => ({
                label: o.label,
                icon: /* @__PURE__ */ n(o.icon, { className: e.icon, "aria-hidden": !0 }),
                current: B === o.id,
                onSelect: () => P(o.id),
                separatorBefore: r > 0 && d === 0
              }))
            ),
            trigger: /* @__PURE__ */ i("button", { type: "button", "aria-label": b ? `${C}, ${b.label} selected` : C, className: s(e.row, e.more, b && e.moreSelected), children: [
              /* @__PURE__ */ n(U, { children: b ? /* @__PURE__ */ n(b.icon, { className: e.icon, "aria-hidden": !0 }) : /* @__PURE__ */ n(Pe, { className: e.icon, "aria-hidden": !0 }) }),
              /* @__PURE__ */ n("span", { className: e.truncate, children: b ? b.label : C })
            ] })
          }
        ) }) : null
      ] }) }),
      (de || []).map((t) => {
        const r = t.addLabel ?? `Add to ${t.label}`;
        return /* @__PURE__ */ i("section", { "aria-label": t.label, className: e.section, children: [
          /* @__PURE__ */ i("div", { className: e.sectionHead, children: [
            /* @__PURE__ */ n("h3", { className: e.sectionTitle, children: t.label }),
            /* @__PURE__ */ n($, { label: r, side: "bottom", children: /* @__PURE__ */ n("button", { type: "button", "aria-label": r, onClick: () => Re(t), className: s(e.iconButton, e.addButton), children: /* @__PURE__ */ n(xe, { className: e.icon, "aria-hidden": !0 }) }) })
          ] }),
          /* @__PURE__ */ n("ul", { className: e.list, children: [...t.items, ...ne[t.id] ?? []].map((o) => /* @__PURE__ */ n("li", { id: `${ae}-${o.id}`, children: /* @__PURE__ */ n(
            ie,
            {
              icon: o.icon ? /* @__PURE__ */ n(o.icon, { className: e.icon, "aria-hidden": !0 }) : /* @__PURE__ */ n("span", { className: e.emoji, children: o.emoji }),
              label: o.label,
              count: o.count,
              current: B === o.id,
              onSelect: () => P(o.id)
            }
          ) }, o.id)) })
        ] }, t.id);
      })
    ] }) }),
    R ? /* @__PURE__ */ n("div", { className: e.footer, children: /* @__PURE__ */ i("button", { type: "button", onClick: ue, className: s(e.row, e.footerAction), children: [
      /* @__PURE__ */ n(U, { children: /* @__PURE__ */ n(R.icon, { className: e.icon, "aria-hidden": !0 }) }),
      /* @__PURE__ */ n("span", { className: e.truncate, children: R.label })
    ] }) }) : null,
    Se && !f ? /* @__PURE__ */ n(
      "div",
      {
        role: "separator",
        "aria-orientation": "vertical",
        "aria-label": "Resize panel",
        "aria-valuemin": N,
        "aria-valuemax": g,
        "aria-valuenow": Math.round(w),
        tabIndex: 0,
        onPointerDown: ze,
        onKeyDown: Ce,
        onDoubleClick: () => M(O),
        className: e.resize,
        children: /* @__PURE__ */ n("span", { "aria-hidden": !0, className: s(e.resizeLine, te && e.resizeLineDragging) })
      }
    ) : null
  ] });
  return /* @__PURE__ */ i("aside", { ref: H, "aria-label": `${a} navigation`, className: s(e.root, Le === "compact" && e.compact, !f && e.clipped, Ae), children: [
    m ? /* @__PURE__ */ i("nav", { "aria-label": "Spaces", style: { width: K }, className: s(e.rail, ke), children: [
      /* @__PURE__ */ n("div", { className: e.railTop, children: p ? v : /* @__PURE__ */ n($, { label: Q ? "Show panel · [" : "Show panel", children: /* @__PURE__ */ n("button", { ref: re, type: "button", "aria-label": "Show panel", "aria-expanded": !1, onClick: A, className: s(e.iconButton, e.showButton), children: /* @__PURE__ */ n(Fe, { className: e.icon, "aria-hidden": !0 }) }) }) }),
      /* @__PURE__ */ n("div", { className: e.railGroups, children: c.map((t, r) => /* @__PURE__ */ n("ul", { className: e.railList, children: t.map((o) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
        se,
        {
          item: o,
          current: !o.action && Z === o.id,
          onSelect: () => {
            if (o.action) return _?.(o.id);
            W(o.id), p || A();
          }
        }
      ) }, o.id)) }, r)) }),
      /* @__PURE__ */ i("ul", { className: s(e.railList, e.railFoot), children: [
        u.map((t) => /* @__PURE__ */ n("li", { children: /* @__PURE__ */ n(
          se,
          {
            item: t,
            current: !t.action && Z === t.id,
            onSelect: () => {
              if (t.action) return _?.(t.id);
              W(t.id), p || A();
            }
          }
        ) }, t.id)),
        /* @__PURE__ */ n("li", { children: S })
      ] })
    ] }) : null,
    m ? f ? (
      // Floats over the page from the rail's edge; kept mounted so it can animate, inert while closed.
      /* @__PURE__ */ n(
        "div",
        {
          inert: !p,
          style: { width: `min(${w}px, calc(100vw - ${K + 16}px))`, insetInlineStart: K },
          className: s(e.panel, e.railSurface, e.overlay, !p && e.overlayClosed, I),
          children: x
        }
      )
    ) : (
      // Docked: the wrapper's width animates between 0 and the panel's; the clip lets the shadow fall on the rail.
      /* @__PURE__ */ n("div", { style: { width: p ? w : 0 }, className: s(e.dock, !te && e.dockAnimated), children: /* @__PURE__ */ n("div", { inert: !p, style: { width: w }, className: s(e.panel, e.railSurface, e.docked, I), children: x }) })
    ) : /* @__PURE__ */ n("div", { style: { width: w }, className: s(e.panel, e.panelAlone, I), children: x })
  ] });
}
function U({ children: a }) {
  return /* @__PURE__ */ n("span", { className: e.glyph, children: a });
}
function ie({ icon: a, label: l, count: c, current: u, onSelect: _ }) {
  return /* @__PURE__ */ i("button", { type: "button", "aria-current": u ? "page" : void 0, onClick: _, className: e.row, children: [
    /* @__PURE__ */ n(U, { children: a }),
    /* @__PURE__ */ n("span", { className: e.label, children: l }),
    c !== void 0 ? /* @__PURE__ */ n("span", { className: e.count, children: c }) : null
  ] });
}
function se({ item: a, current: l, onSelect: c }) {
  return /* @__PURE__ */ n($, { label: a.label, children: /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      "aria-label": a.dot ? `${a.label}, unread` : a.label,
      "aria-current": l ? "page" : void 0,
      onClick: c,
      className: s(e.railButton, !a.action && e.railSpace),
      children: [
        a.action ? /* @__PURE__ */ n("span", { className: e.chip, children: /* @__PURE__ */ n(a.icon, { className: e.chipIcon, strokeWidth: 2.25, "aria-hidden": !0 }) }) : /* @__PURE__ */ n(a.icon, { className: e.icon, "aria-hidden": !0 }),
        a.dot ? /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.dot }) : null
      ]
    }
  ) });
}
function $({ label: a, side: l = "right", children: c }) {
  return /* @__PURE__ */ n(Ge, { content: a, side: l, children: c });
}
function Zn() {
  return /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.brand });
}
function Wn() {
  return /* @__PURE__ */ n("button", { type: "button", "aria-label": "Account", className: e.account, children: /* @__PURE__ */ n("span", { "aria-hidden": !0, className: e.accountTile, children: /* @__PURE__ */ n("span", { className: e.accountRing }) }) });
}
export {
  it as ResourceSidebar
};
