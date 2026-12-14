import "./call-insights.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as s, Fragment as re } from "react/jsx-runtime";
import { useRef as b, useState as C, useCallback as oe, useLayoutEffect as ce, useEffect as A, useMemo as V } from "react";
import { Checkbox as ie } from "./checkbox.js";
import { u as le } from "./chunks/use-reduced-motion-D6botKIT.js";
/* empty css                               */
import { r as de } from "./chunks/keyboard-CWo-RCLL.js";
import { u as pe } from "./chunks/use-drag-DxpD1QCo.js";
import { IconMessageReport as me, IconSwords as ue, IconCurrencyDollar as he, IconPlayerPlayFilled as _e, IconPlayerPauseFilled as ke, IconRotate as ye, IconAlertTriangle as ge, IconAlertCircle as Ne, IconCircleCheck as fe } from "@tabler/icons-react";
import { IconButton as ve } from "./button.js";
const we = "_root_pkeo0_1", Te = "_srOnly_pkeo0_20", be = "_num_pkeo0_32", Me = "_section_pkeo0_37", Ie = "_sectionHead_pkeo0_42", $e = "_sectionTitle_pkeo0_51", Ce = "_sectionMeta_pkeo0_68", Se = "_fixedTitle_pkeo0_79", xe = "_share_pkeo0_83", qe = "_shareName_pkeo0_89", Le = "_titleMark_pkeo0_94", Re = "_model_pkeo0_100", Ee = "_header_pkeo0_109", Pe = "_logo_pkeo0_120", Ae = "_headText_pkeo0_132", Oe = "_title_pkeo0_94", De = "_meta_pkeo0_146", Fe = "_company_pkeo0_158", He = "_platform_pkeo0_164", Ke = "_headAside_pkeo0_171", je = "_risk_pkeo0_177", Be = "_riskFace_pkeo0_203", Ge = "_attendees_pkeo0_232", ze = "_mini_pkeo0_237", We = "_bar_pkeo0_265", Ue = "_segment_pkeo0_278", Ye = "_legend_pkeo0_288", Ve = "_legendItem_pkeo0_297", Xe = "_swatch_pkeo0_310", Je = "_legendName_pkeo0_317", Qe = "_legendShare_pkeo0_324", Ze = "_track_pkeo0_330", en = "_rail_pkeo0_335", nn = "_railFill_pkeo0_336", tn = "_markers_pkeo0_356", an = "_marker_pkeo0_356", sn = "_play_pkeo0_396", rn = "_ticks_pkeo0_412", on = "_types_pkeo0_423", cn = "_type_pkeo0_423", ln = "_panel_pkeo0_434", dn = "_quotes_pkeo0_443", pn = "_quote_pkeo0_443", mn = "_quoteHead_pkeo0_470", un = "_quoteName_pkeo0_476", hn = "_quoteRole_pkeo0_482", _n = "_quoteType_pkeo0_491", kn = "_dot_pkeo0_507", yn = "_quoteText_pkeo0_511", gn = "_player_pkeo0_517", Nn = "_playFace_pkeo0_541", fn = "_playGlyph_pkeo0_560", vn = "_spinner_pkeo0_564", wn = "_waveSlot_pkeo0_574", Tn = "_wave_pkeo0_574", bn = "_bars_pkeo0_595", Mn = "_played_pkeo0_615", In = "_clipError_pkeo0_623", $n = "_clipTime_pkeo0_647", Cn = "_clipTotal_pkeo0_655", Sn = "_summary_pkeo0_660", xn = "_summaryGhost_pkeo0_664", qn = "_summaryText_pkeo0_665", Ln = "_thinking_pkeo0_666", Rn = "_chunk_pkeo0_680", En = "_summaryEmpty_pkeo0_701", Pn = "_steps_pkeo0_707", An = "_step_pkeo0_707", On = "_stepCheck_pkeo0_722", Dn = "_stepLabel_pkeo0_726", Fn = "_owner_pkeo0_741", Hn = "_due_pkeo0_750", Kn = "_platformName_pkeo0_789", jn = "_ownerName_pkeo0_792", e = {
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
  types: on,
  type: cn,
  panel: ln,
  quotes: dn,
  quote: pn,
  quoteHead: mn,
  quoteName: un,
  quoteRole: hn,
  quoteType: _n,
  dot: kn,
  quoteText: yn,
  player: gn,
  playFace: Nn,
  playGlyph: fn,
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
}, R = (t) => (c) => /* @__PURE__ */ n(t, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...c }), Bn = R(he), Gn = R(ue), zn = R(me), Wn = R(ge), ne = R(Ne), Un = R(fe), Yn = R(_e), Vn = R(ke), Xn = R(ye), Jn = (t) => /* @__PURE__ */ s("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...t, children: [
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
  const c = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = String(Math.floor(t % 60)).padStart(2, "0");
  return c ? `${c}:${String(r).padStart(2, "0")}:${i}` : `${String(r).padStart(2, "0")}:${i}`;
}
function tt(t) {
  const { moment: c } = t, r = b(t);
  r.current = t;
  const [i, p] = C("idle"), [l, _] = C(0), f = b(null), N = b("idle"), k = b(0), a = b(!1), y = b(null), T = b(0), m = b(void 0), u = (g) => {
    N.current = g, p(g);
  }, v = oe(() => {
    const g = r.current.moment.clip;
    f.current?.style.setProperty("--p", String(g ? k.current / g : 0)), _(Math.floor(k.current + 1e-6));
  }, []), M = () => {
    cancelAnimationFrame(T.current), y.current?.abort(), y.current = null;
  };
  ce(() => (k.current = 0, a.current = !1, u("idle"), v(), () => {
    M(), clearTimeout(m.current);
  }), [c.id, v]);
  const I = () => {
    let g = performance.now();
    const o = (d) => {
      const w = Math.min(0.25, (d - g) / 1e3);
      g = d, r.current.running && (k.current += w);
      const L = r.current.moment.clip;
      if (k.current >= L) {
        k.current = L, v(), a.current = !1, u("idle"), m.current = setTimeout(() => {
          k.current = 0, v(), r.current.onEnded();
        }, et);
        return;
      }
      v(), T.current = requestAnimationFrame(o);
    };
    T.current = requestAnimationFrame(o);
  }, S = () => {
    const { moment: g, speakerName: o, announce: d } = r.current;
    clearTimeout(m.current), u("playing"), d(`Playing the ${P(g.at)} clip from ${o}.`), I();
  }, E = () => {
    const { moment: g, loadClip: o, announce: d } = r.current;
    if (M(), clearTimeout(m.current), k.current >= g.clip && (k.current = 0, v()), !o) {
      a.current = !0, S();
      return;
    }
    const w = new AbortController();
    y.current = w, u("loading"), o(g, w.signal).then(
      () => {
        w.signal.aborted || (y.current = null, a.current = !0, S());
      },
      () => {
        w.signal.aborted || (y.current = null, u("error"), d(`The ${P(g.at)} clip is unavailable.`));
      }
    );
  }, q = () => {
    const g = N.current;
    g === "loading" ? (M(), u("idle")) : g === "playing" ? (cancelAnimationFrame(T.current), u("paused"), r.current.announce("Paused.")) : g === "paused" && a.current && k.current > 0 && k.current < r.current.moment.clip ? (u("playing"), I()) : E();
  };
  return { status: i, second: l, waveRef: f, toggle: q, play: () => {
    N.current !== "loading" && N.current !== "playing" && q();
  }, seek: (g) => {
    k.current = Math.max(0, Math.min(r.current.moment.clip, g)), N.current === "idle" && u("paused"), v();
  }, position: () => k.current };
}
const at = {
  idle: (t) => `Play clip at ${t}`,
  paused: (t) => `Play clip at ${t}`,
  playing: () => "Pause clip",
  loading: () => "Cancel loading",
  error: (t) => `Retry clip at ${t}`
};
function st({ player: t, moment: c }) {
  const { status: r, second: i, waveRef: p, toggle: l, seek: _, position: f } = t, N = c.peaks ?? Zn, k = pe(), a = (m) => {
    const u = c.clip - nt, v = de(m, f(), 0, u, 1, 5);
    v !== void 0 && (m.preventDefault(), _(Math.min(u, Math.max(0, v))));
  }, y = N.map((m, u) => /* @__PURE__ */ n("span", { style: { "--h": m / 100 } }, u)), T = (m) => m.includes(r) ? !0 : void 0;
  return /* @__PURE__ */ s("div", { className: e.player, "data-state": r, children: [
    /* @__PURE__ */ s("button", { type: "button", className: e.play, "aria-label": at[r](P(c.at)), onClick: l, children: [
      /* @__PURE__ */ n("span", { className: e.playFace, "data-active": T(["idle", "paused"]), children: /* @__PURE__ */ n(Yn, { className: e.playGlyph }) }),
      /* @__PURE__ */ n("span", { className: e.playFace, "data-active": T(["playing"]), children: /* @__PURE__ */ n(Vn, {}) }),
      /* @__PURE__ */ n("span", { className: e.playFace, "data-active": T(["loading"]), children: /* @__PURE__ */ n(Jn, { className: e.spinner }) }),
      /* @__PURE__ */ n("span", { className: e.playFace, "data-active": T(["error"]), children: /* @__PURE__ */ n(Xn, {}) })
    ] }),
    /* @__PURE__ */ s("div", { className: e.waveSlot, children: [
      /* @__PURE__ */ s(
        "div",
        {
          ref: p,
          className: e.wave,
          role: "slider",
          tabIndex: 0,
          "aria-label": "Clip position",
          "aria-valuemin": 0,
          "aria-valuemax": c.clip,
          "aria-valuenow": i,
          "aria-valuetext": `${G(i)} of ${G(c.clip)}`,
          onKeyDown: a,
          onPointerDown: (m) => {
            if (m.button !== 0 || !m.isPrimary) return;
            const { left: u, width: v } = m.currentTarget.getBoundingClientRect(), M = (I) => _((I - u) / v * c.clip);
            M(m.clientX), k(m, { onMove: ({ x: I }) => M(I), onEnd: () => {
            } });
          },
          children: [
            /* @__PURE__ */ n("span", { className: e.bars, "aria-hidden": "true", children: y }),
            /* @__PURE__ */ n("span", { className: `${e.bars} ${e.played}`, "aria-hidden": "true", children: y })
          ]
        }
      ),
      /* @__PURE__ */ s("span", { className: e.clipError, "aria-hidden": r !== "error", children: [
        /* @__PURE__ */ n(ne, {}),
        "Clip unavailable, try again"
      ] })
    ] }),
    /* @__PURE__ */ s("span", { className: e.clipTime, children: [
      G(i),
      /* @__PURE__ */ s("span", { className: e.clipTotal, children: [
        " / ",
        G(c.clip)
      ] })
    ] })
  ] });
}
const rt = "_glyph_12szs_1", ot = "_glyphLayer_12szs_9", ct = "_tick_12szs_24", it = "_srOnly_12szs_34", F = {
  glyph: rt,
  glyphLayer: ot,
  tick: ct,
  srOnly: it
}, lt = 2e3;
function dt({ text: t, label: c }) {
  const [r, i] = C(!1);
  A(() => {
    if (!r) return;
    const _ = setTimeout(() => i(!1), lt);
    return () => clearTimeout(_);
  }, [r]);
  const p = () => {
    navigator.clipboard?.writeText(t).then(
      () => i(!0),
      () => {
      }
    );
  }, l = r ? "copied" : "idle";
  return /* @__PURE__ */ s(re, { children: [
    /* @__PURE__ */ n(ve, { variant: "ghost", size: "sm", "aria-label": c, "data-copy-state": l, onClick: p, children: /* @__PURE__ */ s("span", { className: F.glyph, "data-state": l, "aria-hidden": "true", children: [
      /* @__PURE__ */ n("span", { className: F.glyphLayer, "data-layer": "copy", children: /* @__PURE__ */ s("svg", { width: "var(--pui-icon-md)", height: "var(--pui-icon-md)", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "var(--pui-icon-stroke, 2)", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
        /* @__PURE__ */ n("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
      ] }) }),
      /* @__PURE__ */ n("span", { className: F.glyphLayer, "data-layer": "done", children: /* @__PURE__ */ n("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ n("path", { className: F.tick, d: "M5 12.5l4.5 4.5L19 7.5", pathLength: "1" }) }) })
    ] }) }),
    /* @__PURE__ */ n("span", { className: F.srOnly, role: "status", "aria-live": "polite", children: r ? `${c}: Copied` : "" })
  ] });
}
function pt(t) {
  const [c, r] = C({ inView: !1, seen: !1 });
  return A(() => {
    const i = t.current;
    if (!i || typeof IntersectionObserver > "u") {
      r({ inView: !0, seen: !0 });
      return;
    }
    const p = new IntersectionObserver(
      ([l]) => r((_) => ({ inView: l.isIntersecting, seen: _.seen || l.isIntersecting })),
      { threshold: 0.15 }
    );
    return p.observe(i), () => p.disconnect();
  }, [t]), c;
}
const mt = 700, ut = 35, Z = [4, 6, 3, 7, 5, 8, 4, 6];
function ht(t) {
  const c = t.match(/\S+\s*/g) ?? [], r = [];
  for (let i = 0, p = 0; i < c.length; p++) {
    const l = Z[p % Z.length];
    r.push(c.slice(i, i + l).join("")), i += l;
  }
  return r;
}
function _t({ text: t, label: c, start: r, instant: i }) {
  const p = V(() => ht(t), [t]), [l, _] = C(i || !t ? "done" : "waiting"), [f, N] = C(i ? p.length : 0);
  if (A(() => {
    (i || !t) && (_("done"), N(p.length));
  }, [i, t, p.length]), A(() => {
    if (l === "waiting" && r && _("thinking"), l === "thinking") {
      const a = setTimeout(() => _("streaming"), mt);
      return () => clearTimeout(a);
    }
    if (l === "streaming") {
      const a = setInterval(() => N((y) => y + 1), ut);
      return () => clearInterval(a);
    }
  }, [l, r]), A(() => {
    l === "streaming" && f >= p.length && _("done");
  }, [l, f, p.length]), !t)
    return /* @__PURE__ */ n("div", { className: e.summary, children: /* @__PURE__ */ n("p", { className: e.summaryEmpty, children: "No summary for this call yet." }) });
  const k = l === "done";
  return /* @__PURE__ */ s("div", { className: e.summary, "aria-busy": !k, children: [
    /* @__PURE__ */ n("p", { className: e.summaryGhost, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ n("p", { className: e.summaryText, "aria-hidden": !k, children: p.slice(0, f).map((a, y) => /* @__PURE__ */ n("span", { className: e.chunk, children: a }, y)) }),
    /* @__PURE__ */ n("span", { className: e.thinking, "aria-hidden": "true", "data-on": l === "waiting" || l === "thinking" || void 0, children: c })
  ] });
}
const W = { pricing: "Pricing", competitor: "Competitor", objection: "Objection" }, kt = ["pricing", "competitor", "objection"], yt = { high: "High risk", medium: "Medium risk", low: "Low risk" }, gt = ["high", "medium", "low"], Nt = 1600, U = 600;
function ee(t, c) {
  const r = new Set(c), i = t.filter((l) => l.risk !== !1), p = i.filter((l) => !r.has(l.id)).length;
  return p === 0 ? "low" : p === i.length && p >= 2 ? "high" : "medium";
}
function Y({ speaker: t }) {
  const c = t?.name.split(/\s+/).map((r) => r[0]).slice(0, 2).join("") ?? "?";
  return /* @__PURE__ */ n("span", { className: e.mini, "aria-hidden": "true", children: t?.avatar ? /* @__PURE__ */ n("img", { alt: "", src: t.avatar }) : c });
}
function qt({
  call: t,
  speakers: c,
  moments: r,
  summary: i,
  summaryModel: p,
  summaryIcon: l,
  nextSteps: _,
  doneStepIds: f,
  defaultDoneStepIds: N,
  onDoneStepIdsChange: k,
  risk: a,
  momentId: y,
  defaultMomentId: T,
  onMomentIdChange: m,
  autoPlay: u = !1,
  loadClip: v,
  className: M
}) {
  const I = b(null), S = le(), { inView: E, seen: q } = pt(I), [H, O] = C(""), [g, o] = C(!1), [d, w] = C(N ?? []), L = f ?? d, x = new Set(L), X = V(() => new Map(c.map((h) => [h.id, h])), [c]), K = a ?? ee(_, x), J = Math.round(t.duration / 60), te = (h, $) => {
    const D = _.filter((B) => B.id === h.id ? $ : x.has(B.id)).map((B) => B.id);
    f === void 0 && w(D);
    const j = ee(_, D), se = a === void 0 && j !== K ? ` Deal risk is now ${j}.` : "";
    O(`${$ ? "Done" : "Reopened"}: ${h.label}.${se}`), k?.(D, h);
  }, Q = () => o(!0), ae = _.filter((h) => x.has(h.id)).length;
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
            /* @__PURE__ */ n("span", { className: e.risk, "data-risk": K, children: gt.map((h) => {
              const $ = Qn[h];
              return /* @__PURE__ */ s("span", { className: e.riskFace, "data-active": h === K || void 0, "aria-hidden": h !== K, children: [
                /* @__PURE__ */ n($, {}),
                /* @__PURE__ */ n("span", { children: yt[h] })
              ] }, h);
            }) }),
            /* @__PURE__ */ n("span", { className: e.attendees, role: "img", "aria-label": `${c.length} attendees: ${c.map((h) => h.name).join(", ")}`, children: c.map((h) => /* @__PURE__ */ n(Y, { speaker: h }, h.id)) })
          ] })
        ] }),
        /* @__PURE__ */ n(ft, { speakers: c, company: t.company, revealed: q || S }),
        r.length > 0 && /* @__PURE__ */ n(
          vt,
          {
            moments: r,
            speakers: X,
            call: t,
            momentId: y,
            defaultMomentId: T,
            loadClip: v,
            onMomentIdChange: m,
            touring: u && !S && !g,
            inView: E,
            announce: O
          }
        ),
        /* @__PURE__ */ s("div", { className: e.section, children: [
          /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
            /* @__PURE__ */ s("h3", { className: e.sectionTitle, children: [
              l && /* @__PURE__ */ n("span", { className: e.titleMark, "aria-hidden": "true", children: l }),
              /* @__PURE__ */ n("span", { children: "Summary" }),
              p && /* @__PURE__ */ n("span", { className: e.model, children: p })
            ] }),
            i && /* @__PURE__ */ n("div", { className: e.sectionMeta, children: /* @__PURE__ */ n(dt, { text: i, label: "Copy summary" }) })
          ] }),
          /* @__PURE__ */ n(_t, { text: i, label: `Summarizing ${J} min call`, start: q, instant: S || !u })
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
              /* @__PURE__ */ n(ie, { className: e.stepCheck, checked: x.has(h.id), onCheckedChange: (j) => te(h, j), "aria-label": h.label }),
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
function ft({ speakers: t, company: c, revealed: r }) {
  const [i, p] = C(null), l = t.reduce((a, y) => a + y.talk, 0) || 1, _ = ["internal", "external"].map((a) => t.filter((y) => y.side === a)), f = _.flatMap(
    (a, y) => a.map((T, m) => {
      const u = `var(--pui-series-${y + 1})`, v = 100 - Math.round(50 * m / Math.max(1, a.length - 1));
      return {
        speaker: T,
        share: Math.round(T.talk / l * 100),
        color: m === 0 ? u : `color-mix(in oklab, ${u} ${v}%, var(--pui-surface))`,
        sideBreak: y === 0 && m === a.length - 1 && _[1].length > 0
      };
    })
  ), N = Math.round(_[0].reduce((a, y) => a + y.talk, 0) / l * 100), k = (a) => i && i !== a ? !0 : void 0;
  return /* @__PURE__ */ s("div", { className: e.section, children: [
    /* @__PURE__ */ s("div", { className: e.sectionHead, children: [
      /* @__PURE__ */ n("h3", { className: `${e.sectionTitle} ${e.fixedTitle}`, children: "Talk time" }),
      /* @__PURE__ */ s("div", { className: e.sectionMeta, children: [
        /* @__PURE__ */ s("span", { className: e.num, children: [
          "Your team ",
          N,
          "%"
        ] }),
        /* @__PURE__ */ n("span", { className: e.dot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ s("span", { className: e.share, children: [
          /* @__PURE__ */ n("span", { className: e.shareName, children: c }),
          /* @__PURE__ */ s("span", { className: e.num, children: [
            100 - N,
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
        "aria-label": f.map((a) => `${a.speaker.name} ${a.share}%`).join(", "),
        "data-in": r || void 0,
        onPointerLeave: () => p(null),
        children: f.map((a) => /* @__PURE__ */ n(
          "span",
          {
            className: e.segment,
            "data-side-break": a.sideBreak || void 0,
            "data-dim": k(a.speaker.id),
            style: { flexGrow: a.share, background: a.color },
            onPointerEnter: () => p(a.speaker.id)
          },
          a.speaker.id
        ))
      }
    ),
    /* @__PURE__ */ n("ul", { className: e.legend, onPointerLeave: () => p(null), children: f.map((a) => /* @__PURE__ */ s("li", { className: e.legendItem, "data-dim": k(a.speaker.id), onPointerEnter: () => p(a.speaker.id), children: [
      /* @__PURE__ */ n("span", { className: e.swatch, "aria-hidden": "true", style: { background: a.color } }),
      /* @__PURE__ */ n("span", { className: e.legendName, children: a.speaker.name }),
      /* @__PURE__ */ s("span", { className: e.legendShare, children: [
        a.share,
        "%"
      ] })
    ] }, a.speaker.id)) })
  ] });
}
function vt({ moments: t, speakers: c, call: r, momentId: i, defaultMomentId: p, loadClip: l, onMomentIdChange: _, touring: f, inView: N, announce: k }) {
  const a = V(() => [...t].sort((o, d) => o.at - d.at), [t]), [y, T] = C(p), m = Math.max(0, a.findIndex((o) => o.id === (i ?? y))), u = a[m], v = b([]), M = b(void 0), I = b(!1), S = (o) => {
    const d = a[o];
    d.id !== u.id && (i === void 0 && T(d.id), _?.(d.id, d));
  }, E = tt({
    moment: u,
    speakerName: c.get(u.speakerId)?.name ?? "",
    loadClip: l,
    announce: k,
    running: N,
    // The player calls the latest render's onEnded, so these values are current.
    onEnded: () => {
      !f || !N || (S((m + 1) % a.length), M.current = setTimeout(() => q.current.play(), U));
    }
  }), q = b(E);
  q.current = E, A(() => {
    if (!(!f || !N))
      return M.current = setTimeout(() => q.current.play(), I.current ? U : Nt + U), I.current = !0, () => clearTimeout(M.current);
  }, [f, N]);
  const H = (o) => {
    const d = a.length - 1, w = {
      ArrowRight: Math.min(d, m + 1),
      ArrowDown: Math.min(d, m + 1),
      ArrowLeft: Math.max(0, m - 1),
      ArrowUp: Math.max(0, m - 1),
      Home: 0,
      End: d
    };
    o.key in w && (o.preventDefault(), S(w[o.key]), v.current[w[o.key]]?.focus());
  }, O = kt.filter((o) => a.some((d) => d.type === o)), g = (o) => Math.max(0, Math.min(1, o.at / r.duration));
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
      /* @__PURE__ */ n("span", { className: e.railFill, "aria-hidden": "true", style: { transform: `scaleX(${g(u)})` } }),
      /* @__PURE__ */ n("div", { className: e.markers, role: "radiogroup", "aria-label": "Key moments", onKeyDown: H, children: a.map((o, d) => {
        const w = z[o.type], L = d === m;
        return /* @__PURE__ */ n(
          "button",
          {
            ref: (x) => {
              v.current[d] = x;
            },
            type: "button",
            role: "radio",
            "data-marker": o.id,
            "aria-checked": L,
            tabIndex: L ? 0 : -1,
            "aria-label": `${W[o.type]} at ${P(o.at)}, ${c.get(o.speakerId)?.name ?? ""}`,
            className: e.marker,
            style: { left: `clamp(12px, ${g(o) * 100}%, 100% - 12px)` },
            onClick: () => S(d),
            children: /* @__PURE__ */ n(w, {})
          },
          o.id
        );
      }) })
    ] }),
    /* @__PURE__ */ s("div", { className: e.ticks, "aria-hidden": "true", children: [
      /* @__PURE__ */ n("span", { className: e.num, children: P(0) }),
      /* @__PURE__ */ n("span", { className: e.types, children: O.map((o) => {
        const d = z[o];
        return /* @__PURE__ */ s("span", { className: e.type, children: [
          /* @__PURE__ */ n(d, {}),
          W[o]
        ] }, o);
      }) }),
      /* @__PURE__ */ n("span", { className: e.num, children: P(r.duration) })
    ] }),
    /* @__PURE__ */ s("div", { className: e.panel, children: [
      /* @__PURE__ */ n("div", { className: e.quotes, children: a.map((o) => {
        const d = c.get(o.speakerId), w = d?.side === "external" ? [d.title, r.company].filter(Boolean).join(", ") : d?.title, L = z[o.type], x = o.id === u.id;
        return /* @__PURE__ */ s("figure", { className: e.quote, "aria-hidden": !x, "data-active": x || void 0, children: [
          /* @__PURE__ */ s("figcaption", { className: e.quoteHead, children: [
            /* @__PURE__ */ n(Y, { speaker: d }),
            /* @__PURE__ */ n("span", { className: e.quoteName, children: d?.name }),
            w && /* @__PURE__ */ n("span", { className: e.quoteRole, children: w }),
            /* @__PURE__ */ s("span", { className: e.quoteType, children: [
              /* @__PURE__ */ n(L, {}),
              /* @__PURE__ */ n("span", { children: W[o.type] }),
              /* @__PURE__ */ n("span", { className: e.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ n("span", { className: e.num, children: P(o.at) })
            ] })
          ] }),
          /* @__PURE__ */ s("blockquote", { className: e.quoteText, children: [
            "“",
            o.quote,
            "”"
          ] })
        ] }, o.id);
      }) }),
      /* @__PURE__ */ n(st, { player: E, moment: u })
    ] })
  ] });
}
export {
  qt as CallInsights,
  ee as deriveRisk
};
