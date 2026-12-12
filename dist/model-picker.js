import "./model-picker.css";
import "./pui-foundation.css";
import { jsxs as s, jsx as n, Fragment as D } from "react/jsx-runtime";
import { useMemo as O, useState as j, useRef as U, useEffect as je, useLayoutEffect as Se } from "react";
import { DropdownMenu as Ie } from "./dropdown-menu.js";
import { S as $e, T as Ee } from "./chunks/spring-D7E6BJgv.js";
import { u as Ce } from "./chunks/use-reduced-motion-D6botKIT.js";
import { S as Oe } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
function b({ className: t, children: i }) {
  return /* @__PURE__ */ n("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: t, "aria-hidden": "true", children: i });
}
const Le = ({ className: t }) => /* @__PURE__ */ n(b, { className: t, children: /* @__PURE__ */ n("path", { d: "M20 6 9 17l-5-5" }) }), Te = ({ className: t }) => /* @__PURE__ */ n(b, { className: t, children: /* @__PURE__ */ n("path", { d: "m6 9 6 6 6-6" }) }), Ve = ({ className: t }) => /* @__PURE__ */ s(b, { className: t, children: [
  /* @__PURE__ */ n("path", { d: "m12 14 4-4" }),
  /* @__PURE__ */ n("path", { d: "M3.34 19a10 10 0 1 1 17.32 0" })
] }), Ae = ({ className: t }) => /* @__PURE__ */ s(b, { className: t, children: [
  /* @__PURE__ */ n("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }),
  /* @__PURE__ */ n("path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }),
  /* @__PURE__ */ n("path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" })
] }), Be = ({ className: t }) => /* @__PURE__ */ s(b, { className: t, children: [
  /* @__PURE__ */ n("path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }),
  /* @__PURE__ */ n("path", { d: "m3.3 7 8.7 5 8.7-5" }),
  /* @__PURE__ */ n("path", { d: "M12 22V12" })
] }), Fe = ({ className: t }) => /* @__PURE__ */ s(b, { className: t, children: [
  /* @__PURE__ */ n("path", { d: "M5 12h14" }),
  /* @__PURE__ */ n("path", { d: "M12 5v14" })
] }), Re = { omega: 23.5, zeta: 0.94 }, K = "cubic-bezier(0.22, 1, 0.36, 1)", P = ["low", "medium", "high", "xhigh", "max"], v = {
  low: { label: "Low", blurb: "Quickest answers" },
  medium: { label: "Medium", blurb: "Balanced speed and depth" },
  high: { label: "High", blurb: "Thinks longer" },
  xhigh: { label: "Extra high", blurb: "Thinks much longer" },
  max: { label: "Max", blurb: "Deepest thinking, slowest" }
};
function S({ id: t, children: i, as: u = "span", className: m, from: f, reduced: T }) {
  return /* @__PURE__ */ n(
    Oe,
    {
      swapKey: t,
      bare: !0,
      as: u,
      itemClassName: m,
      reduced: T,
      onEnter: (d) => {
        d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: K }), d.animate([{ transform: f }, { transform: "none" }], { duration: 180, easing: K });
      },
      onExit: (d) => {
        const V = getComputedStyle(d).opacity;
        for (const I of d.getAnimations()) I.cancel();
        d.animate([{ opacity: V }, { opacity: 0 }], { duration: 100, easing: K, fill: "forwards" });
      },
      children: i
    }
  );
}
const Ye = "_root_jv3dc_2", ze = "_stage_jv3dc_34", De = "_trigger_jv3dc_45", Ue = "_triggerMark_jv3dc_87", Ke = "_triggerMarkLayer_jv3dc_95", Pe = "_mark_jv3dc_100", Qe = "_triggerText_jv3dc_106", We = "_triggerInner_jv3dc_113", qe = "_measure_jv3dc_128", Ge = "_triggerName_jv3dc_137", He = "_triggerEffort_jv3dc_144", Ze = "_chevron_jv3dc_149", Je = "_summary_jv3dc_164", Xe = "_descriptionSlot_jv3dc_172", et = "_description_jv3dc_172", tt = "_facts_jv3dc_189", nt = "_fact_jv3dc_189", rt = "_swap_jv3dc_247", at = "_note_jv3dc_260", ot = "_changeSlot_jv3dc_267", ct = "_change_jv3dc_267", st = "_srOnly_jv3dc_291", it = "_menuMark_jv3dc_303", lt = "_compactMark_jv3dc_310", dt = "_menuIcon_jv3dc_311", ut = "_menuValue_jv3dc_318", a = {
  root: Ye,
  stage: ze,
  trigger: De,
  triggerMark: Ue,
  triggerMarkLayer: Ke,
  mark: Pe,
  triggerText: Qe,
  triggerInner: We,
  measure: qe,
  triggerName: Ge,
  triggerEffort: He,
  chevron: Ze,
  summary: Je,
  descriptionSlot: Xe,
  description: et,
  facts: tt,
  fact: nt,
  swap: rt,
  note: at,
  changeSlot: ot,
  change: ct,
  srOnly: st,
  menuMark: it,
  compactMark: lt,
  menuIcon: dt,
  menuValue: ut
}, ie = (...t) => t.filter(Boolean).join(" "), L = (t) => v[t].label.toLowerCase(), le = (t) => String(Math.round(t * 10) / 10), mt = (t) => t >= 1e6 ? `${le(t / 1e6)}M tokens` : `${le(t / 1e3)}K tokens`, de = (t) => t === void 0 ? "Unpriced" : `$${t.toFixed(2)}`, ue = (t) => ({ id: t, name: t, provider: "", blurb: "Custom model" });
function me(t, i) {
  if (i.includes(t)) return t;
  const u = P.indexOf(t);
  return i.reduce((m, f) => Math.abs(P.indexOf(f) - u) < Math.abs(P.indexOf(m) - u) ? f : m, i[0]);
}
function kt({
  models: t,
  providers: i,
  featured: u,
  value: m,
  defaultValue: f,
  onValueChange: T,
  effort: d,
  defaultEffort: V,
  onEffortChange: I,
  open: pe,
  defaultOpen: fe = !1,
  onOpenChange: he,
  showSummary: ge = !0,
  note: Q = "Prices per million tokens",
  searchable: _e = !1,
  allowCustom: $ = !1,
  className: ve
}) {
  const p = Ce(), h = O(() => new Map(t.map((e) => [e.id, e])), [t]), A = O(() => new Map(i.map((e) => [e.id, e])), [i]), g = O(() => (u ?? t.slice(0, 4).map((r) => r.id)).map((r) => h.get(r)).filter((r) => !!r), [u, t, h]), W = O(() => {
    const e = new Set(g.map((r) => r.id));
    return i.map((r) => ({ provider: r, models: t.filter((o) => o.provider === r.id && !e.has(o.id)) })).filter((r) => r.models.length);
  }, [i, t, g]), [be, ke] = j(() => f ?? g[0]?.id ?? t[0].id), B = m ?? be, c = h.get(B) ?? ($ && B ? ue(B) : t[0]), q = !h.has(c.id), [G, H] = j(""), [ye, Z] = j(() => V ?? c.effort?.default ?? "medium"), F = d ?? ye, l = c.effort ? me(F, c.effort.levels) : void 0, [Me, xe] = j(""), [_, J] = j(null), X = U(null), ee = U(null), te = (e, r) => {
    xe(e), J((o) => ({ n: (o?.n ?? 0) + 1, text: r }));
  };
  je(() => {
    if (!_) return;
    const e = setTimeout(() => J(null), 2600);
    return () => clearTimeout(e);
  }, [_]);
  const E = (e) => {
    const r = h.get(e) ?? ($ && e ? ue(e) : void 0);
    if (!r || r.id === c.id) return;
    m === void 0 && ke(r.id), T?.(r.id, r);
    let o;
    r.effort && (o = me(F, r.effort.levels), o !== F && (d === void 0 && Z(o), I?.(o))), te(`Now using ${r.name}${o ? `, ${L(o)} effort` : ""}`, `Switched from ${c.name}`);
  }, Ne = (e) => {
    e !== l && (d === void 0 && Z(e), I?.(e), te(`${c.name}, ${L(e)} effort`, `Effort set to ${L(e)}`));
  }, ne = U(p);
  ne.current = p, Se(() => {
    const e = X.current, r = ee.current, o = new $e(0, { ...Re, eps: 0.05 });
    let x = !1;
    const N = () => {
      e.style.width = `${o.x}px`;
    }, z = new Ee((w) => (o.step(w), N(), !o.resting)), se = new ResizeObserver(() => {
      const w = Math.ceil(r.getBoundingClientRect().width);
      !x || ne.current ? (x = !0, z.stop(), o.snap(w), N()) : w !== o.target && (o.target = w, z.kick());
    });
    return se.observe(r), () => {
      se.disconnect(), z.stop();
    };
  }, []);
  const C = (e, r) => {
    const o = A.get(e.provider), x = e.mark ?? o?.mark, N = e.color ?? (e.mark ? void 0 : o?.color);
    return x ? /* @__PURE__ */ n(x, { className: r, style: N ? { color: N } : void 0 }) : /* @__PURE__ */ n(Be, { className: r });
  }, re = q || g.some((e) => e.id === c.id) ? void 0 : c.name, k = [
    {
      type: "radio",
      value: c.id,
      onValueChange: E,
      options: [...g, ...q ? [c] : []].map((e) => ({ value: e.id, label: e.name, description: e.blurb, icon: C(e, a.menuMark) }))
    }
  ];
  if (c.effort && l) {
    const { levels: e, default: r } = c.effort;
    k.push({
      type: "submenu",
      label: "Effort",
      icon: /* @__PURE__ */ n(Ve, { className: a.menuIcon }),
      accessory: v[l].label,
      items: [
        {
          type: "radio",
          value: l,
          onValueChange: (o) => Ne(o),
          options: e.map((o) => ({
            value: o,
            label: v[o].label,
            description: v[o].blurb,
            accessory: o === r ? "Default" : void 0
          }))
        }
      ]
    });
  }
  W.length && k.push({
    type: "submenu",
    label: "More models",
    icon: /* @__PURE__ */ n(Ae, { className: a.menuIcon }),
    accessory: re && /* @__PURE__ */ n("span", { className: a.menuValue, children: re }),
    items: W.map((e) => ({
      type: "radio",
      label: e.provider.name,
      value: c.id,
      onValueChange: E,
      options: e.models.map((r) => ({ value: r.id, label: r.name, icon: C(r, a.compactMark), accessory: r.tag }))
    }))
  }), g.length && k[1] && (k[1].separatorBefore = !0);
  const y = G.trim(), R = y.toLowerCase(), ae = R ? t.filter((e) => [e.name, e.id, A.get(e.provider)?.name ?? ""].some((r) => r.toLowerCase().includes(R))) : [], M = [];
  ae.length && M.push({
    type: "radio",
    value: c.id,
    onValueChange: E,
    options: ae.map((e) => ({
      value: e.id,
      label: e.name,
      description: A.get(e.provider)?.name,
      icon: C(e, a.compactMark),
      accessory: e.tag
    }))
  }), $ && y && !h.has(y) && M.push({
    label: `Use "${y}"`,
    description: "A model id the list doesn't have",
    icon: /* @__PURE__ */ n(Fe, { className: a.menuIcon }),
    onSelect: () => E(y),
    separatorBefore: !0
  }), M.length || M.push({ type: "label", label: "No models match" });
  const we = `Model: ${c.name}${l ? `, ${L(l)} effort` : ""}. Change model`, oe = `${c.id}|${l ?? ""}`, ce = /* @__PURE__ */ s(D, { children: [
    /* @__PURE__ */ n("span", { className: a.triggerName, children: c.name }),
    l && /* @__PURE__ */ s(D, { children: [
      " ",
      /* @__PURE__ */ n("span", { className: a.triggerEffort, children: v[l].label })
    ] })
  ] }), Y = [
    ["Context", c.context === void 0 ? "Unknown" : mt(c.context)],
    ["Input", de(c.price?.input)],
    ["Output", de(c.price?.output)]
  ];
  return t.some((e) => e.effort) && Y.push(["Effort", l ? v[l].label : "Fixed"]), /* @__PURE__ */ s("div", { className: ie(a.root, ve), children: [
    /* @__PURE__ */ s("div", { className: a.stage, children: [
      /* @__PURE__ */ n(
        Ie,
        {
          items: R ? M : k,
          search: _e ? {
            label: "Search models",
            placeholder: $ ? "Search or type a model id" : "Search models",
            value: G,
            onValueChange: H
          } : void 0,
          side: "bottom",
          align: "center",
          open: pe,
          defaultOpen: fe,
          onOpenChange: (e) => {
            e || H(""), he?.(e);
          },
          trigger: /* @__PURE__ */ s("button", { type: "button", className: a.trigger, "aria-label": we, children: [
            /* @__PURE__ */ n("span", { className: a.triggerMark, "aria-hidden": "true", children: /* @__PURE__ */ n(S, { id: c.id, className: a.triggerMarkLayer, from: "scale(0.9)", reduced: p, children: C(c, a.mark) }) }),
            /* @__PURE__ */ s("span", { ref: X, className: a.triggerText, children: [
              /* @__PURE__ */ n("span", { ref: ee, "data-key": oe, className: ie(a.triggerInner, a.measure), "aria-hidden": "true", children: ce }),
              /* @__PURE__ */ n(S, { id: oe, className: a.triggerInner, from: "translateY(3px)", reduced: p, children: ce })
            ] }),
            /* @__PURE__ */ n(Te, { className: a.chevron })
          ] })
        }
      ),
      ge && /* @__PURE__ */ s("section", { className: a.summary, "aria-label": "Selected model", children: [
        /* @__PURE__ */ n("div", { className: a.descriptionSlot, children: /* @__PURE__ */ n(S, { id: c.id, as: "p", className: a.description, from: "translateY(4px)", reduced: p, children: c.description }) }),
        /* @__PURE__ */ n("dl", { className: a.facts, "data-count": Y.length, children: Y.map(([e, r]) => /* @__PURE__ */ s("div", { className: a.fact, children: [
          /* @__PURE__ */ n("dt", { children: e }),
          /* @__PURE__ */ n("dd", { children: /* @__PURE__ */ n("span", { className: a.swap, children: /* @__PURE__ */ n(S, { id: r, from: "translateY(3px)", reduced: p, children: r }) }) })
        ] }, e)) }),
        Q && /* @__PURE__ */ n("p", { className: a.note, children: Q }),
        /* @__PURE__ */ n("div", { className: a.changeSlot, children: /* @__PURE__ */ n(S, { id: _ ? `c${_.n}` : "none", as: "p", className: a.change, from: "translateY(4px)", reduced: p, children: _ && /* @__PURE__ */ s(D, { children: [
          /* @__PURE__ */ n(Le, {}),
          _.text
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ n("p", { className: a.srOnly, role: "status", "aria-live": "polite", children: Me })
  ] });
}
export {
  kt as ModelPicker
};
