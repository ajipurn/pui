import "./app-sidebar.css";
import "./pui-foundation.css";
import { jsx as e, jsxs as o, Fragment as Y } from "react/jsx-runtime";
import { ScrollArea as x } from "@base-ui/react/scroll-area";
import { FolderPlus as Me, Search as Fe, CornerDownLeft as Ue, Play as Ke, Sun as we, Moon as ve, Layers as Z, CircleUserRound as je, SlidersHorizontal as We, ChevronDown as U, PanelLeft as ke, Command as Ce, CircleArrowUp as Ve, Plus as $e, Ellipsis as ze, ChevronUp as Ge } from "lucide-react";
import { useState as u, useRef as K, useId as ae, useEffect as Le } from "react";
import { Dialog as _ } from "@base-ui/react/dialog";
import { Menu as y } from "@base-ui/react/menu";
import { Tooltip as O } from "@base-ui/react/tooltip";
/* empty css                               */
const Qe = "_positioner_a8bwq_2", Xe = "_tooltip_a8bwq_6", Ye = "_menu_a8bwq_7", Ze = "_dialog_a8bwq_8", Je = "_item_a8bwq_50", ea = "_separator_a8bwq_70", aa = "_backdrop_a8bwq_78", na = "_srOnly_a8bwq_109", ta = "_command_a8bwq_124", oa = "_search_a8bwq_131", la = "_input_a8bwq_147", ra = "_esc_a8bwq_159", sa = "_option_a8bwq_160", ca = "_list_a8bwq_172", ia = "_group_a8bwq_178", da = "_enter_a8bwq_208", pa = "_text_a8bwq_213", ua = "_tour_a8bwq_227", ma = "_tourHead_a8bwq_233", _a = "_tourTitle_a8bwq_240", ha = "_tourText_a8bwq_246", ba = "_steps_a8bwq_252", ga = "_step_a8bwq_252", Na = "_tourCta_a8bwq_276", r = {
  positioner: Qe,
  tooltip: Xe,
  menu: Ye,
  dialog: Ze,
  item: Je,
  separator: ea,
  backdrop: aa,
  srOnly: na,
  command: ta,
  search: oa,
  input: la,
  esc: ra,
  option: sa,
  list: ca,
  group: ia,
  enter: da,
  text: pa,
  tour: ua,
  tourHead: ma,
  tourTitle: _a,
  tourText: ha,
  steps: ba,
  step: ga,
  tourCta: Na
}, fa = "_theme_n8mua_6", D = {
  theme: fa
};
function wa({ open: s, onOpenChange: i, entries: c, onCreate: d, opener: m }) {
  const [P, $] = u(""), [v, N] = u(0), H = K(null), k = ae(), A = P.trim(), f = A ? [
    ...c.filter((l) => l.label.toLowerCase().includes(A.toLowerCase())),
    { key: "create", group: "Create", label: `Create project “${A}”`, icon: /* @__PURE__ */ e(Me, {}), run: () => d(A) }
  ] : [...c], h = Math.min(v, f.length - 1);
  Le(() => {
    document.getElementById(`${k}-${h}`)?.scrollIntoView({ block: "nearest" });
  }, [k, h]);
  const R = (l) => {
    i(!1), l.run();
  }, j = (l) => {
    if (l.key === "ArrowDown" || l.key === "ArrowUp") {
      l.preventDefault();
      const b = l.key === "ArrowDown" ? 1 : -1;
      N(Math.max(0, Math.min(f.length - 1, h + b)));
    } else l.key === "Enter" && f[h] && (l.preventDefault(), R(f[h]));
  };
  return /* @__PURE__ */ e(
    _.Root,
    {
      open: s,
      onOpenChange: i,
      onOpenChangeComplete: (l) => {
        l || ($(""), N(0));
      },
      children: /* @__PURE__ */ o(_.Portal, { children: [
        /* @__PURE__ */ e(_.Backdrop, { className: r.backdrop }),
        /* @__PURE__ */ o(
          _.Popup,
          {
            className: `${D.theme} ${r.dialog} ${r.command}`,
            initialFocus: H,
            finalFocus: () => {
              const l = m.current;
              return l instanceof HTMLElement && l.isConnected && l !== document.body ? l : !1;
            },
            children: [
              /* @__PURE__ */ e(_.Title, { className: r.srOnly, children: "Command menu" }),
              /* @__PURE__ */ o("div", { className: r.search, children: [
                /* @__PURE__ */ e(Fe, {}),
                /* @__PURE__ */ e(
                  "input",
                  {
                    ref: H,
                    className: r.input,
                    role: "combobox",
                    "aria-expanded": "true",
                    "aria-controls": `${k}-list`,
                    "aria-activedescendant": f.length ? `${k}-${h}` : void 0,
                    "aria-label": "Search commands",
                    placeholder: "Search or jump to…",
                    autoComplete: "off",
                    value: P,
                    onChange: (l) => {
                      $(l.target.value), N(0);
                    },
                    onKeyDown: j
                  }
                ),
                /* @__PURE__ */ e("kbd", { className: r.esc, children: "Esc" })
              ] }),
              /* @__PURE__ */ e("ul", { id: `${k}-list`, role: "listbox", "aria-label": "Commands", className: r.list, children: f.map((l, b) => /* @__PURE__ */ o("li", { role: "presentation", children: [
                l.group !== f[b - 1]?.group && /* @__PURE__ */ e("p", { className: r.group, children: l.group }),
                /* @__PURE__ */ o(
                  "div",
                  {
                    id: `${k}-${b}`,
                    role: "option",
                    "aria-selected": b === h,
                    className: r.option,
                    onMouseMove: () => N(b),
                    onClick: () => R(l),
                    children: [
                      l.icon,
                      /* @__PURE__ */ e("span", { className: r.text, children: l.label }),
                      l.kbd && /* @__PURE__ */ e("kbd", { children: l.kbd }),
                      b === h && /* @__PURE__ */ e(Ue, { className: r.enter })
                    ]
                  }
                )
              ] }, l.key)) })
            ]
          }
        )
      ] })
    }
  );
}
function w({ label: s, children: i }) {
  const c = ae();
  return /* @__PURE__ */ o(O.Root, { children: [
    /* @__PURE__ */ e(O.Trigger, { delay: 0, render: i, "aria-describedby": c }),
    /* @__PURE__ */ e("span", { id: c, hidden: !0, children: s }),
    /* @__PURE__ */ e(O.Portal, { children: /* @__PURE__ */ e(O.Positioner, { side: "right", sideOffset: 4, className: r.positioner, children: /* @__PURE__ */ e(O.Popup, { role: "tooltip", className: `${D.theme} ${r.tooltip}`, children: s }) }) })
  ] });
}
function J({ trigger: s, hint: i, entries: c, side: d, align: m, width: P }) {
  const $ = /* @__PURE__ */ e(y.Trigger, { render: s });
  return /* @__PURE__ */ o(y.Root, { children: [
    i ? /* @__PURE__ */ e(w, { label: i, children: $ }) : $,
    /* @__PURE__ */ e(y.Portal, { children: /* @__PURE__ */ e(y.Positioner, { side: d, align: m, sideOffset: 4, className: r.positioner, children: /* @__PURE__ */ e(y.Popup, { className: `${D.theme} ${r.menu}`, style: { width: P }, children: c.map(
      (v, N) => v === "separator" ? /* @__PURE__ */ e(y.Separator, { className: r.separator }, N) : /* @__PURE__ */ e(y.Item, { className: r.item, onClick: v.onSelect, children: v.label }, N)
    ) }) }) })
  ] });
}
const va = "_card_d53h7_2", ka = "_art_d53h7_12", Ca = "_side_d53h7_20", $a = "_main_d53h7_40", Sa = "_columns_d53h7_48", La = "_chart_d53h7_60", Ta = "_overlay_d53h7_67", ya = "_play_d53h7_75", C = {
  card: va,
  art: ka,
  side: Ca,
  main: $a,
  columns: Sa,
  chart: La,
  overlay: Ta,
  play: ya
}, Pa = ["Unlimited projects and views", "Reports with live dashboards", "Automations for recurring tasks", "Priority support"];
function Aa({ workspace: s }) {
  const [i, c] = u(!1);
  return /* @__PURE__ */ o(_.Root, { open: i, onOpenChange: c, children: [
    /* @__PURE__ */ o("button", { type: "button", className: C.card, "aria-label": "Watch the product tour", onClick: () => c(!0), children: [
      /* @__PURE__ */ o("span", { className: C.art, "aria-hidden": "true", children: [
        /* @__PURE__ */ e("span", { className: C.side, children: Array.from({ length: 7 }, (d, m) => /* @__PURE__ */ e("span", {}, m)) }),
        /* @__PURE__ */ o("span", { className: C.main, children: [
          /* @__PURE__ */ o("span", { className: C.columns, children: [
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {}),
            /* @__PURE__ */ e("span", {})
          ] }),
          /* @__PURE__ */ o("svg", { viewBox: "0 0 100 40", preserveAspectRatio: "none", className: C.chart, children: [
            /* @__PURE__ */ e(
              "path",
              {
                d: "M0 30 C10 24 15 32 25 22 S40 26 50 18 S65 24 75 12 S90 16 100 6",
                fill: "none",
                stroke: "var(--tone-orange)",
                strokeWidth: "1.2",
                vectorEffect: "non-scaling-stroke"
              }
            ),
            /* @__PURE__ */ e(
              "path",
              {
                d: "M0 34 C12 30 18 33 28 28 S44 30 54 24 S70 28 80 20 S92 22 100 16",
                fill: "none",
                stroke: "var(--tone-violet)",
                strokeWidth: "1.2",
                vectorEffect: "non-scaling-stroke",
                opacity: "0.7"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("span", { className: C.overlay, children: /* @__PURE__ */ e("span", { className: C.play, children: /* @__PURE__ */ e(Ke, { fill: "currentColor" }) }) })
    ] }),
    /* @__PURE__ */ o(_.Portal, { children: [
      /* @__PURE__ */ e(_.Backdrop, { className: r.backdrop }),
      /* @__PURE__ */ o(_.Popup, { className: `${D.theme} ${r.dialog} ${r.tour}`, children: [
        /* @__PURE__ */ o("div", { className: r.tourHead, children: [
          /* @__PURE__ */ o(_.Title, { className: r.tourTitle, children: [
            "A two-minute tour of ",
            s
          ] }),
          /* @__PURE__ */ e(_.Description, { className: r.tourText, children: "What upgrading adds to your workspace." })
        ] }),
        /* @__PURE__ */ e("ol", { className: r.steps, children: Pa.map((d, m) => /* @__PURE__ */ o("li", { children: [
          /* @__PURE__ */ e("span", { className: r.step, children: m + 1 }),
          d
        ] }, d)) }),
        /* @__PURE__ */ e("a", { href: "#upgrade", className: r.tourCta, children: "Upgrade Plan" })
      ] })
    ] })
  ] });
}
const Ea = "_root_13rp0_2", qa = "_rail_13rp0_23", Ba = "_railTop_13rp0_33", xa = "_panelHead_13rp0_34", Oa = "_railList_13rp0_44", Da = "_railFoot_13rp0_52", Ha = "_railButton_13rp0_61", Ra = "_railAvatar_13rp0_90", Ia = "_panel_13rp0_34", Ma = "_workspace_13rp0_117", Fa = "_avatar_13rp0_141", Ua = "_label_13rp0_149", Ka = "_toggle_13rp0_155", ja = "_commandRow_13rp0_174", Wa = "_command_13rp0_174", Va = "_scroll_13rp0_216", za = "_viewport_13rp0_226", Ga = "_fade_13rp0_233", Qa = "_scrollbar_13rp0_267", Xa = "_thumb_13rp0_283", Ya = "_content_13rp0_290", Za = "_topList_13rp0_296", Ja = "_divider_13rp0_303", en = "_iconList_13rp0_310", an = "_section_13rp0_328", nn = "_sectionHead_13rp0_333", tn = "_sectionTitle_13rp0_341", on = "_sectionActions_13rp0_364", ln = "_sectionList_13rp0_370", rn = "_row_13rp0_377", sn = "_rowButton_13rp0_383", cn = "_subButton_13rp0_384", dn = "_project_13rp0_409", pn = "_current_13rp0_415", un = "_trail_13rp0_422", mn = "_count_13rp0_429", _n = "_mini_13rp0_437", hn = "_chevron_13rp0_456", bn = "_fold_13rp0_464", gn = "_subList_13rp0_474", Nn = "_swatch_13rp0_492", fn = "_newProject_13rp0_508", wn = "_iconItem_13rp0_533", vn = "_commandIcon_13rp0_554", kn = "_footer_13rp0_560", Cn = "_upgrade_13rp0_566", n = {
  root: Ea,
  rail: qa,
  railTop: Ba,
  panelHead: xa,
  railList: Oa,
  railFoot: Da,
  railButton: Ha,
  railAvatar: Ra,
  panel: Ia,
  workspace: Ma,
  avatar: Fa,
  label: Ua,
  toggle: Ka,
  commandRow: ja,
  command: Wa,
  scroll: Va,
  viewport: za,
  fade: Ga,
  scrollbar: Qa,
  thumb: Xa,
  content: Ya,
  topList: Za,
  divider: Ja,
  iconList: en,
  section: an,
  sectionHead: nn,
  sectionTitle: tn,
  sectionActions: on,
  sectionList: ln,
  row: rn,
  rowButton: sn,
  subButton: cn,
  project: dn,
  current: pn,
  trail: un,
  count: mn,
  mini: _n,
  chevron: hn,
  fold: bn,
  subList: gn,
  swatch: Nn,
  newProject: fn,
  iconItem: wn,
  commandIcon: vn,
  footer: kn,
  upgrade: Cn
}, Se = {
  "rail-panel": { rail: !0, panel: "full", toggle: "rail-icons" },
  panel: { rail: !1, panel: "full", toggle: "icons" },
  "rail-icons": { rail: !0, panel: "icons", toggle: "rail-panel" },
  rail: { rail: !0, panel: "none" },
  icons: { rail: !1, panel: "icons", toggle: "panel" }
}, $n = {
  blue: "var(--tone-blue)",
  purple: "var(--tone-purple)",
  green: "var(--tone-green)",
  cyan: "var(--tone-cyan)",
  orange: "var(--tone-orange)",
  pink: "var(--tone-pink)"
}, Sn = (s) => s instanceof HTMLElement && (s.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(s.tagName));
function ee({ project: s }) {
  return /* @__PURE__ */ e("span", { className: n.swatch, style: { background: $n[s.tone] }, "aria-hidden": "true", children: /* @__PURE__ */ e(s.icon, {}) });
}
function Ln({ masked: s, children: i }) {
  const c = K(null);
  return /* @__PURE__ */ o(x.Root, { className: n.scroll, "data-masked": s || void 0, children: [
    /* @__PURE__ */ e(
      x.Viewport,
      {
        className: n.viewport,
        onScroll: (d) => c.current?.style.setProperty("--fade", String(Math.min(d.currentTarget.scrollTop / 24, 1))),
        children: /* @__PURE__ */ e(x.Content, { children: i })
      }
    ),
    /* @__PURE__ */ o("div", { ref: c, className: n.fade, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ e("div", {}),
      /* @__PURE__ */ e("div", {})
    ] }),
    /* @__PURE__ */ e(x.Scrollbar, { className: n.scrollbar, children: /* @__PURE__ */ e(x.Thumb, { className: n.thumb }) })
  ] });
}
function On({
  workspaces: s,
  spaces: i,
  pages: c,
  workspacePages: d,
  projects: m,
  layout: P,
  defaultLayout: $ = "rail-panel",
  onLayoutChange: v,
  defaultSpace: N,
  onSpaceChange: H,
  defaultPage: k,
  onPageChange: A,
  defaultOpenProjects: f = [],
  onProjectCreate: h,
  colorScheme: R = "light",
  onColorSchemeChange: j,
  footer: l = !0,
  shortcuts: b = !0
}) {
  const W = ae(), [Te, ye] = u($), V = P ?? Te, S = Se[V], [Pe, Ae] = u(N), [z, Ee] = u(k), [E, ne] = u(m), [te, oe] = u(() => new Set(f)), [le, G] = u(() => /* @__PURE__ */ new Set()), [B, re] = u({ workspace: !0, projects: !0 }), [qe, I] = u(!1), [Be, se] = u(!1), ce = K(null), xe = K(0), M = s[0], q = R === "dark", g = S.panel === "icons", ie = (a) => {
    ye(a), v?.(a);
  }, L = () => {
    ce.current = document.activeElement, se(!0);
  }, Q = () => {
    S.toggle && ie(S.toggle);
  }, T = (a) => {
    Ee(a), A?.(a);
  }, de = (a) => {
    Ae(a), H?.(a);
  }, pe = () => j?.(q ? "light" : "dark"), ue = (a, t) => {
    const p = new Set(a);
    return p.delete(t) || p.add(t), p;
  }, me = (a) => {
    const t = m[E.length % m.length] ?? { icon: Z, tone: "blue" }, p = { id: `${W}-new-${xe.current++}`, label: a, icon: t.icon, tone: t.tone };
    ne([...E, p]), T(p.id), h?.(a);
  };
  Le(() => {
    if (!b) return;
    const a = (t) => {
      if (!(t.defaultPrevented || t.altKey)) {
        if ((t.metaKey || t.ctrlKey) && t.key.toLowerCase() === "k") {
          t.preventDefault(), L();
          return;
        }
        t.metaKey || t.ctrlKey || Sn(t.target) || (t.key === "/" ? (t.preventDefault(), L()) : t.key === "[" && Se[V].toggle && (t.preventDefault(), Q()));
      }
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [b, V, v]);
  const _e = [
    ...[...c, ...d].map((a) => ({
      key: a.id,
      group: "Go to",
      label: a.label,
      icon: /* @__PURE__ */ e(a.icon, {}),
      run: () => T(a.id)
    })),
    ...E.map((a) => ({
      key: a.id,
      group: "Projects",
      label: a.label,
      icon: /* @__PURE__ */ e(ee, { project: a }),
      run: () => T(a.id)
    })),
    { key: "theme", group: "Actions", label: `Switch to ${q ? "light" : "dark"} mode`, icon: q ? /* @__PURE__ */ e(we, {}) : /* @__PURE__ */ e(ve, {}), run: pe }
  ];
  S.toggle && _e.push({
    key: "panel",
    group: "Actions",
    label: g ? "Expand sidebar" : "Collapse sidebar",
    icon: /* @__PURE__ */ e(ke, {}),
    kbd: "[",
    run: Q
  });
  const F = (a) => z === a ? "page" : void 0, he = (a) => /* @__PURE__ */ e("ul", { className: n.subList, children: a.map((t) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o("button", { type: "button", className: n.subButton, "aria-current": F(t.id), onClick: () => T(t.id), children: [
    /* @__PURE__ */ e("span", { className: n.label, children: t.label }),
    t.count !== void 0 && /* @__PURE__ */ e("span", { className: n.count, children: t.count })
  ] }) }, t.id)) }), be = (a) => {
    const t = le.has(a.id), p = () => G(ue(le, a.id));
    return /* @__PURE__ */ o("li", { children: [
      /* @__PURE__ */ o("div", { className: `${n.row} ${z === a.id ? n.current : ""}`, children: [
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: n.rowButton,
            "aria-current": F(a.id),
            "aria-expanded": a.children ? t : void 0,
            onClick: a.children ? p : () => T(a.id),
            children: [
              /* @__PURE__ */ e(a.icon, {}),
              /* @__PURE__ */ e("span", { className: n.label, children: a.label })
            ]
          }
        ),
        a.count !== void 0 && /* @__PURE__ */ e("span", { className: n.trail, children: /* @__PURE__ */ e("span", { className: n.count, children: a.count }) }),
        a.add && /* @__PURE__ */ e("span", { className: n.trail, children: /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `New in ${a.label}`, onClick: L, children: /* @__PURE__ */ e($e, {}) }) }),
        a.children && /* @__PURE__ */ e("span", { className: n.trail, children: /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `${t ? "Fold" : "Unfold"} ${a.label}`, onClick: p, children: /* @__PURE__ */ e(U, { className: n.chevron }) }) })
      ] }),
      a.children && t && he(a.children)
    ] }, a.id);
  }, Oe = (a) => {
    const t = te.has(a.id);
    return /* @__PURE__ */ o("li", { children: [
      /* @__PURE__ */ o("div", { className: `${n.row} ${z === a.id ? n.current : ""}`, children: [
        /* @__PURE__ */ o("button", { type: "button", className: `${n.rowButton} ${n.project}`, "aria-current": F(a.id), onClick: () => T(a.id), children: [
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
            onClick: () => oe(ue(te, a.id)),
            children: t ? /* @__PURE__ */ e(Ge, {}) : /* @__PURE__ */ e(U, {})
          }
        )
      ] }),
      a.children && t && he(a.children)
    ] }, a.id);
  }, ge = (a, t, p, X, Ie) => /* @__PURE__ */ o("section", { className: n.section, "aria-labelledby": `${W}-${a}`, children: [
    /* @__PURE__ */ o("div", { className: n.sectionHead, children: [
      /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          className: n.sectionTitle,
          "aria-expanded": B[a],
          onClick: () => re({ ...B, [a]: !B[a] }),
          children: [
            /* @__PURE__ */ e(U, {}),
            /* @__PURE__ */ e("span", { id: `${W}-${a}`, children: t })
          ]
        }
      ),
      /* @__PURE__ */ o("span", { className: n.sectionActions, children: [
        /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `${t} options`, children: /* @__PURE__ */ e(ze, {}) }),
            entries: p,
            side: "bottom",
            align: "end",
            width: 160
          }
        ),
        /* @__PURE__ */ e("button", { type: "button", className: n.mini, "aria-label": `Add to ${t}`, onClick: X, children: /* @__PURE__ */ e($e, {}) })
      ] })
    ] }),
    B[a] && /* @__PURE__ */ e("ul", { className: n.sectionList, children: Ie })
  ] }), De = d.filter((a) => a.children).map((a) => a.id), He = /* @__PURE__ */ o(Y, { children: [
    /* @__PURE__ */ e("ul", { className: n.topList, children: c.map(be) }),
    /* @__PURE__ */ e("div", { className: n.divider, "aria-hidden": "true" }),
    ge(
      "workspace",
      "Workspace",
      [
        { label: "Expand all", onSelect: () => G(new Set(De)) },
        { label: "Collapse all", onSelect: () => G(/* @__PURE__ */ new Set()) }
      ],
      L,
      d.map(be)
    ),
    /* @__PURE__ */ e("div", { className: n.divider, "aria-hidden": "true" }),
    ge(
      "projects",
      "Projects",
      [
        { label: "Sort A–Z", onSelect: () => ne([...E].sort((a, t) => a.label.localeCompare(t.label))) },
        { label: "Fold all projects", onSelect: () => oe(/* @__PURE__ */ new Set()) }
      ],
      () => {
        re({ ...B, projects: !0 }), I(!0);
      },
      /* @__PURE__ */ o(Y, { children: [
        E.map(Oe),
        qe && /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "input",
          {
            autoFocus: !0,
            className: n.newProject,
            "aria-label": "New project name",
            placeholder: "Project name, then Enter",
            onKeyDown: (a) => {
              if (a.key === "Escape" && I(!1), a.key !== "Enter") return;
              const t = a.currentTarget.value.trim();
              I(!1), t && me(t);
            },
            onBlur: () => I(!1)
          }
        ) })
      ] })
    )
  ] }), Ne = (a, t, p, X) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(w, { label: p, children: /* @__PURE__ */ e("button", { type: "button", className: n.iconItem, "aria-label": t, "aria-current": F(a), onClick: () => T(a), children: X }) }) }, a), fe = (a) => Ne(a.id, a.label, a.count === void 0 ? a.label : `${a.label} · ${a.count}`, /* @__PURE__ */ e(a.icon, {})), Re = /* @__PURE__ */ o(Y, { children: [
    /* @__PURE__ */ e("ul", { className: n.topList, children: c.map(fe) }),
    /* @__PURE__ */ e("div", { className: n.divider, "aria-hidden": "true" }),
    /* @__PURE__ */ e("ul", { className: n.iconList, children: d.map(fe) }),
    /* @__PURE__ */ e("div", { className: n.divider, "aria-hidden": "true" }),
    /* @__PURE__ */ e("ul", { className: n.iconList, children: E.map((a) => Ne(a.id, a.label, a.label, /* @__PURE__ */ e(ee, { project: a }))) })
  ] });
  return /* @__PURE__ */ o("aside", { className: `${D.theme} ${n.root}`, "aria-label": `${M} navigation`, children: [
    S.rail && /* @__PURE__ */ o("nav", { className: n.rail, "aria-label": "Spaces", children: [
      /* @__PURE__ */ e("div", { className: n.railTop, children: S.panel === "none" ? /* @__PURE__ */ e(w, { label: "Show panel", children: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": "Show panel", onClick: () => ie("rail-panel"), children: /* @__PURE__ */ e(Z, {}) }) }) : /* @__PURE__ */ e(w, { label: M, children: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": "Workspace home", onClick: () => i[0] && de(i[0].id), children: /* @__PURE__ */ e(Z, {}) }) }) }),
      /* @__PURE__ */ e("ul", { className: n.railList, children: i.map((a) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(w, { label: a.command ? `${a.label} · ⌘K` : a.label, children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: n.railButton,
          "aria-label": a.label,
          "aria-current": !a.command && Pe === a.id ? "page" : void 0,
          onClick: a.command ? L : () => de(a.id),
          children: /* @__PURE__ */ e(a.icon, {})
        }
      ) }) }, a.id)) }),
      /* @__PURE__ */ o("div", { className: n.railFoot, children: [
        /* @__PURE__ */ e(w, { label: q ? "Light mode" : "Dark mode", children: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": `Switch to ${q ? "light" : "dark"} mode`, onClick: pe, children: q ? /* @__PURE__ */ e(ve, {}) : /* @__PURE__ */ e(we, {}) }) }),
        /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ e("button", { type: "button", className: n.railButton, "aria-label": "Account", children: /* @__PURE__ */ e(je, {}) }),
            hint: "Account",
            entries: [{ label: "Profile" }, { label: "Notifications" }, "separator", { label: "Sign out" }],
            side: "right",
            align: "end",
            width: 176
          }
        ),
        /* @__PURE__ */ e(w, { label: "Preferences", children: /* @__PURE__ */ e("a", { href: "#preferences", className: n.railButton, "aria-label": "Preferences", children: /* @__PURE__ */ e(We, {}) }) }),
        /* @__PURE__ */ e("span", { className: n.railAvatar, "aria-hidden": "true" })
      ] })
    ] }),
    S.panel !== "none" && /* @__PURE__ */ o("div", { className: n.panel, "data-collapsed": g || void 0, children: [
      /* @__PURE__ */ o("div", { className: n.panelHead, children: [
        !g && /* @__PURE__ */ e(
          J,
          {
            trigger: /* @__PURE__ */ o("button", { type: "button", className: n.workspace, children: [
              /* @__PURE__ */ e("span", { className: n.avatar, "aria-hidden": "true" }),
              /* @__PURE__ */ e("span", { className: n.label, children: M }),
              /* @__PURE__ */ e(U, {})
            ] }),
            entries: [...s.map((a) => ({ label: a })), "separator", { label: "Create workspace" }],
            side: "bottom",
            align: "start",
            width: 208
          }
        ),
        /* @__PURE__ */ e(w, { label: `${g ? "Expand" : "Collapse"} sidebar · [`, children: /* @__PURE__ */ e("button", { type: "button", className: n.toggle, "aria-label": `${g ? "Expand" : "Collapse"} sidebar`, "aria-expanded": !g, onClick: Q, children: /* @__PURE__ */ e(ke, {}) }) })
      ] }),
      /* @__PURE__ */ e("div", { className: n.commandRow, children: g ? /* @__PURE__ */ e(w, { label: "Command · /", children: /* @__PURE__ */ e("button", { type: "button", className: `${n.iconItem} ${n.commandIcon}`, "aria-label": "Open command menu", onClick: L, children: /* @__PURE__ */ e(Ce, {}) }) }) : /* @__PURE__ */ o("button", { type: "button", className: n.command, onClick: L, children: [
        /* @__PURE__ */ e(Ce, {}),
        /* @__PURE__ */ e("span", { children: "Command" }),
        /* @__PURE__ */ e("kbd", { children: "/" })
      ] }) }),
      /* @__PURE__ */ e(Ln, { masked: !g && l, children: /* @__PURE__ */ e("div", { className: n.content, children: g ? Re : He }) }),
      !g && l && /* @__PURE__ */ o("div", { className: n.footer, children: [
        /* @__PURE__ */ e(Aa, { workspace: M }),
        /* @__PURE__ */ o("a", { href: "#upgrade", className: n.upgrade, children: [
          /* @__PURE__ */ e(Ve, {}),
          "Upgrade Plan"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(wa, { open: Be, onOpenChange: se, entries: _e, onCreate: me, opener: ce })
  ] });
}
export {
  On as AppSidebar
};
