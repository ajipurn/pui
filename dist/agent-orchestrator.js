import "./agent-orchestrator.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as i, Fragment as C } from "react/jsx-runtime";
/* empty css                               */
import { useState as A, useRef as y, useEffect as it, createContext as Zt, useContext as Jt, useLayoutEffect as I, useMemo as ht, useId as Xt } from "react";
import { Button as At } from "./button.js";
import { u as Yt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as te } from "./segmented-control.js";
import { S as ee, T as ne } from "./chunks/spring-D7E6BJgv.js";
import { S as se } from "./chunks/swap-HkFMuNJ0.js";
function P({ size: t = 14, children: e, className: r }) {
  return /* @__PURE__ */ n(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: t,
      height: t,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: r,
      "aria-hidden": "true",
      children: e
    }
  );
}
const ae = () => /* @__PURE__ */ n(P, { children: /* @__PURE__ */ n("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), re = () => /* @__PURE__ */ n(P, { children: /* @__PURE__ */ n("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), St = () => /* @__PURE__ */ i(P, { children: [
  /* @__PURE__ */ n("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ n("path", { d: "M3 3v5h5" })
] }), oe = ({ className: t }) => /* @__PURE__ */ n(P, { className: t, children: /* @__PURE__ */ n("path", { d: "m6 9 6 6 6-6" }) }), le = () => /* @__PURE__ */ n(P, { children: /* @__PURE__ */ n("path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }) }), ce = () => /* @__PURE__ */ i("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ n("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
  /* @__PURE__ */ n("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
] }), ie = () => /* @__PURE__ */ n("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ n("path", { d: "M20 6 9 17l-5-5" }) }), de = () => /* @__PURE__ */ i("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("path", { d: "M12 8v4" }),
  /* @__PURE__ */ n("path", { d: "M12 16h.01" })
] }), ue = {
  search: /* @__PURE__ */ i(C, { children: [
    /* @__PURE__ */ n("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ n("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  fetch: /* @__PURE__ */ i(C, { children: [
    /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ n("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
    /* @__PURE__ */ n("path", { d: "M2 12h20" })
  ] }),
  read: /* @__PURE__ */ i(C, { children: [
    /* @__PURE__ */ n("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ n("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ n("path", { d: "M10 9H8" }),
    /* @__PURE__ */ n("path", { d: "M16 13H8" }),
    /* @__PURE__ */ n("path", { d: "M16 17H8" })
  ] }),
  write: /* @__PURE__ */ i(C, { children: [
    /* @__PURE__ */ n("path", { d: "M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" }),
    /* @__PURE__ */ n("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ n("path", { d: "M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" })
  ] }),
  tool: /* @__PURE__ */ n("path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" })
}, he = (t) => {
  const e = t.toLowerCase();
  return e.includes("search") ? "search" : e.includes("fetch") || e.includes("browse") || e.includes("page") ? "fetch" : e.includes("read") ? "read" : e.includes("write") || e.includes("edit") ? "write" : "tool";
}, Ct = ({ tool: t }) => /* @__PURE__ */ n(P, { children: ue[he(t)] }), pe = "_root_1ghqw_1", me = "_srOnly_1ghqw_32", ge = "_tabular_1ghqw_42", fe = "_header_1ghqw_48", _e = "_goal_1ghqw_57", we = "_toolbar_1ghqw_65", ye = "_limit_1ghqw_73", ke = "_limitLabel_1ghqw_80", xe = "_run_1ghqw_85", be = "_laneButton_1ghqw_89", Ne = "_flow_1ghqw_95", $e = "_swapBox_1ghqw_105", ve = "_node_1ghqw_117", Me = "_nodeRow_1ghqw_123", qe = "_nodeMark_1ghqw_131", Ie = "_laneMark_1ghqw_147", Te = "_nodeName_1ghqw_151", Ae = "_nodeRole_1ghqw_159", Se = "_nodeStatus_1ghqw_165", Ce = "_statusInner_1ghqw_175", Re = "_nodeTime_1ghqw_182", Le = "_activityIcon_1ghqw_188", Be = "_logIcon_1ghqw_197", De = "_nodeBody_1ghqw_203", Ee = "_hint_1ghqw_208", He = "_hintInner_1ghqw_213", Oe = "_plan_1ghqw_217", We = "_planItem_1ghqw_225", Fe = "_planInner_1ghqw_229", Pe = "_planDot_1ghqw_238", Ve = "_planText_1ghqw_246", ze = "_chunk_1ghqw_251", Qe = "_lanes_1ghqw_263", Ke = "_lane_1ghqw_89", je = "_laneHead_1ghqw_333", Ge = "_laneModel_1ghqw_357", Ue = "_laneTime_1ghqw_365", Ze = "_laneMetrics_1ghqw_382", Je = "_laneTitle_1ghqw_386", Xe = "_laneTitleText_1ghqw_406", Ye = "_activity_1ghqw_188", tn = "_activityLabel_1ghqw_423", en = "_output_1ghqw_431", nn = "_clip_1ghqw_447", sn = "_ticker_1ghqw_454", an = "_tickerText_1ghqw_465", rn = "_laneFoot_1ghqw_481", on = "_dot_1ghqw_502", ln = "_chevron_1ghqw_510", cn = "_collapse_1ghqw_522", dn = "_transcript_1ghqw_527", un = "_logEmpty_1ghqw_533", hn = "_log_1ghqw_197", pn = "_logRow_1ghqw_548", mn = "_logMain_1ghqw_565", gn = "_logTitle_1ghqw_570", fn = "_logTarget_1ghqw_576", _n = "_logDetail_1ghqw_580", wn = "_logTime_1ghqw_589", yn = "_totalsWrap_1ghqw_595", kn = "_summaryBox_1ghqw_599", xn = "_summaryText_1ghqw_603", bn = "_totals_1ghqw_595", Nn = "_stats_1ghqw_632", $n = "_speedRow_1ghqw_655", vn = "_speed_1ghqw_655", Mn = "_copy_1ghqw_676", qn = "_wires_1ghqw_691", In = "_trunk_1ghqw_700", Tn = "_branch_1ghqw_706", An = "_port_1ghqw_719", Sn = "_pulse_1ghqw_733", Cn = "_gIdle_1ghqw_741", Rn = "_gTrack_1ghqw_747", Ln = "_gArc_1ghqw_753", Bn = "_spin_1ghqw_760", Dn = "_gDone_1ghqw_771", En = "_gError_1ghqw_775", Hn = "_gInk_1ghqw_779", On = "_gInkDot_1ghqw_787", Wn = "_gQueued_1ghqw_791", Fn = "_gHands_1ghqw_798", Pn = "_gStop_1ghqw_806", Vn = "_shimmer_1ghqw_812", zn = "_shimmerStage_1ghqw_818", Qn = "_shimmerLabel_1ghqw_827", a = {
  root: pe,
  srOnly: me,
  tabular: ge,
  header: fe,
  goal: _e,
  toolbar: we,
  limit: ye,
  limitLabel: ke,
  run: xe,
  laneButton: be,
  flow: Ne,
  swapBox: $e,
  node: ve,
  nodeRow: Me,
  nodeMark: qe,
  laneMark: Ie,
  nodeName: Te,
  nodeRole: Ae,
  nodeStatus: Se,
  statusInner: Ce,
  nodeTime: Re,
  activityIcon: Le,
  logIcon: Be,
  nodeBody: De,
  hint: Ee,
  hintInner: He,
  plan: Oe,
  planItem: We,
  planInner: Fe,
  planDot: Pe,
  planText: Ve,
  chunk: ze,
  lanes: Qe,
  lane: Ke,
  laneHead: je,
  laneModel: Ge,
  laneTime: Ue,
  laneMetrics: Ze,
  laneTitle: Je,
  laneTitleText: Xe,
  activity: Ye,
  activityLabel: tn,
  output: en,
  clip: nn,
  ticker: sn,
  tickerText: an,
  laneFoot: rn,
  dot: on,
  chevron: ln,
  collapse: cn,
  transcript: dn,
  logEmpty: un,
  log: hn,
  logRow: pn,
  logMain: mn,
  logTitle: gn,
  logTarget: fn,
  logDetail: _n,
  logTime: wn,
  totalsWrap: yn,
  summaryBox: kn,
  summaryText: xn,
  totals: bn,
  stats: Nn,
  speedRow: $n,
  speed: vn,
  copy: Mn,
  wires: qn,
  trunk: In,
  branch: Tn,
  port: An,
  pulse: Sn,
  gIdle: Cn,
  gTrack: Rn,
  gArc: Ln,
  spin: Bn,
  gDone: Dn,
  gError: En,
  gInk: Hn,
  gInkDot: On,
  gQueued: Wn,
  gHands: Fn,
  gStop: Pn,
  shimmer: Vn,
  shimmerStage: zn,
  shimmerLabel: Qn
}, Kn = { idle: "Copy summary", copied: "Copied", failed: "Failed" };
function jn({ text: t }) {
  const [e, r] = A("idle"), s = y(0);
  it(() => () => clearTimeout(s.current), []);
  const o = async () => {
    clearTimeout(s.current);
    try {
      await navigator.clipboard.writeText(t), r("copied");
    } catch {
      r("failed");
    }
    s.current = window.setTimeout(() => r("idle"), 1600);
  };
  return /* @__PURE__ */ i(C, { children: [
    /* @__PURE__ */ i(At, { type: "button", variant: "ghost", size: "sm", className: a.copy, "aria-label": "Copy summary", "data-copy-state": e, onClick: o, children: [
      e === "copied" ? /* @__PURE__ */ n(ie, {}) : e === "failed" ? /* @__PURE__ */ n(de, {}) : /* @__PURE__ */ n(ce, {}),
      Kn[e]
    ] }),
    /* @__PURE__ */ n("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: e === "copied" ? "Summary copied" : e === "failed" ? "Copy failed" : "" })
  ] });
}
const Gn = (t) => ({
  worker: t,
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
}), Rt = (t) => ({
  run: 0,
  status: "idle",
  startedAt: null,
  endedAt: null,
  plan: [],
  dispatching: !1,
  lanes: t.map(Gn),
  leadTokens: 0,
  leadCost: 0,
  summary: "",
  firstDispatchAt: null,
  lastReturnAt: null,
  nextKey: 1,
  announcement: ""
}), Un = ["starting", "working", "error"], Lt = ["done", "failed"], Bt = (t) => Un.includes(t.phase), W = (t, e, r = {}) => {
  let s = t.length - 1;
  for (; s >= 0 && !(t[s].kind === "tool" && t[s].end === null); ) s--;
  return s < 0 ? t : t.map((o, c) => c === s && o.kind === "tool" ? { ...o, end: e, ...r } : o);
}, et = (t) => `${(Math.max(0, t) / 1e3).toFixed(1)}s`, st = (t) => {
  const e = t.lanes.reduce((l, u) => l + u.tokens, t.leadTokens), r = t.lanes.reduce((l, u) => l + u.cost, t.leadCost), s = t.startedAt !== null && t.endedAt !== null ? t.endedAt - t.startedAt : 0, o = t.lanes.reduce((l, u) => l + (u.dispatchedAt !== null && u.endedAt !== null ? u.endedAt - u.dispatchedAt : 0), 0), c = t.firstDispatchAt !== null && t.lastReturnAt !== null ? t.lastReturnAt - t.firstDispatchAt : 0, d = s - c + o;
  return { tokens: e, cost: r, wallMs: s, sequentialMs: d, speedup: s > 0 ? d / s : 1 };
}, Dt = (t) => {
  const { speedup: e } = st(t);
  return e < 1.05 ? "About the same as running in sequence" : `${e.toFixed(1)}x faster than running in sequence`;
};
function L(t, e, r) {
  const s = t.lanes.findIndex((c) => c.subtask?.id === e);
  if (s < 0) return t;
  const o = t.lanes.slice();
  return o[s] = r(o[s]), { ...t, lanes: o };
}
const Z = (t, e) => t.lanes.find((r) => r.subtask?.id === e);
function vt(t, e) {
  return t.lanes.some((s) => s.subtask && !Lt.includes(s.phase)) ? t : { ...t, status: "merging", lastReturnAt: e };
}
function Zn(t, e, r) {
  switch (e.type) {
    case "plan": {
      if (t.lanes.some((d) => d.subtask?.id === e.subtask.id)) return t;
      const s = t.lanes.findIndex((d) => !d.subtask && d.worker.id === e.subtask.workerId), o = s >= 0 ? s : t.lanes.findIndex((d) => !d.subtask);
      if (o < 0) return t;
      const c = t.lanes.slice();
      return c[o] = { ...c[o], subtask: e.subtask, phase: "planned" }, { ...t, lanes: c, plan: [...t.plan, e.subtask] };
    }
    case "dispatch": {
      const s = !t.dispatching;
      return {
        ...L(t, e.subtaskId, (c) => ({ ...c, phase: "starting", dispatchedAt: r })),
        status: "running",
        dispatching: !0,
        firstDispatchAt: t.firstDispatchAt ?? r,
        announcement: s ? `Plan ready. Dispatching ${t.plan.length} subtasks.` : t.announcement
      };
    }
    case "tool":
      return L(t, e.subtaskId, (s) => ({
        ...s,
        phase: "working",
        reached: !0,
        tool: { name: e.tool, target: e.target, attempt: s.attempt },
        attempt: 1,
        toolCalls: s.toolCalls + 1,
        log: [...W(s.log, r), { kind: "tool", tool: e.tool, target: e.target, start: r, end: null, failed: !1 }]
      }));
    case "toolResult":
      return L(t, e.subtaskId, (s) => ({ ...s, log: W(s.log, r, { detail: e.detail }) }));
    case "output": {
      const s = t.nextKey;
      return { ...L(t, e.subtaskId, (c) => ({
        ...c,
        line: e.newLine || !c.line ? { key: s, text: e.delta } : { key: c.line.key, text: c.line.text + e.delta }
      })), nextKey: s + 1 };
    }
    case "usage":
      return e.subtaskId ? L(t, e.subtaskId, (s) => ({ ...s, tokens: s.tokens + e.tokens, cost: s.cost + e.cost })) : { ...t, leadTokens: t.leadTokens + e.tokens, leadCost: t.leadCost + e.cost };
    case "error": {
      const s = Z(t, e.subtaskId), o = L(t, e.subtaskId, (d) => ({
        ...d,
        phase: "error",
        error: { message: e.message, retryAt: e.retryInMs !== void 0 ? r + e.retryInMs : null },
        log: W(d.log, r, { detail: e.message, failed: !0 })
      })), c = e.retryInMs !== void 0 ? " Retrying." : "";
      return { ...o, announcement: s ? `${s.worker.name} hit an error: ${e.message}.${c}` : t.announcement };
    }
    case "retry": {
      const s = Z(t, e.subtaskId), o = t.nextKey;
      return { ...L(t, e.subtaskId, (d) => {
        const l = d.log.filter((u) => u.kind === "retry").length + 2;
        return {
          ...d,
          phase: "working",
          error: null,
          attempt: l,
          line: d.line ? { key: o, text: d.line.text } : null,
          log: [...d.log, { kind: "retry", attempt: l }]
        };
      }), nextKey: o + 1, announcement: s ? `${s.worker.name} is retrying` : t.announcement };
    }
    case "result": {
      const s = L(t, e.subtaskId, (d) => ({
        ...d,
        phase: "done",
        endedAt: r,
        tool: null,
        error: null,
        result: e.text,
        log: [...W(d.log, r), { kind: "result", text: e.text }]
      })), o = Z(t, e.subtaskId), c = s.lanes.filter((d) => d.phase === "done").length;
      return vt({ ...s, announcement: o ? `${o.worker.name} returned. ${c} of ${s.plan.length} done.` : t.announcement }, r);
    }
    case "fail": {
      const s = Z(t, e.subtaskId), o = L(t, e.subtaskId, (c) => ({
        ...c,
        phase: "failed",
        endedAt: r,
        tool: null,
        error: { message: e.message, retryAt: null },
        log: [...W(c.log, r, { failed: !0 }), { kind: "fail", message: e.message }]
      }));
      return vt({ ...o, announcement: s ? `${s.worker.name} gave up: ${e.message}.` : t.announcement }, r);
    }
    case "summary": {
      const s = t.status !== "summarizing";
      return {
        ...t,
        status: "summarizing",
        lastReturnAt: t.lastReturnAt ?? r,
        summary: t.summary + e.delta,
        announcement: s ? "Every subagent returned. Writing the summary." : t.announcement
      };
    }
    case "done": {
      const s = { ...t, status: "done", endedAt: r, lastReturnAt: t.lastReturnAt ?? r };
      return { ...s, announcement: `Done in ${et(st(s).wallMs)}, ${Dt(s)}.` };
    }
  }
}
function Jn(t, e) {
  switch (e.type) {
    case "start":
      return {
        ...Rt(e.workers),
        run: t.run + 1,
        status: "planning",
        startedAt: e.at,
        announcement: "Planning."
      };
    case "event":
      return t.status === "idle" || t.status === "done" || t.status === "stopped" ? t : Zn(t, e.event, e.at);
    case "stop": {
      if (t.status === "idle" || t.status === "done" || t.status === "stopped") return t;
      const r = t.lanes.map((s) => !s.subtask || Lt.includes(s.phase) || s.phase === "waiting" ? s : { ...s, phase: "stopped", endedAt: s.dispatchedAt !== null ? e.at : null, tool: null, log: W(s.log, e.at) });
      return { ...t, lanes: r, status: "stopped", endedAt: e.at, announcement: "Stopped" };
    }
  }
}
function Et(t, e, r) {
  return e.phase !== "planned" || !t.dispatching || t.status !== "running" || t.lanes.filter(Bt).length < r ? null : t.plan.filter((c) => t.lanes.some((d) => d.subtask?.id === c.id && d.phase === "planned")).findIndex((c) => c.id === e.subtask?.id) + 1;
}
const Xn = (t) => {
  if (t === 1) return "next";
  const e = t % 100, r = e >= 11 && e <= 13 ? "th" : ["th", "st", "nd", "rd"][t % 10] ?? "th";
  return `${t}${r}`;
}, Ht = (t) => t < 1e3 ? String(Math.round(t)) : `${(t / 1e3).toFixed(1)}k`, Yn = (t) => `$${t.toFixed(3)}`, ts = (t) => `$${t.toFixed(2)}`;
function es(t) {
  const e = st(t);
  return {
    summary: t.summary,
    ...e,
    lanes: t.lanes.flatMap(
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
const ns = 25, Ot = Zt(!1), O = () => Jt(Ot), pt = "cubic-bezier(0.22, 1, 0.36, 1)", dt = "cubic-bezier(0.16, 1, 0.3, 1)", J = /* @__PURE__ */ new Set();
let X = 0;
function Wt(t) {
  return J.add(t), t(performance.now()), X || (X = window.setInterval(() => J.forEach((e) => e(performance.now())), 50)), () => {
    J.delete(t), J.size || (clearInterval(X), X = 0);
  };
}
function F({ id: t, className: e, attrs: r, as: s = "span", children: o }) {
  return /* @__PURE__ */ n(
    se,
    {
      swapKey: t,
      as: s,
      reduced: O(),
      className: a.swapBox,
      itemClassName: e,
      itemProps: r,
      onEnter: (c) => {
        c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: dt, fill: "backwards" }), c.animate([{ transform: "translateY(2px)" }, { transform: "none" }], { duration: 160, easing: dt, fill: "backwards" });
      },
      onExit: (c) => {
        for (const d of c.getAnimations()) d.cancel();
        c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: pt, fill: "both" });
      },
      children: o
    }
  );
}
function nt({
  open: t,
  appear: e = !1,
  delay: r = 0,
  unmountClosed: s = !1,
  as: o = "div",
  className: c,
  id: d,
  style: l,
  children: u
}) {
  const w = O(), f = y(null), x = y(null), h = y(!0), _ = y(() => {
  }), [b, $] = A(t || !s);
  t && !b && $(!0);
  const N = y(null), p = y(null);
  return I(() => {
    const m = f.current;
    if (!m) return;
    const k = h.current;
    if (h.current = !1, p.current === t) return;
    p.current = t;
    const M = () => {
      m.style.height = t ? "auto" : "0px", m.style.opacity = t ? "1" : "0", !t && s && $(!1);
    };
    if (N.current?.cancel(), k && !(e && t) || w) {
      x.current?.t.stop(), M();
      return;
    }
    const S = k ? 0 : m.getBoundingClientRect().height;
    m.style.height = "auto";
    const B = t ? m.scrollHeight : 0;
    if (m.style.height = `${S}px`, !x.current) {
      const H = new ee(S, { omega: ns, eps: 0.3 }), K = new ne((V) => (H.step(V), f.current && (f.current.style.height = `${H.x}px`), H.resting ? (_.current(), !1) : !0));
      x.current = { s: H, t: K };
    }
    const { s: E, t: z } = x.current;
    k && E.snap(S), E.target = B, _.current = M;
    const Q = k ? 0 : Number(getComputedStyle(m).opacity);
    m.style.opacity = t ? "1" : "0", N.current = m.animate([{ opacity: Q }, { opacity: t ? 1 : 0 }], {
      duration: t ? 150 : 100,
      delay: t ? r : 0,
      easing: t ? dt : pt,
      fill: "backwards"
    }), z.kick();
  }, [t, w]), I(
    () => () => {
      x.current?.t.stop(), p.current = null;
    },
    []
  ), b ? /* @__PURE__ */ n(
    o,
    {
      ref: (m) => {
        f.current = m;
      },
      id: d,
      className: c,
      style: { overflow: "hidden", ...l },
      inert: !t || void 0,
      children: u
    }
  ) : null;
}
const Mt = [4, 3, 5, 4, 6, 4], ss = 31;
function mt(t) {
  const e = t.match(/\S+\s*/g) ?? [], r = [];
  for (let s = 0, o = 0; o < e.length; s++) {
    const c = Mt[s % Mt.length];
    r.push(e.slice(o, o + c).join("")), o += c;
  }
  return r;
}
function gt(t, e) {
  const r = O(), s = !e || r, [o, c] = A(s ? t : Math.min(1, t)), d = s ? t : o;
  return I(() => {
    if (s || o >= t) return;
    const l = setTimeout(() => c((u) => Math.min(t, u + 1)), ss);
    return () => clearTimeout(l);
  }, [s, o, t]), Math.min(t, s ? d : o);
}
function as({ text: t, streaming: e }) {
  const r = ht(() => mt(t), [t]), s = gt(r.length, e);
  return /* @__PURE__ */ n(C, { children: r.slice(0, s).map((o, c) => /* @__PURE__ */ n("span", { className: a.chunk, children: o }, c)) });
}
function qt({ text: t, streaming: e, settled: r }) {
  const s = O(), o = ht(() => mt(t), [t]), c = gt(o.length, e && !r), d = y(null), l = y(null), [u, w] = A(0), [f, x] = A(!0);
  return I(() => {
    const h = l.current, _ = d.current;
    if (!h || !_ || r) return;
    const b = Math.max(0, Math.ceil(h.scrollWidth - _.clientWidth));
    b !== u && (x(s), w(b));
  }, [c, r, u, s]), /* @__PURE__ */ n("span", { ref: d, className: a.ticker, "data-settled": r || void 0, "data-shifted": !r && u > 0 ? "" : void 0, children: /* @__PURE__ */ n(
    "span",
    {
      ref: l,
      className: a.tickerText,
      "data-still": f || void 0,
      style: !r && u > 0 ? { transform: `translateX(-${u}px)` } : void 0,
      onTransitionEnd: () => x(!0),
      children: o.slice(0, c).map((h, _) => /* @__PURE__ */ n("span", { children: h }, _))
    }
  ) });
}
function It({ value: t, format: e, className: r }) {
  const s = O(), o = y(null), c = y({ shown: t, target: t, raf: 0, last: 0 }), d = y(e);
  return d.current = e, I(() => {
    const l = c.current, u = o.current;
    if (!u) return;
    if (l.target = t, s || l.shown === t || t < l.shown) {
      cancelAnimationFrame(l.raf), l.raf = 0, l.shown = t, u.textContent = d.current(t);
      return;
    }
    if (l.raf) return;
    l.last = performance.now();
    const w = (f) => {
      const x = Math.max(0, f - l.last);
      l.last = f, l.shown += (l.target - l.shown) * (1 - Math.exp(-x / 75)), Math.abs(l.target - l.shown) <= Math.max(Math.abs(l.target) * 2e-4, 1e-7) && (l.shown = l.target), u.textContent = d.current(l.shown), l.raf = l.shown === l.target ? 0 : requestAnimationFrame(w);
    };
    l.raf = requestAnimationFrame(w);
  }, [t, s]), I(() => {
    o.current && (o.current.textContent = d.current(c.current.shown));
    const l = c.current;
    return () => cancelAnimationFrame(l.raf);
  }, []), /* @__PURE__ */ n("span", { ref: o, className: r });
}
function ft({ from: t, to: e, className: r }) {
  const s = y(null);
  return I(() => {
    const o = s.current;
    if (!o) return;
    const c = (d) => {
      o.textContent = et(t === null ? 0 : (e ?? d) - t);
    };
    return t === null || e !== null ? c(performance.now()) : Wt(c);
  }, [t, e]), /* @__PURE__ */ n("span", { ref: s, className: r });
}
function rs({ at: t, className: e }) {
  const r = y(null);
  return I(() => {
    const s = r.current;
    if (s)
      return Wt((o) => {
        s.textContent = `${Math.max(1, Math.ceil((t - o) / 1e3))}s`;
      });
  }, [t]), /* @__PURE__ */ n("span", { ref: r, className: e });
}
function Ft({ children: t }) {
  return O() ? /* @__PURE__ */ n(C, { children: t }) : /* @__PURE__ */ n("span", { className: a.shimmer, "data-state": "active", "aria-busy": "true", children: /* @__PURE__ */ n("span", { className: a.shimmerStage, children: /* @__PURE__ */ n("span", { className: a.shimmerLabel, children: t }) }) });
}
function os() {
  const t = O(), e = y(null);
  return I(() => {
    if (t) return;
    const r = e.current?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 260, delay: 60, easing: pt, fill: "backwards" });
    return () => r?.cancel();
  }, []), /* @__PURE__ */ n("path", { ref: e, d: "M5 8.25 7.1 10.3 11 6", className: a.gInk, pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" });
}
function tt({ kind: t }) {
  switch (t) {
    case "idle":
      return /* @__PURE__ */ n("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: a.gIdle }) });
    case "spin":
      return /* @__PURE__ */ i("svg", { viewBox: "0 0 16 16", className: a.spin, "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: a.gTrack }),
        /* @__PURE__ */ n("path", { d: "M8 1.75a6.25 6.25 0 0 1 6.25 6.25", className: a.gArc })
      ] });
    case "done":
      return /* @__PURE__ */ i("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "7", className: a.gDone }),
        /* @__PURE__ */ n(os, {})
      ] });
    case "error":
      return /* @__PURE__ */ i("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "7", className: a.gError }),
        /* @__PURE__ */ n("path", { d: "M8 4.9v3.6", className: a.gInk }),
        /* @__PURE__ */ n("circle", { cx: "8", cy: "11.1", r: ".95", className: a.gInkDot })
      ] });
    case "queued":
      return /* @__PURE__ */ i("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: a.gQueued }),
        /* @__PURE__ */ n("path", { d: "M8 5v3.2l2 1.3", className: a.gHands })
      ] });
    case "stop":
      return /* @__PURE__ */ i("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", children: [
        /* @__PURE__ */ n("circle", { cx: "8", cy: "8", r: "6.25", className: a.gIdle }),
        /* @__PURE__ */ n("rect", { x: "5.6", y: "5.6", width: "4.8", height: "4.8", rx: "1", className: a.gStop })
      ] });
  }
}
const q = 8, Y = 18, ls = 460;
function cs(t, e, r, s) {
  if (!s.length) return null;
  const o = t.getBoundingClientRect(), c = (m) => {
    const k = m.getBoundingClientRect();
    return { left: k.left - o.left, top: k.top - o.top, right: k.right - o.left, bottom: k.bottom - o.top, width: k.width };
  }, d = c(e), l = Math.floor(d.left + d.width / 2) + 0.5, u = d.bottom + 6, w = c(r).top - 6, f = s.map(c);
  if (!(getComputedStyle(t).getPropertyValue("--ao-layout").trim() === "wide"))
    return {
      width: o.width,
      height: o.height,
      trunk: `M${l} ${u}V${w}`,
      lanes: f.map((m) => {
        const k = m.top + 21.5;
        return {
          top: `M${l} ${k}H${m.left}`,
          bottom: null,
          ports: [[m.left + 0.5, k]],
          down: `M${l} ${u}V${k}H${m.left}`,
          up: `M${m.left} ${k}H${l}V${w}`
        };
      })
    };
  const h = Math.min(...f.map((m) => m.top)) - 19.5, _ = Math.max(...f.map((m) => m.bottom)) + 20.5, b = f.map((m) => Math.floor(m.left + m.width / 2) + 0.5), $ = b[b.length - 1], N = `M${l} ${u}V${h - q}Q${l} ${h} ${l + q} ${h}`, p = `H${l + q}Q${l} ${_} ${l} ${_ + q}V${w}`;
  return {
    width: o.width,
    height: o.height,
    trunk: `${N}H${$ - q}M${$ - q} ${_}${p}`,
    lanes: f.map((m, k) => {
      const M = b[k], S = k === b.length - 1, B = S ? `H${M - q}Q${M} ${h} ${M} ${h + q}V${m.top}` : `H${M}V${m.top}`, E = S ? `V${_ - q}Q${M} ${_} ${M - q} ${_}` : `V${_}`;
      return {
        top: S ? `M${M - q} ${h}Q${M} ${h} ${M} ${h + q}V${m.top}` : `M${M} ${h}V${m.top}`,
        bottom: `M${M} ${m.bottom}${E}`,
        ports: [
          [M, m.top + 0.5],
          [M, m.bottom - 0.5]
        ],
        down: `${N}${B}`,
        up: `M${M} ${m.bottom}${E}${p}`
      };
    })
  };
}
function is({
  mark: t,
  summary: e,
  lanes: r,
  colors: s,
  on: o,
  handle: c,
  reduced: d
}) {
  const l = y(null), [u, w] = A(null), f = y(null), x = y("");
  return I(() => {
    const h = l.current?.parentElement;
    if (!h) return;
    const _ = () => {
      const $ = (r.current ?? []).filter((m) => !!m);
      if (!t.current || !e.current) return;
      const N = cs(h, t.current, e.current, $), p = JSON.stringify(N);
      p !== x.current && (x.current = p, f.current = N, w(N));
    };
    _();
    const b = new ResizeObserver(_);
    b.observe(h);
    for (const $ of r.current ?? []) $ && b.observe($);
    return t.current && b.observe(t.current), e.current && b.observe(e.current), () => b.disconnect();
  }, [t, e, r, s.length]), I(() => {
    c.current = {
      pulse(h, _) {
        const b = f.current, $ = l.current;
        if (d || !b || !$ || !b.lanes[h]) return;
        const N = document.createElementNS("http://www.w3.org/2000/svg", "path");
        N.setAttribute("d", _ === "down" ? b.lanes[h].down : b.lanes[h].up), N.setAttribute("class", a.pulse), $.appendChild(N);
        const p = N.getTotalLength();
        N.style.stroke = s[h], N.style.strokeDasharray = `${Y}, ${p + Y}`, N.style.strokeDashoffset = String(Y);
        const m = N.animate([{ strokeDashoffset: Y }, { strokeDashoffset: -p }], {
          duration: ls,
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
      width: u?.width ?? 0,
      height: u?.height ?? 0,
      viewBox: u ? `0 0 ${u.width} ${u.height}` : void 0,
      "aria-hidden": "true",
      "data-ao-wires": "",
      children: u && /* @__PURE__ */ i(C, { children: [
        /* @__PURE__ */ n("path", { d: u.trunk, className: a.trunk }),
        u.lanes.map((h, _) => /* @__PURE__ */ i("g", { style: { "--wire": s[_] }, children: [
          /* @__PURE__ */ n("path", { d: h.top, className: a.branch, "data-on": o[_]?.top || void 0 }),
          h.bottom && /* @__PURE__ */ n("path", { d: h.bottom, className: a.branch, "data-on": o[_]?.bottom || void 0 })
        ] }, _)),
        u.lanes.map((h, _) => /* @__PURE__ */ n("g", { style: { "--wire": s[_] }, children: h.ports.map(([b, $], N) => /* @__PURE__ */ n("circle", { cx: b, cy: $, r: 3.5, className: a.port, "data-on": (N === 0 ? o[_]?.top : o[_]?.bottom) || void 0 }, N)) }, _))
      ] })
    }
  );
}
const ds = 4, _t = (t) => `var(--pui-series-${t % ds + 1})`;
function ut({ status: t, tool: e, children: r }) {
  return /* @__PURE__ */ i(C, { children: [
    /* @__PURE__ */ n("span", { className: a.activityIcon, children: t.glyph === "tool" ? /* @__PURE__ */ n(Ct, { tool: e ?? "" }) : /* @__PURE__ */ n(tt, { kind: t.glyph }) }),
    r ?? (t.shimmer ? /* @__PURE__ */ n(Ft, { children: t.text }) : /* @__PURE__ */ n("span", { children: t.text }))
  ] });
}
function us(t, e) {
  switch (t.status) {
    case "idle":
      return { glyph: "idle", text: "Ready" };
    case "planning":
      return { glyph: "spin", text: "Planning", shimmer: !0 };
    case "running": {
      const r = t.lanes.filter(Bt).length, s = t.lanes.filter((o) => Et(t, o, e) !== null).length;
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
function hs(t, e) {
  const r = t.dispatching ? t.plan.length : e, s = t.lanes.filter((o) => o.phase === "done").length;
  return t.status === "summarizing" ? { glyph: "spin", text: `Merging ${s} results` } : t.status === "done" ? { glyph: "done", text: `Merged ${s} results` } : t.status === "stopped" ? { glyph: "stop", text: `${s} of ${r} returned` } : t.dispatching ? { glyph: "idle", text: `${s} of ${r} returned` } : { glyph: "idle", text: `Waits for ${r} results` };
}
function ps(t, e) {
  const r = t.tool;
  switch (t.phase) {
    case "waiting":
      return { key: "waiting", glyph: "idle", text: "Waiting for the plan", label: "Waiting for the plan" };
    case "planned":
      return e !== null ? { key: "queued", glyph: "queued", text: `Queued, ${Xn(e)} in line`, label: "Queued" } : { key: "planned", glyph: "idle", text: "Planned", label: "Planned" };
    case "starting":
      return { key: "starting", glyph: "spin", text: "Starting", shimmer: !0, label: "Starting" };
    case "working": {
      if (!r) return { key: "starting", glyph: "spin", text: "Starting", shimmer: !0, label: "Working" };
      const s = r.attempt > 1 ? `${r.name}, attempt ${r.attempt}` : r.name, o = r.target ? `${s} · ${r.target}` : s;
      return { key: `tool:${t.toolCalls}`, glyph: "tool", text: o, shimmer: !0, label: "Working" };
    }
    case "error":
      return { key: "error", glyph: "error", tone: "danger", text: "Failed", label: t.error?.retryAt != null ? "Failed, retrying" : "Failed" };
    case "done": {
      const s = t.toolCalls;
      return { key: "done", glyph: "done", tone: "success", text: `Returned after ${s} tool ${s === 1 ? "call" : "calls"}`, label: "Returned" };
    }
    case "failed":
      return { key: "failed", glyph: "error", tone: "danger", text: "Gave up", label: "Gave up" };
    case "stopped":
      return { key: "stopped", glyph: "stop", text: t.dispatchedAt === null ? "Not started" : "Stopped", label: "Stopped" };
  }
}
function ms(t) {
  const e = (s) => /* @__PURE__ */ n("span", { className: a.clip, children: s });
  if (!t.subtask) return { key: "empty", tone: "muted", node: e(" ") };
  if ((t.phase === "error" || t.phase === "failed") && t.error) return { key: `error:${t.error.message}`, tone: "danger", node: e(t.error.message) };
  if (t.phase === "done" && t.result !== null) return { key: "result", node: /* @__PURE__ */ n(qt, { text: t.result, streaming: !1, settled: !0 }) };
  if (t.line) {
    const s = t.phase === "working" || t.phase === "starting";
    return { key: `line:${t.line.key}`, node: /* @__PURE__ */ n(qt, { text: t.line.text, streaming: s, settled: !s }) };
  }
  const r = t.subtask.instruction ?? t.subtask.title;
  return { key: `brief:${r}`, tone: "muted", node: e(r) };
}
function gs({ row: t }) {
  switch (t.kind) {
    case "tool":
      return /* @__PURE__ */ i("li", { className: a.logRow, "data-tone": t.failed ? "danger" : void 0, children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: t.failed ? /* @__PURE__ */ n(tt, { kind: "error" }) : /* @__PURE__ */ n(Ct, { tool: t.tool }) }),
        /* @__PURE__ */ i("span", { className: a.logMain, children: [
          /* @__PURE__ */ i("span", { className: a.logTitle, children: [
            t.failed ? `${t.tool} failed` : t.tool,
            t.target && /* @__PURE__ */ i("span", { className: a.logTarget, children: [
              " ",
              t.target
            ] })
          ] }),
          t.detail && /* @__PURE__ */ n("span", { className: a.logDetail, children: t.detail })
        ] }),
        /* @__PURE__ */ n(ft, { from: t.start, to: t.end, className: `${a.tabular} ${a.logTime}` })
      ] });
    case "retry":
      return /* @__PURE__ */ i("li", { className: a.logRow, children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: /* @__PURE__ */ n(St, {}) }),
        /* @__PURE__ */ i("span", { className: a.logMain, children: [
          /* @__PURE__ */ n("span", { className: a.logTitle, children: "Retried" }),
          /* @__PURE__ */ i("span", { className: a.logDetail, children: [
            "Attempt ",
            t.attempt
          ] })
        ] })
      ] });
    case "result":
      return /* @__PURE__ */ i("li", { className: a.logRow, "data-tone": "success", children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: /* @__PURE__ */ n(tt, { kind: "done" }) }),
        /* @__PURE__ */ i("span", { className: a.logMain, children: [
          /* @__PURE__ */ n("span", { className: a.logTitle, children: "Returned to the lead" }),
          /* @__PURE__ */ n("span", { className: a.logDetail, children: t.text })
        ] })
      ] });
    case "fail":
      return /* @__PURE__ */ i("li", { className: a.logRow, "data-tone": "danger", children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: /* @__PURE__ */ n(tt, { kind: "error" }) }),
        /* @__PURE__ */ i("span", { className: a.logMain, children: [
          /* @__PURE__ */ n("span", { className: a.logTitle, children: "Gave up" }),
          /* @__PURE__ */ n("span", { className: a.logDetail, children: t.message })
        ] })
      ] });
  }
}
function fs({
  lane: t,
  index: e,
  place: r,
  open: s,
  onToggle: o,
  laneRef: c
}) {
  const d = Xt(), l = ps(t, r), u = ms(t), w = t.subtask?.title ?? "Unassigned", f = t.dispatchedAt !== null;
  return /* @__PURE__ */ i("div", { ref: c, className: a.lane, "data-phase": r !== null ? "queued" : t.phase, style: { "--lane": _t(e) }, children: [
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: a.laneButton,
        "aria-expanded": s,
        "aria-controls": d,
        "aria-label": `${w}, ${t.worker.name}. ${l.label}. ${s ? "Hide" : "Show"} transcript`,
        onClick: o,
        children: [
          /* @__PURE__ */ i("span", { className: a.laneHead, children: [
            /* @__PURE__ */ n("span", { className: a.laneMark, "aria-hidden": "true", children: t.worker.mark }),
            /* @__PURE__ */ n("span", { className: a.laneModel, children: t.worker.name }),
            /* @__PURE__ */ n("span", { className: a.laneTime, "data-hidden": !f || void 0, children: /* @__PURE__ */ n(ft, { from: t.dispatchedAt, to: t.endedAt, className: a.tabular }) })
          ] }),
          /* @__PURE__ */ n("span", { className: a.laneTitle, "data-muted": !t.subtask || void 0, children: /* @__PURE__ */ n(F, { id: w, className: a.laneTitleText, children: w }) }),
          /* @__PURE__ */ n(F, { id: l.key, className: a.activity, attrs: { "data-tone": l.tone }, children: /* @__PURE__ */ n(ut, { status: l, tool: t.tool?.name, children: /* @__PURE__ */ n("span", { className: a.activityLabel, children: l.key === "error" && t.error?.retryAt != null ? /* @__PURE__ */ i(C, { children: [
            "Failed, retrying in ",
            /* @__PURE__ */ n(rs, { at: t.error.retryAt, className: a.tabular })
          ] }) : l.shimmer ? /* @__PURE__ */ n(Ft, { children: l.text }) : l.text }) }) }),
          /* @__PURE__ */ n(F, { id: u.key, className: a.output, attrs: { "data-tone": u.tone }, children: u.node }),
          /* @__PURE__ */ i("span", { className: a.laneFoot, children: [
            /* @__PURE__ */ i("span", { className: a.laneMetrics, "data-hidden": !f || void 0, children: [
              /* @__PURE__ */ i("span", { children: [
                /* @__PURE__ */ n(It, { value: t.tokens, format: Ht, className: a.tabular }),
                " tokens"
              ] }),
              /* @__PURE__ */ n("span", { className: a.dot, "aria-hidden": "true" }),
              /* @__PURE__ */ n(It, { value: t.cost, format: Yn, className: a.tabular })
            ] }),
            /* @__PURE__ */ n(oe, { className: a.chevron })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ n(nt, { open: s, id: d, className: a.collapse, children: /* @__PURE__ */ n("div", { className: a.transcript, children: t.subtask ? t.log.length ? /* @__PURE__ */ n("ol", { className: a.log, children: t.log.map((x, h) => /* @__PURE__ */ n(gs, { row: x }, h)) }) : /* @__PURE__ */ n("p", { className: a.logEmpty, children: "No tool calls yet." }) : /* @__PURE__ */ n("p", { className: a.logEmpty, children: "This lane has no subtask yet." }) }) })
  ] });
}
function _s({ text: t }) {
  const e = ht(() => {
    const l = t.split(`
`).filter((w) => w.trim()), u = [];
    for (const w of l) {
      const f = w.startsWith("- ");
      u.push({ list: f, chunks: mt(f ? w.slice(2) : w) });
    }
    return u;
  }, [t]), r = e.reduce((l, u) => l + u.chunks.length, 0);
  let o = gt(r, !0);
  const c = e.map((l) => {
    const u = Math.max(0, Math.min(l.chunks.length, o));
    return o -= u, { ...l, chunks: l.chunks.slice(0, u) };
  }), d = [];
  for (let l = 0; l < c.length; l++) {
    const u = c[l];
    if (!u.chunks.length) continue;
    if (!u.list) {
      d.push(
        /* @__PURE__ */ n("p", { children: u.chunks.map((x, h) => /* @__PURE__ */ n("span", { className: a.chunk, children: x }, h)) }, l)
      );
      continue;
    }
    const w = [];
    let f = l;
    for (; f < c.length && c[f].list; f++)
      c[f].chunks.length && w.push(
        /* @__PURE__ */ n("li", { children: c[f].chunks.map((x, h) => /* @__PURE__ */ n("span", { className: a.chunk, children: x }, h)) }, f)
      );
    d.push(/* @__PURE__ */ n("ul", { children: w }, l)), l = f - 1;
  }
  return /* @__PURE__ */ n("div", { className: a.summaryText, children: d });
}
const Tt = (t) => t.plan.map((e) => ({ subtask: e, lane: t.lanes.findIndex((r) => r.subtask?.id === e.id) }));
function ws({ subtask: t, lane: e, open: r }) {
  return /* @__PURE__ */ n(nt, { open: r, appear: !0, unmountClosed: !0, as: "li", className: a.planItem, children: /* @__PURE__ */ i("span", { className: a.planInner, children: [
    /* @__PURE__ */ n("span", { className: a.planDot, "aria-hidden": "true", style: { "--lane": _t(Math.max(0, e)) } }),
    /* @__PURE__ */ n("span", { className: a.planText, children: /* @__PURE__ */ n(as, { text: t.instruction ?? t.title, streaming: !0 }) })
  ] }) });
}
const ys = (t) => t.split(`
`).map((e) => e.trim()).filter(Boolean).join(`
`);
function Is({
  goal: t,
  workers: e,
  lead: r,
  run: s,
  plan: o,
  concurrency: c,
  defaultConcurrency: d,
  onConcurrencyChange: l,
  autoStart: u = !1,
  onComplete: w,
  className: f
}) {
  const x = Yt(), h = Math.max(1, Math.min(4, e.length)), [_, b] = A(() => Math.min(h, Math.max(1, d ?? h))), $ = Math.min(h, Math.max(1, c ?? _)), N = y($);
  N.current = $;
  const [p, m] = A(() => Rt(e)), k = y(p), [M, S] = A(() => e.map(() => !1)), [B, E] = A(null), z = y(null), Q = y(null), H = y(null), K = y([]), V = y(null), j = y(null), wt = y(!1), at = y({ goal: t, plan: o, workers: e, run: s, onComplete: w });
  at.current = { goal: t, plan: o, workers: e, run: s, onComplete: w };
  const rt = (g) => {
    k.current = Jn(k.current, g), m(k.current);
  }, yt = (g) => k.current.lanes.findIndex((v) => v.subtask?.id === g), Pt = (g) => {
    rt({ type: "event", at: performance.now(), event: g }), g.type === "dispatch" && V.current?.pulse(yt(g.subtaskId), "down"), g.type === "result" && V.current?.pulse(yt(g.subtaskId), "up"), g.type === "done" && at.current.onComplete?.(es(k.current));
  }, kt = async () => {
    j.current?.abort();
    const g = new AbortController();
    j.current = g, wt.current = !0;
    const { goal: v, plan: T, workers: R, run: ot } = at.current, lt = k.current;
    E(lt.plan.length ? { run: lt.run, rows: Tt(lt) } : null), rt({ type: "start", at: performance.now(), workers: R });
    try {
      const ct = ot({ goal: v, plan: T ?? [], workers: R, concurrency: () => N.current, signal: g.signal });
      for await (const Ut of ct) {
        if (g.signal.aborted) break;
        Pt(Ut);
      }
    } catch (ct) {
      g.signal.aborted || console.error(ct);
    }
  }, Vt = () => {
    j.current?.abort(), rt({ type: "stop", at: performance.now() });
  };
  it(() => () => j.current?.abort(), []);
  const xt = y(x);
  xt.current = x, it(() => {
    const g = z.current;
    if (!g || !u) return;
    const v = new IntersectionObserver((T) => {
      T.some((R) => R.isIntersecting) && (v.disconnect(), !wt.current && !xt.current && !matchMedia("(prefers-reduced-motion: reduce)").matches && kt());
    });
    return v.observe(g), () => v.disconnect();
  }, [u]), I(() => {
    S((g) => g.length === e.length ? g : e.map((v, T) => g[T] ?? !1));
  }, [e.length]);
  const zt = (g) => {
    c === void 0 && b(g), l?.(g);
  }, G = p.status === "planning" || p.status === "running" || p.status === "merging" || p.status === "summarizing", bt = p.status === "done" || p.status === "stopped", Nt = us(p, $), $t = hs(p, o?.length ?? e.length), [D, Qt] = A(null);
  p.status === "done" && D?.run !== p.run && Qt({ ...st(p), run: p.run, speed: Dt(p), summary: ys(p.summary) });
  const Kt = e.map((g, v) => _t(v)), jt = p.lanes.map((g) => ({ top: g.reached, bottom: g.phase === "done" })), Gt = Tt(p), U = p.summary ? "summary" : p.status === "stopped" ? "stopped" : "hint";
  return /* @__PURE__ */ n(Ot.Provider, { value: x, children: /* @__PURE__ */ i(
    "div",
    {
      ref: z,
      className: `${a.root}${f ? ` ${f}` : ""}`,
      "data-lanes": e.length,
      "data-stack": e.length > 4 || void 0,
      "data-ao-root": "",
      children: [
        /* @__PURE__ */ i("header", { className: a.header, children: [
          /* @__PURE__ */ n("h3", { className: a.goal, children: t }),
          /* @__PURE__ */ i("div", { className: a.toolbar, children: [
            /* @__PURE__ */ i("div", { className: a.limit, children: [
              /* @__PURE__ */ n("span", { className: a.limitLabel, "aria-hidden": "true", children: "Concurrency" }),
              /* @__PURE__ */ n(
                te,
                {
                  label: "Concurrency limit",
                  options: Array.from({ length: h }, (g, v) => ({ value: String(v + 1), label: String(v + 1) })),
                  value: String($),
                  onValueChange: (g) => zt(Number(g))
                }
              )
            ] }),
            /* @__PURE__ */ i(At, { type: "button", variant: G ? "secondary" : "primary", className: a.run, onClick: G ? Vt : () => {
              kt();
            }, children: [
              G ? /* @__PURE__ */ n(re, {}) : bt ? /* @__PURE__ */ n(St, {}) : /* @__PURE__ */ n(ae, {}),
              G ? "Stop" : bt ? "Run again" : "Run"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i("div", { className: a.flow, children: [
          /* @__PURE__ */ i("section", { className: a.node, "aria-label": "Lead agent", children: [
            /* @__PURE__ */ i("div", { className: a.nodeRow, children: [
              /* @__PURE__ */ n("span", { ref: Q, className: a.nodeMark, "aria-hidden": "true", children: r.mark }),
              /* @__PURE__ */ i("span", { className: a.nodeName, children: [
                r.name,
                /* @__PURE__ */ n("span", { className: a.nodeRole, children: "Lead" })
              ] }),
              /* @__PURE__ */ i("span", { className: a.nodeStatus, children: [
                /* @__PURE__ */ n(F, { id: Nt.text, className: a.statusInner, children: /* @__PURE__ */ n(ut, { status: Nt }) }),
                p.startedAt !== null && /* @__PURE__ */ n(ft, { from: p.startedAt, to: p.endedAt, className: `${a.tabular} ${a.nodeTime}` })
              ] })
            ] }),
            /* @__PURE__ */ i("div", { className: a.nodeBody, children: [
              /* @__PURE__ */ n(nt, { open: p.status === "idle", unmountClosed: !0, as: "p", className: a.hint, children: /* @__PURE__ */ i("span", { className: a.hintInner, children: [
                "Writes a plan, then splits it across ",
                e.length,
                " subagents."
              ] }) }),
              /* @__PURE__ */ n("ol", { className: a.plan, "aria-label": "Plan", children: [
                ...B && B.run !== p.run ? B.rows.map((g) => ({ ...g, run: B.run, open: !1 })) : [],
                ...Gt.map((g) => ({ ...g, run: p.run, open: !0 }))
              ].map(({ subtask: g, lane: v, run: T, open: R }) => /* @__PURE__ */ n(ws, { subtask: g, lane: v, open: R }, `${T}:${g.id}`)) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: a.lanes, style: { "--count": e.length }, children: p.lanes.map((g, v) => /* @__PURE__ */ n(
            fs,
            {
              lane: g,
              index: v,
              place: Et(p, g, $),
              open: M[v] ?? !1,
              onToggle: () => S((T) => T.map((R, ot) => ot === v ? !R : R)),
              laneRef: (T) => {
                K.current[v] = T;
              }
            },
            g.worker.id
          )) }),
          /* @__PURE__ */ i("section", { ref: H, className: a.node, "aria-label": "Summary", children: [
            /* @__PURE__ */ i("div", { className: a.nodeRow, children: [
              /* @__PURE__ */ n("span", { className: a.nodeMark, "aria-hidden": "true", children: r.mark }),
              /* @__PURE__ */ n("span", { className: a.nodeName, children: "Summary" }),
              /* @__PURE__ */ n("span", { className: a.nodeStatus, children: /* @__PURE__ */ n(F, { id: $t.text, className: a.statusInner, children: /* @__PURE__ */ n(ut, { status: $t }) }) })
            ] }),
            /* @__PURE__ */ i("div", { className: a.nodeBody, children: [
              /* @__PURE__ */ n(F, { id: U, as: "div", className: U === "summary" ? a.summaryBox : a.hint, children: U === "summary" ? /* @__PURE__ */ n(_s, { text: p.summary }) : U === "stopped" ? "Stopped before the lead could merge the results." : "The lead merges what the subagents return here." }),
              D && /* @__PURE__ */ n(nt, { open: p.status === "done", appear: !0, unmountClosed: !0, delay: 40, className: a.totalsWrap, children: /* @__PURE__ */ i("div", { className: a.totals, children: [
                /* @__PURE__ */ i("dl", { className: a.stats, children: [
                  /* @__PURE__ */ i("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Tokens" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: Ht(D.tokens) })
                  ] }),
                  /* @__PURE__ */ i("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Cost" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: ts(D.cost) })
                  ] }),
                  /* @__PURE__ */ i("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Wall time" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: et(D.wallMs) })
                  ] }),
                  /* @__PURE__ */ i("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "In sequence" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: et(D.sequentialMs) })
                  ] })
                ] }),
                /* @__PURE__ */ i("div", { className: a.speedRow, children: [
                  /* @__PURE__ */ i("span", { className: a.speed, children: [
                    /* @__PURE__ */ n(le, {}),
                    D.speed
                  ] }),
                  /* @__PURE__ */ n(jn, { text: D.summary })
                ] })
              ] }) })
            ] })
          ] }),
          /* @__PURE__ */ n(is, { mark: Q, summary: H, lanes: K, colors: Kt, on: jt, handle: V, reduced: x })
        ] }),
        /* @__PURE__ */ n("p", { className: a.srOnly, role: "status", "aria-live": "polite", "data-ao-live": "", children: p.announcement })
      ]
    }
  ) });
}
export {
  Is as AgentOrchestrator
};
