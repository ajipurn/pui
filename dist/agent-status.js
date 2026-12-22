import "./agent-status.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as m, Fragment as ve } from "react/jsx-runtime";
import { u as Pe } from "./chunks/use-dismiss-layer-5QotDQXy.js";
/* empty css                               */
import { useState as C, useRef as N, useEffect as D, useId as ze, useLayoutEffect as X } from "react";
import { Button as se, IconButton as Ie } from "./button.js";
import { S as Z, T as Be } from "./chunks/spring-COn8k6aB.js";
import { u as B } from "./chunks/swap-BgkkopKK.js";
import { u as Fe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { IconPlayerPause as Re, IconCheck as Ue, IconArrowUpRight as He, IconX as je, IconRotate as qe, IconPlayerPlay as Ge, IconSquare as Xe } from "@tabler/icons-react";
const Te = (e) => /* @__PURE__ */ n(Re, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ve = (e) => /* @__PURE__ */ n(Ge, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), Ke = (e) => /* @__PURE__ */ n(Xe, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), V = (e) => /* @__PURE__ */ n(Ue, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ye = (e) => /* @__PURE__ */ n(je, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), be = (e) => /* @__PURE__ */ n(qe, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), ke = (e) => /* @__PURE__ */ n(He, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...e }), K = (e) => Math.max(0, Math.floor(e / 1e3));
function ae(e) {
  const t = K(e);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function re(e) {
  const t = K(e);
  return t < 60 ? `${t}s` : `${Math.floor(t / 60)}m ${t % 60}s`;
}
function Ne(e) {
  const t = K(e), o = (a, i) => `${a} ${i}${a === 1 ? "" : "s"}`;
  return t < 60 ? o(t, "second") : `${o(Math.floor(t / 60), "minute")} ${o(t % 60, "second")}`;
}
function xe(e, t) {
  if (t) return `${K(e)}s`;
  const o = e / 1e3;
  return o < 60 ? `${o.toFixed(1)}s` : re(e);
}
const $e = (e) => e?.progress ? ` ${e.progress.value} of ${e.progress.total}` : void 0;
function Ye(e, t, o, a) {
  if (o || e === "idle") return { state: "idle", tone: "quiet", text: "Ready", timer: !1, glyph: "mark" };
  switch (e) {
    case "working":
      return { state: e, tone: "live", icon: t?.icon, text: t?.label ?? "Working", count: $e(t), timer: !0, glyph: "mark" };
    case "paused":
      return { state: e, tone: "quiet", icon: Te, text: "Paused", timer: !0, glyph: "mark" };
    case "needs-input":
      return { state: e, tone: "plain", icon: t?.icon, text: t?.label ?? "Needs your approval", count: $e(t), timer: !0, glyph: "mark" };
    case "done":
      return { state: e, tone: "plain", text: `Done in ${re(a)}${t?.label ? ` · ${t.label}` : ""}`, timer: !1, glyph: "check" };
    case "failed":
      return { state: e, tone: "plain", text: t?.label ?? "Failed", timer: !1, glyph: "cross" };
    case "stopped":
      return { state: e, tone: "quiet", text: `Stopped after ${re(a)}`, timer: !1, glyph: "stop" };
  }
}
function Je(e, t, o, a) {
  const i = a ? `, ${ae(o)} elapsed` : "";
  return `${e}: ${t.text}${t.count ?? ""}${i}`;
}
function Qe(e, t, o, a, i) {
  const u = t.state === "done" ? `${e}: done in ${Ne(a)}${o?.label ? `, ${o.label}` : ""}` : t.state === "stopped" ? `${e}: stopped after ${Ne(a)}` : `${e}: ${t.text}`;
  return i ? `${u}. ${i}` : u;
}
const Ze = (e) => e.filter((t) => t.status === "done" || t.status === "skipped").length;
function et(e, t) {
  const o = e.length, a = Ze(e), i = e.findIndex((u) => u.status === "active" || u.status === "waiting" || u.status === "failed");
  return {
    total: o,
    done: a,
    meta: t && i >= 0 ? `Step ${i + 1} of ${o}` : `${a} of ${o} steps`,
    valueText: `${a} of ${o} steps finished`
  };
}
function tt(e, t) {
  return e.status === "done" || e.status === "skipped" || e.status === "failed" ? 1 : e.status === "active" && t?.progress ? t.progress.value / t.progress.total : 0;
}
const oe = (e) => e == null ? void 0 : typeof e == "number" ? e : e.getTime(), nt = 250, st = /* @__PURE__ */ new Set(["working", "needs-input"]), ee = /* @__PURE__ */ new Set(["paused", "failed"]), at = /* @__PURE__ */ new Set(["done", "stopped"]);
function rt(e, t, o) {
  const a = oe(t), [i, u] = C(() => Date.now()), r = N({ start: a, held: 0, heldSince: null, endedAt: null, changedAt: 0, status: e }).current;
  if (r.start !== a && Object.assign(r, { start: a, held: 0, heldSince: null, endedAt: null }), r.status !== e) {
    const d = Date.now();
    ee.has(r.status) && r.heldSince != null && !ee.has(e) && (r.held += d - r.heldSince, r.heldSince = null), ee.has(e) && r.heldSince == null && (r.heldSince = d), r.endedAt = at.has(e) ? d : null, r.changedAt = d, r.status = e;
  }
  D(() => {
    if (!st.has(e)) return;
    u(Date.now());
    const d = setInterval(() => u(Date.now()), nt);
    return () => clearInterval(d);
  }, [e]);
  const v = oe(o) ?? r.endedAt ?? r.heldSince ?? Math.max(i, r.changedAt);
  return { runMs: r.start == null ? 0 : Math.max(0, v - r.start - r.held), at: v };
}
const te = 26.5, we = 17.4, ot = "_root_1avor_1", ct = "_surface_1avor_46", it = "_head_1avor_65", lt = "_row_1avor_89", dt = "_orbSpace_1avor_137", ut = "_orb_1avor_137", pt = "_ring_1avor_147", ht = "_track_1avor_156", mt = "_spinner_1avor_162", ft = "_arc_1avor_169", _t = "_closed_1avor_179", gt = "_glyph_1avor_227", vt = "_stopGlyph_1avor_276", yt = "_dot_1avor_283", bt = "_labelSlot_1avor_314", kt = "_labelUnit_1avor_334", Nt = "_labelIcon_1avor_354", xt = "_labelText_1avor_359", $t = "_shimmer_1avor_371", wt = "_count_1avor_388", St = "_timer_1avor_392", It = "_actions_1avor_412", Tt = "_action_1avor_412", Mt = "_iconAction_1avor_430", At = "_open_1avor_438", Et = "_body_1avor_441", Ot = "_progress_1avor_467", Lt = "_meta_1avor_473", Wt = "_agentName_1avor_485", Ct = "_segments_1avor_490", Dt = "_segment_1avor_490", Pt = "_segmentFill_1avor_509", zt = "_steps_1avor_528", Bt = "_step_1avor_528", Ft = "_stepIcon_1avor_548", Rt = "_stepText_1avor_555", Ut = "_stepLabel_1avor_563", Ht = "_stepTime_1avor_568", jt = "_empty_1avor_603", qt = "_footer_1avor_610", Gt = "_slot_1avor_617", Xt = "_ghosts_1avor_626", Vt = "_ghost_1avor_626", Kt = "_srOnly_1avor_660", s = {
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
  stopGlyph: vt,
  dot: yt,
  labelSlot: bt,
  labelUnit: kt,
  labelIcon: Nt,
  labelText: xt,
  shimmer: $t,
  count: wt,
  timer: St,
  actions: It,
  action: Tt,
  iconAction: Mt,
  open: At,
  body: Et,
  progress: Ot,
  meta: Lt,
  agentName: Wt,
  segments: Ct,
  segment: Dt,
  segmentFill: Pt,
  steps: zt,
  step: Bt,
  stepIcon: Ft,
  stepText: Rt,
  stepLabel: Ut,
  stepTime: Ht,
  empty: jt,
  footer: qt,
  slot: Gt,
  ghosts: Xt,
  ghost: Vt,
  srOnly: Kt
};
function Yt({ glyph: e, mark: t }) {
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
function Jt({
  state: e,
  glyph: t,
  mark: o,
  reduced: a
}) {
  const i = B(t, t, a), u = B(
    e === "needs-input" ? "dot" : "none",
    e === "needs-input",
    a
  ), y = t === "check" || t === "cross";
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
          "data-on": y || void 0,
          "data-tone": t,
          cx: "12",
          cy: "12",
          r: "10.75",
          pathLength: "1",
          strokeDasharray: "1 1"
        }
      )
    ] }),
    i.layers.map((r) => /* @__PURE__ */ n(
      "span",
      {
        className: s.glyph,
        "data-glyph": r.key,
        "data-phase": r.phase,
        onAnimationEnd: (v) => {
          v.target === v.currentTarget && r.phase === "exit" && i.drop(r.id);
        },
        children: /* @__PURE__ */ n(Yt, { glyph: r.key, mark: o })
      },
      r.id
    )),
    u.layers.filter((r) => r.value).map((r) => /* @__PURE__ */ n(
      "span",
      {
        className: s.dot,
        "data-phase": r.phase,
        onAnimationEnd: (v) => {
          v.target === v.currentTarget && r.phase === "exit" && u.drop(r.id);
        }
      },
      r.id
    ))
  ] });
}
const Qt = 1600;
function Zt({ id: e, open: t, name: o, steps: a, activity: i, live: u, working: y, at: r, maxSteps: v, primary: d, secondary: _, onOpenRun: g, compact: h, ref: f }) {
  const x = et(a, u), S = a.filter((l) => l.status !== "pending").slice(-v), $ = N(null);
  $.current || ($.current = new Set(S.map((l) => l.id))), D(() => {
    for (const l of S) $.current.add(l.id);
  });
  const [w, A] = C(!1);
  D(() => {
    if (!w) return;
    const l = setTimeout(() => A(!1), Qt);
    return () => clearTimeout(l);
  }, [w]);
  const E = () => {
    g?.(), A(!0);
  };
  return /* @__PURE__ */ m("div", { ref: f, id: e, role: "region", "aria-label": `${o} run details`, className: s.body, "data-open": t, children: [
    a.length > 0 && /* @__PURE__ */ m("div", { className: s.progress, children: [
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
          children: a.map((l) => /* @__PURE__ */ n("span", { className: s.segment, "data-status": l.status, children: /* @__PURE__ */ n("span", { className: s.segmentFill, style: { transform: `scaleX(${tt(l, i)})` } }) }, l.id))
        }
      )
    ] }),
    S.length > 0 ? /* @__PURE__ */ n("ol", { className: s.steps, children: S.map((l) => {
      const b = l.icon, F = !$.current.has(l.id), O = l.status === "active" || l.status === "waiting", L = oe(l.startedAt), R = l.durationMs != null && !O ? xe(l.durationMs, !1) : O && L != null ? xe(r - L, !0) : "";
      return /* @__PURE__ */ m("li", { className: s.step, "data-status": l.status, "data-new": F || void 0, children: [
        /* @__PURE__ */ n("span", { className: s.stepIcon, children: b && /* @__PURE__ */ n(b, {}) }),
        /* @__PURE__ */ n("span", { className: s.stepText, children: /* @__PURE__ */ m("span", { className: l.status === "active" && y ? `${s.stepLabel} ${s.shimmer}` : s.stepLabel, children: [
          l.label,
          l.status === "active" && i?.progress && /* @__PURE__ */ n("span", { className: s.count, children: ` ${i.progress.value} of ${i.progress.total}` })
        ] }) }),
        /* @__PURE__ */ n("span", { className: s.stepTime, children: R })
      ] }, l.id);
    }) }) : /* @__PURE__ */ n("p", { className: s.empty, children: "No steps yet." }),
    /* @__PURE__ */ m("div", { className: s.footer, children: [
      [d, _].map(
        (l, b) => l && /* @__PURE__ */ n("span", { className: s.slot, children: /* @__PURE__ */ m(se, { variant: l.variant, size: "sm", className: s.action, onClick: () => l.run(), children: [
          l.icon,
          l.label
        ] }) }, b ? "secondary" : "primary")
      ),
      g && (h ? /* @__PURE__ */ n(Ie, { variant: "ghost", size: "sm", className: `${s.iconAction} ${s.open}`, "aria-label": w ? "Opened" : "Open run", onClick: E, children: w ? /* @__PURE__ */ n(V, {}) : /* @__PURE__ */ n(ke, {}) }) : /* @__PURE__ */ n(se, { variant: "ghost", size: "sm", className: `${s.action} ${s.open}`, onClick: E, children: w ? /* @__PURE__ */ m(ve, { children: [
        /* @__PURE__ */ n(V, {}),
        "Opened"
      ] }) : /* @__PURE__ */ m(ve, { children: [
        "Open run",
        /* @__PURE__ */ n(ke, {})
      ] }) }))
    ] })
  ] });
}
const ne = 40, Me = 384, en = 400, tn = "24px", nn = 120;
function gn(e) {
  return /* @__PURE__ */ n(on, { ...e });
}
function sn(e, t) {
  const [o, a] = C({ status: e, done: !1 });
  return o.status !== e && a({ status: e, done: !1 }), D(() => {
    if (e !== "done" && e !== "stopped" || t == null) return;
    const i = setTimeout(() => a({ status: e, done: !0 }), t);
    return () => clearTimeout(i);
  }, [e, t]), o.status === e && o.done;
}
function an(e) {
  const [t, o] = C(1 / 0);
  return X(() => {
    const a = e.current?.parentElement;
    if (!a) return;
    const i = () => {
      const y = getComputedStyle(a);
      o(a.clientWidth - parseFloat(y.paddingLeft) - parseFloat(y.paddingRight));
    };
    i();
    const u = new ResizeObserver(i);
    return u.observe(a), () => u.disconnect();
  }, [e]), t;
}
function rn(e, t, o, a) {
  const i = N({ expanded: t, available: o, reduced: a });
  i.current = { expanded: t, available: o, reduced: a };
  const u = N(null);
  if (!u.current) {
    const d = new Z(0, { omega: te, eps: 0.3 }), _ = new Z(ne, { omega: we, eps: 0.3 }), g = new Z(0, { omega: te, eps: 0.3 }), h = new Be((f) => (d.step(f), _.step(f), g.step(f), y(), !(d.resting && _.resting && g.resting)));
    u.current = { w: d, h: _, r: g, ticker: h, placed: !1, expanded: t };
  }
  const y = () => {
    const { surface: d, root: _, slot: g } = e, h = u.current;
    if (!d.current || !_.current) return;
    d.current.style.width = `${Math.min(h.w.x, i.current.available)}px`, d.current.style.height = `${h.h.x}px`, _.current.style.width = `${h.r.x}px`;
    const f = g.current;
    d.current.style.setProperty("--fade", f && f.scrollWidth > f.clientWidth + 0.5 ? tn : "0px");
  }, r = () => {
    const { ghost: d, body: _, surface: g } = e, h = u.current, { expanded: f, available: x, reduced: S } = i.current;
    if (!d.current || !g.current || !Number.isFinite(x)) return;
    const $ = Math.min(d.current.offsetWidth, x), w = Math.max(Math.min(Me, x), $);
    g.current.style.setProperty("--panel-w", `${w - 2}px`);
    const A = ne + (_.current?.offsetHeight ?? 0), E = h.expanded !== f;
    if (h.expanded = f, h.w.tune({ omega: E || f ? we : te }), h.w.target = f ? w : $, h.h.target = f && _.current ? A : ne, h.r.target = $, !h.placed || S) {
      h.placed = !0, h.w.snap(), h.h.snap(), h.r.snap(), y();
      return;
    }
    h.ticker.kick();
  };
  X(r), X(() => {
    const d = new ResizeObserver(() => r());
    return e.ghost.current && d.observe(e.ghost.current), e.body.current && d.observe(e.body.current), () => d.disconnect();
  }, [t]), D(() => () => u.current?.ticker.stop(), []);
}
function Se({ view: e, phase: t, onExit: o }) {
  const a = e.icon;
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
        a && /* @__PURE__ */ n(a, { className: s.labelIcon }),
        /* @__PURE__ */ m("span", { className: s.labelText, children: [
          e.text,
          e.count && /* @__PURE__ */ n("span", { className: s.count, children: e.count })
        ] })
      ]
    }
  );
}
function on({
  status: e,
  activity: t,
  steps: o = [],
  startedAt: a,
  endedAt: i,
  agent: u = { name: "Agent" },
  onPause: y,
  onResume: r,
  onStop: v,
  onApprove: d,
  onDeny: _,
  onRetry: g,
  onOpenRun: h,
  settleAfter: f = 4e3,
  align: x = "center",
  expanded: S,
  defaultExpanded: $ = !1,
  onExpandedChange: w,
  maxSteps: A = 5,
  notice: E,
  className: l
}) {
  const b = Fe(), F = ze(), O = N(null), L = N(null), R = N(null), ce = N(null), ie = N(null), U = N(null), le = N(null), [Ae, Ee] = C($), k = S ?? Ae, de = (c) => {
    S === void 0 && Ee(c), w?.(c);
  }, [W, ue] = C(k);
  k && !W && ue(!0);
  const Oe = sn(e, f), { runMs: P, at: Le } = rt(e, a, i), p = Ye(e, t, Oe, P), pe = an(O), H = pe < en, Y = u.name, We = u.mark ?? /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "5" }) }), M = [];
  p.state === "needs-input" ? (_ && M.push({ key: "deny", label: "Deny", icon: /* @__PURE__ */ n(ye, {}), accent: !1, run: _ }), d && M.push({ key: "approve", label: "Approve", icon: /* @__PURE__ */ n(V, {}), accent: !0, run: d })) : p.state === "failed" && g && M.push({ key: "retry", label: "Retry", icon: /* @__PURE__ */ n(be, {}), accent: !0, run: g });
  const j = M.length > 0, q = !k && j, J = p.timer && !(H && q), Ce = p.timer && !(H && j);
  rn({ root: O, surface: L, ghost: R, body: ce, slot: ie }, k && W, pe, b), D(() => {
    if (k || !W) return;
    const c = setTimeout(() => ue(!1), b ? 0 : nn);
    return () => clearTimeout(c);
  }, [k, W, b]);
  const he = B(`${p.state}|${p.text}|${p.icon?.name ?? ""}`, p, b), me = B(J ? "on" : "off", J, b), fe = B(q ? M.map((c) => c.key).join() : "", q && M.length > 0 ? M : null, b);
  X(() => {
    const c = le.current;
    if (!c || c === U.current) return;
    (c.isConnected ? document.activeElement === c && c.closest('[data-phase="exit"]') : document.activeElement === document.body || document.activeElement === null) && U.current?.focus({ preventScroll: !0 });
  }), Pe(k, L, (c) => {
    de(!1), c && U.current?.focus();
  });
  const De = p.state === "working" || p.state === "paused" || p.state === "needs-input" || p.state === "failed";
  let z, G;
  const _e = v && { key: "stop", label: "Stop", icon: /* @__PURE__ */ n(Ke, {}), variant: "secondary", run: v };
  p.state === "working" ? (z = y && { key: "pause", label: "Pause", icon: /* @__PURE__ */ n(Te, {}), variant: "secondary", run: y }, G = _e) : p.state === "paused" ? (z = r && { key: "resume", label: "Resume", icon: /* @__PURE__ */ n(Ve, {}), variant: "primary", run: r }, G = _e) : p.state === "needs-input" ? (z = d && { key: "approve", label: "Approve", icon: /* @__PURE__ */ n(V, {}), variant: "primary", run: d }, G = _ && { key: "deny", label: "Deny", icon: /* @__PURE__ */ n(ye, {}), variant: "secondary", run: _ }) : p.state === "failed" && (z = g && { key: "retry", label: "Retry", icon: /* @__PURE__ */ n(be, {}), variant: "primary", run: g });
  const ge = (c, I) => c.map((T) => {
    const Q = {
      variant: T.accent ? "primary" : "secondary",
      size: "sm",
      className: s.action,
      tabIndex: I ? -1 : void 0,
      onClick: I ? void 0 : () => T.run()
    };
    return H ? /* @__PURE__ */ n(Ie, { ...Q, className: Q.className.replace(s.action, s.iconAction), "aria-label": T.label, children: T.icon }, T.key) : /* @__PURE__ */ m(se, { ...Q, children: [
      T.key === "retry" && T.icon,
      T.label
    ] }, T.key);
  });
  return /* @__PURE__ */ m(
    "div",
    {
      ref: O,
      className: [s.root, l].filter(Boolean).join(" "),
      "data-align": x,
      onFocusCapture: (c) => {
        le.current = c.target;
      },
      children: [
        /* @__PURE__ */ m("div", { ref: L, className: s.surface, "data-expanded": k, "data-state": p.state, style: { "--panel-w": `${Me - 2}px` }, children: [
          /* @__PURE__ */ m("div", { className: s.row, children: [
            /* @__PURE__ */ m(
              "button",
              {
                ref: U,
                type: "button",
                className: s.head,
                "aria-expanded": k,
                "aria-controls": W ? F : void 0,
                "aria-label": Je(Y, p, P, J),
                "data-actions": q ? "" : void 0,
                onClick: () => de(!k),
                children: [
                  /* @__PURE__ */ n(Jt, { state: p.state, glyph: p.glyph, mark: We, reduced: b }),
                  /* @__PURE__ */ n("span", { ref: ie, className: s.labelSlot, children: he.layers.map((c) => /* @__PURE__ */ n(Se, { view: c.value, phase: c.phase, onExit: () => he.drop(c.id) }, c.id)) }),
                  me.layers.filter((c) => c.value).map((c) => /* @__PURE__ */ n(
                    "span",
                    {
                      className: s.timer,
                      "data-phase": c.phase,
                      onAnimationEnd: (I) => {
                        I.target === I.currentTarget && c.phase === "exit" && me.drop(c.id);
                      },
                      children: ae(P)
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
          W && /* @__PURE__ */ n(
            Zt,
            {
              ref: ce,
              id: F,
              open: k,
              name: Y,
              steps: o,
              activity: t,
              live: De,
              working: p.state === "working",
              at: Le,
              maxSteps: A,
              primary: z,
              secondary: G,
              onOpenRun: h,
              compact: H
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { className: s.ghosts, "aria-hidden": "true", inert: !0, children: /* @__PURE__ */ m("div", { ref: R, className: s.ghost, children: [
          /* @__PURE__ */ m("span", { className: s.head, "data-actions": j ? "" : void 0, children: [
            /* @__PURE__ */ n("span", { className: s.orbSpace }),
            /* @__PURE__ */ n("span", { className: s.labelSlot, children: /* @__PURE__ */ n(Se, { view: p }) }),
            Ce && /* @__PURE__ */ n("span", { className: s.timer, children: ae(P) })
          ] }),
          j && /* @__PURE__ */ n("span", { className: s.actions, children: ge(M, !0) })
        ] }) }),
        /* @__PURE__ */ n("span", { className: s.srOnly, role: "status", children: Qe(Y, p, t, P, E) })
      ]
    }
  );
}
export {
  gn as AgentStatus
};
