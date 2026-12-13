import "./agent-status.css";
import "./pui-foundation.css";
import { jsxs as p, jsx as t, Fragment as ye } from "react/jsx-runtime";
import { u as We } from "./chunks/use-dismiss-layer-5QotDQXy.js";
/* empty css                               */
import { useState as D, useRef as N, useEffect as F, useId as Pe, useLayoutEffect as V } from "react";
import { Button as ae, IconButton as Me } from "./button.js";
import { S as ee, T as Re } from "./chunks/spring-D7E6BJgv.js";
import { u as R } from "./chunks/swap-HkFMuNJ0.js";
import { u as ze } from "./chunks/use-reduced-motion-D6botKIT.js";
const A = ({ children: e, ...n }) => /* @__PURE__ */ t("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...n, children: e }), Ie = (e) => /* @__PURE__ */ p(A, { ...e, children: [
  /* @__PURE__ */ t("rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }),
  /* @__PURE__ */ t("rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" })
] }), je = (e) => /* @__PURE__ */ t(A, { ...e, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), He = (e) => /* @__PURE__ */ t(A, { ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), K = (e) => /* @__PURE__ */ t(A, { ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), be = (e) => /* @__PURE__ */ p(A, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), xe = (e) => /* @__PURE__ */ p(A, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), Ne = (e) => /* @__PURE__ */ p(A, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M7 7h10v10" }),
  /* @__PURE__ */ t("path", { d: "M7 17 17 7" })
] }), Y = (e) => Math.max(0, Math.floor(e / 1e3));
function re(e) {
  const n = Y(e);
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
}
function oe(e) {
  const n = Y(e);
  return n < 60 ? `${n}s` : `${Math.floor(n / 60)}m ${n % 60}s`;
}
function ke(e) {
  const n = Y(e), o = (a, l) => `${a} ${l}${a === 1 ? "" : "s"}`;
  return n < 60 ? o(n, "second") : `${o(Math.floor(n / 60), "minute")} ${o(n % 60, "second")}`;
}
function $e(e, n) {
  if (n) return `${Y(e)}s`;
  const o = e / 1e3;
  return o < 60 ? `${o.toFixed(1)}s` : oe(e);
}
const ve = (e) => e?.progress ? ` ${e.progress.value} of ${e.progress.total}` : void 0;
function Ue(e, n, o, a) {
  if (o || e === "idle") return { state: "idle", tone: "quiet", text: "Ready", timer: !1, glyph: "mark" };
  switch (e) {
    case "working":
      return { state: e, tone: "live", icon: n?.icon, text: n?.label ?? "Working", count: ve(n), timer: !0, glyph: "mark" };
    case "paused":
      return { state: e, tone: "quiet", icon: Ie, text: "Paused", timer: !0, glyph: "mark" };
    case "needs-input":
      return { state: e, tone: "plain", icon: n?.icon, text: n?.label ?? "Needs your approval", count: ve(n), timer: !0, glyph: "mark" };
    case "done":
      return { state: e, tone: "plain", text: `Done in ${oe(a)}${n?.label ? ` · ${n.label}` : ""}`, timer: !1, glyph: "check" };
    case "failed":
      return { state: e, tone: "plain", text: n?.label ?? "Failed", timer: !1, glyph: "cross" };
    case "stopped":
      return { state: e, tone: "quiet", text: `Stopped after ${oe(a)}`, timer: !1, glyph: "stop" };
  }
}
function Ge(e, n, o, a) {
  const l = a ? `, ${re(o)} elapsed` : "";
  return `${e}: ${n.text}${n.count ?? ""}${l}`;
}
function qe(e, n, o, a, l) {
  const u = n.state === "done" ? `${e}: done in ${ke(a)}${o?.label ? `, ${o.label}` : ""}` : n.state === "stopped" ? `${e}: stopped after ${ke(a)}` : `${e}: ${n.text}`;
  return l ? `${u}. ${l}` : u;
}
const Xe = (e) => e.filter((n) => n.status === "done" || n.status === "skipped").length;
function Ve(e, n) {
  const o = e.length, a = Xe(e), l = e.findIndex((u) => u.status === "active" || u.status === "waiting" || u.status === "failed");
  return {
    total: o,
    done: a,
    meta: n && l >= 0 ? `Step ${l + 1} of ${o}` : `${a} of ${o} steps`,
    valueText: `${a} of ${o} steps finished`
  };
}
function Ke(e, n) {
  return e.status === "done" || e.status === "skipped" || e.status === "failed" ? 1 : e.status === "active" && n?.progress ? n.progress.value / n.progress.total : 0;
}
const ce = (e) => e == null ? void 0 : typeof e == "number" ? e : e.getTime(), Ye = 250, Je = /* @__PURE__ */ new Set(["working", "needs-input"]), te = /* @__PURE__ */ new Set(["paused", "failed"]), Qe = /* @__PURE__ */ new Set(["done", "stopped"]);
function Ze(e, n, o) {
  const a = ce(n), [l, u] = D(() => Date.now()), r = N({ start: a, held: 0, heldSince: null, endedAt: null, changedAt: 0, status: e }).current;
  if (r.start !== a && Object.assign(r, { start: a, held: 0, heldSince: null, endedAt: null }), r.status !== e) {
    const d = Date.now();
    te.has(r.status) && r.heldSince != null && !te.has(e) && (r.held += d - r.heldSince, r.heldSince = null), te.has(e) && r.heldSince == null && (r.heldSince = d), r.endedAt = Qe.has(e) ? d : null, r.changedAt = d, r.status = e;
  }
  F(() => {
    if (!Je.has(e)) return;
    u(Date.now());
    const d = setInterval(() => u(Date.now()), Ye);
    return () => clearInterval(d);
  }, [e]);
  const w = ce(o) ?? r.endedAt ?? r.heldSince ?? Math.max(l, r.changedAt);
  return { runMs: r.start == null ? 0 : Math.max(0, w - r.start - r.held), at: w };
}
const ne = 26.5, Se = 17.4, et = "_root_2mws1_1", tt = "_surface_2mws1_46", nt = "_head_2mws1_65", st = "_row_2mws1_89", at = "_orbSpace_2mws1_137", rt = "_orb_2mws1_137", ot = "_ring_2mws1_147", ct = "_track_2mws1_156", lt = "_spinner_2mws1_162", it = "_arc_2mws1_169", dt = "_closed_2mws1_179", ut = "_glyph_2mws1_227", pt = "_stopGlyph_2mws1_276", mt = "_dot_2mws1_283", ht = "_labelSlot_2mws1_314", ft = "_labelUnit_2mws1_334", _t = "_labelIcon_2mws1_354", gt = "_labelText_2mws1_359", wt = "_shimmer_2mws1_371", yt = "_count_2mws1_388", bt = "_timer_2mws1_392", xt = "_actions_2mws1_412", Nt = "_action_2mws1_412", kt = "_iconAction_2mws1_430", $t = "_open_2mws1_438", vt = "_accentButton_2mws1_440", St = "_body_2mws1_447", Tt = "_progress_2mws1_473", Mt = "_meta_2mws1_479", It = "_agentName_2mws1_491", At = "_segments_2mws1_496", Et = "_segment_2mws1_496", Lt = "_segmentFill_2mws1_515", Ot = "_steps_2mws1_534", Bt = "_step_2mws1_534", Ct = "_stepIcon_2mws1_554", Dt = "_stepText_2mws1_561", Ft = "_stepLabel_2mws1_569", Wt = "_stepTime_2mws1_574", Pt = "_empty_2mws1_609", Rt = "_footer_2mws1_616", zt = "_slot_2mws1_623", jt = "_ghosts_2mws1_632", Ht = "_ghost_2mws1_632", Ut = "_srOnly_2mws1_666", s = {
  root: et,
  surface: tt,
  head: nt,
  row: st,
  orbSpace: at,
  orb: rt,
  ring: ot,
  track: ct,
  spinner: lt,
  arc: it,
  closed: dt,
  glyph: ut,
  stopGlyph: pt,
  dot: mt,
  labelSlot: ht,
  labelUnit: ft,
  labelIcon: _t,
  labelText: gt,
  shimmer: wt,
  count: yt,
  timer: bt,
  actions: xt,
  action: Nt,
  iconAction: kt,
  open: $t,
  accentButton: vt,
  body: St,
  progress: Tt,
  meta: Mt,
  agentName: It,
  segments: At,
  segment: Et,
  segmentFill: Lt,
  steps: Ot,
  step: Bt,
  stepIcon: Ct,
  stepText: Dt,
  stepLabel: Ft,
  stepTime: Wt,
  empty: Pt,
  footer: Rt,
  slot: zt,
  ghosts: jt,
  ghost: Ht,
  srOnly: Ut
};
function Gt({ glyph: e, mark: n }) {
  switch (e) {
    case "mark":
      return n;
    case "check":
      return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "none", children: /* @__PURE__ */ t(
        "path",
        {
          d: "M5.5 12.5l4.25 4.25L18.5 7.75",
          pathLength: "1",
          strokeDashoffset: "0",
          strokeDasharray: "1 1"
        }
      ) });
    case "cross":
      return /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "none", children: /* @__PURE__ */ t(
        "path",
        {
          d: "M7.5 7.5l9 9M16.5 7.5l-9 9",
          pathLength: "1",
          strokeDashoffset: "0",
          strokeDasharray: "1 1"
        }
      ) });
    case "stop":
      return /* @__PURE__ */ t("span", { className: s.stopGlyph });
  }
}
function qt({
  state: e,
  glyph: n,
  mark: o,
  reduced: a
}) {
  const l = R(n, n, a), u = R(
    e === "needs-input" ? "dot" : "none",
    e === "needs-input",
    a
  ), y = n === "check" || n === "cross";
  return /* @__PURE__ */ p("span", { className: s.orb, "data-state": e, "aria-hidden": "true", children: [
    /* @__PURE__ */ p("svg", { className: s.ring, viewBox: "0 0 24 24", fill: "none", children: [
      /* @__PURE__ */ t("circle", { className: s.track, cx: "12", cy: "12", r: "10.75" }),
      /* @__PURE__ */ t("g", { className: s.spinner, children: /* @__PURE__ */ t(
        "circle",
        {
          className: s.arc,
          cx: "12",
          cy: "12",
          r: "10.75",
          pathLength: "100",
          strokeDasharray: "24 76"
        }
      ) }),
      /* @__PURE__ */ t(
        "circle",
        {
          className: s.closed,
          "data-on": y || void 0,
          "data-tone": n,
          cx: "12",
          cy: "12",
          r: "10.75",
          pathLength: "1",
          strokeDasharray: "1 1"
        }
      )
    ] }),
    l.layers.map((r) => /* @__PURE__ */ t(
      "span",
      {
        className: s.glyph,
        "data-glyph": r.key,
        "data-phase": r.phase,
        onAnimationEnd: (w) => {
          w.target === w.currentTarget && r.phase === "exit" && l.drop(r.id);
        },
        children: /* @__PURE__ */ t(Gt, { glyph: r.key, mark: o })
      },
      r.id
    )),
    u.layers.filter((r) => r.value).map((r) => /* @__PURE__ */ t(
      "span",
      {
        className: s.dot,
        "data-phase": r.phase,
        onAnimationEnd: (w) => {
          w.target === w.currentTarget && r.phase === "exit" && u.drop(r.id);
        }
      },
      r.id
    ))
  ] });
}
const Xt = 1600;
function Vt({ id: e, open: n, name: o, steps: a, activity: l, live: u, working: y, at: r, maxSteps: w, primary: d, secondary: _, onOpenRun: g, compact: h, ref: f }) {
  const k = Ve(a, u), T = a.filter((i) => i.status !== "pending").slice(-w), $ = N(null);
  $.current || ($.current = new Set(T.map((i) => i.id))), F(() => {
    for (const i of T) $.current.add(i.id);
  });
  const [v, E] = D(!1);
  F(() => {
    if (!v) return;
    const i = setTimeout(() => E(!1), Xt);
    return () => clearTimeout(i);
  }, [v]);
  const L = () => {
    g?.(), E(!0);
  };
  return /* @__PURE__ */ p("div", { ref: f, id: e, role: "region", "aria-label": `${o} run details`, className: s.body, "data-open": n, children: [
    a.length > 0 && /* @__PURE__ */ p("div", { className: s.progress, children: [
      /* @__PURE__ */ p("div", { className: s.meta, children: [
        /* @__PURE__ */ t("span", { className: s.agentName, children: o }),
        /* @__PURE__ */ t("span", { children: k.meta })
      ] }),
      /* @__PURE__ */ t(
        "div",
        {
          className: s.segments,
          role: "progressbar",
          "aria-label": "Run progress",
          "aria-valuemin": 0,
          "aria-valuemax": k.total,
          "aria-valuenow": k.done,
          "aria-valuetext": k.valueText,
          children: a.map((i) => /* @__PURE__ */ t("span", { className: s.segment, "data-status": i.status, children: /* @__PURE__ */ t("span", { className: s.segmentFill, style: { transform: `scaleX(${Ke(i, l)})` } }) }, i.id))
        }
      )
    ] }),
    T.length > 0 ? /* @__PURE__ */ t("ol", { className: s.steps, children: T.map((i) => {
      const b = i.icon, z = !$.current.has(i.id), O = i.status === "active" || i.status === "waiting", B = ce(i.startedAt), j = i.durationMs != null && !O ? $e(i.durationMs, !1) : O && B != null ? $e(r - B, !0) : "";
      return /* @__PURE__ */ p("li", { className: s.step, "data-status": i.status, "data-new": z || void 0, children: [
        /* @__PURE__ */ t("span", { className: s.stepIcon, children: b && /* @__PURE__ */ t(b, {}) }),
        /* @__PURE__ */ t("span", { className: s.stepText, children: /* @__PURE__ */ p("span", { className: i.status === "active" && y ? `${s.stepLabel} ${s.shimmer}` : s.stepLabel, children: [
          i.label,
          i.status === "active" && l?.progress && /* @__PURE__ */ t("span", { className: s.count, children: ` ${l.progress.value} of ${l.progress.total}` })
        ] }) }),
        /* @__PURE__ */ t("span", { className: s.stepTime, children: j })
      ] }, i.id);
    }) }) : /* @__PURE__ */ t("p", { className: s.empty, children: "No steps yet." }),
    /* @__PURE__ */ p("div", { className: s.footer, children: [
      [d, _].map(
        (i, b) => i && /* @__PURE__ */ t("span", { className: s.slot, children: /* @__PURE__ */ p(ae, { variant: i.variant, size: "sm", className: i.variant === "primary" ? `${s.action} ${s.accentButton}` : s.action, onClick: () => i.run(), children: [
          i.icon,
          i.label
        ] }) }, b ? "secondary" : "primary")
      ),
      g && (h ? /* @__PURE__ */ t(Me, { variant: "ghost", size: "sm", className: `${s.iconAction} ${s.open}`, "aria-label": v ? "Opened" : "Open run", onClick: L, children: v ? /* @__PURE__ */ t(K, {}) : /* @__PURE__ */ t(Ne, {}) }) : /* @__PURE__ */ t(ae, { variant: "ghost", size: "sm", className: `${s.action} ${s.open}`, onClick: L, children: v ? /* @__PURE__ */ p(ye, { children: [
        /* @__PURE__ */ t(K, {}),
        "Opened"
      ] }) : /* @__PURE__ */ p(ye, { children: [
        "Open run",
        /* @__PURE__ */ t(Ne, {})
      ] }) }))
    ] })
  ] });
}
const se = 40, Ae = 384, Kt = 400, Yt = "24px", Jt = 120;
function un(e) {
  return /* @__PURE__ */ t(tn, { ...e });
}
function Qt(e, n) {
  const [o, a] = D({ status: e, done: !1 });
  return o.status !== e && a({ status: e, done: !1 }), F(() => {
    if (e !== "done" && e !== "stopped" || n == null) return;
    const l = setTimeout(() => a({ status: e, done: !0 }), n);
    return () => clearTimeout(l);
  }, [e, n]), o.status === e && o.done;
}
function Zt(e) {
  const [n, o] = D(1 / 0);
  return V(() => {
    const a = e.current?.parentElement;
    if (!a) return;
    const l = () => {
      const y = getComputedStyle(a);
      o(a.clientWidth - parseFloat(y.paddingLeft) - parseFloat(y.paddingRight));
    };
    l();
    const u = new ResizeObserver(l);
    return u.observe(a), () => u.disconnect();
  }, [e]), n;
}
function en(e, n, o, a) {
  const l = N({ expanded: n, available: o, reduced: a });
  l.current = { expanded: n, available: o, reduced: a };
  const u = N(null);
  if (!u.current) {
    const d = new ee(0, { omega: ne, eps: 0.3 }), _ = new ee(se, { omega: Se, eps: 0.3 }), g = new ee(0, { omega: ne, eps: 0.3 }), h = new Re((f) => (d.step(f), _.step(f), g.step(f), y(), !(d.resting && _.resting && g.resting)));
    u.current = { w: d, h: _, r: g, ticker: h, placed: !1, expanded: n };
  }
  const y = () => {
    const { surface: d, root: _, slot: g } = e, h = u.current;
    if (!d.current || !_.current) return;
    d.current.style.width = `${Math.min(h.w.x, l.current.available)}px`, d.current.style.height = `${h.h.x}px`, _.current.style.width = `${h.r.x}px`;
    const f = g.current;
    d.current.style.setProperty("--fade", f && f.scrollWidth > f.clientWidth + 0.5 ? Yt : "0px");
  }, r = () => {
    const { ghost: d, body: _, surface: g } = e, h = u.current, { expanded: f, available: k, reduced: T } = l.current;
    if (!d.current || !g.current || !Number.isFinite(k)) return;
    const $ = Math.min(d.current.offsetWidth, k), v = Math.max(Math.min(Ae, k), $);
    g.current.style.setProperty("--panel-w", `${v - 2}px`);
    const E = se + (_.current?.offsetHeight ?? 0), L = h.expanded !== f;
    if (h.expanded = f, h.w.tune({ omega: L || f ? Se : ne }), h.w.target = f ? v : $, h.h.target = f && _.current ? E : se, h.r.target = $, !h.placed || T) {
      h.placed = !0, h.w.snap(), h.h.snap(), h.r.snap(), y();
      return;
    }
    h.ticker.kick();
  };
  V(r), V(() => {
    const d = new ResizeObserver(() => r());
    return e.ghost.current && d.observe(e.ghost.current), e.body.current && d.observe(e.body.current), () => d.disconnect();
  }, [n]), F(() => () => u.current?.ticker.stop(), []);
}
function Te({ view: e, phase: n, onExit: o }) {
  const a = e.icon;
  return /* @__PURE__ */ p(
    "span",
    {
      className: s.labelUnit,
      "data-tone": e.tone,
      "data-phase": n,
      onAnimationEnd: (l) => {
        l.target === l.currentTarget && n === "exit" && o?.();
      },
      children: [
        a && /* @__PURE__ */ t(a, { className: s.labelIcon }),
        /* @__PURE__ */ p("span", { className: s.labelText, children: [
          e.text,
          e.count && /* @__PURE__ */ t("span", { className: s.count, children: e.count })
        ] })
      ]
    }
  );
}
function tn({
  status: e,
  activity: n,
  steps: o = [],
  startedAt: a,
  endedAt: l,
  agent: u = { name: "Agent" },
  onPause: y,
  onResume: r,
  onStop: w,
  onApprove: d,
  onDeny: _,
  onRetry: g,
  onOpenRun: h,
  settleAfter: f = 4e3,
  align: k = "center",
  expanded: T,
  defaultExpanded: $ = !1,
  onExpandedChange: v,
  maxSteps: E = 5,
  notice: L,
  className: i
}) {
  const b = ze(), z = Pe(), O = N(null), B = N(null), j = N(null), le = N(null), ie = N(null), H = N(null), de = N(null), [Ee, Le] = D($), x = T ?? Ee, ue = (c) => {
    T === void 0 && Le(c), v?.(c);
  }, [C, pe] = D(x);
  x && !C && pe(!0);
  const Oe = Qt(e, f), { runMs: W, at: Be } = Ze(e, a, l), m = Ue(e, n, Oe, W), me = Zt(O), U = me < Kt, J = u.name, Ce = u.mark ?? /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "5" }) }), I = [];
  m.state === "needs-input" ? (_ && I.push({ key: "deny", label: "Deny", icon: /* @__PURE__ */ t(be, {}), accent: !1, run: _ }), d && I.push({ key: "approve", label: "Approve", icon: /* @__PURE__ */ t(K, {}), accent: !0, run: d })) : m.state === "failed" && g && I.push({ key: "retry", label: "Retry", icon: /* @__PURE__ */ t(xe, {}), accent: !0, run: g });
  const G = I.length > 0, q = !x && G, Q = m.timer && !(U && q), De = m.timer && !(U && G);
  en({ root: O, surface: B, ghost: j, body: le, slot: ie }, x && C, me, b), F(() => {
    if (x || !C) return;
    const c = setTimeout(() => pe(!1), b ? 0 : Jt);
    return () => clearTimeout(c);
  }, [x, C, b]);
  const he = R(`${m.state}|${m.text}|${m.icon?.name ?? ""}`, m, b), fe = R(Q ? "on" : "off", Q, b), _e = R(q ? I.map((c) => c.key).join() : "", q && I.length > 0 ? I : null, b);
  V(() => {
    const c = de.current;
    if (!c || c === H.current) return;
    (c.isConnected ? document.activeElement === c && c.closest('[data-phase="exit"]') : document.activeElement === document.body || document.activeElement === null) && H.current?.focus({ preventScroll: !0 });
  }), We(x, B, (c) => {
    ue(!1), c && H.current?.focus();
  });
  const Fe = m.state === "working" || m.state === "paused" || m.state === "needs-input" || m.state === "failed";
  let P, X;
  const ge = w && { key: "stop", label: "Stop", icon: /* @__PURE__ */ t(He, {}), variant: "secondary", run: w };
  m.state === "working" ? (P = y && { key: "pause", label: "Pause", icon: /* @__PURE__ */ t(Ie, {}), variant: "secondary", run: y }, X = ge) : m.state === "paused" ? (P = r && { key: "resume", label: "Resume", icon: /* @__PURE__ */ t(je, {}), variant: "primary", run: r }, X = ge) : m.state === "needs-input" ? (P = d && { key: "approve", label: "Approve", icon: /* @__PURE__ */ t(K, {}), variant: "primary", run: d }, X = _ && { key: "deny", label: "Deny", icon: /* @__PURE__ */ t(be, {}), variant: "secondary", run: _ }) : m.state === "failed" && (P = g && { key: "retry", label: "Retry", icon: /* @__PURE__ */ t(xe, {}), variant: "primary", run: g });
  const we = (c, M) => c.map((S) => {
    const Z = {
      variant: S.accent ? "primary" : "secondary",
      size: "sm",
      className: S.accent ? `${s.action} ${s.accentButton}` : s.action,
      tabIndex: M ? -1 : void 0,
      onClick: M ? void 0 : () => S.run()
    };
    return U ? /* @__PURE__ */ t(Me, { ...Z, className: Z.className.replace(s.action, s.iconAction), "aria-label": S.label, children: S.icon }, S.key) : /* @__PURE__ */ p(ae, { ...Z, children: [
      S.key === "retry" && S.icon,
      S.label
    ] }, S.key);
  });
  return /* @__PURE__ */ p(
    "div",
    {
      ref: O,
      className: [s.root, i].filter(Boolean).join(" "),
      "data-align": k,
      onFocusCapture: (c) => {
        de.current = c.target;
      },
      children: [
        /* @__PURE__ */ p("div", { ref: B, className: s.surface, "data-expanded": x, "data-state": m.state, style: { "--panel-w": `${Ae - 2}px` }, children: [
          /* @__PURE__ */ p("div", { className: s.row, children: [
            /* @__PURE__ */ p(
              "button",
              {
                ref: H,
                type: "button",
                className: s.head,
                "aria-expanded": x,
                "aria-controls": C ? z : void 0,
                "aria-label": Ge(J, m, W, Q),
                "data-actions": q ? "" : void 0,
                onClick: () => ue(!x),
                children: [
                  /* @__PURE__ */ t(qt, { state: m.state, glyph: m.glyph, mark: Ce, reduced: b }),
                  /* @__PURE__ */ t("span", { ref: ie, className: s.labelSlot, children: he.layers.map((c) => /* @__PURE__ */ t(Te, { view: c.value, phase: c.phase, onExit: () => he.drop(c.id) }, c.id)) }),
                  fe.layers.filter((c) => c.value).map((c) => /* @__PURE__ */ t(
                    "span",
                    {
                      className: s.timer,
                      "data-phase": c.phase,
                      onAnimationEnd: (M) => {
                        M.target === M.currentTarget && c.phase === "exit" && fe.drop(c.id);
                      },
                      children: re(W)
                    },
                    c.id
                  ))
                ]
              }
            ),
            _e.layers.map(
              (c) => c.value && /* @__PURE__ */ t(
                "span",
                {
                  className: s.actions,
                  "data-phase": c.phase,
                  onAnimationEnd: (M) => {
                    M.target === M.currentTarget && c.phase === "exit" && _e.drop(c.id);
                  },
                  children: we(c.value, !1)
                },
                c.id
              )
            )
          ] }),
          C && /* @__PURE__ */ t(
            Vt,
            {
              ref: le,
              id: z,
              open: x,
              name: J,
              steps: o,
              activity: n,
              live: Fe,
              working: m.state === "working",
              at: Be,
              maxSteps: E,
              primary: P,
              secondary: X,
              onOpenRun: h,
              compact: U
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { className: s.ghosts, "aria-hidden": "true", inert: !0, children: /* @__PURE__ */ p("div", { ref: j, className: s.ghost, children: [
          /* @__PURE__ */ p("span", { className: s.head, "data-actions": G ? "" : void 0, children: [
            /* @__PURE__ */ t("span", { className: s.orbSpace }),
            /* @__PURE__ */ t("span", { className: s.labelSlot, children: /* @__PURE__ */ t(Te, { view: m }) }),
            De && /* @__PURE__ */ t("span", { className: s.timer, children: re(W) })
          ] }),
          G && /* @__PURE__ */ t("span", { className: s.actions, children: we(I, !0) })
        ] }) }),
        /* @__PURE__ */ t("span", { className: s.srOnly, role: "status", children: qe(J, m, n, W, L) })
      ]
    }
  );
}
export {
  un as AgentStatus
};
