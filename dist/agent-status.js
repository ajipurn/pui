import "./agent-status.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as m, Fragment as ye } from "react/jsx-runtime";
import { u as Ce } from "./chunks/use-dismiss-layer-5QotDQXy.js";
/* empty css                               */
import { useState as W, useRef as N, useEffect as B, useId as De, useLayoutEffect as X } from "react";
import { Button as se, IconButton as Se } from "./button.js";
import { S as Z, T as Pe } from "./chunks/spring-D7E6BJgv.js";
import { u as P } from "./chunks/swap-HkFMuNJ0.js";
import { u as ze } from "./chunks/use-reduced-motion-D6botKIT.js";
import { IconPlayerPause as Fe, IconCheck as Re, IconArrowUpRight as Ue, IconX as He, IconRotate as je, IconPlayerPlay as Ge, IconSquare as Xe } from "@tabler/icons-react";
const Ie = (e) => /* @__PURE__ */ n(Fe, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ve = (e) => /* @__PURE__ */ n(Ge, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ke = (e) => /* @__PURE__ */ n(Xe, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), V = (e) => /* @__PURE__ */ n(Re, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), be = (e) => /* @__PURE__ */ n(He, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ke = (e) => /* @__PURE__ */ n(je, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ve = (e) => /* @__PURE__ */ n(Ue, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), K = (e) => Math.max(0, Math.floor(e / 1e3));
function re(e) {
  const t = K(e);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function ae(e) {
  const t = K(e);
  return t < 60 ? `${t}s` : `${Math.floor(t / 60)}m ${t % 60}s`;
}
function Ne(e) {
  const t = K(e), o = (r, i) => `${r} ${i}${r === 1 ? "" : "s"}`;
  return t < 60 ? o(t, "second") : `${o(Math.floor(t / 60), "minute")} ${o(t % 60, "second")}`;
}
function xe(e, t) {
  if (t) return `${K(e)}s`;
  const o = e / 1e3;
  return o < 60 ? `${o.toFixed(1)}s` : ae(e);
}
const $e = (e) => e?.progress ? ` ${e.progress.value} of ${e.progress.total}` : void 0;
function Ye(e, t, o, r) {
  if (o || e === "idle") return { state: "idle", tone: "quiet", text: "Ready", timer: !1, glyph: "mark" };
  switch (e) {
    case "working":
      return { state: e, tone: "live", icon: t?.icon, text: t?.label ?? "Working", count: $e(t), timer: !0, glyph: "mark" };
    case "paused":
      return { state: e, tone: "quiet", icon: Ie, text: "Paused", timer: !0, glyph: "mark" };
    case "needs-input":
      return { state: e, tone: "plain", icon: t?.icon, text: t?.label ?? "Needs your approval", count: $e(t), timer: !0, glyph: "mark" };
    case "done":
      return { state: e, tone: "plain", text: `Done in ${ae(r)}${t?.label ? ` · ${t.label}` : ""}`, timer: !1, glyph: "check" };
    case "failed":
      return { state: e, tone: "plain", text: t?.label ?? "Failed", timer: !1, glyph: "cross" };
    case "stopped":
      return { state: e, tone: "quiet", text: `Stopped after ${ae(r)}`, timer: !1, glyph: "stop" };
  }
}
function Je(e, t, o, r) {
  const i = r ? `, ${re(o)} elapsed` : "";
  return `${e}: ${t.text}${t.count ?? ""}${i}`;
}
function Qe(e, t, o, r, i) {
  const u = t.state === "done" ? `${e}: done in ${Ne(r)}${o?.label ? `, ${o.label}` : ""}` : t.state === "stopped" ? `${e}: stopped after ${Ne(r)}` : `${e}: ${t.text}`;
  return i ? `${u}. ${i}` : u;
}
const Ze = (e) => e.filter((t) => t.status === "done" || t.status === "skipped").length;
function et(e, t) {
  const o = e.length, r = Ze(e), i = e.findIndex((u) => u.status === "active" || u.status === "waiting" || u.status === "failed");
  return {
    total: o,
    done: r,
    meta: t && i >= 0 ? `Step ${i + 1} of ${o}` : `${r} of ${o} steps`,
    valueText: `${r} of ${o} steps finished`
  };
}
function tt(e, t) {
  return e.status === "done" || e.status === "skipped" || e.status === "failed" ? 1 : e.status === "active" && t?.progress ? t.progress.value / t.progress.total : 0;
}
const oe = (e) => e == null ? void 0 : typeof e == "number" ? e : e.getTime(), nt = 250, st = /* @__PURE__ */ new Set(["working", "needs-input"]), ee = /* @__PURE__ */ new Set(["paused", "failed"]), rt = /* @__PURE__ */ new Set(["done", "stopped"]);
function at(e, t, o) {
  const r = oe(t), [i, u] = W(() => Date.now()), a = N({ start: r, held: 0, heldSince: null, endedAt: null, changedAt: 0, status: e }).current;
  if (a.start !== r && Object.assign(a, { start: r, held: 0, heldSince: null, endedAt: null }), a.status !== e) {
    const d = Date.now();
    ee.has(a.status) && a.heldSince != null && !ee.has(e) && (a.held += d - a.heldSince, a.heldSince = null), ee.has(e) && a.heldSince == null && (a.heldSince = d), a.endedAt = rt.has(e) ? d : null, a.changedAt = d, a.status = e;
  }
  B(() => {
    if (!st.has(e)) return;
    u(Date.now());
    const d = setInterval(() => u(Date.now()), nt);
    return () => clearInterval(d);
  }, [e]);
  const y = oe(o) ?? a.endedAt ?? a.heldSince ?? Math.max(i, a.changedAt);
  return { runMs: a.start == null ? 0 : Math.max(0, y - a.start - a.held), at: y };
}
const te = 26.5, we = 17.4, ot = "_root_rq201_1", ct = "_surface_rq201_46", it = "_head_rq201_65", lt = "_row_rq201_89", dt = "_orbSpace_rq201_137", ut = "_orb_rq201_137", pt = "_ring_rq201_147", ht = "_track_rq201_156", mt = "_spinner_rq201_162", ft = "_arc_rq201_169", _t = "_closed_rq201_179", gt = "_glyph_rq201_227", yt = "_stopGlyph_rq201_276", bt = "_dot_rq201_283", kt = "_labelSlot_rq201_314", vt = "_labelUnit_rq201_334", Nt = "_labelIcon_rq201_354", xt = "_labelText_rq201_359", $t = "_shimmer_rq201_371", wt = "_count_rq201_388", qt = "_timer_rq201_392", St = "_actions_rq201_412", It = "_action_rq201_412", Tt = "_iconAction_rq201_430", Mt = "_open_rq201_438", At = "_accentButton_rq201_440", Et = "_body_rq201_447", Ot = "_progress_rq201_473", Lt = "_meta_rq201_479", Wt = "_agentName_rq201_491", Bt = "_segments_rq201_496", Ct = "_segment_rq201_496", Dt = "_segmentFill_rq201_515", Pt = "_steps_rq201_534", zt = "_step_rq201_534", Ft = "_stepIcon_rq201_554", Rt = "_stepText_rq201_561", Ut = "_stepLabel_rq201_569", Ht = "_stepTime_rq201_574", jt = "_empty_rq201_609", Gt = "_footer_rq201_616", Xt = "_slot_rq201_623", Vt = "_ghosts_rq201_632", Kt = "_ghost_rq201_632", Yt = "_srOnly_rq201_666", s = {
  root: ot,
  surface: ct,
  head: it,
  row: lt,
  orbSpace: dt,
  orb: ut,
  ring: pt,
  track: ht,
  spinner: mt,
  arc: ft,
  closed: _t,
  glyph: gt,
  stopGlyph: yt,
  dot: bt,
  labelSlot: kt,
  labelUnit: vt,
  labelIcon: Nt,
  labelText: xt,
  shimmer: $t,
  count: wt,
  timer: qt,
  actions: St,
  action: It,
  iconAction: Tt,
  open: Mt,
  accentButton: At,
  body: Et,
  progress: Ot,
  meta: Lt,
  agentName: Wt,
  segments: Bt,
  segment: Ct,
  segmentFill: Dt,
  steps: Pt,
  step: zt,
  stepIcon: Ft,
  stepText: Rt,
  stepLabel: Ut,
  stepTime: Ht,
  empty: jt,
  footer: Gt,
  slot: Xt,
  ghosts: Vt,
  ghost: Kt,
  srOnly: Yt
};
function Jt({ glyph: e, mark: t }) {
  switch (e) {
    case "mark":
      return t;
    case "check":
      return /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "none", children: /* @__PURE__ */ n(
        "path",
        {
          d: "M5.5 12.5l4.25 4.25L18.5 7.75",
          pathLength: "1",
          strokeDashoffset: "0",
          strokeDasharray: "1 1"
        }
      ) });
    case "cross":
      return /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "none", children: /* @__PURE__ */ n(
        "path",
        {
          d: "M7.5 7.5l9 9M16.5 7.5l-9 9",
          pathLength: "1",
          strokeDashoffset: "0",
          strokeDasharray: "1 1"
        }
      ) });
    case "stop":
      return /* @__PURE__ */ n("span", { className: s.stopGlyph });
  }
}
function Qt({
  state: e,
  glyph: t,
  mark: o,
  reduced: r
}) {
  const i = P(t, t, r), u = P(
    e === "needs-input" ? "dot" : "none",
    e === "needs-input",
    r
  ), b = t === "check" || t === "cross";
  return /* @__PURE__ */ m("span", { className: s.orb, "data-state": e, "aria-hidden": "true", children: [
    /* @__PURE__ */ m("svg", { className: s.ring, viewBox: "0 0 24 24", fill: "none", children: [
      /* @__PURE__ */ n("circle", { className: s.track, cx: "12", cy: "12", r: "10.75" }),
      /* @__PURE__ */ n("g", { className: s.spinner, children: /* @__PURE__ */ n(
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
      /* @__PURE__ */ n(
        "circle",
        {
          className: s.closed,
          "data-on": b || void 0,
          "data-tone": t,
          cx: "12",
          cy: "12",
          r: "10.75",
          pathLength: "1",
          strokeDasharray: "1 1"
        }
      )
    ] }),
    i.layers.map((a) => /* @__PURE__ */ n(
      "span",
      {
        className: s.glyph,
        "data-glyph": a.key,
        "data-phase": a.phase,
        onAnimationEnd: (y) => {
          y.target === y.currentTarget && a.phase === "exit" && i.drop(a.id);
        },
        children: /* @__PURE__ */ n(Jt, { glyph: a.key, mark: o })
      },
      a.id
    )),
    u.layers.filter((a) => a.value).map((a) => /* @__PURE__ */ n(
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
const Zt = 1600;
function en({ id: e, open: t, name: o, steps: r, activity: i, live: u, working: b, at: a, maxSteps: y, primary: d, secondary: _, onOpenRun: g, compact: h, ref: f }) {
  const x = et(r, u), S = r.filter((l) => l.status !== "pending").slice(-y), $ = N(null);
  $.current || ($.current = new Set(S.map((l) => l.id))), B(() => {
    for (const l of S) $.current.add(l.id);
  });
  const [w, M] = W(!1);
  B(() => {
    if (!w) return;
    const l = setTimeout(() => M(!1), Zt);
    return () => clearTimeout(l);
  }, [w]);
  const A = () => {
    g?.(), M(!0);
  };
  return /* @__PURE__ */ m("div", { ref: f, id: e, role: "region", "aria-label": `${o} run details`, className: s.body, "data-open": t, children: [
    r.length > 0 && /* @__PURE__ */ m("div", { className: s.progress, children: [
      /* @__PURE__ */ m("div", { className: s.meta, children: [
        /* @__PURE__ */ n("span", { className: s.agentName, children: o }),
        /* @__PURE__ */ n("span", { children: x.meta })
      ] }),
      /* @__PURE__ */ n(
        "div",
        {
          className: s.segments,
          role: "progressbar",
          "aria-label": "Run progress",
          "aria-valuemin": 0,
          "aria-valuemax": x.total,
          "aria-valuenow": x.done,
          "aria-valuetext": x.valueText,
          children: r.map((l) => /* @__PURE__ */ n("span", { className: s.segment, "data-status": l.status, children: /* @__PURE__ */ n("span", { className: s.segmentFill, style: { transform: `scaleX(${tt(l, i)})` } }) }, l.id))
        }
      )
    ] }),
    S.length > 0 ? /* @__PURE__ */ n("ol", { className: s.steps, children: S.map((l) => {
      const k = l.icon, z = !$.current.has(l.id), E = l.status === "active" || l.status === "waiting", O = oe(l.startedAt), F = l.durationMs != null && !E ? xe(l.durationMs, !1) : E && O != null ? xe(a - O, !0) : "";
      return /* @__PURE__ */ m("li", { className: s.step, "data-status": l.status, "data-new": z || void 0, children: [
        /* @__PURE__ */ n("span", { className: s.stepIcon, children: k && /* @__PURE__ */ n(k, {}) }),
        /* @__PURE__ */ n("span", { className: s.stepText, children: /* @__PURE__ */ m("span", { className: l.status === "active" && b ? `${s.stepLabel} ${s.shimmer}` : s.stepLabel, children: [
          l.label,
          l.status === "active" && i?.progress && /* @__PURE__ */ n("span", { className: s.count, children: ` ${i.progress.value} of ${i.progress.total}` })
        ] }) }),
        /* @__PURE__ */ n("span", { className: s.stepTime, children: F })
      ] }, l.id);
    }) }) : /* @__PURE__ */ n("p", { className: s.empty, children: "No steps yet." }),
    /* @__PURE__ */ m("div", { className: s.footer, children: [
      [d, _].map(
        (l, k) => l && /* @__PURE__ */ n("span", { className: s.slot, children: /* @__PURE__ */ m(se, { variant: l.variant, size: "sm", className: l.variant === "primary" ? `${s.action} ${s.accentButton}` : s.action, onClick: () => l.run(), children: [
          l.icon,
          l.label
        ] }) }, k ? "secondary" : "primary")
      ),
      g && (h ? /* @__PURE__ */ n(Se, { variant: "ghost", size: "sm", className: `${s.iconAction} ${s.open}`, "aria-label": w ? "Opened" : "Open run", onClick: A, children: w ? /* @__PURE__ */ n(V, {}) : /* @__PURE__ */ n(ve, {}) }) : /* @__PURE__ */ n(se, { variant: "ghost", size: "sm", className: `${s.action} ${s.open}`, onClick: A, children: w ? /* @__PURE__ */ m(ye, { children: [
        /* @__PURE__ */ n(V, {}),
        "Opened"
      ] }) : /* @__PURE__ */ m(ye, { children: [
        "Open run",
        /* @__PURE__ */ n(ve, {})
      ] }) }))
    ] })
  ] });
}
const ne = 40, Te = 384, tn = 400, nn = "24px", sn = 120;
function yn(e) {
  return /* @__PURE__ */ n(cn, { ...e });
}
function rn(e, t) {
  const [o, r] = W({ status: e, done: !1 });
  return o.status !== e && r({ status: e, done: !1 }), B(() => {
    if (e !== "done" && e !== "stopped" || t == null) return;
    const i = setTimeout(() => r({ status: e, done: !0 }), t);
    return () => clearTimeout(i);
  }, [e, t]), o.status === e && o.done;
}
function an(e) {
  const [t, o] = W(1 / 0);
  return X(() => {
    const r = e.current?.parentElement;
    if (!r) return;
    const i = () => {
      const b = getComputedStyle(r);
      o(r.clientWidth - parseFloat(b.paddingLeft) - parseFloat(b.paddingRight));
    };
    i();
    const u = new ResizeObserver(i);
    return u.observe(r), () => u.disconnect();
  }, [e]), t;
}
function on(e, t, o, r) {
  const i = N({ expanded: t, available: o, reduced: r });
  i.current = { expanded: t, available: o, reduced: r };
  const u = N(null);
  if (!u.current) {
    const d = new Z(0, { omega: te, eps: 0.3 }), _ = new Z(ne, { omega: we, eps: 0.3 }), g = new Z(0, { omega: te, eps: 0.3 }), h = new Pe((f) => (d.step(f), _.step(f), g.step(f), b(), !(d.resting && _.resting && g.resting)));
    u.current = { w: d, h: _, r: g, ticker: h, placed: !1, expanded: t };
  }
  const b = () => {
    const { surface: d, root: _, slot: g } = e, h = u.current;
    if (!d.current || !_.current) return;
    d.current.style.width = `${Math.min(h.w.x, i.current.available)}px`, d.current.style.height = `${h.h.x}px`, _.current.style.width = `${h.r.x}px`;
    const f = g.current;
    d.current.style.setProperty("--fade", f && f.scrollWidth > f.clientWidth + 0.5 ? nn : "0px");
  }, a = () => {
    const { ghost: d, body: _, surface: g } = e, h = u.current, { expanded: f, available: x, reduced: S } = i.current;
    if (!d.current || !g.current || !Number.isFinite(x)) return;
    const $ = Math.min(d.current.offsetWidth, x), w = Math.max(Math.min(Te, x), $);
    g.current.style.setProperty("--panel-w", `${w - 2}px`);
    const M = ne + (_.current?.offsetHeight ?? 0), A = h.expanded !== f;
    if (h.expanded = f, h.w.tune({ omega: A || f ? we : te }), h.w.target = f ? w : $, h.h.target = f && _.current ? M : ne, h.r.target = $, !h.placed || S) {
      h.placed = !0, h.w.snap(), h.h.snap(), h.r.snap(), b();
      return;
    }
    h.ticker.kick();
  };
  X(a), X(() => {
    const d = new ResizeObserver(() => a());
    return e.ghost.current && d.observe(e.ghost.current), e.body.current && d.observe(e.body.current), () => d.disconnect();
  }, [t]), B(() => () => u.current?.ticker.stop(), []);
}
function qe({ view: e, phase: t, onExit: o }) {
  const r = e.icon;
  return /* @__PURE__ */ m(
    "span",
    {
      className: s.labelUnit,
      "data-tone": e.tone,
      "data-phase": t,
      onAnimationEnd: (i) => {
        i.target === i.currentTarget && t === "exit" && o?.();
      },
      children: [
        r && /* @__PURE__ */ n(r, { className: s.labelIcon }),
        /* @__PURE__ */ m("span", { className: s.labelText, children: [
          e.text,
          e.count && /* @__PURE__ */ n("span", { className: s.count, children: e.count })
        ] })
      ]
    }
  );
}
function cn({
  status: e,
  activity: t,
  steps: o = [],
  startedAt: r,
  endedAt: i,
  agent: u = { name: "Agent" },
  onPause: b,
  onResume: a,
  onStop: y,
  onApprove: d,
  onDeny: _,
  onRetry: g,
  onOpenRun: h,
  settleAfter: f = 4e3,
  align: x = "center",
  expanded: S,
  defaultExpanded: $ = !1,
  onExpandedChange: w,
  maxSteps: M = 5,
  notice: A,
  className: l
}) {
  const k = ze(), z = De(), E = N(null), O = N(null), F = N(null), ce = N(null), ie = N(null), R = N(null), le = N(null), [Me, Ae] = W($), v = S ?? Me, de = (c) => {
    S === void 0 && Ae(c), w?.(c);
  }, [L, ue] = W(v);
  v && !L && ue(!0);
  const Ee = rn(e, f), { runMs: C, at: Oe } = at(e, r, i), p = Ye(e, t, Ee, C), pe = an(E), U = pe < tn, Y = u.name, Le = u.mark ?? /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "5" }) }), T = [];
  p.state === "needs-input" ? (_ && T.push({ key: "deny", label: "Deny", icon: /* @__PURE__ */ n(be, {}), accent: !1, run: _ }), d && T.push({ key: "approve", label: "Approve", icon: /* @__PURE__ */ n(V, {}), accent: !0, run: d })) : p.state === "failed" && g && T.push({ key: "retry", label: "Retry", icon: /* @__PURE__ */ n(ke, {}), accent: !0, run: g });
  const H = T.length > 0, j = !v && H, J = p.timer && !(U && j), We = p.timer && !(U && H);
  on({ root: E, surface: O, ghost: F, body: ce, slot: ie }, v && L, pe, k), B(() => {
    if (v || !L) return;
    const c = setTimeout(() => ue(!1), k ? 0 : sn);
    return () => clearTimeout(c);
  }, [v, L, k]);
  const he = P(`${p.state}|${p.text}|${p.icon?.name ?? ""}`, p, k), me = P(J ? "on" : "off", J, k), fe = P(j ? T.map((c) => c.key).join() : "", j && T.length > 0 ? T : null, k);
  X(() => {
    const c = le.current;
    if (!c || c === R.current) return;
    (c.isConnected ? document.activeElement === c && c.closest('[data-phase="exit"]') : document.activeElement === document.body || document.activeElement === null) && R.current?.focus({ preventScroll: !0 });
  }), Ce(v, O, (c) => {
    de(!1), c && R.current?.focus();
  });
  const Be = p.state === "working" || p.state === "paused" || p.state === "needs-input" || p.state === "failed";
  let D, G;
  const _e = y && { key: "stop", label: "Stop", icon: /* @__PURE__ */ n(Ke, {}), variant: "secondary", run: y };
  p.state === "working" ? (D = b && { key: "pause", label: "Pause", icon: /* @__PURE__ */ n(Ie, {}), variant: "secondary", run: b }, G = _e) : p.state === "paused" ? (D = a && { key: "resume", label: "Resume", icon: /* @__PURE__ */ n(Ve, {}), variant: "primary", run: a }, G = _e) : p.state === "needs-input" ? (D = d && { key: "approve", label: "Approve", icon: /* @__PURE__ */ n(V, {}), variant: "primary", run: d }, G = _ && { key: "deny", label: "Deny", icon: /* @__PURE__ */ n(be, {}), variant: "secondary", run: _ }) : p.state === "failed" && (D = g && { key: "retry", label: "Retry", icon: /* @__PURE__ */ n(ke, {}), variant: "primary", run: g });
  const ge = (c, I) => c.map((q) => {
    const Q = {
      variant: q.accent ? "primary" : "secondary",
      size: "sm",
      className: q.accent ? `${s.action} ${s.accentButton}` : s.action,
      tabIndex: I ? -1 : void 0,
      onClick: I ? void 0 : () => q.run()
    };
    return U ? /* @__PURE__ */ n(Se, { ...Q, className: Q.className.replace(s.action, s.iconAction), "aria-label": q.label, children: q.icon }, q.key) : /* @__PURE__ */ m(se, { ...Q, children: [
      q.key === "retry" && q.icon,
      q.label
    ] }, q.key);
  });
  return /* @__PURE__ */ m(
    "div",
    {
      ref: E,
      className: [s.root, l].filter(Boolean).join(" "),
      "data-align": x,
      onFocusCapture: (c) => {
        le.current = c.target;
      },
      children: [
        /* @__PURE__ */ m("div", { ref: O, className: s.surface, "data-expanded": v, "data-state": p.state, style: { "--panel-w": `${Te - 2}px` }, children: [
          /* @__PURE__ */ m("div", { className: s.row, children: [
            /* @__PURE__ */ m(
              "button",
              {
                ref: R,
                type: "button",
                className: s.head,
                "aria-expanded": v,
                "aria-controls": L ? z : void 0,
                "aria-label": Je(Y, p, C, J),
                "data-actions": j ? "" : void 0,
                onClick: () => de(!v),
                children: [
                  /* @__PURE__ */ n(Qt, { state: p.state, glyph: p.glyph, mark: Le, reduced: k }),
                  /* @__PURE__ */ n("span", { ref: ie, className: s.labelSlot, children: he.layers.map((c) => /* @__PURE__ */ n(qe, { view: c.value, phase: c.phase, onExit: () => he.drop(c.id) }, c.id)) }),
                  me.layers.filter((c) => c.value).map((c) => /* @__PURE__ */ n(
                    "span",
                    {
                      className: s.timer,
                      "data-phase": c.phase,
                      onAnimationEnd: (I) => {
                        I.target === I.currentTarget && c.phase === "exit" && me.drop(c.id);
                      },
                      children: re(C)
                    },
                    c.id
                  ))
                ]
              }
            ),
            fe.layers.map(
              (c) => c.value && /* @__PURE__ */ n(
                "span",
                {
                  className: s.actions,
                  "data-phase": c.phase,
                  onAnimationEnd: (I) => {
                    I.target === I.currentTarget && c.phase === "exit" && fe.drop(c.id);
                  },
                  children: ge(c.value, !1)
                },
                c.id
              )
            )
          ] }),
          L && /* @__PURE__ */ n(
            en,
            {
              ref: ce,
              id: z,
              open: v,
              name: Y,
              steps: o,
              activity: t,
              live: Be,
              working: p.state === "working",
              at: Oe,
              maxSteps: M,
              primary: D,
              secondary: G,
              onOpenRun: h,
              compact: U
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { className: s.ghosts, "aria-hidden": "true", inert: !0, children: /* @__PURE__ */ m("div", { ref: F, className: s.ghost, children: [
          /* @__PURE__ */ m("span", { className: s.head, "data-actions": H ? "" : void 0, children: [
            /* @__PURE__ */ n("span", { className: s.orbSpace }),
            /* @__PURE__ */ n("span", { className: s.labelSlot, children: /* @__PURE__ */ n(qe, { view: p }) }),
            We && /* @__PURE__ */ n("span", { className: s.timer, children: re(C) })
          ] }),
          H && /* @__PURE__ */ n("span", { className: s.actions, children: ge(T, !0) })
        ] }) }),
        /* @__PURE__ */ n("span", { className: s.srOnly, role: "status", children: Qe(Y, p, t, C, A) })
      ]
    }
  );
}
export {
  yn as AgentStatus
};
