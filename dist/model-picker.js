import "./model-picker.css";
import "./pui-foundation.css";
import { jsxs as d, jsx as n, Fragment as J } from "react/jsx-runtime";
import { useMemo as z, useState as v, useRef as L, useEffect as ge, useLayoutEffect as pe } from "react";
import { DropdownMenu as _e } from "./dropdown-menu.js";
import { S as ke, T as be } from "./chunks/spring-D7E6BJgv.js";
import { u as ye } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { S as Me } from "./chunks/swap-BqmEHyVP.js";
/* empty css                               */
function $({ className: r, children: i }) {
  return /* @__PURE__ */ n("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: r, "aria-hidden": "true", children: i });
}
const xe = ({ className: r }) => /* @__PURE__ */ n($, { className: r, children: /* @__PURE__ */ n("path", { d: "M20 6 9 17l-5-5" }) }), Ne = ({ className: r }) => /* @__PURE__ */ n($, { className: r, children: /* @__PURE__ */ n("path", { d: "m6 9 6 6 6-6" }) }), we = ({ className: r }) => /* @__PURE__ */ d($, { className: r, children: [
  /* @__PURE__ */ n("path", { d: "m12 14 4-4" }),
  /* @__PURE__ */ n("path", { d: "M3.34 19a10 10 0 1 1 17.32 0" })
] }), ze = ({ className: r }) => /* @__PURE__ */ d($, { className: r, children: [
  /* @__PURE__ */ n("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }),
  /* @__PURE__ */ n("path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }),
  /* @__PURE__ */ n("path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" })
] }), ve = { omega: 23.5, zeta: 0.94 }, V = "cubic-bezier(0.22, 1, 0.36, 1)", F = ["low", "medium", "high", "xhigh", "max"], _ = {
  low: { label: "Low", blurb: "Quickest answers" },
  medium: { label: "Medium", blurb: "Balanced speed and depth" },
  high: { label: "High", blurb: "Thinks longer" },
  xhigh: { label: "Extra high", blurb: "Thinks much longer" },
  max: { label: "Max", blurb: "Deepest thinking, slowest" }
};
function x({ id: r, children: i, as: m = "span", className: u, from: f, reduced: E }) {
  return /* @__PURE__ */ n(
    Me,
    {
      swapKey: r,
      bare: !0,
      as: m,
      itemClassName: u,
      reduced: E,
      onEnter: (l) => {
        l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: V }), l.animate([{ transform: f }, { transform: "none" }], { duration: 180, easing: V });
      },
      onExit: (l) => {
        const I = getComputedStyle(l).opacity;
        for (const N of l.getAnimations()) N.cancel();
        l.animate([{ opacity: I }, { opacity: 0 }], { duration: 100, easing: V, fill: "forwards" });
      },
      children: i
    }
  );
}
const Se = "_root_1hl9z_2", $e = "_stage_1hl9z_51", Ee = "_trigger_1hl9z_62", Ie = "_triggerMark_1hl9z_103", Oe = "_triggerMarkLayer_1hl9z_111", Te = "_mark_1hl9z_116", Ce = "_triggerText_1hl9z_122", Le = "_triggerInner_1hl9z_129", Ve = "_measure_1hl9z_144", Fe = "_triggerName_1hl9z_153", Re = "_triggerEffort_1hl9z_160", Be = "_chevron_1hl9z_165", Ae = "_summary_1hl9z_180", Ye = "_descriptionSlot_1hl9z_188", je = "_description_1hl9z_188", De = "_facts_1hl9z_205", Ke = "_fact_1hl9z_205", We = "_swap_1hl9z_256", Ge = "_note_1hl9z_269", He = "_changeSlot_1hl9z_276", Pe = "_change_1hl9z_276", Qe = "_srOnly_1hl9z_300", qe = "_menuMark_1hl9z_312", Je = "_compactMark_1hl9z_319", Ue = "_menuIcon_1hl9z_320", Xe = "_menuValue_1hl9z_327", o = {
  root: Se,
  stage: $e,
  trigger: Ee,
  triggerMark: Ie,
  triggerMarkLayer: Oe,
  mark: Te,
  triggerText: Ce,
  triggerInner: Le,
  measure: Ve,
  triggerName: Fe,
  triggerEffort: Re,
  chevron: Be,
  summary: Ae,
  descriptionSlot: Ye,
  description: je,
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
}, U = (...r) => r.filter(Boolean).join(" "), S = (r) => _[r].label.toLowerCase(), X = (r) => String(Math.round(r * 10) / 10), Ze = (r) => r >= 1e6 ? `${X(r / 1e6)}M tokens` : `${X(r / 1e3)}K tokens`, Z = (r) => `$${r.toFixed(2)}`;
function ee(r, i) {
  if (i.includes(r)) return r;
  const m = F.indexOf(r);
  return i.reduce((u, f) => Math.abs(F.indexOf(f) - m) < Math.abs(F.indexOf(u) - m) ? f : u, i[0]);
}
function it({
  models: r,
  providers: i,
  featured: m,
  value: u,
  defaultValue: f,
  onValueChange: E,
  effort: l,
  defaultEffort: I,
  onEffortChange: N,
  open: te,
  defaultOpen: re = !1,
  onOpenChange: ne,
  showSummary: ae = !0,
  note: R = "Prices per million tokens",
  className: oe
}) {
  const h = ye(), w = z(() => new Map(r.map((e) => [e.id, e])), [r]), se = z(() => new Map(i.map((e) => [e.id, e])), [i]), g = z(() => (m ?? r.slice(0, 4).map((t) => t.id)).map((t) => w.get(t)).filter((t) => !!t), [m, r, w]), B = z(() => {
    const e = new Set(g.map((t) => t.id));
    return i.map((t) => ({ provider: t, models: r.filter((a) => a.provider === t.id && !e.has(a.id)) })).filter((t) => t.models.length);
  }, [i, r, g]), [ie, ce] = v(() => f ?? g[0]?.id ?? r[0].id), s = w.get(u ?? ie) ?? r[0], [le, A] = v(() => I ?? s.effort?.default ?? "medium"), O = l ?? le, c = s.effort ? ee(O, s.effort.levels) : void 0, [de, me] = v(""), [p, Y] = v(null), j = L(null), D = L(null), K = (e, t) => {
    me(e), Y((a) => ({ n: (a?.n ?? 0) + 1, text: t }));
  };
  ge(() => {
    if (!p) return;
    const e = setTimeout(() => Y(null), 2600);
    return () => clearTimeout(e);
  }, [p]);
  const W = (e) => {
    const t = w.get(e);
    if (!t || t.id === s.id) return;
    u === void 0 && ce(t.id), E?.(t.id, t);
    let a;
    t.effort && (a = ee(O, t.effort.levels), a !== O && (l === void 0 && A(a), N?.(a))), K(`Now using ${t.name}${a ? `, ${S(a)} effort` : ""}`, `Switched from ${s.name}`);
  }, ue = (e) => {
    e !== c && (l === void 0 && A(e), N?.(e), K(`${s.name}, ${S(e)} effort`, `Effort set to ${S(e)}`));
  }, G = L(h);
  G.current = h, pe(() => {
    const e = j.current, t = D.current, a = new ke(0, { ...ve, eps: 0.05 });
    let b = !1;
    const y = () => {
      e.style.width = `${a.x}px`;
    }, C = new be((M) => (a.step(M), y(), !a.resting)), q = new ResizeObserver(() => {
      const M = Math.ceil(t.getBoundingClientRect().width);
      !b || G.current ? (b = !0, C.stop(), a.snap(M), y()) : M !== a.target && (a.target = M, C.kick());
    });
    return q.observe(t), () => {
      q.disconnect(), C.stop();
    };
  }, []);
  const T = (e, t) => {
    const a = se.get(e.provider), b = e.mark ?? a?.mark, y = e.color ?? (e.mark ? void 0 : a?.color);
    return b ? /* @__PURE__ */ n(b, { className: t, style: y ? { color: y } : void 0 }) : null;
  }, H = g.some((e) => e.id === s.id) ? void 0 : s.name, k = [
    {
      type: "radio",
      value: s.id,
      onValueChange: W,
      options: g.map((e) => ({ value: e.id, label: e.name, description: e.blurb, icon: T(e, o.menuMark) }))
    }
  ];
  if (s.effort && c) {
    const { levels: e, default: t } = s.effort;
    k.push({
      type: "submenu",
      label: "Effort",
      icon: /* @__PURE__ */ n(we, { className: o.menuIcon }),
      accessory: _[c].label,
      items: [
        {
          type: "radio",
          value: c,
          onValueChange: (a) => ue(a),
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
  B.length && k.push({
    type: "submenu",
    label: "More models",
    icon: /* @__PURE__ */ n(ze, { className: o.menuIcon }),
    accessory: H && /* @__PURE__ */ n("span", { className: o.menuValue, children: H }),
    items: B.map((e) => ({
      type: "radio",
      label: e.provider.name,
      value: s.id,
      onValueChange: W,
      options: e.models.map((t) => ({ value: t.id, label: t.name, icon: T(t, o.compactMark), accessory: t.tag }))
    }))
  }), g.length && k[1] && (k[1].separatorBefore = !0);
  const he = `Model: ${s.name}${c ? `, ${S(c)} effort` : ""}. Change model`, P = `${s.id}|${c ?? ""}`, Q = /* @__PURE__ */ d(J, { children: [
    /* @__PURE__ */ n("span", { className: o.triggerName, children: s.name }),
    c && /* @__PURE__ */ n("span", { className: o.triggerEffort, children: _[c].label })
  ] }), fe = [
    ["Context", Ze(s.context)],
    ["Input", Z(s.price.input)],
    ["Output", Z(s.price.output)],
    ["Effort", c ? _[c].label : "Fixed"]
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
          trigger: /* @__PURE__ */ d("button", { type: "button", className: o.trigger, "aria-label": he, children: [
            /* @__PURE__ */ n("span", { className: o.triggerMark, "aria-hidden": "true", children: /* @__PURE__ */ n(x, { id: s.id, className: o.triggerMarkLayer, from: "scale(0.9)", reduced: h, children: T(s, o.mark) }) }),
            /* @__PURE__ */ d("span", { ref: j, className: o.triggerText, children: [
              /* @__PURE__ */ n("span", { ref: D, "data-key": P, className: U(o.triggerInner, o.measure), "aria-hidden": "true", children: Q }),
              /* @__PURE__ */ n(x, { id: P, className: o.triggerInner, from: "translateY(3px)", reduced: h, children: Q })
            ] }),
            /* @__PURE__ */ n(Ne, { className: o.chevron })
          ] })
        }
      ),
      ae && /* @__PURE__ */ d("section", { className: o.summary, "aria-label": "Selected model", children: [
        /* @__PURE__ */ n("div", { className: o.descriptionSlot, children: /* @__PURE__ */ n(x, { id: s.id, as: "p", className: o.description, from: "translateY(4px)", reduced: h, children: s.description }) }),
        /* @__PURE__ */ n("dl", { className: o.facts, children: fe.map(([e, t]) => /* @__PURE__ */ d("div", { className: o.fact, children: [
          /* @__PURE__ */ n("dt", { children: e }),
          /* @__PURE__ */ n("dd", { children: /* @__PURE__ */ n("span", { className: o.swap, children: /* @__PURE__ */ n(x, { id: t, from: "translateY(3px)", reduced: h, children: t }) }) })
        ] }, e)) }),
        R && /* @__PURE__ */ n("p", { className: o.note, children: R }),
        /* @__PURE__ */ n("div", { className: o.changeSlot, children: /* @__PURE__ */ n(x, { id: p ? `c${p.n}` : "none", as: "p", className: o.change, from: "translateY(4px)", reduced: h, children: p && /* @__PURE__ */ d(J, { children: [
          /* @__PURE__ */ n(xe, {}),
          p.text
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ n("p", { className: o.srOnly, role: "status", "aria-live": "polite", children: de })
  ] });
}
export {
  it as ModelPicker
};
