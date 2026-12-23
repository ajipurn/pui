import "./model-picker.css";
import "./pui-foundation.css";
import { jsx as o, jsxs as d, Fragment as U } from "react/jsx-runtime";
import { useMemo as V, useState as I, useRef as G, useEffect as Re, useLayoutEffect as ze } from "react";
import { buttonClass as De } from "./button.js";
import { DropdownMenu as Ye } from "./dropdown-menu.js";
import { S as Ae, T as Pe } from "./chunks/spring-COn8k6aB.js";
import { u as je } from "./chunks/use-reduced-motion-D6botKIT.js";
import { c as He } from "./chunks/control.module-Dnxrmv0v.js";
import { IconCheck as Ue, IconChevronDown as Ge, IconGauge as Ke, IconStack2 as Qe, IconBox as qe, IconPlus as We } from "@tabler/icons-react";
import { S as Xe } from "./chunks/swap-BgkkopKK.js";
/* empty css                               */
const k = (r) => ({ className: c }) => /* @__PURE__ */ o(r, { className: c, "aria-hidden": "true" }), Je = k(Ue), Ze = k(Ge), et = k(Ke), tt = k(Qe), ue = k(qe), nt = k(We), at = { omega: 23.5, zeta: 0.94 }, K = "cubic-bezier(0.22, 1, 0.36, 1)", Q = ["low", "medium", "high", "xhigh", "max"], b = {
  low: { label: "Low", short: "Low", blurb: "Quickest answers" },
  medium: { label: "Medium", short: "Med", blurb: "Balanced speed and depth" },
  high: { label: "High", short: "High", blurb: "Thinks longer" },
  xhigh: { label: "Extra high", short: "XHigh", blurb: "Thinks much longer" },
  max: { label: "Max", short: "Max", blurb: "Deepest thinking, slowest" }
};
function E({ id: r, children: c, as: m = "span", className: h, from: p, reduced: F }) {
  return /* @__PURE__ */ o(
    Xe,
    {
      swapKey: r,
      bare: !0,
      as: m,
      itemClassName: h,
      reduced: F,
      onEnter: (i) => {
        i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: K }), i.animate([{ transform: p }, { transform: "none" }], { duration: 180, easing: K });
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
const rt = "_root_1yhan_2", ot = "_stage_1yhan_26", st = "_trigger_1yhan_38", ct = "_triggerMark_1yhan_86", it = "_triggerMarkLayer_1yhan_94", lt = "_mark_1yhan_99", dt = "_triggerText_1yhan_105", mt = "_triggerInner_1yhan_112", ht = "_measure_1yhan_127", ut = "_triggerName_1yhan_136", pt = "_placeholder_1yhan_143", ft = "_triggerEffort_1yhan_148", gt = "_chevron_1yhan_153", _t = "_summary_1yhan_168", yt = "_descriptionSlot_1yhan_176", bt = "_description_1yhan_176", kt = "_facts_1yhan_193", Nt = "_fact_1yhan_193", vt = "_swap_1yhan_251", xt = "_note_1yhan_264", Mt = "_changeSlot_1yhan_271", wt = "_change_1yhan_271", St = "_inline_1yhan_343", It = "_srOnly_1yhan_377", Et = "_menuMark_1yhan_389", $t = "_compactMark_1yhan_396", Ct = "_menuIcon_1yhan_397", Ot = "_menuValue_1yhan_404", a = {
  root: rt,
  stage: ot,
  trigger: st,
  triggerMark: ct,
  triggerMarkLayer: it,
  mark: lt,
  triggerText: dt,
  triggerInner: mt,
  measure: ht,
  triggerName: ut,
  placeholder: pt,
  triggerEffort: ft,
  chevron: gt,
  summary: _t,
  descriptionSlot: yt,
  description: bt,
  facts: kt,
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
}, B = (...r) => r.filter(Boolean).join(" "), q = (r) => b[r].label.toLowerCase(), pe = (r) => String(Math.round(r * 10) / 10), Tt = (r) => r >= 1e6 ? `${pe(r / 1e6)}M tokens` : `${pe(r / 1e3)}K tokens`, fe = (r) => r === void 0 ? "Unpriced" : `$${r.toFixed(2)}`, ge = (r) => ({ id: r, name: r, provider: "", blurb: "Custom model" });
function _e(r, c) {
  if (c.includes(r)) return r;
  const m = Q.indexOf(r);
  return c.reduce((h, p) => Math.abs(Q.indexOf(p) - m) < Math.abs(Q.indexOf(h) - m) ? p : h, c[0]);
}
function jt({
  models: r,
  providers: c,
  featured: m,
  value: h,
  defaultValue: p,
  onValueChange: F,
  effort: i,
  defaultEffort: R,
  onEffortChange: $,
  open: ye,
  defaultOpen: be = !1,
  onOpenChange: ke,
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
  const u = je(), f = V(() => new Map(r.map((e) => [e.id, e])), [r]), z = V(() => new Map(c.map((e) => [e.id, e])), [c]), g = V(() => (m ?? r.slice(0, 4).map((t) => t.id)).map((t) => f.get(t)).filter((t) => !!t), [m, r, f]), J = V(() => {
    const e = new Set(g.map((t) => t.id));
    return c.map((t) => ({ provider: t, models: r.filter((s) => s.provider === t.id && !e.has(s.id)) })).filter((t) => t.models.length);
  }, [c, r, g]), [Ce, Oe] = I(() => p ?? g[0]?.id ?? r[0].id), D = h ?? Ce, n = D === "" ? void 0 : f.get(D) ?? (C ? ge(D) : r[0]), Z = !!n && !f.has(n.id), Te = r.some((e) => e.effort), [ee, te] = I(""), [Le, ne] = I(() => R ?? n?.effort?.default ?? "medium"), Y = i ?? Le, l = n?.effort ? _e(Y, n.effort.levels) : void 0, [Ve, Be] = I(""), [_, ae] = I(null), re = G(null), oe = G(null), se = (e, t) => {
    Be(e), ae((s) => ({ n: (s?.n ?? 0) + 1, text: t }));
  };
  Re(() => {
    if (!_) return;
    const e = setTimeout(() => ae(null), 2600);
    return () => clearTimeout(e);
  }, [_]);
  const T = (e) => {
    const t = f.get(e) ?? (C && e ? ge(e) : void 0);
    if (!t || t.id === n?.id) return;
    h === void 0 && Oe(t.id), F?.(t.id, t);
    let s;
    t.effort && (s = _e(Y, t.effort.levels), s !== Y && (i === void 0 && ne(s), $?.(s))), se(`Now using ${t.name}${s ? `, ${q(s)} effort` : ""}`, n ? `Switched from ${n.name}` : `Picked ${t.name}`);
  }, Fe = (e) => {
    e === l || !n || (i === void 0 && ne(e), $?.(e), se(`${n.name}, ${q(e)} effort`, `Effort set to ${q(e)}`));
  }, ce = G(u);
  ce.current = u, ze(() => {
    const e = re.current, t = oe.current, s = new Ae(0, { ...at, eps: 0.05 });
    let M = !1;
    const w = () => {
      e.style.width = `${s.x}px`;
    }, H = new Pe((S) => (s.step(S), w(), !s.resting)), he = new ResizeObserver(() => {
      const S = Math.ceil(t.getBoundingClientRect().width);
      !M || ce.current ? (M = !0, H.stop(), s.snap(S), w()) : S !== s.target && (s.target = S, H.kick());
    });
    return he.observe(t), () => {
      he.disconnect(), H.stop();
    };
  }, []);
  const L = (e, t) => {
    const s = z.get(e.provider), M = e.mark ?? s?.mark, w = e.color ?? (e.mark ? void 0 : s?.color);
    return M ? /* @__PURE__ */ o(M, { className: t, style: w ? { color: w } : void 0 }) : /* @__PURE__ */ o(ue, { className: t });
  }, ie = !n || Z || g.some((e) => e.id === n.id) ? void 0 : n.name, N = [
    {
      type: "radio",
      value: n?.id ?? "",
      onValueChange: T,
      options: [...g, ...n && Z ? [n] : []].map((e) => ({ value: e.id, label: e.name, description: e.blurb, icon: L(e, a.menuMark) }))
    }
  ];
  if (n?.effort && l) {
    const { levels: e, default: t } = n.effort;
    N.push({
      type: "submenu",
      label: "Effort",
      icon: /* @__PURE__ */ o(et, { className: a.menuIcon }),
      accessory: b[l].label,
      items: [
        {
          type: "radio",
          value: l,
          onValueChange: (s) => Fe(s),
          options: e.map((s) => ({
            value: s,
            label: b[s].label,
            description: b[s].blurb,
            accessory: s === t ? "Default" : void 0
          }))
        }
      ]
    });
  }
  J.length && N.push({
    type: "submenu",
    label: "More models",
    icon: /* @__PURE__ */ o(tt, { className: a.menuIcon }),
    accessory: ie && /* @__PURE__ */ o("span", { className: a.menuValue, children: ie }),
    items: J.map((e) => ({
      type: "radio",
      label: e.provider.name,
      value: n?.id ?? "",
      onValueChange: T,
      options: e.models.map((t) => ({ value: t.id, label: t.name, icon: L(t, a.compactMark), accessory: t.tag }))
    }))
  }), g.length && N[1] && (N[1].separatorBefore = !0);
  const v = ee.trim(), A = v.toLowerCase(), le = A ? r.filter((e) => [e.name, e.id, z.get(e.provider)?.name ?? ""].some((t) => t.toLowerCase().includes(A))) : [], x = [];
  le.length && x.push({
    type: "radio",
    value: n?.id ?? "",
    onValueChange: T,
    options: le.map((e) => ({
      value: e.id,
      label: e.name,
      description: z.get(e.provider)?.name,
      icon: L(e, a.compactMark),
      accessory: e.tag
    }))
  }), C && v && !f.has(v) && x.push({
    label: `Use "${v}"`,
    description: "A model id the list doesn't have",
    icon: /* @__PURE__ */ o(nt, { className: a.menuIcon }),
    onSelect: () => T(v),
    separatorBefore: !0
  }), x.length || x.push({ type: "label", label: "No models match" });
  const y = O === "inline", P = xe ?? (y ? "sm" : "md"), de = `${n?.id ?? ""}|${l ?? ""}`, me = n ? /* @__PURE__ */ d(U, { children: [
    /* @__PURE__ */ o("span", { className: a.triggerName, children: y ? n.shortName ?? n.name : n.name }),
    l && /* @__PURE__ */ d(U, { children: [
      " ",
      /* @__PURE__ */ o("span", { className: a.triggerEffort, children: b[l][y ? "short" : "label"] })
    ] })
  ] }) : /* @__PURE__ */ o("span", { className: B(a.triggerName, a.placeholder), children: we }), j = n ? [
    ["Context", n.context === void 0 ? "Unknown" : Tt(n.context)],
    ["Input", fe(n.price?.input)],
    ["Output", fe(n.price?.output)]
  ] : [];
  return n && Te && j.push(["Effort", l ? b[l].label : "Fixed"]), /* @__PURE__ */ d("div", { className: B(a.root, $e), "data-layout": O, children: [
    /* @__PURE__ */ d("div", { className: a.stage, children: [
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
          align: O === "field" ? "start" : y ? "end" : "center",
          disabled: X,
          open: ye,
          defaultOpen: be,
          onOpenChange: (e) => {
            e || te(""), ke?.(e);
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
                className: y ? De({ size: P, variant: "secondary", className: a.inline }) : B(He[P], a.trigger),
                disabled: X,
                children: [
                  /* @__PURE__ */ o("span", { className: a.srOnly, children: `${Me}: ` }),
                  /* @__PURE__ */ o("span", { className: a.triggerMark, "aria-hidden": "true", children: /* @__PURE__ */ o(E, { id: n?.id ?? "", className: a.triggerMarkLayer, from: "scale(0.9)", reduced: u, children: n ? L(n, a.mark) : /* @__PURE__ */ o(ue, { className: a.mark }) }) }),
                  /* @__PURE__ */ d("span", { ref: re, className: a.triggerText, children: [
                    /* @__PURE__ */ o("span", { ref: oe, "data-key": de, className: B(a.triggerInner, a.measure), "aria-hidden": "true", children: me }),
                    /* @__PURE__ */ o(E, { id: de, className: a.triggerInner, from: "translateY(3px)", reduced: u, children: me })
                  ] }),
                  l && /* @__PURE__ */ o("span", { className: a.srOnly, children: " effort" }),
                  /* @__PURE__ */ o(Ze, { className: a.chevron })
                ]
              }
            )
          )
        }
      ),
      Ne && !y && n && /* @__PURE__ */ d("section", { className: a.summary, "aria-label": "Selected model", children: [
        r.some((e) => e.description) && /* @__PURE__ */ o("div", { className: a.descriptionSlot, children: /* @__PURE__ */ o(E, { id: n.id, as: "p", className: a.description, from: "translateY(4px)", reduced: u, children: n.description }) }),
        /* @__PURE__ */ o("dl", { className: a.facts, "data-count": j.length, children: j.map(([e, t]) => /* @__PURE__ */ d("div", { className: a.fact, children: [
          /* @__PURE__ */ o("dt", { children: e }),
          /* @__PURE__ */ o("dd", { children: /* @__PURE__ */ o("span", { className: a.swap, children: /* @__PURE__ */ o(E, { id: t, from: "translateY(3px)", reduced: u, children: t }) }) })
        ] }, e)) }),
        W && /* @__PURE__ */ o("p", { className: a.note, children: W }),
        O === "showcase" && /* @__PURE__ */ o("div", { className: a.changeSlot, children: /* @__PURE__ */ o(E, { id: _ ? `c${_.n}` : "none", as: "p", className: a.change, from: "translateY(4px)", reduced: u, children: _ && /* @__PURE__ */ d(U, { children: [
          /* @__PURE__ */ o(Je, {}),
          _.text
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ o("p", { className: a.srOnly, role: "status", "aria-live": "polite", children: Ve })
  ] });
}
export {
  jt as ModelPicker
};
