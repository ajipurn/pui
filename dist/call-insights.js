import "./call-insights.css";
import "./pui-foundation.css";
import { jsxs as a, jsx as e, Fragment as re } from "react/jsx-runtime";
import { useRef as T, useState as $, useCallback as ce, useLayoutEffect as ie, useEffect as P, useMemo as z } from "react";
import { Checkbox as oe } from "./checkbox.js";
import { u as le } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { r as de } from "./chunks/keyboard-CWo-RCLL.js";
import { u as me } from "./chunks/use-drag-DxpD1QCo.js";
import { IconButton as he } from "./button.js";
const pe = "_root_19gkq_1", ue = "_srOnly_19gkq_28", _e = "_num_19gkq_40", ge = "_section_19gkq_45", ke = "_sectionHead_19gkq_50", ye = "_sectionTitle_19gkq_59", Ne = "_sectionMeta_19gkq_76", fe = "_fixedTitle_19gkq_87", qe = "_share_19gkq_91", ve = "_shareName_19gkq_97", we = "_titleMark_19gkq_102", Te = "_model_19gkq_108", Me = "_header_19gkq_117", be = "_logo_19gkq_128", xe = "_headText_19gkq_140", $e = "_title_19gkq_102", Ce = "_meta_19gkq_154", Se = "_company_19gkq_166", Ie = "_platform_19gkq_172", Le = "_headAside_19gkq_179", Ae = "_risk_19gkq_185", Ee = "_riskFace_19gkq_211", Re = "_attendees_19gkq_240", Pe = "_mini_19gkq_245", Oe = "_bar_19gkq_273", De = "_segment_19gkq_286", He = "_legend_19gkq_296", Fe = "_legendItem_19gkq_305", je = "_swatch_19gkq_318", Ke = "_legendName_19gkq_325", Be = "_legendShare_19gkq_332", Ge = "_track_19gkq_338", We = "_rail_19gkq_343", Ue = "_railFill_19gkq_344", Ve = "_markers_19gkq_364", Ye = "_marker_19gkq_364", ze = "_play_19gkq_404", Xe = "_ticks_19gkq_420", Je = "_types_19gkq_431", Qe = "_type_19gkq_431", Ze = "_panel_19gkq_442", en = "_quotes_19gkq_451", nn = "_quote_19gkq_451", tn = "_quoteHead_19gkq_478", an = "_quoteName_19gkq_484", sn = "_quoteRole_19gkq_490", rn = "_quoteType_19gkq_499", cn = "_dot_19gkq_515", on = "_quoteText_19gkq_519", ln = "_player_19gkq_525", dn = "_playFace_19gkq_549", mn = "_playGlyph_19gkq_568", hn = "_spinner_19gkq_572", pn = "_waveSlot_19gkq_582", un = "_wave_19gkq_582", _n = "_bars_19gkq_603", gn = "_played_19gkq_623", kn = "_clipError_19gkq_631", yn = "_clipTime_19gkq_655", Nn = "_clipTotal_19gkq_663", fn = "_summary_19gkq_668", qn = "_summaryGhost_19gkq_672", vn = "_summaryText_19gkq_673", wn = "_thinking_19gkq_674", Tn = "_chunk_19gkq_688", Mn = "_summaryEmpty_19gkq_709", bn = "_steps_19gkq_715", xn = "_step_19gkq_715", $n = "_stepCheck_19gkq_730", Cn = "_stepLabel_19gkq_734", Sn = "_owner_19gkq_749", In = "_due_19gkq_758", Ln = "_platformName_19gkq_797", An = "_ownerName_19gkq_800", n = {
  root: pe,
  srOnly: ue,
  num: _e,
  section: ge,
  sectionHead: ke,
  sectionTitle: ye,
  sectionMeta: Ne,
  fixedTitle: fe,
  share: qe,
  shareName: ve,
  titleMark: we,
  model: Te,
  header: Me,
  logo: be,
  headText: xe,
  title: $e,
  meta: Ce,
  company: Se,
  platform: Ie,
  headAside: Le,
  risk: Ae,
  riskFace: Ee,
  attendees: Re,
  mini: Pe,
  bar: Oe,
  segment: De,
  legend: He,
  legendItem: Fe,
  swatch: je,
  legendName: Ke,
  legendShare: Be,
  track: Ge,
  rail: We,
  railFill: Ue,
  markers: Ve,
  marker: Ye,
  play: ze,
  ticks: Xe,
  types: Je,
  type: Qe,
  panel: Ze,
  quotes: en,
  quote: nn,
  quoteHead: tn,
  quoteName: an,
  quoteRole: sn,
  quoteType: rn,
  dot: cn,
  quoteText: on,
  player: ln,
  playFace: dn,
  playGlyph: mn,
  spinner: hn,
  waveSlot: pn,
  wave: un,
  bars: _n,
  played: gn,
  clipError: kn,
  clipTime: yn,
  clipTotal: Nn,
  summary: fn,
  summaryGhost: qn,
  summaryText: vn,
  thinking: wn,
  chunk: Tn,
  summaryEmpty: Mn,
  steps: bn,
  step: xn,
  stepCheck: $n,
  stepLabel: Cn,
  owner: Sn,
  due: In,
  platformName: Ln,
  ownerName: An
};
function A({ children: t, fill: i = "none", ...r }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      width: "14",
      height: "14",
      viewBox: "0 0 24 24",
      fill: i,
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      ...r,
      children: t
    }
  );
}
const En = (t) => /* @__PURE__ */ a(A, { ...t, children: [
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "2", y2: "22" }),
  /* @__PURE__ */ e("path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" })
] }), Rn = (t) => /* @__PURE__ */ a(A, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "m13 19 6-6" }),
  /* @__PURE__ */ e("path", { d: "M14.5 17.5 3.586 6.586A2 2 0 013 5.172V3h2.172a2 2 0 011.414.586L17.5 14.5" }),
  /* @__PURE__ */ e("path", { d: "m14.828 6.172 2.586-2.586A2 2 0 0118.828 3H21v2.172a2 2 0 01-.586 1.414l-2.586 2.586" }),
  /* @__PURE__ */ e("path", { d: "m16 16 4 4" }),
  /* @__PURE__ */ e("path", { d: "m19 21 2-2" }),
  /* @__PURE__ */ e("path", { d: "m5 14 4 4" }),
  /* @__PURE__ */ e("path", { d: "m5 21-2-2" }),
  /* @__PURE__ */ e("path", { d: "M7.5 16.5 4 20" })
] }), Pn = (t) => /* @__PURE__ */ a(A, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }),
  /* @__PURE__ */ e("path", { d: "M12 15h.01" }),
  /* @__PURE__ */ e("path", { d: "M12 7v4" })
] }), On = (t) => /* @__PURE__ */ a(A, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }),
  /* @__PURE__ */ e("path", { d: "M12 9v4" }),
  /* @__PURE__ */ e("path", { d: "M12 17h.01" })
] }), ne = (t) => /* @__PURE__ */ a(A, { ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Dn = (t) => /* @__PURE__ */ a(A, { ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Hn = (t) => /* @__PURE__ */ e(A, { fill: "currentColor", ...t, children: /* @__PURE__ */ e("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), Fn = (t) => /* @__PURE__ */ a(A, { fill: "currentColor", ...t, children: [
  /* @__PURE__ */ e("rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }),
  /* @__PURE__ */ e("rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" })
] }), jn = (t) => /* @__PURE__ */ a(A, { ...t, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), Kn = (t) => /* @__PURE__ */ a("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...t, children: [
  /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".3", strokeWidth: "2" }),
  /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
] }), W = {
  pricing: En,
  competitor: Rn,
  objection: Pn
}, Bn = {
  high: On,
  medium: ne,
  low: Dn
}, Gn = Array(52).fill(40), Wn = 500, Un = 0.01, G = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
function R(t) {
  const i = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), o = String(Math.floor(t % 60)).padStart(2, "0");
  return i ? `${i}:${String(r).padStart(2, "0")}:${o}` : `${String(r).padStart(2, "0")}:${o}`;
}
function Vn(t) {
  const { moment: i } = t, r = T(t);
  r.current = t;
  const [o, m] = $("idle"), [l, _] = $(0), f = T(null), N = T("idle"), g = T(0), s = T(!1), k = T(null), w = T(0), h = T(void 0), p = (y) => {
    N.current = y, m(y);
  }, q = ce(() => {
    const y = r.current.moment.clip;
    f.current?.style.setProperty("--p", String(y ? g.current / y : 0)), _(Math.floor(g.current + 1e-6));
  }, []), M = () => {
    cancelAnimationFrame(w.current), k.current?.abort(), k.current = null;
  };
  ie(() => (g.current = 0, s.current = !1, p("idle"), q(), () => {
    M(), clearTimeout(h.current);
  }), [i.id, q]);
  const b = () => {
    let y = performance.now();
    const c = (d) => {
      const v = Math.min(0.25, (d - y) / 1e3);
      y = d, r.current.running && (g.current += v);
      const L = r.current.moment.clip;
      if (g.current >= L) {
        g.current = L, q(), s.current = !1, p("idle"), h.current = setTimeout(() => {
          g.current = 0, q(), r.current.onEnded();
        }, Wn);
        return;
      }
      q(), w.current = requestAnimationFrame(c);
    };
    w.current = requestAnimationFrame(c);
  }, C = () => {
    const { moment: y, speakerName: c, announce: d } = r.current;
    clearTimeout(h.current), p("playing"), d(`Playing the ${R(y.at)} clip from ${c}.`), b();
  }, E = () => {
    const { moment: y, loadClip: c, announce: d } = r.current;
    if (M(), clearTimeout(h.current), g.current >= y.clip && (g.current = 0, q()), !c) {
      s.current = !0, C();
      return;
    }
    const v = new AbortController();
    k.current = v, p("loading"), c(y, v.signal).then(
      () => {
        v.signal.aborted || (k.current = null, s.current = !0, C());
      },
      () => {
        v.signal.aborted || (k.current = null, p("error"), d(`The ${R(y.at)} clip is unavailable.`));
      }
    );
  }, I = () => {
    const y = N.current;
    y === "loading" ? (M(), p("idle")) : y === "playing" ? (cancelAnimationFrame(w.current), p("paused"), r.current.announce("Paused.")) : y === "paused" && s.current && g.current > 0 && g.current < r.current.moment.clip ? (p("playing"), b()) : E();
  };
  return { status: o, second: l, waveRef: f, toggle: I, play: () => {
    N.current !== "loading" && N.current !== "playing" && I();
  }, seek: (y) => {
    g.current = Math.max(0, Math.min(r.current.moment.clip, y)), N.current === "idle" && p("paused"), q();
  }, position: () => g.current };
}
const Yn = {
  idle: (t) => `Play clip at ${t}`,
  paused: (t) => `Play clip at ${t}`,
  playing: () => "Pause clip",
  loading: () => "Cancel loading",
  error: (t) => `Retry clip at ${t}`
};
function zn({ player: t, moment: i }) {
  const { status: r, second: o, waveRef: m, toggle: l, seek: _, position: f } = t, N = i.peaks ?? Gn, g = me(), s = (h) => {
    const p = i.clip - Un, q = de(h, f(), 0, p, 1, 5);
    q !== void 0 && (h.preventDefault(), _(Math.min(p, Math.max(0, q))));
  }, k = N.map((h, p) => /* @__PURE__ */ e("span", { style: { "--h": h / 100 } }, p)), w = (h) => h.includes(r) ? !0 : void 0;
  return /* @__PURE__ */ a("div", { className: n.player, "data-state": r, children: [
    /* @__PURE__ */ a("button", { type: "button", className: n.play, "aria-label": Yn[r](R(i.at)), onClick: l, children: [
      /* @__PURE__ */ e("span", { className: n.playFace, "data-active": w(["idle", "paused"]), children: /* @__PURE__ */ e(Hn, { className: n.playGlyph }) }),
      /* @__PURE__ */ e("span", { className: n.playFace, "data-active": w(["playing"]), children: /* @__PURE__ */ e(Fn, {}) }),
      /* @__PURE__ */ e("span", { className: n.playFace, "data-active": w(["loading"]), children: /* @__PURE__ */ e(Kn, { className: n.spinner }) }),
      /* @__PURE__ */ e("span", { className: n.playFace, "data-active": w(["error"]), children: /* @__PURE__ */ e(jn, {}) })
    ] }),
    /* @__PURE__ */ a("div", { className: n.waveSlot, children: [
      /* @__PURE__ */ a(
        "div",
        {
          ref: m,
          className: n.wave,
          role: "slider",
          tabIndex: 0,
          "aria-label": "Clip position",
          "aria-valuemin": 0,
          "aria-valuemax": i.clip,
          "aria-valuenow": o,
          "aria-valuetext": `${G(o)} of ${G(i.clip)}`,
          onKeyDown: s,
          onPointerDown: (h) => {
            if (h.button !== 0 || !h.isPrimary) return;
            const { left: p, width: q } = h.currentTarget.getBoundingClientRect(), M = (b) => _((b - p) / q * i.clip);
            M(h.clientX), g(h, { onMove: ({ x: b }) => M(b), onEnd: () => {
            } });
          },
          children: [
            /* @__PURE__ */ e("span", { className: n.bars, "aria-hidden": "true", children: k }),
            /* @__PURE__ */ e("span", { className: `${n.bars} ${n.played}`, "aria-hidden": "true", children: k })
          ]
        }
      ),
      /* @__PURE__ */ a("span", { className: n.clipError, "aria-hidden": r !== "error", children: [
        /* @__PURE__ */ e(ne, {}),
        "Clip unavailable, try again"
      ] })
    ] }),
    /* @__PURE__ */ a("span", { className: n.clipTime, children: [
      G(o),
      /* @__PURE__ */ a("span", { className: n.clipTotal, children: [
        " / ",
        G(i.clip)
      ] })
    ] })
  ] });
}
const Xn = "_glyph_17gsu_1", Jn = "_glyphLayer_17gsu_9", Qn = "_tick_17gsu_24", Zn = "_srOnly_17gsu_34", H = {
  glyph: Xn,
  glyphLayer: Jn,
  tick: Qn,
  srOnly: Zn
}, et = 2e3;
function nt({ text: t, label: i }) {
  const [r, o] = $(!1);
  P(() => {
    if (!r) return;
    const _ = setTimeout(() => o(!1), et);
    return () => clearTimeout(_);
  }, [r]);
  const m = () => {
    navigator.clipboard?.writeText(t).then(
      () => o(!0),
      () => {
      }
    );
  }, l = r ? "copied" : "idle";
  return /* @__PURE__ */ a(re, { children: [
    /* @__PURE__ */ e(he, { variant: "ghost", size: "sm", "aria-label": i, "data-copy-state": l, onClick: m, children: /* @__PURE__ */ a("span", { className: H.glyph, "data-state": l, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("span", { className: H.glyphLayer, "data-layer": "copy", children: /* @__PURE__ */ a("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ e("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
        /* @__PURE__ */ e("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
      ] }) }),
      /* @__PURE__ */ e("span", { className: H.glyphLayer, "data-layer": "done", children: /* @__PURE__ */ e("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { className: H.tick, d: "M5 12.5l4.5 4.5L19 7.5", pathLength: "1" }) }) })
    ] }) }),
    /* @__PURE__ */ e("span", { className: H.srOnly, role: "status", "aria-live": "polite", children: r ? `${i}: Copied` : "" })
  ] });
}
function tt(t) {
  const [i, r] = $({ inView: !1, seen: !1 });
  return P(() => {
    const o = t.current;
    if (!o || typeof IntersectionObserver > "u") {
      r({ inView: !0, seen: !0 });
      return;
    }
    const m = new IntersectionObserver(
      ([l]) => r((_) => ({ inView: l.isIntersecting, seen: _.seen || l.isIntersecting })),
      { threshold: 0.15 }
    );
    return m.observe(o), () => m.disconnect();
  }, [t]), i;
}
const at = 700, st = 35, Z = [4, 6, 3, 7, 5, 8, 4, 6];
function rt(t) {
  const i = t.match(/\S+\s*/g) ?? [], r = [];
  for (let o = 0, m = 0; o < i.length; m++) {
    const l = Z[m % Z.length];
    r.push(i.slice(o, o + l).join("")), o += l;
  }
  return r;
}
function ct({ text: t, label: i, start: r, instant: o }) {
  const m = z(() => rt(t), [t]), [l, _] = $(o || !t ? "done" : "waiting"), [f, N] = $(o ? m.length : 0);
  if (P(() => {
    (o || !t) && (_("done"), N(m.length));
  }, [o, t, m.length]), P(() => {
    if (l === "waiting" && r && _("thinking"), l === "thinking") {
      const s = setTimeout(() => _("streaming"), at);
      return () => clearTimeout(s);
    }
    if (l === "streaming") {
      const s = setInterval(() => N((k) => k + 1), st);
      return () => clearInterval(s);
    }
  }, [l, r]), P(() => {
    l === "streaming" && f >= m.length && _("done");
  }, [l, f, m.length]), !t)
    return /* @__PURE__ */ e("div", { className: n.summary, children: /* @__PURE__ */ e("p", { className: n.summaryEmpty, children: "No summary for this call yet." }) });
  const g = l === "done";
  return /* @__PURE__ */ a("div", { className: n.summary, "aria-busy": !g, children: [
    /* @__PURE__ */ e("p", { className: n.summaryGhost, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ e("p", { className: n.summaryText, "aria-hidden": !g, children: m.slice(0, f).map((s, k) => /* @__PURE__ */ e("span", { className: n.chunk, children: s }, k)) }),
    /* @__PURE__ */ e("span", { className: n.thinking, "aria-hidden": "true", "data-on": l === "waiting" || l === "thinking" || void 0, children: i })
  ] });
}
const U = { pricing: "Pricing", competitor: "Competitor", objection: "Objection" }, it = ["pricing", "competitor", "objection"], ot = { high: "High risk", medium: "Medium risk", low: "Low risk" }, lt = ["high", "medium", "low"], dt = 1600, V = 600;
function ee(t, i) {
  const r = new Set(i), o = t.filter((l) => l.risk !== !1), m = o.filter((l) => !r.has(l.id)).length;
  return m === 0 ? "low" : m === o.length && m >= 2 ? "high" : "medium";
}
function Y({ speaker: t }) {
  const i = t?.name.split(/\s+/).map((r) => r[0]).slice(0, 2).join("") ?? "?";
  return /* @__PURE__ */ e("span", { className: n.mini, "aria-hidden": "true", children: t?.avatar ? /* @__PURE__ */ e("img", { alt: "", src: t.avatar }) : i });
}
function qt({
  call: t,
  speakers: i,
  moments: r,
  summary: o,
  summaryModel: m,
  summaryIcon: l,
  nextSteps: _,
  doneStepIds: f,
  defaultDoneStepIds: N,
  onDoneStepIdsChange: g,
  risk: s,
  momentId: k,
  defaultMomentId: w,
  onMomentIdChange: h,
  autoPlay: p = !1,
  loadClip: q,
  className: M
}) {
  const b = T(null), C = le(), { inView: E, seen: I } = tt(b), [F, O] = $(""), [y, c] = $(!1), [d, v] = $(N ?? []), L = f ?? d, S = new Set(L), X = z(() => new Map(i.map((u) => [u.id, u])), [i]), j = s ?? ee(_, S), J = Math.round(t.duration / 60), te = (u, x) => {
    const D = _.filter((B) => B.id === u.id ? x : S.has(B.id)).map((B) => B.id);
    f === void 0 && v(D);
    const K = ee(_, D), se = s === void 0 && K !== j ? ` Deal risk is now ${K}.` : "";
    O(`${x ? "Done" : "Reopened"}: ${u.label}.${se}`), g?.(D, u);
  }, Q = () => c(!0), ae = _.filter((u) => S.has(u.id)).length;
  return /* @__PURE__ */ a(
    "section",
    {
      ref: b,
      className: `${n.root} ${M ?? ""}`,
      "aria-label": `${t.company} call insights`,
      onPointerDownCapture: Q,
      onKeyDownCapture: Q,
      children: [
        /* @__PURE__ */ e("span", { className: n.srOnly, role: "status", "aria-live": "polite", children: F }),
        /* @__PURE__ */ a("header", { className: `${n.section} ${n.header}`, children: [
          /* @__PURE__ */ e("span", { className: n.logo, role: "img", "aria-label": t.company, children: t.logo ?? t.company.slice(0, 1) }),
          /* @__PURE__ */ a("div", { className: n.headText, children: [
            /* @__PURE__ */ e("h2", { className: n.title, children: t.title }),
            /* @__PURE__ */ a("p", { className: n.meta, children: [
              /* @__PURE__ */ a("span", { className: n.company, children: [
                t.company,
                /* @__PURE__ */ e("span", { className: n.dot, "aria-hidden": "true", children: "·" })
              ] }),
              t.platformMark && /* @__PURE__ */ e("span", { className: n.platform, role: "img", "aria-label": t.platform, children: t.platformMark }),
              t.platform && /* @__PURE__ */ e("span", { className: n.platformName, children: t.platform }),
              (t.platform || t.platformMark) && /* @__PURE__ */ e("span", { className: n.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ e("span", { children: t.date }),
              /* @__PURE__ */ e("span", { className: n.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ a("span", { className: n.num, children: [
                J,
                " min"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ a("div", { className: n.headAside, children: [
            /* @__PURE__ */ e("span", { className: n.risk, "data-risk": j, children: lt.map((u) => {
              const x = Bn[u];
              return /* @__PURE__ */ a("span", { className: n.riskFace, "data-active": u === j || void 0, "aria-hidden": u !== j, children: [
                /* @__PURE__ */ e(x, {}),
                /* @__PURE__ */ e("span", { children: ot[u] })
              ] }, u);
            }) }),
            /* @__PURE__ */ e("span", { className: n.attendees, role: "img", "aria-label": `${i.length} attendees: ${i.map((u) => u.name).join(", ")}`, children: i.map((u) => /* @__PURE__ */ e(Y, { speaker: u }, u.id)) })
          ] })
        ] }),
        /* @__PURE__ */ e(mt, { speakers: i, company: t.company, revealed: I || C }),
        r.length > 0 && /* @__PURE__ */ e(
          ht,
          {
            moments: r,
            speakers: X,
            call: t,
            momentId: k,
            defaultMomentId: w,
            loadClip: q,
            onMomentIdChange: h,
            touring: p && !C && !y,
            inView: E,
            announce: O
          }
        ),
        /* @__PURE__ */ a("div", { className: n.section, children: [
          /* @__PURE__ */ a("div", { className: n.sectionHead, children: [
            /* @__PURE__ */ a("h3", { className: n.sectionTitle, children: [
              l && /* @__PURE__ */ e("span", { className: n.titleMark, "aria-hidden": "true", children: l }),
              /* @__PURE__ */ e("span", { children: "Summary" }),
              m && /* @__PURE__ */ e("span", { className: n.model, children: m })
            ] }),
            o && /* @__PURE__ */ e("div", { className: n.sectionMeta, children: /* @__PURE__ */ e(nt, { text: o, label: "Copy summary" }) })
          ] }),
          /* @__PURE__ */ e(ct, { text: o, label: `Summarizing ${J} min call`, start: I, instant: C || !p })
        ] }),
        /* @__PURE__ */ a("div", { className: n.section, children: [
          /* @__PURE__ */ a("div", { className: n.sectionHead, children: [
            /* @__PURE__ */ e("h3", { className: n.sectionTitle, children: "Next steps" }),
            /* @__PURE__ */ e("div", { className: n.sectionMeta, children: /* @__PURE__ */ a("span", { className: n.num, children: [
              ae,
              " of ",
              _.length,
              " done"
            ] }) })
          ] }),
          /* @__PURE__ */ e("ul", { className: n.steps, children: _.map((u) => {
            const x = X.get(u.ownerId), D = x ? `, owner ${x.name}${x.side === "external" ? `, ${t.company}` : ""}` : "";
            return /* @__PURE__ */ a("li", { className: n.step, "data-done": S.has(u.id) || void 0, children: [
              /* @__PURE__ */ e(oe, { className: n.stepCheck, checked: S.has(u.id), onCheckedChange: (K) => te(u, K), "aria-label": u.label }),
              /* @__PURE__ */ e("span", { className: n.stepLabel, children: u.label }),
              /* @__PURE__ */ a("span", { className: n.owner, title: x?.name, children: [
                /* @__PURE__ */ e(Y, { speaker: x }),
                /* @__PURE__ */ e("span", { className: n.ownerName, children: x?.name.split(" ")[0] }),
                /* @__PURE__ */ e("span", { className: n.srOnly, children: D })
              ] }),
              /* @__PURE__ */ a("span", { className: n.due, children: [
                /* @__PURE__ */ e("span", { className: n.srOnly, children: "due " }),
                u.due
              ] })
            ] }, u.id);
          }) })
        ] })
      ]
    }
  );
}
function mt({ speakers: t, company: i, revealed: r }) {
  const [o, m] = $(null), l = t.reduce((s, k) => s + k.talk, 0) || 1, _ = ["internal", "external"].map((s) => t.filter((k) => k.side === s)), f = _.flatMap(
    (s, k) => s.map((w, h) => {
      const p = `var(--pui-series-${k + 1})`, q = 100 - Math.round(50 * h / Math.max(1, s.length - 1));
      return {
        speaker: w,
        share: Math.round(w.talk / l * 100),
        color: h === 0 ? p : `color-mix(in oklab, ${p} ${q}%, var(--pui-surface))`,
        sideBreak: k === 0 && h === s.length - 1 && _[1].length > 0
      };
    })
  ), N = Math.round(_[0].reduce((s, k) => s + k.talk, 0) / l * 100), g = (s) => o && o !== s ? !0 : void 0;
  return /* @__PURE__ */ a("div", { className: n.section, children: [
    /* @__PURE__ */ a("div", { className: n.sectionHead, children: [
      /* @__PURE__ */ e("h3", { className: `${n.sectionTitle} ${n.fixedTitle}`, children: "Talk time" }),
      /* @__PURE__ */ a("div", { className: n.sectionMeta, children: [
        /* @__PURE__ */ a("span", { className: n.num, children: [
          "Your team ",
          N,
          "%"
        ] }),
        /* @__PURE__ */ e("span", { className: n.dot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ a("span", { className: n.share, children: [
          /* @__PURE__ */ e("span", { className: n.shareName, children: i }),
          /* @__PURE__ */ a("span", { className: n.num, children: [
            100 - N,
            "%"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(
      "div",
      {
        className: n.bar,
        role: "img",
        "aria-label": f.map((s) => `${s.speaker.name} ${s.share}%`).join(", "),
        "data-in": r || void 0,
        onPointerLeave: () => m(null),
        children: f.map((s) => /* @__PURE__ */ e(
          "span",
          {
            className: n.segment,
            "data-side-break": s.sideBreak || void 0,
            "data-dim": g(s.speaker.id),
            style: { flexGrow: s.share, background: s.color },
            onPointerEnter: () => m(s.speaker.id)
          },
          s.speaker.id
        ))
      }
    ),
    /* @__PURE__ */ e("ul", { className: n.legend, onPointerLeave: () => m(null), children: f.map((s) => /* @__PURE__ */ a("li", { className: n.legendItem, "data-dim": g(s.speaker.id), onPointerEnter: () => m(s.speaker.id), children: [
      /* @__PURE__ */ e("span", { className: n.swatch, "aria-hidden": "true", style: { background: s.color } }),
      /* @__PURE__ */ e("span", { className: n.legendName, children: s.speaker.name }),
      /* @__PURE__ */ a("span", { className: n.legendShare, children: [
        s.share,
        "%"
      ] })
    ] }, s.speaker.id)) })
  ] });
}
function ht({ moments: t, speakers: i, call: r, momentId: o, defaultMomentId: m, loadClip: l, onMomentIdChange: _, touring: f, inView: N, announce: g }) {
  const s = z(() => [...t].sort((c, d) => c.at - d.at), [t]), [k, w] = $(m), h = Math.max(0, s.findIndex((c) => c.id === (o ?? k))), p = s[h], q = T([]), M = T(void 0), b = T(!1), C = (c) => {
    const d = s[c];
    d.id !== p.id && (o === void 0 && w(d.id), _?.(d.id, d));
  }, E = Vn({
    moment: p,
    speakerName: i.get(p.speakerId)?.name ?? "",
    loadClip: l,
    announce: g,
    running: N,
    // The player calls the latest render's onEnded, so these values are current.
    onEnded: () => {
      !f || !N || (C((h + 1) % s.length), M.current = setTimeout(() => I.current.play(), V));
    }
  }), I = T(E);
  I.current = E, P(() => {
    if (!(!f || !N))
      return M.current = setTimeout(() => I.current.play(), b.current ? V : dt + V), b.current = !0, () => clearTimeout(M.current);
  }, [f, N]);
  const F = (c) => {
    const d = s.length - 1, v = {
      ArrowRight: Math.min(d, h + 1),
      ArrowDown: Math.min(d, h + 1),
      ArrowLeft: Math.max(0, h - 1),
      ArrowUp: Math.max(0, h - 1),
      Home: 0,
      End: d
    };
    c.key in v && (c.preventDefault(), C(v[c.key]), q.current[v[c.key]]?.focus());
  }, O = it.filter((c) => s.some((d) => d.type === c)), y = (c) => Math.max(0, Math.min(1, c.at / r.duration));
  return /* @__PURE__ */ a("div", { className: n.section, children: [
    /* @__PURE__ */ a("div", { className: n.sectionHead, children: [
      /* @__PURE__ */ e("h3", { className: n.sectionTitle, children: "Key moments" }),
      /* @__PURE__ */ e("div", { className: n.sectionMeta, children: /* @__PURE__ */ a("span", { className: n.num, children: [
        s.length,
        " flagged"
      ] }) })
    ] }),
    /* @__PURE__ */ a("div", { className: n.track, children: [
      /* @__PURE__ */ e("span", { className: n.rail, "aria-hidden": "true" }),
      /* @__PURE__ */ e("span", { className: n.railFill, "aria-hidden": "true", style: { transform: `scaleX(${y(p)})` } }),
      /* @__PURE__ */ e("div", { className: n.markers, role: "radiogroup", "aria-label": "Key moments", onKeyDown: F, children: s.map((c, d) => {
        const v = W[c.type], L = d === h;
        return /* @__PURE__ */ e(
          "button",
          {
            ref: (S) => {
              q.current[d] = S;
            },
            type: "button",
            role: "radio",
            "data-marker": c.id,
            "aria-checked": L,
            tabIndex: L ? 0 : -1,
            "aria-label": `${U[c.type]} at ${R(c.at)}, ${i.get(c.speakerId)?.name ?? ""}`,
            className: n.marker,
            style: { left: `clamp(12px, ${y(c) * 100}%, 100% - 12px)` },
            onClick: () => C(d),
            children: /* @__PURE__ */ e(v, {})
          },
          c.id
        );
      }) })
    ] }),
    /* @__PURE__ */ a("div", { className: n.ticks, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("span", { className: n.num, children: R(0) }),
      /* @__PURE__ */ e("span", { className: n.types, children: O.map((c) => {
        const d = W[c];
        return /* @__PURE__ */ a("span", { className: n.type, children: [
          /* @__PURE__ */ e(d, {}),
          U[c]
        ] }, c);
      }) }),
      /* @__PURE__ */ e("span", { className: n.num, children: R(r.duration) })
    ] }),
    /* @__PURE__ */ a("div", { className: n.panel, children: [
      /* @__PURE__ */ e("div", { className: n.quotes, children: s.map((c) => {
        const d = i.get(c.speakerId), v = d?.side === "external" ? [d.title, r.company].filter(Boolean).join(", ") : d?.title, L = W[c.type], S = c.id === p.id;
        return /* @__PURE__ */ a("figure", { className: n.quote, "aria-hidden": !S, "data-active": S || void 0, children: [
          /* @__PURE__ */ a("figcaption", { className: n.quoteHead, children: [
            /* @__PURE__ */ e(Y, { speaker: d }),
            /* @__PURE__ */ e("span", { className: n.quoteName, children: d?.name }),
            v && /* @__PURE__ */ e("span", { className: n.quoteRole, children: v }),
            /* @__PURE__ */ a("span", { className: n.quoteType, children: [
              /* @__PURE__ */ e(L, {}),
              /* @__PURE__ */ e("span", { children: U[c.type] }),
              /* @__PURE__ */ e("span", { className: n.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ e("span", { className: n.num, children: R(c.at) })
            ] })
          ] }),
          /* @__PURE__ */ a("blockquote", { className: n.quoteText, children: [
            "“",
            c.quote,
            "”"
          ] })
        ] }, c.id);
      }) }),
      /* @__PURE__ */ e(zn, { player: E, moment: p })
    ] })
  ] });
}
export {
  qt as CallInsights,
  ee as deriveRisk
};
