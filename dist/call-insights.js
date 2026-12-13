import "./call-insights.css";
import "./pui-foundation.css";
import { jsxs as a, jsx as e, Fragment as re } from "react/jsx-runtime";
import { useRef as T, useState as C, useCallback as ce, useLayoutEffect as ie, useEffect as P, useMemo as z } from "react";
import { Checkbox as oe } from "./checkbox.js";
import { u as le } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { r as de } from "./chunks/keyboard-CWo-RCLL.js";
import { u as me } from "./chunks/use-drag-DxpD1QCo.js";
import { IconButton as he } from "./button.js";
const pe = "_root_1t8bm_1", ue = "_srOnly_1t8bm_20", _e = "_num_1t8bm_32", ye = "_section_1t8bm_37", ge = "_sectionHead_1t8bm_42", Ne = "_sectionTitle_1t8bm_51", fe = "_sectionMeta_1t8bm_68", be = "_fixedTitle_1t8bm_79", ke = "_share_1t8bm_83", ve = "_shareName_1t8bm_89", we = "_titleMark_1t8bm_94", Te = "_model_1t8bm_100", Me = "_header_1t8bm_109", xe = "_logo_1t8bm_120", $e = "_headText_1t8bm_132", Ce = "_title_1t8bm_94", Se = "_meta_1t8bm_146", Ie = "_company_1t8bm_158", Le = "_platform_1t8bm_164", qe = "_headAside_1t8bm_171", Ae = "_risk_1t8bm_177", Ee = "_riskFace_1t8bm_203", Re = "_attendees_1t8bm_232", Pe = "_mini_1t8bm_237", Oe = "_bar_1t8bm_265", De = "_segment_1t8bm_278", He = "_legend_1t8bm_288", Fe = "_legendItem_1t8bm_297", je = "_swatch_1t8bm_310", Ke = "_legendName_1t8bm_317", Be = "_legendShare_1t8bm_324", Ge = "_track_1t8bm_330", We = "_rail_1t8bm_335", Ue = "_railFill_1t8bm_336", Ve = "_markers_1t8bm_356", Ye = "_marker_1t8bm_356", ze = "_play_1t8bm_396", Xe = "_ticks_1t8bm_412", Je = "_types_1t8bm_423", Qe = "_type_1t8bm_423", Ze = "_panel_1t8bm_434", et = "_quotes_1t8bm_443", tt = "_quote_1t8bm_443", nt = "_quoteHead_1t8bm_470", at = "_quoteName_1t8bm_476", st = "_quoteRole_1t8bm_482", rt = "_quoteType_1t8bm_491", ct = "_dot_1t8bm_507", it = "_quoteText_1t8bm_511", ot = "_player_1t8bm_517", lt = "_playFace_1t8bm_541", dt = "_playGlyph_1t8bm_560", mt = "_spinner_1t8bm_564", ht = "_waveSlot_1t8bm_574", pt = "_wave_1t8bm_574", ut = "_bars_1t8bm_595", _t = "_played_1t8bm_615", yt = "_clipError_1t8bm_623", gt = "_clipTime_1t8bm_647", Nt = "_clipTotal_1t8bm_655", ft = "_summary_1t8bm_660", bt = "_summaryGhost_1t8bm_664", kt = "_summaryText_1t8bm_665", vt = "_thinking_1t8bm_666", wt = "_chunk_1t8bm_680", Tt = "_summaryEmpty_1t8bm_701", Mt = "_steps_1t8bm_707", xt = "_step_1t8bm_707", $t = "_stepCheck_1t8bm_722", Ct = "_stepLabel_1t8bm_726", St = "_owner_1t8bm_741", It = "_due_1t8bm_750", Lt = "_platformName_1t8bm_789", qt = "_ownerName_1t8bm_792", t = {
  root: pe,
  srOnly: ue,
  num: _e,
  section: ye,
  sectionHead: ge,
  sectionTitle: Ne,
  sectionMeta: fe,
  fixedTitle: be,
  share: ke,
  shareName: ve,
  titleMark: we,
  model: Te,
  header: Me,
  logo: xe,
  headText: $e,
  title: Ce,
  meta: Se,
  company: Ie,
  platform: Le,
  headAside: qe,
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
  quotes: et,
  quote: tt,
  quoteHead: nt,
  quoteName: at,
  quoteRole: st,
  quoteType: rt,
  dot: ct,
  quoteText: it,
  player: ot,
  playFace: lt,
  playGlyph: dt,
  spinner: mt,
  waveSlot: ht,
  wave: pt,
  bars: ut,
  played: _t,
  clipError: yt,
  clipTime: gt,
  clipTotal: Nt,
  summary: ft,
  summaryGhost: bt,
  summaryText: kt,
  thinking: vt,
  chunk: wt,
  summaryEmpty: Tt,
  steps: Mt,
  step: xt,
  stepCheck: $t,
  stepLabel: Ct,
  owner: St,
  due: It,
  platformName: Lt,
  ownerName: qt
};
function A({ children: n, fill: i = "none", ...r }) {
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
      children: n
    }
  );
}
const At = (n) => /* @__PURE__ */ a(A, { ...n, children: [
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "2", y2: "22" }),
  /* @__PURE__ */ e("path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" })
] }), Et = (n) => /* @__PURE__ */ a(A, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "m13 19 6-6" }),
  /* @__PURE__ */ e("path", { d: "M14.5 17.5 3.586 6.586A2 2 0 013 5.172V3h2.172a2 2 0 011.414.586L17.5 14.5" }),
  /* @__PURE__ */ e("path", { d: "m14.828 6.172 2.586-2.586A2 2 0 0118.828 3H21v2.172a2 2 0 01-.586 1.414l-2.586 2.586" }),
  /* @__PURE__ */ e("path", { d: "m16 16 4 4" }),
  /* @__PURE__ */ e("path", { d: "m19 21 2-2" }),
  /* @__PURE__ */ e("path", { d: "m5 14 4 4" }),
  /* @__PURE__ */ e("path", { d: "m5 21-2-2" }),
  /* @__PURE__ */ e("path", { d: "M7.5 16.5 4 20" })
] }), Rt = (n) => /* @__PURE__ */ a(A, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }),
  /* @__PURE__ */ e("path", { d: "M12 15h.01" }),
  /* @__PURE__ */ e("path", { d: "M12 7v4" })
] }), Pt = (n) => /* @__PURE__ */ a(A, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }),
  /* @__PURE__ */ e("path", { d: "M12 9v4" }),
  /* @__PURE__ */ e("path", { d: "M12 17h.01" })
] }), te = (n) => /* @__PURE__ */ a(A, { ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Ot = (n) => /* @__PURE__ */ a(A, { ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Dt = (n) => /* @__PURE__ */ e(A, { fill: "currentColor", ...n, children: /* @__PURE__ */ e("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), Ht = (n) => /* @__PURE__ */ a(A, { fill: "currentColor", ...n, children: [
  /* @__PURE__ */ e("rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }),
  /* @__PURE__ */ e("rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" })
] }), Ft = (n) => /* @__PURE__ */ a(A, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), jt = (n) => /* @__PURE__ */ a("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".3", strokeWidth: "2" }),
  /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
] }), W = {
  pricing: At,
  competitor: Et,
  objection: Rt
}, Kt = {
  high: Pt,
  medium: te,
  low: Ot
}, Bt = Array(52).fill(40), Gt = 500, Wt = 0.01, G = (n) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
function R(n) {
  const i = Math.floor(n / 3600), r = Math.floor(n % 3600 / 60), o = String(Math.floor(n % 60)).padStart(2, "0");
  return i ? `${i}:${String(r).padStart(2, "0")}:${o}` : `${String(r).padStart(2, "0")}:${o}`;
}
function Ut(n) {
  const { moment: i } = n, r = T(n);
  r.current = n;
  const [o, m] = C("idle"), [l, _] = C(0), b = T(null), f = T("idle"), y = T(0), s = T(!1), g = T(null), w = T(0), h = T(void 0), p = (N) => {
    f.current = N, m(N);
  }, k = ce(() => {
    const N = r.current.moment.clip;
    b.current?.style.setProperty("--p", String(N ? y.current / N : 0)), _(Math.floor(y.current + 1e-6));
  }, []), M = () => {
    cancelAnimationFrame(w.current), g.current?.abort(), g.current = null;
  };
  ie(() => (y.current = 0, s.current = !1, p("idle"), k(), () => {
    M(), clearTimeout(h.current);
  }), [i.id, k]);
  const x = () => {
    let N = performance.now();
    const c = (d) => {
      const v = Math.min(0.25, (d - N) / 1e3);
      N = d, r.current.running && (y.current += v);
      const q = r.current.moment.clip;
      if (y.current >= q) {
        y.current = q, k(), s.current = !1, p("idle"), h.current = setTimeout(() => {
          y.current = 0, k(), r.current.onEnded();
        }, Gt);
        return;
      }
      k(), w.current = requestAnimationFrame(c);
    };
    w.current = requestAnimationFrame(c);
  }, S = () => {
    const { moment: N, speakerName: c, announce: d } = r.current;
    clearTimeout(h.current), p("playing"), d(`Playing the ${R(N.at)} clip from ${c}.`), x();
  }, E = () => {
    const { moment: N, loadClip: c, announce: d } = r.current;
    if (M(), clearTimeout(h.current), y.current >= N.clip && (y.current = 0, k()), !c) {
      s.current = !0, S();
      return;
    }
    const v = new AbortController();
    g.current = v, p("loading"), c(N, v.signal).then(
      () => {
        v.signal.aborted || (g.current = null, s.current = !0, S());
      },
      () => {
        v.signal.aborted || (g.current = null, p("error"), d(`The ${R(N.at)} clip is unavailable.`));
      }
    );
  }, L = () => {
    const N = f.current;
    N === "loading" ? (M(), p("idle")) : N === "playing" ? (cancelAnimationFrame(w.current), p("paused"), r.current.announce("Paused.")) : N === "paused" && s.current && y.current > 0 && y.current < r.current.moment.clip ? (p("playing"), x()) : E();
  };
  return { status: o, second: l, waveRef: b, toggle: L, play: () => {
    f.current !== "loading" && f.current !== "playing" && L();
  }, seek: (N) => {
    y.current = Math.max(0, Math.min(r.current.moment.clip, N)), f.current === "idle" && p("paused"), k();
  }, position: () => y.current };
}
const Vt = {
  idle: (n) => `Play clip at ${n}`,
  paused: (n) => `Play clip at ${n}`,
  playing: () => "Pause clip",
  loading: () => "Cancel loading",
  error: (n) => `Retry clip at ${n}`
};
function Yt({ player: n, moment: i }) {
  const { status: r, second: o, waveRef: m, toggle: l, seek: _, position: b } = n, f = i.peaks ?? Bt, y = me(), s = (h) => {
    const p = i.clip - Wt, k = de(h, b(), 0, p, 1, 5);
    k !== void 0 && (h.preventDefault(), _(Math.min(p, Math.max(0, k))));
  }, g = f.map((h, p) => /* @__PURE__ */ e("span", { style: { "--h": h / 100 } }, p)), w = (h) => h.includes(r) ? !0 : void 0;
  return /* @__PURE__ */ a("div", { className: t.player, "data-state": r, children: [
    /* @__PURE__ */ a("button", { type: "button", className: t.play, "aria-label": Vt[r](R(i.at)), onClick: l, children: [
      /* @__PURE__ */ e("span", { className: t.playFace, "data-active": w(["idle", "paused"]), children: /* @__PURE__ */ e(Dt, { className: t.playGlyph }) }),
      /* @__PURE__ */ e("span", { className: t.playFace, "data-active": w(["playing"]), children: /* @__PURE__ */ e(Ht, {}) }),
      /* @__PURE__ */ e("span", { className: t.playFace, "data-active": w(["loading"]), children: /* @__PURE__ */ e(jt, { className: t.spinner }) }),
      /* @__PURE__ */ e("span", { className: t.playFace, "data-active": w(["error"]), children: /* @__PURE__ */ e(Ft, {}) })
    ] }),
    /* @__PURE__ */ a("div", { className: t.waveSlot, children: [
      /* @__PURE__ */ a(
        "div",
        {
          ref: m,
          className: t.wave,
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
            const { left: p, width: k } = h.currentTarget.getBoundingClientRect(), M = (x) => _((x - p) / k * i.clip);
            M(h.clientX), y(h, { onMove: ({ x }) => M(x), onEnd: () => {
            } });
          },
          children: [
            /* @__PURE__ */ e("span", { className: t.bars, "aria-hidden": "true", children: g }),
            /* @__PURE__ */ e("span", { className: `${t.bars} ${t.played}`, "aria-hidden": "true", children: g })
          ]
        }
      ),
      /* @__PURE__ */ a("span", { className: t.clipError, "aria-hidden": r !== "error", children: [
        /* @__PURE__ */ e(te, {}),
        "Clip unavailable, try again"
      ] })
    ] }),
    /* @__PURE__ */ a("span", { className: t.clipTime, children: [
      G(o),
      /* @__PURE__ */ a("span", { className: t.clipTotal, children: [
        " / ",
        G(i.clip)
      ] })
    ] })
  ] });
}
const zt = "_glyph_17gsu_1", Xt = "_glyphLayer_17gsu_9", Jt = "_tick_17gsu_24", Qt = "_srOnly_17gsu_34", H = {
  glyph: zt,
  glyphLayer: Xt,
  tick: Jt,
  srOnly: Qt
}, Zt = 2e3;
function en({ text: n, label: i }) {
  const [r, o] = C(!1);
  P(() => {
    if (!r) return;
    const _ = setTimeout(() => o(!1), Zt);
    return () => clearTimeout(_);
  }, [r]);
  const m = () => {
    navigator.clipboard?.writeText(n).then(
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
function tn(n) {
  const [i, r] = C({ inView: !1, seen: !1 });
  return P(() => {
    const o = n.current;
    if (!o || typeof IntersectionObserver > "u") {
      r({ inView: !0, seen: !0 });
      return;
    }
    const m = new IntersectionObserver(
      ([l]) => r((_) => ({ inView: l.isIntersecting, seen: _.seen || l.isIntersecting })),
      { threshold: 0.15 }
    );
    return m.observe(o), () => m.disconnect();
  }, [n]), i;
}
const nn = 700, an = 35, Z = [4, 6, 3, 7, 5, 8, 4, 6];
function sn(n) {
  const i = n.match(/\S+\s*/g) ?? [], r = [];
  for (let o = 0, m = 0; o < i.length; m++) {
    const l = Z[m % Z.length];
    r.push(i.slice(o, o + l).join("")), o += l;
  }
  return r;
}
function rn({ text: n, label: i, start: r, instant: o }) {
  const m = z(() => sn(n), [n]), [l, _] = C(o || !n ? "done" : "waiting"), [b, f] = C(o ? m.length : 0);
  if (P(() => {
    (o || !n) && (_("done"), f(m.length));
  }, [o, n, m.length]), P(() => {
    if (l === "waiting" && r && _("thinking"), l === "thinking") {
      const s = setTimeout(() => _("streaming"), nn);
      return () => clearTimeout(s);
    }
    if (l === "streaming") {
      const s = setInterval(() => f((g) => g + 1), an);
      return () => clearInterval(s);
    }
  }, [l, r]), P(() => {
    l === "streaming" && b >= m.length && _("done");
  }, [l, b, m.length]), !n)
    return /* @__PURE__ */ e("div", { className: t.summary, children: /* @__PURE__ */ e("p", { className: t.summaryEmpty, children: "No summary for this call yet." }) });
  const y = l === "done";
  return /* @__PURE__ */ a("div", { className: t.summary, "aria-busy": !y, children: [
    /* @__PURE__ */ e("p", { className: t.summaryGhost, "aria-hidden": "true", children: n }),
    /* @__PURE__ */ e("p", { className: t.summaryText, "aria-hidden": !y, children: m.slice(0, b).map((s, g) => /* @__PURE__ */ e("span", { className: t.chunk, children: s }, g)) }),
    /* @__PURE__ */ e("span", { className: t.thinking, "aria-hidden": "true", "data-on": l === "waiting" || l === "thinking" || void 0, children: i })
  ] });
}
const U = { pricing: "Pricing", competitor: "Competitor", objection: "Objection" }, cn = ["pricing", "competitor", "objection"], on = { high: "High risk", medium: "Medium risk", low: "Low risk" }, ln = ["high", "medium", "low"], dn = 1600, V = 600;
function ee(n, i) {
  const r = new Set(i), o = n.filter((l) => l.risk !== !1), m = o.filter((l) => !r.has(l.id)).length;
  return m === 0 ? "low" : m === o.length && m >= 2 ? "high" : "medium";
}
function Y({ speaker: n }) {
  const i = n?.name.split(/\s+/).map((r) => r[0]).slice(0, 2).join("") ?? "?";
  return /* @__PURE__ */ e("span", { className: t.mini, "aria-hidden": "true", children: n?.avatar ? /* @__PURE__ */ e("img", { alt: "", src: n.avatar }) : i });
}
function kn({
  call: n,
  speakers: i,
  moments: r,
  summary: o,
  summaryModel: m,
  summaryIcon: l,
  nextSteps: _,
  doneStepIds: b,
  defaultDoneStepIds: f,
  onDoneStepIdsChange: y,
  risk: s,
  momentId: g,
  defaultMomentId: w,
  onMomentIdChange: h,
  autoPlay: p = !1,
  loadClip: k,
  className: M
}) {
  const x = T(null), S = le(), { inView: E, seen: L } = tn(x), [F, O] = C(""), [N, c] = C(!1), [d, v] = C(f ?? []), q = b ?? d, I = new Set(q), X = z(() => new Map(i.map((u) => [u.id, u])), [i]), j = s ?? ee(_, I), J = Math.round(n.duration / 60), ne = (u, $) => {
    const D = _.filter((B) => B.id === u.id ? $ : I.has(B.id)).map((B) => B.id);
    b === void 0 && v(D);
    const K = ee(_, D), se = s === void 0 && K !== j ? ` Deal risk is now ${K}.` : "";
    O(`${$ ? "Done" : "Reopened"}: ${u.label}.${se}`), y?.(D, u);
  }, Q = () => c(!0), ae = _.filter((u) => I.has(u.id)).length;
  return /* @__PURE__ */ a(
    "section",
    {
      ref: x,
      className: `${t.root} ${M ?? ""}`,
      "aria-label": `${n.company} call insights`,
      onPointerDownCapture: Q,
      onKeyDownCapture: Q,
      children: [
        /* @__PURE__ */ e("span", { className: t.srOnly, role: "status", "aria-live": "polite", children: F }),
        /* @__PURE__ */ a("header", { className: `${t.section} ${t.header}`, children: [
          /* @__PURE__ */ e("span", { className: t.logo, role: "img", "aria-label": n.company, children: n.logo ?? n.company.slice(0, 1) }),
          /* @__PURE__ */ a("div", { className: t.headText, children: [
            /* @__PURE__ */ e("h2", { className: t.title, children: n.title }),
            /* @__PURE__ */ a("p", { className: t.meta, children: [
              /* @__PURE__ */ a("span", { className: t.company, children: [
                n.company,
                /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true", children: "·" })
              ] }),
              n.platformMark && /* @__PURE__ */ e("span", { className: t.platform, role: "img", "aria-label": n.platform, children: n.platformMark }),
              n.platform && /* @__PURE__ */ e("span", { className: t.platformName, children: n.platform }),
              (n.platform || n.platformMark) && /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ e("span", { children: n.date }),
              /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ a("span", { className: t.num, children: [
                J,
                " min"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ a("div", { className: t.headAside, children: [
            /* @__PURE__ */ e("span", { className: t.risk, "data-risk": j, children: ln.map((u) => {
              const $ = Kt[u];
              return /* @__PURE__ */ a("span", { className: t.riskFace, "data-active": u === j || void 0, "aria-hidden": u !== j, children: [
                /* @__PURE__ */ e($, {}),
                /* @__PURE__ */ e("span", { children: on[u] })
              ] }, u);
            }) }),
            /* @__PURE__ */ e("span", { className: t.attendees, role: "img", "aria-label": `${i.length} attendees: ${i.map((u) => u.name).join(", ")}`, children: i.map((u) => /* @__PURE__ */ e(Y, { speaker: u }, u.id)) })
          ] })
        ] }),
        /* @__PURE__ */ e(mn, { speakers: i, company: n.company, revealed: L || S }),
        r.length > 0 && /* @__PURE__ */ e(
          hn,
          {
            moments: r,
            speakers: X,
            call: n,
            momentId: g,
            defaultMomentId: w,
            loadClip: k,
            onMomentIdChange: h,
            touring: p && !S && !N,
            inView: E,
            announce: O
          }
        ),
        /* @__PURE__ */ a("div", { className: t.section, children: [
          /* @__PURE__ */ a("div", { className: t.sectionHead, children: [
            /* @__PURE__ */ a("h3", { className: t.sectionTitle, children: [
              l && /* @__PURE__ */ e("span", { className: t.titleMark, "aria-hidden": "true", children: l }),
              /* @__PURE__ */ e("span", { children: "Summary" }),
              m && /* @__PURE__ */ e("span", { className: t.model, children: m })
            ] }),
            o && /* @__PURE__ */ e("div", { className: t.sectionMeta, children: /* @__PURE__ */ e(en, { text: o, label: "Copy summary" }) })
          ] }),
          /* @__PURE__ */ e(rn, { text: o, label: `Summarizing ${J} min call`, start: L, instant: S || !p })
        ] }),
        /* @__PURE__ */ a("div", { className: t.section, children: [
          /* @__PURE__ */ a("div", { className: t.sectionHead, children: [
            /* @__PURE__ */ e("h3", { className: t.sectionTitle, children: "Next steps" }),
            /* @__PURE__ */ e("div", { className: t.sectionMeta, children: /* @__PURE__ */ a("span", { className: t.num, children: [
              ae,
              " of ",
              _.length,
              " done"
            ] }) })
          ] }),
          /* @__PURE__ */ e("ul", { className: t.steps, children: _.map((u) => {
            const $ = X.get(u.ownerId), D = $ ? `, owner ${$.name}${$.side === "external" ? `, ${n.company}` : ""}` : "";
            return /* @__PURE__ */ a("li", { className: t.step, "data-done": I.has(u.id) || void 0, children: [
              /* @__PURE__ */ e(oe, { className: t.stepCheck, checked: I.has(u.id), onCheckedChange: (K) => ne(u, K), "aria-label": u.label }),
              /* @__PURE__ */ e("span", { className: t.stepLabel, children: u.label }),
              /* @__PURE__ */ a("span", { className: t.owner, title: $?.name, children: [
                /* @__PURE__ */ e(Y, { speaker: $ }),
                /* @__PURE__ */ e("span", { className: t.ownerName, children: $?.name.split(" ")[0] }),
                /* @__PURE__ */ e("span", { className: t.srOnly, children: D })
              ] }),
              /* @__PURE__ */ a("span", { className: t.due, children: [
                /* @__PURE__ */ e("span", { className: t.srOnly, children: "due " }),
                u.due
              ] })
            ] }, u.id);
          }) })
        ] })
      ]
    }
  );
}
function mn({ speakers: n, company: i, revealed: r }) {
  const [o, m] = C(null), l = n.reduce((s, g) => s + g.talk, 0) || 1, _ = ["internal", "external"].map((s) => n.filter((g) => g.side === s)), b = _.flatMap(
    (s, g) => s.map((w, h) => {
      const p = `var(--pui-series-${g + 1})`, k = 100 - Math.round(50 * h / Math.max(1, s.length - 1));
      return {
        speaker: w,
        share: Math.round(w.talk / l * 100),
        color: h === 0 ? p : `color-mix(in oklab, ${p} ${k}%, var(--pui-surface))`,
        sideBreak: g === 0 && h === s.length - 1 && _[1].length > 0
      };
    })
  ), f = Math.round(_[0].reduce((s, g) => s + g.talk, 0) / l * 100), y = (s) => o && o !== s ? !0 : void 0;
  return /* @__PURE__ */ a("div", { className: t.section, children: [
    /* @__PURE__ */ a("div", { className: t.sectionHead, children: [
      /* @__PURE__ */ e("h3", { className: `${t.sectionTitle} ${t.fixedTitle}`, children: "Talk time" }),
      /* @__PURE__ */ a("div", { className: t.sectionMeta, children: [
        /* @__PURE__ */ a("span", { className: t.num, children: [
          "Your team ",
          f,
          "%"
        ] }),
        /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ a("span", { className: t.share, children: [
          /* @__PURE__ */ e("span", { className: t.shareName, children: i }),
          /* @__PURE__ */ a("span", { className: t.num, children: [
            100 - f,
            "%"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(
      "div",
      {
        className: t.bar,
        role: "img",
        "aria-label": b.map((s) => `${s.speaker.name} ${s.share}%`).join(", "),
        "data-in": r || void 0,
        onPointerLeave: () => m(null),
        children: b.map((s) => /* @__PURE__ */ e(
          "span",
          {
            className: t.segment,
            "data-side-break": s.sideBreak || void 0,
            "data-dim": y(s.speaker.id),
            style: { flexGrow: s.share, background: s.color },
            onPointerEnter: () => m(s.speaker.id)
          },
          s.speaker.id
        ))
      }
    ),
    /* @__PURE__ */ e("ul", { className: t.legend, onPointerLeave: () => m(null), children: b.map((s) => /* @__PURE__ */ a("li", { className: t.legendItem, "data-dim": y(s.speaker.id), onPointerEnter: () => m(s.speaker.id), children: [
      /* @__PURE__ */ e("span", { className: t.swatch, "aria-hidden": "true", style: { background: s.color } }),
      /* @__PURE__ */ e("span", { className: t.legendName, children: s.speaker.name }),
      /* @__PURE__ */ a("span", { className: t.legendShare, children: [
        s.share,
        "%"
      ] })
    ] }, s.speaker.id)) })
  ] });
}
function hn({ moments: n, speakers: i, call: r, momentId: o, defaultMomentId: m, loadClip: l, onMomentIdChange: _, touring: b, inView: f, announce: y }) {
  const s = z(() => [...n].sort((c, d) => c.at - d.at), [n]), [g, w] = C(m), h = Math.max(0, s.findIndex((c) => c.id === (o ?? g))), p = s[h], k = T([]), M = T(void 0), x = T(!1), S = (c) => {
    const d = s[c];
    d.id !== p.id && (o === void 0 && w(d.id), _?.(d.id, d));
  }, E = Ut({
    moment: p,
    speakerName: i.get(p.speakerId)?.name ?? "",
    loadClip: l,
    announce: y,
    running: f,
    // The player calls the latest render's onEnded, so these values are current.
    onEnded: () => {
      !b || !f || (S((h + 1) % s.length), M.current = setTimeout(() => L.current.play(), V));
    }
  }), L = T(E);
  L.current = E, P(() => {
    if (!(!b || !f))
      return M.current = setTimeout(() => L.current.play(), x.current ? V : dn + V), x.current = !0, () => clearTimeout(M.current);
  }, [b, f]);
  const F = (c) => {
    const d = s.length - 1, v = {
      ArrowRight: Math.min(d, h + 1),
      ArrowDown: Math.min(d, h + 1),
      ArrowLeft: Math.max(0, h - 1),
      ArrowUp: Math.max(0, h - 1),
      Home: 0,
      End: d
    };
    c.key in v && (c.preventDefault(), S(v[c.key]), k.current[v[c.key]]?.focus());
  }, O = cn.filter((c) => s.some((d) => d.type === c)), N = (c) => Math.max(0, Math.min(1, c.at / r.duration));
  return /* @__PURE__ */ a("div", { className: t.section, children: [
    /* @__PURE__ */ a("div", { className: t.sectionHead, children: [
      /* @__PURE__ */ e("h3", { className: t.sectionTitle, children: "Key moments" }),
      /* @__PURE__ */ e("div", { className: t.sectionMeta, children: /* @__PURE__ */ a("span", { className: t.num, children: [
        s.length,
        " flagged"
      ] }) })
    ] }),
    /* @__PURE__ */ a("div", { className: t.track, children: [
      /* @__PURE__ */ e("span", { className: t.rail, "aria-hidden": "true" }),
      /* @__PURE__ */ e("span", { className: t.railFill, "aria-hidden": "true", style: { transform: `scaleX(${N(p)})` } }),
      /* @__PURE__ */ e("div", { className: t.markers, role: "radiogroup", "aria-label": "Key moments", onKeyDown: F, children: s.map((c, d) => {
        const v = W[c.type], q = d === h;
        return /* @__PURE__ */ e(
          "button",
          {
            ref: (I) => {
              k.current[d] = I;
            },
            type: "button",
            role: "radio",
            "data-marker": c.id,
            "aria-checked": q,
            tabIndex: q ? 0 : -1,
            "aria-label": `${U[c.type]} at ${R(c.at)}, ${i.get(c.speakerId)?.name ?? ""}`,
            className: t.marker,
            style: { left: `clamp(12px, ${N(c) * 100}%, 100% - 12px)` },
            onClick: () => S(d),
            children: /* @__PURE__ */ e(v, {})
          },
          c.id
        );
      }) })
    ] }),
    /* @__PURE__ */ a("div", { className: t.ticks, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("span", { className: t.num, children: R(0) }),
      /* @__PURE__ */ e("span", { className: t.types, children: O.map((c) => {
        const d = W[c];
        return /* @__PURE__ */ a("span", { className: t.type, children: [
          /* @__PURE__ */ e(d, {}),
          U[c]
        ] }, c);
      }) }),
      /* @__PURE__ */ e("span", { className: t.num, children: R(r.duration) })
    ] }),
    /* @__PURE__ */ a("div", { className: t.panel, children: [
      /* @__PURE__ */ e("div", { className: t.quotes, children: s.map((c) => {
        const d = i.get(c.speakerId), v = d?.side === "external" ? [d.title, r.company].filter(Boolean).join(", ") : d?.title, q = W[c.type], I = c.id === p.id;
        return /* @__PURE__ */ a("figure", { className: t.quote, "aria-hidden": !I, "data-active": I || void 0, children: [
          /* @__PURE__ */ a("figcaption", { className: t.quoteHead, children: [
            /* @__PURE__ */ e(Y, { speaker: d }),
            /* @__PURE__ */ e("span", { className: t.quoteName, children: d?.name }),
            v && /* @__PURE__ */ e("span", { className: t.quoteRole, children: v }),
            /* @__PURE__ */ a("span", { className: t.quoteType, children: [
              /* @__PURE__ */ e(q, {}),
              /* @__PURE__ */ e("span", { children: U[c.type] }),
              /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ e("span", { className: t.num, children: R(c.at) })
            ] })
          ] }),
          /* @__PURE__ */ a("blockquote", { className: t.quoteText, children: [
            "“",
            c.quote,
            "”"
          ] })
        ] }, c.id);
      }) }),
      /* @__PURE__ */ e(Yt, { player: E, moment: p })
    ] })
  ] });
}
export {
  kn as CallInsights,
  ee as deriveRisk
};
