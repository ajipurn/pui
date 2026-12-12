import "./model-picker.css";
import "./pui-foundation.css";
import { jsxs as d, jsx as n, Fragment as J } from "react/jsx-runtime";
import { useMemo as v, useState as S, useRef as V, useEffect as pe, useLayoutEffect as he } from "react";
import { DropdownMenu as _e } from "./dropdown-menu.js";
import { S as ke, T as be } from "./chunks/spring-D7E6BJgv.js";
import { u as ye } from "./chunks/use-reduced-motion-D6botKIT.js";
import { S as Me } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
function E({ className: r, children: c }) {
  return /* @__PURE__ */ n("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: r, "aria-hidden": "true", children: c });
}
const xe = ({ className: r }) => /* @__PURE__ */ n(E, { className: r, children: /* @__PURE__ */ n("path", { d: "M20 6 9 17l-5-5" }) }), Ne = ({ className: r }) => /* @__PURE__ */ n(E, { className: r, children: /* @__PURE__ */ n("path", { d: "m6 9 6 6 6-6" }) }), we = ({ className: r }) => /* @__PURE__ */ d(E, { className: r, children: [
  /* @__PURE__ */ n("path", { d: "m12 14 4-4" }),
  /* @__PURE__ */ n("path", { d: "M3.34 19a10 10 0 1 1 17.32 0" })
] }), ve = ({ className: r }) => /* @__PURE__ */ d(E, { className: r, children: [
  /* @__PURE__ */ n("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }),
  /* @__PURE__ */ n("path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }),
  /* @__PURE__ */ n("path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" })
] }), Se = { omega: 23.5, zeta: 0.94 }, F = "cubic-bezier(0.22, 1, 0.36, 1)", R = ["low", "medium", "high", "xhigh", "max"], _ = {
  low: { label: "Low", blurb: "Quickest answers" },
  medium: { label: "Medium", blurb: "Balanced speed and depth" },
  high: { label: "High", blurb: "Thinks longer" },
  xhigh: { label: "Extra high", blurb: "Thinks much longer" },
  max: { label: "Max", blurb: "Deepest thinking, slowest" }
};
function x({ id: r, children: c, as: f = "span", className: m, from: g, reduced: I }) {
  return /* @__PURE__ */ n(
    Me,
    {
      swapKey: r,
      bare: !0,
      as: f,
      itemClassName: m,
      reduced: I,
      onEnter: (l) => {
        l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: F }), l.animate([{ transform: g }, { transform: "none" }], { duration: 180, easing: F });
      },
      onExit: (l) => {
        const O = getComputedStyle(l).opacity;
        for (const N of l.getAnimations()) N.cancel();
        l.animate([{ opacity: O }, { opacity: 0 }], { duration: 100, easing: F, fill: "forwards" });
      },
      children: c
    }
  );
}
const $e = "_root_c32fi_2", Ee = "_stage_c32fi_34", Ie = "_trigger_c32fi_45", Oe = "_triggerMark_c32fi_87", Te = "_triggerMarkLayer_c32fi_95", Ce = "_mark_c32fi_100", Le = "_triggerText_c32fi_106", Ve = "_triggerInner_c32fi_113", Fe = "_measure_c32fi_128", Re = "_triggerName_c32fi_137", Be = "_triggerEffort_c32fi_144", Ae = "_chevron_c32fi_149", Ye = "_summary_c32fi_164", je = "_descriptionSlot_c32fi_172", ze = "_description_c32fi_172", De = "_facts_c32fi_189", Ke = "_fact_c32fi_189", We = "_swap_c32fi_242", Ge = "_note_c32fi_255", He = "_changeSlot_c32fi_262", Pe = "_change_c32fi_262", Qe = "_srOnly_c32fi_286", qe = "_menuMark_c32fi_298", Je = "_compactMark_c32fi_305", Ue = "_menuIcon_c32fi_306", Xe = "_menuValue_c32fi_313", o = {
  root: $e,
  stage: Ee,
  trigger: Ie,
  triggerMark: Oe,
  triggerMarkLayer: Te,
  mark: Ce,
  triggerText: Le,
  triggerInner: Ve,
  measure: Fe,
  triggerName: Re,
  triggerEffort: Be,
  chevron: Ae,
  summary: Ye,
  descriptionSlot: je,
  description: ze,
  facts: De,
  fact: Ke,
  swap: We,
  note: Ge,
  changeSlot: He,
  change: Pe,
  srOnly: Qe,
  menuMark: qe,
  compactMark: Je,
  menuIcon: Ue,
  menuValue: Xe
}, U = (...r) => r.filter(Boolean).join(" "), $ = (r) => _[r].label.toLowerCase(), X = (r) => String(Math.round(r * 10) / 10), Ze = (r) => r >= 1e6 ? `${X(r / 1e6)}M tokens` : `${X(r / 1e3)}K tokens`, Z = (r) => `$${r.toFixed(2)}`;
function ee(r, c) {
  if (c.includes(r)) return r;
  const f = R.indexOf(r);
  return c.reduce((m, g) => Math.abs(R.indexOf(g) - f) < Math.abs(R.indexOf(m) - f) ? g : m, c[0]);
}
function ct({
  models: r,
  providers: c,
  featured: f,
  value: m,
  defaultValue: g,
  onValueChange: I,
  effort: l,
  defaultEffort: O,
  onEffortChange: N,
  open: te,
  defaultOpen: re = !1,
  onOpenChange: ne,
  showSummary: ae = !0,
  note: B = "Prices per million tokens",
  className: oe
}) {
  const u = ye(), w = v(() => new Map(r.map((e) => [e.id, e])), [r]), ie = v(() => new Map(c.map((e) => [e.id, e])), [c]), p = v(() => (f ?? r.slice(0, 4).map((t) => t.id)).map((t) => w.get(t)).filter((t) => !!t), [f, r, w]), A = v(() => {
    const e = new Set(p.map((t) => t.id));
    return c.map((t) => ({ provider: t, models: r.filter((a) => a.provider === t.id && !e.has(a.id)) })).filter((t) => t.models.length);
  }, [c, r, p]), [ce, se] = S(() => g ?? p[0]?.id ?? r[0].id), i = w.get(m ?? ce) ?? r[0], [le, Y] = S(() => O ?? i.effort?.default ?? "medium"), T = l ?? le, s = i.effort ? ee(T, i.effort.levels) : void 0, [de, fe] = S(""), [h, j] = S(null), z = V(null), D = V(null), K = (e, t) => {
    fe(e), j((a) => ({ n: (a?.n ?? 0) + 1, text: t }));
  };
  pe(() => {
    if (!h) return;
    const e = setTimeout(() => j(null), 2600);
    return () => clearTimeout(e);
  }, [h]);
  const W = (e) => {
    const t = w.get(e);
    if (!t || t.id === i.id) return;
    m === void 0 && se(t.id), I?.(t.id, t);
    let a;
    t.effort && (a = ee(T, t.effort.levels), a !== T && (l === void 0 && Y(a), N?.(a))), K(`Now using ${t.name}${a ? `, ${$(a)} effort` : ""}`, `Switched from ${i.name}`);
  }, me = (e) => {
    e !== s && (l === void 0 && Y(e), N?.(e), K(`${i.name}, ${$(e)} effort`, `Effort set to ${$(e)}`));
  }, G = V(u);
  G.current = u, he(() => {
    const e = z.current, t = D.current, a = new ke(0, { ...Se, eps: 0.05 });
    let b = !1;
    const y = () => {
      e.style.width = `${a.x}px`;
    }, L = new be((M) => (a.step(M), y(), !a.resting)), q = new ResizeObserver(() => {
      const M = Math.ceil(t.getBoundingClientRect().width);
      !b || G.current ? (b = !0, L.stop(), a.snap(M), y()) : M !== a.target && (a.target = M, L.kick());
    });
    return q.observe(t), () => {
      q.disconnect(), L.stop();
    };
  }, []);
  const C = (e, t) => {
    const a = ie.get(e.provider), b = e.mark ?? a?.mark, y = e.color ?? (e.mark ? void 0 : a?.color);
    return b ? /* @__PURE__ */ n(b, { className: t, style: y ? { color: y } : void 0 }) : null;
  }, H = p.some((e) => e.id === i.id) ? void 0 : i.name, k = [
    {
      type: "radio",
      value: i.id,
      onValueChange: W,
      options: p.map((e) => ({ value: e.id, label: e.name, description: e.blurb, icon: C(e, o.menuMark) }))
    }
  ];
  if (i.effort && s) {
    const { levels: e, default: t } = i.effort;
    k.push({
      type: "submenu",
      label: "Effort",
      icon: /* @__PURE__ */ n(we, { className: o.menuIcon }),
      accessory: _[s].label,
      items: [
        {
          type: "radio",
          value: s,
          onValueChange: (a) => me(a),
          options: e.map((a) => ({
            value: a,
            label: _[a].label,
            description: _[a].blurb,
            accessory: a === t ? "Default" : void 0
          }))
        }
      ]
    });
  }
  A.length && k.push({
    type: "submenu",
    label: "More models",
    icon: /* @__PURE__ */ n(ve, { className: o.menuIcon }),
    accessory: H && /* @__PURE__ */ n("span", { className: o.menuValue, children: H }),
    items: A.map((e) => ({
      type: "radio",
      label: e.provider.name,
      value: i.id,
      onValueChange: W,
      options: e.models.map((t) => ({ value: t.id, label: t.name, icon: C(t, o.compactMark), accessory: t.tag }))
    }))
  }), p.length && k[1] && (k[1].separatorBefore = !0);
  const ue = `Model: ${i.name}${s ? `, ${$(s)} effort` : ""}. Change model`, P = `${i.id}|${s ?? ""}`, Q = /* @__PURE__ */ d(J, { children: [
    /* @__PURE__ */ n("span", { className: o.triggerName, children: i.name }),
    s && /* @__PURE__ */ n("span", { className: o.triggerEffort, children: _[s].label })
  ] }), ge = [
    ["Context", Ze(i.context)],
    ["Input", Z(i.price.input)],
    ["Output", Z(i.price.output)],
    ["Effort", s ? _[s].label : "Fixed"]
  ];
  return /* @__PURE__ */ d("div", { className: U(o.root, oe), children: [
    /* @__PURE__ */ d("div", { className: o.stage, children: [
      /* @__PURE__ */ n(
        _e,
        {
          items: k,
          side: "bottom",
          align: "center",
          open: te,
          defaultOpen: re,
          onOpenChange: ne,
          trigger: /* @__PURE__ */ d("button", { type: "button", className: o.trigger, "aria-label": ue, children: [
            /* @__PURE__ */ n("span", { className: o.triggerMark, "aria-hidden": "true", children: /* @__PURE__ */ n(x, { id: i.id, className: o.triggerMarkLayer, from: "scale(0.9)", reduced: u, children: C(i, o.mark) }) }),
            /* @__PURE__ */ d("span", { ref: z, className: o.triggerText, children: [
              /* @__PURE__ */ n("span", { ref: D, "data-key": P, className: U(o.triggerInner, o.measure), "aria-hidden": "true", children: Q }),
              /* @__PURE__ */ n(x, { id: P, className: o.triggerInner, from: "translateY(3px)", reduced: u, children: Q })
            ] }),
            /* @__PURE__ */ n(Ne, { className: o.chevron })
          ] })
        }
      ),
      ae && /* @__PURE__ */ d("section", { className: o.summary, "aria-label": "Selected model", children: [
        /* @__PURE__ */ n("div", { className: o.descriptionSlot, children: /* @__PURE__ */ n(x, { id: i.id, as: "p", className: o.description, from: "translateY(4px)", reduced: u, children: i.description }) }),
        /* @__PURE__ */ n("dl", { className: o.facts, children: ge.map(([e, t]) => /* @__PURE__ */ d("div", { className: o.fact, children: [
          /* @__PURE__ */ n("dt", { children: e }),
          /* @__PURE__ */ n("dd", { children: /* @__PURE__ */ n("span", { className: o.swap, children: /* @__PURE__ */ n(x, { id: t, from: "translateY(3px)", reduced: u, children: t }) }) })
        ] }, e)) }),
        B && /* @__PURE__ */ n("p", { className: o.note, children: B }),
        /* @__PURE__ */ n("div", { className: o.changeSlot, children: /* @__PURE__ */ n(x, { id: h ? `c${h.n}` : "none", as: "p", className: o.change, from: "translateY(4px)", reduced: u, children: h && /* @__PURE__ */ d(J, { children: [
          /* @__PURE__ */ n(xe, {}),
          h.text
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ n("p", { className: o.srOnly, role: "status", "aria-live": "polite", children: de })
  ] });
}
export {
  ct as ModelPicker
};
