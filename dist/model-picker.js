import "./model-picker.css";
import "./pui-foundation.css";
import { jsxs as c, jsx as a, Fragment as D } from "react/jsx-runtime";
import { useMemo as L, useState as S, useRef as P, useEffect as Ve, useLayoutEffect as Ae } from "react";
import { DropdownMenu as Be } from "./dropdown-menu.js";
import { S as Fe, T as Re } from "./chunks/spring-D7E6BJgv.js";
import { u as Ye } from "./chunks/use-reduced-motion-D6botKIT.js";
import { S as je } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
function k({ className: t, children: i }) {
  return /* @__PURE__ */ a("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: t, "aria-hidden": "true", children: i });
}
const ze = ({ className: t }) => /* @__PURE__ */ a(k, { className: t, children: /* @__PURE__ */ a("path", { d: "M20 6 9 17l-5-5" }) }), De = ({ className: t }) => /* @__PURE__ */ a(k, { className: t, children: /* @__PURE__ */ a("path", { d: "m6 9 6 6 6-6" }) }), Pe = ({ className: t }) => /* @__PURE__ */ c(k, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "m12 14 4-4" }),
  /* @__PURE__ */ a("path", { d: "M3.34 19a10 10 0 1 1 17.32 0" })
] }), Ue = ({ className: t }) => /* @__PURE__ */ c(k, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }),
  /* @__PURE__ */ a("path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }),
  /* @__PURE__ */ a("path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" })
] }), pe = ({ className: t }) => /* @__PURE__ */ c(k, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }),
  /* @__PURE__ */ a("path", { d: "m3.3 7 8.7 5 8.7-5" }),
  /* @__PURE__ */ a("path", { d: "M12 22V12" })
] }), Ke = ({ className: t }) => /* @__PURE__ */ c(k, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "M5 12h14" }),
  /* @__PURE__ */ a("path", { d: "M12 5v14" })
] }), Qe = { omega: 23.5, zeta: 0.94 }, U = "cubic-bezier(0.22, 1, 0.36, 1)", K = ["low", "medium", "high", "xhigh", "max"], b = {
  low: { label: "Low", blurb: "Quickest answers" },
  medium: { label: "Medium", blurb: "Balanced speed and depth" },
  high: { label: "High", blurb: "Thinks longer" },
  xhigh: { label: "Extra high", blurb: "Thinks much longer" },
  max: { label: "Max", blurb: "Deepest thinking, slowest" }
};
function I({ id: t, children: i, as: p = "span", className: m, from: h, reduced: T }) {
  return /* @__PURE__ */ a(
    je,
    {
      swapKey: t,
      bare: !0,
      as: p,
      itemClassName: m,
      reduced: T,
      onEnter: (l) => {
        l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: U }), l.animate([{ transform: h }, { transform: "none" }], { duration: 180, easing: U });
      },
      onExit: (l) => {
        const V = getComputedStyle(l).opacity;
        for (const E of l.getAnimations()) E.cancel();
        l.animate([{ opacity: V }, { opacity: 0 }], { duration: 100, easing: U, fill: "forwards" });
      },
      children: i
    }
  );
}
const We = "_root_8t2dp_2", qe = "_stage_8t2dp_34", Ge = "_trigger_8t2dp_45", He = "_triggerMark_8t2dp_92", Ze = "_triggerMarkLayer_8t2dp_100", Je = "_mark_8t2dp_105", Xe = "_triggerText_8t2dp_111", et = "_triggerInner_8t2dp_118", tt = "_measure_8t2dp_133", at = "_triggerName_8t2dp_142", rt = "_placeholder_8t2dp_149", nt = "_triggerEffort_8t2dp_154", ot = "_chevron_8t2dp_159", st = "_summary_8t2dp_174", ct = "_descriptionSlot_8t2dp_182", it = "_description_8t2dp_182", lt = "_facts_8t2dp_199", dt = "_fact_8t2dp_199", pt = "_swap_8t2dp_257", mt = "_note_8t2dp_270", ut = "_changeSlot_8t2dp_277", ht = "_change_8t2dp_277", ft = "_srOnly_8t2dp_333", gt = "_menuMark_8t2dp_345", _t = "_compactMark_8t2dp_352", bt = "_menuIcon_8t2dp_353", kt = "_menuValue_8t2dp_360", o = {
  root: We,
  stage: qe,
  trigger: Ge,
  triggerMark: He,
  triggerMarkLayer: Ze,
  mark: Je,
  triggerText: Xe,
  triggerInner: et,
  measure: tt,
  triggerName: at,
  placeholder: rt,
  triggerEffort: nt,
  chevron: ot,
  summary: st,
  descriptionSlot: ct,
  description: it,
  facts: lt,
  fact: dt,
  swap: pt,
  note: mt,
  changeSlot: ut,
  change: ht,
  srOnly: ft,
  menuMark: gt,
  compactMark: _t,
  menuIcon: bt,
  menuValue: kt
}, Q = (...t) => t.filter(Boolean).join(" "), W = (t) => b[t].label.toLowerCase(), me = (t) => String(Math.round(t * 10) / 10), yt = (t) => t >= 1e6 ? `${me(t / 1e6)}M tokens` : `${me(t / 1e3)}K tokens`, ue = (t) => t === void 0 ? "Unpriced" : `$${t.toFixed(2)}`, he = (t) => ({ id: t, name: t, provider: "", blurb: "Custom model" });
function fe(t, i) {
  if (i.includes(t)) return t;
  const p = K.indexOf(t);
  return i.reduce((m, h) => Math.abs(K.indexOf(h) - p) < Math.abs(K.indexOf(m) - p) ? h : m, i[0]);
}
function Et({
  models: t,
  providers: i,
  featured: p,
  value: m,
  defaultValue: h,
  onValueChange: T,
  effort: l,
  defaultEffort: V,
  onEffortChange: E,
  open: ge,
  defaultOpen: _e = !1,
  onOpenChange: be,
  showSummary: ke = !0,
  note: q = "Prices per million tokens",
  searchable: ye = !1,
  allowCustom: $ = !1,
  layout: A = "showcase",
  label: Me = "Model",
  placeholder: ve = "Choose a model",
  id: Ne,
  "aria-labelledby": xe,
  "aria-describedby": we,
  disabled: G,
  className: Se
}) {
  const u = Ye(), f = L(() => new Map(t.map((e) => [e.id, e])), [t]), B = L(() => new Map(i.map((e) => [e.id, e])), [i]), g = L(() => (p ?? t.slice(0, 4).map((r) => r.id)).map((r) => f.get(r)).filter((r) => !!r), [p, t, f]), H = L(() => {
    const e = new Set(g.map((r) => r.id));
    return i.map((r) => ({ provider: r, models: t.filter((s) => s.provider === r.id && !e.has(s.id)) })).filter((r) => r.models.length);
  }, [i, t, g]), [Ie, Ee] = S(() => h ?? g[0]?.id ?? t[0].id), F = m ?? Ie, n = F === "" ? void 0 : f.get(F) ?? ($ ? he(F) : t[0]), Z = !!n && !f.has(n.id), $e = t.some((e) => e.effort), [J, X] = S(""), [Oe, ee] = S(() => V ?? n?.effort?.default ?? "medium"), R = l ?? Oe, d = n?.effort ? fe(R, n.effort.levels) : void 0, [Ce, Le] = S(""), [_, te] = S(null), ae = P(null), re = P(null), ne = (e, r) => {
    Le(e), te((s) => ({ n: (s?.n ?? 0) + 1, text: r }));
  };
  Ve(() => {
    if (!_) return;
    const e = setTimeout(() => te(null), 2600);
    return () => clearTimeout(e);
  }, [_]);
  const O = (e) => {
    const r = f.get(e) ?? ($ && e ? he(e) : void 0);
    if (!r || r.id === n?.id) return;
    m === void 0 && Ee(r.id), T?.(r.id, r);
    let s;
    r.effort && (s = fe(R, r.effort.levels), s !== R && (l === void 0 && ee(s), E?.(s))), ne(`Now using ${r.name}${s ? `, ${W(s)} effort` : ""}`, n ? `Switched from ${n.name}` : `Picked ${r.name}`);
  }, Te = (e) => {
    e === d || !n || (l === void 0 && ee(e), E?.(e), ne(`${n.name}, ${W(e)} effort`, `Effort set to ${W(e)}`));
  }, oe = P(u);
  oe.current = u, Ae(() => {
    const e = ae.current, r = re.current, s = new Fe(0, { ...Qe, eps: 0.05 });
    let N = !1;
    const x = () => {
      e.style.width = `${s.x}px`;
    }, z = new Re((w) => (s.step(w), x(), !s.resting)), de = new ResizeObserver(() => {
      const w = Math.ceil(r.getBoundingClientRect().width);
      !N || oe.current ? (N = !0, z.stop(), s.snap(w), x()) : w !== s.target && (s.target = w, z.kick());
    });
    return de.observe(r), () => {
      de.disconnect(), z.stop();
    };
  }, []);
  const C = (e, r) => {
    const s = B.get(e.provider), N = e.mark ?? s?.mark, x = e.color ?? (e.mark ? void 0 : s?.color);
    return N ? /* @__PURE__ */ a(N, { className: r, style: x ? { color: x } : void 0 }) : /* @__PURE__ */ a(pe, { className: r });
  }, se = !n || Z || g.some((e) => e.id === n.id) ? void 0 : n.name, y = [
    {
      type: "radio",
      value: n?.id ?? "",
      onValueChange: O,
      options: [...g, ...n && Z ? [n] : []].map((e) => ({ value: e.id, label: e.name, description: e.blurb, icon: C(e, o.menuMark) }))
    }
  ];
  if (n?.effort && d) {
    const { levels: e, default: r } = n.effort;
    y.push({
      type: "submenu",
      label: "Effort",
      icon: /* @__PURE__ */ a(Pe, { className: o.menuIcon }),
      accessory: b[d].label,
      items: [
        {
          type: "radio",
          value: d,
          onValueChange: (s) => Te(s),
          options: e.map((s) => ({
            value: s,
            label: b[s].label,
            description: b[s].blurb,
            accessory: s === r ? "Default" : void 0
          }))
        }
      ]
    });
  }
  H.length && y.push({
    type: "submenu",
    label: "More models",
    icon: /* @__PURE__ */ a(Ue, { className: o.menuIcon }),
    accessory: se && /* @__PURE__ */ a("span", { className: o.menuValue, children: se }),
    items: H.map((e) => ({
      type: "radio",
      label: e.provider.name,
      value: n?.id ?? "",
      onValueChange: O,
      options: e.models.map((r) => ({ value: r.id, label: r.name, icon: C(r, o.compactMark), accessory: r.tag }))
    }))
  }), g.length && y[1] && (y[1].separatorBefore = !0);
  const M = J.trim(), Y = M.toLowerCase(), ce = Y ? t.filter((e) => [e.name, e.id, B.get(e.provider)?.name ?? ""].some((r) => r.toLowerCase().includes(Y))) : [], v = [];
  ce.length && v.push({
    type: "radio",
    value: n?.id ?? "",
    onValueChange: O,
    options: ce.map((e) => ({
      value: e.id,
      label: e.name,
      description: B.get(e.provider)?.name,
      icon: C(e, o.compactMark),
      accessory: e.tag
    }))
  }), $ && M && !f.has(M) && v.push({
    label: `Use "${M}"`,
    description: "A model id the list doesn't have",
    icon: /* @__PURE__ */ a(Ke, { className: o.menuIcon }),
    onSelect: () => O(M),
    separatorBefore: !0
  }), v.length || v.push({ type: "label", label: "No models match" });
  const ie = `${n?.id ?? ""}|${d ?? ""}`, le = n ? /* @__PURE__ */ c(D, { children: [
    /* @__PURE__ */ a("span", { className: o.triggerName, children: n.name }),
    d && /* @__PURE__ */ c(D, { children: [
      " ",
      /* @__PURE__ */ a("span", { className: o.triggerEffort, children: b[d].label })
    ] })
  ] }) : /* @__PURE__ */ a("span", { className: Q(o.triggerName, o.placeholder), children: ve }), j = n ? [
    ["Context", n.context === void 0 ? "Unknown" : yt(n.context)],
    ["Input", ue(n.price?.input)],
    ["Output", ue(n.price?.output)]
  ] : [];
  return n && $e && j.push(["Effort", d ? b[d].label : "Fixed"]), /* @__PURE__ */ c("div", { className: Q(o.root, Se), "data-layout": A, children: [
    /* @__PURE__ */ c("div", { className: o.stage, children: [
      /* @__PURE__ */ a(
        Be,
        {
          items: Y ? v : y,
          search: ye ? {
            label: "Search models",
            placeholder: $ ? "Search or type a model id" : "Search models",
            value: J,
            onValueChange: X
          } : void 0,
          side: "bottom",
          align: A === "field" ? "start" : "center",
          disabled: G,
          open: ge,
          defaultOpen: _e,
          onOpenChange: (e) => {
            e || X(""), be?.(e);
          },
          trigger: (
            // The pill's name is its own text with hidden words around it, "Model: Claude Opus 5.5 High effort", so it
            // always contains what a speech user reads, even beside a mark that draws letters. The menu popup says the rest.
            /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                id: Ne,
                className: o.trigger,
                "aria-labelledby": xe,
                "aria-describedby": we,
                disabled: G,
                children: [
                  /* @__PURE__ */ a("span", { className: o.srOnly, children: `${Me}: ` }),
                  /* @__PURE__ */ a("span", { className: o.triggerMark, "aria-hidden": "true", children: /* @__PURE__ */ a(I, { id: n?.id ?? "", className: o.triggerMarkLayer, from: "scale(0.9)", reduced: u, children: n ? C(n, o.mark) : /* @__PURE__ */ a(pe, { className: o.mark }) }) }),
                  /* @__PURE__ */ c("span", { ref: ae, className: o.triggerText, children: [
                    /* @__PURE__ */ a("span", { ref: re, "data-key": ie, className: Q(o.triggerInner, o.measure), "aria-hidden": "true", children: le }),
                    /* @__PURE__ */ a(I, { id: ie, className: o.triggerInner, from: "translateY(3px)", reduced: u, children: le })
                  ] }),
                  d && /* @__PURE__ */ a("span", { className: o.srOnly, children: " effort" }),
                  /* @__PURE__ */ a(De, { className: o.chevron })
                ]
              }
            )
          )
        }
      ),
      ke && n && /* @__PURE__ */ c("section", { className: o.summary, "aria-label": "Selected model", children: [
        t.some((e) => e.description) && /* @__PURE__ */ a("div", { className: o.descriptionSlot, children: /* @__PURE__ */ a(I, { id: n.id, as: "p", className: o.description, from: "translateY(4px)", reduced: u, children: n.description }) }),
        /* @__PURE__ */ a("dl", { className: o.facts, "data-count": j.length, children: j.map(([e, r]) => /* @__PURE__ */ c("div", { className: o.fact, children: [
          /* @__PURE__ */ a("dt", { children: e }),
          /* @__PURE__ */ a("dd", { children: /* @__PURE__ */ a("span", { className: o.swap, children: /* @__PURE__ */ a(I, { id: r, from: "translateY(3px)", reduced: u, children: r }) }) })
        ] }, e)) }),
        q && /* @__PURE__ */ a("p", { className: o.note, children: q }),
        A === "showcase" && /* @__PURE__ */ a("div", { className: o.changeSlot, children: /* @__PURE__ */ a(I, { id: _ ? `c${_.n}` : "none", as: "p", className: o.change, from: "translateY(4px)", reduced: u, children: _ && /* @__PURE__ */ c(D, { children: [
          /* @__PURE__ */ a(ze, {}),
          _.text
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ a("p", { className: o.srOnly, role: "status", "aria-live": "polite", children: Ce })
  ] });
}
export {
  Et as ModelPicker
};
