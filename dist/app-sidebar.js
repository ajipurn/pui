import "./app-sidebar.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as o, Fragment as Y } from "react/jsx-runtime";
import { c as Ue } from "./chunks/keyboard-CWo-RCLL.js";
import { inputHints as Ke, isComposing as ae } from "@ui-sdk/core";
import { ScrollArea as O } from "@base-ui/react/scroll-area";
import { IconFolderPlus as We, IconSearch as ze, IconCornerDownLeft as qe, IconPlayerPlay as Ge, IconSun as ve, IconMoon as ke, IconStack2 as Z, IconUserCircle as Qe, IconAdjustmentsHorizontal as Ve, IconChevronDown as z, IconLayoutSidebar as Ce, IconCommand as $e, IconCircleArrowUp as Xe, IconPlus as je, IconDots as Ye } from "@tabler/icons-react";
import { useState as g, useRef as H, useId as ne, useMemo as Le, useEffect as Ze } from "react";
import { u as Je } from "./chunks/use-option-window-BevnTUKg.js";
import { usePuiPortalProps as q } from "./theme.js";
import { Dialog as w } from "@base-ui/react/dialog";
import { Menu as I } from "@base-ui/react/menu";
import { Tooltip as D } from "@base-ui/react/tooltip";
/* empty css                               */
const ea = "_positioner_wdf6g_3", aa = "_tooltip_wdf6g_7", na = "_menu_wdf6g_8", ta = "_dialog_wdf6g_9", oa = "_item_wdf6g_57", ia = "_separator_wdf6g_76", ra = "_backdrop_wdf6g_84", ca = "_srOnly_wdf6g_117", la = "_command_wdf6g_129", sa = "_search_wdf6g_136", da = "_input_wdf6g_152", ma = "_esc_wdf6g_164", ua = "_option_wdf6g_165", pa = "_list_wdf6g_177", ha = "_group_wdf6g_183", _a = "_enter_wdf6g_217", ba = "_text_wdf6g_222", ga = "_tour_wdf6g_231", fa = "_tourHead_wdf6g_237", wa = "_tourTitle_wdf6g_244", Na = "_tourText_wdf6g_250", va = "_steps_wdf6g_257", ka = "_step_wdf6g_257", Ca = "_tourCta_wdf6g_284", i = {
  positioner: ea,
  tooltip: aa,
  menu: na,
  dialog: ta,
  item: oa,
  separator: ia,
  backdrop: ra,
  srOnly: ca,
  command: la,
  search: sa,
  input: da,
  esc: ma,
  option: ua,
  list: pa,
  group: ha,
  enter: _a,
  text: ba,
  tour: ga,
  tourHead: fa,
  tourTitle: wa,
  tourText: Na,
  steps: va,
  step: ka,
  tourCta: Ca
}, $a = "_theme_15mid_2", R = {
  theme: $a
};
function ja({ id: r, rows: l, selected: s, setActive: d, run: p }) {
  const b = H(null), { slots: k, positions: N } = Le(() => {
    const u = [], $ = l.map((h, m) => (h.group !== l[m - 1]?.group && u.push(h.group), u.push(m) - 1));
    return { slots: u, positions: $ };
  }, [l]), { listStyle: C, mapOptions: f } = Je(b, k.length, N[s] ?? -1);
  return /* @__PURE__ */ e("div", { ref: b, id: `${r}-list`, role: "listbox", "aria-label": "Commands", className: i.list, children: /* @__PURE__ */ e("div", { style: C, children: f(k, (u, $, h) => {
    if (typeof u == "string")
      return /* @__PURE__ */ e("p", { className: i.group, style: h, "aria-hidden": !0, children: u }, `group-${$}`);
    const m = l[u];
    return /* @__PURE__ */ o(
      "div",
      {
        style: h,
        id: `${r}-${u}`,
        role: "option",
        "aria-selected": u === s,
        "aria-posinset": u + 1,
        "aria-setsize": l.length,
        className: i.option,
        onMouseMove: () => d(u),
        onClick: () => p(m),
        children: [
          m.icon,
          /* @__PURE__ */ e("span", { className: i.text, children: m.label }),
          m.kbd && /* @__PURE__ */ e("kbd", { children: m.kbd }),
          u === s && /* @__PURE__ */ e(qe, { "aria-hidden": "true", className: i.enter })
        ]
      },
      m.key
    );
  }) }) });
}
function Sa({ open: r, onOpenChange: l, entries: s, onCreate: d, opener: p }) {
  const b = q(), [k, N] = g(""), [C, f] = g(0), u = H(null), $ = ne(), h = k.trim(), m = Le(() => {
    if (!h) return s;
    const c = h.toLowerCase();
    return [
      ...s.filter((P) => P.label.toLowerCase().includes(c)),
      { key: "create", group: "Create", label: `Create project “${h}”`, icon: /* @__PURE__ */ e(We, { "aria-hidden": "true" }), run: () => d(h) }
    ];
  }, [s, h, d]), L = Math.min(C, m.length - 1), M = (c) => {
    l(!1), c.run();
  }, F = (c) => {
    if (!ae(c))
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault();
        const P = c.key === "ArrowDown" ? 1 : -1;
        f(Math.max(0, Math.min(m.length - 1, L + P)));
      } else c.key === "Enter" && m[L] && (c.preventDefault(), M(m[L]));
  };
  return /* @__PURE__ */ e(
    w.Root,
    {
      open: r,
      onOpenChange: l,
      onOpenChangeComplete: (c) => {
        c || (N(""), f(0));
      },
      children: /* @__PURE__ */ o(w.Portal, { ...b, children: [
        /* @__PURE__ */ e(w.Backdrop, { className: i.backdrop }),
        /* @__PURE__ */ o(
          w.Popup,
          {
            className: `${R.theme} ${i.dialog} ${i.command}`,
            initialFocus: u,
            finalFocus: () => {
              const c = p.current;
              return c instanceof HTMLElement && c.isConnected && c !== document.body ? c : !1;
            },
            children: [
              /* @__PURE__ */ e(w.Title, { className: i.srOnly, children: "Command menu" }),
              /* @__PURE__ */ o("div", { className: i.search, children: [
                /* @__PURE__ */ e(ze, { "aria-hidden": "true" }),
                /* @__PURE__ */ e(
                  "input",
                  {
                    ref: u,
                    className: i.input,
                    role: "combobox",
                    "aria-expanded": "true",
                    "aria-controls": `${$}-list`,
                    "aria-activedescendant": m.length ? `${$}-${L}` : void 0,
                    "aria-label": "Search commands",
                    placeholder: "Search or jump to…",
                    ...Ke("search"),
                    value: k,
                    onChange: (c) => {
                      N(c.target.value), f(0);
                    },
                    onKeyDown: F
                  }
                ),
                /* @__PURE__ */ e("kbd", { className: i.esc, children: "Esc" })
              ] }),
              /* @__PURE__ */ e(ja, { id: $, rows: m, selected: L, setActive: f, run: M })
            ]
          }
        )
      ] })
    }
  );
}
function j({ label: r, children: l }) {
  const s = q(), d = ne();
  return /* @__PURE__ */ o(D.Root, { children: [
    /* @__PURE__ */ e(D.Trigger, { delay: 0, render: l, "aria-describedby": d }),
    /* @__PURE__ */ e("span", { id: d, hidden: !0, children: r }),
    /* @__PURE__ */ e(D.Portal, { ...s, children: /* @__PURE__ */ e(D.Positioner, { side: "right", sideOffset: 8, className: i.positioner, children: /* @__PURE__ */ e(D.Popup, { role: "tooltip", className: `${R.theme} ${i.tooltip}`, children: r }) }) })
  ] });
}
function J({ trigger: r, hint: l, entries: s, side: d, align: p, width: b }) {
  const k = q(), N = /* @__PURE__ */ e(I.Trigger, { render: r });
  return /* @__PURE__ */ o(I.Root, { children: [
    l ? /* @__PURE__ */ e(j, { label: l, children: N }) : N,
    /* @__PURE__ */ e(I.Portal, { ...k, children: /* @__PURE__ */ e(I.Positioner, { side: d, align: p, sideOffset: 4, className: i.positioner, children: /* @__PURE__ */ e(I.Popup, { className: `${R.theme} ${i.menu}`, style: { width: b }, children: s.map(
      (C, f) => C === "separator" ? /* @__PURE__ */ e(I.Separator, { className: i.separator }, f) : /* @__PURE__ */ e(I.Item, { className: i.item, onClick: C.onSelect, children: C.label }, f)
    ) }) }) })
  ] });
}
const La = "_card_rwmtc_2", Pa = "_art_rwmtc_12", Ta = "_side_rwmtc_20", ya = "_main_rwmtc_40", Aa = "_columns_rwmtc_48", Ia = "_chart_rwmtc_60", Ea = "_overlay_rwmtc_67", Ba = "_play_rwmtc_75", S = {
  card: La,
  art: Pa,
  side: Ta,
  main: ya,
  columns: Aa,
  chart: Ia,
  overlay: Ea,
  play: Ba
}, xa = ["Unlimited projects and views", "Reports with live dashboards", "Automations for recurring tasks", "Priority support"];
function Oa({ workspace: r }) {
  const l = q(), [s, d] = g(!1);
  return /* @__PURE__ */ o(w.Root, { open: s, onOpenChange: d, children: [
    /* @__PURE__ */ o("button", { type: "button", className: S.card, "aria-label": "Watch the product tour", onClick: () => d(!0), children: [
      /* @__PURE__ */ o("span", { className: S.art, "aria-hidden": "true", children: [
        /* @__PURE__ */ e("span", { className: S.side, children: Array.from({ length: 7 }, (p, b) => /* @__PURE__ */ e("span", {}, b)) }),
        /* @__PURE__ */ o("span", { className: S.main, children: [
          /* @__PURE__ */ o("span", { className: S.columns, children: [
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {})
          ] }),
          /* @__PURE__ */ o("svg", { viewBox: "0 0 100 40", preserveAspectRatio: "none", className: S.chart, children: [
            /* @__PURE__ */ e(
              "path",
              {
                d: "M0 30 C10 24 15 32 25 22 S40 26 50 18 S65 24 75 12 S90 16 100 6",
                fill: "none",
                stroke: "var(--pui-series-3)",
                strokeWidth: "1.2",
                vectorEffect: "non-scaling-stroke"
              }
            ),
            /* @__PURE__ */ e(
              "path",
              {
                d: "M0 34 C12 30 18 33 28 28 S44 30 54 24 S70 28 80 20 S92 22 100 16",
                fill: "none",
                stroke: "var(--pui-series-4)",
                strokeWidth: "1.2",
                vectorEffect: "non-scaling-stroke",
                opacity: "0.7"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("span", { className: S.overlay, children: /* @__PURE__ */ e("span", { className: S.play, children: /* @__PURE__ */ e(Ge, { "aria-hidden": "true", fill: "currentColor" }) }) })
    ] }),
    /* @__PURE__ */ o(w.Portal, { ...l, children: [
      /* @__PURE__ */ e(w.Backdrop, { className: i.backdrop }),
      /* @__PURE__ */ o(w.Popup, { className: `${R.theme} ${i.dialog} ${i.tour}`, children: [
        /* @__PURE__ */ o("div", { className: i.tourHead, children: [
          /* @__PURE__ */ o(w.Title, { className: i.tourTitle, children: [
            "A two-minute tour of ",
            r
          ] }),
          /* @__PURE__ */ e(w.Description, { className: i.tourText, children: "What upgrading adds to your workspace." })
        ] }),
        /* @__PURE__ */ e("ol", { className: i.steps, children: xa.map((p, b) => /* @__PURE__ */ o("li", { children: [
          /* @__PURE__ */ e("span", { className: i.step, children: b + 1 }),
          p
        ] }, p)) }),
        /* @__PURE__ */ e("a", { href: "#upgrade", className: i.tourCta, children: "Upgrade Plan" })
      ] })
    ] })
  ] });
}
const Da = "_root_2mcjb_2", Ha = "_viewport_2mcjb_17", Ra = "_rail_2mcjb_23", Ma = "_railTop_2mcjb_34", Fa = "_panelHead_2mcjb_35", Ua = "_railList_2mcjb_45", Ka = "_railFoot_2mcjb_46", Wa = "_railButton_2mcjb_62", za = "_railAvatar_2mcjb_85", qa = "_panel_2mcjb_35", Ga = "_workspace_2mcjb_112", Qa = "_avatar_2mcjb_133", Va = "_label_2mcjb_141", Xa = "_toggle_2mcjb_147", Ya = "_commandRow_2mcjb_161", Za = "_command_2mcjb_161", Ja = "_scroll_2mcjb_202", en = "_fade_2mcjb_219", an = "_scrollbar_2mcjb_253", nn = "_thumb_2mcjb_269", tn = "_content_2mcjb_276", on = "_topList_2mcjb_282", rn = "_sectionList_2mcjb_283", cn = "_subList_2mcjb_284", ln = "_iconList_2mcjb_285", sn = "_divider_2mcjb_300", dn = "_section_2mcjb_283", mn = "_sectionHead_2mcjb_321", un = "_sectionTitle_2mcjb_329", pn = "_sectionActions_2mcjb_353", hn = "_row_2mcjb_359", _n = "_rowButton_2mcjb_365", bn = "_subButton_2mcjb_366", gn = "_swatch_2mcjb_390", fn = "_trail_2mcjb_404", wn = "_count_2mcjb_417", Nn = "_mini_2mcjb_428", vn = "_chevron_2mcjb_443", kn = "_fold_2mcjb_451", Cn = "_newProject_2mcjb_475", $n = "_iconItem_2mcjb_489", jn = "_footer_2mcjb_506", Sn = "_upgrade_2mcjb_512", Ln = "_commandIcon_2mcjb_571", n = {
  root: Da,
  viewport: Ha,
  rail: Ra,
  railTop: Ma,
  panelHead: Fa,
  railList: Ua,
  railFoot: Ka,
  railButton: Wa,
  railAvatar: za,
  panel: qa,
  workspace: Ga,
  avatar: Qa,
  label: Va,
  toggle: Xa,
  commandRow: Ya,
  command: Za,
  scroll: Ja,
  fade: en,
  scrollbar: an,
  thumb: nn,
  content: tn,
  topList: on,
  sectionList: rn,
  subList: cn,
  iconList: ln,
  divider: sn,
  section: dn,
  sectionHead: mn,
  sectionTitle: un,
  sectionActions: pn,
  row: hn,
  rowButton: _n,
  subButton: bn,
  swatch: gn,
  trail: fn,
  count: wn,
  mini: Nn,
  chevron: vn,
  fold: kn,
  newProject: Cn,
  iconItem: $n,
  footer: jn,
  upgrade: Sn,
  commandIcon: Ln
}, Se = {
  "rail-panel": { rail: !0, panel: "full", toggle: "rail-icons" },
  panel: { rail: !1, panel: "full", toggle: "icons" },
  "rail-icons": { rail: !0, panel: "icons", toggle: "rail-panel" },
  rail: { rail: !0, panel: "none" },
  icons: { rail: !1, panel: "icons", toggle: "panel" }
}, Pn = {
  blue: "var(--pui-tone-sky)",
  purple: "var(--pui-tone-orchid)",
  green: "var(--pui-tone-green)",
  cyan: "var(--pui-tone-teal)",
  orange: "var(--pui-tone-amber)",
  pink: "var(--pui-tone-rose)"
}, Tn = (r) => r instanceof HTMLElement && (r.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(r.tagName));
function ee({ project: r }) {
  return /* @__PURE__ */ e("span", { className: n.swatch, style: { "--tone": Pn[r.tone] }, "aria-hidden": "true", children: /* @__PURE__ */ e(r.icon, { "aria-hidden": "true" }) });
}
function yn({ masked: r, children: l }) {
  const s = H(null);
  return /* @__PURE__ */ o(O.Root, { className: n.scroll, "data-masked": r || void 0, children: [
    /* @__PURE__ */ e(
      O.Viewport,
      {
        className: n.viewport,
        onScroll: (d) => s.current?.style.setProperty("--fade", String(Math.min(d.currentTarget.scrollTop / 24, 1))),
        children: /* @__PURE__ */ e(O.Content, { children: l })
      }
    ),
    /* @__PURE__ */ o("div", { ref: s, className: n.fade, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ e("div", {})
    ] }),
    /* @__PURE__ */ e(O.Scrollbar, { className: n.scrollbar, children: /* @__PURE__ */ e(O.Thumb, { className: n.thumb }) })
  ] });
}
function Kn({
  workspaces: r,
  spaces: l,
  pages: s,
  workspacePages: d,
  projects: p,
  layout: b,
  defaultLayout: k = "rail-panel",
  onLayoutChange: N,
  defaultSpace: C,
  onSpaceChange: f,
  defaultPage: u,
  onPageChange: $,
  defaultOpenProjects: h = [],
  onProjectCreate: m,
  colorScheme: L = "light",
  onColorSchemeChange: M,
  footer: F = !0,
  shortcuts: c = !0
}) {
  const P = ne(), [Pe, Te] = g(k), G = b ?? Pe, T = Se[G], [ye, Ae] = g(C), [Ie, Ee] = g(u), [E, te] = g(p), [oe, ie] = g(() => new Set(h)), [re, Q] = g(() => /* @__PURE__ */ new Set()), [x, ce] = g({ workspace: !0, projects: !0 }), [Be, U] = g(!1), [xe, le] = g(!1), se = H(null), Oe = H(0), K = r[0], B = L === "dark", v = T.panel === "icons", de = (a) => {
    Te(a), N?.(a);
  }, y = () => {
    se.current = document.activeElement, le(!0);
  }, V = () => {
    T.toggle && de(T.toggle);
  }, A = (a) => {
    Ee(a), $?.(a);
  }, me = (a) => {
    Ae(a), f?.(a);
  }, ue = () => M?.(B ? "light" : "dark"), pe = (a, t) => {
    const _ = new Set(a);
    return _.delete(t) || _.add(t), _;
  }, he = (a) => {
    const t = p[E.length % p.length] ?? { icon: Z, tone: "blue" }, _ = { id: `${P}-new-${Oe.current++}`, label: a, icon: t.icon, tone: t.tone };
    te([...E, _]), A(_.id), m?.(a);
  };
  Ze(() => {
    if (!c) return;
    const a = (t) => {
      if (!ae(t) && !(t.defaultPrevented || t.altKey)) {
        if (Ue(t, "k")) {
          t.preventDefault(), y();
          return;
        }
        t.metaKey || t.ctrlKey || Tn(t.target) || (t.key === "/" ? (t.preventDefault(), y()) : t.key === "[" && Se[G].toggle && (t.preventDefault(), V()));
      }
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [c, G, N]);
  const _e = [
    ...[...s, ...d].map((a) => ({
      key: a.id,
      group: "Go to",
      label: a.label,
      icon: /* @__PURE__ */ e(a.icon, { "aria-hidden": "true" }),
      run: () => A(a.id)
    })),
    ...E.map((a) => ({
      key: a.id,
      group: "Projects",
      label: a.label,
      icon: /* @__PURE__ */ e(ee, { project: a }),
      run: () => A(a.id)
    })),
    { key: "theme", group: "Actions", label: `Switch to ${B ? "light" : "dark"} mode`, icon: B ? /* @__PURE__ */ e(ve, { "aria-hidden": "true" }) : /* @__PURE__ */ e(ke, { "aria-hidden": "true" }), run: ue }
  ];
  T.toggle && _e.push({
    key: "panel",
    group: "Actions",
    label: v ? "Expand sidebar" : "Collapse sidebar",
    icon: /* @__PURE__ */ e(Ce, { "aria-hidden": "true" }),
    kbd: "[",
    run: V
  });
  const W = (a) => Ie === a ? "page" : void 0, be = (a) => /* @__PURE__ */ e("ul", { className: n.subList, children: a.map((t) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o("button", { type: "button", className: n.subButton, "aria-current": W(t.id), onClick: () => A(t.id), children: [
    /* @__PURE__ */ e("span", { className: n.label, children: t.label }),
    t.count !== void 0 && /* @__PURE__ */ e("span", { className: n.count, children: t.count })
  ] }) }, t.id)) }), ge = (a) => {
    const t = re.has(a.id), _ = () => Q(pe(re, a.id));
    return /* @__PURE__ */ o("li", { children: [
      /* @__PURE__ */ o("div", { className: n.row, children: [
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: n.rowButton,
            "aria-current": W(a.id),
            "aria-expanded": a.children ? t : void 0,
            onClick: a.children ? _ : () => A(a.id),
            children: [
              /* @__PURE__ */ e(a.icon, { "aria-hidden": "true" }),
              /* @__PURE__ */ e("span", { className: n.label, children: a.label })
            ]
          }
        ),
        a.count !== void 0 && /* @__PURE__ */ e("span", { className: n.trail, children: /* @__PURE__ */ e("span", { className: n.count, children: a.count }) }),
        a.add && /* @__PURE__ */ e("span", { className: n.trail, children: /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `New in ${a.label}`, onClick: y, children: /* @__PURE__ */ e(je, { "aria-hidden": "true" }) }) }),
        a.children && /* @__PURE__ */ e("span", { className: n.trail, children: /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `${t ? "Fold" : "Unfold"} ${a.label}`, onClick: _, children: /* @__PURE__ */ e(z, { "aria-hidden": "true", className: n.chevron }) }) })
      ] }),
      a.children && t && be(a.children)
    ] }, a.id);
  }, De = (a) => {
    const t = oe.has(a.id);
    return /* @__PURE__ */ o("li", { children: [
      /* @__PURE__ */ o("div", { className: n.row, children: [
        /* @__PURE__ */ o("button", { type: "button", className: n.rowButton, "aria-current": W(a.id), onClick: () => A(a.id), children: [
          /* @__PURE__ */ e(ee, { project: a }),
          /* @__PURE__ */ e("span", { className: n.label, children: a.label })
        ] }),
        a.children && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: `${n.mini} ${n.fold}`,
            "aria-expanded": t,
            "aria-label": `${t ? "Fold" : "Unfold"} ${a.label}`,
            onClick: () => ie(pe(oe, a.id)),
            children: /* @__PURE__ */ e(z, { "aria-hidden": "true", className: n.chevron })
          }
        )
      ] }),
      a.children && t && be(a.children)
    ] }, a.id);
  }, fe = (a, t, _, X, Fe) => /* @__PURE__ */ o("section", { className: n.section, "aria-labelledby": `${P}-${a}`, children: [
    /* @__PURE__ */ o("div", { className: n.sectionHead, children: [
      /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: n.sectionTitle,
          "aria-expanded": x[a],
          onClick: () => ce({ ...x, [a]: !x[a] }),
          children: [
            /* @__PURE__ */ e(z, { "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { id: `${P}-${a}`, children: t })
          ]
        }
      ),
      /* @__PURE__ */ o("span", { className: n.sectionActions, children: [
        /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `${t} options`, children: /* @__PURE__ */ e(Ye, { "aria-hidden": "true" }) }),
            entries: _,
            side: "bottom",
            align: "end",
            width: 160
          }
        ),
        /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `Add to ${t}`, onClick: X, children: /* @__PURE__ */ e(je, { "aria-hidden": "true" }) })
      ] })
    ] }),
    x[a] && /* @__PURE__ */ e("ul", { className: n.sectionList, children: Fe })
  ] }), He = d.filter((a) => a.children).map((a) => a.id), Re = /* @__PURE__ */ o(Y, { children: [
    /* @__PURE__ */ e("ul", { className: n.topList, children: s.map(ge) }),
    fe(
      "workspace",
      "Workspace",
      [
        { label: "Expand all", onSelect: () => Q(new Set(He)) },
        { label: "Collapse all", onSelect: () => Q(/* @__PURE__ */ new Set()) }
      ],
      y,
      d.map(ge)
    ),
    fe(
      "projects",
      "Projects",
      [
        { label: "Sort A–Z", onSelect: () => te([...E].sort((a, t) => a.label.localeCompare(t.label))) },
        { label: "Fold all projects", onSelect: () => ie(/* @__PURE__ */ new Set()) }
      ],
      () => {
        ce({ ...x, projects: !0 }), U(!0);
      },
      /* @__PURE__ */ o(Y, { children: [
        E.map(De),
        Be && /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "input",
          {
            autoFocus: !0,
            className: n.newProject,
            "aria-label": "New project name",
            placeholder: "Project name, then Enter",
            onKeyDown: (a) => {
              if (ae(a) || (a.key === "Escape" && U(!1), a.key !== "Enter")) return;
              const t = a.currentTarget.value.trim();
              U(!1), t && he(t);
            },
            onBlur: () => U(!1)
          }
        ) })
      ] })
    )
  ] }), we = (a, t, _, X) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(j, { label: _, children: /* @__PURE__ */ e("button", { type: "button", className: n.iconItem, "aria-label": t, "aria-current": W(a), onClick: () => A(a), children: X }) }) }, a), Ne = (a) => we(a.id, a.label, a.count === void 0 ? a.label : `${a.label} · ${a.count}`, /* @__PURE__ */ e(a.icon, { "aria-hidden": "true" })), Me = /* @__PURE__ */ o(Y, { children: [
    /* @__PURE__ */ e("ul", { className: n.topList, children: s.map(Ne) }),
    /* @__PURE__ */ e("div", { className: n.divider, "aria-hidden": "true" }),
    /* @__PURE__ */ e("ul", { className: n.iconList, children: d.map(Ne) }),
    /* @__PURE__ */ e("div", { className: n.divider, "aria-hidden": "true" }),
    /* @__PURE__ */ e("ul", { className: n.iconList, children: E.map((a) => we(a.id, a.label, a.label, /* @__PURE__ */ e(ee, { project: a }))) })
  ] });
  return /* @__PURE__ */ o("aside", { className: `${R.theme} ${n.root}`, "aria-label": `${K} navigation`, children: [
    T.rail && /* @__PURE__ */ o("nav", { className: n.rail, "aria-label": "Spaces", children: [
      /* @__PURE__ */ e("div", { className: n.railTop, children: T.panel === "none" ? /* @__PURE__ */ e(j, { label: "Show panel", children: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": "Show panel", onClick: () => de("rail-panel"), children: /* @__PURE__ */ e(Z, { "aria-hidden": "true" }) }) }) : /* @__PURE__ */ e(j, { label: K, children: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": "Workspace home", onClick: () => l[0] && me(l[0].id), children: /* @__PURE__ */ e(Z, { "aria-hidden": "true" }) }) }) }),
      /* @__PURE__ */ e("ul", { className: n.railList, children: l.map((a) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(j, { label: a.command ? `${a.label} · ⌘K` : a.label, children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: n.railButton,
          "aria-label": a.label,
          "aria-current": !a.command && ye === a.id ? "page" : void 0,
          onClick: a.command ? y : () => me(a.id),
          children: /* @__PURE__ */ e(a.icon, { "aria-hidden": "true" })
        }
      ) }) }, a.id)) }),
      /* @__PURE__ */ o("div", { className: n.railFoot, children: [
        /* @__PURE__ */ e(j, { label: B ? "Light mode" : "Dark mode", children: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": `Switch to ${B ? "light" : "dark"} mode`, onClick: ue, children: B ? /* @__PURE__ */ e(ke, { "aria-hidden": "true" }) : /* @__PURE__ */ e(ve, { "aria-hidden": "true" }) }) }),
        /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": "Account", children: /* @__PURE__ */ e(Qe, { "aria-hidden": "true" }) }),
            hint: "Account",
            entries: [{ label: "Profile" }, { label: "Notifications" }, "separator", { label: "Sign out" }],
            side: "right",
            align: "end",
            width: 176
          }
        ),
        /* @__PURE__ */ e(j, { label: "Preferences", children: /* @__PURE__ */ e("a", { href: "#preferences", className: n.railButton, "aria-label": "Preferences", children: /* @__PURE__ */ e(Ve, { "aria-hidden": "true" }) }) }),
        /* @__PURE__ */ e("span", { className: n.railAvatar, "aria-hidden": "true" })
      ] })
    ] }),
    T.panel !== "none" && /* @__PURE__ */ o("div", { className: n.panel, "data-collapsed": v || void 0, children: [
      /* @__PURE__ */ o("div", { className: n.panelHead, children: [
        !v && /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ o("button", { type: "button", className: n.workspace, children: [
              /* @__PURE__ */ e("span", { className: n.avatar, "aria-hidden": "true" }),
              /* @__PURE__ */ e("span", { className: n.label, children: K }),
              /* @__PURE__ */ e(z, { "aria-hidden": "true" })
            ] }),
            entries: [...r.map((a) => ({ label: a })), "separator", { label: "Create workspace" }],
            side: "bottom",
            align: "start",
            width: 208
          }
        ),
        /* @__PURE__ */ e(j, { label: `${v ? "Expand" : "Collapse"} sidebar · [`, children: /* @__PURE__ */ e("button", { type: "button", className: n.toggle, "aria-label": `${v ? "Expand" : "Collapse"} sidebar`, "aria-expanded": !v, onClick: V, children: /* @__PURE__ */ e(Ce, { "aria-hidden": "true" }) }) })
      ] }),
      /* @__PURE__ */ e("div", { className: n.commandRow, children: v ? /* @__PURE__ */ e(j, { label: "Command · /", children: /* @__PURE__ */ e("button", { type: "button", className: `${n.iconItem} ${n.commandIcon}`, "aria-label": "Open command menu", onClick: y, children: /* @__PURE__ */ e($e, { "aria-hidden": "true" }) }) }) : /* @__PURE__ */ o("button", { type: "button", className: n.command, onClick: y, children: [
        /* @__PURE__ */ e($e, { "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { children: "Command" }),
        /* @__PURE__ */ e("kbd", { children: "/" })
      ] }) }),
      /* @__PURE__ */ e(yn, { masked: !v && F, children: /* @__PURE__ */ e("div", { className: n.content, children: v ? Me : Re }) }),
      !v && F && /* @__PURE__ */ o("div", { className: n.footer, children: [
        /* @__PURE__ */ e(Oa, { workspace: K }),
        /* @__PURE__ */ o("a", { href: "#upgrade", className: n.upgrade, children: [
          /* @__PURE__ */ e(Xe, { "aria-hidden": "true" }),
          "Upgrade Plan"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(Sa, { open: xe, onOpenChange: le, entries: _e, onCreate: he, opener: se })
  ] });
}
export {
  Kn as AppSidebar
};
