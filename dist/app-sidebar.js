import "./app-sidebar.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as o, Fragment as Y } from "react/jsx-runtime";
import { c as Ke } from "./chunks/keyboard-CWo-RCLL.js";
import { inputHints as We, isComposing as ne } from "@ui-sdk/core";
import { ScrollArea as D } from "@base-ui/react/scroll-area";
import { IconFolderPlus as je, IconSearch as ze, IconCornerDownLeft as qe, IconPlayerPlay as Ge, IconSun as we, IconMoon as ve, IconStack2 as Z, IconUserCircle as Qe, IconAdjustmentsHorizontal as Ve, IconChevronDown as z, IconLayoutSidebar as ke, IconCommand as Ce, IconCircleArrowUp as Xe, IconPlus as $e, IconDots as Ye } from "@tabler/icons-react";
import { useState as g, useRef as R, useId as ae, useMemo as Le, useEffect as Ze } from "react";
import { u as Je } from "./chunks/use-option-window-BevnTUKg.js";
import { usePuiPortalProps as q } from "./theme.js";
import { Dialog as N } from "@base-ui/react/dialog";
import { Menu as I } from "@base-ui/react/menu";
import { Tooltip as H } from "@base-ui/react/tooltip";
/* empty css                               */
const en = "_positioner_1xmfe_3", nn = "_tooltip_1xmfe_7", an = "_menu_1xmfe_8", tn = "_dialog_1xmfe_9", on = "_item_1xmfe_57", ln = "_separator_1xmfe_76", rn = "_backdrop_1xmfe_84", sn = "_srOnly_1xmfe_117", cn = "_command_1xmfe_129", dn = "_search_1xmfe_136", un = "_input_1xmfe_152", mn = "_esc_1xmfe_164", pn = "_option_1xmfe_165", hn = "_list_1xmfe_177", _n = "_group_1xmfe_183", bn = "_enter_1xmfe_217", gn = "_text_1xmfe_222", fn = "_tour_1xmfe_231", Nn = "_tourHead_1xmfe_237", xn = "_tourTitle_1xmfe_244", wn = "_tourText_1xmfe_250", vn = "_steps_1xmfe_257", kn = "_step_1xmfe_257", Cn = "_tourCta_1xmfe_284", l = {
  positioner: en,
  tooltip: nn,
  menu: an,
  dialog: tn,
  item: on,
  separator: ln,
  backdrop: rn,
  srOnly: sn,
  command: cn,
  search: dn,
  input: un,
  esc: mn,
  option: pn,
  list: hn,
  group: _n,
  enter: bn,
  text: gn,
  tour: fn,
  tourHead: Nn,
  tourTitle: xn,
  tourText: wn,
  steps: vn,
  step: kn,
  tourCta: Cn
}, $n = "_theme_15mid_2", M = {
  theme: $n
};
function Sn({ id: i, rows: s, selected: c, setActive: d, run: p }) {
  const b = R(null), { slots: v, positions: x } = Le(() => {
    const m = [], C = s.map((h, u) => (h.group !== s[u - 1]?.group && m.push(h.group), m.push(u) - 1));
    return { slots: m, positions: C };
  }, [s]), { listStyle: k, mapOptions: f } = Je(b, v.length, x[c] ?? -1);
  return /* @__PURE__ */ e("div", { ref: b, id: `${i}-list`, role: "listbox", "aria-label": "Commands", className: l.list, children: /* @__PURE__ */ e("div", { style: k, children: f(v, (m, C, h) => {
    if (typeof m == "string")
      return /* @__PURE__ */ e("p", { className: l.group, style: h, "aria-hidden": !0, children: m }, `group-${C}`);
    const u = s[m];
    return /* @__PURE__ */ o(
      "div",
      {
        style: h,
        id: `${i}-${m}`,
        role: "option",
        "aria-selected": m === c,
        "aria-posinset": m + 1,
        "aria-setsize": s.length,
        className: l.option,
        onMouseMove: () => d(m),
        onClick: () => p(u),
        children: [
          u.icon,
          /* @__PURE__ */ e("span", { className: l.text, children: u.label }),
          u.kbd && /* @__PURE__ */ e("kbd", { children: u.kbd }),
          m === c && /* @__PURE__ */ e(qe, { "aria-hidden": "true", className: l.enter })
        ]
      },
      u.key
    );
  }) }) });
}
function Ln({ open: i, onOpenChange: s, entries: c, onCreate: d, opener: p }) {
  const b = q(), [v, x] = g(""), [k, f] = g(0), m = R(null), C = ae(), h = v.trim(), u = Le(() => {
    if (!h) return c;
    const r = h.toLowerCase();
    return [
      ...c.filter((P) => P.label.toLowerCase().includes(r)),
      { key: "create", group: "Create", label: `Create project “${h}”`, icon: /* @__PURE__ */ e(je, { "aria-hidden": "true" }), run: () => d(h) }
    ];
  }, [c, h, d]), L = Math.min(k, u.length - 1), F = (r) => {
    s(!1), r.run();
  }, U = (r) => {
    if (!ne(r))
      if (r.key === "ArrowDown" || r.key === "ArrowUp") {
        r.preventDefault();
        const P = r.key === "ArrowDown" ? 1 : -1;
        f(Math.max(0, Math.min(u.length - 1, L + P)));
      } else r.key === "Enter" && u[L] && (r.preventDefault(), F(u[L]));
  };
  return /* @__PURE__ */ e(
    N.Root,
    {
      open: i,
      onOpenChange: s,
      onOpenChangeComplete: (r) => {
        r || (x(""), f(0));
      },
      children: /* @__PURE__ */ o(N.Portal, { ...b, children: [
        /* @__PURE__ */ e(N.Backdrop, { className: l.backdrop }),
        /* @__PURE__ */ o(
          N.Popup,
          {
            className: `${M.theme} ${l.dialog} ${l.command}`,
            initialFocus: m,
            finalFocus: () => {
              const r = p.current;
              return r instanceof HTMLElement && r.isConnected && r !== document.body ? r : !1;
            },
            children: [
              /* @__PURE__ */ e(N.Title, { className: l.srOnly, children: "Command menu" }),
              /* @__PURE__ */ o("div", { className: l.search, children: [
                /* @__PURE__ */ e(ze, { "aria-hidden": "true" }),
                /* @__PURE__ */ e(
                  "input",
                  {
                    ref: m,
                    className: l.input,
                    role: "combobox",
                    "aria-expanded": "true",
                    "aria-controls": `${C}-list`,
                    "aria-activedescendant": u.length ? `${C}-${L}` : void 0,
                    "aria-label": "Search commands",
                    placeholder: "Search or jump to…",
                    ...We("search"),
                    value: v,
                    onChange: (r) => {
                      x(r.target.value), f(0);
                    },
                    onKeyDown: U
                  }
                ),
                /* @__PURE__ */ e("kbd", { className: l.esc, children: "Esc" })
              ] }),
              /* @__PURE__ */ e(Sn, { id: C, rows: u, selected: L, setActive: f, run: F })
            ]
          }
        )
      ] })
    }
  );
}
function $({ label: i, children: s }) {
  const c = q(), d = ae();
  return /* @__PURE__ */ o(H.Root, { children: [
    /* @__PURE__ */ e(H.Trigger, { delay: 0, render: s, "aria-describedby": d }),
    /* @__PURE__ */ e("span", { id: d, hidden: !0, children: i }),
    /* @__PURE__ */ e(H.Portal, { ...c, children: /* @__PURE__ */ e(H.Positioner, { side: "right", sideOffset: 8, className: l.positioner, children: /* @__PURE__ */ e(H.Popup, { role: "tooltip", className: `${M.theme} ${l.tooltip}`, children: i }) }) })
  ] });
}
function J({ trigger: i, hint: s, entries: c, side: d, align: p, width: b }) {
  const v = q(), x = /* @__PURE__ */ e(I.Trigger, { render: i });
  return /* @__PURE__ */ o(I.Root, { children: [
    s ? /* @__PURE__ */ e($, { label: s, children: x }) : x,
    /* @__PURE__ */ e(I.Portal, { ...v, children: /* @__PURE__ */ e(I.Positioner, { side: d, align: p, sideOffset: 4, className: l.positioner, children: /* @__PURE__ */ e(I.Popup, { className: `${M.theme} ${l.menu}`, style: { width: b }, children: c.map(
      (k, f) => k === "separator" ? /* @__PURE__ */ e(I.Separator, { className: l.separator }, f) : /* @__PURE__ */ e(I.Item, { className: l.item, onClick: k.onSelect, children: k.label }, f)
    ) }) }) })
  ] });
}
const Pn = "_card_rwmtc_2", Tn = "_art_rwmtc_12", yn = "_side_rwmtc_20", An = "_main_rwmtc_40", In = "_columns_rwmtc_48", En = "_chart_rwmtc_60", Bn = "_overlay_rwmtc_67", On = "_play_rwmtc_75", S = {
  card: Pn,
  art: Tn,
  side: yn,
  main: An,
  columns: In,
  chart: En,
  overlay: Bn,
  play: On
}, Dn = ["Unlimited projects and views", "Reports with live dashboards", "Automations for recurring tasks", "Priority support"];
function Hn({ workspace: i }) {
  const s = q(), [c, d] = g(!1);
  return /* @__PURE__ */ o(N.Root, { open: c, onOpenChange: d, children: [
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
    /* @__PURE__ */ o(N.Portal, { ...s, children: [
      /* @__PURE__ */ e(N.Backdrop, { className: l.backdrop }),
      /* @__PURE__ */ o(N.Popup, { className: `${M.theme} ${l.dialog} ${l.tour}`, children: [
        /* @__PURE__ */ o("div", { className: l.tourHead, children: [
          /* @__PURE__ */ o(N.Title, { className: l.tourTitle, children: [
            "A two-minute tour of ",
            i
          ] }),
          /* @__PURE__ */ e(N.Description, { className: l.tourText, children: "What upgrading adds to your workspace." })
        ] }),
        /* @__PURE__ */ e("ol", { className: l.steps, children: Dn.map((p, b) => /* @__PURE__ */ o("li", { children: [
          /* @__PURE__ */ e("span", { className: l.step, children: b + 1 }),
          p
        ] }, p)) }),
        /* @__PURE__ */ e("a", { href: "#upgrade", className: l.tourCta, children: "Upgrade Plan" })
      ] })
    ] })
  ] });
}
const Rn = "_root_gnl1x_2", Mn = "_viewport_gnl1x_17", Fn = "_rail_gnl1x_23", Un = "_railTop_gnl1x_34", Kn = "_panelHead_gnl1x_35", Wn = "_railList_gnl1x_45", jn = "_railFoot_gnl1x_46", zn = "_railButton_gnl1x_62", qn = "_railAvatar_gnl1x_85", Gn = "_panel_gnl1x_35", Qn = "_workspace_gnl1x_112", Vn = "_avatar_gnl1x_133", Xn = "_label_gnl1x_141", Yn = "_toggle_gnl1x_147", Zn = "_commandRow_gnl1x_161", Jn = "_command_gnl1x_161", ea = "_scroll_gnl1x_202", na = "_fade_gnl1x_219", aa = "_scrollbar_gnl1x_253", ta = "_thumb_gnl1x_269", oa = "_content_gnl1x_276", la = "_topList_gnl1x_282", ia = "_sectionList_gnl1x_283", ra = "_subList_gnl1x_284", sa = "_iconList_gnl1x_285", ca = "_divider_gnl1x_300", da = "_section_gnl1x_283", ua = "_sectionHead_gnl1x_321", ma = "_sectionTitle_gnl1x_329", pa = "_sectionActions_gnl1x_353", ha = "_row_gnl1x_359", _a = "_rowButton_gnl1x_365", ba = "_subButton_gnl1x_366", ga = "_swatch_gnl1x_390", fa = "_trail_gnl1x_404", Na = "_count_gnl1x_417", xa = "_mini_gnl1x_428", wa = "_chevron_gnl1x_443", va = "_fold_gnl1x_451", ka = "_newProject_gnl1x_475", Ca = "_iconItem_gnl1x_489", $a = "_footer_gnl1x_506", Sa = "_upgrade_gnl1x_512", La = "_commandIcon_gnl1x_571", a = {
  root: Rn,
  viewport: Mn,
  rail: Fn,
  railTop: Un,
  panelHead: Kn,
  railList: Wn,
  railFoot: jn,
  railButton: zn,
  railAvatar: qn,
  panel: Gn,
  workspace: Qn,
  avatar: Vn,
  label: Xn,
  toggle: Yn,
  commandRow: Zn,
  command: Jn,
  scroll: ea,
  fade: na,
  scrollbar: aa,
  thumb: ta,
  content: oa,
  topList: la,
  sectionList: ia,
  subList: ra,
  iconList: sa,
  divider: ca,
  section: da,
  sectionHead: ua,
  sectionTitle: ma,
  sectionActions: pa,
  row: ha,
  rowButton: _a,
  subButton: ba,
  swatch: ga,
  trail: fa,
  count: Na,
  mini: xa,
  chevron: wa,
  fold: va,
  newProject: ka,
  iconItem: Ca,
  footer: $a,
  upgrade: Sa,
  commandIcon: La
}, Se = {
  "rail-panel": { rail: !0, panel: "full", toggle: "rail-icons" },
  panel: { rail: !1, panel: "full", toggle: "icons" },
  "rail-icons": { rail: !0, panel: "icons", toggle: "rail-panel" },
  rail: { rail: !0, panel: "none" },
  icons: { rail: !1, panel: "icons", toggle: "panel" }
}, Pa = {
  blue: "var(--pui-tone-sky)",
  purple: "var(--pui-tone-orchid)",
  green: "var(--pui-tone-green)",
  cyan: "var(--pui-tone-teal)",
  orange: "var(--pui-tone-amber)",
  pink: "var(--pui-tone-rose)"
}, Ta = (i) => i instanceof HTMLElement && (i.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName));
function ee({ project: i }) {
  return /* @__PURE__ */ e("span", { className: a.swatch, style: { "--tone": Pa[i.tone] }, "aria-hidden": "true", children: /* @__PURE__ */ e(i.icon, { "aria-hidden": "true" }) });
}
function ya({ masked: i, children: s }) {
  const c = R(null);
  return /* @__PURE__ */ o(D.Root, { className: a.scroll, "data-masked": i || void 0, children: [
    /* @__PURE__ */ e(
      D.Viewport,
      {
        className: a.viewport,
        onScroll: (d) => c.current?.style.setProperty("--fade", String(Math.min(d.currentTarget.scrollTop / 24, 1))),
        children: /* @__PURE__ */ e(D.Content, { children: s })
      }
    ),
    /* @__PURE__ */ o("div", { ref: c, className: a.fade, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ e("div", {})
    ] }),
    /* @__PURE__ */ e(D.Scrollbar, { className: a.scrollbar, children: /* @__PURE__ */ e(D.Thumb, { className: a.thumb }) })
  ] });
}
function Wa({
  workspaces: i,
  spaces: s,
  pages: c,
  workspacePages: d,
  projects: p,
  layout: b,
  defaultLayout: v = "rail-panel",
  onLayoutChange: x,
  defaultSpace: k,
  onSpaceChange: f,
  defaultPage: m,
  onPageChange: C,
  defaultOpenProjects: h = [],
  onProjectCreate: u,
  colorScheme: L = "light",
  onColorSchemeChange: F,
  footer: U = !0,
  shortcuts: r = !0
}) {
  const P = ae(), [Pe, Te] = g(v), G = b ?? Pe, T = Se[G], [ye, Ae] = g(k), [Ie, Ee] = g(m), [E, te] = g(p), [oe, le] = g(() => new Set(h)), [ie, Q] = g(() => /* @__PURE__ */ new Set()), [O, re] = g({ workspace: !0, projects: !0 }), [Be, K] = g(!1), [Oe, se] = g(!1), ce = R(null), De = R(0), W = i[0], B = L === "dark", w = T.panel === "icons", de = (n) => {
    Te(n), x?.(n);
  }, y = () => {
    ce.current = document.activeElement, se(!0);
  }, V = () => {
    T.toggle && de(T.toggle);
  }, A = (n) => {
    Ee(n), C?.(n);
  }, ue = (n) => {
    Ae(n), f?.(n);
  }, me = () => F?.(B ? "light" : "dark"), pe = (n, t) => {
    const _ = new Set(n);
    return _.delete(t) || _.add(t), _;
  }, he = (n) => {
    const t = p[E.length % p.length] ?? { icon: Z, tone: "blue" }, _ = { id: `${P}-new-${De.current++}`, label: n, icon: t.icon, tone: t.tone };
    te([...E, _]), A(_.id), u?.(n);
  };
  Ze(() => {
    if (!r) return;
    const n = (t) => {
      if (!ne(t) && !(t.defaultPrevented || t.altKey)) {
        if (Ke(t, "k")) {
          t.preventDefault(), y();
          return;
        }
        t.metaKey || t.ctrlKey || Ta(t.target) || (t.key === "/" ? (t.preventDefault(), y()) : t.key === "[" && Se[G].toggle && (t.preventDefault(), V()));
      }
    };
    return window.addEventListener("keydown", n), () => window.removeEventListener("keydown", n);
  }, [r, G, x]);
  const _e = [
    ...[...c, ...d].map((n) => ({
      key: n.id,
      group: "Go to",
      label: n.label,
      icon: /* @__PURE__ */ e(n.icon, { "aria-hidden": "true" }),
      run: () => A(n.id)
    })),
    ...E.map((n) => ({
      key: n.id,
      group: "Projects",
      label: n.label,
      icon: /* @__PURE__ */ e(ee, { project: n }),
      run: () => A(n.id)
    })),
    { key: "theme", group: "Actions", label: `Switch to ${B ? "light" : "dark"} mode`, icon: B ? /* @__PURE__ */ e(we, { "aria-hidden": "true" }) : /* @__PURE__ */ e(ve, { "aria-hidden": "true" }), run: me }
  ];
  T.toggle && _e.push({
    key: "panel",
    group: "Actions",
    label: w ? "Expand sidebar" : "Collapse sidebar",
    icon: /* @__PURE__ */ e(ke, { "aria-hidden": "true" }),
    kbd: "[",
    run: V
  });
  const j = (n) => Ie === n ? "page" : void 0, be = (n) => /* @__PURE__ */ e("ul", { className: a.subList, children: n.map((t) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o("button", { type: "button", className: a.subButton, "aria-current": j(t.id), onClick: () => A(t.id), children: [
    /* @__PURE__ */ e("span", { className: a.label, children: t.label }),
    t.count !== void 0 && /* @__PURE__ */ e("span", { className: a.count, children: t.count })
  ] }) }, t.id)) }), ge = (n) => {
    const t = ie.has(n.id), _ = () => Q(pe(ie, n.id));
    return /* @__PURE__ */ o("li", { children: [
      /* @__PURE__ */ o("div", { className: a.row, children: [
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: a.rowButton,
            "aria-current": j(n.id),
            "aria-expanded": n.children ? t : void 0,
            onClick: n.children ? _ : () => A(n.id),
            children: [
              /* @__PURE__ */ e(n.icon, { "aria-hidden": "true" }),
              /* @__PURE__ */ e("span", { className: a.label, children: n.label })
            ]
          }
        ),
        n.count !== void 0 && /* @__PURE__ */ e("span", { className: a.trail, children: /* @__PURE__ */ e("span", { className: a.count, children: n.count }) }),
        n.add && /* @__PURE__ */ e("span", { className: a.trail, children: /* @__PURE__ */ e("button", { type: "button", className: a.mini, "aria-label": `New in ${n.label}`, onClick: y, children: /* @__PURE__ */ e($e, { "aria-hidden": "true" }) }) }),
        n.children && /* @__PURE__ */ e("span", { className: a.trail, children: /* @__PURE__ */ e("button", { type: "button", className: a.mini, "aria-label": `${t ? "Fold" : "Unfold"} ${n.label}`, onClick: _, children: /* @__PURE__ */ e(z, { "aria-hidden": "true", className: a.chevron }) }) })
      ] }),
      n.children && t && be(n.children)
    ] }, n.id);
  }, He = (n) => {
    const t = oe.has(n.id);
    return /* @__PURE__ */ o("li", { children: [
      /* @__PURE__ */ o("div", { className: a.row, children: [
        /* @__PURE__ */ o("button", { type: "button", className: a.rowButton, "aria-current": j(n.id), onClick: () => A(n.id), children: [
          /* @__PURE__ */ e(ee, { project: n }),
          /* @__PURE__ */ e("span", { className: a.label, children: n.label })
        ] }),
        n.children && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: `${a.mini} ${a.fold}`,
            "aria-expanded": t,
            "aria-label": `${t ? "Fold" : "Unfold"} ${n.label}`,
            onClick: () => le(pe(oe, n.id)),
            children: /* @__PURE__ */ e(z, { "aria-hidden": "true", className: a.chevron })
          }
        )
      ] }),
      n.children && t && be(n.children)
    ] }, n.id);
  }, fe = (n, t, _, X, Ue) => /* @__PURE__ */ o("section", { className: a.section, "aria-labelledby": `${P}-${n}`, children: [
    /* @__PURE__ */ o("div", { className: a.sectionHead, children: [
      /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: a.sectionTitle,
          "aria-expanded": O[n],
          onClick: () => re({ ...O, [n]: !O[n] }),
          children: [
            /* @__PURE__ */ e(z, { "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { id: `${P}-${n}`, children: t })
          ]
        }
      ),
      /* @__PURE__ */ o("span", { className: a.sectionActions, children: [
        /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ e("button", { type: "button", className: a.mini, "aria-label": `${t} options`, children: /* @__PURE__ */ e(Ye, { "aria-hidden": "true" }) }),
            entries: _,
            side: "bottom",
            align: "end",
            width: 160
          }
        ),
        /* @__PURE__ */ e("button", { type: "button", className: a.mini, "aria-label": `Add to ${t}`, onClick: X, children: /* @__PURE__ */ e($e, { "aria-hidden": "true" }) })
      ] })
    ] }),
    O[n] && /* @__PURE__ */ e("ul", { className: a.sectionList, children: Ue })
  ] }), Re = d.filter((n) => n.children).map((n) => n.id), Me = /* @__PURE__ */ o(Y, { children: [
    /* @__PURE__ */ e("ul", { className: a.topList, children: c.map(ge) }),
    fe(
      "workspace",
      "Workspace",
      [
        { label: "Expand all", onSelect: () => Q(new Set(Re)) },
        { label: "Collapse all", onSelect: () => Q(/* @__PURE__ */ new Set()) }
      ],
      y,
      d.map(ge)
    ),
    fe(
      "projects",
      "Projects",
      [
        { label: "Sort A–Z", onSelect: () => te([...E].sort((n, t) => n.label.localeCompare(t.label))) },
        { label: "Fold all projects", onSelect: () => le(/* @__PURE__ */ new Set()) }
      ],
      () => {
        re({ ...O, projects: !0 }), K(!0);
      },
      /* @__PURE__ */ o(Y, { children: [
        E.map(He),
        Be && /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "input",
          {
            autoFocus: !0,
            className: a.newProject,
            "aria-label": "New project name",
            placeholder: "Project name, then Enter",
            onKeyDown: (n) => {
              if (ne(n) || (n.key === "Escape" && K(!1), n.key !== "Enter")) return;
              const t = n.currentTarget.value.trim();
              K(!1), t && he(t);
            },
            onBlur: () => K(!1)
          }
        ) })
      ] })
    )
  ] }), Ne = (n, t, _, X) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e($, { label: _, children: /* @__PURE__ */ e("button", { type: "button", className: a.iconItem, "aria-label": t, "aria-current": j(n), onClick: () => A(n), children: X }) }) }, n), xe = (n) => Ne(n.id, n.label, n.count === void 0 ? n.label : `${n.label} · ${n.count}`, /* @__PURE__ */ e(n.icon, { "aria-hidden": "true" })), Fe = /* @__PURE__ */ o(Y, { children: [
    /* @__PURE__ */ e("ul", { className: a.topList, children: c.map(xe) }),
    /* @__PURE__ */ e("div", { className: a.divider, "aria-hidden": "true" }),
    /* @__PURE__ */ e("ul", { className: a.iconList, children: d.map(xe) }),
    /* @__PURE__ */ e("div", { className: a.divider, "aria-hidden": "true" }),
    /* @__PURE__ */ e("ul", { className: a.iconList, children: E.map((n) => Ne(n.id, n.label, n.label, /* @__PURE__ */ e(ee, { project: n }))) })
  ] });
  return /* @__PURE__ */ o("aside", { className: `${M.theme} ${a.root}`, "aria-label": `${W} navigation`, children: [
    T.rail && /* @__PURE__ */ o("nav", { className: a.rail, "aria-label": "Spaces", children: [
      /* @__PURE__ */ e("div", { className: a.railTop, children: T.panel === "none" ? /* @__PURE__ */ e($, { label: "Show panel", children: /* @__PURE__ */ e("button", { type: "button", className: a.railButton, "aria-label": "Show panel", onClick: () => de("rail-panel"), children: /* @__PURE__ */ e(Z, { "aria-hidden": "true" }) }) }) : /* @__PURE__ */ e($, { label: W, children: /* @__PURE__ */ e("button", { type: "button", className: a.railButton, "aria-label": "Workspace home", onClick: () => s[0] && ue(s[0].id), children: /* @__PURE__ */ e(Z, { "aria-hidden": "true" }) }) }) }),
      /* @__PURE__ */ e("ul", { className: a.railList, children: s.map((n) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e($, { label: n.command ? `${n.label} · ⌘K` : n.label, children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: a.railButton,
          "aria-label": n.label,
          "aria-current": !n.command && ye === n.id ? "page" : void 0,
          onClick: n.command ? y : () => ue(n.id),
          children: /* @__PURE__ */ e(n.icon, { "aria-hidden": "true" })
        }
      ) }) }, n.id)) }),
      /* @__PURE__ */ o("div", { className: a.railFoot, children: [
        /* @__PURE__ */ e($, { label: B ? "Light mode" : "Dark mode", children: /* @__PURE__ */ e("button", { type: "button", className: a.railButton, "aria-label": `Switch to ${B ? "light" : "dark"} mode`, onClick: me, children: B ? /* @__PURE__ */ e(ve, { "aria-hidden": "true" }) : /* @__PURE__ */ e(we, { "aria-hidden": "true" }) }) }),
        /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ e("button", { type: "button", className: a.railButton, "aria-label": "Account", children: /* @__PURE__ */ e(Qe, { "aria-hidden": "true" }) }),
            hint: "Account",
            entries: [{ label: "Profile" }, { label: "Notifications" }, "separator", { label: "Sign out" }],
            side: "right",
            align: "end",
            width: 176
          }
        ),
        /* @__PURE__ */ e($, { label: "Preferences", children: /* @__PURE__ */ e("a", { href: "#preferences", className: a.railButton, "aria-label": "Preferences", children: /* @__PURE__ */ e(Ve, { "aria-hidden": "true" }) }) }),
        /* @__PURE__ */ e("span", { className: a.railAvatar, "aria-hidden": "true" })
      ] })
    ] }),
    T.panel !== "none" && /* @__PURE__ */ o("div", { className: a.panel, "data-collapsed": w || void 0, children: [
      /* @__PURE__ */ o("div", { className: a.panelHead, children: [
        !w && /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ o("button", { type: "button", className: a.workspace, children: [
              /* @__PURE__ */ e("span", { className: a.avatar, "aria-hidden": "true" }),
              /* @__PURE__ */ e("span", { className: a.label, children: W }),
              /* @__PURE__ */ e(z, { "aria-hidden": "true" })
            ] }),
            entries: [...i.map((n) => ({ label: n })), "separator", { label: "Create workspace" }],
            side: "bottom",
            align: "start",
            width: 208
          }
        ),
        /* @__PURE__ */ e($, { label: `${w ? "Expand" : "Collapse"} sidebar · [`, children: /* @__PURE__ */ e("button", { type: "button", className: a.toggle, "aria-label": `${w ? "Expand" : "Collapse"} sidebar`, "aria-expanded": !w, onClick: V, children: /* @__PURE__ */ e(ke, { "aria-hidden": "true" }) }) })
      ] }),
      /* @__PURE__ */ e("div", { className: a.commandRow, children: w ? /* @__PURE__ */ e($, { label: "Command · /", children: /* @__PURE__ */ e("button", { type: "button", className: `${a.iconItem} ${a.commandIcon}`, "aria-label": "Open command menu", onClick: y, children: /* @__PURE__ */ e(Ce, { "aria-hidden": "true" }) }) }) : /* @__PURE__ */ o("button", { type: "button", className: a.command, onClick: y, children: [
        /* @__PURE__ */ e(Ce, { "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { children: "Command" }),
        /* @__PURE__ */ e("kbd", { children: "/" })
      ] }) }),
      /* @__PURE__ */ e(ya, { masked: !w && U, children: /* @__PURE__ */ e("div", { className: a.content, children: w ? Fe : Me }) }),
      !w && U && /* @__PURE__ */ o("div", { className: a.footer, children: [
        /* @__PURE__ */ e(Hn, { workspace: W }),
        /* @__PURE__ */ o("a", { href: "#upgrade", className: a.upgrade, children: [
          /* @__PURE__ */ e(Xe, { "aria-hidden": "true" }),
          "Upgrade Plan"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(Ln, { open: Oe, onOpenChange: se, entries: _e, onCreate: he, opener: ce })
  ] });
}
export {
  Wa as AppSidebar
};
