import "./agent-status.css";
import "./pui-foundation.css";
import { jsxs as p, jsx as t, Fragment as be } from "react/jsx-runtime";
import { u as Fe } from "./chunks/use-dismiss-layer-5QotDQXy.js";
/* empty css                               */
import { useState as C, useRef as k, useEffect as D, useId as We, useLayoutEffect as V } from "react";
import { Button as oe, IconButton as Te } from "./button.js";
import { S as ee, T as Pe } from "./chunks/spring-D7E6BJgv.js";
import { u as P } from "./chunks/swap-HkFMuNJ0.js";
import { u as Re } from "./chunks/use-reduced-motion-D6botKIT.js";
const I = ({ children: e, ...n }) => /* @__PURE__ */ t("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...n, children: e }), Me = (e) => /* @__PURE__ */ p(I, { ...e, children: [
  /* @__PURE__ */ t("rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }),
  /* @__PURE__ */ t("rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" })
] }), je = (e) => /* @__PURE__ */ t(I, { ...e, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), He = (e) => /* @__PURE__ */ t(I, { ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), K = (e) => /* @__PURE__ */ t(I, { ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), xe = (e) => /* @__PURE__ */ p(I, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), Ne = (e) => /* @__PURE__ */ p(I, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), ke = (e) => /* @__PURE__ */ p(I, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M7 7h10v10" }),
  /* @__PURE__ */ t("path", { d: "M7 17 17 7" })
] }), Y = (e) => Math.max(0, Math.floor(e / 1e3));
function ae(e) {
  const n = Y(e);
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
}
function re(e) {
  const n = Y(e);
  return n < 60 ? `${n}s` : `${Math.floor(n / 60)}m ${n % 60}s`;
}
function $e(e) {
  const n = Y(e), r = (o, l) => `${o} ${l}${o === 1 ? "" : "s"}`;
  return n < 60 ? r(n, "second") : `${r(Math.floor(n / 60), "minute")} ${r(n % 60, "second")}`;
}
function ve(e, n) {
  if (n) return `${Y(e)}s`;
  const r = e / 1e3;
  return r < 60 ? `${r.toFixed(1)}s` : re(e);
}
const we = (e) => e?.progress ? ` ${e.progress.value} of ${e.progress.total}` : void 0;
function Ue(e, n, r, o) {
  if (r || e === "idle") return { state: "idle", tone: "quiet", text: "Ready", timer: !1, glyph: "mark" };
  switch (e) {
    case "working":
      return { state: e, tone: "live", icon: n?.icon, text: n?.label ?? "Working", count: we(n), timer: !0, glyph: "mark" };
    case "paused":
      return { state: e, tone: "quiet", icon: Me, text: "Paused", timer: !0, glyph: "mark" };
    case "needs-input":
      return { state: e, tone: "plain", icon: n?.icon, text: n?.label ?? "Needs your approval", count: we(n), timer: !0, glyph: "mark" };
    case "done":
      return { state: e, tone: "plain", text: `Done in ${re(o)}${n?.label ? ` · ${n.label}` : ""}`, timer: !1, glyph: "check" };
    case "failed":
      return { state: e, tone: "plain", text: n?.label ?? "Failed", timer: !1, glyph: "cross" };
    case "stopped":
      return { state: e, tone: "quiet", text: `Stopped after ${re(o)}`, timer: !1, glyph: "stop" };
  }
}
function Ge(e, n, r, o) {
  const l = o ? `, ${ae(r)} elapsed` : "";
  return `${e}: ${n.text}${n.count ?? ""}${l}`;
}
function qe(e, n, r, o, l) {
  const u = n.state === "done" ? `${e}: done in ${$e(o)}${r?.label ? `, ${r.label}` : ""}` : n.state === "stopped" ? `${e}: stopped after ${$e(o)}` : `${e}: ${n.text}`;
  return l ? `${u}. ${l}` : u;
}
const Xe = (e) => e.filter((n) => n.status === "done" || n.status === "skipped").length;
function Ve(e, n) {
  const r = e.length, o = Xe(e), l = e.findIndex((u) => u.status === "active" || u.status === "waiting" || u.status === "failed");
  return {
    total: r,
    done: o,
    meta: n && l >= 0 ? `Step ${l + 1} of ${r}` : `${o} of ${r} steps`,
    valueText: `${o} of ${r} steps finished`
  };
}
function Ke(e, n) {
  return e.status === "done" || e.status === "skipped" || e.status === "failed" ? 1 : e.status === "active" && n?.progress ? n.progress.value / n.progress.total : 0;
}
const ce = (e) => e == null ? void 0 : typeof e == "number" ? e : e.getTime(), Ye = 250, Je = /* @__PURE__ */ new Set(["working", "needs-input"]), te = /* @__PURE__ */ new Set(["paused", "failed"]), Qe = /* @__PURE__ */ new Set(["done", "stopped"]);
function Ze(e, n, r) {
  const o = ce(n), [l, u] = C(() => Date.now()), a = k({ start: o, held: 0, heldSince: null, endedAt: null, changedAt: 0, status: e }).current;
  if (a.start !== o && Object.assign(a, { start: o, held: 0, heldSince: null, endedAt: null }), a.status !== e) {
    const d = Date.now();
    te.has(a.status) && a.heldSince != null && !te.has(e) && (a.held += d - a.heldSince, a.heldSince = null), te.has(e) && a.heldSince == null && (a.heldSince = d), a.endedAt = Qe.has(e) ? d : null, a.changedAt = d, a.status = e;
  }
  D(() => {
    if (!Je.has(e)) return;
    u(Date.now());
    const d = setInterval(() => u(Date.now()), Ye);
    return () => clearInterval(d);
  }, [e]);
  const y = ce(r) ?? a.endedAt ?? a.heldSince ?? Math.max(l, a.changedAt);
  return { runMs: a.start == null ? 0 : Math.max(0, y - a.start - a.held), at: y };
}
const ne = 26.5, ze = 17.4, et = "_root_1g9zo_1", tt = "_surface_1g9zo_53", nt = "_head_1g9zo_72", st = "_row_1g9zo_96", ot = "_orbSpace_1g9zo_144", at = "_orb_1g9zo_144", rt = "_ring_1g9zo_154", ct = "_track_1g9zo_163", lt = "_spinner_1g9zo_169", it = "_arc_1g9zo_176", dt = "_closed_1g9zo_186", ut = "_glyph_1g9zo_234", pt = "_stopGlyph_1g9zo_283", ht = "_dot_1g9zo_290", mt = "_labelSlot_1g9zo_321", gt = "_labelUnit_1g9zo_341", ft = "_labelIcon_1g9zo_361", _t = "_labelText_1g9zo_366", yt = "_shimmer_1g9zo_378", bt = "_count_1g9zo_395", xt = "_timer_1g9zo_399", Nt = "_actions_1g9zo_419", kt = "_action_1g9zo_419", $t = "_iconAction_1g9zo_437", vt = "_open_1g9zo_445", wt = "_accentButton_1g9zo_447", zt = "_body_1g9zo_454", St = "_progress_1g9zo_480", Tt = "_meta_1g9zo_486", Mt = "_agentName_1g9zo_498", It = "_segments_1g9zo_503", At = "_segment_1g9zo_503", Et = "_segmentFill_1g9zo_522", Lt = "_steps_1g9zo_541", Ot = "_step_1g9zo_541", Bt = "_stepIcon_1g9zo_561", Ct = "_stepText_1g9zo_568", Dt = "_stepLabel_1g9zo_576", Ft = "_stepTime_1g9zo_581", Wt = "_empty_1g9zo_616", Pt = "_footer_1g9zo_623", Rt = "_slot_1g9zo_630", jt = "_ghosts_1g9zo_639", Ht = "_ghost_1g9zo_639", Ut = "_srOnly_1g9zo_673", s = {
  root: et,
  surface: tt,
  head: nt,
  row: st,
  orbSpace: ot,
  orb: at,
  ring: rt,
  track: ct,
  spinner: lt,
  arc: it,
  closed: dt,
  glyph: ut,
  stopGlyph: pt,
  dot: ht,
  labelSlot: mt,
  labelUnit: gt,
  labelIcon: ft,
  labelText: _t,
  shimmer: yt,
  count: bt,
  timer: xt,
  actions: Nt,
  action: kt,
  iconAction: $t,
  open: vt,
  accentButton: wt,
  body: zt,
  progress: St,
  meta: Tt,
  agentName: Mt,
  segments: It,
  segment: At,
  segmentFill: Et,
  steps: Lt,
  step: Ot,
  stepIcon: Bt,
  stepText: Ct,
  stepLabel: Dt,
  stepTime: Ft,
  empty: Wt,
  footer: Pt,
  slot: Rt,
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
  mark: r,
  reduced: o
}) {
  const l = P(n, n, o), u = P(
    e === "needs-input" ? "dot" : "none",
    e === "needs-input",
    o
  ), b = n === "check" || n === "cross";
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
          "data-on": b || void 0,
          "data-tone": n,
          cx: "12",
          cy: "12",
          r: "10.75",
          pathLength: "1",
          strokeDasharray: "1 1"
        }
      )
    ] }),
    l.layers.map((a) => /* @__PURE__ */ t(
      "span",
      {
        className: s.glyph,
        "data-glyph": a.key,
        "data-phase": a.phase,
        onAnimationEnd: (y) => {
          y.target === y.currentTarget && a.phase === "exit" && l.drop(a.id);
        },
        children: /* @__PURE__ */ t(Gt, { glyph: a.key, mark: r })
      },
      a.id
    )),
    u.layers.filter((a) => a.value).map((a) => /* @__PURE__ */ t(
      "span",
      {
        className: s.dot,
        "data-phase": a.phase,
        onAnimationEnd: (y) => {
          y.target === y.currentTarget && a.phase === "exit" && u.drop(a.id);
        }
      },
      a.id
    ))
  ] });
}
const Xt = 1600;
function Vt({ id: e, open: n, name: r, steps: o, activity: l, live: u, working: b, at: a, maxSteps: y, primary: d, secondary: f, onOpenRun: _, compact: m, ref: g }) {
  const $ = Ve(o, u), S = o.filter((i) => i.status !== "pending").slice(-y), v = k(null);
  v.current || (v.current = new Set(S.map((i) => i.id))), D(() => {
    for (const i of S) v.current.add(i.id);
  });
  const [w, A] = C(!1);
  D(() => {
    if (!w) return;
    const i = setTimeout(() => A(!1), Xt);
    return () => clearTimeout(i);
  }, [w]);
  const E = () => {
    _?.(), A(!0);
  };
  return /* @__PURE__ */ p("div", { ref: g, id: e, role: "region", "aria-label": `${r} run details`, className: s.body, "data-open": n, children: [
    o.length > 0 && /* @__PURE__ */ p("div", { className: s.progress, children: [
      /* @__PURE__ */ p("div", { className: s.meta, children: [
        /* @__PURE__ */ t("span", { className: s.agentName, children: r }),
        /* @__PURE__ */ t("span", { children: $.meta })
      ] }),
      /* @__PURE__ */ t(
        "div",
        {
          className: s.segments,
          role: "progressbar",
          "aria-label": "Run progress",
          "aria-valuemin": 0,
          "aria-valuemax": $.total,
          "aria-valuenow": $.done,
          "aria-valuetext": $.valueText,
          children: o.map((i) => /* @__PURE__ */ t("span", { className: s.segment, "data-status": i.status, children: /* @__PURE__ */ t("span", { className: s.segmentFill, style: { transform: `scaleX(${Ke(i, l)})` } }) }, i.id))
        }
      )
    ] }),
    S.length > 0 ? /* @__PURE__ */ t("ol", { className: s.steps, children: S.map((i) => {
      const x = i.icon, R = !v.current.has(i.id), L = i.status === "active" || i.status === "waiting", O = ce(i.startedAt), j = i.durationMs != null && !L ? ve(i.durationMs, !1) : L && O != null ? ve(a - O, !0) : "";
      return /* @__PURE__ */ p("li", { className: s.step, "data-status": i.status, "data-new": R || void 0, children: [
        /* @__PURE__ */ t("span", { className: s.stepIcon, children: x && /* @__PURE__ */ t(x, {}) }),
        /* @__PURE__ */ t("span", { className: s.stepText, children: /* @__PURE__ */ p("span", { className: i.status === "active" && b ? `${s.stepLabel} ${s.shimmer}` : s.stepLabel, children: [
          i.label,
          i.status === "active" && l?.progress && /* @__PURE__ */ t("span", { className: s.count, children: ` ${l.progress.value} of ${l.progress.total}` })
        ] }) }),
        /* @__PURE__ */ t("span", { className: s.stepTime, children: j })
      ] }, i.id);
    }) }) : /* @__PURE__ */ t("p", { className: s.empty, children: "No steps yet." }),
    /* @__PURE__ */ p("div", { className: s.footer, children: [
      [d, f].map(
        (i, x) => i && /* @__PURE__ */ t("span", { className: s.slot, children: /* @__PURE__ */ p(oe, { variant: i.variant, size: "sm", className: i.variant === "primary" ? `${s.action} ${s.accentButton}` : s.action, onClick: () => i.run(), children: [
          i.icon,
          i.label
        ] }) }, x ? "secondary" : "primary")
      ),
      _ && (m ? /* @__PURE__ */ t(Te, { variant: "ghost", size: "sm", className: `${s.iconAction} ${s.open}`, "aria-label": w ? "Opened" : "Open run", onClick: E, children: w ? /* @__PURE__ */ t(K, {}) : /* @__PURE__ */ t(ke, {}) }) : /* @__PURE__ */ t(oe, { variant: "ghost", size: "sm", className: `${s.action} ${s.open}`, onClick: E, children: w ? /* @__PURE__ */ p(be, { children: [
        /* @__PURE__ */ t(K, {}),
        "Opened"
      ] }) : /* @__PURE__ */ p(be, { children: [
        "Open run",
        /* @__PURE__ */ t(ke, {})
      ] }) }))
    ] })
  ] });
}
const se = 40, Ie = 384, Kt = 400, Yt = "24px", Jt = 120;
function un(e) {
  return /* @__PURE__ */ t(tn, { ...e });
}
function Qt(e, n) {
  const [r, o] = C({ status: e, done: !1 });
  return r.status !== e && o({ status: e, done: !1 }), D(() => {
    if (e !== "done" && e !== "stopped" || n == null) return;
    const l = setTimeout(() => o({ status: e, done: !0 }), n);
    return () => clearTimeout(l);
  }, [e, n]), r.status === e && r.done;
}
function Zt(e) {
  const [n, r] = C(1 / 0);
  return V(() => {
    const o = e.current?.parentElement;
    if (!o) return;
    const l = () => {
      const b = getComputedStyle(o);
      r(o.clientWidth - parseFloat(b.paddingLeft) - parseFloat(b.paddingRight));
    };
    l();
    const u = new ResizeObserver(l);
    return u.observe(o), () => u.disconnect();
  }, [e]), n;
}
function en(e, n, r, o) {
  const l = k({ expanded: n, available: r, reduced: o });
  l.current = { expanded: n, available: r, reduced: o };
  const u = k(null);
  if (!u.current) {
    const d = new ee(0, { omega: ne, eps: 0.3 }), f = new ee(se, { omega: ze, eps: 0.3 }), _ = new ee(0, { omega: ne, eps: 0.3 }), m = new Pe((g) => (d.step(g), f.step(g), _.step(g), b(), !(d.resting && f.resting && _.resting)));
    u.current = { w: d, h: f, r: _, ticker: m, placed: !1, expanded: n };
  }
  const b = () => {
    const { surface: d, root: f, slot: _ } = e, m = u.current;
    if (!d.current || !f.current) return;
    d.current.style.width = `${Math.min(m.w.x, l.current.available)}px`, d.current.style.height = `${m.h.x}px`, f.current.style.width = `${m.r.x}px`;
    const g = _.current;
    d.current.style.setProperty("--fade", g && g.scrollWidth > g.clientWidth + 0.5 ? Yt : "0px");
  }, a = () => {
    const { ghost: d, body: f, surface: _ } = e, m = u.current, { expanded: g, available: $, reduced: S } = l.current;
    if (!d.current || !_.current || !Number.isFinite($)) return;
    const v = Math.min(d.current.offsetWidth, $), w = Math.max(Math.min(Ie, $), v);
    _.current.style.setProperty("--panel-w", `${w - 2}px`);
    const A = se + (f.current?.offsetHeight ?? 0), E = m.expanded !== g;
    if (m.expanded = g, m.w.tune({ omega: E || g ? ze : ne }), m.w.target = g ? w : v, m.h.target = g && f.current ? A : se, m.r.target = v, !m.placed || S) {
      m.placed = !0, m.w.snap(), m.h.snap(), m.r.snap(), b();
      return;
    }
    m.ticker.kick();
  };
  V(a), V(() => {
    const d = new ResizeObserver(() => a());
    return e.ghost.current && d.observe(e.ghost.current), e.body.current && d.observe(e.body.current), () => d.disconnect();
  }, [n]), D(() => () => u.current?.ticker.stop(), []);
}
function Se({ view: e, phase: n, onExit: r }) {
  const o = e.icon;
  return /* @__PURE__ */ p(
    "span",
    {
      className: s.labelUnit,
      "data-tone": e.tone,
      "data-phase": n,
      onAnimationEnd: (l) => {
        l.target === l.currentTarget && n === "exit" && r?.();
      },
      children: [
        o && /* @__PURE__ */ t(o, { className: s.labelIcon }),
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
  steps: r = [],
  startedAt: o,
  endedAt: l,
  agent: u = { name: "Agent" },
  onPause: b,
  onResume: a,
  onStop: y,
  onApprove: d,
  onDeny: f,
  onRetry: _,
  onOpenRun: m,
  settleAfter: g = 4e3,
  align: $ = "center",
  expanded: S,
  defaultExpanded: v = !1,
  onExpandedChange: w,
  maxSteps: A = 5,
  notice: E,
  className: i
}) {
  const x = Re(), R = We(), L = k(null), O = k(null), j = k(null), le = k(null), ie = k(null), H = k(null), de = k(null), [Ae, Ee] = C(v), N = S ?? Ae, ue = (c) => {
    S === void 0 && Ee(c), w?.(c);
  }, [B, pe] = C(N);
  N && !B && pe(!0);
  const Le = Qt(e, g), { runMs: F, at: Oe } = Ze(e, o, l), h = Ue(e, n, Le, F), he = Zt(L), U = he < Kt, J = u.name, Be = u.mark ?? /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "5" }) }), M = [];
  h.state === "needs-input" ? (f && M.push({ key: "deny", label: "Deny", icon: /* @__PURE__ */ t(xe, {}), accent: !1, run: f }), d && M.push({ key: "approve", label: "Approve", icon: /* @__PURE__ */ t(K, {}), accent: !0, run: d })) : h.state === "failed" && _ && M.push({ key: "retry", label: "Retry", icon: /* @__PURE__ */ t(Ne, {}), accent: !0, run: _ });
  const G = M.length > 0, q = !N && G, Q = h.timer && !(U && q), Ce = h.timer && !(U && G);
  en({ root: L, surface: O, ghost: j, body: le, slot: ie }, N && B, he, x), D(() => {
    if (N || !B) return;
    const c = setTimeout(() => pe(!1), x ? 0 : Jt);
    return () => clearTimeout(c);
  }, [N, B, x]);
  const me = P(`${h.state}|${h.text}|${h.icon?.name ?? ""}`, h, x), ge = P(Q ? "on" : "off", Q, x), fe = P(q ? M.map((c) => c.key).join() : "", q && M.length > 0 ? M : null, x);
  V(() => {
    const c = de.current;
    if (!c || c === H.current) return;
    (c.isConnected ? document.activeElement === c && c.closest('[data-phase="exit"]') : document.activeElement === document.body || document.activeElement === null) && H.current?.focus({ preventScroll: !0 });
  }), Fe(N, O, (c) => {
    ue(!1), c && H.current?.focus();
  });
  const De = h.state === "working" || h.state === "paused" || h.state === "needs-input" || h.state === "failed";
  let W, X;
  const _e = y && { key: "stop", label: "Stop", icon: /* @__PURE__ */ t(He, {}), variant: "secondary", run: y };
  h.state === "working" ? (W = b && { key: "pause", label: "Pause", icon: /* @__PURE__ */ t(Me, {}), variant: "secondary", run: b }, X = _e) : h.state === "paused" ? (W = a && { key: "resume", label: "Resume", icon: /* @__PURE__ */ t(je, {}), variant: "primary", run: a }, X = _e) : h.state === "needs-input" ? (W = d && { key: "approve", label: "Approve", icon: /* @__PURE__ */ t(K, {}), variant: "primary", run: d }, X = f && { key: "deny", label: "Deny", icon: /* @__PURE__ */ t(xe, {}), variant: "secondary", run: f }) : h.state === "failed" && (W = _ && { key: "retry", label: "Retry", icon: /* @__PURE__ */ t(Ne, {}), variant: "primary", run: _ });
  const ye = (c, T) => c.map((z) => {
    const Z = {
      variant: z.accent ? "primary" : "secondary",
      size: "sm",
      className: z.accent ? `${s.action} ${s.accentButton}` : s.action,
      tabIndex: T ? -1 : void 0,
      onClick: T ? void 0 : () => z.run()
    };
    return U ? /* @__PURE__ */ t(Te, { ...Z, className: Z.className.replace(s.action, s.iconAction), "aria-label": z.label, children: z.icon }, z.key) : /* @__PURE__ */ p(oe, { ...Z, children: [
      z.key === "retry" && z.icon,
      z.label
    ] }, z.key);
  });
  return /* @__PURE__ */ p(
    "div",
    {
      ref: L,
      className: [s.root, i].filter(Boolean).join(" "),
      "data-align": $,
      onFocusCapture: (c) => {
        de.current = c.target;
      },
      children: [
        /* @__PURE__ */ p("div", { ref: O, className: s.surface, "data-expanded": N, "data-state": h.state, style: { "--panel-w": `${Ie - 2}px` }, children: [
          /* @__PURE__ */ p("div", { className: s.row, children: [
            /* @__PURE__ */ p(
              "button",
              {
                ref: H,
                type: "button",
                className: s.head,
                "aria-expanded": N,
                "aria-controls": B ? R : void 0,
                "aria-label": Ge(J, h, F, Q),
                "data-actions": q ? "" : void 0,
                onClick: () => ue(!N),
                children: [
                  /* @__PURE__ */ t(qt, { state: h.state, glyph: h.glyph, mark: Be, reduced: x }),
                  /* @__PURE__ */ t("span", { ref: ie, className: s.labelSlot, children: me.layers.map((c) => /* @__PURE__ */ t(Se, { view: c.value, phase: c.phase, onExit: () => me.drop(c.id) }, c.id)) }),
                  ge.layers.filter((c) => c.value).map((c) => /* @__PURE__ */ t(
                    "span",
                    {
                      className: s.timer,
                      "data-phase": c.phase,
                      onAnimationEnd: (T) => {
                        T.target === T.currentTarget && c.phase === "exit" && ge.drop(c.id);
                      },
                      children: ae(F)
                    },
                    c.id
                  ))
                ]
              }
            ),
            fe.layers.map(
              (c) => c.value && /* @__PURE__ */ t(
                "span",
                {
                  className: s.actions,
                  "data-phase": c.phase,
                  onAnimationEnd: (T) => {
                    T.target === T.currentTarget && c.phase === "exit" && fe.drop(c.id);
                  },
                  children: ye(c.value, !1)
                },
                c.id
              )
            )
          ] }),
          B && /* @__PURE__ */ t(
            Vt,
            {
              ref: le,
              id: R,
              open: N,
              name: J,
              steps: r,
              activity: n,
              live: De,
              working: h.state === "working",
              at: Oe,
              maxSteps: A,
              primary: W,
              secondary: X,
              onOpenRun: m,
              compact: U
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { className: s.ghosts, "aria-hidden": "true", inert: !0, children: /* @__PURE__ */ p("div", { ref: j, className: s.ghost, children: [
          /* @__PURE__ */ p("span", { className: s.head, "data-actions": G ? "" : void 0, children: [
            /* @__PURE__ */ t("span", { className: s.orbSpace }),
            /* @__PURE__ */ t("span", { className: s.labelSlot, children: /* @__PURE__ */ t(Se, { view: h }) }),
            Ce && /* @__PURE__ */ t("span", { className: s.timer, children: ae(F) })
          ] }),
          G && /* @__PURE__ */ t("span", { className: s.actions, children: ye(M, !0) })
        ] }) }),
        /* @__PURE__ */ t("span", { className: s.srOnly, role: "status", children: qe(J, h, n, F, E) })
      ]
    }
  );
}
export {
  un as AgentStatus
};
