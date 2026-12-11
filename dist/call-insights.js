import "./call-insights.css";
import "./pui-foundation.css";
import { jsxs as s, jsx as e, Fragment as re } from "react/jsx-runtime";
import { useRef as b, useState as $, useCallback as ce, useLayoutEffect as ie, useEffect as P, useMemo as z } from "react";
import { Checkbox as oe } from "./checkbox.js";
import { u as le } from "./chunks/use-reduced-motion-K9i__c_f.js";
/* empty css                               */
import { IconButton as de } from "./button.js";
const me = "_root_1st5c_1", he = "_srOnly_1st5c_54", pe = "_num_1st5c_66", ue = "_section_1st5c_71", _e = "_sectionHead_1st5c_76", ye = "_sectionTitle_1st5c_85", ge = "_sectionMeta_1st5c_99", Ne = "_fixedTitle_1st5c_110", fe = "_share_1st5c_114", ke = "_shareName_1st5c_120", ve = "_titleMark_1st5c_125", we = "_model_1st5c_131", Te = "_header_1st5c_140", be = "_logo_1st5c_148", Me = "_headText_1st5c_159", xe = "_title_1st5c_125", $e = "_meta_1st5c_175", Ce = "_company_1st5c_187", Ie = "_platform_1st5c_193", Se = "_headAside_1st5c_200", Le = "_risk_1st5c_206", Ae = "_riskFace_1st5c_232", qe = "_attendees_1st5c_261", Re = "_mini_1st5c_266", Ee = "_bar_1st5c_294", Pe = "_segment_1st5c_307", Oe = "_legend_1st5c_317", He = "_legendItem_1st5c_326", De = "_swatch_1st5c_339", Fe = "_legendName_1st5c_346", je = "_legendShare_1st5c_353", Ke = "_track_1st5c_359", Be = "_rail_1st5c_364", Ge = "_railFill_1st5c_365", Ue = "_markers_1st5c_384", We = "_marker_1st5c_384", Ve = "_ticks_1st5c_433", Ye = "_types_1st5c_444", ze = "_type_1st5c_444", Xe = "_panel_1st5c_455", Je = "_quotes_1st5c_464", Qe = "_quote_1st5c_464", Ze = "_quoteHead_1st5c_491", et = "_quoteName_1st5c_497", tt = "_quoteRole_1st5c_503", nt = "_quoteType_1st5c_512", at = "_dot_1st5c_528", st = "_quoteText_1st5c_532", rt = "_player_1st5c_538", ct = "_play_1st5c_538", it = "_playFace_1st5c_570", ot = "_playGlyph_1st5c_589", lt = "_spinner_1st5c_593", dt = "_waveSlot_1st5c_603", mt = "_wave_1st5c_603", ht = "_bars_1st5c_624", pt = "_played_1st5c_642", ut = "_clipError_1st5c_650", _t = "_clipTime_1st5c_674", yt = "_clipTotal_1st5c_682", gt = "_summary_1st5c_687", Nt = "_summaryGhost_1st5c_691", ft = "_summaryText_1st5c_692", kt = "_thinking_1st5c_693", vt = "_chunk_1st5c_707", wt = "_summaryEmpty_1st5c_728", Tt = "_steps_1st5c_734", bt = "_step_1st5c_734", Mt = "_stepCheck_1st5c_749", xt = "_stepLabel_1st5c_753", $t = "_owner_1st5c_768", Ct = "_due_1st5c_777", It = "_platformName_1st5c_816", St = "_ownerName_1st5c_819", t = {
  root: me,
  srOnly: he,
  num: pe,
  section: ue,
  sectionHead: _e,
  sectionTitle: ye,
  sectionMeta: ge,
  fixedTitle: Ne,
  share: fe,
  shareName: ke,
  titleMark: ve,
  model: we,
  header: Te,
  logo: be,
  headText: Me,
  title: xe,
  meta: $e,
  company: Ce,
  platform: Ie,
  headAside: Se,
  risk: Le,
  riskFace: Ae,
  attendees: qe,
  mini: Re,
  bar: Ee,
  segment: Pe,
  legend: Oe,
  legendItem: He,
  swatch: De,
  legendName: Fe,
  legendShare: je,
  track: Ke,
  rail: Be,
  railFill: Ge,
  markers: Ue,
  marker: We,
  ticks: Ve,
  types: Ye,
  type: ze,
  panel: Xe,
  quotes: Je,
  quote: Qe,
  quoteHead: Ze,
  quoteName: et,
  quoteRole: tt,
  quoteType: nt,
  dot: at,
  quoteText: st,
  player: rt,
  play: ct,
  playFace: it,
  playGlyph: ot,
  spinner: lt,
  waveSlot: dt,
  wave: mt,
  bars: ht,
  played: pt,
  clipError: ut,
  clipTime: _t,
  clipTotal: yt,
  summary: gt,
  summaryGhost: Nt,
  summaryText: ft,
  thinking: kt,
  chunk: vt,
  summaryEmpty: wt,
  steps: Tt,
  step: bt,
  stepCheck: Mt,
  stepLabel: xt,
  owner: $t,
  due: Ct,
  platformName: It,
  ownerName: St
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
const Lt = (n) => /* @__PURE__ */ s(A, { ...n, children: [
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "2", y2: "22" }),
  /* @__PURE__ */ e("path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" })
] }), At = (n) => /* @__PURE__ */ s(A, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "m13 19 6-6" }),
  /* @__PURE__ */ e("path", { d: "M14.5 17.5 3.586 6.586A2 2 0 013 5.172V3h2.172a2 2 0 011.414.586L17.5 14.5" }),
  /* @__PURE__ */ e("path", { d: "m14.828 6.172 2.586-2.586A2 2 0 0118.828 3H21v2.172a2 2 0 01-.586 1.414l-2.586 2.586" }),
  /* @__PURE__ */ e("path", { d: "m16 16 4 4" }),
  /* @__PURE__ */ e("path", { d: "m19 21 2-2" }),
  /* @__PURE__ */ e("path", { d: "m5 14 4 4" }),
  /* @__PURE__ */ e("path", { d: "m5 21-2-2" }),
  /* @__PURE__ */ e("path", { d: "M7.5 16.5 4 20" })
] }), qt = (n) => /* @__PURE__ */ s(A, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }),
  /* @__PURE__ */ e("path", { d: "M12 15h.01" }),
  /* @__PURE__ */ e("path", { d: "M12 7v4" })
] }), Rt = (n) => /* @__PURE__ */ s(A, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }),
  /* @__PURE__ */ e("path", { d: "M12 9v4" }),
  /* @__PURE__ */ e("path", { d: "M12 17h.01" })
] }), te = (n) => /* @__PURE__ */ s(A, { ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ e("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), Et = (n) => /* @__PURE__ */ s(A, { ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ e("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Pt = (n) => /* @__PURE__ */ e(A, { fill: "currentColor", ...n, children: /* @__PURE__ */ e("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), Ot = (n) => /* @__PURE__ */ s(A, { fill: "currentColor", ...n, children: [
  /* @__PURE__ */ e("rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }),
  /* @__PURE__ */ e("rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" })
] }), Ht = (n) => /* @__PURE__ */ s(A, { ...n, children: [
  /* @__PURE__ */ e("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ e("path", { d: "M3 3v5h5" })
] }), Dt = (n) => /* @__PURE__ */ s("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...n, children: [
  /* @__PURE__ */ e("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".3", strokeWidth: "2" }),
  /* @__PURE__ */ e("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
] }), U = {
  pricing: Lt,
  competitor: At,
  objection: qt
}, Ft = {
  high: Rt,
  medium: te,
  low: Et
}, jt = Array(52).fill(40), Kt = 500, Bt = 0.01, G = (n) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
function E(n) {
  const i = Math.floor(n / 3600), r = Math.floor(n % 3600 / 60), l = String(Math.floor(n % 60)).padStart(2, "0");
  return i ? `${i}:${String(r).padStart(2, "0")}:${l}` : `${String(r).padStart(2, "0")}:${l}`;
}
function Gt(n) {
  const { moment: i } = n, r = b(n);
  r.current = n;
  const [l, h] = $("idle"), [d, _] = $(0), f = b(null), v = b("idle"), p = b(0), a = b(!1), g = b(null), T = b(0), N = b(void 0), o = (y) => {
    v.current = y, h(y);
  }, k = ce(() => {
    const y = r.current.moment.clip;
    f.current?.style.setProperty("--p", String(y ? p.current / y : 0)), _(Math.floor(p.current + 1e-6));
  }, []), M = () => {
    cancelAnimationFrame(T.current), g.current?.abort(), g.current = null;
  };
  ie(() => (p.current = 0, a.current = !1, o("idle"), k(), () => {
    M(), clearTimeout(N.current);
  }), [i.id, k]);
  const q = () => {
    let y = performance.now();
    const c = (m) => {
      const w = Math.min(0.25, (m - y) / 1e3);
      y = m, r.current.running && (p.current += w);
      const L = r.current.moment.clip;
      if (p.current >= L) {
        p.current = L, k(), a.current = !1, o("idle"), N.current = setTimeout(() => {
          p.current = 0, k(), r.current.onEnded();
        }, Kt);
        return;
      }
      k(), T.current = requestAnimationFrame(c);
    };
    T.current = requestAnimationFrame(c);
  }, C = () => {
    const { moment: y, speakerName: c, announce: m } = r.current;
    clearTimeout(N.current), o("playing"), m(`Playing the ${E(y.at)} clip from ${c}.`), q();
  }, R = () => {
    const { moment: y, loadClip: c, announce: m } = r.current;
    if (M(), clearTimeout(N.current), p.current >= y.clip && (p.current = 0, k()), !c) {
      a.current = !0, C();
      return;
    }
    const w = new AbortController();
    g.current = w, o("loading"), c(y, w.signal).then(
      () => {
        w.signal.aborted || (g.current = null, a.current = !0, C());
      },
      () => {
        w.signal.aborted || (g.current = null, o("error"), m(`The ${E(y.at)} clip is unavailable.`));
      }
    );
  }, S = () => {
    const y = v.current;
    y === "loading" ? (M(), o("idle")) : y === "playing" ? (cancelAnimationFrame(T.current), o("paused"), r.current.announce("Paused.")) : y === "paused" && a.current && p.current > 0 && p.current < r.current.moment.clip ? (o("playing"), q()) : R();
  };
  return { status: l, second: d, waveRef: f, toggle: S, play: () => {
    v.current !== "loading" && v.current !== "playing" && S();
  }, seek: (y) => {
    p.current = Math.max(0, Math.min(r.current.moment.clip, y)), v.current === "idle" && o("paused"), k();
  }, position: () => p.current };
}
const Ut = {
  idle: (n) => `Play clip at ${n}`,
  paused: (n) => `Play clip at ${n}`,
  playing: () => "Pause clip",
  loading: () => "Cancel loading",
  error: (n) => `Retry clip at ${n}`
};
function Wt({ player: n, moment: i }) {
  const { status: r, second: l, waveRef: h, toggle: d, seek: _, position: f } = n, v = i.peaks ?? jt, p = b(!1), a = (o) => {
    const k = o.currentTarget.getBoundingClientRect();
    _((o.clientX - k.left) / k.width * i.clip);
  }, g = (o) => {
    const k = i.clip - Bt, M = {
      ArrowRight: f() + 1,
      ArrowUp: f() + 1,
      ArrowLeft: f() - 1,
      ArrowDown: f() - 1,
      Home: 0,
      End: k
    };
    o.key in M && (o.preventDefault(), _(Math.min(k, M[o.key])));
  }, T = v.map((o, k) => /* @__PURE__ */ e("span", { style: { height: `${o}%` } }, k)), N = (o) => o.includes(r) ? !0 : void 0;
  return /* @__PURE__ */ s("div", { className: t.player, "data-state": r, children: [
    /* @__PURE__ */ s("button", { type: "button", className: t.play, "aria-label": Ut[r](E(i.at)), onClick: d, children: [
      /* @__PURE__ */ e("span", { className: t.playFace, "data-active": N(["idle", "paused"]), children: /* @__PURE__ */ e(Pt, { className: t.playGlyph }) }),
      /* @__PURE__ */ e("span", { className: t.playFace, "data-active": N(["playing"]), children: /* @__PURE__ */ e(Ot, {}) }),
      /* @__PURE__ */ e("span", { className: t.playFace, "data-active": N(["loading"]), children: /* @__PURE__ */ e(Dt, { className: t.spinner }) }),
      /* @__PURE__ */ e("span", { className: t.playFace, "data-active": N(["error"]), children: /* @__PURE__ */ e(Ht, {}) })
    ] }),
    /* @__PURE__ */ s("div", { className: t.waveSlot, children: [
      /* @__PURE__ */ s(
        "div",
        {
          ref: h,
          className: t.wave,
          role: "slider",
          tabIndex: 0,
          "aria-label": "Clip position",
          "aria-valuemin": 0,
          "aria-valuemax": i.clip,
          "aria-valuenow": l,
          "aria-valuetext": `${G(l)} of ${G(i.clip)}`,
          onKeyDown: g,
          onPointerDown: (o) => {
            o.button === 0 && (p.current = !0, o.currentTarget.setPointerCapture(o.pointerId), a(o));
          },
          onPointerMove: (o) => p.current && a(o),
          onPointerUp: () => p.current = !1,
          onPointerCancel: () => p.current = !1,
          children: [
            /* @__PURE__ */ e("span", { className: t.bars, "aria-hidden": "true", children: T }),
            /* @__PURE__ */ e("span", { className: `${t.bars} ${t.played}`, "aria-hidden": "true", children: T })
          ]
        }
      ),
      /* @__PURE__ */ s("span", { className: t.clipError, "aria-hidden": r !== "error", children: [
        /* @__PURE__ */ e(te, {}),
        "Clip unavailable, try again"
      ] })
    ] }),
    /* @__PURE__ */ s("span", { className: t.clipTime, children: [
      G(l),
      /* @__PURE__ */ s("span", { className: t.clipTotal, children: [
        " / ",
        G(i.clip)
      ] })
    ] })
  ] });
}
const Vt = "_glyph_1abye_2", Yt = "_glyphLayer_1abye_10", zt = "_tick_1abye_25", Xt = "_srOnly_1abye_35", D = {
  glyph: Vt,
  glyphLayer: Yt,
  tick: zt,
  srOnly: Xt
}, Jt = 2e3;
function Qt({ text: n, label: i }) {
  const [r, l] = $(!1);
  P(() => {
    if (!r) return;
    const _ = setTimeout(() => l(!1), Jt);
    return () => clearTimeout(_);
  }, [r]);
  const h = () => {
    navigator.clipboard?.writeText(n).then(
      () => l(!0),
      () => {
      }
    );
  }, d = r ? "copied" : "idle";
  return /* @__PURE__ */ s(re, { children: [
    /* @__PURE__ */ e(de, { variant: "ghost", size: "sm", "aria-label": i, "data-copy-state": d, onClick: h, children: /* @__PURE__ */ s("span", { className: D.glyph, "data-state": d, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("span", { className: D.glyphLayer, "data-layer": "copy", children: /* @__PURE__ */ s("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ e("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
        /* @__PURE__ */ e("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
      ] }) }),
      /* @__PURE__ */ e("span", { className: D.glyphLayer, "data-layer": "done", children: /* @__PURE__ */ e("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { className: D.tick, d: "M5 12.5l4.5 4.5L19 7.5", pathLength: "1" }) }) })
    ] }) }),
    /* @__PURE__ */ e("span", { className: D.srOnly, role: "status", "aria-live": "polite", children: r ? `${i}: Copied` : "" })
  ] });
}
function Zt(n) {
  const [i, r] = $({ inView: !1, seen: !1 });
  return P(() => {
    const l = n.current;
    if (!l || typeof IntersectionObserver > "u") {
      r({ inView: !0, seen: !0 });
      return;
    }
    const h = new IntersectionObserver(
      ([d]) => r((_) => ({ inView: d.isIntersecting, seen: _.seen || d.isIntersecting })),
      { threshold: 0.15 }
    );
    return h.observe(l), () => h.disconnect();
  }, [n]), i;
}
const en = 700, tn = 35, Z = [4, 6, 3, 7, 5, 8, 4, 6];
function nn(n) {
  const i = n.match(/\S+\s*/g) ?? [], r = [];
  for (let l = 0, h = 0; l < i.length; h++) {
    const d = Z[h % Z.length];
    r.push(i.slice(l, l + d).join("")), l += d;
  }
  return r;
}
function an({ text: n, label: i, start: r, instant: l }) {
  const h = z(() => nn(n), [n]), [d, _] = $(l || !n ? "done" : "waiting"), [f, v] = $(l ? h.length : 0);
  if (P(() => {
    (l || !n) && (_("done"), v(h.length));
  }, [l, n, h.length]), P(() => {
    if (d === "waiting" && r && _("thinking"), d === "thinking") {
      const a = setTimeout(() => _("streaming"), en);
      return () => clearTimeout(a);
    }
    if (d === "streaming") {
      const a = setInterval(() => v((g) => g + 1), tn);
      return () => clearInterval(a);
    }
  }, [d, r]), P(() => {
    d === "streaming" && f >= h.length && _("done");
  }, [d, f, h.length]), !n)
    return /* @__PURE__ */ e("div", { className: t.summary, children: /* @__PURE__ */ e("p", { className: t.summaryEmpty, children: "No summary for this call yet." }) });
  const p = d === "done";
  return /* @__PURE__ */ s("div", { className: t.summary, "aria-busy": !p, children: [
    /* @__PURE__ */ e("p", { className: t.summaryGhost, "aria-hidden": "true", children: n }),
    /* @__PURE__ */ e("p", { className: t.summaryText, "aria-hidden": !p, children: h.slice(0, f).map((a, g) => /* @__PURE__ */ e("span", { className: t.chunk, children: a }, g)) }),
    /* @__PURE__ */ e("span", { className: t.thinking, "aria-hidden": "true", "data-on": d === "waiting" || d === "thinking" || void 0, children: i })
  ] });
}
const W = { pricing: "Pricing", competitor: "Competitor", objection: "Objection" }, sn = ["pricing", "competitor", "objection"], rn = { high: "High risk", medium: "Medium risk", low: "Low risk" }, cn = ["high", "medium", "low"], on = 1600, V = 600;
function ee(n, i) {
  const r = new Set(i), l = n.filter((d) => d.risk !== !1), h = l.filter((d) => !r.has(d.id)).length;
  return h === 0 ? "low" : h === l.length && h >= 2 ? "high" : "medium";
}
function Y({ speaker: n }) {
  const i = n?.name.split(/\s+/).map((r) => r[0]).slice(0, 2).join("") ?? "?";
  return /* @__PURE__ */ e("span", { className: t.mini, "aria-hidden": "true", children: n?.avatar ? /* @__PURE__ */ e("img", { alt: "", src: n.avatar }) : i });
}
function gn({
  call: n,
  speakers: i,
  moments: r,
  summary: l,
  summaryModel: h,
  summaryIcon: d,
  nextSteps: _,
  doneStepIds: f,
  defaultDoneStepIds: v,
  onDoneStepIdsChange: p,
  risk: a,
  momentId: g,
  defaultMomentId: T,
  onMomentIdChange: N,
  autoPlay: o = !1,
  loadClip: k,
  className: M
}) {
  const q = b(null), C = le(), { inView: R, seen: S } = Zt(q), [F, O] = $(""), [y, c] = $(!1), [m, w] = $(v ?? []), L = f ?? m, I = new Set(L), X = z(() => new Map(i.map((u) => [u.id, u])), [i]), j = a ?? ee(_, I), J = Math.round(n.duration / 60), ne = (u, x) => {
    const H = _.filter((B) => B.id === u.id ? x : I.has(B.id)).map((B) => B.id);
    f === void 0 && w(H);
    const K = ee(_, H), se = a === void 0 && K !== j ? ` Deal risk is now ${K}.` : "";
    O(`${x ? "Done" : "Reopened"}: ${u.label}.${se}`), p?.(H, u);
  }, Q = () => c(!0), ae = _.filter((u) => I.has(u.id)).length;
  return /* @__PURE__ */ s(
    "section",
    {
      ref: q,
      className: `${t.root} ${M ?? ""}`,
      "aria-label": `${n.company} call insights`,
      onPointerDownCapture: Q,
      onKeyDownCapture: Q,
      children: [
        /* @__PURE__ */ e("span", { className: t.srOnly, role: "status", "aria-live": "polite", children: F }),
        /* @__PURE__ */ s("header", { className: `${t.section} ${t.header}`, children: [
          /* @__PURE__ */ e("span", { className: t.logo, role: "img", "aria-label": n.company, children: n.logo ?? n.company.slice(0, 1) }),
          /* @__PURE__ */ s("div", { className: t.headText, children: [
            /* @__PURE__ */ e("h2", { className: t.title, children: n.title }),
            /* @__PURE__ */ s("p", { className: t.meta, children: [
              /* @__PURE__ */ s("span", { className: t.company, children: [
                n.company,
                /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true", children: "·" })
              ] }),
              n.platformMark && /* @__PURE__ */ e("span", { className: t.platform, role: "img", "aria-label": n.platform, children: n.platformMark }),
              n.platform && /* @__PURE__ */ e("span", { className: t.platformName, children: n.platform }),
              (n.platform || n.platformMark) && /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ e("span", { children: n.date }),
              /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ s("span", { className: t.num, children: [
                J,
                " min"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ s("div", { className: t.headAside, children: [
            /* @__PURE__ */ e("span", { className: t.risk, "data-risk": j, children: cn.map((u) => {
              const x = Ft[u];
              return /* @__PURE__ */ s("span", { className: t.riskFace, "data-active": u === j || void 0, "aria-hidden": u !== j, children: [
                /* @__PURE__ */ e(x, {}),
                /* @__PURE__ */ e("span", { children: rn[u] })
              ] }, u);
            }) }),
            /* @__PURE__ */ e("span", { className: t.attendees, role: "img", "aria-label": `${i.length} attendees: ${i.map((u) => u.name).join(", ")}`, children: i.map((u) => /* @__PURE__ */ e(Y, { speaker: u }, u.id)) })
          ] })
        ] }),
        /* @__PURE__ */ e(ln, { speakers: i, company: n.company, revealed: S || C }),
        r.length > 0 && /* @__PURE__ */ e(
          dn,
          {
            moments: r,
            speakers: X,
            call: n,
            momentId: g,
            defaultMomentId: T,
            loadClip: k,
            onMomentIdChange: N,
            touring: o && !C && !y,
            inView: R,
            announce: O
          }
        ),
        /* @__PURE__ */ s("div", { className: t.section, children: [
          /* @__PURE__ */ s("div", { className: t.sectionHead, children: [
            /* @__PURE__ */ s("h3", { className: t.sectionTitle, children: [
              d && /* @__PURE__ */ e("span", { className: t.titleMark, "aria-hidden": "true", children: d }),
              /* @__PURE__ */ e("span", { children: "Summary" }),
              h && /* @__PURE__ */ e("span", { className: t.model, children: h })
            ] }),
            l && /* @__PURE__ */ e("div", { className: t.sectionMeta, children: /* @__PURE__ */ e(Qt, { text: l, label: "Copy summary" }) })
          ] }),
          /* @__PURE__ */ e(an, { text: l, label: `Summarizing ${J} min call`, start: S, instant: C || !o })
        ] }),
        /* @__PURE__ */ s("div", { className: t.section, children: [
          /* @__PURE__ */ s("div", { className: t.sectionHead, children: [
            /* @__PURE__ */ e("h3", { className: t.sectionTitle, children: "Next steps" }),
            /* @__PURE__ */ e("div", { className: t.sectionMeta, children: /* @__PURE__ */ s("span", { className: t.num, children: [
              ae,
              " of ",
              _.length,
              " done"
            ] }) })
          ] }),
          /* @__PURE__ */ e("ul", { className: t.steps, children: _.map((u) => {
            const x = X.get(u.ownerId), H = x ? `, owner ${x.name}${x.side === "external" ? `, ${n.company}` : ""}` : "";
            return /* @__PURE__ */ s("li", { className: t.step, "data-done": I.has(u.id) || void 0, children: [
              /* @__PURE__ */ e(oe, { className: t.stepCheck, checked: I.has(u.id), onCheckedChange: (K) => ne(u, K), "aria-label": u.label }),
              /* @__PURE__ */ e("span", { className: t.stepLabel, children: u.label }),
              /* @__PURE__ */ s("span", { className: t.owner, title: x?.name, children: [
                /* @__PURE__ */ e(Y, { speaker: x }),
                /* @__PURE__ */ e("span", { className: t.ownerName, children: x?.name.split(" ")[0] }),
                /* @__PURE__ */ e("span", { className: t.srOnly, children: H })
              ] }),
              /* @__PURE__ */ s("span", { className: t.due, children: [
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
function ln({ speakers: n, company: i, revealed: r }) {
  const [l, h] = $(null), d = n.reduce((a, g) => a + g.talk, 0) || 1, _ = ["internal", "external"].map((a) => n.filter((g) => g.side === a)), f = _.flatMap(
    (a, g) => a.map((T, N) => {
      const o = `var(--ci-series-${g + 1})`, k = 100 - Math.round(50 * N / Math.max(1, a.length - 1));
      return {
        speaker: T,
        share: Math.round(T.talk / d * 100),
        color: N === 0 ? o : `color-mix(in oklab, ${o} ${k}%, var(--ci-surface))`,
        sideBreak: g === 0 && N === a.length - 1 && _[1].length > 0
      };
    })
  ), v = Math.round(_[0].reduce((a, g) => a + g.talk, 0) / d * 100), p = (a) => l && l !== a ? !0 : void 0;
  return /* @__PURE__ */ s("div", { className: t.section, children: [
    /* @__PURE__ */ s("div", { className: t.sectionHead, children: [
      /* @__PURE__ */ e("h3", { className: `${t.sectionTitle} ${t.fixedTitle}`, children: "Talk time" }),
      /* @__PURE__ */ s("div", { className: t.sectionMeta, children: [
        /* @__PURE__ */ s("span", { className: t.num, children: [
          "Your team ",
          v,
          "%"
        ] }),
        /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ s("span", { className: t.share, children: [
          /* @__PURE__ */ e("span", { className: t.shareName, children: i }),
          /* @__PURE__ */ s("span", { className: t.num, children: [
            100 - v,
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
        "aria-label": f.map((a) => `${a.speaker.name} ${a.share}%`).join(", "),
        "data-in": r || void 0,
        onPointerLeave: () => h(null),
        children: f.map((a) => /* @__PURE__ */ e(
          "span",
          {
            className: t.segment,
            "data-side-break": a.sideBreak || void 0,
            "data-dim": p(a.speaker.id),
            style: { flexGrow: a.share, background: a.color },
            onPointerEnter: () => h(a.speaker.id)
          },
          a.speaker.id
        ))
      }
    ),
    /* @__PURE__ */ e("ul", { className: t.legend, onPointerLeave: () => h(null), children: f.map((a) => /* @__PURE__ */ s("li", { className: t.legendItem, "data-dim": p(a.speaker.id), onPointerEnter: () => h(a.speaker.id), children: [
      /* @__PURE__ */ e("span", { className: t.swatch, "aria-hidden": "true", style: { background: a.color } }),
      /* @__PURE__ */ e("span", { className: t.legendName, children: a.speaker.name }),
      /* @__PURE__ */ s("span", { className: t.legendShare, children: [
        a.share,
        "%"
      ] })
    ] }, a.speaker.id)) })
  ] });
}
function dn({ moments: n, speakers: i, call: r, momentId: l, defaultMomentId: h, loadClip: d, onMomentIdChange: _, touring: f, inView: v, announce: p }) {
  const a = z(() => [...n].sort((c, m) => c.at - m.at), [n]), [g, T] = $(h), N = Math.max(0, a.findIndex((c) => c.id === (l ?? g))), o = a[N], k = b([]), M = b(void 0), q = b(!1), C = (c) => {
    const m = a[c];
    m.id !== o.id && (l === void 0 && T(m.id), _?.(m.id, m));
  }, R = Gt({
    moment: o,
    speakerName: i.get(o.speakerId)?.name ?? "",
    loadClip: d,
    announce: p,
    running: v,
    // The player calls the latest render's onEnded, so these values are current.
    onEnded: () => {
      !f || !v || (C((N + 1) % a.length), M.current = setTimeout(() => S.current.play(), V));
    }
  }), S = b(R);
  S.current = R, P(() => {
    if (!(!f || !v))
      return M.current = setTimeout(() => S.current.play(), q.current ? V : on + V), q.current = !0, () => clearTimeout(M.current);
  }, [f, v]);
  const F = (c) => {
    const m = a.length - 1, w = {
      ArrowRight: Math.min(m, N + 1),
      ArrowDown: Math.min(m, N + 1),
      ArrowLeft: Math.max(0, N - 1),
      ArrowUp: Math.max(0, N - 1),
      Home: 0,
      End: m
    };
    c.key in w && (c.preventDefault(), C(w[c.key]), k.current[w[c.key]]?.focus());
  }, O = sn.filter((c) => a.some((m) => m.type === c)), y = (c) => Math.max(0, Math.min(1, c.at / r.duration));
  return /* @__PURE__ */ s("div", { className: t.section, children: [
    /* @__PURE__ */ s("div", { className: t.sectionHead, children: [
      /* @__PURE__ */ e("h3", { className: t.sectionTitle, children: "Key moments" }),
      /* @__PURE__ */ e("div", { className: t.sectionMeta, children: /* @__PURE__ */ s("span", { className: t.num, children: [
        a.length,
        " flagged"
      ] }) })
    ] }),
    /* @__PURE__ */ s("div", { className: t.track, children: [
      /* @__PURE__ */ e("span", { className: t.rail, "aria-hidden": "true" }),
      /* @__PURE__ */ e("span", { className: t.railFill, "aria-hidden": "true", style: { transform: `scaleX(${y(o)})` } }),
      /* @__PURE__ */ e("div", { className: t.markers, role: "radiogroup", "aria-label": "Key moments", onKeyDown: F, children: a.map((c, m) => {
        const w = U[c.type], L = m === N;
        return /* @__PURE__ */ e(
          "button",
          {
            ref: (I) => {
              k.current[m] = I;
            },
            type: "button",
            role: "radio",
            "data-marker": c.id,
            "aria-checked": L,
            tabIndex: L ? 0 : -1,
            "aria-label": `${W[c.type]} at ${E(c.at)}, ${i.get(c.speakerId)?.name ?? ""}`,
            className: t.marker,
            style: { left: `clamp(12px, ${y(c) * 100}%, 100% - 12px)` },
            onClick: () => C(m),
            children: /* @__PURE__ */ e(w, {})
          },
          c.id
        );
      }) })
    ] }),
    /* @__PURE__ */ s("div", { className: t.ticks, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("span", { className: t.num, children: E(0) }),
      /* @__PURE__ */ e("span", { className: t.types, children: O.map((c) => {
        const m = U[c];
        return /* @__PURE__ */ s("span", { className: t.type, children: [
          /* @__PURE__ */ e(m, {}),
          W[c]
        ] }, c);
      }) }),
      /* @__PURE__ */ e("span", { className: t.num, children: E(r.duration) })
    ] }),
    /* @__PURE__ */ s("div", { className: t.panel, children: [
      /* @__PURE__ */ e("div", { className: t.quotes, children: a.map((c) => {
        const m = i.get(c.speakerId), w = m?.side === "external" ? [m.title, r.company].filter(Boolean).join(", ") : m?.title, L = U[c.type], I = c.id === o.id;
        return /* @__PURE__ */ s("figure", { className: t.quote, "aria-hidden": !I, "data-active": I || void 0, children: [
          /* @__PURE__ */ s("figcaption", { className: t.quoteHead, children: [
            /* @__PURE__ */ e(Y, { speaker: m }),
            /* @__PURE__ */ e("span", { className: t.quoteName, children: m?.name }),
            w && /* @__PURE__ */ e("span", { className: t.quoteRole, children: w }),
            /* @__PURE__ */ s("span", { className: t.quoteType, children: [
              /* @__PURE__ */ e(L, {}),
              /* @__PURE__ */ e("span", { children: W[c.type] }),
              /* @__PURE__ */ e("span", { className: t.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ e("span", { className: t.num, children: E(c.at) })
            ] })
          ] }),
          /* @__PURE__ */ s("blockquote", { className: t.quoteText, children: [
            "“",
            c.quote,
            "”"
          ] })
        ] }, c.id);
      }) }),
      /* @__PURE__ */ e(Wt, { player: R, moment: o })
    ] })
  ] });
}
export {
  gn as CallInsights,
  ee as deriveRisk
};
