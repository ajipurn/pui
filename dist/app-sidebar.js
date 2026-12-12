import "./app-sidebar.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as o, Fragment as Y } from "react/jsx-runtime";
import { c as Ke } from "./chunks/keyboard-CWo-RCLL.js";
import { inputHints as We, isComposing as ne } from "@ui-sdk/core";
import { ScrollArea as D } from "@base-ui/react/scroll-area";
import { FolderPlus as je, Search as ze, CornerDownLeft as qe, Play as Ge, Sun as ve, Moon as ke, Layers as Z, CircleUserRound as Qe, SlidersHorizontal as Ve, ChevronDown as z, PanelLeft as Ce, Command as $e, CircleArrowUp as Xe, Plus as Se, Ellipsis as Ye } from "lucide-react";
import { useState as f, useRef as M, useId as te, useMemo as Pe, useEffect as Ze } from "react";
import { u as Je } from "./chunks/use-option-window-BevnTUKg.js";
import { usePuiPortalProps as q } from "./theme.js";
import { Dialog as N } from "@base-ui/react/dialog";
import { Menu as B } from "@base-ui/react/menu";
import { Tooltip as R } from "@base-ui/react/tooltip";
/* empty css                               */
const en = "_positioner_cg73i_3", nn = "_tooltip_cg73i_7", tn = "_menu_cg73i_8", an = "_dialog_cg73i_9", on = "_item_cg73i_57", ln = "_separator_cg73i_76", cn = "_backdrop_cg73i_84", sn = "_srOnly_cg73i_117", rn = "_command_cg73i_129", dn = "_search_cg73i_136", un = "_input_cg73i_152", mn = "_esc_cg73i_164", pn = "_option_cg73i_165", _n = "_list_cg73i_177", hn = "_group_cg73i_183", bn = "_enter_cg73i_217", fn = "_text_cg73i_222", gn = "_tour_cg73i_231", Nn = "_tourHead_cg73i_237", wn = "_tourTitle_cg73i_244", vn = "_tourText_cg73i_250", kn = "_steps_cg73i_257", Cn = "_step_cg73i_257", $n = "_tourCta_cg73i_284", l = {
  positioner: en,
  tooltip: nn,
  menu: tn,
  dialog: an,
  item: on,
  separator: ln,
  backdrop: cn,
  srOnly: sn,
  command: rn,
  search: dn,
  input: un,
  esc: mn,
  option: pn,
  list: _n,
  group: hn,
  enter: bn,
  text: fn,
  tour: gn,
  tourHead: Nn,
  tourTitle: wn,
  tourText: vn,
  steps: kn,
  step: Cn,
  tourCta: $n
}, Sn = "_theme_15mid_2", I = {
  theme: Sn
};
function Ln({ id: i, rows: s, selected: r, setActive: d, run: p }) {
  const b = M(null), { slots: k, positions: w } = Pe(() => {
    const m = [], $ = s.map((_, u) => (_.group !== s[u - 1]?.group && m.push(_.group), m.push(u) - 1));
    return { slots: m, positions: $ };
  }, [s]), { listStyle: C, mapOptions: g } = Je(b, k.length, w[r] ?? -1);
  return /* @__PURE__ */ e("div", { ref: b, id: `${i}-list`, role: "listbox", "aria-label": "Commands", className: l.list, children: /* @__PURE__ */ e("div", { style: C, children: g(k, (m, $, _) => {
    if (typeof m == "string")
      return /* @__PURE__ */ e("p", { className: l.group, style: _, "aria-hidden": !0, children: m }, `group-${$}`);
    const u = s[m];
    return /* @__PURE__ */ o(
      "div",
      {
        style: _,
        id: `${i}-${m}`,
        role: "option",
        "aria-selected": m === r,
        "aria-posinset": m + 1,
        "aria-setsize": s.length,
        className: l.option,
        onMouseMove: () => d(m),
        onClick: () => p(u),
        children: [
          u.icon,
          /* @__PURE__ */ e("span", { className: l.text, children: u.label }),
          u.kbd && /* @__PURE__ */ e("kbd", { children: u.kbd }),
          m === r && /* @__PURE__ */ e(qe, { className: l.enter })
        ]
      },
      u.key
    );
  }) }) });
}
function Pn({ open: i, onOpenChange: s, entries: r, onCreate: d, opener: p }) {
  const b = q(), [k, w] = f(""), [C, g] = f(0), m = M(null), $ = te(), _ = k.trim(), u = Pe(() => {
    if (!_) return r;
    const c = _.toLowerCase();
    return [
      ...r.filter((T) => T.label.toLowerCase().includes(c)),
      { key: "create", group: "Create", label: `Create project “${_}”`, icon: /* @__PURE__ */ e(je, {}), run: () => d(_) }
    ];
  }, [r, _, d]), P = Math.min(C, u.length - 1), F = (c) => {
    s(!1), c.run();
  }, U = (c) => {
    if (!ne(c))
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault();
        const T = c.key === "ArrowDown" ? 1 : -1;
        g(Math.max(0, Math.min(u.length - 1, P + T)));
      } else c.key === "Enter" && u[P] && (c.preventDefault(), F(u[P]));
  };
  return /* @__PURE__ */ e(
    N.Root,
    {
      open: i,
      onOpenChange: s,
      onOpenChangeComplete: (c) => {
        c || (w(""), g(0));
      },
      children: /* @__PURE__ */ o(N.Portal, { ...b, children: [
        /* @__PURE__ */ e(N.Backdrop, { className: l.backdrop }),
        /* @__PURE__ */ o(
          N.Popup,
          {
            className: `${I.theme} ${l.dialog} ${l.command}`,
            initialFocus: m,
            finalFocus: () => {
              const c = p.current;
              return c instanceof HTMLElement && c.isConnected && c !== document.body ? c : !1;
            },
            children: [
              /* @__PURE__ */ e(N.Title, { className: l.srOnly, children: "Command menu" }),
              /* @__PURE__ */ o("div", { className: l.search, children: [
                /* @__PURE__ */ e(ze, {}),
                /* @__PURE__ */ e(
                  "input",
                  {
                    ref: m,
                    className: l.input,
                    role: "combobox",
                    "aria-expanded": "true",
                    "aria-controls": `${$}-list`,
                    "aria-activedescendant": u.length ? `${$}-${P}` : void 0,
                    "aria-label": "Search commands",
                    placeholder: "Search or jump to…",
                    ...We("search"),
                    value: k,
                    onChange: (c) => {
                      w(c.target.value), g(0);
                    },
                    onKeyDown: U
                  }
                ),
                /* @__PURE__ */ e("kbd", { className: l.esc, children: "Esc" })
              ] }),
              /* @__PURE__ */ e(Ln, { id: $, rows: u, selected: P, setActive: g, run: F })
            ]
          }
        )
      ] })
    }
  );
}
function S({ label: i, children: s }) {
  const r = q(), d = te();
  return /* @__PURE__ */ o(R.Root, { children: [
    /* @__PURE__ */ e(R.Trigger, { delay: 0, render: s, "aria-describedby": d }),
    /* @__PURE__ */ e("span", { id: d, hidden: !0, children: i }),
    /* @__PURE__ */ e(R.Portal, { ...r, children: /* @__PURE__ */ e(R.Positioner, { side: "right", sideOffset: 8, className: l.positioner, children: /* @__PURE__ */ e(R.Popup, { role: "tooltip", className: `${I.theme} ${l.tooltip}`, children: i }) }) })
  ] });
}
function J({ trigger: i, hint: s, entries: r, side: d, align: p, width: b }) {
  const k = q(), w = /* @__PURE__ */ e(B.Trigger, { render: i });
  return /* @__PURE__ */ o(B.Root, { children: [
    s ? /* @__PURE__ */ e(S, { label: s, children: w }) : w,
    /* @__PURE__ */ e(B.Portal, { ...k, children: /* @__PURE__ */ e(B.Positioner, { side: d, align: p, sideOffset: 4, className: l.positioner, children: /* @__PURE__ */ e(B.Popup, { className: `${I.theme} ${l.menu}`, style: { width: b }, children: r.map(
      (C, g) => C === "separator" ? /* @__PURE__ */ e(B.Separator, { className: l.separator }, g) : /* @__PURE__ */ e(B.Item, { className: l.item, onClick: C.onSelect, children: C.label }, g)
    ) }) }) })
  ] });
}
const Tn = "_card_rwmtc_2", yn = "_art_rwmtc_12", An = "_side_rwmtc_20", En = "_main_rwmtc_40", Bn = "_columns_rwmtc_48", xn = "_chart_rwmtc_60", On = "_overlay_rwmtc_67", Hn = "_play_rwmtc_75", L = {
  card: Tn,
  art: yn,
  side: An,
  main: En,
  columns: Bn,
  chart: xn,
  overlay: On,
  play: Hn
}, Dn = ["Unlimited projects and views", "Reports with live dashboards", "Automations for recurring tasks", "Priority support"];
function Rn({ workspace: i }) {
  const s = q(), [r, d] = f(!1);
  return /* @__PURE__ */ o(N.Root, { open: r, onOpenChange: d, children: [
    /* @__PURE__ */ o("button", { type: "button", className: L.card, "aria-label": "Watch the product tour", onClick: () => d(!0), children: [
      /* @__PURE__ */ o("span", { className: L.art, "aria-hidden": "true", children: [
        /* @__PURE__ */ e("span", { className: L.side, children: Array.from({ length: 7 }, (p, b) => /* @__PURE__ */ e("span", {}, b)) }),
        /* @__PURE__ */ o("span", { className: L.main, children: [
          /* @__PURE__ */ o("span", { className: L.columns, children: [
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {})
          ] }),
          /* @__PURE__ */ o("svg", { viewBox: "0 0 100 40", preserveAspectRatio: "none", className: L.chart, children: [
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
      /* @__PURE__ */ e("span", { className: L.overlay, children: /* @__PURE__ */ e("span", { className: L.play, children: /* @__PURE__ */ e(Ge, { fill: "currentColor" }) }) })
    ] }),
    /* @__PURE__ */ o(N.Portal, { ...s, children: [
      /* @__PURE__ */ e(N.Backdrop, { className: l.backdrop }),
      /* @__PURE__ */ o(N.Popup, { className: `${I.theme} ${l.dialog} ${l.tour}`, children: [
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
const Mn = "_root_fdun6_2", In = "_viewport_fdun6_17", Fn = "_rail_fdun6_23", Un = "_railTop_fdun6_34", Kn = "_panelHead_fdun6_35", Wn = "_railList_fdun6_45", jn = "_railFoot_fdun6_46", zn = "_railButton_fdun6_62", qn = "_railAvatar_fdun6_85", Gn = "_panel_fdun6_35", Qn = "_workspace_fdun6_112", Vn = "_avatar_fdun6_133", Xn = "_label_fdun6_141", Yn = "_toggle_fdun6_147", Zn = "_commandRow_fdun6_161", Jn = "_command_fdun6_161", et = "_scroll_fdun6_202", nt = "_fade_fdun6_219", tt = "_scrollbar_fdun6_253", at = "_thumb_fdun6_269", ot = "_content_fdun6_276", lt = "_topList_fdun6_282", it = "_sectionList_fdun6_283", ct = "_subList_fdun6_284", st = "_iconList_fdun6_285", rt = "_divider_fdun6_300", dt = "_section_fdun6_283", ut = "_sectionHead_fdun6_321", mt = "_sectionTitle_fdun6_329", pt = "_sectionActions_fdun6_353", _t = "_row_fdun6_359", ht = "_rowButton_fdun6_365", bt = "_subButton_fdun6_366", ft = "_swatch_fdun6_390", gt = "_trail_fdun6_404", Nt = "_count_fdun6_417", wt = "_mini_fdun6_428", vt = "_chevron_fdun6_443", kt = "_fold_fdun6_451", Ct = "_newProject_fdun6_475", $t = "_iconItem_fdun6_489", St = "_footer_fdun6_506", Lt = "_upgrade_fdun6_512", Pt = "_commandIcon_fdun6_571", t = {
  root: Mn,
  viewport: In,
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
  scroll: et,
  fade: nt,
  scrollbar: tt,
  thumb: at,
  content: ot,
  topList: lt,
  sectionList: it,
  subList: ct,
  iconList: st,
  divider: rt,
  section: dt,
  sectionHead: ut,
  sectionTitle: mt,
  sectionActions: pt,
  row: _t,
  rowButton: ht,
  subButton: bt,
  swatch: ft,
  trail: gt,
  count: Nt,
  mini: wt,
  chevron: vt,
  fold: kt,
  newProject: Ct,
  iconItem: $t,
  footer: St,
  upgrade: Lt,
  commandIcon: Pt
}, Le = {
  "rail-panel": { rail: !0, panel: "full", toggle: "rail-icons" },
  panel: { rail: !1, panel: "full", toggle: "icons" },
  "rail-icons": { rail: !0, panel: "icons", toggle: "rail-panel" },
  rail: { rail: !0, panel: "none" },
  icons: { rail: !1, panel: "icons", toggle: "panel" }
}, Tt = {
  blue: "var(--pui-tone-sky)",
  purple: "var(--pui-tone-orchid)",
  green: "var(--pui-tone-green)",
  cyan: "var(--pui-tone-teal)",
  orange: "var(--pui-tone-amber)",
  pink: "var(--pui-tone-rose)"
}, yt = (i) => i instanceof HTMLElement && (i.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName));
function ee({ project: i }) {
  return /* @__PURE__ */ e("span", { className: t.swatch, style: { "--tone": Tt[i.tone] }, "aria-hidden": "true", children: /* @__PURE__ */ e(i.icon, {}) });
}
function At({ masked: i, children: s }) {
  const r = M(null);
  return /* @__PURE__ */ o(D.Root, { className: t.scroll, "data-masked": i || void 0, children: [
    /* @__PURE__ */ e(
      D.Viewport,
      {
        className: t.viewport,
        onScroll: (d) => r.current?.style.setProperty("--fade", String(Math.min(d.currentTarget.scrollTop / 24, 1))),
        children: /* @__PURE__ */ e(D.Content, { children: s })
      }
    ),
    /* @__PURE__ */ o("div", { ref: r, className: t.fade, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ e("div", {})
    ] }),
    /* @__PURE__ */ e(D.Scrollbar, { className: t.scrollbar, children: /* @__PURE__ */ e(D.Thumb, { className: t.thumb }) })
  ] });
}
function Wt({
  workspaces: i,
  spaces: s,
  pages: r,
  workspacePages: d,
  projects: p,
  layout: b,
  defaultLayout: k = "rail-panel",
  onLayoutChange: w,
  defaultSpace: C,
  onSpaceChange: g,
  defaultPage: m,
  onPageChange: $,
  defaultOpenProjects: _ = [],
  onProjectCreate: u,
  colorScheme: P = "light",
  onColorSchemeChange: F,
  footer: U = !0,
  shortcuts: c = !0
}) {
  const T = te(), [Te, ye] = f(k), G = b ?? Te, y = Le[G], [Ae, Ee] = f(C), [Be, xe] = f(m), [x, ae] = f(p), [oe, le] = f(() => new Set(_)), [ie, Q] = f(() => /* @__PURE__ */ new Set()), [H, ce] = f({ workspace: !0, projects: !0 }), [Oe, K] = f(!1), [He, se] = f(!1), re = M(null), De = M(0), W = i[0], O = P === "dark", v = y.panel === "icons", de = (n) => {
    ye(n), w?.(n);
  }, A = () => {
    re.current = document.activeElement, se(!0);
  }, V = () => {
    y.toggle && de(y.toggle);
  }, E = (n) => {
    xe(n), $?.(n);
  }, ue = (n) => {
    Ee(n), g?.(n);
  }, me = () => F?.(O ? "light" : "dark"), pe = (n, a) => {
    const h = new Set(n);
    return h.delete(a) || h.add(a), h;
  }, _e = (n) => {
    const a = p[x.length % p.length] ?? { icon: Z, tone: "blue" }, h = { id: `${T}-new-${De.current++}`, label: n, icon: a.icon, tone: a.tone };
    ae([...x, h]), E(h.id), u?.(n);
  };
  Ze(() => {
    if (!c) return;
    const n = (a) => {
      if (!ne(a) && !(a.defaultPrevented || a.altKey)) {
        if (Ke(a, "k")) {
          a.preventDefault(), A();
          return;
        }
        a.metaKey || a.ctrlKey || yt(a.target) || (a.key === "/" ? (a.preventDefault(), A()) : a.key === "[" && Le[G].toggle && (a.preventDefault(), V()));
      }
    };
    return window.addEventListener("keydown", n), () => window.removeEventListener("keydown", n);
  }, [c, G, w]);
  const he = [
    ...[...r, ...d].map((n) => ({
      key: n.id,
      group: "Go to",
      label: n.label,
      icon: /* @__PURE__ */ e(n.icon, {}),
      run: () => E(n.id)
    })),
    ...x.map((n) => ({
      key: n.id,
      group: "Projects",
      label: n.label,
      icon: /* @__PURE__ */ e(ee, { project: n }),
      run: () => E(n.id)
    })),
    { key: "theme", group: "Actions", label: `Switch to ${O ? "light" : "dark"} mode`, icon: O ? /* @__PURE__ */ e(ve, {}) : /* @__PURE__ */ e(ke, {}), run: me }
  ];
  y.toggle && he.push({
    key: "panel",
    group: "Actions",
    label: v ? "Expand sidebar" : "Collapse sidebar",
    icon: /* @__PURE__ */ e(Ce, {}),
    kbd: "[",
    run: V
  });
  const j = (n) => Be === n ? "page" : void 0, be = (n) => /* @__PURE__ */ e("ul", { className: t.subList, children: n.map((a) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o("button", { type: "button", className: t.subButton, "aria-current": j(a.id), onClick: () => E(a.id), children: [
    /* @__PURE__ */ e("span", { className: t.label, children: a.label }),
    a.count !== void 0 && /* @__PURE__ */ e("span", { className: t.count, children: a.count })
  ] }) }, a.id)) }), fe = (n) => {
    const a = ie.has(n.id), h = () => Q(pe(ie, n.id));
    return /* @__PURE__ */ o("li", { children: [
      /* @__PURE__ */ o("div", { className: t.row, children: [
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: t.rowButton,
            "aria-current": j(n.id),
            "aria-expanded": n.children ? a : void 0,
            onClick: n.children ? h : () => E(n.id),
            children: [
              /* @__PURE__ */ e(n.icon, {}),
              /* @__PURE__ */ e("span", { className: t.label, children: n.label })
            ]
          }
        ),
        n.count !== void 0 && /* @__PURE__ */ e("span", { className: t.trail, children: /* @__PURE__ */ e("span", { className: t.count, children: n.count }) }),
        n.add && /* @__PURE__ */ e("span", { className: t.trail, children: /* @__PURE__ */ e("button", { type: "button", className: t.mini, "aria-label": `New in ${n.label}`, onClick: A, children: /* @__PURE__ */ e(Se, {}) }) }),
        n.children && /* @__PURE__ */ e("span", { className: t.trail, children: /* @__PURE__ */ e("button", { type: "button", className: t.mini, "aria-label": `${a ? "Fold" : "Unfold"} ${n.label}`, onClick: h, children: /* @__PURE__ */ e(z, { className: t.chevron }) }) })
      ] }),
      n.children && a && be(n.children)
    ] }, n.id);
  }, Re = (n) => {
    const a = oe.has(n.id);
    return /* @__PURE__ */ o("li", { children: [
      /* @__PURE__ */ o("div", { className: t.row, children: [
        /* @__PURE__ */ o("button", { type: "button", className: t.rowButton, "aria-current": j(n.id), onClick: () => E(n.id), children: [
          /* @__PURE__ */ e(ee, { project: n }),
          /* @__PURE__ */ e("span", { className: t.label, children: n.label })
        ] }),
        n.children && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: `${t.mini} ${t.fold}`,
            "aria-expanded": a,
            "aria-label": `${a ? "Fold" : "Unfold"} ${n.label}`,
            onClick: () => le(pe(oe, n.id)),
            children: /* @__PURE__ */ e(z, { className: t.chevron })
          }
        )
      ] }),
      n.children && a && be(n.children)
    ] }, n.id);
  }, ge = (n, a, h, X, Ue) => /* @__PURE__ */ o("section", { className: t.section, "aria-labelledby": `${T}-${n}`, children: [
    /* @__PURE__ */ o("div", { className: t.sectionHead, children: [
      /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: t.sectionTitle,
          "aria-expanded": H[n],
          onClick: () => ce({ ...H, [n]: !H[n] }),
          children: [
            /* @__PURE__ */ e(z, {}),
            /* @__PURE__ */ e("span", { id: `${T}-${n}`, children: a })
          ]
        }
      ),
      /* @__PURE__ */ o("span", { className: t.sectionActions, children: [
        /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ e("button", { type: "button", className: t.mini, "aria-label": `${a} options`, children: /* @__PURE__ */ e(Ye, {}) }),
            entries: h,
            side: "bottom",
            align: "end",
            width: 160
          }
        ),
        /* @__PURE__ */ e("button", { type: "button", className: t.mini, "aria-label": `Add to ${a}`, onClick: X, children: /* @__PURE__ */ e(Se, {}) })
      ] })
    ] }),
    H[n] && /* @__PURE__ */ e("ul", { className: t.sectionList, children: Ue })
  ] }), Me = d.filter((n) => n.children).map((n) => n.id), Ie = /* @__PURE__ */ o(Y, { children: [
    /* @__PURE__ */ e("ul", { className: t.topList, children: r.map(fe) }),
    ge(
      "workspace",
      "Workspace",
      [
        { label: "Expand all", onSelect: () => Q(new Set(Me)) },
        { label: "Collapse all", onSelect: () => Q(/* @__PURE__ */ new Set()) }
      ],
      A,
      d.map(fe)
    ),
    ge(
      "projects",
      "Projects",
      [
        { label: "Sort A–Z", onSelect: () => ae([...x].sort((n, a) => n.label.localeCompare(a.label))) },
        { label: "Fold all projects", onSelect: () => le(/* @__PURE__ */ new Set()) }
      ],
      () => {
        ce({ ...H, projects: !0 }), K(!0);
      },
      /* @__PURE__ */ o(Y, { children: [
        x.map(Re),
        Oe && /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "input",
          {
            autoFocus: !0,
            className: t.newProject,
            "aria-label": "New project name",
            placeholder: "Project name, then Enter",
            onKeyDown: (n) => {
              if (ne(n) || (n.key === "Escape" && K(!1), n.key !== "Enter")) return;
              const a = n.currentTarget.value.trim();
              K(!1), a && _e(a);
            },
            onBlur: () => K(!1)
          }
        ) })
      ] })
    )
  ] }), Ne = (n, a, h, X) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(S, { label: h, children: /* @__PURE__ */ e("button", { type: "button", className: t.iconItem, "aria-label": a, "aria-current": j(n), onClick: () => E(n), children: X }) }) }, n), we = (n) => Ne(n.id, n.label, n.count === void 0 ? n.label : `${n.label} · ${n.count}`, /* @__PURE__ */ e(n.icon, {})), Fe = /* @__PURE__ */ o(Y, { children: [
    /* @__PURE__ */ e("ul", { className: t.topList, children: r.map(we) }),
    /* @__PURE__ */ e("div", { className: t.divider, "aria-hidden": "true" }),
    /* @__PURE__ */ e("ul", { className: t.iconList, children: d.map(we) }),
    /* @__PURE__ */ e("div", { className: t.divider, "aria-hidden": "true" }),
    /* @__PURE__ */ e("ul", { className: t.iconList, children: x.map((n) => Ne(n.id, n.label, n.label, /* @__PURE__ */ e(ee, { project: n }))) })
  ] });
  return /* @__PURE__ */ o("aside", { className: `${I.theme} ${t.root}`, "aria-label": `${W} navigation`, children: [
    y.rail && /* @__PURE__ */ o("nav", { className: t.rail, "aria-label": "Spaces", children: [
      /* @__PURE__ */ e("div", { className: t.railTop, children: y.panel === "none" ? /* @__PURE__ */ e(S, { label: "Show panel", children: /* @__PURE__ */ e("button", { type: "button", className: t.railButton, "aria-label": "Show panel", onClick: () => de("rail-panel"), children: /* @__PURE__ */ e(Z, {}) }) }) : /* @__PURE__ */ e(S, { label: W, children: /* @__PURE__ */ e("button", { type: "button", className: t.railButton, "aria-label": "Workspace home", onClick: () => s[0] && ue(s[0].id), children: /* @__PURE__ */ e(Z, {}) }) }) }),
      /* @__PURE__ */ e("ul", { className: t.railList, children: s.map((n) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(S, { label: n.command ? `${n.label} · ⌘K` : n.label, children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: t.railButton,
          "aria-label": n.label,
          "aria-current": !n.command && Ae === n.id ? "page" : void 0,
          onClick: n.command ? A : () => ue(n.id),
          children: /* @__PURE__ */ e(n.icon, {})
        }
      ) }) }, n.id)) }),
      /* @__PURE__ */ o("div", { className: t.railFoot, children: [
        /* @__PURE__ */ e(S, { label: O ? "Light mode" : "Dark mode", children: /* @__PURE__ */ e("button", { type: "button", className: t.railButton, "aria-label": `Switch to ${O ? "light" : "dark"} mode`, onClick: me, children: O ? /* @__PURE__ */ e(ke, {}) : /* @__PURE__ */ e(ve, {}) }) }),
        /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ e("button", { type: "button", className: t.railButton, "aria-label": "Account", children: /* @__PURE__ */ e(Qe, {}) }),
            hint: "Account",
            entries: [{ label: "Profile" }, { label: "Notifications" }, "separator", { label: "Sign out" }],
            side: "right",
            align: "end",
            width: 176
          }
        ),
        /* @__PURE__ */ e(S, { label: "Preferences", children: /* @__PURE__ */ e("a", { href: "#preferences", className: t.railButton, "aria-label": "Preferences", children: /* @__PURE__ */ e(Ve, {}) }) }),
        /* @__PURE__ */ e("span", { className: t.railAvatar, "aria-hidden": "true" })
      ] })
    ] }),
    y.panel !== "none" && /* @__PURE__ */ o("div", { className: t.panel, "data-collapsed": v || void 0, children: [
      /* @__PURE__ */ o("div", { className: t.panelHead, children: [
        !v && /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ o("button", { type: "button", className: t.workspace, children: [
              /* @__PURE__ */ e("span", { className: t.avatar, "aria-hidden": "true" }),
              /* @__PURE__ */ e("span", { className: t.label, children: W }),
              /* @__PURE__ */ e(z, {})
            ] }),
            entries: [...i.map((n) => ({ label: n })), "separator", { label: "Create workspace" }],
            side: "bottom",
            align: "start",
            width: 208
          }
        ),
        /* @__PURE__ */ e(S, { label: `${v ? "Expand" : "Collapse"} sidebar · [`, children: /* @__PURE__ */ e("button", { type: "button", className: t.toggle, "aria-label": `${v ? "Expand" : "Collapse"} sidebar`, "aria-expanded": !v, onClick: V, children: /* @__PURE__ */ e(Ce, {}) }) })
      ] }),
      /* @__PURE__ */ e("div", { className: t.commandRow, children: v ? /* @__PURE__ */ e(S, { label: "Command · /", children: /* @__PURE__ */ e("button", { type: "button", className: `${t.iconItem} ${t.commandIcon}`, "aria-label": "Open command menu", onClick: A, children: /* @__PURE__ */ e($e, {}) }) }) : /* @__PURE__ */ o("button", { type: "button", className: t.command, onClick: A, children: [
        /* @__PURE__ */ e($e, {}),
        /* @__PURE__ */ e("span", { children: "Command" }),
        /* @__PURE__ */ e("kbd", { children: "/" })
      ] }) }),
      /* @__PURE__ */ e(At, { masked: !v && U, children: /* @__PURE__ */ e("div", { className: t.content, children: v ? Fe : Ie }) }),
      !v && U && /* @__PURE__ */ o("div", { className: t.footer, children: [
        /* @__PURE__ */ e(Rn, { workspace: W }),
        /* @__PURE__ */ o("a", { href: "#upgrade", className: t.upgrade, children: [
          /* @__PURE__ */ e(Xe, {}),
          "Upgrade Plan"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(Pn, { open: He, onOpenChange: se, entries: he, onCreate: _e, opener: re })
  ] });
}
export {
  Wt as AppSidebar
};
