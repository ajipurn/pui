import "./agent-orchestrator.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as i, Fragment as R } from "react/jsx-runtime";
/* empty css                               */
import { useState as S, useRef as b, useEffect as it, createContext as Zt, useContext as Jt, useLayoutEffect as T, useMemo as ht, useId as Xt } from "react";
import { Button as St } from "./button.js";
import { u as Yt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as te } from "./segmented-control.js";
import { S as ee, T as ne } from "./chunks/spring-D7E6BJgv.js";
import { S as se } from "./chunks/swap-HkFMuNJ0.js";
function V({ size: t = 14, children: e, className: r }) {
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
const ae = () => /* @__PURE__ */ n(V, { children: /* @__PURE__ */ n("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), re = () => /* @__PURE__ */ n(V, { children: /* @__PURE__ */ n("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Ct = () => /* @__PURE__ */ i(V, { children: [
  /* @__PURE__ */ n("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ n("path", { d: "M3 3v5h5" })
] }), oe = ({ className: t }) => /* @__PURE__ */ n(V, { className: t, children: /* @__PURE__ */ n("path", { d: "m6 9 6 6 6-6" }) }), le = () => /* @__PURE__ */ n(V, { children: /* @__PURE__ */ n("path", { d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }) }), ce = () => /* @__PURE__ */ i("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ n("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
  /* @__PURE__ */ n("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
] }), ie = () => /* @__PURE__ */ n("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ n("path", { d: "M20 6 9 17l-5-5" }) }), de = () => /* @__PURE__ */ i("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("path", { d: "M12 8v4" }),
  /* @__PURE__ */ n("path", { d: "M12 16h.01" })
] }), ue = {
  search: /* @__PURE__ */ i(R, { children: [
    /* @__PURE__ */ n("path", { d: "m21 21-4.34-4.34" }),
    /* @__PURE__ */ n("circle", { cx: "11", cy: "11", r: "8" })
  ] }),
  fetch: /* @__PURE__ */ i(R, { children: [
    /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ n("path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }),
    /* @__PURE__ */ n("path", { d: "M2 12h20" })
  ] }),
  read: /* @__PURE__ */ i(R, { children: [
    /* @__PURE__ */ n("path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }),
    /* @__PURE__ */ n("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ n("path", { d: "M10 9H8" }),
    /* @__PURE__ */ n("path", { d: "M16 13H8" }),
    /* @__PURE__ */ n("path", { d: "M16 17H8" })
  ] }),
  write: /* @__PURE__ */ i(R, { children: [
    /* @__PURE__ */ n("path", { d: "M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" }),
    /* @__PURE__ */ n("path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }),
    /* @__PURE__ */ n("path", { d: "M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" })
  ] }),
  tool: /* @__PURE__ */ n("path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" })
}, he = (t) => {
  const e = t.toLowerCase();
  return e.includes("search") ? "search" : e.includes("fetch") || e.includes("browse") || e.includes("page") ? "fetch" : e.includes("read") ? "read" : e.includes("write") || e.includes("edit") ? "write" : "tool";
}, Rt = ({ tool: t }) => /* @__PURE__ */ n(V, { children: ue[he(t)] }), pe = "_root_1nb3k_1", me = "_srOnly_1nb3k_39", ge = "_tabular_1nb3k_49", fe = "_header_1nb3k_55", ke = "_goal_1nb3k_64", _e = "_toolbar_1nb3k_72", be = "_limit_1nb3k_80", ye = "_limitLabel_1nb3k_87", xe = "_run_1nb3k_92", we = "_laneButton_1nb3k_96", Ne = "_flow_1nb3k_102", $e = "_swapBox_1nb3k_112", ve = "_node_1nb3k_124", Me = "_nodeRow_1nb3k_130", Ie = "_nodeMark_1nb3k_138", Te = "_laneMark_1nb3k_154", Ae = "_nodeName_1nb3k_158", Se = "_nodeRole_1nb3k_166", Ce = "_nodeStatus_1nb3k_172", Re = "_statusInner_1nb3k_182", Le = "_nodeTime_1nb3k_189", Be = "_activityIcon_1nb3k_195", De = "_logIcon_1nb3k_204", Ee = "_nodeBody_1nb3k_210", He = "_hint_1nb3k_215", Oe = "_hintInner_1nb3k_220", We = "_plan_1nb3k_224", Fe = "_planItem_1nb3k_232", Pe = "_planInner_1nb3k_236", Ve = "_planDot_1nb3k_245", ze = "_planText_1nb3k_253", qe = "_chunk_1nb3k_258", Qe = "_lanes_1nb3k_270", Ke = "_lane_1nb3k_96", je = "_laneHead_1nb3k_340", Ge = "_laneModel_1nb3k_364", Ue = "_laneTime_1nb3k_372", Ze = "_laneMetrics_1nb3k_389", Je = "_laneTitle_1nb3k_393", Xe = "_laneTitleText_1nb3k_413", Ye = "_activity_1nb3k_195", tn = "_activityLabel_1nb3k_430", en = "_output_1nb3k_438", nn = "_clip_1nb3k_454", sn = "_ticker_1nb3k_461", an = "_tickerText_1nb3k_472", rn = "_laneFoot_1nb3k_488", on = "_dot_1nb3k_509", ln = "_chevron_1nb3k_517", cn = "_collapse_1nb3k_529", dn = "_transcript_1nb3k_534", un = "_logEmpty_1nb3k_540", hn = "_log_1nb3k_204", pn = "_logRow_1nb3k_555", mn = "_logMain_1nb3k_572", gn = "_logTitle_1nb3k_577", fn = "_logTarget_1nb3k_583", kn = "_logDetail_1nb3k_587", _n = "_logTime_1nb3k_596", bn = "_totalsWrap_1nb3k_602", yn = "_summaryBox_1nb3k_606", xn = "_summaryText_1nb3k_610", wn = "_totals_1nb3k_602", Nn = "_stats_1nb3k_639", $n = "_speedRow_1nb3k_662", vn = "_speed_1nb3k_662", Mn = "_copy_1nb3k_683", In = "_wires_1nb3k_698", Tn = "_trunk_1nb3k_707", An = "_branch_1nb3k_713", Sn = "_port_1nb3k_726", Cn = "_pulse_1nb3k_740", Rn = "_gIdle_1nb3k_748", Ln = "_gTrack_1nb3k_754", Bn = "_gArc_1nb3k_760", Dn = "_spin_1nb3k_767", En = "_gDone_1nb3k_778", Hn = "_gError_1nb3k_782", On = "_gInk_1nb3k_786", Wn = "_gInkDot_1nb3k_794", Fn = "_gQueued_1nb3k_798", Pn = "_gHands_1nb3k_805", Vn = "_gStop_1nb3k_813", zn = "_shimmer_1nb3k_819", qn = "_shimmerStage_1nb3k_825", Qn = "_shimmerLabel_1nb3k_834", a = {
  root: pe,
  srOnly: me,
  tabular: ge,
  header: fe,
  goal: ke,
  toolbar: _e,
  limit: be,
  limitLabel: ye,
  run: xe,
  laneButton: we,
  flow: Ne,
  swapBox: $e,
  node: ve,
  nodeRow: Me,
  nodeMark: Ie,
  laneMark: Te,
  nodeName: Ae,
  nodeRole: Se,
  nodeStatus: Ce,
  statusInner: Re,
  nodeTime: Le,
  activityIcon: Be,
  logIcon: De,
  nodeBody: Ee,
  hint: He,
  hintInner: Oe,
  plan: We,
  planItem: Fe,
  planInner: Pe,
  planDot: Ve,
  planText: ze,
  chunk: qe,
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
  logDetail: kn,
  logTime: _n,
  totalsWrap: bn,
  summaryBox: yn,
  summaryText: xn,
  totals: wn,
  stats: Nn,
  speedRow: $n,
  speed: vn,
  copy: Mn,
  wires: In,
  trunk: Tn,
  branch: An,
  port: Sn,
  pulse: Cn,
  gIdle: Rn,
  gTrack: Ln,
  gArc: Bn,
  spin: Dn,
  gDone: En,
  gError: Hn,
  gInk: On,
  gInkDot: Wn,
  gQueued: Fn,
  gHands: Pn,
  gStop: Vn,
  shimmer: zn,
  shimmerStage: qn,
  shimmerLabel: Qn
}, Kn = { idle: "Copy summary", copied: "Copied", failed: "Failed" };
function jn({ text: t }) {
  const [e, r] = S("idle"), s = b(0);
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
  return /* @__PURE__ */ i(R, { children: [
    /* @__PURE__ */ i(St, { type: "button", variant: "ghost", size: "sm", className: a.copy, "aria-label": "Copy summary", "data-copy-state": e, onClick: o, children: [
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
}), Lt = (t) => ({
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
}), Un = ["starting", "working", "error"], Bt = ["done", "failed"], Dt = (t) => Un.includes(t.phase), F = (t, e, r = {}) => {
  let s = t.length - 1;
  for (; s >= 0 && !(t[s].kind === "tool" && t[s].end === null); ) s--;
  return s < 0 ? t : t.map((o, c) => c === s && o.kind === "tool" ? { ...o, end: e, ...r } : o);
}, et = (t) => `${(Math.max(0, t) / 1e3).toFixed(1)}s`, st = (t) => {
  const e = t.lanes.reduce((l, u) => l + u.tokens, t.leadTokens), r = t.lanes.reduce((l, u) => l + u.cost, t.leadCost), s = t.startedAt !== null && t.endedAt !== null ? t.endedAt - t.startedAt : 0, o = t.lanes.reduce((l, u) => l + (u.dispatchedAt !== null && u.endedAt !== null ? u.endedAt - u.dispatchedAt : 0), 0), c = t.firstDispatchAt !== null && t.lastReturnAt !== null ? t.lastReturnAt - t.firstDispatchAt : 0, d = s - c + o;
  return { tokens: e, cost: r, wallMs: s, sequentialMs: d, speedup: s > 0 ? d / s : 1 };
}, Et = (t) => {
  const { speedup: e } = st(t);
  return e < 1.05 ? "About the same as running in sequence" : `${e.toFixed(1)}x faster than running in sequence`;
};
function B(t, e, r) {
  const s = t.lanes.findIndex((c) => c.subtask?.id === e);
  if (s < 0) return t;
  const o = t.lanes.slice();
  return o[s] = r(o[s]), { ...t, lanes: o };
}
const Z = (t, e) => t.lanes.find((r) => r.subtask?.id === e);
function vt(t, e) {
  return t.lanes.some((s) => s.subtask && !Bt.includes(s.phase)) ? t : { ...t, status: "merging", lastReturnAt: e };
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
        ...B(t, e.subtaskId, (c) => ({ ...c, phase: "starting", dispatchedAt: r })),
        status: "running",
        dispatching: !0,
        firstDispatchAt: t.firstDispatchAt ?? r,
        announcement: s ? `Plan ready. Dispatching ${t.plan.length} subtasks.` : t.announcement
      };
    }
    case "tool":
      return B(t, e.subtaskId, (s) => ({
        ...s,
        phase: "working",
        reached: !0,
        tool: { name: e.tool, target: e.target, attempt: s.attempt },
        attempt: 1,
        toolCalls: s.toolCalls + 1,
        log: [...F(s.log, r), { kind: "tool", tool: e.tool, target: e.target, start: r, end: null, failed: !1 }]
      }));
    case "toolResult":
      return B(t, e.subtaskId, (s) => ({ ...s, log: F(s.log, r, { detail: e.detail }) }));
    case "output": {
      const s = t.nextKey;
      return { ...B(t, e.subtaskId, (c) => ({
        ...c,
        line: e.newLine || !c.line ? { key: s, text: e.delta } : { key: c.line.key, text: c.line.text + e.delta }
      })), nextKey: s + 1 };
    }
    case "usage":
      return e.subtaskId ? B(t, e.subtaskId, (s) => ({ ...s, tokens: s.tokens + e.tokens, cost: s.cost + e.cost })) : { ...t, leadTokens: t.leadTokens + e.tokens, leadCost: t.leadCost + e.cost };
    case "error": {
      const s = Z(t, e.subtaskId), o = B(t, e.subtaskId, (d) => ({
        ...d,
        phase: "error",
        error: { message: e.message, retryAt: e.retryInMs !== void 0 ? r + e.retryInMs : null },
        log: F(d.log, r, { detail: e.message, failed: !0 })
      })), c = e.retryInMs !== void 0 ? " Retrying." : "";
      return { ...o, announcement: s ? `${s.worker.name} hit an error: ${e.message}.${c}` : t.announcement };
    }
    case "retry": {
      const s = Z(t, e.subtaskId), o = t.nextKey;
      return { ...B(t, e.subtaskId, (d) => {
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
      const s = B(t, e.subtaskId, (d) => ({
        ...d,
        phase: "done",
        endedAt: r,
        tool: null,
        error: null,
        result: e.text,
        log: [...F(d.log, r), { kind: "result", text: e.text }]
      })), o = Z(t, e.subtaskId), c = s.lanes.filter((d) => d.phase === "done").length;
      return vt({ ...s, announcement: o ? `${o.worker.name} returned. ${c} of ${s.plan.length} done.` : t.announcement }, r);
    }
    case "fail": {
      const s = Z(t, e.subtaskId), o = B(t, e.subtaskId, (c) => ({
        ...c,
        phase: "failed",
        endedAt: r,
        tool: null,
        error: { message: e.message, retryAt: null },
        log: [...F(c.log, r, { failed: !0 }), { kind: "fail", message: e.message }]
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
      return { ...s, announcement: `Done in ${et(st(s).wallMs)}, ${Et(s)}.` };
    }
  }
}
function Jn(t, e) {
  switch (e.type) {
    case "start":
      return {
        ...Lt(e.workers),
        run: t.run + 1,
        status: "planning",
        startedAt: e.at,
        announcement: "Planning."
      };
    case "event":
      return t.status === "idle" || t.status === "done" || t.status === "stopped" ? t : Zn(t, e.event, e.at);
    case "stop": {
      if (t.status === "idle" || t.status === "done" || t.status === "stopped") return t;
      const r = t.lanes.map((s) => !s.subtask || Bt.includes(s.phase) || s.phase === "waiting" ? s : { ...s, phase: "stopped", endedAt: s.dispatchedAt !== null ? e.at : null, tool: null, log: F(s.log, e.at) });
      return { ...t, lanes: r, status: "stopped", endedAt: e.at, announcement: "Stopped" };
    }
  }
}
function Ht(t, e, r) {
  return e.phase !== "planned" || !t.dispatching || t.status !== "running" || t.lanes.filter(Dt).length < r ? null : t.plan.filter((c) => t.lanes.some((d) => d.subtask?.id === c.id && d.phase === "planned")).findIndex((c) => c.id === e.subtask?.id) + 1;
}
const Xn = (t) => {
  if (t === 1) return "next";
  const e = t % 100, r = e >= 11 && e <= 13 ? "th" : ["th", "st", "nd", "rd"][t % 10] ?? "th";
  return `${t}${r}`;
}, Ot = (t) => t < 1e3 ? String(Math.round(t)) : `${(t / 1e3).toFixed(1)}k`, Yn = (t) => `$${t.toFixed(3)}`, ts = (t) => `$${t.toFixed(2)}`;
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
const ns = 25, Wt = Zt(!1), W = () => Jt(Wt), pt = "cubic-bezier(0.22, 1, 0.36, 1)", dt = "cubic-bezier(0.16, 1, 0.3, 1)", J = /* @__PURE__ */ new Set();
let X = 0;
function Ft(t) {
  return J.add(t), t(performance.now()), X || (X = window.setInterval(() => J.forEach((e) => e(performance.now())), 50)), () => {
    J.delete(t), J.size || (clearInterval(X), X = 0);
  };
}
function P({ id: t, className: e, attrs: r, as: s = "span", children: o }) {
  return /* @__PURE__ */ n(
    se,
    {
      swapKey: t,
      as: s,
      reduced: W(),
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
  const _ = W(), f = b(null), x = b(null), h = b(!0), k = b(() => {
  }), [w, $] = S(t || !s);
  t && !w && $(!0);
  const N = b(null), p = b(null);
  return T(() => {
    const m = f.current;
    if (!m) return;
    const y = h.current;
    if (h.current = !1, p.current === t) return;
    p.current = t;
    const M = () => {
      m.style.height = t ? "auto" : "0px", m.style.opacity = t ? "1" : "0", !t && s && $(!1);
    };
    if (N.current?.cancel(), y && !(e && t) || _) {
      x.current?.t.stop(), M();
      return;
    }
    const C = y ? 0 : m.getBoundingClientRect().height;
    m.style.height = "auto";
    const D = t ? m.scrollHeight : 0;
    if (m.style.height = `${C}px`, !x.current) {
      const O = new ee(C, { omega: ns, eps: 0.3 }), K = new ne((z) => (O.step(z), f.current && (f.current.style.height = `${O.x}px`), O.resting ? (k.current(), !1) : !0));
      x.current = { s: O, t: K };
    }
    const { s: H, t: q } = x.current;
    y && H.snap(C), H.target = D, k.current = M;
    const Q = y ? 0 : Number(getComputedStyle(m).opacity);
    m.style.opacity = t ? "1" : "0", N.current = m.animate([{ opacity: Q }, { opacity: t ? 1 : 0 }], {
      duration: t ? 150 : 100,
      delay: t ? r : 0,
      easing: t ? dt : pt,
      fill: "backwards"
    }), q.kick();
  }, [t, _]), T(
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
  const r = W(), s = !e || r, [o, c] = S(s ? t : Math.min(1, t)), d = s ? t : o;
  return T(() => {
    if (s || o >= t) return;
    const l = setTimeout(() => c((u) => Math.min(t, u + 1)), ss);
    return () => clearTimeout(l);
  }, [s, o, t]), Math.min(t, s ? d : o);
}
function as({ text: t, streaming: e }) {
  const r = ht(() => mt(t), [t]), s = gt(r.length, e);
  return /* @__PURE__ */ n(R, { children: r.slice(0, s).map((o, c) => /* @__PURE__ */ n("span", { className: a.chunk, children: o }, c)) });
}
function It({ text: t, streaming: e, settled: r }) {
  const s = W(), o = ht(() => mt(t), [t]), c = gt(o.length, e && !r), d = b(null), l = b(null), [u, _] = S(0), [f, x] = S(!0);
  return T(() => {
    const h = l.current, k = d.current;
    if (!h || !k || r) return;
    const w = Math.max(0, Math.ceil(h.scrollWidth - k.clientWidth));
    w !== u && (x(s), _(w));
  }, [c, r, u, s]), /* @__PURE__ */ n("span", { ref: d, className: a.ticker, "data-settled": r || void 0, "data-shifted": !r && u > 0 ? "" : void 0, children: /* @__PURE__ */ n(
    "span",
    {
      ref: l,
      className: a.tickerText,
      "data-still": f || void 0,
      style: !r && u > 0 ? { transform: `translateX(-${u}px)` } : void 0,
      onTransitionEnd: () => x(!0),
      children: o.slice(0, c).map((h, k) => /* @__PURE__ */ n("span", { children: h }, k))
    }
  ) });
}
function Tt({ value: t, format: e, className: r }) {
  const s = W(), o = b(null), c = b({ shown: t, target: t, raf: 0, last: 0 }), d = b(e);
  return d.current = e, T(() => {
    const l = c.current, u = o.current;
    if (!u) return;
    if (l.target = t, s || l.shown === t || t < l.shown) {
      cancelAnimationFrame(l.raf), l.raf = 0, l.shown = t, u.textContent = d.current(t);
      return;
    }
    if (l.raf) return;
    l.last = performance.now();
    const _ = (f) => {
      const x = Math.max(0, f - l.last);
      l.last = f, l.shown += (l.target - l.shown) * (1 - Math.exp(-x / 75)), Math.abs(l.target - l.shown) <= Math.max(Math.abs(l.target) * 2e-4, 1e-7) && (l.shown = l.target), u.textContent = d.current(l.shown), l.raf = l.shown === l.target ? 0 : requestAnimationFrame(_);
    };
    l.raf = requestAnimationFrame(_);
  }, [t, s]), T(() => {
    o.current && (o.current.textContent = d.current(c.current.shown));
    const l = c.current;
    return () => cancelAnimationFrame(l.raf);
  }, []), /* @__PURE__ */ n("span", { ref: o, className: r });
}
function ft({ from: t, to: e, className: r }) {
  const s = b(null);
  return T(() => {
    const o = s.current;
    if (!o) return;
    const c = (d) => {
      o.textContent = et(t === null ? 0 : (e ?? d) - t);
    };
    return t === null || e !== null ? c(performance.now()) : Ft(c);
  }, [t, e]), /* @__PURE__ */ n("span", { ref: s, className: r });
}
function rs({ at: t, className: e }) {
  const r = b(null);
  return T(() => {
    const s = r.current;
    if (s)
      return Ft((o) => {
        s.textContent = `${Math.max(1, Math.ceil((t - o) / 1e3))}s`;
      });
  }, [t]), /* @__PURE__ */ n("span", { ref: r, className: e });
}
function Pt({ children: t }) {
  return W() ? /* @__PURE__ */ n(R, { children: t }) : /* @__PURE__ */ n("span", { className: a.shimmer, "data-state": "active", "aria-busy": "true", children: /* @__PURE__ */ n("span", { className: a.shimmerStage, children: /* @__PURE__ */ n("span", { className: a.shimmerLabel, children: t }) }) });
}
function os() {
  const t = W(), e = b(null);
  return T(() => {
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
const I = 8, Y = 18, ls = 460;
function cs(t, e, r, s) {
  if (!s.length) return null;
  const o = t.getBoundingClientRect(), c = (m) => {
    const y = m.getBoundingClientRect();
    return { left: y.left - o.left, top: y.top - o.top, right: y.right - o.left, bottom: y.bottom - o.top, width: y.width };
  }, d = c(e), l = Math.floor(d.left + d.width / 2) + 0.5, u = d.bottom + 6, _ = c(r).top - 6, f = s.map(c);
  if (!(getComputedStyle(t).getPropertyValue("--ao-layout").trim() === "wide"))
    return {
      width: o.width,
      height: o.height,
      trunk: `M${l} ${u}V${_}`,
      lanes: f.map((m) => {
        const y = m.top + 21.5;
        return {
          top: `M${l} ${y}H${m.left}`,
          bottom: null,
          ports: [[m.left + 0.5, y]],
          down: `M${l} ${u}V${y}H${m.left}`,
          up: `M${m.left} ${y}H${l}V${_}`
        };
      })
    };
  const h = Math.min(...f.map((m) => m.top)) - 19.5, k = Math.max(...f.map((m) => m.bottom)) + 20.5, w = f.map((m) => Math.floor(m.left + m.width / 2) + 0.5), $ = w[w.length - 1], N = `M${l} ${u}V${h - I}Q${l} ${h} ${l + I} ${h}`, p = `H${l + I}Q${l} ${k} ${l} ${k + I}V${_}`;
  return {
    width: o.width,
    height: o.height,
    trunk: `${N}H${$ - I}M${$ - I} ${k}${p}`,
    lanes: f.map((m, y) => {
      const M = w[y], C = y === w.length - 1, D = C ? `H${M - I}Q${M} ${h} ${M} ${h + I}V${m.top}` : `H${M}V${m.top}`, H = C ? `V${k - I}Q${M} ${k} ${M - I} ${k}` : `V${k}`;
      return {
        top: C ? `M${M - I} ${h}Q${M} ${h} ${M} ${h + I}V${m.top}` : `M${M} ${h}V${m.top}`,
        bottom: `M${M} ${m.bottom}${H}`,
        ports: [
          [M, m.top + 0.5],
          [M, m.bottom - 0.5]
        ],
        down: `${N}${D}`,
        up: `M${M} ${m.bottom}${H}${p}`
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
  const l = b(null), [u, _] = S(null), f = b(null), x = b("");
  return T(() => {
    const h = l.current?.parentElement;
    if (!h) return;
    const k = () => {
      const $ = (r.current ?? []).filter((m) => !!m);
      if (!t.current || !e.current) return;
      const N = cs(h, t.current, e.current, $), p = JSON.stringify(N);
      p !== x.current && (x.current = p, f.current = N, _(N));
    };
    k();
    const w = new ResizeObserver(k);
    w.observe(h);
    for (const $ of r.current ?? []) $ && w.observe($);
    return t.current && w.observe(t.current), e.current && w.observe(e.current), () => w.disconnect();
  }, [t, e, r, s.length]), T(() => {
    c.current = {
      pulse(h, k) {
        const w = f.current, $ = l.current;
        if (d || !w || !$ || !w.lanes[h]) return;
        const N = document.createElementNS("http://www.w3.org/2000/svg", "path");
        N.setAttribute("d", k === "down" ? w.lanes[h].down : w.lanes[h].up), N.setAttribute("class", a.pulse), $.appendChild(N);
        const p = N.getTotalLength();
        N.style.stroke = s[h], N.style.strokeDasharray = `${Y}, ${p + Y}`, N.style.strokeDashoffset = String(Y);
        const m = N.animate([{ strokeDashoffset: Y }, { strokeDashoffset: -p }], {
          duration: ls,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "forwards"
        }), y = () => N.remove();
        m.onfinish = y, m.oncancel = y;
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
      children: u && /* @__PURE__ */ i(R, { children: [
        /* @__PURE__ */ n("path", { d: u.trunk, className: a.trunk }),
        u.lanes.map((h, k) => /* @__PURE__ */ i("g", { style: { "--wire": s[k] }, children: [
          /* @__PURE__ */ n("path", { d: h.top, className: a.branch, "data-on": o[k]?.top || void 0 }),
          h.bottom && /* @__PURE__ */ n("path", { d: h.bottom, className: a.branch, "data-on": o[k]?.bottom || void 0 })
        ] }, k)),
        u.lanes.map((h, k) => /* @__PURE__ */ n("g", { style: { "--wire": s[k] }, children: h.ports.map(([w, $], N) => /* @__PURE__ */ n("circle", { cx: w, cy: $, r: 3.5, className: a.port, "data-on": (N === 0 ? o[k]?.top : o[k]?.bottom) || void 0 }, N)) }, k))
      ] })
    }
  );
}
const ds = 4, kt = (t) => `var(--pui-series-${t % ds + 1})`;
function ut({ status: t, tool: e, children: r }) {
  return /* @__PURE__ */ i(R, { children: [
    /* @__PURE__ */ n("span", { className: a.activityIcon, children: t.glyph === "tool" ? /* @__PURE__ */ n(Rt, { tool: e ?? "" }) : /* @__PURE__ */ n(tt, { kind: t.glyph }) }),
    r ?? (t.shimmer ? /* @__PURE__ */ n(Pt, { children: t.text }) : /* @__PURE__ */ n("span", { children: t.text }))
  ] });
}
function us(t, e) {
  switch (t.status) {
    case "idle":
      return { glyph: "idle", text: "Ready" };
    case "planning":
      return { glyph: "spin", text: "Planning", shimmer: !0 };
    case "running": {
      const r = t.lanes.filter(Dt).length, s = t.lanes.filter((o) => Ht(t, o, e) !== null).length;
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
  if (t.phase === "done" && t.result !== null) return { key: "result", node: /* @__PURE__ */ n(It, { text: t.result, streaming: !1, settled: !0 }) };
  if (t.line) {
    const s = t.phase === "working" || t.phase === "starting";
    return { key: `line:${t.line.key}`, node: /* @__PURE__ */ n(It, { text: t.line.text, streaming: s, settled: !s }) };
  }
  const r = t.subtask.instruction ?? t.subtask.title;
  return { key: `brief:${r}`, tone: "muted", node: e(r) };
}
function gs({ row: t }) {
  switch (t.kind) {
    case "tool":
      return /* @__PURE__ */ i("li", { className: a.logRow, "data-tone": t.failed ? "danger" : void 0, children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: t.failed ? /* @__PURE__ */ n(tt, { kind: "error" }) : /* @__PURE__ */ n(Rt, { tool: t.tool }) }),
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
        /* @__PURE__ */ n("span", { className: a.logIcon, children: /* @__PURE__ */ n(Ct, {}) }),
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
  const d = Xt(), l = ps(t, r), u = ms(t), _ = t.subtask?.title ?? "Unassigned", f = t.dispatchedAt !== null;
  return /* @__PURE__ */ i("div", { ref: c, className: a.lane, "data-phase": r !== null ? "queued" : t.phase, style: { "--lane": kt(e) }, children: [
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: a.laneButton,
        "aria-expanded": s,
        "aria-controls": d,
        "aria-label": `${_}, ${t.worker.name}. ${l.label}. ${s ? "Hide" : "Show"} transcript`,
        onClick: o,
        children: [
          /* @__PURE__ */ i("span", { className: a.laneHead, children: [
            /* @__PURE__ */ n("span", { className: a.laneMark, "aria-hidden": "true", children: t.worker.mark }),
            /* @__PURE__ */ n("span", { className: a.laneModel, children: t.worker.name }),
            /* @__PURE__ */ n("span", { className: a.laneTime, "data-hidden": !f || void 0, children: /* @__PURE__ */ n(ft, { from: t.dispatchedAt, to: t.endedAt, className: a.tabular }) })
          ] }),
          /* @__PURE__ */ n("span", { className: a.laneTitle, "data-muted": !t.subtask || void 0, children: /* @__PURE__ */ n(P, { id: _, className: a.laneTitleText, children: _ }) }),
          /* @__PURE__ */ n(P, { id: l.key, className: a.activity, attrs: { "data-tone": l.tone }, children: /* @__PURE__ */ n(ut, { status: l, tool: t.tool?.name, children: /* @__PURE__ */ n("span", { className: a.activityLabel, children: l.key === "error" && t.error?.retryAt != null ? /* @__PURE__ */ i(R, { children: [
            "Failed, retrying in ",
            /* @__PURE__ */ n(rs, { at: t.error.retryAt, className: a.tabular })
          ] }) : l.shimmer ? /* @__PURE__ */ n(Pt, { children: l.text }) : l.text }) }) }),
          /* @__PURE__ */ n(P, { id: u.key, className: a.output, attrs: { "data-tone": u.tone }, children: u.node }),
          /* @__PURE__ */ i("span", { className: a.laneFoot, children: [
            /* @__PURE__ */ i("span", { className: a.laneMetrics, "data-hidden": !f || void 0, children: [
              /* @__PURE__ */ i("span", { children: [
                /* @__PURE__ */ n(Tt, { value: t.tokens, format: Ot, className: a.tabular }),
                " tokens"
              ] }),
              /* @__PURE__ */ n("span", { className: a.dot, "aria-hidden": "true" }),
              /* @__PURE__ */ n(Tt, { value: t.cost, format: Yn, className: a.tabular })
            ] }),
            /* @__PURE__ */ n(oe, { className: a.chevron })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ n(nt, { open: s, id: d, className: a.collapse, children: /* @__PURE__ */ n("div", { className: a.transcript, children: t.subtask ? t.log.length ? /* @__PURE__ */ n("ol", { className: a.log, children: t.log.map((x, h) => /* @__PURE__ */ n(gs, { row: x }, h)) }) : /* @__PURE__ */ n("p", { className: a.logEmpty, children: "No tool calls yet." }) : /* @__PURE__ */ n("p", { className: a.logEmpty, children: "This lane has no subtask yet." }) }) })
  ] });
}
function ks({ text: t }) {
  const e = ht(() => {
    const l = t.split(`
`).filter((_) => _.trim()), u = [];
    for (const _ of l) {
      const f = _.startsWith("- ");
      u.push({ list: f, chunks: mt(f ? _.slice(2) : _) });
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
    const _ = [];
    let f = l;
    for (; f < c.length && c[f].list; f++)
      c[f].chunks.length && _.push(
        /* @__PURE__ */ n("li", { children: c[f].chunks.map((x, h) => /* @__PURE__ */ n("span", { className: a.chunk, children: x }, h)) }, f)
      );
    d.push(/* @__PURE__ */ n("ul", { children: _ }, l)), l = f - 1;
  }
  return /* @__PURE__ */ n("div", { className: a.summaryText, children: d });
}
const At = (t) => t.plan.map((e) => ({ subtask: e, lane: t.lanes.findIndex((r) => r.subtask?.id === e.id) }));
function _s({ subtask: t, lane: e, open: r }) {
  return /* @__PURE__ */ n(nt, { open: r, appear: !0, unmountClosed: !0, as: "li", className: a.planItem, children: /* @__PURE__ */ i("span", { className: a.planInner, children: [
    /* @__PURE__ */ n("span", { className: a.planDot, "aria-hidden": "true", style: { "--lane": kt(Math.max(0, e)) } }),
    /* @__PURE__ */ n("span", { className: a.planText, children: /* @__PURE__ */ n(as, { text: t.instruction ?? t.title, streaming: !0 }) })
  ] }) });
}
const bs = (t) => t.split(`
`).map((e) => e.trim()).filter(Boolean).join(`
`);
function Ts({
  goal: t,
  workers: e,
  lead: r,
  run: s,
  plan: o,
  concurrency: c,
  defaultConcurrency: d,
  onConcurrencyChange: l,
  autoStart: u = !1,
  onComplete: _,
  className: f
}) {
  const x = Yt(), h = Math.max(1, Math.min(4, e.length)), [k, w] = S(() => Math.min(h, Math.max(1, d ?? h))), $ = Math.min(h, Math.max(1, c ?? k)), N = b($);
  N.current = $;
  const [p, m] = S(() => Lt(e)), y = b(p), [M, C] = S(() => e.map(() => !1)), [D, H] = S(null), q = b(null), Q = b(null), O = b(null), K = b([]), z = b(null), j = b(null), _t = b(!1), at = b({ goal: t, plan: o, workers: e, run: s, onComplete: _ });
  at.current = { goal: t, plan: o, workers: e, run: s, onComplete: _ };
  const rt = (g) => {
    y.current = Jn(y.current, g), m(y.current);
  }, bt = (g) => y.current.lanes.findIndex((v) => v.subtask?.id === g), Vt = (g) => {
    rt({ type: "event", at: performance.now(), event: g }), g.type === "dispatch" && z.current?.pulse(bt(g.subtaskId), "down"), g.type === "result" && z.current?.pulse(bt(g.subtaskId), "up"), g.type === "done" && at.current.onComplete?.(es(y.current));
  }, yt = async () => {
    j.current?.abort();
    const g = new AbortController();
    j.current = g, _t.current = !0;
    const { goal: v, plan: A, workers: L, run: ot } = at.current, lt = y.current;
    H(lt.plan.length ? { run: lt.run, rows: At(lt) } : null), rt({ type: "start", at: performance.now(), workers: L });
    try {
      const ct = ot({ goal: v, plan: A ?? [], workers: L, concurrency: () => N.current, signal: g.signal });
      for await (const Ut of ct) {
        if (g.signal.aborted) break;
        Vt(Ut);
      }
    } catch (ct) {
      g.signal.aborted || console.error(ct);
    }
  }, zt = () => {
    j.current?.abort(), rt({ type: "stop", at: performance.now() });
  };
  it(() => () => j.current?.abort(), []);
  const xt = b(x);
  xt.current = x, it(() => {
    const g = q.current;
    if (!g || !u) return;
    const v = new IntersectionObserver((A) => {
      A.some((L) => L.isIntersecting) && (v.disconnect(), !_t.current && !xt.current && !matchMedia("(prefers-reduced-motion: reduce)").matches && yt());
    });
    return v.observe(g), () => v.disconnect();
  }, [u]), T(() => {
    C((g) => g.length === e.length ? g : e.map((v, A) => g[A] ?? !1));
  }, [e.length]);
  const qt = (g) => {
    c === void 0 && w(g), l?.(g);
  }, G = p.status === "planning" || p.status === "running" || p.status === "merging" || p.status === "summarizing", wt = p.status === "done" || p.status === "stopped", Nt = us(p, $), $t = hs(p, o?.length ?? e.length), [E, Qt] = S(null);
  p.status === "done" && E?.run !== p.run && Qt({ ...st(p), run: p.run, speed: Et(p), summary: bs(p.summary) });
  const Kt = e.map((g, v) => kt(v)), jt = p.lanes.map((g) => ({ top: g.reached, bottom: g.phase === "done" })), Gt = At(p), U = p.summary ? "summary" : p.status === "stopped" ? "stopped" : "hint";
  return /* @__PURE__ */ n(Wt.Provider, { value: x, children: /* @__PURE__ */ i(
    "div",
    {
      ref: q,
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
                  onValueChange: (g) => qt(Number(g))
                }
              )
            ] }),
            /* @__PURE__ */ i(St, { type: "button", variant: G ? "secondary" : "primary", className: a.run, onClick: G ? zt : () => {
              yt();
            }, children: [
              G ? /* @__PURE__ */ n(re, {}) : wt ? /* @__PURE__ */ n(Ct, {}) : /* @__PURE__ */ n(ae, {}),
              G ? "Stop" : wt ? "Run again" : "Run"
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
                /* @__PURE__ */ n(P, { id: Nt.text, className: a.statusInner, children: /* @__PURE__ */ n(ut, { status: Nt }) }),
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
                ...D && D.run !== p.run ? D.rows.map((g) => ({ ...g, run: D.run, open: !1 })) : [],
                ...Gt.map((g) => ({ ...g, run: p.run, open: !0 }))
              ].map(({ subtask: g, lane: v, run: A, open: L }) => /* @__PURE__ */ n(_s, { subtask: g, lane: v, open: L }, `${A}:${g.id}`)) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: a.lanes, style: { "--count": e.length }, children: p.lanes.map((g, v) => /* @__PURE__ */ n(
            fs,
            {
              lane: g,
              index: v,
              place: Ht(p, g, $),
              open: M[v] ?? !1,
              onToggle: () => C((A) => A.map((L, ot) => ot === v ? !L : L)),
              laneRef: (A) => {
                K.current[v] = A;
              }
            },
            g.worker.id
          )) }),
          /* @__PURE__ */ i("section", { ref: O, className: a.node, "aria-label": "Summary", children: [
            /* @__PURE__ */ i("div", { className: a.nodeRow, children: [
              /* @__PURE__ */ n("span", { className: a.nodeMark, "aria-hidden": "true", children: r.mark }),
              /* @__PURE__ */ n("span", { className: a.nodeName, children: "Summary" }),
              /* @__PURE__ */ n("span", { className: a.nodeStatus, children: /* @__PURE__ */ n(P, { id: $t.text, className: a.statusInner, children: /* @__PURE__ */ n(ut, { status: $t }) }) })
            ] }),
            /* @__PURE__ */ i("div", { className: a.nodeBody, children: [
              /* @__PURE__ */ n(P, { id: U, as: "div", className: U === "summary" ? a.summaryBox : a.hint, children: U === "summary" ? /* @__PURE__ */ n(ks, { text: p.summary }) : U === "stopped" ? "Stopped before the lead could merge the results." : "The lead merges what the subagents return here." }),
              E && /* @__PURE__ */ n(nt, { open: p.status === "done", appear: !0, unmountClosed: !0, delay: 40, className: a.totalsWrap, children: /* @__PURE__ */ i("div", { className: a.totals, children: [
                /* @__PURE__ */ i("dl", { className: a.stats, children: [
                  /* @__PURE__ */ i("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Tokens" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: Ot(E.tokens) })
                  ] }),
                  /* @__PURE__ */ i("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Cost" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: ts(E.cost) })
                  ] }),
                  /* @__PURE__ */ i("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Wall time" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: et(E.wallMs) })
                  ] }),
                  /* @__PURE__ */ i("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "In sequence" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: et(E.sequentialMs) })
                  ] })
                ] }),
                /* @__PURE__ */ i("div", { className: a.speedRow, children: [
                  /* @__PURE__ */ i("span", { className: a.speed, children: [
                    /* @__PURE__ */ n(le, {}),
                    E.speed
                  ] }),
                  /* @__PURE__ */ n(jn, { text: E.summary })
                ] })
              ] }) })
            ] })
          ] }),
          /* @__PURE__ */ n(is, { mark: Q, summary: O, lanes: K, colors: Kt, on: jt, handle: z, reduced: x })
        ] }),
        /* @__PURE__ */ n("p", { className: a.srOnly, role: "status", "aria-live": "polite", "data-ao-live": "", children: p.announcement })
      ]
    }
  ) });
}
export {
  Ts as AgentOrchestrator
};
