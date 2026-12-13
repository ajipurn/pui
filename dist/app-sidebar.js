import "./app-sidebar.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as a, Fragment as Y } from "react/jsx-runtime";
import { c as Ke } from "./chunks/keyboard-CWo-RCLL.js";
import { inputHints as We, isComposing as oe } from "@ui-sdk/core";
import { ScrollArea as D } from "@base-ui/react/scroll-area";
import { FolderPlus as je, Search as ze, CornerDownLeft as qe, Play as Ge, Sun as ve, Moon as ke, Layers as Z, CircleUserRound as Qe, SlidersHorizontal as Ve, ChevronDown as z, PanelLeft as Ce, Command as $e, CircleArrowUp as Xe, Plus as Se, Ellipsis as Ye } from "lucide-react";
import { useState as g, useRef as M, useId as ne, useMemo as Pe, useEffect as Ze } from "react";
import { u as Je } from "./chunks/use-option-window-BevnTUKg.js";
import { usePuiPortalProps as q } from "./theme.js";
import { Dialog as N } from "@base-ui/react/dialog";
import { Menu as B } from "@base-ui/react/menu";
import { Tooltip as R } from "@base-ui/react/tooltip";
/* empty css                               */
const eo = "_positioner_cg73i_3", oo = "_tooltip_cg73i_7", no = "_menu_cg73i_8", to = "_dialog_cg73i_9", ao = "_item_cg73i_57", lo = "_separator_cg73i_76", io = "_backdrop_cg73i_84", co = "_srOnly_cg73i_117", so = "_command_cg73i_129", ro = "_search_cg73i_136", mo = "_input_cg73i_152", po = "_esc_cg73i_164", uo = "_option_cg73i_165", _o = "_list_cg73i_177", ho = "_group_cg73i_183", bo = "_enter_cg73i_217", go = "_text_cg73i_222", fo = "_tour_cg73i_231", No = "_tourHead_cg73i_237", wo = "_tourTitle_cg73i_244", vo = "_tourText_cg73i_250", ko = "_steps_cg73i_257", Co = "_step_cg73i_257", $o = "_tourCta_cg73i_284", l = {
  positioner: eo,
  tooltip: oo,
  menu: no,
  dialog: to,
  item: ao,
  separator: lo,
  backdrop: io,
  srOnly: co,
  command: so,
  search: ro,
  input: mo,
  esc: po,
  option: uo,
  list: _o,
  group: ho,
  enter: bo,
  text: go,
  tour: fo,
  tourHead: No,
  tourTitle: wo,
  tourText: vo,
  steps: ko,
  step: Co,
  tourCta: $o
}, So = "_theme_15mid_2", I = {
  theme: So
};
function Lo({ id: i, rows: s, selected: r, setActive: d, run: u }) {
  const b = M(null), { slots: k, positions: w } = Pe(() => {
    const p = [], $ = s.map((_, m) => (_.group !== s[m - 1]?.group && p.push(_.group), p.push(m) - 1));
    return { slots: p, positions: $ };
  }, [s]), { listStyle: C, mapOptions: f } = Je(b, k.length, w[r] ?? -1);
  return /* @__PURE__ */ e("div", { ref: b, id: `${i}-list`, role: "listbox", "aria-label": "Commands", className: l.list, children: /* @__PURE__ */ e("div", { style: C, children: f(k, (p, $, _) => {
    if (typeof p == "string")
      return /* @__PURE__ */ e("p", { className: l.group, style: _, "aria-hidden": !0, children: p }, `group-${$}`);
    const m = s[p];
    return /* @__PURE__ */ a(
      "div",
      {
        style: _,
        id: `${i}-${p}`,
        role: "option",
        "aria-selected": p === r,
        "aria-posinset": p + 1,
        "aria-setsize": s.length,
        className: l.option,
        onMouseMove: () => d(p),
        onClick: () => u(m),
        children: [
          m.icon,
          /* @__PURE__ */ e("span", { className: l.text, children: m.label }),
          m.kbd && /* @__PURE__ */ e("kbd", { children: m.kbd }),
          p === r && /* @__PURE__ */ e(qe, { className: l.enter })
        ]
      },
      m.key
    );
  }) }) });
}
function Po({ open: i, onOpenChange: s, entries: r, onCreate: d, opener: u }) {
  const b = q(), [k, w] = g(""), [C, f] = g(0), p = M(null), $ = ne(), _ = k.trim(), m = Pe(() => {
    if (!_) return r;
    const c = _.toLowerCase();
    return [
      ...r.filter((T) => T.label.toLowerCase().includes(c)),
      { key: "create", group: "Create", label: `Create project “${_}”`, icon: /* @__PURE__ */ e(je, {}), run: () => d(_) }
    ];
  }, [r, _, d]), P = Math.min(C, m.length - 1), F = (c) => {
    s(!1), c.run();
  }, U = (c) => {
    if (!oe(c))
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault();
        const T = c.key === "ArrowDown" ? 1 : -1;
        f(Math.max(0, Math.min(m.length - 1, P + T)));
      } else c.key === "Enter" && m[P] && (c.preventDefault(), F(m[P]));
  };
  return /* @__PURE__ */ e(
    N.Root,
    {
      open: i,
      onOpenChange: s,
      onOpenChangeComplete: (c) => {
        c || (w(""), f(0));
      },
      children: /* @__PURE__ */ a(N.Portal, { ...b, children: [
        /* @__PURE__ */ e(N.Backdrop, { className: l.backdrop }),
        /* @__PURE__ */ a(
          N.Popup,
          {
            className: `${I.theme} ${l.dialog} ${l.command}`,
            initialFocus: p,
            finalFocus: () => {
              const c = u.current;
              return c instanceof HTMLElement && c.isConnected && c !== document.body ? c : !1;
            },
            children: [
              /* @__PURE__ */ e(N.Title, { className: l.srOnly, children: "Command menu" }),
              /* @__PURE__ */ a("div", { className: l.search, children: [
                /* @__PURE__ */ e(ze, {}),
                /* @__PURE__ */ e(
                  "input",
                  {
                    ref: p,
                    className: l.input,
                    role: "combobox",
                    "aria-expanded": "true",
                    "aria-controls": `${$}-list`,
                    "aria-activedescendant": m.length ? `${$}-${P}` : void 0,
                    "aria-label": "Search commands",
                    placeholder: "Search or jump to…",
                    ...We("search"),
                    value: k,
                    onChange: (c) => {
                      w(c.target.value), f(0);
                    },
                    onKeyDown: U
                  }
                ),
                /* @__PURE__ */ e("kbd", { className: l.esc, children: "Esc" })
              ] }),
              /* @__PURE__ */ e(Lo, { id: $, rows: m, selected: P, setActive: f, run: F })
            ]
          }
        )
      ] })
    }
  );
}
function S({ label: i, children: s }) {
  const r = q(), d = ne();
  return /* @__PURE__ */ a(R.Root, { children: [
    /* @__PURE__ */ e(R.Trigger, { delay: 0, render: s, "aria-describedby": d }),
    /* @__PURE__ */ e("span", { id: d, hidden: !0, children: i }),
    /* @__PURE__ */ e(R.Portal, { ...r, children: /* @__PURE__ */ e(R.Positioner, { side: "right", sideOffset: 8, className: l.positioner, children: /* @__PURE__ */ e(R.Popup, { role: "tooltip", className: `${I.theme} ${l.tooltip}`, children: i }) }) })
  ] });
}
function J({ trigger: i, hint: s, entries: r, side: d, align: u, width: b }) {
  const k = q(), w = /* @__PURE__ */ e(B.Trigger, { render: i });
  return /* @__PURE__ */ a(B.Root, { children: [
    s ? /* @__PURE__ */ e(S, { label: s, children: w }) : w,
    /* @__PURE__ */ e(B.Portal, { ...k, children: /* @__PURE__ */ e(B.Positioner, { side: d, align: u, sideOffset: 4, className: l.positioner, children: /* @__PURE__ */ e(B.Popup, { className: `${I.theme} ${l.menu}`, style: { width: b }, children: r.map(
      (C, f) => C === "separator" ? /* @__PURE__ */ e(B.Separator, { className: l.separator }, f) : /* @__PURE__ */ e(B.Item, { className: l.item, onClick: C.onSelect, children: C.label }, f)
    ) }) }) })
  ] });
}
const To = "_card_rwmtc_2", yo = "_art_rwmtc_12", Ao = "_side_rwmtc_20", Eo = "_main_rwmtc_40", Bo = "_columns_rwmtc_48", xo = "_chart_rwmtc_60", Oo = "_overlay_rwmtc_67", Ho = "_play_rwmtc_75", L = {
  card: To,
  art: yo,
  side: Ao,
  main: Eo,
  columns: Bo,
  chart: xo,
  overlay: Oo,
  play: Ho
}, Do = ["Unlimited projects and views", "Reports with live dashboards", "Automations for recurring tasks", "Priority support"];
function Ro({ workspace: i }) {
  const s = q(), [r, d] = g(!1);
  return /* @__PURE__ */ a(N.Root, { open: r, onOpenChange: d, children: [
    /* @__PURE__ */ a("button", { type: "button", className: L.card, "aria-label": "Watch the product tour", onClick: () => d(!0), children: [
      /* @__PURE__ */ a("span", { className: L.art, "aria-hidden": "true", children: [
        /* @__PURE__ */ e("span", { className: L.side, children: Array.from({ length: 7 }, (u, b) => /* @__PURE__ */ e("span", {}, b)) }),
        /* @__PURE__ */ a("span", { className: L.main, children: [
          /* @__PURE__ */ a("span", { className: L.columns, children: [
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {})
          ] }),
          /* @__PURE__ */ a("svg", { viewBox: "0 0 100 40", preserveAspectRatio: "none", className: L.chart, children: [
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
    /* @__PURE__ */ a(N.Portal, { ...s, children: [
      /* @__PURE__ */ e(N.Backdrop, { className: l.backdrop }),
      /* @__PURE__ */ a(N.Popup, { className: `${I.theme} ${l.dialog} ${l.tour}`, children: [
        /* @__PURE__ */ a("div", { className: l.tourHead, children: [
          /* @__PURE__ */ a(N.Title, { className: l.tourTitle, children: [
            "A two-minute tour of ",
            i
          ] }),
          /* @__PURE__ */ e(N.Description, { className: l.tourText, children: "What upgrading adds to your workspace." })
        ] }),
        /* @__PURE__ */ e("ol", { className: l.steps, children: Do.map((u, b) => /* @__PURE__ */ a("li", { children: [
          /* @__PURE__ */ e("span", { className: l.step, children: b + 1 }),
          u
        ] }, u)) }),
        /* @__PURE__ */ e("a", { href: "#upgrade", className: l.tourCta, children: "Upgrade Plan" })
      ] })
    ] })
  ] });
}
const Mo = "_root_1obmp_2", Io = "_viewport_1obmp_17", Fo = "_rail_1obmp_23", Uo = "_railTop_1obmp_34", Ko = "_panelHead_1obmp_35", Wo = "_railList_1obmp_45", jo = "_railFoot_1obmp_46", zo = "_railButton_1obmp_62", qo = "_railAvatar_1obmp_85", Go = "_panel_1obmp_35", Qo = "_workspace_1obmp_112", Vo = "_avatar_1obmp_133", Xo = "_label_1obmp_141", Yo = "_toggle_1obmp_147", Zo = "_commandRow_1obmp_161", Jo = "_command_1obmp_161", en = "_scroll_1obmp_202", on = "_fade_1obmp_219", nn = "_scrollbar_1obmp_253", tn = "_thumb_1obmp_269", an = "_content_1obmp_276", ln = "_topList_1obmp_282", cn = "_sectionList_1obmp_283", sn = "_subList_1obmp_284", rn = "_iconList_1obmp_285", dn = "_divider_1obmp_300", mn = "_section_1obmp_283", pn = "_sectionHead_1obmp_321", un = "_sectionTitle_1obmp_329", _n = "_sectionActions_1obmp_353", hn = "_row_1obmp_359", bn = "_rowButton_1obmp_365", gn = "_subButton_1obmp_366", fn = "_swatch_1obmp_390", Nn = "_trail_1obmp_404", wn = "_count_1obmp_417", vn = "_mini_1obmp_428", kn = "_chevron_1obmp_443", Cn = "_fold_1obmp_451", $n = "_newProject_1obmp_475", Sn = "_iconItem_1obmp_489", Ln = "_footer_1obmp_506", Pn = "_upgrade_1obmp_512", Tn = "_commandIcon_1obmp_571", n = {
  root: Mo,
  viewport: Io,
  rail: Fo,
  railTop: Uo,
  panelHead: Ko,
  railList: Wo,
  railFoot: jo,
  railButton: zo,
  railAvatar: qo,
  panel: Go,
  workspace: Qo,
  avatar: Vo,
  label: Xo,
  toggle: Yo,
  commandRow: Zo,
  command: Jo,
  scroll: en,
  fade: on,
  scrollbar: nn,
  thumb: tn,
  content: an,
  topList: ln,
  sectionList: cn,
  subList: sn,
  iconList: rn,
  divider: dn,
  section: mn,
  sectionHead: pn,
  sectionTitle: un,
  sectionActions: _n,
  row: hn,
  rowButton: bn,
  subButton: gn,
  swatch: fn,
  trail: Nn,
  count: wn,
  mini: vn,
  chevron: kn,
  fold: Cn,
  newProject: $n,
  iconItem: Sn,
  footer: Ln,
  upgrade: Pn,
  commandIcon: Tn
}, Le = {
  "rail-panel": { rail: !0, panel: "full", toggle: "rail-icons" },
  panel: { rail: !1, panel: "full", toggle: "icons" },
  "rail-icons": { rail: !0, panel: "icons", toggle: "rail-panel" },
  rail: { rail: !0, panel: "none" },
  icons: { rail: !1, panel: "icons", toggle: "panel" }
}, yn = {
  blue: "var(--pui-tone-sky)",
  purple: "var(--pui-tone-orchid)",
  green: "var(--pui-tone-green)",
  cyan: "var(--pui-tone-teal)",
  orange: "var(--pui-tone-amber)",
  pink: "var(--pui-tone-rose)"
}, An = (i) => i instanceof HTMLElement && (i.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName));
function ee({ project: i }) {
  return /* @__PURE__ */ e("span", { className: n.swatch, style: { "--tone": yn[i.tone] }, "aria-hidden": "true", children: /* @__PURE__ */ e(i.icon, {}) });
}
function En({ masked: i, children: s }) {
  const r = M(null);
  return /* @__PURE__ */ a(D.Root, { className: n.scroll, "data-masked": i || void 0, children: [
    /* @__PURE__ */ e(
      D.Viewport,
      {
        className: n.viewport,
        onScroll: (d) => r.current?.style.setProperty("--fade", String(Math.min(d.currentTarget.scrollTop / 24, 1))),
        children: /* @__PURE__ */ e(D.Content, { children: s })
      }
    ),
    /* @__PURE__ */ a("div", { ref: r, className: n.fade, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ e("div", {})
    ] }),
    /* @__PURE__ */ e(D.Scrollbar, { className: n.scrollbar, children: /* @__PURE__ */ e(D.Thumb, { className: n.thumb }) })
  ] });
}
function jn({
  workspaces: i,
  spaces: s,
  pages: r,
  workspacePages: d,
  projects: u,
  layout: b,
  defaultLayout: k = "rail-panel",
  onLayoutChange: w,
  defaultSpace: C,
  onSpaceChange: f,
  defaultPage: p,
  onPageChange: $,
  defaultOpenProjects: _ = [],
  onProjectCreate: m,
  colorScheme: P = "light",
  onColorSchemeChange: F,
  footer: U = !0,
  shortcuts: c = !0
}) {
  const T = ne(), [Te, ye] = g(k), G = b ?? Te, y = Le[G], [Ae, Ee] = g(C), [Be, xe] = g(p), [x, te] = g(u), [ae, le] = g(() => new Set(_)), [ie, Q] = g(() => /* @__PURE__ */ new Set()), [H, ce] = g({ workspace: !0, projects: !0 }), [Oe, K] = g(!1), [He, se] = g(!1), re = M(null), De = M(0), W = i[0], O = P === "dark", v = y.panel === "icons", de = (o) => {
    ye(o), w?.(o);
  }, A = () => {
    re.current = document.activeElement, se(!0);
  }, V = () => {
    y.toggle && de(y.toggle);
  }, E = (o) => {
    xe(o), $?.(o);
  }, me = (o) => {
    Ee(o), f?.(o);
  }, pe = () => F?.(O ? "light" : "dark"), ue = (o, t) => {
    const h = new Set(o);
    return h.delete(t) || h.add(t), h;
  }, _e = (o) => {
    const t = u[x.length % u.length] ?? { icon: Z, tone: "blue" }, h = { id: `${T}-new-${De.current++}`, label: o, icon: t.icon, tone: t.tone };
    te([...x, h]), E(h.id), m?.(o);
  };
  Ze(() => {
    if (!c) return;
    const o = (t) => {
      if (!oe(t) && !(t.defaultPrevented || t.altKey)) {
        if (Ke(t, "k")) {
          t.preventDefault(), A();
          return;
        }
        t.metaKey || t.ctrlKey || An(t.target) || (t.key === "/" ? (t.preventDefault(), A()) : t.key === "[" && Le[G].toggle && (t.preventDefault(), V()));
      }
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [c, G, w]);
  const he = [
    ...[...r, ...d].map((o) => ({
      key: o.id,
      group: "Go to",
      label: o.label,
      icon: /* @__PURE__ */ e(o.icon, {}),
      run: () => E(o.id)
    })),
    ...x.map((o) => ({
      key: o.id,
      group: "Projects",
      label: o.label,
      icon: /* @__PURE__ */ e(ee, { project: o }),
      run: () => E(o.id)
    })),
    { key: "theme", group: "Actions", label: `Switch to ${O ? "light" : "dark"} mode`, icon: O ? /* @__PURE__ */ e(ve, {}) : /* @__PURE__ */ e(ke, {}), run: pe }
  ];
  y.toggle && he.push({
    key: "panel",
    group: "Actions",
    label: v ? "Expand sidebar" : "Collapse sidebar",
    icon: /* @__PURE__ */ e(Ce, {}),
    kbd: "[",
    run: V
  });
  const j = (o) => Be === o ? "page" : void 0, be = (o) => /* @__PURE__ */ e("ul", { className: n.subList, children: o.map((t) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ a("button", { type: "button", className: n.subButton, "aria-current": j(t.id), onClick: () => E(t.id), children: [
    /* @__PURE__ */ e("span", { className: n.label, children: t.label }),
    t.count !== void 0 && /* @__PURE__ */ e("span", { className: n.count, children: t.count })
  ] }) }, t.id)) }), ge = (o) => {
    const t = ie.has(o.id), h = () => Q(ue(ie, o.id));
    return /* @__PURE__ */ a("li", { children: [
      /* @__PURE__ */ a("div", { className: n.row, children: [
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            className: n.rowButton,
            "aria-current": j(o.id),
            "aria-expanded": o.children ? t : void 0,
            onClick: o.children ? h : () => E(o.id),
            children: [
              /* @__PURE__ */ e(o.icon, {}),
              /* @__PURE__ */ e("span", { className: n.label, children: o.label })
            ]
          }
        ),
        o.count !== void 0 && /* @__PURE__ */ e("span", { className: n.trail, children: /* @__PURE__ */ e("span", { className: n.count, children: o.count }) }),
        o.add && /* @__PURE__ */ e("span", { className: n.trail, children: /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `New in ${o.label}`, onClick: A, children: /* @__PURE__ */ e(Se, {}) }) }),
        o.children && /* @__PURE__ */ e("span", { className: n.trail, children: /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `${t ? "Fold" : "Unfold"} ${o.label}`, onClick: h, children: /* @__PURE__ */ e(z, { className: n.chevron }) }) })
      ] }),
      o.children && t && be(o.children)
    ] }, o.id);
  }, Re = (o) => {
    const t = ae.has(o.id);
    return /* @__PURE__ */ a("li", { children: [
      /* @__PURE__ */ a("div", { className: n.row, children: [
        /* @__PURE__ */ a("button", { type: "button", className: n.rowButton, "aria-current": j(o.id), onClick: () => E(o.id), children: [
          /* @__PURE__ */ e(ee, { project: o }),
          /* @__PURE__ */ e("span", { className: n.label, children: o.label })
        ] }),
        o.children && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: `${n.mini} ${n.fold}`,
            "aria-expanded": t,
            "aria-label": `${t ? "Fold" : "Unfold"} ${o.label}`,
            onClick: () => le(ue(ae, o.id)),
            children: /* @__PURE__ */ e(z, { className: n.chevron })
          }
        )
      ] }),
      o.children && t && be(o.children)
    ] }, o.id);
  }, fe = (o, t, h, X, Ue) => /* @__PURE__ */ a("section", { className: n.section, "aria-labelledby": `${T}-${o}`, children: [
    /* @__PURE__ */ a("div", { className: n.sectionHead, children: [
      /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          className: n.sectionTitle,
          "aria-expanded": H[o],
          onClick: () => ce({ ...H, [o]: !H[o] }),
          children: [
            /* @__PURE__ */ e(z, {}),
            /* @__PURE__ */ e("span", { id: `${T}-${o}`, children: t })
          ]
        }
      ),
      /* @__PURE__ */ a("span", { className: n.sectionActions, children: [
        /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `${t} options`, children: /* @__PURE__ */ e(Ye, {}) }),
            entries: h,
            side: "bottom",
            align: "end",
            width: 160
          }
        ),
        /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `Add to ${t}`, onClick: X, children: /* @__PURE__ */ e(Se, {}) })
      ] })
    ] }),
    H[o] && /* @__PURE__ */ e("ul", { className: n.sectionList, children: Ue })
  ] }), Me = d.filter((o) => o.children).map((o) => o.id), Ie = /* @__PURE__ */ a(Y, { children: [
    /* @__PURE__ */ e("ul", { className: n.topList, children: r.map(ge) }),
    fe(
      "workspace",
      "Workspace",
      [
        { label: "Expand all", onSelect: () => Q(new Set(Me)) },
        { label: "Collapse all", onSelect: () => Q(/* @__PURE__ */ new Set()) }
      ],
      A,
      d.map(ge)
    ),
    fe(
      "projects",
      "Projects",
      [
        { label: "Sort A–Z", onSelect: () => te([...x].sort((o, t) => o.label.localeCompare(t.label))) },
        { label: "Fold all projects", onSelect: () => le(/* @__PURE__ */ new Set()) }
      ],
      () => {
        ce({ ...H, projects: !0 }), K(!0);
      },
      /* @__PURE__ */ a(Y, { children: [
        x.map(Re),
        Oe && /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "input",
          {
            autoFocus: !0,
            className: n.newProject,
            "aria-label": "New project name",
            placeholder: "Project name, then Enter",
            onKeyDown: (o) => {
              if (oe(o) || (o.key === "Escape" && K(!1), o.key !== "Enter")) return;
              const t = o.currentTarget.value.trim();
              K(!1), t && _e(t);
            },
            onBlur: () => K(!1)
          }
        ) })
      ] })
    )
  ] }), Ne = (o, t, h, X) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(S, { label: h, children: /* @__PURE__ */ e("button", { type: "button", className: n.iconItem, "aria-label": t, "aria-current": j(o), onClick: () => E(o), children: X }) }) }, o), we = (o) => Ne(o.id, o.label, o.count === void 0 ? o.label : `${o.label} · ${o.count}`, /* @__PURE__ */ e(o.icon, {})), Fe = /* @__PURE__ */ a(Y, { children: [
    /* @__PURE__ */ e("ul", { className: n.topList, children: r.map(we) }),
    /* @__PURE__ */ e("div", { className: n.divider, "aria-hidden": "true" }),
    /* @__PURE__ */ e("ul", { className: n.iconList, children: d.map(we) }),
    /* @__PURE__ */ e("div", { className: n.divider, "aria-hidden": "true" }),
    /* @__PURE__ */ e("ul", { className: n.iconList, children: x.map((o) => Ne(o.id, o.label, o.label, /* @__PURE__ */ e(ee, { project: o }))) })
  ] });
  return /* @__PURE__ */ a("aside", { className: `${I.theme} ${n.root}`, "aria-label": `${W} navigation`, children: [
    y.rail && /* @__PURE__ */ a("nav", { className: n.rail, "aria-label": "Spaces", children: [
      /* @__PURE__ */ e("div", { className: n.railTop, children: y.panel === "none" ? /* @__PURE__ */ e(S, { label: "Show panel", children: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": "Show panel", onClick: () => de("rail-panel"), children: /* @__PURE__ */ e(Z, {}) }) }) : /* @__PURE__ */ e(S, { label: W, children: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": "Workspace home", onClick: () => s[0] && me(s[0].id), children: /* @__PURE__ */ e(Z, {}) }) }) }),
      /* @__PURE__ */ e("ul", { className: n.railList, children: s.map((o) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(S, { label: o.command ? `${o.label} · ⌘K` : o.label, children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: n.railButton,
          "aria-label": o.label,
          "aria-current": !o.command && Ae === o.id ? "page" : void 0,
          onClick: o.command ? A : () => me(o.id),
          children: /* @__PURE__ */ e(o.icon, {})
        }
      ) }) }, o.id)) }),
      /* @__PURE__ */ a("div", { className: n.railFoot, children: [
        /* @__PURE__ */ e(S, { label: O ? "Light mode" : "Dark mode", children: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": `Switch to ${O ? "light" : "dark"} mode`, onClick: pe, children: O ? /* @__PURE__ */ e(ke, {}) : /* @__PURE__ */ e(ve, {}) }) }),
        /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": "Account", children: /* @__PURE__ */ e(Qe, {}) }),
            hint: "Account",
            entries: [{ label: "Profile" }, { label: "Notifications" }, "separator", { label: "Sign out" }],
            side: "right",
            align: "end",
            width: 176
          }
        ),
        /* @__PURE__ */ e(S, { label: "Preferences", children: /* @__PURE__ */ e("a", { href: "#preferences", className: n.railButton, "aria-label": "Preferences", children: /* @__PURE__ */ e(Ve, {}) }) }),
        /* @__PURE__ */ e("span", { className: n.railAvatar, "aria-hidden": "true" })
      ] })
    ] }),
    y.panel !== "none" && /* @__PURE__ */ a("div", { className: n.panel, "data-collapsed": v || void 0, children: [
      /* @__PURE__ */ a("div", { className: n.panelHead, children: [
        !v && /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ a("button", { type: "button", className: n.workspace, children: [
              /* @__PURE__ */ e("span", { className: n.avatar, "aria-hidden": "true" }),
              /* @__PURE__ */ e("span", { className: n.label, children: W }),
              /* @__PURE__ */ e(z, {})
            ] }),
            entries: [...i.map((o) => ({ label: o })), "separator", { label: "Create workspace" }],
            side: "bottom",
            align: "start",
            width: 208
          }
        ),
        /* @__PURE__ */ e(S, { label: `${v ? "Expand" : "Collapse"} sidebar · [`, children: /* @__PURE__ */ e("button", { type: "button", className: n.toggle, "aria-label": `${v ? "Expand" : "Collapse"} sidebar`, "aria-expanded": !v, onClick: V, children: /* @__PURE__ */ e(Ce, {}) }) })
      ] }),
      /* @__PURE__ */ e("div", { className: n.commandRow, children: v ? /* @__PURE__ */ e(S, { label: "Command · /", children: /* @__PURE__ */ e("button", { type: "button", className: `${n.iconItem} ${n.commandIcon}`, "aria-label": "Open command menu", onClick: A, children: /* @__PURE__ */ e($e, {}) }) }) : /* @__PURE__ */ a("button", { type: "button", className: n.command, onClick: A, children: [
        /* @__PURE__ */ e($e, {}),
        /* @__PURE__ */ e("span", { children: "Command" }),
        /* @__PURE__ */ e("kbd", { children: "/" })
      ] }) }),
      /* @__PURE__ */ e(En, { masked: !v && U, children: /* @__PURE__ */ e("div", { className: n.content, children: v ? Fe : Ie }) }),
      !v && U && /* @__PURE__ */ a("div", { className: n.footer, children: [
        /* @__PURE__ */ e(Ro, { workspace: W }),
        /* @__PURE__ */ a("a", { href: "#upgrade", className: n.upgrade, children: [
          /* @__PURE__ */ e(Xe, {}),
          "Upgrade Plan"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(Po, { open: He, onOpenChange: se, entries: he, onCreate: _e, opener: re })
  ] });
}
export {
  jn as AppSidebar
};
