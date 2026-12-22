import "./agent-orchestrator.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as u, Fragment as P } from "react/jsx-runtime";
/* empty css                               */
import { useState as A, useRef as y, useEffect as ie, createContext as Ze, useContext as Je, useLayoutEffect as M, useMemo as he, useId as Xe } from "react";
import { Button as Ae } from "./button.js";
import { u as Ye } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as et } from "./segmented-control.js";
import { IconSquare as tt, IconRotate as nt, IconPlayerPlay as st, IconBolt as at, IconTool as rt, IconFilePencil as ot, IconFileText as lt, IconWorld as ct, IconSearch as it, IconChevronDown as dt, IconCheck as ut, IconAlertCircle as ht, IconCopy as pt } from "@tabler/icons-react";
import { S as mt, T as gt } from "./chunks/spring-COn8k6aB.js";
import { S as ft } from "./chunks/swap-BgkkopKK.js";
const _t = () => /* @__PURE__ */ n(st, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), bt = () => /* @__PURE__ */ n(tt, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), Re = () => /* @__PURE__ */ n(nt, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), yt = ({ className: e }) => /* @__PURE__ */ n(dt, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", className: e, "aria-hidden": "true" }), kt = () => /* @__PURE__ */ n(at, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), xt = () => /* @__PURE__ */ n(pt, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), wt = () => /* @__PURE__ */ n(ut, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), Nt = () => /* @__PURE__ */ n(ht, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), $t = {
  search: it,
  fetch: ct,
  read: lt,
  write: ot,
  tool: rt
}, vt = (e) => {
  const t = e.toLowerCase();
  return t.includes("search") ? "search" : t.includes("fetch") || t.includes("browse") || t.includes("page") ? "fetch" : t.includes("read") ? "read" : t.includes("write") || t.includes("edit") ? "write" : "tool";
}, Ce = ({ tool: e }) => {
  const t = $t[vt(e)];
  return /* @__PURE__ */ n(t, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" });
}, It = "_root_1de1b_1", Tt = "_srOnly_1de1b_32", Mt = "_tabular_1de1b_42", St = "_header_1de1b_48", At = "_goal_1de1b_58", Rt = "_toolbar_1de1b_66", Ct = "_limit_1de1b_74", Dt = "_limitLabel_1de1b_81", Bt = "_run_1de1b_86", Et = "_laneButton_1de1b_90", Lt = "_flow_1de1b_96", Wt = "_swapBox_1de1b_106", Ot = "_node_1de1b_118", Ft = "_nodeRow_1de1b_124", zt = "_nodeMark_1de1b_132", Pt = "_laneMark_1de1b_148", Ht = "_nodeName_1de1b_152", qt = "_nodeRole_1de1b_160", Vt = "_nodeStatus_1de1b_166", Qt = "_statusInner_1de1b_176", Kt = "_nodeTime_1de1b_183", Gt = "_activityIcon_1de1b_189", jt = "_logIcon_1de1b_198", Ut = "_nodeBody_1de1b_204", Zt = "_hint_1de1b_209", Jt = "_hintInner_1de1b_214", Xt = "_plan_1de1b_218", Yt = "_planItem_1de1b_226", en = "_planInner_1de1b_230", tn = "_planDot_1de1b_239", nn = "_planText_1de1b_247", sn = "_chunk_1de1b_252", an = "_lanes_1de1b_264", rn = "_lane_1de1b_90", on = "_laneHead_1de1b_334", ln = "_laneModel_1de1b_358", cn = "_laneTime_1de1b_366", dn = "_laneMetrics_1de1b_383", un = "_laneTitle_1de1b_387", hn = "_laneTitleText_1de1b_407", pn = "_activity_1de1b_189", mn = "_activityLabel_1de1b_424", gn = "_output_1de1b_432", fn = "_clip_1de1b_448", _n = "_ticker_1de1b_455", bn = "_tickerText_1de1b_466", yn = "_laneFoot_1de1b_482", kn = "_dot_1de1b_504", xn = "_chevron_1de1b_512", wn = "_collapse_1de1b_524", Nn = "_transcript_1de1b_529", $n = "_logEmpty_1de1b_535", vn = "_log_1de1b_198", In = "_logRow_1de1b_550", Tn = "_logMain_1de1b_567", Mn = "_logTitle_1de1b_572", Sn = "_logTarget_1de1b_578", An = "_logDetail_1de1b_582", Rn = "_logTime_1de1b_591", Cn = "_totalsWrap_1de1b_597", Dn = "_summaryBox_1de1b_601", Bn = "_summaryText_1de1b_605", En = "_totals_1de1b_597", Ln = "_stats_1de1b_634", Wn = "_speedRow_1de1b_657", On = "_speed_1de1b_657", Fn = "_copy_1de1b_678", zn = "_wires_1de1b_693", Pn = "_trunk_1de1b_702", Hn = "_branch_1de1b_708", qn = "_port_1de1b_721", Vn = "_pulse_1de1b_735", Qn = "_gIdle_1de1b_743", Kn = "_gTrack_1de1b_749", Gn = "_gArc_1de1b_755", jn = "_spin_1de1b_762", Un = "_gDone_1de1b_773", Zn = "_gError_1de1b_777", Jn = "_gInk_1de1b_781", Xn = "_gInkDot_1de1b_789", Yn = "_gQueued_1de1b_793", es = "_gHands_1de1b_800", ts = "_gStop_1de1b_808", ns = "_shimmer_1de1b_814", ss = "_shimmerStage_1de1b_820", as = "_shimmerLabel_1de1b_829", a = {
  root: It,
  srOnly: Tt,
  tabular: Mt,
  header: St,
  goal: At,
  toolbar: Rt,
  limit: Ct,
  limitLabel: Dt,
  run: Bt,
  laneButton: Et,
  flow: Lt,
  swapBox: Wt,
  node: Ot,
  nodeRow: Ft,
  nodeMark: zt,
  laneMark: Pt,
  nodeName: Ht,
  nodeRole: qt,
  nodeStatus: Vt,
  statusInner: Qt,
  nodeTime: Kt,
  activityIcon: Gt,
  logIcon: jt,
  nodeBody: Ut,
  hint: Zt,
  hintInner: Jt,
  plan: Xt,
  planItem: Yt,
  planInner: en,
  planDot: tn,
  planText: nn,
  chunk: sn,
  lanes: an,
  lane: rn,
  laneHead: on,
  laneModel: ln,
  laneTime: cn,
  laneMetrics: dn,
  laneTitle: un,
  laneTitleText: hn,
  activity: pn,
  activityLabel: mn,
  output: gn,
  clip: fn,
  ticker: _n,
  tickerText: bn,
  laneFoot: yn,
  dot: kn,
  chevron: xn,
  collapse: wn,
  transcript: Nn,
  logEmpty: $n,
  log: vn,
  logRow: In,
  logMain: Tn,
  logTitle: Mn,
  logTarget: Sn,
  logDetail: An,
  logTime: Rn,
  totalsWrap: Cn,
  summaryBox: Dn,
  summaryText: Bn,
  totals: En,
  stats: Ln,
  speedRow: Wn,
  speed: On,
  copy: Fn,
  wires: zn,
  trunk: Pn,
  branch: Hn,
  port: qn,
  pulse: Vn,
  gIdle: Qn,
  gTrack: Kn,
  gArc: Gn,
  spin: jn,
  gDone: Un,
  gError: Zn,
  gInk: Jn,
  gInkDot: Xn,
  gQueued: Yn,
  gHands: es,
  gStop: ts,
  shimmer: ns,
  shimmerStage: ss,
  shimmerLabel: as
}, rs = { idle: "Copy summary", copied: "Copied", failed: "Failed" };
function os({ text: e }) {
  const [t, r] = A("idle"), s = y(0);
  ie(() => () => clearTimeout(s.current), []);
  const o = async () => {
    clearTimeout(s.current);
    try {
      await navigator.clipboard.writeText(e), r("copied");
    } catch {
      r("failed");
    }
    s.current = window.setTimeout(() => r("idle"), 1600);
  };
  return /* @__PURE__ */ u(P, { children: [
    /* @__PURE__ */ u(Ae, { type: "button", variant: "ghost", size: "sm", className: a.copy, "aria-label": "Copy summary", "data-copy-state": t, onClick: o, children: [
      t === "copied" ? /* @__PURE__ */ n(wt, {}) : t === "failed" ? /* @__PURE__ */ n(Nt, {}) : /* @__PURE__ */ n(xt, {}),
      rs[t]
    ] }),
    /* @__PURE__ */ n("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: t === "copied" ? "Summary copied" : t === "failed" ? "Copy failed" : "" })
  ] });
}
const ls = (e) => ({
  worker: e,
  subtask: null,
  phase: "waiting",
  dispatchedAt: null,
  endedAt: null,
  reached: !1,
  tool: null,
  attempt: 1,
  toolCalls: 0,
  log: [],
  line: null,
  error: null,
  result: null,
  tokens: 0,
  cost: 0
}), De = (e) => ({
  run: 0,
  status: "idle",
  startedAt: null,
  endedAt: null,
  plan: [],
  dispatching: !1,
  lanes: e.map(ls),
  leadTokens: 0,
  leadCost: 0,
  summary: "",
  firstDispatchAt: null,
  lastReturnAt: null,
  nextKey: 1,
  announcement: ""
}), cs = ["starting", "working", "error"], Be = ["done", "failed"], Ee = (e) => cs.includes(e.phase), F = (e, t, r = {}) => {
  let s = e.length - 1;
  for (; s >= 0 && !(e[s].kind === "tool" && e[s].end === null); ) s--;
  return s < 0 ? e : e.map((o, c) => c === s && o.kind === "tool" ? { ...o, end: t, ...r } : o);
}, te = (e) => `${(Math.max(0, e) / 1e3).toFixed(1)}s`, se = (e) => {
  const t = e.lanes.reduce((l, d) => l + d.tokens, e.leadTokens), r = e.lanes.reduce((l, d) => l + d.cost, e.leadCost), s = e.startedAt !== null && e.endedAt !== null ? e.endedAt - e.startedAt : 0, o = e.lanes.reduce((l, d) => l + (d.dispatchedAt !== null && d.endedAt !== null ? d.endedAt - d.dispatchedAt : 0), 0), c = e.firstDispatchAt !== null && e.lastReturnAt !== null ? e.lastReturnAt - e.firstDispatchAt : 0, i = s - c + o;
  return { tokens: t, cost: r, wallMs: s, sequentialMs: i, speedup: s > 0 ? i / s : 1 };
}, Le = (e) => {
  const { speedup: t } = se(e);
  return t < 1.05 ? "About the same as running in sequence" : `${t.toFixed(1)}x faster than running in sequence`;
};
function D(e, t, r) {
  const s = e.lanes.findIndex((c) => c.subtask?.id === t);
  if (s < 0) return e;
  const o = e.lanes.slice();
  return o[s] = r(o[s]), { ...e, lanes: o };
}
const Z = (e, t) => e.lanes.find((r) => r.subtask?.id === t);
function ve(e, t) {
  return e.lanes.some((s) => s.subtask && !Be.includes(s.phase)) ? e : { ...e, status: "merging", lastReturnAt: t };
}
function is(e, t, r) {
  switch (t.type) {
    case "plan": {
      if (e.lanes.some((i) => i.subtask?.id === t.subtask.id)) return e;
      const s = e.lanes.findIndex((i) => !i.subtask && i.worker.id === t.subtask.workerId), o = s >= 0 ? s : e.lanes.findIndex((i) => !i.subtask);
      if (o < 0) return e;
      const c = e.lanes.slice();
      return c[o] = { ...c[o], subtask: t.subtask, phase: "planned" }, { ...e, lanes: c, plan: [...e.plan, t.subtask] };
    }
    case "dispatch": {
      const s = !e.dispatching;
      return {
        ...D(e, t.subtaskId, (c) => ({ ...c, phase: "starting", dispatchedAt: r })),
        status: "running",
        dispatching: !0,
        firstDispatchAt: e.firstDispatchAt ?? r,
        announcement: s ? `Plan ready. Dispatching ${e.plan.length} subtasks.` : e.announcement
      };
    }
    case "tool":
      return D(e, t.subtaskId, (s) => ({
        ...s,
        phase: "working",
        reached: !0,
        tool: { name: t.tool, target: t.target, attempt: s.attempt },
        attempt: 1,
        toolCalls: s.toolCalls + 1,
        log: [...F(s.log, r), { kind: "tool", tool: t.tool, target: t.target, start: r, end: null, failed: !1 }]
      }));
    case "toolResult":
      return D(e, t.subtaskId, (s) => ({ ...s, log: F(s.log, r, { detail: t.detail }) }));
    case "output": {
      const s = e.nextKey;
      return { ...D(e, t.subtaskId, (c) => ({
        ...c,
        line: t.newLine || !c.line ? { key: s, text: t.delta } : { key: c.line.key, text: c.line.text + t.delta }
      })), nextKey: s + 1 };
    }
    case "usage":
      return t.subtaskId ? D(e, t.subtaskId, (s) => ({ ...s, tokens: s.tokens + t.tokens, cost: s.cost + t.cost })) : { ...e, leadTokens: e.leadTokens + t.tokens, leadCost: e.leadCost + t.cost };
    case "error": {
      const s = Z(e, t.subtaskId), o = D(e, t.subtaskId, (i) => ({
        ...i,
        phase: "error",
        error: { message: t.message, retryAt: t.retryInMs !== void 0 ? r + t.retryInMs : null },
        log: F(i.log, r, { detail: t.message, failed: !0 })
      })), c = t.retryInMs !== void 0 ? " Retrying." : "";
      return { ...o, announcement: s ? `${s.worker.name} hit an error: ${t.message}.${c}` : e.announcement };
    }
    case "retry": {
      const s = Z(e, t.subtaskId), o = e.nextKey;
      return { ...D(e, t.subtaskId, (i) => {
        const l = i.log.filter((d) => d.kind === "retry").length + 2;
        return {
          ...i,
          phase: "working",
          error: null,
          attempt: l,
          line: i.line ? { key: o, text: i.line.text } : null,
          log: [...i.log, { kind: "retry", attempt: l }]
        };
      }), nextKey: o + 1, announcement: s ? `${s.worker.name} is retrying` : e.announcement };
    }
    case "result": {
      const s = D(e, t.subtaskId, (i) => ({
        ...i,
        phase: "done",
        endedAt: r,
        tool: null,
        error: null,
        result: t.text,
        log: [...F(i.log, r), { kind: "result", text: t.text }]
      })), o = Z(e, t.subtaskId), c = s.lanes.filter((i) => i.phase === "done").length;
      return ve({ ...s, announcement: o ? `${o.worker.name} returned. ${c} of ${s.plan.length} done.` : e.announcement }, r);
    }
    case "fail": {
      const s = Z(e, t.subtaskId), o = D(e, t.subtaskId, (c) => ({
        ...c,
        phase: "failed",
        endedAt: r,
        tool: null,
        error: { message: t.message, retryAt: null },
        log: [...F(c.log, r, { failed: !0 }), { kind: "fail", message: t.message }]
      }));
      return ve({ ...o, announcement: s ? `${s.worker.name} gave up: ${t.message}.` : e.announcement }, r);
    }
    case "summary": {
      const s = e.status !== "summarizing";
      return {
        ...e,
        status: "summarizing",
        lastReturnAt: e.lastReturnAt ?? r,
        summary: e.summary + t.delta,
        announcement: s ? "Every subagent returned. Writing the summary." : e.announcement
      };
    }
    case "done": {
      const s = { ...e, status: "done", endedAt: r, lastReturnAt: e.lastReturnAt ?? r };
      return { ...s, announcement: `Done in ${te(se(s).wallMs)}, ${Le(s)}.` };
    }
  }
}
function ds(e, t) {
  switch (t.type) {
    case "start":
      return {
        ...De(t.workers),
        run: e.run + 1,
        status: "planning",
        startedAt: t.at,
        announcement: "Planning."
      };
    case "event":
      return e.status === "idle" || e.status === "done" || e.status === "stopped" ? e : is(e, t.event, t.at);
    case "stop": {
      if (e.status === "idle" || e.status === "done" || e.status === "stopped") return e;
      const r = e.lanes.map((s) => !s.subtask || Be.includes(s.phase) || s.phase === "waiting" ? s : { ...s, phase: "stopped", endedAt: s.dispatchedAt !== null ? t.at : null, tool: null, log: F(s.log, t.at) });
      return { ...e, lanes: r, status: "stopped", endedAt: t.at, announcement: "Stopped" };
    }
  }
}
function We(e, t, r) {
  return t.phase !== "planned" || !e.dispatching || e.status !== "running" || e.lanes.filter(Ee).length < r ? null : e.plan.filter((c) => e.lanes.some((i) => i.subtask?.id === c.id && i.phase === "planned")).findIndex((c) => c.id === t.subtask?.id) + 1;
}
const us = (e) => {
  if (e === 1) return "next";
  const t = e % 100, r = t >= 11 && t <= 13 ? "th" : ["th", "st", "nd", "rd"][e % 10] ?? "th";
  return `${e}${r}`;
}, Oe = (e) => e < 1e3 ? String(Math.round(e)) : `${(e / 1e3).toFixed(1)}k`, hs = (e) => `$${e.toFixed(3)}`, ps = (e) => `$${e.toFixed(2)}`;
function ms(e) {
  const t = se(e);
  return {
    summary: e.summary,
    ...t,
    lanes: e.lanes.flatMap(
      (r) => r.subtask ? [
        {
          subtask: r.subtask,
          worker: r.worker,
          status: r.phase === "done" ? "returned" : r.phase === "failed" ? "failed" : "stopped",
          text: r.result ?? r.error?.message ?? r.line?.text ?? "",
          tokens: r.tokens,
          cost: r.cost,
          ms: r.dispatchedAt !== null && r.endedAt !== null ? r.endedAt - r.dispatchedAt : 0
        }
      ] : []
    )
  };
}
const gs = 25, Fe = Ze(!1), O = () => Je(Fe), pe = "cubic-bezier(0.22, 1, 0.36, 1)", de = "cubic-bezier(0.16, 1, 0.3, 1)", J = /* @__PURE__ */ new Set();
let X = 0;
function ze(e) {
  return J.add(e), e(performance.now()), X || (X = window.setInterval(() => J.forEach((t) => t(performance.now())), 50)), () => {
    J.delete(e), J.size || (clearInterval(X), X = 0);
  };
}
function z({ id: e, className: t, attrs: r, as: s = "span", children: o }) {
  return /* @__PURE__ */ n(
    ft,
    {
      swapKey: e,
      as: s,
      reduced: O(),
      className: a.swapBox,
      itemClassName: t,
      itemProps: r,
      onEnter: (c) => {
        c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: de, fill: "backwards" }), c.animate([{ transform: "translateY(2px)" }, { transform: "none" }], { duration: 160, easing: de, fill: "backwards" });
      },
      onExit: (c) => {
        for (const i of c.getAnimations()) i.cancel();
        c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: pe, fill: "both" });
      },
      children: o
    }
  );
}
function ne({
  open: e,
  appear: t = !1,
  delay: r = 0,
  unmountClosed: s = !1,
  as: o = "div",
  className: c,
  id: i,
  style: l,
  children: d
}) {
  const b = O(), f = y(null), x = y(null), h = y(!0), _ = y(() => {
  }), [w, $] = A(e || !s);
  e && !w && $(!0);
  const N = y(null), p = y(null);
  return M(() => {
    const m = f.current;
    if (!m) return;
    const k = h.current;
    if (h.current = !1, p.current === e) return;
    p.current = e;
    const I = () => {
      m.style.height = e ? "auto" : "0px", m.style.opacity = e ? "1" : "0", !e && s && $(!1);
    };
    if (N.current?.cancel(), k && !(t && e) || b) {
      x.current?.t.stop(), I();
      return;
    }
    const R = k ? 0 : m.getBoundingClientRect().height;
    m.style.height = "auto";
    const B = e ? m.scrollHeight : 0;
    if (m.style.height = `${R}px`, !x.current) {
      const W = new mt(R, { omega: gs, eps: 0.3 }), K = new gt((H) => (W.step(H), f.current && (f.current.style.height = `${W.x}px`), W.resting ? (_.current(), !1) : !0));
      x.current = { s: W, t: K };
    }
    const { s: L, t: V } = x.current;
    k && L.snap(R), L.target = B, _.current = I;
    const Q = k ? 0 : Number(getComputedStyle(m).opacity);
    m.style.opacity = e ? "1" : "0", N.current = m.animate([{ opacity: Q }, { opacity: e ? 1 : 0 }], {
      duration: e ? 150 : 100,
      delay: e ? r : 0,
      easing: e ? de : pe,
      fill: "backwards"
    }), V.kick();
  }, [e, b]), M(
    () => () => {
      x.current?.t.stop(), p.current = null;
    },
    []
  ), w ? /* @__PURE__ */ n(
    o,
    {
      ref: (m) => {
        f.current = m;
      },
      id: i,
      className: c,
      style: { overflow: "hidden", ...l },
      inert: !e || void 0,
      children: d
    }
  ) : null;
}
const Ie = [4, 3, 5, 4, 6, 4], fs = 31;
function me(e) {
  const t = e.match(/\S+\s*/g) ?? [], r = [];
  for (let s = 0, o = 0; o < t.length; s++) {
    const c = Ie[s % Ie.length];
    r.push(t.slice(o, o + c).join("")), o += c;
  }
  return r;
}
function ge(e, t) {
  const r = O(), s = !t || r, [o, c] = A(s ? e : Math.min(1, e)), i = s ? e : o;
  return M(() => {
    if (s || o >= e) return;
    const l = setTimeout(() => c((d) => Math.min(e, d + 1)), fs);
    return () => clearTimeout(l);
  }, [s, o, e]), Math.min(e, s ? i : o);
}
function _s({ text: e, streaming: t }) {
  const r = he(() => me(e), [e]), s = ge(r.length, t);
  return /* @__PURE__ */ n(P, { children: r.slice(0, s).map((o, c) => /* @__PURE__ */ n("span", { className: a.chunk, children: o }, c)) });
}
function Te({ text: e, streaming: t, settled: r }) {
  const s = O(), o = he(() => me(e), [e]), c = ge(o.length, t && !r), i = y(null), l = y(null), [d, b] = A(0), [f, x] = A(!0);
  return M(() => {
    const h = l.current, _ = i.current;
    if (!h || !_ || r) return;
    const w = Math.max(0, Math.ceil(h.scrollWidth - _.clientWidth));
    w !== d && (x(s), b(w));
  }, [c, r, d, s]), /* @__PURE__ */ n("span", { ref: i, className: a.ticker, "data-settled": r || void 0, "data-shifted": !r && d > 0 ? "" : void 0, children: /* @__PURE__ */ n(
    "span",
    {
      ref: l,
      className: a.tickerText,
      "data-still": f || void 0,
      style: !r && d > 0 ? { transform: `translateX(-${d}px)` } : void 0,
      onTransitionEnd: () => x(!0),
      children: o.slice(0, c).map((h, _) => /* @__PURE__ */ n("span", { children: h }, _))
    }
  ) });
}
const q = (e, t) => {
  e.textContent !== t && (e.textContent = t);
};
function Me({ value: e, format: t, className: r }) {
  const s = O(), o = y(null), c = y({ shown: e, target: e, raf: 0, last: 0 }), i = y(t);
  return i.current = t, M(() => {
    const l = c.current, d = o.current;
    if (!d) return;
    if (l.target = e, s || l.shown === e || e < l.shown) {
      cancelAnimationFrame(l.raf), l.raf = 0, l.shown = e, q(d, i.current(e));
      return;
    }
    if (l.raf) return;
    l.last = performance.now();
    const b = (f) => {
      const x = Math.max(0, f - l.last);
      l.last = f, l.shown += (l.target - l.shown) * (1 - Math.exp(-x / 75)), Math.abs(l.target - l.shown) <= Math.max(Math.abs(l.target) * 2e-4, 1e-7) && (l.shown = l.target), q(d, i.current(l.shown)), l.raf = l.shown === l.target ? 0 : requestAnimationFrame(b);
    };
    l.raf = requestAnimationFrame(b);
  }, [e, s]), M(() => {
    o.current && q(o.current, i.current(c.current.shown));
    const l = c.current;
    return () => cancelAnimationFrame(l.raf);
  }, []), /* @__PURE__ */ n("span", { ref: o, className: r });
}
function fe({ from: e, to: t, className: r }) {
  const s = y(null);
  return M(() => {
    const o = s.current;
    if (!o) return;
    const c = (i) => {
      q(o, te(e === null ? 0 : (t ?? i) - e));
    };
    return e === null || t !== null ? c(performance.now()) : ze(c);
  }, [e, t]), /* @__PURE__ */ n("span", { ref: s, className: r });
}
function bs({ at: e, className: t }) {
  const r = y(null);
  return M(() => {
    const s = r.current;
    if (s)
      return ze((o) => {
        q(s, `${Math.max(1, Math.ceil((e - o) / 1e3))}s`);
      });
  }, [e]), /* @__PURE__ */ n("span", { ref: r, className: t });
}
function Pe({ children: e }) {
  return O() ? /* @__PURE__ */ n(P, { children: e }) : /* @__PURE__ */ n("span", { className: a.shimmer, "data-state": "active", "aria-busy": "true", children: /* @__PURE__ */ n("span", { className: a.shimmerStage, children: /* @__PURE__ */ n("span", { className: a.shimmerLabel, children: e }) }) });
}
function ys() {
  const e = O(), t = y(null);
  return M(() => {
    if (e) return;
    const r = t.current?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 260, delay: 60, easing: pe, fill: "backwards" });
    return () => r?.cancel();
  }, []), /* @__PURE__ */ n("path", { ref: t, d: "M5 8.25 7.1 10.3 11 6", className: a.gInk, pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" });
}
function ee({ kind: e }) {
  switch (e) {
    case "idle":
      return /* @__PURE__ */ n("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: a.gIdle }) });
    case "spin":
      return /* @__PURE__ */ u("svg", { viewBox: "0 0 16 16", className: a.spin, "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: a.gTrack }),
        /* @__PURE__ */ n("path", { d: "M8 1.75a6.25 6.25 0 0 1 6.25 6.25", className: a.gArc })
      ] });
    case "done":
      return /* @__PURE__ */ u("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "7", className: a.gDone }),
        /* @__PURE__ */ n(ys, {})
      ] });
    case "error":
      return /* @__PURE__ */ u("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "7", className: a.gError }),
        /* @__PURE__ */ n("path", { d: "M8 4.9v3.6", className: a.gInk }),
        /* @__PURE__ */ n("circle", { cx: "8", cy: "11.1", r: ".95", className: a.gInkDot })
      ] });
    case "queued":
      return /* @__PURE__ */ u("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: a.gQueued }),
        /* @__PURE__ */ n("path", { d: "M8 5v3.2l2 1.3", className: a.gHands })
      ] });
    case "stop":
      return /* @__PURE__ */ u("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: a.gIdle }),
        /* @__PURE__ */ n("rect", { x: "5.6", y: "5.6", width: "4.8", height: "4.8", rx: "1", className: a.gStop })
      ] });
  }
}
const T = 8, Y = 18, ks = 460;
function xs(e, t, r, s) {
  if (!s.length) return null;
  const o = e.getBoundingClientRect(), c = (m) => {
    const k = m.getBoundingClientRect();
    return { left: k.left - o.left, top: k.top - o.top, right: k.right - o.left, bottom: k.bottom - o.top, width: k.width };
  }, i = c(t), l = Math.floor(i.left + i.width / 2) + 0.5, d = i.bottom + 6, b = c(r).top - 6, f = s.map(c);
  if (!(getComputedStyle(e).getPropertyValue("--ao-layout").trim() === "wide"))
    return {
      width: o.width,
      height: o.height,
      trunk: `M${l} ${d}V${b}`,
      lanes: f.map((m) => {
        const k = m.top + 21.5;
        return {
          top: `M${l} ${k}H${m.left}`,
          bottom: null,
          ports: [[m.left + 0.5, k]],
          down: `M${l} ${d}V${k}H${m.left}`,
          up: `M${m.left} ${k}H${l}V${b}`
        };
      })
    };
  const h = Math.min(...f.map((m) => m.top)) - 19.5, _ = Math.max(...f.map((m) => m.bottom)) + 20.5, w = f.map((m) => Math.floor(m.left + m.width / 2) + 0.5), $ = w[w.length - 1], N = `M${l} ${d}V${h - T}Q${l} ${h} ${l + T} ${h}`, p = `H${l + T}Q${l} ${_} ${l} ${_ + T}V${b}`;
  return {
    width: o.width,
    height: o.height,
    trunk: `${N}H${$ - T}M${$ - T} ${_}${p}`,
    lanes: f.map((m, k) => {
      const I = w[k], R = k === w.length - 1, B = R ? `H${I - T}Q${I} ${h} ${I} ${h + T}V${m.top}` : `H${I}V${m.top}`, L = R ? `V${_ - T}Q${I} ${_} ${I - T} ${_}` : `V${_}`;
      return {
        top: R ? `M${I - T} ${h}Q${I} ${h} ${I} ${h + T}V${m.top}` : `M${I} ${h}V${m.top}`,
        bottom: `M${I} ${m.bottom}${L}`,
        ports: [
          [I, m.top + 0.5],
          [I, m.bottom - 0.5]
        ],
        down: `${N}${B}`,
        up: `M${I} ${m.bottom}${L}${p}`
      };
    })
  };
}
function ws({
  mark: e,
  summary: t,
  lanes: r,
  colors: s,
  on: o,
  handle: c,
  reduced: i
}) {
  const l = y(null), [d, b] = A(null), f = y(null), x = y("");
  return M(() => {
    const h = l.current?.parentElement;
    if (!h) return;
    const _ = () => {
      const $ = (r.current ?? []).filter((m) => !!m);
      if (!e.current || !t.current) return;
      const N = xs(h, e.current, t.current, $), p = JSON.stringify(N);
      p !== x.current && (x.current = p, f.current = N, b(N));
    };
    _();
    const w = new ResizeObserver(_);
    w.observe(h);
    for (const $ of r.current ?? []) $ && w.observe($);
    return e.current && w.observe(e.current), t.current && w.observe(t.current), () => w.disconnect();
  }, [e, t, r, s.length]), M(() => {
    c.current = {
      pulse(h, _) {
        const w = f.current, $ = l.current;
        if (i || !w || !$ || !w.lanes[h]) return;
        const N = document.createElementNS("http://www.w3.org/2000/svg", "path");
        N.setAttribute("d", _ === "down" ? w.lanes[h].down : w.lanes[h].up), N.setAttribute("class", a.pulse), $.appendChild(N);
        const p = N.getTotalLength();
        N.style.stroke = s[h], N.style.strokeDasharray = `${Y}, ${p + Y}`, N.style.strokeDashoffset = String(Y);
        const m = N.animate([{ strokeDashoffset: Y }, { strokeDashoffset: -p }], {
          duration: ks,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "forwards"
        }), k = () => N.remove();
        m.onfinish = k, m.oncancel = k;
      }
    };
  }), /* @__PURE__ */ n(
    "svg",
    {
      ref: l,
      className: a.wires,
      width: d?.width ?? 0,
      height: d?.height ?? 0,
      viewBox: d ? `0 0 ${d.width} ${d.height}` : void 0,
      "aria-hidden": "true",
      "data-ao-wires": "",
      children: d && /* @__PURE__ */ u(P, { children: [
        /* @__PURE__ */ n("path", { d: d.trunk, className: a.trunk }),
        d.lanes.map((h, _) => /* @__PURE__ */ u("g", { style: { "--wire": s[_] }, children: [
          /* @__PURE__ */ n("path", { d: h.top, className: a.branch, "data-on": o[_]?.top || void 0 }),
          h.bottom && /* @__PURE__ */ n("path", { d: h.bottom, className: a.branch, "data-on": o[_]?.bottom || void 0 })
        ] }, _)),
        d.lanes.map((h, _) => /* @__PURE__ */ n("g", { style: { "--wire": s[_] }, children: h.ports.map(([w, $], N) => /* @__PURE__ */ n("circle", { cx: w, cy: $, r: 3.5, className: a.port, "data-on": (N === 0 ? o[_]?.top : o[_]?.bottom) || void 0 }, N)) }, _))
      ] })
    }
  );
}
const Ns = 4, _e = (e) => `var(--pui-series-${e % Ns + 1})`;
function ue({ status: e, tool: t, children: r }) {
  return /* @__PURE__ */ u(P, { children: [
    /* @__PURE__ */ n("span", { className: a.activityIcon, children: e.glyph === "tool" ? /* @__PURE__ */ n(Ce, { tool: t ?? "" }) : /* @__PURE__ */ n(ee, { kind: e.glyph }) }),
    r ?? (e.shimmer ? /* @__PURE__ */ n(Pe, { children: e.text }) : /* @__PURE__ */ n("span", { children: e.text }))
  ] });
}
function $s(e, t) {
  switch (e.status) {
    case "idle":
      return { glyph: "idle", text: "Ready" };
    case "planning":
      return { glyph: "spin", text: "Planning", shimmer: !0 };
    case "running": {
      const r = e.lanes.filter(Ee).length, s = e.lanes.filter((o) => We(e, o, t) !== null).length;
      return { glyph: "spin", text: s ? `${r} working, ${s} queued` : `${r} working` };
    }
    case "merging":
      return { glyph: "spin", text: "Merging results" };
    case "summarizing":
      return { glyph: "spin", text: "Writing summary", shimmer: !0 };
    case "done":
      return { glyph: "done", text: "Done" };
    case "stopped":
      return { glyph: "stop", text: "Stopped" };
  }
}
function vs(e, t) {
  const r = e.dispatching ? e.plan.length : t, s = e.lanes.filter((o) => o.phase === "done").length;
  return e.status === "summarizing" ? { glyph: "spin", text: `Merging ${s} results` } : e.status === "done" ? { glyph: "done", text: `Merged ${s} results` } : e.status === "stopped" ? { glyph: "stop", text: `${s} of ${r} returned` } : e.dispatching ? { glyph: "idle", text: `${s} of ${r} returned` } : { glyph: "idle", text: `Waits for ${r} results` };
}
function Is(e, t) {
  const r = e.tool;
  switch (e.phase) {
    case "waiting":
      return { key: "waiting", glyph: "idle", text: "Waiting for the plan", label: "Waiting for the plan" };
    case "planned":
      return t !== null ? { key: "queued", glyph: "queued", text: `Queued, ${us(t)} in line`, label: "Queued" } : { key: "planned", glyph: "idle", text: "Planned", label: "Planned" };
    case "starting":
      return { key: "starting", glyph: "spin", text: "Starting", shimmer: !0, label: "Starting" };
    case "working": {
      if (!r) return { key: "starting", glyph: "spin", text: "Starting", shimmer: !0, label: "Working" };
      const s = r.attempt > 1 ? `${r.name}, attempt ${r.attempt}` : r.name, o = r.target ? `${s} · ${r.target}` : s;
      return { key: `tool:${e.toolCalls}`, glyph: "tool", text: o, shimmer: !0, label: "Working" };
    }
    case "error":
      return { key: "error", glyph: "error", tone: "danger", text: "Failed", label: e.error?.retryAt != null ? "Failed, retrying" : "Failed" };
    case "done": {
      const s = e.toolCalls;
      return { key: "done", glyph: "done", tone: "success", text: `Returned after ${s} tool ${s === 1 ? "call" : "calls"}`, label: "Returned" };
    }
    case "failed":
      return { key: "failed", glyph: "error", tone: "danger", text: "Gave up", label: "Gave up" };
    case "stopped":
      return { key: "stopped", glyph: "stop", text: e.dispatchedAt === null ? "Not started" : "Stopped", label: "Stopped" };
  }
}
function Ts(e) {
  const t = (s) => /* @__PURE__ */ n("span", { className: a.clip, children: s });
  if (!e.subtask) return { key: "empty", tone: "muted", node: t(" ") };
  if ((e.phase === "error" || e.phase === "failed") && e.error) return { key: `error:${e.error.message}`, tone: "danger", node: t(e.error.message) };
  if (e.phase === "done" && e.result !== null) return { key: "result", node: /* @__PURE__ */ n(Te, { text: e.result, streaming: !1, settled: !0 }) };
  if (e.line) {
    const s = e.phase === "working" || e.phase === "starting";
    return { key: `line:${e.line.key}`, node: /* @__PURE__ */ n(Te, { text: e.line.text, streaming: s, settled: !s }) };
  }
  const r = e.subtask.instruction ?? e.subtask.title;
  return { key: `brief:${r}`, tone: "muted", node: t(r) };
}
function Ms({ row: e }) {
  switch (e.kind) {
    case "tool":
      return /* @__PURE__ */ u("li", { className: a.logRow, "data-tone": e.failed ? "danger" : void 0, children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: e.failed ? /* @__PURE__ */ n(ee, { kind: "error" }) : /* @__PURE__ */ n(Ce, { tool: e.tool }) }),
        /* @__PURE__ */ u("span", { className: a.logMain, children: [
          /* @__PURE__ */ u("span", { className: a.logTitle, children: [
            e.failed ? `${e.tool} failed` : e.tool,
            e.target && /* @__PURE__ */ u("span", { className: a.logTarget, children: [
              " ",
              e.target
            ] })
          ] }),
          e.detail && /* @__PURE__ */ n("span", { className: a.logDetail, children: e.detail })
        ] }),
        /* @__PURE__ */ n(fe, { from: e.start, to: e.end, className: `${a.tabular} ${a.logTime}` })
      ] });
    case "retry":
      return /* @__PURE__ */ u("li", { className: a.logRow, children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: /* @__PURE__ */ n(Re, {}) }),
        /* @__PURE__ */ u("span", { className: a.logMain, children: [
          /* @__PURE__ */ n("span", { className: a.logTitle, children: "Retried" }),
          /* @__PURE__ */ u("span", { className: a.logDetail, children: [
            "Attempt ",
            e.attempt
          ] })
        ] })
      ] });
    case "result":
      return /* @__PURE__ */ u("li", { className: a.logRow, "data-tone": "success", children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: /* @__PURE__ */ n(ee, { kind: "done" }) }),
        /* @__PURE__ */ u("span", { className: a.logMain, children: [
          /* @__PURE__ */ n("span", { className: a.logTitle, children: "Returned to the lead" }),
          /* @__PURE__ */ n("span", { className: a.logDetail, children: e.text })
        ] })
      ] });
    case "fail":
      return /* @__PURE__ */ u("li", { className: a.logRow, "data-tone": "danger", children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: /* @__PURE__ */ n(ee, { kind: "error" }) }),
        /* @__PURE__ */ u("span", { className: a.logMain, children: [
          /* @__PURE__ */ n("span", { className: a.logTitle, children: "Gave up" }),
          /* @__PURE__ */ n("span", { className: a.logDetail, children: e.message })
        ] })
      ] });
  }
}
function Ss({
  lane: e,
  index: t,
  place: r,
  open: s,
  onToggle: o,
  laneRef: c
}) {
  const i = Xe(), l = Is(e, r), d = Ts(e), b = e.subtask?.title ?? "Unassigned", f = e.dispatchedAt !== null;
  return /* @__PURE__ */ u("div", { ref: c, className: a.lane, "data-phase": r !== null ? "queued" : e.phase, style: { "--lane": _e(t) }, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: a.laneButton,
        "aria-expanded": s,
        "aria-controls": i,
        "aria-label": `${b}, ${e.worker.name}. ${l.label}. ${s ? "Hide" : "Show"} transcript`,
        onClick: o,
        children: [
          /* @__PURE__ */ u("span", { className: a.laneHead, children: [
            /* @__PURE__ */ n("span", { className: a.laneMark, "aria-hidden": "true", children: e.worker.mark }),
            /* @__PURE__ */ n("span", { className: a.laneModel, children: e.worker.name }),
            /* @__PURE__ */ n("span", { className: a.laneTime, "data-hidden": !f || void 0, children: /* @__PURE__ */ n(fe, { from: e.dispatchedAt, to: e.endedAt, className: a.tabular }) })
          ] }),
          /* @__PURE__ */ n("span", { className: a.laneTitle, "data-muted": !e.subtask || void 0, children: /* @__PURE__ */ n(z, { id: b, className: a.laneTitleText, children: b }) }),
          /* @__PURE__ */ n(z, { id: l.key, className: a.activity, attrs: { "data-tone": l.tone }, children: /* @__PURE__ */ n(ue, { status: l, tool: e.tool?.name, children: /* @__PURE__ */ n("span", { className: a.activityLabel, children: l.key === "error" && e.error?.retryAt != null ? /* @__PURE__ */ u(P, { children: [
            "Failed, retrying in ",
            /* @__PURE__ */ n(bs, { at: e.error.retryAt, className: a.tabular })
          ] }) : l.shimmer ? /* @__PURE__ */ n(Pe, { children: l.text }) : l.text }) }) }),
          /* @__PURE__ */ n(z, { id: d.key, className: a.output, attrs: { "data-tone": d.tone }, children: d.node }),
          /* @__PURE__ */ u("span", { className: a.laneFoot, children: [
            /* @__PURE__ */ u("span", { className: a.laneMetrics, "data-hidden": !f || void 0, children: [
              /* @__PURE__ */ u("span", { children: [
                /* @__PURE__ */ n(Me, { value: e.tokens, format: Oe, className: a.tabular }),
                " tokens"
              ] }),
              /* @__PURE__ */ n("span", { className: a.dot, "aria-hidden": "true" }),
              /* @__PURE__ */ n(Me, { value: e.cost, format: hs, className: a.tabular })
            ] }),
            /* @__PURE__ */ n(yt, { className: a.chevron })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ n(ne, { open: s, id: i, className: a.collapse, children: /* @__PURE__ */ n("div", { className: a.transcript, children: e.subtask ? e.log.length ? /* @__PURE__ */ n("ol", { className: a.log, children: e.log.map((x, h) => /* @__PURE__ */ n(Ms, { row: x }, h)) }) : /* @__PURE__ */ n("p", { className: a.logEmpty, children: "No tool calls yet." }) : /* @__PURE__ */ n("p", { className: a.logEmpty, children: "This lane has no subtask yet." }) }) })
  ] });
}
function As({ text: e }) {
  const t = he(() => {
    const l = e.split(`
`).filter((b) => b.trim()), d = [];
    for (const b of l) {
      const f = b.startsWith("- ");
      d.push({ list: f, chunks: me(f ? b.slice(2) : b) });
    }
    return d;
  }, [e]), r = t.reduce((l, d) => l + d.chunks.length, 0);
  let o = ge(r, !0);
  const c = t.map((l) => {
    const d = Math.max(0, Math.min(l.chunks.length, o));
    return o -= d, { ...l, chunks: l.chunks.slice(0, d) };
  }), i = [];
  for (let l = 0; l < c.length; l++) {
    const d = c[l];
    if (!d.chunks.length) continue;
    if (!d.list) {
      i.push(
        /* @__PURE__ */ n("p", { children: d.chunks.map((x, h) => /* @__PURE__ */ n("span", { className: a.chunk, children: x }, h)) }, l)
      );
      continue;
    }
    const b = [];
    let f = l;
    for (; f < c.length && c[f].list; f++)
      c[f].chunks.length && b.push(
        /* @__PURE__ */ n("li", { children: c[f].chunks.map((x, h) => /* @__PURE__ */ n("span", { className: a.chunk, children: x }, h)) }, f)
      );
    i.push(/* @__PURE__ */ n("ul", { children: b }, l)), l = f - 1;
  }
  return /* @__PURE__ */ n("div", { className: a.summaryText, children: i });
}
const Se = (e) => e.plan.map((t) => ({ subtask: t, lane: e.lanes.findIndex((r) => r.subtask?.id === t.id) }));
function Rs({ subtask: e, lane: t, open: r }) {
  return /* @__PURE__ */ n(ne, { open: r, appear: !0, unmountClosed: !0, as: "li", className: a.planItem, children: /* @__PURE__ */ u("span", { className: a.planInner, children: [
    /* @__PURE__ */ n("span", { className: a.planDot, "aria-hidden": "true", style: { "--lane": _e(Math.max(0, t)) } }),
    /* @__PURE__ */ n("span", { className: a.planText, children: /* @__PURE__ */ n(_s, { text: e.instruction ?? e.title, streaming: !0 }) })
  ] }) });
}
const Cs = (e) => e.split(`
`).map((t) => t.trim()).filter(Boolean).join(`
`);
function Hs({
  goal: e,
  workers: t,
  lead: r,
  run: s,
  plan: o,
  concurrency: c,
  defaultConcurrency: i,
  onConcurrencyChange: l,
  autoStart: d = !1,
  onComplete: b,
  className: f
}) {
  const x = Ye(), h = Math.max(1, Math.min(4, t.length)), [_, w] = A(() => Math.min(h, Math.max(1, i ?? h))), $ = Math.min(h, Math.max(1, c ?? _)), N = y($);
  N.current = $;
  const [p, m] = A(() => De(t)), k = y(p), [I, R] = A(() => t.map(() => !1)), [B, L] = A(null), V = y(null), Q = y(null), W = y(null), K = y([]), H = y(null), G = y(null), be = y(!1), ae = y({ goal: e, plan: o, workers: t, run: s, onComplete: b });
  ae.current = { goal: e, plan: o, workers: t, run: s, onComplete: b };
  const re = (g) => {
    k.current = ds(k.current, g), m(k.current);
  }, ye = (g) => k.current.lanes.findIndex((v) => v.subtask?.id === g), He = (g) => {
    re({ type: "event", at: performance.now(), event: g }), g.type === "dispatch" && H.current?.pulse(ye(g.subtaskId), "down"), g.type === "result" && H.current?.pulse(ye(g.subtaskId), "up"), g.type === "done" && ae.current.onComplete?.(ms(k.current));
  }, ke = async () => {
    G.current?.abort();
    const g = new AbortController();
    G.current = g, be.current = !0;
    const { goal: v, plan: S, workers: C, run: oe } = ae.current, le = k.current;
    L(le.plan.length ? { run: le.run, rows: Se(le) } : null), re({ type: "start", at: performance.now(), workers: C });
    try {
      const ce = oe({ goal: v, plan: S ?? [], workers: C, concurrency: () => N.current, signal: g.signal });
      for await (const Ue of ce) {
        if (g.signal.aborted) break;
        He(Ue);
      }
    } catch (ce) {
      g.signal.aborted || console.error(ce);
    }
  }, qe = () => {
    G.current?.abort(), re({ type: "stop", at: performance.now() });
  };
  ie(() => () => G.current?.abort(), []);
  const xe = y(x);
  xe.current = x, ie(() => {
    const g = V.current;
    if (!g || !d) return;
    const v = new IntersectionObserver((S) => {
      S.some((C) => C.isIntersecting) && (v.disconnect(), !be.current && !xe.current && !matchMedia("(prefers-reduced-motion: reduce)").matches && ke());
    });
    return v.observe(g), () => v.disconnect();
  }, [d]), M(() => {
    R((g) => g.length === t.length ? g : t.map((v, S) => g[S] ?? !1));
  }, [t.length]);
  const Ve = (g) => {
    c === void 0 && w(g), l?.(g);
  }, j = p.status === "planning" || p.status === "running" || p.status === "merging" || p.status === "summarizing", we = p.status === "done" || p.status === "stopped", Ne = $s(p, $), $e = vs(p, o?.length ?? t.length), [E, Qe] = A(null);
  p.status === "done" && E?.run !== p.run && Qe({ ...se(p), run: p.run, speed: Le(p), summary: Cs(p.summary) });
  const Ke = t.map((g, v) => _e(v)), Ge = p.lanes.map((g) => ({ top: g.reached, bottom: g.phase === "done" })), je = Se(p), U = p.summary ? "summary" : p.status === "stopped" ? "stopped" : "hint";
  return /* @__PURE__ */ n(Fe.Provider, { value: x, children: /* @__PURE__ */ u(
    "div",
    {
      ref: V,
      className: `${a.root}${f ? ` ${f}` : ""}`,
      "data-lanes": t.length,
      "data-stack": t.length > 4 || void 0,
      "data-ao-root": "",
      children: [
        /* @__PURE__ */ u("header", { className: a.header, children: [
          /* @__PURE__ */ n("h3", { className: a.goal, children: e }),
          /* @__PURE__ */ u("div", { className: a.toolbar, children: [
            /* @__PURE__ */ u("div", { className: a.limit, children: [
              /* @__PURE__ */ n("span", { className: a.limitLabel, "aria-hidden": "true", children: "Concurrency" }),
              /* @__PURE__ */ n(
                et,
                {
                  label: "Concurrency limit",
                  options: Array.from({ length: h }, (g, v) => ({ value: String(v + 1), label: String(v + 1) })),
                  value: String($),
                  onValueChange: (g) => Ve(Number(g))
                }
              )
            ] }),
            /* @__PURE__ */ u(Ae, { type: "button", variant: j ? "secondary" : "primary", className: a.run, onClick: j ? qe : () => {
              ke();
            }, children: [
              j ? /* @__PURE__ */ n(bt, {}) : we ? /* @__PURE__ */ n(Re, {}) : /* @__PURE__ */ n(_t, {}),
              j ? "Stop" : we ? "Run again" : "Run"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u("div", { className: a.flow, children: [
          /* @__PURE__ */ u("section", { className: a.node, "aria-label": "Lead agent", children: [
            /* @__PURE__ */ u("div", { className: a.nodeRow, children: [
              /* @__PURE__ */ n("span", { ref: Q, className: a.nodeMark, "aria-hidden": "true", children: r.mark }),
              /* @__PURE__ */ u("span", { className: a.nodeName, children: [
                r.name,
                /* @__PURE__ */ n("span", { className: a.nodeRole, children: "Lead" })
              ] }),
              /* @__PURE__ */ u("span", { className: a.nodeStatus, children: [
                /* @__PURE__ */ n(z, { id: Ne.text, className: a.statusInner, children: /* @__PURE__ */ n(ue, { status: Ne }) }),
                p.startedAt !== null && /* @__PURE__ */ n(fe, { from: p.startedAt, to: p.endedAt, className: `${a.tabular} ${a.nodeTime}` })
              ] })
            ] }),
            /* @__PURE__ */ u("div", { className: a.nodeBody, children: [
              /* @__PURE__ */ n(ne, { open: p.status === "idle", unmountClosed: !0, as: "p", className: a.hint, children: /* @__PURE__ */ u("span", { className: a.hintInner, children: [
                "Writes a plan, then splits it across ",
                t.length,
                " subagents."
              ] }) }),
              /* @__PURE__ */ n("ol", { className: a.plan, "aria-label": "Plan", children: [
                ...B && B.run !== p.run ? B.rows.map((g) => ({ ...g, run: B.run, open: !1 })) : [],
                ...je.map((g) => ({ ...g, run: p.run, open: !0 }))
              ].map(({ subtask: g, lane: v, run: S, open: C }) => /* @__PURE__ */ n(Rs, { subtask: g, lane: v, open: C }, `${S}:${g.id}`)) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: a.lanes, style: { "--count": t.length }, children: p.lanes.map((g, v) => /* @__PURE__ */ n(
            Ss,
            {
              lane: g,
              index: v,
              place: We(p, g, $),
              open: I[v] ?? !1,
              onToggle: () => R((S) => S.map((C, oe) => oe === v ? !C : C)),
              laneRef: (S) => {
                K.current[v] = S;
              }
            },
            g.worker.id
          )) }),
          /* @__PURE__ */ u("section", { ref: W, className: a.node, "aria-label": "Summary", children: [
            /* @__PURE__ */ u("div", { className: a.nodeRow, children: [
              /* @__PURE__ */ n("span", { className: a.nodeMark, "aria-hidden": "true", children: r.mark }),
              /* @__PURE__ */ n("span", { className: a.nodeName, children: "Summary" }),
              /* @__PURE__ */ n("span", { className: a.nodeStatus, children: /* @__PURE__ */ n(z, { id: $e.text, className: a.statusInner, children: /* @__PURE__ */ n(ue, { status: $e }) }) })
            ] }),
            /* @__PURE__ */ u("div", { className: a.nodeBody, children: [
              /* @__PURE__ */ n(z, { id: U, as: "div", className: U === "summary" ? a.summaryBox : a.hint, children: U === "summary" ? /* @__PURE__ */ n(As, { text: p.summary }) : U === "stopped" ? "Stopped before the lead could merge the results." : "The lead merges what the subagents return here." }),
              E && /* @__PURE__ */ n(ne, { open: p.status === "done", appear: !0, unmountClosed: !0, delay: 40, className: a.totalsWrap, children: /* @__PURE__ */ u("div", { className: a.totals, children: [
                /* @__PURE__ */ u("dl", { className: a.stats, children: [
                  /* @__PURE__ */ u("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Tokens" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: Oe(E.tokens) })
                  ] }),
                  /* @__PURE__ */ u("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Cost" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: ps(E.cost) })
                  ] }),
                  /* @__PURE__ */ u("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Wall time" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: te(E.wallMs) })
                  ] }),
                  /* @__PURE__ */ u("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "In sequence" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: te(E.sequentialMs) })
                  ] })
                ] }),
                /* @__PURE__ */ u("div", { className: a.speedRow, children: [
                  /* @__PURE__ */ u("span", { className: a.speed, children: [
                    /* @__PURE__ */ n(kt, {}),
                    E.speed
                  ] }),
                  /* @__PURE__ */ n(os, { text: E.summary })
                ] })
              ] }) })
            ] })
          ] }),
          /* @__PURE__ */ n(ws, { mark: Q, summary: W, lanes: K, colors: Ke, on: Ge, handle: H, reduced: x })
        ] }),
        /* @__PURE__ */ n("p", { className: a.srOnly, role: "status", "aria-live": "polite", "data-ao-live": "", children: p.announcement })
      ]
    }
  ) });
}
export {
  Hs as AgentOrchestrator
};
