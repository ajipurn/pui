import "./model-picker.css";
import "./pui-foundation.css";
import { jsx as o, jsxs as d, Fragment as U } from "react/jsx-runtime";
import { useMemo as V, useState as I, useRef as G, useEffect as Re, useLayoutEffect as ze } from "react";
import { buttonClass as De } from "./button.js";
import { DropdownMenu as Ye } from "./dropdown-menu.js";
import { S as Ae, T as Pe } from "./chunks/spring-D7E6BJgv.js";
import { u as je } from "./chunks/use-reduced-motion-D6botKIT.js";
import { c as He } from "./chunks/control.module-Dnxrmv0v.js";
import { IconCheck as Ue, IconChevronDown as Ge, IconGauge as Ke, IconStack2 as Qe, IconBox as qe, IconPlus as We } from "@tabler/icons-react";
import { S as Xe } from "./chunks/swap-HkFMuNJ0.js";
/* empty css                               */
const y = (r) => ({ className: c }) => /* @__PURE__ */ o(r, { className: c, "aria-hidden": "true" }), Je = y(Ue), Ze = y(Ge), et = y(Ke), tt = y(Qe), pe = y(qe), at = y(We), nt = { omega: 23.5, zeta: 0.94 }, K = "cubic-bezier(0.22, 1, 0.36, 1)", Q = ["low", "medium", "high", "xhigh", "max"], k = {
  low: { label: "Low", short: "Low", blurb: "Quickest answers" },
  medium: { label: "Medium", short: "Med", blurb: "Balanced speed and depth" },
  high: { label: "High", short: "High", blurb: "Thinks longer" },
  xhigh: { label: "Extra high", short: "XHigh", blurb: "Thinks much longer" },
  max: { label: "Max", short: "Max", blurb: "Deepest thinking, slowest" }
};
function E({ id: r, children: c, as: m = "span", className: u, from: f, reduced: F }) {
  return /* @__PURE__ */ o(
    Xe,
    {
      swapKey: r,
      bare: !0,
      as: m,
      itemClassName: u,
      reduced: F,
      onEnter: (i) => {
        i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: K }), i.animate([{ transform: f }, { transform: "none" }], { duration: 180, easing: K });
      },
      onExit: (i) => {
        const R = getComputedStyle(i).opacity;
        for (const $ of i.getAnimations()) $.cancel();
        i.animate([{ opacity: R }, { opacity: 0 }], { duration: 100, easing: K, fill: "forwards" });
      },
      children: c
    }
  );
}
const rt = "_root_1bb6a_2", ot = "_stage_1bb6a_26", st = "_trigger_1bb6a_38", ct = "_triggerMark_1bb6a_85", it = "_triggerMarkLayer_1bb6a_93", lt = "_mark_1bb6a_98", dt = "_triggerText_1bb6a_104", mt = "_triggerInner_1bb6a_111", ut = "_measure_1bb6a_126", pt = "_triggerName_1bb6a_135", ft = "_placeholder_1bb6a_142", gt = "_triggerEffort_1bb6a_147", ht = "_chevron_1bb6a_152", bt = "_summary_1bb6a_167", _t = "_descriptionSlot_1bb6a_175", kt = "_description_1bb6a_175", yt = "_facts_1bb6a_192", Nt = "_fact_1bb6a_192", vt = "_swap_1bb6a_250", xt = "_note_1bb6a_263", Mt = "_changeSlot_1bb6a_270", wt = "_change_1bb6a_270", St = "_inline_1bb6a_342", It = "_srOnly_1bb6a_376", Et = "_menuMark_1bb6a_388", $t = "_compactMark_1bb6a_395", Ct = "_menuIcon_1bb6a_396", Ot = "_menuValue_1bb6a_403", n = {
  root: rt,
  stage: ot,
  trigger: st,
  triggerMark: ct,
  triggerMarkLayer: it,
  mark: lt,
  triggerText: dt,
  triggerInner: mt,
  measure: ut,
  triggerName: pt,
  placeholder: ft,
  triggerEffort: gt,
  chevron: ht,
  summary: bt,
  descriptionSlot: _t,
  description: kt,
  facts: yt,
  fact: Nt,
  swap: vt,
  note: xt,
  changeSlot: Mt,
  change: wt,
  inline: St,
  srOnly: It,
  menuMark: Et,
  compactMark: $t,
  menuIcon: Ct,
  menuValue: Ot
}, B = (...r) => r.filter(Boolean).join(" "), q = (r) => k[r].label.toLowerCase(), fe = (r) => String(Math.round(r * 10) / 10), Tt = (r) => r >= 1e6 ? `${fe(r / 1e6)}M tokens` : `${fe(r / 1e3)}K tokens`, ge = (r) => r === void 0 ? "Unpriced" : `$${r.toFixed(2)}`, he = (r) => ({ id: r, name: r, provider: "", blurb: "Custom model" });
function be(r, c) {
  if (c.includes(r)) return r;
  const m = Q.indexOf(r);
  return c.reduce((u, f) => Math.abs(Q.indexOf(f) - m) < Math.abs(Q.indexOf(u) - m) ? f : u, c[0]);
}
function jt({
  models: r,
  providers: c,
  featured: m,
  value: u,
  defaultValue: f,
  onValueChange: F,
  effort: i,
  defaultEffort: R,
  onEffortChange: $,
  open: _e,
  defaultOpen: ke = !1,
  onOpenChange: ye,
  showSummary: Ne = !0,
  note: W = "Prices per million tokens",
  searchable: ve = !1,
  allowCustom: C = !1,
  layout: O = "showcase",
  size: xe,
  label: Me = "Model",
  placeholder: we = "Choose a model",
  id: Se,
  "aria-labelledby": Ie,
  "aria-describedby": Ee,
  disabled: X,
  className: $e
}) {
  const p = je(), g = V(() => new Map(r.map((e) => [e.id, e])), [r]), z = V(() => new Map(c.map((e) => [e.id, e])), [c]), h = V(() => (m ?? r.slice(0, 4).map((t) => t.id)).map((t) => g.get(t)).filter((t) => !!t), [m, r, g]), J = V(() => {
    const e = new Set(h.map((t) => t.id));
    return c.map((t) => ({ provider: t, models: r.filter((s) => s.provider === t.id && !e.has(s.id)) })).filter((t) => t.models.length);
  }, [c, r, h]), [Ce, Oe] = I(() => f ?? h[0]?.id ?? r[0].id), D = u ?? Ce, a = D === "" ? void 0 : g.get(D) ?? (C ? he(D) : r[0]), Z = !!a && !g.has(a.id), Te = r.some((e) => e.effort), [ee, te] = I(""), [Le, ae] = I(() => R ?? a?.effort?.default ?? "medium"), Y = i ?? Le, l = a?.effort ? be(Y, a.effort.levels) : void 0, [Ve, Be] = I(""), [b, ne] = I(null), re = G(null), oe = G(null), se = (e, t) => {
    Be(e), ne((s) => ({ n: (s?.n ?? 0) + 1, text: t }));
  };
  Re(() => {
    if (!b) return;
    const e = setTimeout(() => ne(null), 2600);
    return () => clearTimeout(e);
  }, [b]);
  const T = (e) => {
    const t = g.get(e) ?? (C && e ? he(e) : void 0);
    if (!t || t.id === a?.id) return;
    u === void 0 && Oe(t.id), F?.(t.id, t);
    let s;
    t.effort && (s = be(Y, t.effort.levels), s !== Y && (i === void 0 && ae(s), $?.(s))), se(`Now using ${t.name}${s ? `, ${q(s)} effort` : ""}`, a ? `Switched from ${a.name}` : `Picked ${t.name}`);
  }, Fe = (e) => {
    e === l || !a || (i === void 0 && ae(e), $?.(e), se(`${a.name}, ${q(e)} effort`, `Effort set to ${q(e)}`));
  }, ce = G(p);
  ce.current = p, ze(() => {
    const e = re.current, t = oe.current, s = new Ae(0, { ...nt, eps: 0.05 });
    let M = !1;
    const w = () => {
      e.style.width = `${s.x}px`;
    }, H = new Pe((S) => (s.step(S), w(), !s.resting)), ue = new ResizeObserver(() => {
      const S = Math.ceil(t.getBoundingClientRect().width);
      !M || ce.current ? (M = !0, H.stop(), s.snap(S), w()) : S !== s.target && (s.target = S, H.kick());
    });
    return ue.observe(t), () => {
      ue.disconnect(), H.stop();
    };
  }, []);
  const L = (e, t) => {
    const s = z.get(e.provider), M = e.mark ?? s?.mark, w = e.color ?? (e.mark ? void 0 : s?.color);
    return M ? /* @__PURE__ */ o(M, { className: t, style: w ? { color: w } : void 0 }) : /* @__PURE__ */ o(pe, { className: t });
  }, ie = !a || Z || h.some((e) => e.id === a.id) ? void 0 : a.name, N = [
    {
      type: "radio",
      value: a?.id ?? "",
      onValueChange: T,
      options: [...h, ...a && Z ? [a] : []].map((e) => ({ value: e.id, label: e.name, description: e.blurb, icon: L(e, n.menuMark) }))
    }
  ];
  if (a?.effort && l) {
    const { levels: e, default: t } = a.effort;
    N.push({
      type: "submenu",
      label: "Effort",
      icon: /* @__PURE__ */ o(et, { className: n.menuIcon }),
      accessory: k[l].label,
      items: [
        {
          type: "radio",
          value: l,
          onValueChange: (s) => Fe(s),
          options: e.map((s) => ({
            value: s,
            label: k[s].label,
            description: k[s].blurb,
            accessory: s === t ? "Default" : void 0
          }))
        }
      ]
    });
  }
  J.length && N.push({
    type: "submenu",
    label: "More models",
    icon: /* @__PURE__ */ o(tt, { className: n.menuIcon }),
    accessory: ie && /* @__PURE__ */ o("span", { className: n.menuValue, children: ie }),
    items: J.map((e) => ({
      type: "radio",
      label: e.provider.name,
      value: a?.id ?? "",
      onValueChange: T,
      options: e.models.map((t) => ({ value: t.id, label: t.name, icon: L(t, n.compactMark), accessory: t.tag }))
    }))
  }), h.length && N[1] && (N[1].separatorBefore = !0);
  const v = ee.trim(), A = v.toLowerCase(), le = A ? r.filter((e) => [e.name, e.id, z.get(e.provider)?.name ?? ""].some((t) => t.toLowerCase().includes(A))) : [], x = [];
  le.length && x.push({
    type: "radio",
    value: a?.id ?? "",
    onValueChange: T,
    options: le.map((e) => ({
      value: e.id,
      label: e.name,
      description: z.get(e.provider)?.name,
      icon: L(e, n.compactMark),
      accessory: e.tag
    }))
  }), C && v && !g.has(v) && x.push({
    label: `Use "${v}"`,
    description: "A model id the list doesn't have",
    icon: /* @__PURE__ */ o(at, { className: n.menuIcon }),
    onSelect: () => T(v),
    separatorBefore: !0
  }), x.length || x.push({ type: "label", label: "No models match" });
  const _ = O === "inline", P = xe ?? (_ ? "sm" : "md"), de = `${a?.id ?? ""}|${l ?? ""}`, me = a ? /* @__PURE__ */ d(U, { children: [
    /* @__PURE__ */ o("span", { className: n.triggerName, children: _ ? a.shortName ?? a.name : a.name }),
    l && /* @__PURE__ */ d(U, { children: [
      " ",
      /* @__PURE__ */ o("span", { className: n.triggerEffort, children: k[l][_ ? "short" : "label"] })
    ] })
  ] }) : /* @__PURE__ */ o("span", { className: B(n.triggerName, n.placeholder), children: we }), j = a ? [
    ["Context", a.context === void 0 ? "Unknown" : Tt(a.context)],
    ["Input", ge(a.price?.input)],
    ["Output", ge(a.price?.output)]
  ] : [];
  return a && Te && j.push(["Effort", l ? k[l].label : "Fixed"]), /* @__PURE__ */ d("div", { className: B(n.root, $e), "data-layout": O, children: [
    /* @__PURE__ */ d("div", { className: n.stage, children: [
      /* @__PURE__ */ o(
        Ye,
        {
          items: A ? x : N,
          search: ve ? {
            label: "Search models",
            placeholder: C ? "Search or type a model id" : "Search models",
            value: ee,
            onValueChange: te
          } : void 0,
          side: "bottom",
          align: O === "field" ? "start" : _ ? "end" : "center",
          disabled: X,
          open: _e,
          defaultOpen: ke,
          onOpenChange: (e) => {
            e || te(""), ye?.(e);
          },
          trigger: (
            // The pill's name is its own text with hidden words around it, "Model: Claude Opus 5.5 High effort", so it
            // always contains what a speech user reads, even beside a mark that draws letters. The menu popup says the rest.
            /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                id: Se,
                "aria-labelledby": Ie,
                "aria-describedby": Ee,
                "data-size": P,
                className: _ ? De({ size: P, variant: "secondary", className: n.inline }) : B(He[P], n.trigger),
                disabled: X,
                children: [
                  /* @__PURE__ */ o("span", { className: n.srOnly, children: `${Me}: ` }),
                  /* @__PURE__ */ o("span", { className: n.triggerMark, "aria-hidden": "true", children: /* @__PURE__ */ o(E, { id: a?.id ?? "", className: n.triggerMarkLayer, from: "scale(0.9)", reduced: p, children: a ? L(a, n.mark) : /* @__PURE__ */ o(pe, { className: n.mark }) }) }),
                  /* @__PURE__ */ d("span", { ref: re, className: n.triggerText, children: [
                    /* @__PURE__ */ o("span", { ref: oe, "data-key": de, className: B(n.triggerInner, n.measure), "aria-hidden": "true", children: me }),
                    /* @__PURE__ */ o(E, { id: de, className: n.triggerInner, from: "translateY(3px)", reduced: p, children: me })
                  ] }),
                  l && /* @__PURE__ */ o("span", { className: n.srOnly, children: " effort" }),
                  /* @__PURE__ */ o(Ze, { className: n.chevron })
                ]
              }
            )
          )
        }
      ),
      Ne && !_ && a && /* @__PURE__ */ d("section", { className: n.summary, "aria-label": "Selected model", children: [
        r.some((e) => e.description) && /* @__PURE__ */ o("div", { className: n.descriptionSlot, children: /* @__PURE__ */ o(E, { id: a.id, as: "p", className: n.description, from: "translateY(4px)", reduced: p, children: a.description }) }),
        /* @__PURE__ */ o("dl", { className: n.facts, "data-count": j.length, children: j.map(([e, t]) => /* @__PURE__ */ d("div", { className: n.fact, children: [
          /* @__PURE__ */ o("dt", { children: e }),
          /* @__PURE__ */ o("dd", { children: /* @__PURE__ */ o("span", { className: n.swap, children: /* @__PURE__ */ o(E, { id: t, from: "translateY(3px)", reduced: p, children: t }) }) })
        ] }, e)) }),
        W && /* @__PURE__ */ o("p", { className: n.note, children: W }),
        O === "showcase" && /* @__PURE__ */ o("div", { className: n.changeSlot, children: /* @__PURE__ */ o(E, { id: b ? `c${b.n}` : "none", as: "p", className: n.change, from: "translateY(4px)", reduced: p, children: b && /* @__PURE__ */ d(U, { children: [
          /* @__PURE__ */ o(Je, {}),
          b.text
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ o("p", { className: n.srOnly, role: "status", "aria-live": "polite", children: Ve })
  ] });
}
export {
  jt as ModelPicker
};
