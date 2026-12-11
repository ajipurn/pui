import "./agent-orchestrator.css";
import { jsx as n, jsxs as i, Fragment as R } from "react/jsx-runtime";
import { useState as S, useRef as y, useEffect as it, createContext as Zt, useContext as Jt, useLayoutEffect as T, useMemo as mt, useId as Xt } from "react";
import { Button as St } from "./button.js";
import { u as Yt } from "./chunks/use-reduced-motion-K9i__c_f.js";
import { SegmentedControl as te } from "./segmented-control.js";
import { S as ee, T as ne } from "./chunks/spring-D7E6BJgv.js";
import { S as se } from "./chunks/swap-BqmEHyVP.js";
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
}, me = (t) => {
  const e = t.toLowerCase();
  return e.includes("search") ? "search" : e.includes("fetch") || e.includes("browse") || e.includes("page") ? "fetch" : e.includes("read") ? "read" : e.includes("write") || e.includes("edit") ? "write" : "tool";
}, Rt = ({ tool: t }) => /* @__PURE__ */ n(V, { children: ue[me(t)] }), he = "_root_1m8mb_1", pe = "_srOnly_1m8mb_56", ge = "_tabular_1m8mb_66", fe = "_header_1m8mb_72", _e = "_goal_1m8mb_80", be = "_toolbar_1m8mb_90", ye = "_limit_1m8mb_98", ke = "_limitLabel_1m8mb_105", xe = "_run_1m8mb_110", we = "_laneButton_1m8mb_114", Ne = "_flow_1m8mb_120", $e = "_swapBox_1m8mb_130", ve = "_node_1m8mb_142", Me = "_nodeRow_1m8mb_148", Ie = "_nodeMark_1m8mb_156", Te = "_laneMark_1m8mb_170", Ae = "_nodeName_1m8mb_174", Se = "_nodeRole_1m8mb_182", Ce = "_nodeStatus_1m8mb_188", Re = "_statusInner_1m8mb_198", Le = "_nodeTime_1m8mb_205", Be = "_activityIcon_1m8mb_211", De = "_logIcon_1m8mb_220", Ee = "_nodeBody_1m8mb_226", He = "_hint_1m8mb_231", Oe = "_hintInner_1m8mb_236", We = "_plan_1m8mb_240", Fe = "_planItem_1m8mb_248", Pe = "_planInner_1m8mb_252", Ve = "_planDot_1m8mb_261", ze = "_planText_1m8mb_269", qe = "_chunk_1m8mb_274", Qe = "_lanes_1m8mb_286", Ke = "_lane_1m8mb_114", je = "_laneHead_1m8mb_353", Ge = "_laneModel_1m8mb_377", Ue = "_laneTime_1m8mb_385", Ze = "_laneMetrics_1m8mb_392", Je = "_laneTitle_1m8mb_396", Xe = "_laneTitleText_1m8mb_416", Ye = "_activity_1m8mb_211", tn = "_activityLabel_1m8mb_433", en = "_output_1m8mb_441", nn = "_clip_1m8mb_457", sn = "_ticker_1m8mb_464", an = "_tickerText_1m8mb_475", rn = "_laneFoot_1m8mb_491", on = "_dot_1m8mb_512", ln = "_chevron_1m8mb_520", cn = "_collapse_1m8mb_532", dn = "_transcript_1m8mb_537", un = "_logEmpty_1m8mb_543", mn = "_log_1m8mb_220", hn = "_logRow_1m8mb_558", pn = "_logMain_1m8mb_575", gn = "_logTitle_1m8mb_580", fn = "_logTarget_1m8mb_586", _n = "_logDetail_1m8mb_590", bn = "_logTime_1m8mb_599", yn = "_totalsWrap_1m8mb_605", kn = "_summaryBox_1m8mb_609", xn = "_summaryText_1m8mb_613", wn = "_totals_1m8mb_605", Nn = "_stats_1m8mb_642", $n = "_speedRow_1m8mb_665", vn = "_speed_1m8mb_665", Mn = "_copy_1m8mb_686", In = "_wires_1m8mb_701", Tn = "_trunk_1m8mb_710", An = "_branch_1m8mb_716", Sn = "_port_1m8mb_729", Cn = "_pulse_1m8mb_743", Rn = "_gIdle_1m8mb_751", Ln = "_gTrack_1m8mb_757", Bn = "_gArc_1m8mb_763", Dn = "_spin_1m8mb_770", En = "_gDone_1m8mb_781", Hn = "_gError_1m8mb_785", On = "_gInk_1m8mb_789", Wn = "_gInkDot_1m8mb_797", Fn = "_gQueued_1m8mb_801", Pn = "_gHands_1m8mb_808", Vn = "_gStop_1m8mb_816", zn = "_shimmer_1m8mb_822", qn = "_shimmerStage_1m8mb_828", Qn = "_shimmerLabel_1m8mb_837", a = {
  root: he,
  srOnly: pe,
  tabular: ge,
  header: fe,
  goal: _e,
  toolbar: be,
  limit: ye,
  limitLabel: ke,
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
  log: mn,
  logRow: hn,
  logMain: pn,
  logTitle: gn,
  logTarget: fn,
  logDetail: _n,
  logTime: bn,
  totalsWrap: yn,
  summaryBox: kn,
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
  const [e, r] = S("idle"), s = y(0);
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
const ns = 25, Wt = Zt(!1), W = () => Jt(Wt), ht = "cubic-bezier(0.22, 1, 0.36, 1)", dt = "cubic-bezier(0.16, 1, 0.3, 1)", J = /* @__PURE__ */ new Set();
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
        c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: ht, fill: "both" });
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
  const b = W(), f = y(null), x = y(null), m = y(!0), _ = y(() => {
  }), [w, $] = S(t || !s);
  t && !w && $(!0);
  const N = y(null), h = y(null);
  return T(() => {
    const p = f.current;
    if (!p) return;
    const k = m.current;
    if (m.current = !1, h.current === t) return;
    h.current = t;
    const M = () => {
      p.style.height = t ? "auto" : "0px", p.style.opacity = t ? "1" : "0", !t && s && $(!1);
    };
    if (N.current?.cancel(), k && !(e && t) || b) {
      x.current?.t.stop(), M();
      return;
    }
    const C = k ? 0 : p.getBoundingClientRect().height;
    p.style.height = "auto";
    const D = t ? p.scrollHeight : 0;
    if (p.style.height = `${C}px`, !x.current) {
      const O = new ee(C, { omega: ns, eps: 0.3 }), K = new ne((z) => (O.step(z), f.current && (f.current.style.height = `${O.x}px`), O.resting ? (_.current(), !1) : !0));
      x.current = { s: O, t: K };
    }
    const { s: H, t: q } = x.current;
    k && H.snap(C), H.target = D, _.current = M;
    const Q = k ? 0 : Number(getComputedStyle(p).opacity);
    p.style.opacity = t ? "1" : "0", N.current = p.animate([{ opacity: Q }, { opacity: t ? 1 : 0 }], {
      duration: t ? 150 : 100,
      delay: t ? r : 0,
      easing: t ? dt : ht,
      fill: "backwards"
    }), q.kick();
  }, [t, b]), T(
    () => () => {
      x.current?.t.stop(), h.current = null;
    },
    []
  ), w ? /* @__PURE__ */ n(
    o,
    {
      ref: (p) => {
        f.current = p;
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
function pt(t) {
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
  const r = mt(() => pt(t), [t]), s = gt(r.length, e);
  return /* @__PURE__ */ n(R, { children: r.slice(0, s).map((o, c) => /* @__PURE__ */ n("span", { className: a.chunk, children: o }, c)) });
}
function It({ text: t, streaming: e, settled: r }) {
  const s = W(), o = mt(() => pt(t), [t]), c = gt(o.length, e && !r), d = y(null), l = y(null), [u, b] = S(0), [f, x] = S(!0);
  return T(() => {
    const m = l.current, _ = d.current;
    if (!m || !_ || r) return;
    const w = Math.max(0, Math.ceil(m.scrollWidth - _.clientWidth));
    w !== u && (x(s), b(w));
  }, [c, r, u, s]), /* @__PURE__ */ n("span", { ref: d, className: a.ticker, "data-settled": r || void 0, "data-shifted": !r && u > 0 ? "" : void 0, children: /* @__PURE__ */ n(
    "span",
    {
      ref: l,
      className: a.tickerText,
      "data-still": f || void 0,
      style: !r && u > 0 ? { transform: `translateX(-${u}px)` } : void 0,
      onTransitionEnd: () => x(!0),
      children: o.slice(0, c).map((m, _) => /* @__PURE__ */ n("span", { children: m }, _))
    }
  ) });
}
function Tt({ value: t, format: e, className: r }) {
  const s = W(), o = y(null), c = y({ shown: t, target: t, raf: 0, last: 0 }), d = y(e);
  return d.current = e, T(() => {
    const l = c.current, u = o.current;
    if (!u) return;
    if (l.target = t, s || l.shown === t || t < l.shown) {
      cancelAnimationFrame(l.raf), l.raf = 0, l.shown = t, u.textContent = d.current(t);
      return;
    }
    if (l.raf) return;
    l.last = performance.now();
    const b = (f) => {
      const x = Math.max(0, f - l.last);
      l.last = f, l.shown += (l.target - l.shown) * (1 - Math.exp(-x / 75)), Math.abs(l.target - l.shown) <= Math.max(Math.abs(l.target) * 2e-4, 1e-7) && (l.shown = l.target), u.textContent = d.current(l.shown), l.raf = l.shown === l.target ? 0 : requestAnimationFrame(b);
    };
    l.raf = requestAnimationFrame(b);
  }, [t, s]), T(() => {
    o.current && (o.current.textContent = d.current(c.current.shown));
    const l = c.current;
    return () => cancelAnimationFrame(l.raf);
  }, []), /* @__PURE__ */ n("span", { ref: o, className: r });
}
function ft({ from: t, to: e, className: r }) {
  const s = y(null);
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
  const r = y(null);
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
  const t = W(), e = y(null);
  return T(() => {
    if (t) return;
    const r = e.current?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 260, delay: 60, easing: ht, fill: "backwards" });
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
  const o = t.getBoundingClientRect(), c = (p) => {
    const k = p.getBoundingClientRect();
    return { left: k.left - o.left, top: k.top - o.top, right: k.right - o.left, bottom: k.bottom - o.top, width: k.width };
  }, d = c(e), l = Math.floor(d.left + d.width / 2) + 0.5, u = d.bottom + 6, b = c(r).top - 6, f = s.map(c);
  if (!(getComputedStyle(t).getPropertyValue("--ao-layout").trim() === "wide"))
    return {
      width: o.width,
      height: o.height,
      trunk: `M${l} ${u}V${b}`,
      lanes: f.map((p) => {
        const k = p.top + 21.5;
        return {
          top: `M${l} ${k}H${p.left}`,
          bottom: null,
          ports: [[p.left + 0.5, k]],
          down: `M${l} ${u}V${k}H${p.left}`,
          up: `M${p.left} ${k}H${l}V${b}`
        };
      })
    };
  const m = Math.min(...f.map((p) => p.top)) - 19.5, _ = Math.max(...f.map((p) => p.bottom)) + 20.5, w = f.map((p) => Math.floor(p.left + p.width / 2) + 0.5), $ = w[w.length - 1], N = `M${l} ${u}V${m - I}Q${l} ${m} ${l + I} ${m}`, h = `H${l + I}Q${l} ${_} ${l} ${_ + I}V${b}`;
  return {
    width: o.width,
    height: o.height,
    trunk: `${N}H${$ - I}M${$ - I} ${_}${h}`,
    lanes: f.map((p, k) => {
      const M = w[k], C = k === w.length - 1, D = C ? `H${M - I}Q${M} ${m} ${M} ${m + I}V${p.top}` : `H${M}V${p.top}`, H = C ? `V${_ - I}Q${M} ${_} ${M - I} ${_}` : `V${_}`;
      return {
        top: C ? `M${M - I} ${m}Q${M} ${m} ${M} ${m + I}V${p.top}` : `M${M} ${m}V${p.top}`,
        bottom: `M${M} ${p.bottom}${H}`,
        ports: [
          [M, p.top + 0.5],
          [M, p.bottom - 0.5]
        ],
        down: `${N}${D}`,
        up: `M${M} ${p.bottom}${H}${h}`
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
  const l = y(null), [u, b] = S(null), f = y(null), x = y("");
  return T(() => {
    const m = l.current?.parentElement;
    if (!m) return;
    const _ = () => {
      const $ = (r.current ?? []).filter((p) => !!p);
      if (!t.current || !e.current) return;
      const N = cs(m, t.current, e.current, $), h = JSON.stringify(N);
      h !== x.current && (x.current = h, f.current = N, b(N));
    };
    _();
    const w = new ResizeObserver(_);
    w.observe(m);
    for (const $ of r.current ?? []) $ && w.observe($);
    return t.current && w.observe(t.current), e.current && w.observe(e.current), () => w.disconnect();
  }, [t, e, r, s.length]), T(() => {
    c.current = {
      pulse(m, _) {
        const w = f.current, $ = l.current;
        if (d || !w || !$ || !w.lanes[m]) return;
        const N = document.createElementNS("http://www.w3.org/2000/svg", "path");
        N.setAttribute("d", _ === "down" ? w.lanes[m].down : w.lanes[m].up), N.setAttribute("class", a.pulse), $.appendChild(N);
        const h = N.getTotalLength();
        N.style.stroke = s[m], N.style.strokeDasharray = `${Y}, ${h + Y}`, N.style.strokeDashoffset = String(Y);
        const p = N.animate([{ strokeDashoffset: Y }, { strokeDashoffset: -h }], {
          duration: ls,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "forwards"
        }), k = () => N.remove();
        p.onfinish = k, p.oncancel = k;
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
        u.lanes.map((m, _) => /* @__PURE__ */ i("g", { style: { "--wire": s[_] }, children: [
          /* @__PURE__ */ n("path", { d: m.top, className: a.branch, "data-on": o[_]?.top || void 0 }),
          m.bottom && /* @__PURE__ */ n("path", { d: m.bottom, className: a.branch, "data-on": o[_]?.bottom || void 0 })
        ] }, _)),
        u.lanes.map((m, _) => /* @__PURE__ */ n("g", { style: { "--wire": s[_] }, children: m.ports.map(([w, $], N) => /* @__PURE__ */ n("circle", { cx: w, cy: $, r: 3.5, className: a.port, "data-on": (N === 0 ? o[_]?.top : o[_]?.bottom) || void 0 }, N)) }, _))
      ] })
    }
  );
}
const ds = 4, _t = (t) => `var(--ao-series-${t % ds + 1})`;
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
function ms(t, e) {
  const r = t.dispatching ? t.plan.length : e, s = t.lanes.filter((o) => o.phase === "done").length;
  return t.status === "summarizing" ? { glyph: "spin", text: `Merging ${s} results` } : t.status === "done" ? { glyph: "done", text: `Merged ${s} results` } : t.status === "stopped" ? { glyph: "stop", text: `${s} of ${r} returned` } : t.dispatching ? { glyph: "idle", text: `${s} of ${r} returned` } : { glyph: "idle", text: `Waits for ${r} results` };
}
function hs(t, e) {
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
function ps(t) {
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
  const d = Xt(), l = hs(t, r), u = ps(t), b = t.subtask?.title ?? "Unassigned", f = t.dispatchedAt !== null;
  return /* @__PURE__ */ i("div", { ref: c, className: a.lane, "data-phase": r !== null ? "queued" : t.phase, style: { "--lane": _t(e) }, children: [
    /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        className: a.laneButton,
        "aria-expanded": s,
        "aria-controls": d,
        "aria-label": `${b}, ${t.worker.name}. ${l.label}. ${s ? "Hide" : "Show"} transcript`,
        onClick: o,
        children: [
          /* @__PURE__ */ i("span", { className: a.laneHead, children: [
            /* @__PURE__ */ n("span", { className: a.laneMark, "aria-hidden": "true", children: t.worker.mark }),
            /* @__PURE__ */ n("span", { className: a.laneModel, children: t.worker.name }),
            /* @__PURE__ */ n("span", { className: a.laneTime, "data-hidden": !f || void 0, children: /* @__PURE__ */ n(ft, { from: t.dispatchedAt, to: t.endedAt, className: a.tabular }) })
          ] }),
          /* @__PURE__ */ n("span", { className: a.laneTitle, "data-muted": !t.subtask || void 0, children: /* @__PURE__ */ n(P, { id: b, className: a.laneTitleText, children: b }) }),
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
    /* @__PURE__ */ n(nt, { open: s, id: d, className: a.collapse, children: /* @__PURE__ */ n("div", { className: a.transcript, children: t.subtask ? t.log.length ? /* @__PURE__ */ n("ol", { className: a.log, children: t.log.map((x, m) => /* @__PURE__ */ n(gs, { row: x }, m)) }) : /* @__PURE__ */ n("p", { className: a.logEmpty, children: "No tool calls yet." }) : /* @__PURE__ */ n("p", { className: a.logEmpty, children: "This lane has no subtask yet." }) }) })
  ] });
}
function _s({ text: t }) {
  const e = mt(() => {
    const l = t.split(`
`).filter((b) => b.trim()), u = [];
    for (const b of l) {
      const f = b.startsWith("- ");
      u.push({ list: f, chunks: pt(f ? b.slice(2) : b) });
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
        /* @__PURE__ */ n("p", { children: u.chunks.map((x, m) => /* @__PURE__ */ n("span", { className: a.chunk, children: x }, m)) }, l)
      );
      continue;
    }
    const b = [];
    let f = l;
    for (; f < c.length && c[f].list; f++)
      c[f].chunks.length && b.push(
        /* @__PURE__ */ n("li", { children: c[f].chunks.map((x, m) => /* @__PURE__ */ n("span", { className: a.chunk, children: x }, m)) }, f)
      );
    d.push(/* @__PURE__ */ n("ul", { children: b }, l)), l = f - 1;
  }
  return /* @__PURE__ */ n("div", { className: a.summaryText, children: d });
}
const At = (t) => t.plan.map((e) => ({ subtask: e, lane: t.lanes.findIndex((r) => r.subtask?.id === e.id) }));
function bs({ subtask: t, lane: e, open: r }) {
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
  onComplete: b,
  className: f
}) {
  const x = Yt(), m = Math.max(1, Math.min(4, e.length)), [_, w] = S(() => Math.min(m, Math.max(1, d ?? m))), $ = Math.min(m, Math.max(1, c ?? _)), N = y($);
  N.current = $;
  const [h, p] = S(() => Lt(e)), k = y(h), [M, C] = S(() => e.map(() => !1)), [D, H] = S(null), q = y(null), Q = y(null), O = y(null), K = y([]), z = y(null), j = y(null), bt = y(!1), at = y({ goal: t, plan: o, workers: e, run: s, onComplete: b });
  at.current = { goal: t, plan: o, workers: e, run: s, onComplete: b };
  const rt = (g) => {
    k.current = Jn(k.current, g), p(k.current);
  }, yt = (g) => k.current.lanes.findIndex((v) => v.subtask?.id === g), Vt = (g) => {
    rt({ type: "event", at: performance.now(), event: g }), g.type === "dispatch" && z.current?.pulse(yt(g.subtaskId), "down"), g.type === "result" && z.current?.pulse(yt(g.subtaskId), "up"), g.type === "done" && at.current.onComplete?.(es(k.current));
  }, kt = async () => {
    j.current?.abort();
    const g = new AbortController();
    j.current = g, bt.current = !0;
    const { goal: v, plan: A, workers: L, run: ot } = at.current, lt = k.current;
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
  const xt = y(x);
  xt.current = x, it(() => {
    const g = q.current;
    if (!g || !u) return;
    const v = new IntersectionObserver((A) => {
      A.some((L) => L.isIntersecting) && (v.disconnect(), !bt.current && !xt.current && !matchMedia("(prefers-reduced-motion: reduce)").matches && kt());
    });
    return v.observe(g), () => v.disconnect();
  }, [u]), T(() => {
    C((g) => g.length === e.length ? g : e.map((v, A) => g[A] ?? !1));
  }, [e.length]);
  const qt = (g) => {
    c === void 0 && w(g), l?.(g);
  }, G = h.status === "planning" || h.status === "running" || h.status === "merging" || h.status === "summarizing", wt = h.status === "done" || h.status === "stopped", Nt = us(h, $), $t = ms(h, o?.length ?? e.length), [E, Qt] = S(null);
  h.status === "done" && E?.run !== h.run && Qt({ ...st(h), run: h.run, speed: Et(h), summary: ys(h.summary) });
  const Kt = e.map((g, v) => _t(v)), jt = h.lanes.map((g) => ({ top: g.reached, bottom: g.phase === "done" })), Gt = At(h), U = h.summary ? "summary" : h.status === "stopped" ? "stopped" : "hint";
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
                  options: Array.from({ length: m }, (g, v) => ({ value: String(v + 1), label: String(v + 1) })),
                  value: String($),
                  onValueChange: (g) => qt(Number(g))
                }
              )
            ] }),
            /* @__PURE__ */ i(St, { type: "button", variant: G ? "secondary" : "primary", className: a.run, onClick: G ? zt : () => {
              kt();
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
                h.startedAt !== null && /* @__PURE__ */ n(ft, { from: h.startedAt, to: h.endedAt, className: `${a.tabular} ${a.nodeTime}` })
              ] })
            ] }),
            /* @__PURE__ */ i("div", { className: a.nodeBody, children: [
              /* @__PURE__ */ n(nt, { open: h.status === "idle", unmountClosed: !0, as: "p", className: a.hint, children: /* @__PURE__ */ i("span", { className: a.hintInner, children: [
                "Writes a plan, then splits it across ",
                e.length,
                " subagents."
              ] }) }),
              /* @__PURE__ */ n("ol", { className: a.plan, "aria-label": "Plan", children: [
                ...D && D.run !== h.run ? D.rows.map((g) => ({ ...g, run: D.run, open: !1 })) : [],
                ...Gt.map((g) => ({ ...g, run: h.run, open: !0 }))
              ].map(({ subtask: g, lane: v, run: A, open: L }) => /* @__PURE__ */ n(bs, { subtask: g, lane: v, open: L }, `${A}:${g.id}`)) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: a.lanes, style: { "--count": e.length }, children: h.lanes.map((g, v) => /* @__PURE__ */ n(
            fs,
            {
              lane: g,
              index: v,
              place: Ht(h, g, $),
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
              /* @__PURE__ */ n(P, { id: U, as: "div", className: U === "summary" ? a.summaryBox : a.hint, children: U === "summary" ? /* @__PURE__ */ n(_s, { text: h.summary }) : U === "stopped" ? "Stopped before the lead could merge the results." : "The lead merges what the subagents return here." }),
              E && /* @__PURE__ */ n(nt, { open: h.status === "done", appear: !0, unmountClosed: !0, delay: 40, className: a.totalsWrap, children: /* @__PURE__ */ i("div", { className: a.totals, children: [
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
        /* @__PURE__ */ n("p", { className: a.srOnly, role: "status", "aria-live": "polite", "data-ao-live": "", children: h.announcement })
      ]
    }
  ) });
}
export {
  Is as AgentOrchestrator
};
