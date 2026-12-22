import "./call-insights.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as s, Fragment as re } from "react/jsx-runtime";
import { useRef as b, useState as C, useCallback as ce, useLayoutEffect as ie, useEffect as A, useMemo as V } from "react";
import { Checkbox as oe } from "./checkbox.js";
import { u as le } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { r as de } from "./chunks/keyboard-CWo-RCLL.js";
import { u as me } from "./chunks/use-drag-DxpD1QCo.js";
import { IconMessageReport as ue, IconSwords as pe, IconCurrencyDollar as he, IconPlayerPlayFilled as _e, IconPlayerPauseFilled as ye, IconRotate as ge, IconAlertTriangle as Ne, IconAlertCircle as fe, IconCircleCheck as ke } from "@tabler/icons-react";
import { IconButton as ve } from "./button.js";
const we = "_root_3cdmd_1", Te = "_srOnly_3cdmd_20", be = "_num_3cdmd_32", Me = "_section_3cdmd_37", Ie = "_sectionHead_3cdmd_42", $e = "_sectionTitle_3cdmd_51", Ce = "_sectionMeta_3cdmd_68", Se = "_fixedTitle_3cdmd_79", xe = "_share_3cdmd_83", qe = "_shareName_3cdmd_89", Le = "_titleMark_3cdmd_94", Re = "_model_3cdmd_100", Ee = "_header_3cdmd_109", Pe = "_logo_3cdmd_120", Ae = "_headText_3cdmd_132", Oe = "_title_3cdmd_94", De = "_meta_3cdmd_146", Fe = "_company_3cdmd_158", He = "_platform_3cdmd_164", Ke = "_headAside_3cdmd_171", je = "_risk_3cdmd_177", Be = "_riskFace_3cdmd_203", Ge = "_attendees_3cdmd_232", ze = "_mini_3cdmd_237", We = "_bar_3cdmd_265", Ue = "_segment_3cdmd_278", Ye = "_legend_3cdmd_288", Ve = "_legendItem_3cdmd_297", Xe = "_swatch_3cdmd_310", Je = "_legendName_3cdmd_317", Qe = "_legendShare_3cdmd_324", Ze = "_track_3cdmd_330", en = "_rail_3cdmd_335", nn = "_railFill_3cdmd_336", tn = "_markers_3cdmd_356", an = "_marker_3cdmd_356", sn = "_play_3cdmd_396", rn = "_ticks_3cdmd_412", cn = "_types_3cdmd_423", on = "_type_3cdmd_423", ln = "_panel_3cdmd_434", dn = "_quotes_3cdmd_443", mn = "_quote_3cdmd_443", un = "_quoteHead_3cdmd_470", pn = "_quoteName_3cdmd_476", hn = "_quoteRole_3cdmd_482", _n = "_quoteType_3cdmd_491", yn = "_dot_3cdmd_507", gn = "_quoteText_3cdmd_511", Nn = "_player_3cdmd_517", fn = "_playFace_3cdmd_541", kn = "_playGlyph_3cdmd_560", vn = "_spinner_3cdmd_564", wn = "_waveSlot_3cdmd_574", Tn = "_wave_3cdmd_574", bn = "_bars_3cdmd_595", Mn = "_played_3cdmd_615", In = "_clipError_3cdmd_623", $n = "_clipTime_3cdmd_647", Cn = "_clipTotal_3cdmd_655", Sn = "_summary_3cdmd_660", xn = "_summaryGhost_3cdmd_664", qn = "_summaryText_3cdmd_665", Ln = "_thinking_3cdmd_666", Rn = "_chunk_3cdmd_680", En = "_summaryEmpty_3cdmd_701", Pn = "_steps_3cdmd_707", An = "_step_3cdmd_707", On = "_stepCheck_3cdmd_722", Dn = "_stepLabel_3cdmd_726", Fn = "_owner_3cdmd_741", Hn = "_due_3cdmd_750", Kn = "_platformName_3cdmd_789", jn = "_ownerName_3cdmd_792", e = {
  root: we,
  srOnly: Te,
  num: be,
  section: Me,
  sectionHead: Ie,
  sectionTitle: $e,
  sectionMeta: Ce,
  fixedTitle: Se,
  share: xe,
  shareName: qe,
  titleMark: Le,
  model: Re,
  header: Ee,
  logo: Pe,
  headText: Ae,
  title: Oe,
  meta: De,
  company: Fe,
  platform: He,
  headAside: Ke,
  risk: je,
  riskFace: Be,
  attendees: Ge,
  mini: ze,
  bar: We,
  segment: Ue,
  legend: Ye,
  legendItem: Ve,
  swatch: Xe,
  legendName: Je,
  legendShare: Qe,
  track: Ze,
  rail: en,
  railFill: nn,
  markers: tn,
  marker: an,
  play: sn,
  ticks: rn,
  types: cn,
  type: on,
  panel: ln,
  quotes: dn,
  quote: mn,
  quoteHead: un,
  quoteName: pn,
  quoteRole: hn,
  quoteType: _n,
  dot: yn,
  quoteText: gn,
  player: Nn,
  playFace: fn,
  playGlyph: kn,
  spinner: vn,
  waveSlot: wn,
  wave: Tn,
  bars: bn,
  played: Mn,
  clipError: In,
  clipTime: $n,
  clipTotal: Cn,
  summary: Sn,
  summaryGhost: xn,
  summaryText: qn,
  thinking: Ln,
  chunk: Rn,
  summaryEmpty: En,
  steps: Pn,
  step: An,
  stepCheck: On,
  stepLabel: Dn,
  owner: Fn,
  due: Hn,
  platformName: Kn,
  ownerName: jn
}, R = (t) => (i) => /* @__PURE__ */ n(t, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...i }), Bn = R(he), Gn = R(pe), zn = R(ue), Wn = R(Ne), ne = R(fe), Un = R(ke), Yn = R(_e), Vn = R(ye), Xn = R(ge), Jn = (t) => /* @__PURE__ */ s("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...t, children: [
  /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".3", strokeWidth: "2" }),
  /* @__PURE__ */ n("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
] }), z = {
  pricing: Bn,
  competitor: Gn,
  objection: zn
}, Qn = {
  high: Wn,
  medium: ne,
  low: Un
}, Zn = Array(52).fill(40), et = 500, nt = 0.01, G = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
function P(t) {
  const i = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), o = String(Math.floor(t % 60)).padStart(2, "0");
  return i ? `${i}:${String(r).padStart(2, "0")}:${o}` : `${String(r).padStart(2, "0")}:${o}`;
}
function tt(t) {
  const { moment: i } = t, r = b(t);
  r.current = t;
  const [o, m] = C("idle"), [l, _] = C(0), k = b(null), f = b("idle"), y = b(0), a = b(!1), g = b(null), T = b(0), u = b(void 0), p = (N) => {
    f.current = N, m(N);
  }, v = ce(() => {
    const N = r.current.moment.clip;
    k.current?.style.setProperty("--p", String(N ? y.current / N : 0)), _(Math.floor(y.current + 1e-6));
  }, []), M = () => {
    cancelAnimationFrame(T.current), g.current?.abort(), g.current = null;
  };
  ie(() => (y.current = 0, a.current = !1, p("idle"), v(), () => {
    M(), clearTimeout(u.current);
  }), [i.id, v]);
  const I = () => {
    let N = performance.now();
    const c = (d) => {
      const w = Math.min(0.25, (d - N) / 1e3);
      N = d, r.current.running && (y.current += w);
      const L = r.current.moment.clip;
      if (y.current >= L) {
        y.current = L, v(), a.current = !1, p("idle"), u.current = setTimeout(() => {
          y.current = 0, v(), r.current.onEnded();
        }, et);
        return;
      }
      v(), T.current = requestAnimationFrame(c);
    };
    T.current = requestAnimationFrame(c);
  }, S = () => {
    const { moment: N, speakerName: c, announce: d } = r.current;
    clearTimeout(u.current), p("playing"), d(`Playing the ${P(N.at)} clip from ${c}.`), I();
  }, E = () => {
    const { moment: N, loadClip: c, announce: d } = r.current;
    if (M(), clearTimeout(u.current), y.current >= N.clip && (y.current = 0, v()), !c) {
      a.current = !0, S();
      return;
    }
    const w = new AbortController();
    g.current = w, p("loading"), c(N, w.signal).then(
      () => {
        w.signal.aborted || (g.current = null, a.current = !0, S());
      },
      () => {
        w.signal.aborted || (g.current = null, p("error"), d(`The ${P(N.at)} clip is unavailable.`));
      }
    );
  }, q = () => {
    const N = f.current;
    N === "loading" ? (M(), p("idle")) : N === "playing" ? (cancelAnimationFrame(T.current), p("paused"), r.current.announce("Paused.")) : N === "paused" && a.current && y.current > 0 && y.current < r.current.moment.clip ? (p("playing"), I()) : E();
  };
  return { status: o, second: l, waveRef: k, toggle: q, play: () => {
    f.current !== "loading" && f.current !== "playing" && q();
  }, seek: (N) => {
    y.current = Math.max(0, Math.min(r.current.moment.clip, N)), f.current === "idle" && p("paused"), v();
  }, position: () => y.current };
}
const at = {
  idle: (t) => `Play clip at ${t}`,
  paused: (t) => `Play clip at ${t}`,
  playing: () => "Pause clip",
  loading: () => "Cancel loading",
  error: (t) => `Retry clip at ${t}`
};
function st({ player: t, moment: i }) {
  const { status: r, second: o, waveRef: m, toggle: l, seek: _, position: k } = t, f = i.peaks ?? Zn, y = me(), a = (u) => {
    const p = i.clip - nt, v = de(u, k(), 0, p, 1, 5);
    v !== void 0 && (u.preventDefault(), _(Math.min(p, Math.max(0, v))));
  }, g = f.map((u, p) => /* @__PURE__ */ n("span", { style: { "--h": u / 100 } }, p)), T = (u) => u.includes(r) ? !0 : void 0;
  return /* @__PURE__ */ s("div", { className: e.player, "data-state": r, children: [
    /* @__PURE__ */ s("button", { type: "button", className: e.play, "aria-label": at[r](P(i.at)), onClick: l, children: [
      /* @__PURE__ */ n("span", { className: e.playFace, "data-active": T(["idle", "paused"]), children: /* @__PURE__ */ n(Yn, { className: e.playGlyph }) }),
      /* @__PURE__ */ n("span", { className: e.playFace, "data-active": T(["playing"]), children: /* @__PURE__ */ n(Vn, {}) }),
      /* @__PURE__ */ n("span", { className: e.playFace, "data-active": T(["loading"]), children: /* @__PURE__ */ n(Jn, { className: e.spinner }) }),
      /* @__PURE__ */ n("span", { className: e.playFace, "data-active": T(["error"]), children: /* @__PURE__ */ n(Xn, {}) })
    ] }),
    /* @__PURE__ */ s("div", { className: e.waveSlot, children: [
      /* @__PURE__ */ s(
        "div",
        {
          ref: m,
          className: e.wave,
          role: "slider",
          tabIndex: 0,
          "aria-label": "Clip position",
          "aria-valuemin": 0,
          "aria-valuemax": i.clip,
          "aria-valuenow": o,
          "aria-valuetext": `${G(o)} of ${G(i.clip)}`,
          onKeyDown: a,
          onPointerDown: (u) => {
            if (u.button !== 0 || !u.isPrimary) return;
            const { left: p, width: v } = u.currentTarget.getBoundingClientRect(), M = (I) => _((I - p) / v * i.clip);
            M(u.clientX), y(u, { onMove: ({ x: I }) => M(I), onEnd: () => {
            } });
          },
          children: [
            /* @__PURE__ */ n("span", { className: e.bars, "aria-hidden": "true", children: g }),
            /* @__PURE__ */ n("span", { className: `${e.bars} ${e.played}`, "aria-hidden": "true", children: g })
          ]
        }
      ),
      /* @__PURE__ */ s("span", { className: e.clipError, "aria-hidden": r !== "error", children: [
        /* @__PURE__ */ n(ne, {}),
        "Clip unavailable, try again"
      ] })
    ] }),
    /* @__PURE__ */ s("span", { className: e.clipTime, children: [
      G(o),
      /* @__PURE__ */ s("span", { className: e.clipTotal, children: [
        " / ",
        G(i.clip)
      ] })
    ] })
  ] });
}
const rt = "_glyph_12szs_1", ct = "_glyphLayer_12szs_9", it = "_tick_12szs_24", ot = "_srOnly_12szs_34", F = {
  glyph: rt,
  glyphLayer: ct,
  tick: it,
  srOnly: ot
}, lt = 2e3;
function dt({ text: t, label: i }) {
  const [r, o] = C(!1);
  A(() => {
    if (!r) return;
    const _ = setTimeout(() => o(!1), lt);
    return () => clearTimeout(_);
  }, [r]);
  const m = () => {
    navigator.clipboard?.writeText(t).then(
      () => o(!0),
      () => {
      }
    );
  }, l = r ? "copied" : "idle";
  return /* @__PURE__ */ s(re, { children: [
    /* @__PURE__ */ n(ve, { variant: "ghost", size: "sm", "aria-label": i, "data-copy-state": l, onClick: m, children: /* @__PURE__ */ s("span", { className: F.glyph, "data-state": l, "aria-hidden": "true", children: [
      /* @__PURE__ */ n("span", { className: F.glyphLayer, "data-layer": "copy", children: /* @__PURE__ */ s("svg", { width: "var(--pui-icon-md)", height: "var(--pui-icon-md)", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "var(--pui-icon-stroke, 2)", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
        /* @__PURE__ */ n("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
      ] }) }),
      /* @__PURE__ */ n("span", { className: F.glyphLayer, "data-layer": "done", children: /* @__PURE__ */ n("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ n("path", { className: F.tick, d: "M5 12.5l4.5 4.5L19 7.5", pathLength: "1" }) }) })
    ] }) }),
    /* @__PURE__ */ n("span", { className: F.srOnly, role: "status", "aria-live": "polite", children: r ? `${i}: Copied` : "" })
  ] });
}
function mt(t) {
  const [i, r] = C({ inView: !1, seen: !1 });
  return A(() => {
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
const ut = 700, pt = 35, Z = [4, 6, 3, 7, 5, 8, 4, 6];
function ht(t) {
  const i = t.match(/\S+\s*/g) ?? [], r = [];
  for (let o = 0, m = 0; o < i.length; m++) {
    const l = Z[m % Z.length];
    r.push(i.slice(o, o + l).join("")), o += l;
  }
  return r;
}
function _t({ text: t, label: i, start: r, instant: o }) {
  const m = V(() => ht(t), [t]), [l, _] = C(o || !t ? "done" : "waiting"), [k, f] = C(o ? m.length : 0);
  if (A(() => {
    (o || !t) && (_("done"), f(m.length));
  }, [o, t, m.length]), A(() => {
    if (l === "waiting" && r && _("thinking"), l === "thinking") {
      const a = setTimeout(() => _("streaming"), ut);
      return () => clearTimeout(a);
    }
    if (l === "streaming") {
      const a = setInterval(() => f((g) => g + 1), pt);
      return () => clearInterval(a);
    }
  }, [l, r]), A(() => {
    l === "streaming" && k >= m.length && _("done");
  }, [l, k, m.length]), !t)
    return /* @__PURE__ */ n("div", { className: e.summary, children: /* @__PURE__ */ n("p", { className: e.summaryEmpty, children: "No summary for this call yet." }) });
  const y = l === "done";
  return /* @__PURE__ */ s("div", { className: e.summary, "aria-busy": !y, children: [
    /* @__PURE__ */ n("p", { className: e.summaryGhost, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ n("p", { className: e.summaryText, "aria-hidden": !y, children: m.slice(0, k).map((a, g) => /* @__PURE__ */ n("span", { className: e.chunk, children: a }, g)) }),
    /* @__PURE__ */ n("span", { className: e.thinking, "aria-hidden": "true", "data-on": l === "waiting" || l === "thinking" || void 0, children: i })
  ] });
}
const W = { pricing: "Pricing", competitor: "Competitor", objection: "Objection" }, yt = ["pricing", "competitor", "objection"], gt = { high: "High risk", medium: "Medium risk", low: "Low risk" }, Nt = ["high", "medium", "low"], ft = 1600, U = 600;
function ee(t, i) {
  const r = new Set(i), o = t.filter((l) => l.risk !== !1), m = o.filter((l) => !r.has(l.id)).length;
  return m === 0 ? "low" : m === o.length && m >= 2 ? "high" : "medium";
}
function Y({ speaker: t }) {
  const i = t?.name.split(/\s+/).map((r) => r[0]).slice(0, 2).join("") ?? "?";
  return /* @__PURE__ */ n("span", { className: e.mini, "aria-hidden": "true", children: t?.avatar ? /* @__PURE__ */ n("img", { alt: "", src: t.avatar }) : i });
}
function qt({
  call: t,
  speakers: i,
  moments: r,
  summary: o,
  summaryModel: m,
  summaryIcon: l,
  nextSteps: _,
  doneStepIds: k,
  defaultDoneStepIds: f,
  onDoneStepIdsChange: y,
  risk: a,
  momentId: g,
  defaultMomentId: T,
  onMomentIdChange: u,
  autoPlay: p = !1,
  loadClip: v,
  className: M
}) {
  const I = b(null), S = le(), { inView: E, seen: q } = mt(I), [H, O] = C(""), [N, c] = C(!1), [d, w] = C(f ?? []), L = k ?? d, x = new Set(L), X = V(() => new Map(i.map((h) => [h.id, h])), [i]), K = a ?? ee(_, x), J = Math.round(t.duration / 60), te = (h, $) => {
    const D = _.filter((B) => B.id === h.id ? $ : x.has(B.id)).map((B) => B.id);
    k === void 0 && w(D);
    const j = ee(_, D), se = a === void 0 && j !== K ? ` Deal risk is now ${j}.` : "";
    O(`${$ ? "Done" : "Reopened"}: ${h.label}.${se}`), y?.(D, h);
  }, Q = () => c(!0), ae = _.filter((h) => x.has(h.id)).length;
  return /* @__PURE__ */ s(
    "section",
    {
      ref: I,
      className: `${e.root} ${M ?? ""}`,
      "aria-label": `${t.company} call insights`,
      onPointerDownCapture: Q,
      onKeyDownCapture: Q,
      children: [
        /* @__PURE__ */ n("span", { className: e.srOnly, role: "status", "aria-live": "polite", children: H }),
        /* @__PURE__ */ s("header", { className: `${e.section} ${e.header}`, children: [
          /* @__PURE__ */ n("span", { className: e.logo, role: "img", "aria-label": t.company, children: t.logo ?? t.company.slice(0, 1) }),
          /* @__PURE__ */ s("div", { className: e.headText, children: [
            /* @__PURE__ */ n("h2", { className: e.title, children: t.title }),
            /* @__PURE__ */ s("p", { className: e.meta, children: [
              /* @__PURE__ */ s("span", { className: e.company, children: [
                t.company,
                /* @__PURE__ */ n("span", { className: e.dot, "aria-hidden": "true", children: "·" })
              ] }),
              t.platformMark && /* @__PURE__ */ n("span", { className: e.platform, role: "img", "aria-label": t.platform, children: t.platformMark }),
              t.platform && /* @__PURE__ */ n("span", { className: e.platformName, children: t.platform }),
              (t.platform || t.platformMark) && /* @__PURE__ */ n("span", { className: e.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ n("span", { children: t.date }),
              /* @__PURE__ */ n("span", { className: e.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ s("span", { className: e.num, children: [
                J,
                " min"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ s("div", { className: e.headAside, children: [
            /* @__PURE__ */ n("span", { className: e.risk, "data-risk": K, children: Nt.map((h) => {
              const $ = Qn[h];
              return /* @__PURE__ */ s("span", { className: e.riskFace, "data-active": h === K || void 0, "aria-hidden": h !== K, children: [
                /* @__PURE__ */ n($, {}),
                /* @__PURE__ */ n("span", { children: gt[h] })
              ] }, h);
            }) }),
            /* @__PURE__ */ n("span", { className: e.attendees, role: "img", "aria-label": `${i.length} attendees: ${i.map((h) => h.name).join(", ")}`, children: i.map((h) => /* @__PURE__ */ n(Y, { speaker: h }, h.id)) })
          ] })
        ] }),
        /* @__PURE__ */ n(kt, { speakers: i, company: t.company, revealed: q || S }),
        r.length > 0 && /* @__PURE__ */ n(
          vt,
          {
            moments: r,
            speakers: X,
            call: t,
            momentId: g,
            defaultMomentId: T,
            loadClip: v,
            onMomentIdChange: u,
            touring: p && !S && !N,
            inView: E,
            announce: O
          }
        ),
        /* @__PURE__ */ s("div", { className: e.section, children: [
          /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
            /* @__PURE__ */ s("h3", { className: e.sectionTitle, children: [
              l && /* @__PURE__ */ n("span", { className: e.titleMark, "aria-hidden": "true", children: l }),
              /* @__PURE__ */ n("span", { children: "Summary" }),
              m && /* @__PURE__ */ n("span", { className: e.model, children: m })
            ] }),
            o && /* @__PURE__ */ n("div", { className: e.sectionMeta, children: /* @__PURE__ */ n(dt, { text: o, label: "Copy summary" }) })
          ] }),
          /* @__PURE__ */ n(_t, { text: o, label: `Summarizing ${J} min call`, start: q, instant: S || !p })
        ] }),
        /* @__PURE__ */ s("div", { className: e.section, children: [
          /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
            /* @__PURE__ */ n("h3", { className: e.sectionTitle, children: "Next steps" }),
            /* @__PURE__ */ n("div", { className: e.sectionMeta, children: /* @__PURE__ */ s("span", { className: e.num, children: [
              ae,
              " of ",
              _.length,
              " done"
            ] }) })
          ] }),
          /* @__PURE__ */ n("ul", { className: e.steps, children: _.map((h) => {
            const $ = X.get(h.ownerId), D = $ ? `, owner ${$.name}${$.side === "external" ? `, ${t.company}` : ""}` : "";
            return /* @__PURE__ */ s("li", { className: e.step, "data-done": x.has(h.id) || void 0, children: [
              /* @__PURE__ */ n(oe, { className: e.stepCheck, checked: x.has(h.id), onCheckedChange: (j) => te(h, j), "aria-label": h.label }),
              /* @__PURE__ */ n("span", { className: e.stepLabel, children: h.label }),
              /* @__PURE__ */ s("span", { className: e.owner, title: $?.name, children: [
                /* @__PURE__ */ n(Y, { speaker: $ }),
                /* @__PURE__ */ n("span", { className: e.ownerName, children: $?.name.split(" ")[0] }),
                /* @__PURE__ */ n("span", { className: e.srOnly, children: D })
              ] }),
              /* @__PURE__ */ s("span", { className: e.due, children: [
                /* @__PURE__ */ n("span", { className: e.srOnly, children: "due " }),
                h.due
              ] })
            ] }, h.id);
          }) })
        ] })
      ]
    }
  );
}
function kt({ speakers: t, company: i, revealed: r }) {
  const [o, m] = C(null), l = t.reduce((a, g) => a + g.talk, 0) || 1, _ = ["internal", "external"].map((a) => t.filter((g) => g.side === a)), k = _.flatMap(
    (a, g) => a.map((T, u) => {
      const p = `var(--pui-series-${g + 1})`, v = 100 - Math.round(50 * u / Math.max(1, a.length - 1));
      return {
        speaker: T,
        share: Math.round(T.talk / l * 100),
        color: u === 0 ? p : `color-mix(in oklab, ${p} ${v}%, var(--pui-surface))`,
        sideBreak: g === 0 && u === a.length - 1 && _[1].length > 0
      };
    })
  ), f = Math.round(_[0].reduce((a, g) => a + g.talk, 0) / l * 100), y = (a) => o && o !== a ? !0 : void 0;
  return /* @__PURE__ */ s("div", { className: e.section, children: [
    /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
      /* @__PURE__ */ n("h3", { className: `${e.sectionTitle} ${e.fixedTitle}`, children: "Talk time" }),
      /* @__PURE__ */ s("div", { className: e.sectionMeta, children: [
        /* @__PURE__ */ s("span", { className: e.num, children: [
          "Your team ",
          f,
          "%"
        ] }),
        /* @__PURE__ */ n("span", { className: e.dot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ s("span", { className: e.share, children: [
          /* @__PURE__ */ n("span", { className: e.shareName, children: i }),
          /* @__PURE__ */ s("span", { className: e.num, children: [
            100 - f,
            "%"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ n(
      "div",
      {
        className: e.bar,
        role: "img",
        "aria-label": k.map((a) => `${a.speaker.name} ${a.share}%`).join(", "),
        "data-in": r || void 0,
        onPointerLeave: () => m(null),
        children: k.map((a) => /* @__PURE__ */ n(
          "span",
          {
            className: e.segment,
            "data-side-break": a.sideBreak || void 0,
            "data-dim": y(a.speaker.id),
            style: { flexGrow: a.share, background: a.color },
            onPointerEnter: () => m(a.speaker.id)
          },
          a.speaker.id
        ))
      }
    ),
    /* @__PURE__ */ n("ul", { className: e.legend, onPointerLeave: () => m(null), children: k.map((a) => /* @__PURE__ */ s("li", { className: e.legendItem, "data-dim": y(a.speaker.id), onPointerEnter: () => m(a.speaker.id), children: [
      /* @__PURE__ */ n("span", { className: e.swatch, "aria-hidden": "true", style: { background: a.color } }),
      /* @__PURE__ */ n("span", { className: e.legendName, children: a.speaker.name }),
      /* @__PURE__ */ s("span", { className: e.legendShare, children: [
        a.share,
        "%"
      ] })
    ] }, a.speaker.id)) })
  ] });
}
function vt({ moments: t, speakers: i, call: r, momentId: o, defaultMomentId: m, loadClip: l, onMomentIdChange: _, touring: k, inView: f, announce: y }) {
  const a = V(() => [...t].sort((c, d) => c.at - d.at), [t]), [g, T] = C(m), u = Math.max(0, a.findIndex((c) => c.id === (o ?? g))), p = a[u], v = b([]), M = b(void 0), I = b(!1), S = (c) => {
    const d = a[c];
    d.id !== p.id && (o === void 0 && T(d.id), _?.(d.id, d));
  }, E = tt({
    moment: p,
    speakerName: i.get(p.speakerId)?.name ?? "",
    loadClip: l,
    announce: y,
    running: f,
    // The player calls the latest render's onEnded, so these values are current.
    onEnded: () => {
      !k || !f || (S((u + 1) % a.length), M.current = setTimeout(() => q.current.play(), U));
    }
  }), q = b(E);
  q.current = E, A(() => {
    if (!(!k || !f))
      return M.current = setTimeout(() => q.current.play(), I.current ? U : ft + U), I.current = !0, () => clearTimeout(M.current);
  }, [k, f]);
  const H = (c) => {
    const d = a.length - 1, w = {
      ArrowRight: Math.min(d, u + 1),
      ArrowDown: Math.min(d, u + 1),
      ArrowLeft: Math.max(0, u - 1),
      ArrowUp: Math.max(0, u - 1),
      Home: 0,
      End: d
    };
    c.key in w && (c.preventDefault(), S(w[c.key]), v.current[w[c.key]]?.focus());
  }, O = yt.filter((c) => a.some((d) => d.type === c)), N = (c) => Math.max(0, Math.min(1, c.at / r.duration));
  return /* @__PURE__ */ s("div", { className: e.section, children: [
    /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
      /* @__PURE__ */ n("h3", { className: e.sectionTitle, children: "Key moments" }),
      /* @__PURE__ */ n("div", { className: e.sectionMeta, children: /* @__PURE__ */ s("span", { className: e.num, children: [
        a.length,
        " flagged"
      ] }) })
    ] }),
    /* @__PURE__ */ s("div", { className: e.track, children: [
      /* @__PURE__ */ n("span", { className: e.rail, "aria-hidden": "true" }),
      /* @__PURE__ */ n("span", { className: e.railFill, "aria-hidden": "true", style: { transform: `scaleX(${N(p)})` } }),
      /* @__PURE__ */ n("div", { className: e.markers, role: "radiogroup", "aria-label": "Key moments", onKeyDown: H, children: a.map((c, d) => {
        const w = z[c.type], L = d === u;
        return /* @__PURE__ */ n(
          "button",
          {
            ref: (x) => {
              v.current[d] = x;
            },
            type: "button",
            role: "radio",
            "data-marker": c.id,
            "aria-checked": L,
            tabIndex: L ? 0 : -1,
            "aria-label": `${W[c.type]} at ${P(c.at)}, ${i.get(c.speakerId)?.name ?? ""}`,
            className: e.marker,
            style: { left: `clamp(12px, ${N(c) * 100}%, 100% - 12px)` },
            onClick: () => S(d),
            children: /* @__PURE__ */ n(w, {})
          },
          c.id
        );
      }) })
    ] }),
    /* @__PURE__ */ s("div", { className: e.ticks, "aria-hidden": "true", children: [
      /* @__PURE__ */ n("span", { className: e.num, children: P(0) }),
      /* @__PURE__ */ n("span", { className: e.types, children: O.map((c) => {
        const d = z[c];
        return /* @__PURE__ */ s("span", { className: e.type, children: [
          /* @__PURE__ */ n(d, {}),
          W[c]
        ] }, c);
      }) }),
      /* @__PURE__ */ n("span", { className: e.num, children: P(r.duration) })
    ] }),
    /* @__PURE__ */ s("div", { className: e.panel, children: [
      /* @__PURE__ */ n("div", { className: e.quotes, children: a.map((c) => {
        const d = i.get(c.speakerId), w = d?.side === "external" ? [d.title, r.company].filter(Boolean).join(", ") : d?.title, L = z[c.type], x = c.id === p.id;
        return /* @__PURE__ */ s("figure", { className: e.quote, "aria-hidden": !x, "data-active": x || void 0, children: [
          /* @__PURE__ */ s("figcaption", { className: e.quoteHead, children: [
            /* @__PURE__ */ n(Y, { speaker: d }),
            /* @__PURE__ */ n("span", { className: e.quoteName, children: d?.name }),
            w && /* @__PURE__ */ n("span", { className: e.quoteRole, children: w }),
            /* @__PURE__ */ s("span", { className: e.quoteType, children: [
              /* @__PURE__ */ n(L, {}),
              /* @__PURE__ */ n("span", { children: W[c.type] }),
              /* @__PURE__ */ n("span", { className: e.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ n("span", { className: e.num, children: P(c.at) })
            ] })
          ] }),
          /* @__PURE__ */ s("blockquote", { className: e.quoteText, children: [
            "“",
            c.quote,
            "”"
          ] })
        ] }, c.id);
      }) }),
      /* @__PURE__ */ n(st, { player: E, moment: p })
    ] })
  ] });
}
export {
  qt as CallInsights,
  ee as deriveRisk
};
