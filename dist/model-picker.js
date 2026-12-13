import "./model-picker.css";
import "./pui-foundation.css";
import { jsxs as c, jsx as a, Fragment as j } from "react/jsx-runtime";
import { useMemo as O, useState as z, useRef as D, useEffect as Le, useLayoutEffect as Te } from "react";
import { DropdownMenu as Ve } from "./dropdown-menu.js";
import { S as Ae, T as Be } from "./chunks/spring-D7E6BJgv.js";
import { u as Fe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { S as Re } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
function b({ className: t, children: i }) {
  return /* @__PURE__ */ a("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: t, "aria-hidden": "true", children: i });
}
const Ye = ({ className: t }) => /* @__PURE__ */ a(b, { className: t, children: /* @__PURE__ */ a("path", { d: "M20 6 9 17l-5-5" }) }), je = ({ className: t }) => /* @__PURE__ */ a(b, { className: t, children: /* @__PURE__ */ a("path", { d: "m6 9 6 6 6-6" }) }), De = ({ className: t }) => /* @__PURE__ */ c(b, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "m12 14 4-4" }),
  /* @__PURE__ */ a("path", { d: "M3.34 19a10 10 0 1 1 17.32 0" })
] }), Pe = ({ className: t }) => /* @__PURE__ */ c(b, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }),
  /* @__PURE__ */ a("path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }),
  /* @__PURE__ */ a("path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" })
] }), me = ({ className: t }) => /* @__PURE__ */ c(b, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }),
  /* @__PURE__ */ a("path", { d: "m3.3 7 8.7 5 8.7-5" }),
  /* @__PURE__ */ a("path", { d: "M12 22V12" })
] }), Ue = ({ className: t }) => /* @__PURE__ */ c(b, { className: t, children: [
  /* @__PURE__ */ a("path", { d: "M5 12h14" }),
  /* @__PURE__ */ a("path", { d: "M12 5v14" })
] }), Ke = { omega: 23.5, zeta: 0.94 }, P = "cubic-bezier(0.22, 1, 0.36, 1)", U = ["low", "medium", "high", "xhigh", "max"], v = {
  low: { label: "Low", blurb: "Quickest answers" },
  medium: { label: "Medium", blurb: "Balanced speed and depth" },
  high: { label: "High", blurb: "Thinks longer" },
  xhigh: { label: "Extra high", blurb: "Thinks much longer" },
  max: { label: "Max", blurb: "Deepest thinking, slowest" }
};
function S({ id: t, children: i, as: m = "span", className: u, from: h, reduced: C }) {
  return /* @__PURE__ */ a(
    Re,
    {
      swapKey: t,
      bare: !0,
      as: m,
      itemClassName: u,
      reduced: C,
      onEnter: (l) => {
        l.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: P }), l.animate([{ transform: h }, { transform: "none" }], { duration: 180, easing: P });
      },
      onExit: (l) => {
        const L = getComputedStyle(l).opacity;
        for (const q of l.getAnimations()) q.cancel();
        l.animate([{ opacity: L }, { opacity: 0 }], { duration: 100, easing: P, fill: "forwards" });
      },
      children: i
    }
  );
}
const Qe = "_root_1qvdz_2", We = "_stage_1qvdz_26", Ge = "_trigger_1qvdz_37", He = "_triggerMark_1qvdz_84", Ze = "_triggerMarkLayer_1qvdz_92", Je = "_mark_1qvdz_97", Xe = "_triggerText_1qvdz_103", et = "_triggerInner_1qvdz_110", tt = "_measure_1qvdz_125", at = "_triggerName_1qvdz_134", rt = "_placeholder_1qvdz_141", nt = "_triggerEffort_1qvdz_146", ot = "_chevron_1qvdz_151", st = "_summary_1qvdz_166", ct = "_descriptionSlot_1qvdz_174", it = "_description_1qvdz_174", lt = "_facts_1qvdz_191", dt = "_fact_1qvdz_191", mt = "_swap_1qvdz_249", ut = "_note_1qvdz_262", pt = "_changeSlot_1qvdz_269", ht = "_change_1qvdz_269", ft = "_srOnly_1qvdz_325", gt = "_menuMark_1qvdz_337", _t = "_compactMark_1qvdz_344", vt = "_menuIcon_1qvdz_345", bt = "_menuValue_1qvdz_352", o = {
  root: Qe,
  stage: We,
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
  swap: mt,
  note: ut,
  changeSlot: pt,
  change: ht,
  srOnly: ft,
  menuMark: gt,
  compactMark: _t,
  menuIcon: vt,
  menuValue: bt
}, K = (...t) => t.filter(Boolean).join(" "), Q = (t) => v[t].label.toLowerCase(), ue = (t) => String(Math.round(t * 10) / 10), kt = (t) => t >= 1e6 ? `${ue(t / 1e6)}M tokens` : `${ue(t / 1e3)}K tokens`, pe = (t) => t === void 0 ? "Unpriced" : `$${t.toFixed(2)}`, he = (t) => ({ id: t, name: t, provider: "", blurb: "Custom model" });
function fe(t, i) {
  if (i.includes(t)) return t;
  const m = U.indexOf(t);
  return i.reduce((u, h) => Math.abs(U.indexOf(h) - m) < Math.abs(U.indexOf(u) - m) ? h : u, i[0]);
}
function qt({
  models: t,
  providers: i,
  featured: m,
  value: u,
  defaultValue: h,
  onValueChange: C,
  effort: l,
  defaultEffort: L,
  onEffortChange: q,
  open: ge,
  defaultOpen: _e = !1,
  onOpenChange: ve,
  showSummary: be = !0,
  note: W = "Prices per million tokens",
  searchable: ke = !1,
  allowCustom: I = !1,
  layout: T = "showcase",
  label: ye = "Model",
  placeholder: Me = "Choose a model",
  id: Ne,
  "aria-labelledby": xe,
  "aria-describedby": we,
  disabled: G,
  className: ze
}) {
  const p = Fe(), f = O(() => new Map(t.map((e) => [e.id, e])), [t]), V = O(() => new Map(i.map((e) => [e.id, e])), [i]), g = O(() => (m ?? t.slice(0, 4).map((r) => r.id)).map((r) => f.get(r)).filter((r) => !!r), [m, t, f]), H = O(() => {
    const e = new Set(g.map((r) => r.id));
    return i.map((r) => ({ provider: r, models: t.filter((s) => s.provider === r.id && !e.has(s.id)) })).filter((r) => r.models.length);
  }, [i, t, g]), [Se, qe] = z(() => h ?? g[0]?.id ?? t[0].id), A = u ?? Se, n = A === "" ? void 0 : f.get(A) ?? (I ? he(A) : t[0]), Z = !!n && !f.has(n.id), Ie = t.some((e) => e.effort), [J, X] = z(""), [Ee, ee] = z(() => L ?? n?.effort?.default ?? "medium"), B = l ?? Ee, d = n?.effort ? fe(B, n.effort.levels) : void 0, [$e, Oe] = z(""), [_, te] = z(null), ae = D(null), re = D(null), ne = (e, r) => {
    Oe(e), te((s) => ({ n: (s?.n ?? 0) + 1, text: r }));
  };
  Le(() => {
    if (!_) return;
    const e = setTimeout(() => te(null), 2600);
    return () => clearTimeout(e);
  }, [_]);
  const E = (e) => {
    const r = f.get(e) ?? (I && e ? he(e) : void 0);
    if (!r || r.id === n?.id) return;
    u === void 0 && qe(r.id), C?.(r.id, r);
    let s;
    r.effort && (s = fe(B, r.effort.levels), s !== B && (l === void 0 && ee(s), q?.(s))), ne(`Now using ${r.name}${s ? `, ${Q(s)} effort` : ""}`, n ? `Switched from ${n.name}` : `Picked ${r.name}`);
  }, Ce = (e) => {
    e === d || !n || (l === void 0 && ee(e), q?.(e), ne(`${n.name}, ${Q(e)} effort`, `Effort set to ${Q(e)}`));
  }, oe = D(p);
  oe.current = p, Te(() => {
    const e = ae.current, r = re.current, s = new Ae(0, { ...Ke, eps: 0.05 });
    let N = !1;
    const x = () => {
      e.style.width = `${s.x}px`;
    }, Y = new Be((w) => (s.step(w), x(), !s.resting)), de = new ResizeObserver(() => {
      const w = Math.ceil(r.getBoundingClientRect().width);
      !N || oe.current ? (N = !0, Y.stop(), s.snap(w), x()) : w !== s.target && (s.target = w, Y.kick());
    });
    return de.observe(r), () => {
      de.disconnect(), Y.stop();
    };
  }, []);
  const $ = (e, r) => {
    const s = V.get(e.provider), N = e.mark ?? s?.mark, x = e.color ?? (e.mark ? void 0 : s?.color);
    return N ? /* @__PURE__ */ a(N, { className: r, style: x ? { color: x } : void 0 }) : /* @__PURE__ */ a(me, { className: r });
  }, se = !n || Z || g.some((e) => e.id === n.id) ? void 0 : n.name, k = [
    {
      type: "radio",
      value: n?.id ?? "",
      onValueChange: E,
      options: [...g, ...n && Z ? [n] : []].map((e) => ({ value: e.id, label: e.name, description: e.blurb, icon: $(e, o.menuMark) }))
    }
  ];
  if (n?.effort && d) {
    const { levels: e, default: r } = n.effort;
    k.push({
      type: "submenu",
      label: "Effort",
      icon: /* @__PURE__ */ a(De, { className: o.menuIcon }),
      accessory: v[d].label,
      items: [
        {
          type: "radio",
          value: d,
          onValueChange: (s) => Ce(s),
          options: e.map((s) => ({
            value: s,
            label: v[s].label,
            description: v[s].blurb,
            accessory: s === r ? "Default" : void 0
          }))
        }
      ]
    });
  }
  H.length && k.push({
    type: "submenu",
    label: "More models",
    icon: /* @__PURE__ */ a(Pe, { className: o.menuIcon }),
    accessory: se && /* @__PURE__ */ a("span", { className: o.menuValue, children: se }),
    items: H.map((e) => ({
      type: "radio",
      label: e.provider.name,
      value: n?.id ?? "",
      onValueChange: E,
      options: e.models.map((r) => ({ value: r.id, label: r.name, icon: $(r, o.compactMark), accessory: r.tag }))
    }))
  }), g.length && k[1] && (k[1].separatorBefore = !0);
  const y = J.trim(), F = y.toLowerCase(), ce = F ? t.filter((e) => [e.name, e.id, V.get(e.provider)?.name ?? ""].some((r) => r.toLowerCase().includes(F))) : [], M = [];
  ce.length && M.push({
    type: "radio",
    value: n?.id ?? "",
    onValueChange: E,
    options: ce.map((e) => ({
      value: e.id,
      label: e.name,
      description: V.get(e.provider)?.name,
      icon: $(e, o.compactMark),
      accessory: e.tag
    }))
  }), I && y && !f.has(y) && M.push({
    label: `Use "${y}"`,
    description: "A model id the list doesn't have",
    icon: /* @__PURE__ */ a(Ue, { className: o.menuIcon }),
    onSelect: () => E(y),
    separatorBefore: !0
  }), M.length || M.push({ type: "label", label: "No models match" });
  const ie = `${n?.id ?? ""}|${d ?? ""}`, le = n ? /* @__PURE__ */ c(j, { children: [
    /* @__PURE__ */ a("span", { className: o.triggerName, children: n.name }),
    d && /* @__PURE__ */ c(j, { children: [
      " ",
      /* @__PURE__ */ a("span", { className: o.triggerEffort, children: v[d].label })
    ] })
  ] }) : /* @__PURE__ */ a("span", { className: K(o.triggerName, o.placeholder), children: Me }), R = n ? [
    ["Context", n.context === void 0 ? "Unknown" : kt(n.context)],
    ["Input", pe(n.price?.input)],
    ["Output", pe(n.price?.output)]
  ] : [];
  return n && Ie && R.push(["Effort", d ? v[d].label : "Fixed"]), /* @__PURE__ */ c("div", { className: K(o.root, ze), "data-layout": T, children: [
    /* @__PURE__ */ c("div", { className: o.stage, children: [
      /* @__PURE__ */ a(
        Ve,
        {
          items: F ? M : k,
          search: ke ? {
            label: "Search models",
            placeholder: I ? "Search or type a model id" : "Search models",
            value: J,
            onValueChange: X
          } : void 0,
          side: "bottom",
          align: T === "field" ? "start" : "center",
          disabled: G,
          open: ge,
          defaultOpen: _e,
          onOpenChange: (e) => {
            e || X(""), ve?.(e);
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
                  /* @__PURE__ */ a("span", { className: o.srOnly, children: `${ye}: ` }),
                  /* @__PURE__ */ a("span", { className: o.triggerMark, "aria-hidden": "true", children: /* @__PURE__ */ a(S, { id: n?.id ?? "", className: o.triggerMarkLayer, from: "scale(0.9)", reduced: p, children: n ? $(n, o.mark) : /* @__PURE__ */ a(me, { className: o.mark }) }) }),
                  /* @__PURE__ */ c("span", { ref: ae, className: o.triggerText, children: [
                    /* @__PURE__ */ a("span", { ref: re, "data-key": ie, className: K(o.triggerInner, o.measure), "aria-hidden": "true", children: le }),
                    /* @__PURE__ */ a(S, { id: ie, className: o.triggerInner, from: "translateY(3px)", reduced: p, children: le })
                  ] }),
                  d && /* @__PURE__ */ a("span", { className: o.srOnly, children: " effort" }),
                  /* @__PURE__ */ a(je, { className: o.chevron })
                ]
              }
            )
          )
        }
      ),
      be && n && /* @__PURE__ */ c("section", { className: o.summary, "aria-label": "Selected model", children: [
        t.some((e) => e.description) && /* @__PURE__ */ a("div", { className: o.descriptionSlot, children: /* @__PURE__ */ a(S, { id: n.id, as: "p", className: o.description, from: "translateY(4px)", reduced: p, children: n.description }) }),
        /* @__PURE__ */ a("dl", { className: o.facts, "data-count": R.length, children: R.map(([e, r]) => /* @__PURE__ */ c("div", { className: o.fact, children: [
          /* @__PURE__ */ a("dt", { children: e }),
          /* @__PURE__ */ a("dd", { children: /* @__PURE__ */ a("span", { className: o.swap, children: /* @__PURE__ */ a(S, { id: r, from: "translateY(3px)", reduced: p, children: r }) }) })
        ] }, e)) }),
        W && /* @__PURE__ */ a("p", { className: o.note, children: W }),
        T === "showcase" && /* @__PURE__ */ a("div", { className: o.changeSlot, children: /* @__PURE__ */ a(S, { id: _ ? `c${_.n}` : "none", as: "p", className: o.change, from: "translateY(4px)", reduced: p, children: _ && /* @__PURE__ */ c(j, { children: [
          /* @__PURE__ */ a(Ye, {}),
          _.text
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ a("p", { className: o.srOnly, role: "status", "aria-live": "polite", children: $e })
  ] });
}
export {
  qt as ModelPicker
};
