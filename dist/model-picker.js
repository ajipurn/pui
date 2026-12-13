import "./model-picker.css";
import "./pui-foundation.css";
import { jsxs as i, jsx as a, Fragment as U } from "react/jsx-runtime";
import { useMemo as T, useState as S, useRef as K, useEffect as Be, useLayoutEffect as Fe } from "react";
import { buttonClass as Re } from "./button.js";
import { DropdownMenu as ze } from "./dropdown-menu.js";
import { S as Ye, T as De } from "./chunks/spring-D7E6BJgv.js";
import { u as He } from "./chunks/use-reduced-motion-D6botKIT.js";
import { c as Pe } from "./chunks/control.module-Cw6XsFy9.js";
import { S as Ue } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
function k({ className: t, children: c }) {
  return /* @__PURE__ */ a("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: t, "aria-hidden": "true", children: c });
}
const Ke = ({ className: t }) => /* @__PURE__ */ a(k, { className: t, children: /* @__PURE__ */ a("path", { d: "M20 6 9 17l-5-5" }) }), Qe = ({ className: t }) => /* @__PURE__ */ a(k, { className: t, children: /* @__PURE__ */ a("path", { d: "m6 9 6 6 6-6" }) }), We = ({ className: t }) => /* @__PURE__ */ i(k, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "m12 14 4-4" }),
  /* @__PURE__ */ a("path", { d: "M3.34 19a10 10 0 1 1 17.32 0" })
] }), qe = ({ className: t }) => /* @__PURE__ */ i(k, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }),
  /* @__PURE__ */ a("path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }),
  /* @__PURE__ */ a("path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" })
] }), ue = ({ className: t }) => /* @__PURE__ */ i(k, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }),
  /* @__PURE__ */ a("path", { d: "m3.3 7 8.7 5 8.7-5" }),
  /* @__PURE__ */ a("path", { d: "M12 22V12" })
] }), Ge = ({ className: t }) => /* @__PURE__ */ i(k, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "M5 12h14" }),
  /* @__PURE__ */ a("path", { d: "M12 5v14" })
] }), Xe = { omega: 23.5, zeta: 0.94 }, Q = "cubic-bezier(0.22, 1, 0.36, 1)", W = ["low", "medium", "high", "xhigh", "max"], b = {
  low: { label: "Low", short: "Low", blurb: "Quickest answers" },
  medium: { label: "Medium", short: "Med", blurb: "Balanced speed and depth" },
  high: { label: "High", short: "High", blurb: "Thinks longer" },
  xhigh: { label: "Extra high", short: "XHigh", blurb: "Thinks much longer" },
  max: { label: "Max", short: "Max", blurb: "Deepest thinking, slowest" }
};
function I({ id: t, children: c, as: m = "span", className: f, from: p, reduced: A }) {
  return /* @__PURE__ */ a(
    Ue,
    {
      swapKey: t,
      bare: !0,
      as: m,
      itemClassName: f,
      reduced: A,
      onEnter: (l) => {
        l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: Q }), l.animate([{ transform: p }, { transform: "none" }], { duration: 180, easing: Q });
      },
      onExit: (l) => {
        const B = getComputedStyle(l).opacity;
        for (const E of l.getAnimations()) E.cancel();
        l.animate([{ opacity: B }, { opacity: 0 }], { duration: 100, easing: Q, fill: "forwards" });
      },
      children: c
    }
  );
}
const Ze = "_root_vfi4j_2", Je = "_stage_vfi4j_26", et = "_trigger_vfi4j_38", tt = "_triggerMark_vfi4j_85", at = "_triggerMarkLayer_vfi4j_93", nt = "_mark_vfi4j_98", rt = "_triggerText_vfi4j_104", ot = "_triggerInner_vfi4j_111", st = "_measure_vfi4j_126", it = "_triggerName_vfi4j_135", ct = "_placeholder_vfi4j_142", lt = "_triggerEffort_vfi4j_147", dt = "_chevron_vfi4j_152", mt = "_summary_vfi4j_167", ft = "_descriptionSlot_vfi4j_175", ut = "_description_vfi4j_175", pt = "_facts_vfi4j_192", ht = "_fact_vfi4j_192", gt = "_swap_vfi4j_250", _t = "_note_vfi4j_263", vt = "_changeSlot_vfi4j_270", bt = "_change_vfi4j_270", kt = "_inline_vfi4j_342", yt = "_srOnly_vfi4j_376", Mt = "_menuMark_vfi4j_388", Nt = "_compactMark_vfi4j_395", xt = "_menuIcon_vfi4j_396", wt = "_menuValue_vfi4j_403", o = {
  root: Ze,
  stage: Je,
  trigger: et,
  triggerMark: tt,
  triggerMarkLayer: at,
  mark: nt,
  triggerText: rt,
  triggerInner: ot,
  measure: st,
  triggerName: it,
  placeholder: ct,
  triggerEffort: lt,
  chevron: dt,
  summary: mt,
  descriptionSlot: ft,
  description: ut,
  facts: pt,
  fact: ht,
  swap: gt,
  note: _t,
  changeSlot: vt,
  change: bt,
  inline: kt,
  srOnly: yt,
  menuMark: Mt,
  compactMark: Nt,
  menuIcon: xt,
  menuValue: wt
}, V = (...t) => t.filter(Boolean).join(" "), q = (t) => b[t].label.toLowerCase(), pe = (t) => String(Math.round(t * 10) / 10), jt = (t) => t >= 1e6 ? `${pe(t / 1e6)}M tokens` : `${pe(t / 1e3)}K tokens`, he = (t) => t === void 0 ? "Unpriced" : `$${t.toFixed(2)}`, ge = (t) => ({ id: t, name: t, provider: "", blurb: "Custom model" });
function _e(t, c) {
  if (c.includes(t)) return t;
  const m = W.indexOf(t);
  return c.reduce((f, p) => Math.abs(W.indexOf(p) - m) < Math.abs(W.indexOf(f) - m) ? p : f, c[0]);
}
function At({
  models: t,
  providers: c,
  featured: m,
  value: f,
  defaultValue: p,
  onValueChange: A,
  effort: l,
  defaultEffort: B,
  onEffortChange: E,
  open: ve,
  defaultOpen: be = !1,
  onOpenChange: ke,
  showSummary: ye = !0,
  note: G = "Prices per million tokens",
  searchable: Me = !1,
  allowCustom: $ = !1,
  layout: O = "showcase",
  size: Ne,
  label: xe = "Model",
  placeholder: we = "Choose a model",
  id: je,
  "aria-labelledby": Se,
  "aria-describedby": Ie,
  disabled: X,
  className: Ee
}) {
  const u = He(), h = T(() => new Map(t.map((e) => [e.id, e])), [t]), F = T(() => new Map(c.map((e) => [e.id, e])), [c]), g = T(() => (m ?? t.slice(0, 4).map((n) => n.id)).map((n) => h.get(n)).filter((n) => !!n), [m, t, h]), Z = T(() => {
    const e = new Set(g.map((n) => n.id));
    return c.map((n) => ({ provider: n, models: t.filter((s) => s.provider === n.id && !e.has(s.id)) })).filter((n) => n.models.length);
  }, [c, t, g]), [$e, Oe] = S(() => p ?? g[0]?.id ?? t[0].id), R = f ?? $e, r = R === "" ? void 0 : h.get(R) ?? ($ ? ge(R) : t[0]), J = !!r && !h.has(r.id), Ce = t.some((e) => e.effort), [ee, te] = S(""), [Le, ae] = S(() => B ?? r?.effort?.default ?? "medium"), z = l ?? Le, d = r?.effort ? _e(z, r.effort.levels) : void 0, [Te, Ve] = S(""), [_, ne] = S(null), re = K(null), oe = K(null), se = (e, n) => {
    Ve(e), ne((s) => ({ n: (s?.n ?? 0) + 1, text: n }));
  };
  Be(() => {
    if (!_) return;
    const e = setTimeout(() => ne(null), 2600);
    return () => clearTimeout(e);
  }, [_]);
  const C = (e) => {
    const n = h.get(e) ?? ($ && e ? ge(e) : void 0);
    if (!n || n.id === r?.id) return;
    f === void 0 && Oe(n.id), A?.(n.id, n);
    let s;
    n.effort && (s = _e(z, n.effort.levels), s !== z && (l === void 0 && ae(s), E?.(s))), se(`Now using ${n.name}${s ? `, ${q(s)} effort` : ""}`, r ? `Switched from ${r.name}` : `Picked ${n.name}`);
  }, Ae = (e) => {
    e === d || !r || (l === void 0 && ae(e), E?.(e), se(`${r.name}, ${q(e)} effort`, `Effort set to ${q(e)}`));
  }, ie = K(u);
  ie.current = u, Fe(() => {
    const e = re.current, n = oe.current, s = new Ye(0, { ...Xe, eps: 0.05 });
    let x = !1;
    const w = () => {
      e.style.width = `${s.x}px`;
    }, P = new De((j) => (s.step(j), w(), !s.resting)), fe = new ResizeObserver(() => {
      const j = Math.ceil(n.getBoundingClientRect().width);
      !x || ie.current ? (x = !0, P.stop(), s.snap(j), w()) : j !== s.target && (s.target = j, P.kick());
    });
    return fe.observe(n), () => {
      fe.disconnect(), P.stop();
    };
  }, []);
  const L = (e, n) => {
    const s = F.get(e.provider), x = e.mark ?? s?.mark, w = e.color ?? (e.mark ? void 0 : s?.color);
    return x ? /* @__PURE__ */ a(x, { className: n, style: w ? { color: w } : void 0 }) : /* @__PURE__ */ a(ue, { className: n });
  }, ce = !r || J || g.some((e) => e.id === r.id) ? void 0 : r.name, y = [
    {
      type: "radio",
      value: r?.id ?? "",
      onValueChange: C,
      options: [...g, ...r && J ? [r] : []].map((e) => ({ value: e.id, label: e.name, description: e.blurb, icon: L(e, o.menuMark) }))
    }
  ];
  if (r?.effort && d) {
    const { levels: e, default: n } = r.effort;
    y.push({
      type: "submenu",
      label: "Effort",
      icon: /* @__PURE__ */ a(We, { className: o.menuIcon }),
      accessory: b[d].label,
      items: [
        {
          type: "radio",
          value: d,
          onValueChange: (s) => Ae(s),
          options: e.map((s) => ({
            value: s,
            label: b[s].label,
            description: b[s].blurb,
            accessory: s === n ? "Default" : void 0
          }))
        }
      ]
    });
  }
  Z.length && y.push({
    type: "submenu",
    label: "More models",
    icon: /* @__PURE__ */ a(qe, { className: o.menuIcon }),
    accessory: ce && /* @__PURE__ */ a("span", { className: o.menuValue, children: ce }),
    items: Z.map((e) => ({
      type: "radio",
      label: e.provider.name,
      value: r?.id ?? "",
      onValueChange: C,
      options: e.models.map((n) => ({ value: n.id, label: n.name, icon: L(n, o.compactMark), accessory: n.tag }))
    }))
  }), g.length && y[1] && (y[1].separatorBefore = !0);
  const M = ee.trim(), Y = M.toLowerCase(), le = Y ? t.filter((e) => [e.name, e.id, F.get(e.provider)?.name ?? ""].some((n) => n.toLowerCase().includes(Y))) : [], N = [];
  le.length && N.push({
    type: "radio",
    value: r?.id ?? "",
    onValueChange: C,
    options: le.map((e) => ({
      value: e.id,
      label: e.name,
      description: F.get(e.provider)?.name,
      icon: L(e, o.compactMark),
      accessory: e.tag
    }))
  }), $ && M && !h.has(M) && N.push({
    label: `Use "${M}"`,
    description: "A model id the list doesn't have",
    icon: /* @__PURE__ */ a(Ge, { className: o.menuIcon }),
    onSelect: () => C(M),
    separatorBefore: !0
  }), N.length || N.push({ type: "label", label: "No models match" });
  const v = O === "inline", D = Ne ?? (v ? "sm" : "md"), de = `${r?.id ?? ""}|${d ?? ""}`, me = r ? /* @__PURE__ */ i(U, { children: [
    /* @__PURE__ */ a("span", { className: o.triggerName, children: v ? r.shortName ?? r.name : r.name }),
    d && /* @__PURE__ */ i(U, { children: [
      " ",
      /* @__PURE__ */ a("span", { className: o.triggerEffort, children: b[d][v ? "short" : "label"] })
    ] })
  ] }) : /* @__PURE__ */ a("span", { className: V(o.triggerName, o.placeholder), children: we }), H = r ? [
    ["Context", r.context === void 0 ? "Unknown" : jt(r.context)],
    ["Input", he(r.price?.input)],
    ["Output", he(r.price?.output)]
  ] : [];
  return r && Ce && H.push(["Effort", d ? b[d].label : "Fixed"]), /* @__PURE__ */ i("div", { className: V(o.root, Ee), "data-layout": O, children: [
    /* @__PURE__ */ i("div", { className: o.stage, children: [
      /* @__PURE__ */ a(
        ze,
        {
          items: Y ? N : y,
          search: Me ? {
            label: "Search models",
            placeholder: $ ? "Search or type a model id" : "Search models",
            value: ee,
            onValueChange: te
          } : void 0,
          side: "bottom",
          align: O === "field" ? "start" : v ? "end" : "center",
          disabled: X,
          open: ve,
          defaultOpen: be,
          onOpenChange: (e) => {
            e || te(""), ke?.(e);
          },
          trigger: (
            // The pill's name is its own text with hidden words around it, "Model: Claude Opus 5.5 High effort", so it
            // always contains what a speech user reads, even beside a mark that draws letters. The menu popup says the rest.
            /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                id: je,
                "aria-labelledby": Se,
                "aria-describedby": Ie,
                "data-size": D,
                className: v ? Re({ size: D, variant: "secondary", className: o.inline }) : V(Pe[D], o.trigger),
                disabled: X,
                children: [
                  /* @__PURE__ */ a("span", { className: o.srOnly, children: `${xe}: ` }),
                  /* @__PURE__ */ a("span", { className: o.triggerMark, "aria-hidden": "true", children: /* @__PURE__ */ a(I, { id: r?.id ?? "", className: o.triggerMarkLayer, from: "scale(0.9)", reduced: u, children: r ? L(r, o.mark) : /* @__PURE__ */ a(ue, { className: o.mark }) }) }),
                  /* @__PURE__ */ i("span", { ref: re, className: o.triggerText, children: [
                    /* @__PURE__ */ a("span", { ref: oe, "data-key": de, className: V(o.triggerInner, o.measure), "aria-hidden": "true", children: me }),
                    /* @__PURE__ */ a(I, { id: de, className: o.triggerInner, from: "translateY(3px)", reduced: u, children: me })
                  ] }),
                  d && /* @__PURE__ */ a("span", { className: o.srOnly, children: " effort" }),
                  /* @__PURE__ */ a(Qe, { className: o.chevron })
                ]
              }
            )
          )
        }
      ),
      ye && !v && r && /* @__PURE__ */ i("section", { className: o.summary, "aria-label": "Selected model", children: [
        t.some((e) => e.description) && /* @__PURE__ */ a("div", { className: o.descriptionSlot, children: /* @__PURE__ */ a(I, { id: r.id, as: "p", className: o.description, from: "translateY(4px)", reduced: u, children: r.description }) }),
        /* @__PURE__ */ a("dl", { className: o.facts, "data-count": H.length, children: H.map(([e, n]) => /* @__PURE__ */ i("div", { className: o.fact, children: [
          /* @__PURE__ */ a("dt", { children: e }),
          /* @__PURE__ */ a("dd", { children: /* @__PURE__ */ a("span", { className: o.swap, children: /* @__PURE__ */ a(I, { id: n, from: "translateY(3px)", reduced: u, children: n }) }) })
        ] }, e)) }),
        G && /* @__PURE__ */ a("p", { className: o.note, children: G }),
        O === "showcase" && /* @__PURE__ */ a("div", { className: o.changeSlot, children: /* @__PURE__ */ a(I, { id: _ ? `c${_.n}` : "none", as: "p", className: o.change, from: "translateY(4px)", reduced: u, children: _ && /* @__PURE__ */ i(U, { children: [
          /* @__PURE__ */ a(Ke, {}),
          _.text
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ a("p", { className: o.srOnly, role: "status", "aria-live": "polite", children: Te })
  ] });
}
export {
  At as ModelPicker
};
