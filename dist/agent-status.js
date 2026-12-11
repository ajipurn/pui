import "./agent-status.css";
import { jsxs as p, jsx as t, Fragment as ye } from "react/jsx-runtime";
import { useState as C, useRef as k, useEffect as I, useId as Fe, useLayoutEffect as K } from "react";
import { Button as re, IconButton as Te } from "./button.js";
import { S as ee, T as Pe } from "./chunks/spring-D7E6BJgv.js";
import { u as P } from "./chunks/swap-BqmEHyVP.js";
import { u as Re } from "./chunks/use-reduced-motion-K9i__c_f.js";
const E = ({ children: e, ...n }) => /* @__PURE__ */ t("svg", { xmlns: "http://www.w3.org/2000/svg", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...n, children: e }), Me = (e) => /* @__PURE__ */ p(E, { ...e, children: [
  /* @__PURE__ */ t("rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }),
  /* @__PURE__ */ t("rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" })
] }), je = (e) => /* @__PURE__ */ t(E, { ...e, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), He = (e) => /* @__PURE__ */ t(E, { ...e, children: /* @__PURE__ */ t("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), V = (e) => /* @__PURE__ */ t(E, { ...e, children: /* @__PURE__ */ t("path", { d: "M20 6 9 17l-5-5" }) }), be = (e) => /* @__PURE__ */ p(E, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ t("path", { d: "m6 6 12 12" })
] }), xe = (e) => /* @__PURE__ */ p(E, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), ve = (e) => /* @__PURE__ */ p(E, { ...e, children: [
  /* @__PURE__ */ t("path", { d: "M7 7h10v10" }),
  /* @__PURE__ */ t("path", { d: "M7 17 17 7" })
] }), Y = (e) => Math.max(0, Math.floor(e / 1e3));
function ae(e) {
  const n = Y(e);
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
}
function oe(e) {
  const n = Y(e);
  return n < 60 ? `${n}s` : `${Math.floor(n / 60)}m ${n % 60}s`;
}
function ke(e) {
  const n = Y(e), c = (r, i) => `${r} ${i}${r === 1 ? "" : "s"}`;
  return n < 60 ? c(n, "second") : `${c(Math.floor(n / 60), "minute")} ${c(n % 60, "second")}`;
}
function Ne(e, n) {
  if (n) return `${Y(e)}s`;
  const c = e / 1e3;
  return c < 60 ? `${c.toFixed(1)}s` : oe(e);
}
const $e = (e) => e?.progress ? ` ${e.progress.value} of ${e.progress.total}` : void 0;
function Ue(e, n, c, r) {
  if (c || e === "idle") return { state: "idle", tone: "quiet", text: "Ready", timer: !1, glyph: "mark" };
  switch (e) {
    case "working":
      return { state: e, tone: "live", icon: n?.icon, text: n?.label ?? "Working", count: $e(n), timer: !0, glyph: "mark" };
    case "paused":
      return { state: e, tone: "quiet", icon: Me, text: "Paused", timer: !0, glyph: "mark" };
    case "needs-input":
      return { state: e, tone: "plain", icon: n?.icon, text: n?.label ?? "Needs your approval", count: $e(n), timer: !0, glyph: "mark" };
    case "done":
      return { state: e, tone: "plain", text: `Done in ${oe(r)}${n?.label ? ` · ${n.label}` : ""}`, timer: !1, glyph: "check" };
    case "failed":
      return { state: e, tone: "plain", text: n?.label ?? "Failed", timer: !1, glyph: "cross" };
    case "stopped":
      return { state: e, tone: "quiet", text: `Stopped after ${oe(r)}`, timer: !1, glyph: "stop" };
  }
}
function Ge(e, n, c, r) {
  const i = r ? `, ${ae(c)} elapsed` : "";
  return `${e}: ${n.text}${n.count ?? ""}${i}`;
}
function qe(e, n, c, r, i) {
  const u = n.state === "done" ? `${e}: done in ${ke(r)}${c?.label ? `, ${c.label}` : ""}` : n.state === "stopped" ? `${e}: stopped after ${ke(r)}` : `${e}: ${n.text}`;
  return i ? `${u}. ${i}` : u;
}
const Xe = (e) => e.filter((n) => n.status === "done" || n.status === "skipped").length;
function Ke(e, n) {
  const c = e.length, r = Xe(e), i = e.findIndex((u) => u.status === "active" || u.status === "waiting" || u.status === "failed");
  return {
    total: c,
    done: r,
    meta: n && i >= 0 ? `Step ${i + 1} of ${c}` : `${r} of ${c} steps`,
    valueText: `${r} of ${c} steps finished`
  };
}
function Ve(e, n) {
  return e.status === "done" || e.status === "skipped" || e.status === "failed" ? 1 : e.status === "active" && n?.progress ? n.progress.value / n.progress.total : 0;
}
const ce = (e) => e == null ? void 0 : typeof e == "number" ? e : e.getTime(), Ye = 250, Je = /* @__PURE__ */ new Set(["working", "needs-input"]), te = /* @__PURE__ */ new Set(["paused", "failed"]), Qe = /* @__PURE__ */ new Set(["done", "stopped"]);
function Ze(e, n, c) {
  const r = ce(n), [i, u] = C(() => Date.now()), a = k({ start: r, held: 0, heldSince: null, endedAt: null, changedAt: 0, status: e }).current;
  if (a.start !== r && Object.assign(a, { start: r, held: 0, heldSince: null, endedAt: null }), a.status !== e) {
    const d = Date.now();
    te.has(a.status) && a.heldSince != null && !te.has(e) && (a.held += d - a.heldSince, a.heldSince = null), te.has(e) && a.heldSince == null && (a.heldSince = d), a.endedAt = Qe.has(e) ? d : null, a.changedAt = d, a.status = e;
  }
  I(() => {
    if (!Je.has(e)) return;
    u(Date.now());
    const d = setInterval(() => u(Date.now()), Ye);
    return () => clearInterval(d);
  }, [e]);
  const w = ce(c) ?? a.endedAt ?? a.heldSince ?? Math.max(i, a.changedAt);
  return { runMs: a.start == null ? 0 : Math.max(0, w - a.start - a.held), at: w };
}
const ne = 26.5, ze = 17.4, et = "_root_7dzcw_1", tt = "_surface_7dzcw_72", nt = "_row_7dzcw_109", st = "_head_7dzcw_113", rt = "_orbSpace_7dzcw_168", at = "_orb_7dzcw_168", ot = "_ring_7dzcw_178", ct = "_track_7dzcw_187", lt = "_spinner_7dzcw_193", it = "_arc_7dzcw_200", dt = "_closed_7dzcw_210", ut = "_glyph_7dzcw_258", pt = "_stopGlyph_7dzcw_307", ht = "_dot_7dzcw_314", mt = "_labelSlot_7dzcw_345", ft = "_labelUnit_7dzcw_365", gt = "_labelIcon_7dzcw_385", _t = "_labelText_7dzcw_390", wt = "_shimmer_7dzcw_402", yt = "_count_7dzcw_419", bt = "_timer_7dzcw_423", xt = "_actions_7dzcw_443", vt = "_accentButton_7dzcw_459", kt = "_body_7dzcw_466", Nt = "_progress_7dzcw_492", $t = "_meta_7dzcw_498", zt = "_agentName_7dzcw_510", St = "_segments_7dzcw_515", Tt = "_segment_7dzcw_515", Mt = "_segmentFill_7dzcw_534", It = "_steps_7dzcw_553", Et = "_step_7dzcw_553", Lt = "_stepIcon_7dzcw_573", Ot = "_stepText_7dzcw_580", Bt = "_stepLabel_7dzcw_588", Dt = "_stepTime_7dzcw_593", At = "_empty_7dzcw_628", Ct = "_footer_7dzcw_635", Wt = "_slot_7dzcw_642", Ft = "_open_7dzcw_646", Pt = "_ghosts_7dzcw_651", Rt = "_ghost_7dzcw_651", jt = "_srOnly_7dzcw_685", s = {
  root: et,
  surface: tt,
  row: nt,
  head: st,
  orbSpace: rt,
  orb: at,
  ring: ot,
  track: ct,
  spinner: lt,
  arc: it,
  closed: dt,
  glyph: ut,
  stopGlyph: pt,
  dot: ht,
  labelSlot: mt,
  labelUnit: ft,
  labelIcon: gt,
  labelText: _t,
  shimmer: wt,
  count: yt,
  timer: bt,
  actions: xt,
  accentButton: vt,
  body: kt,
  progress: Nt,
  meta: $t,
  agentName: zt,
  segments: St,
  segment: Tt,
  segmentFill: Mt,
  steps: It,
  step: Et,
  stepIcon: Lt,
  stepText: Ot,
  stepLabel: Bt,
  stepTime: Dt,
  empty: At,
  footer: Ct,
  slot: Wt,
  open: Ft,
  ghosts: Pt,
  ghost: Rt,
  srOnly: jt
};
function Ht({ glyph: e, mark: n }) {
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
function Ut({
  state: e,
  glyph: n,
  mark: c,
  reduced: r
}) {
  const i = P(n, n, r), u = P(
    e === "needs-input" ? "dot" : "none",
    e === "needs-input",
    r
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
    i.layers.map((a) => /* @__PURE__ */ t(
      "span",
      {
        className: s.glyph,
        "data-glyph": a.key,
        "data-phase": a.phase,
        onAnimationEnd: (w) => {
          w.target === w.currentTarget && a.phase === "exit" && i.drop(a.id);
        },
        children: /* @__PURE__ */ t(Ht, { glyph: a.key, mark: c })
      },
      a.id
    )),
    u.layers.filter((a) => a.value).map((a) => /* @__PURE__ */ t(
      "span",
      {
        className: s.dot,
        "data-phase": a.phase,
        onAnimationEnd: (w) => {
          w.target === w.currentTarget && a.phase === "exit" && u.drop(a.id);
        }
      },
      a.id
    ))
  ] });
}
const Gt = 1600;
function qt({ id: e, open: n, name: c, steps: r, activity: i, live: u, working: y, at: a, maxSteps: w, primary: d, secondary: g, onOpenRun: _, compact: m, ref: f }) {
  const S = Ke(r, u), T = r.filter((l) => l.status !== "pending").slice(-w), N = k(null);
  N.current || (N.current = new Set(T.map((l) => l.id))), I(() => {
    for (const l of T) N.current.add(l.id);
  });
  const [$, L] = C(!1);
  I(() => {
    if (!$) return;
    const l = setTimeout(() => L(!1), Gt);
    return () => clearTimeout(l);
  }, [$]);
  const O = () => {
    _?.(), L(!0);
  };
  return /* @__PURE__ */ p("div", { ref: f, id: e, role: "region", "aria-label": `${c} run details`, className: s.body, "data-open": n, children: [
    r.length > 0 && /* @__PURE__ */ p("div", { className: s.progress, children: [
      /* @__PURE__ */ p("div", { className: s.meta, children: [
        /* @__PURE__ */ t("span", { className: s.agentName, children: c }),
        /* @__PURE__ */ t("span", { children: S.meta })
      ] }),
      /* @__PURE__ */ t(
        "div",
        {
          className: s.segments,
          role: "progressbar",
          "aria-label": "Run progress",
          "aria-valuemin": 0,
          "aria-valuemax": S.total,
          "aria-valuenow": S.done,
          "aria-valuetext": S.valueText,
          children: r.map((l) => /* @__PURE__ */ t("span", { className: s.segment, "data-status": l.status, children: /* @__PURE__ */ t("span", { className: s.segmentFill, style: { transform: `scaleX(${Ve(l, i)})` } }) }, l.id))
        }
      )
    ] }),
    T.length > 0 ? /* @__PURE__ */ t("ol", { className: s.steps, children: T.map((l) => {
      const b = l.icon, R = !N.current.has(l.id), B = l.status === "active" || l.status === "waiting", D = ce(l.startedAt), j = l.durationMs != null && !B ? Ne(l.durationMs, !1) : B && D != null ? Ne(a - D, !0) : "";
      return /* @__PURE__ */ p("li", { className: s.step, "data-status": l.status, "data-new": R || void 0, children: [
        /* @__PURE__ */ t("span", { className: s.stepIcon, children: b && /* @__PURE__ */ t(b, {}) }),
        /* @__PURE__ */ t("span", { className: s.stepText, children: /* @__PURE__ */ p("span", { className: l.status === "active" && y ? `${s.stepLabel} ${s.shimmer}` : s.stepLabel, children: [
          l.label,
          l.status === "active" && i?.progress && /* @__PURE__ */ t("span", { className: s.count, children: ` ${i.progress.value} of ${i.progress.total}` })
        ] }) }),
        /* @__PURE__ */ t("span", { className: s.stepTime, children: j })
      ] }, l.id);
    }) }) : /* @__PURE__ */ t("p", { className: s.empty, children: "No steps yet." }),
    /* @__PURE__ */ p("div", { className: s.footer, children: [
      [d, g].map(
        (l, b) => l && /* @__PURE__ */ t("span", { className: s.slot, children: /* @__PURE__ */ p(re, { variant: l.variant, size: "sm", className: l.variant === "primary" ? s.accentButton : void 0, onClick: () => l.run(), children: [
          l.icon,
          l.label
        ] }) }, b ? "secondary" : "primary")
      ),
      _ && (m ? /* @__PURE__ */ t(Te, { variant: "ghost", size: "sm", className: s.open, "aria-label": $ ? "Opened" : "Open run", onClick: O, children: $ ? /* @__PURE__ */ t(V, {}) : /* @__PURE__ */ t(ve, {}) }) : /* @__PURE__ */ t(re, { variant: "ghost", size: "sm", className: s.open, onClick: O, children: $ ? /* @__PURE__ */ p(ye, { children: [
        /* @__PURE__ */ t(V, {}),
        "Opened"
      ] }) : /* @__PURE__ */ p(ye, { children: [
        "Open run",
        /* @__PURE__ */ t(ve, {})
      ] }) }))
    ] })
  ] });
}
const se = 40, Ie = 384, Xt = 400, Kt = "24px", Vt = 120;
function on(e) {
  return /* @__PURE__ */ t(Zt, { ...e });
}
function Yt(e, n) {
  const [c, r] = C({ status: e, done: !1 });
  return c.status !== e && r({ status: e, done: !1 }), I(() => {
    if (e !== "done" && e !== "stopped" || n == null) return;
    const i = setTimeout(() => r({ status: e, done: !0 }), n);
    return () => clearTimeout(i);
  }, [e, n]), c.status === e && c.done;
}
function Jt(e) {
  const [n, c] = C(1 / 0);
  return K(() => {
    const r = e.current?.parentElement;
    if (!r) return;
    const i = () => {
      const y = getComputedStyle(r);
      c(r.clientWidth - parseFloat(y.paddingLeft) - parseFloat(y.paddingRight));
    };
    i();
    const u = new ResizeObserver(i);
    return u.observe(r), () => u.disconnect();
  }, [e]), n;
}
function Qt(e, n, c, r) {
  const i = k({ expanded: n, available: c, reduced: r });
  i.current = { expanded: n, available: c, reduced: r };
  const u = k(null);
  if (!u.current) {
    const d = new ee(0, { omega: ne, eps: 0.3 }), g = new ee(se, { omega: ze, eps: 0.3 }), _ = new ee(0, { omega: ne, eps: 0.3 }), m = new Pe((f) => (d.step(f), g.step(f), _.step(f), y(), !(d.resting && g.resting && _.resting)));
    u.current = { w: d, h: g, r: _, ticker: m, placed: !1, expanded: n };
  }
  const y = () => {
    const { surface: d, root: g, slot: _ } = e, m = u.current;
    if (!d.current || !g.current) return;
    d.current.style.width = `${m.w.x}px`, d.current.style.height = `${m.h.x}px`, g.current.style.width = `${m.r.x}px`;
    const f = _.current;
    d.current.style.setProperty("--fade", f && f.scrollWidth > f.clientWidth + 0.5 ? Kt : "0px");
  }, a = () => {
    const { ghost: d, body: g, surface: _ } = e, m = u.current, { expanded: f, available: S, reduced: T } = i.current;
    if (!d.current || !_.current) return;
    const N = Math.min(d.current.offsetWidth, S), $ = Math.max(Math.min(Ie, S), N);
    _.current.style.setProperty("--panel-w", `${$ - 2}px`);
    const L = se + (g.current?.offsetHeight ?? 0), O = m.expanded !== f;
    if (m.expanded = f, m.w.tune({ omega: O || f ? ze : ne }), m.w.target = f ? $ : N, m.h.target = f && g.current ? L : se, m.r.target = N, !m.placed || T) {
      m.placed = !0, m.w.snap(), m.h.snap(), m.r.snap(), y();
      return;
    }
    m.ticker.kick();
  };
  K(a), K(() => {
    const d = new ResizeObserver(() => a());
    return e.ghost.current && d.observe(e.ghost.current), e.body.current && d.observe(e.body.current), () => d.disconnect();
  }, [n]), I(() => () => u.current?.ticker.stop(), []);
}
function Se({ view: e, phase: n, onExit: c }) {
  const r = e.icon;
  return /* @__PURE__ */ p(
    "span",
    {
      className: s.labelUnit,
      "data-tone": e.tone,
      "data-phase": n,
      onAnimationEnd: (i) => {
        i.target === i.currentTarget && n === "exit" && c?.();
      },
      children: [
        r && /* @__PURE__ */ t(r, { className: s.labelIcon }),
        /* @__PURE__ */ p("span", { className: s.labelText, children: [
          e.text,
          e.count && /* @__PURE__ */ t("span", { className: s.count, children: e.count })
        ] })
      ]
    }
  );
}
function Zt({
  status: e,
  activity: n,
  steps: c = [],
  startedAt: r,
  endedAt: i,
  agent: u = { name: "Agent" },
  onPause: y,
  onResume: a,
  onStop: w,
  onApprove: d,
  onDeny: g,
  onRetry: _,
  onOpenRun: m,
  settleAfter: f = 4e3,
  align: S = "center",
  expanded: T,
  defaultExpanded: N = !1,
  onExpandedChange: $,
  maxSteps: L = 5,
  notice: O,
  className: l
}) {
  const b = Re(), R = Fe(), B = k(null), D = k(null), j = k(null), le = k(null), ie = k(null), H = k(null), de = k(null), [Ee, Le] = C(N), x = T ?? Ee, J = (o) => {
    T === void 0 && Le(o), $?.(o);
  }, [A, ue] = C(x);
  x && !A && ue(!0);
  const Oe = Yt(e, f), { runMs: W, at: Be } = Ze(e, r, i), h = Ue(e, n, Oe, W), pe = Jt(B), U = pe < Xt, Q = u.name, De = u.mark ?? /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "5" }) }), M = [];
  h.state === "needs-input" ? (g && M.push({ key: "deny", label: "Deny", icon: /* @__PURE__ */ t(be, {}), accent: !1, run: g }), d && M.push({ key: "approve", label: "Approve", icon: /* @__PURE__ */ t(V, {}), accent: !0, run: d })) : h.state === "failed" && _ && M.push({ key: "retry", label: "Retry", icon: /* @__PURE__ */ t(xe, {}), accent: !0, run: _ });
  const G = M.length > 0, q = !x && G, Z = h.timer && !(U && q), Ae = h.timer && !(U && G);
  Qt({ root: B, surface: D, ghost: j, body: le, slot: ie }, x && A, pe, b), I(() => {
    if (x || !A) return;
    const o = setTimeout(() => ue(!1), b ? 0 : Vt);
    return () => clearTimeout(o);
  }, [x, A, b]);
  const he = P(`${h.state}|${h.text}|${h.icon?.name ?? ""}`, h, b), me = P(Z ? "on" : "off", Z, b), fe = P(q ? M.map((o) => o.key).join() : "", q && M.length > 0 ? M : null, b);
  K(() => {
    const o = de.current;
    if (!o || o === H.current) return;
    (o.isConnected ? document.activeElement === o && o.closest('[data-phase="exit"]') : document.activeElement === document.body || document.activeElement === null) && H.current?.focus({ preventScroll: !0 });
  }), I(() => {
    if (!x) return;
    const o = (v) => {
      D.current?.contains(v.target) || J(!1);
    };
    return document.addEventListener("pointerdown", o), () => document.removeEventListener("pointerdown", o);
  });
  const Ce = (o) => {
    o.key === "Escape" && x && (o.preventDefault(), J(!1), H.current?.focus());
  }, We = h.state === "working" || h.state === "paused" || h.state === "needs-input" || h.state === "failed";
  let F, X;
  const ge = w && { key: "stop", label: "Stop", icon: /* @__PURE__ */ t(He, {}), variant: "secondary", run: w };
  h.state === "working" ? (F = y && { key: "pause", label: "Pause", icon: /* @__PURE__ */ t(Me, {}), variant: "secondary", run: y }, X = ge) : h.state === "paused" ? (F = a && { key: "resume", label: "Resume", icon: /* @__PURE__ */ t(je, {}), variant: "primary", run: a }, X = ge) : h.state === "needs-input" ? (F = d && { key: "approve", label: "Approve", icon: /* @__PURE__ */ t(V, {}), variant: "primary", run: d }, X = g && { key: "deny", label: "Deny", icon: /* @__PURE__ */ t(be, {}), variant: "secondary", run: g }) : h.state === "failed" && (F = _ && { key: "retry", label: "Retry", icon: /* @__PURE__ */ t(xe, {}), variant: "primary", run: _ });
  const _e = (o, v) => o.map((z) => {
    const we = {
      variant: z.accent ? "primary" : "secondary",
      size: "sm",
      className: z.accent ? s.accentButton : void 0,
      tabIndex: v ? -1 : void 0,
      onClick: v ? void 0 : () => z.run()
    };
    return U ? /* @__PURE__ */ t(Te, { ...we, "aria-label": z.label, children: z.icon }, z.key) : /* @__PURE__ */ p(re, { ...we, children: [
      z.key === "retry" && z.icon,
      z.label
    ] }, z.key);
  });
  return /* @__PURE__ */ p(
    "div",
    {
      ref: B,
      className: [s.root, l].filter(Boolean).join(" "),
      "data-align": S,
      onFocusCapture: (o) => {
        de.current = o.target;
      },
      onKeyDown: Ce,
      children: [
        /* @__PURE__ */ p("div", { ref: D, className: s.surface, "data-expanded": x, "data-state": h.state, style: { "--panel-w": `${Ie - 2}px` }, children: [
          /* @__PURE__ */ p("div", { className: s.row, children: [
            /* @__PURE__ */ p(
              "button",
              {
                ref: H,
                type: "button",
                className: s.head,
                "aria-expanded": x,
                "aria-controls": A ? R : void 0,
                "aria-label": Ge(Q, h, W, Z),
                "data-actions": q ? "" : void 0,
                onClick: () => J(!x),
                children: [
                  /* @__PURE__ */ t(Ut, { state: h.state, glyph: h.glyph, mark: De, reduced: b }),
                  /* @__PURE__ */ t("span", { ref: ie, className: s.labelSlot, children: he.layers.map((o) => /* @__PURE__ */ t(Se, { view: o.value, phase: o.phase, onExit: () => he.drop(o.id) }, o.id)) }),
                  me.layers.filter((o) => o.value).map((o) => /* @__PURE__ */ t(
                    "span",
                    {
                      className: s.timer,
                      "data-phase": o.phase,
                      onAnimationEnd: (v) => {
                        v.target === v.currentTarget && o.phase === "exit" && me.drop(o.id);
                      },
                      children: ae(W)
                    },
                    o.id
                  ))
                ]
              }
            ),
            fe.layers.map(
              (o) => o.value && /* @__PURE__ */ t(
                "span",
                {
                  className: s.actions,
                  "data-phase": o.phase,
                  onAnimationEnd: (v) => {
                    v.target === v.currentTarget && o.phase === "exit" && fe.drop(o.id);
                  },
                  children: _e(o.value, !1)
                },
                o.id
              )
            )
          ] }),
          A && /* @__PURE__ */ t(
            qt,
            {
              ref: le,
              id: R,
              open: x,
              name: Q,
              steps: c,
              activity: n,
              live: We,
              working: h.state === "working",
              at: Be,
              maxSteps: L,
              primary: F,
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
            Ae && /* @__PURE__ */ t("span", { className: s.timer, children: ae(W) })
          ] }),
          G && /* @__PURE__ */ t("span", { className: s.actions, children: _e(M, !0) })
        ] }) }),
        /* @__PURE__ */ t("span", { className: s.srOnly, role: "status", children: qe(Q, h, n, W, O) })
      ]
    }
  );
}
export {
  on as AgentStatus
};
