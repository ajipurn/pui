import "./agent-orchestrator.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as u, Fragment as z } from "react/jsx-runtime";
/* empty css                               */
import { useState as S, useRef as k, useEffect as ce, createContext as Ue, useContext as Ze, useLayoutEffect as T, useMemo as ue, useId as Je } from "react";
import { Button as Me } from "./button.js";
import { u as Xe } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Ye } from "./segmented-control.js";
import { IconSquare as et, IconRotate as tt, IconPlayerPlay as nt, IconBolt as st, IconTool as at, IconFilePencil as rt, IconFileText as ot, IconWorld as lt, IconSearch as ct, IconChevronDown as it, IconCheck as dt, IconAlertCircle as ut, IconCopy as ht } from "@tabler/icons-react";
import { S as pt, T as mt } from "./chunks/spring-D7E6BJgv.js";
import { S as gt } from "./chunks/swap-HkFMuNJ0.js";
const ft = () => /* @__PURE__ */ n(nt, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), _t = () => /* @__PURE__ */ n(et, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), Se = () => /* @__PURE__ */ n(tt, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), yt = ({ className: e }) => /* @__PURE__ */ n(it, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", className: e, "aria-hidden": "true" }), kt = () => /* @__PURE__ */ n(st, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), xt = () => /* @__PURE__ */ n(ht, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), bt = () => /* @__PURE__ */ n(dt, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), wt = () => /* @__PURE__ */ n(ut, { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" }), Nt = {
  search: ct,
  fetch: lt,
  read: ot,
  write: rt,
  tool: at
}, $t = (e) => {
  const t = e.toLowerCase();
  return t.includes("search") ? "search" : t.includes("fetch") || t.includes("browse") || t.includes("page") ? "fetch" : t.includes("read") ? "read" : t.includes("write") || t.includes("edit") ? "write" : "tool";
}, Ae = ({ tool: e }) => {
  const t = Nt[$t(e)];
  return /* @__PURE__ */ n(t, { size: 14, strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true" });
}, vt = "_root_18jed_1", It = "_srOnly_18jed_32", jt = "_tabular_18jed_42", Tt = "_header_18jed_48", Mt = "_goal_18jed_57", St = "_toolbar_18jed_65", At = "_limit_18jed_73", Ct = "_limitLabel_18jed_80", Rt = "_run_18jed_85", Dt = "_laneButton_18jed_89", Bt = "_flow_18jed_95", Et = "_swapBox_18jed_105", Lt = "_node_18jed_117", Wt = "_nodeRow_18jed_123", Ot = "_nodeMark_18jed_131", Ft = "_laneMark_18jed_147", zt = "_nodeName_18jed_151", Pt = "_nodeRole_18jed_159", Ht = "_nodeStatus_18jed_165", qt = "_statusInner_18jed_175", Vt = "_nodeTime_18jed_182", Qt = "_activityIcon_18jed_188", Kt = "_logIcon_18jed_197", Gt = "_nodeBody_18jed_203", Ut = "_hint_18jed_208", Zt = "_hintInner_18jed_213", Jt = "_plan_18jed_217", Xt = "_planItem_18jed_225", Yt = "_planInner_18jed_229", en = "_planDot_18jed_238", tn = "_planText_18jed_246", nn = "_chunk_18jed_251", sn = "_lanes_18jed_263", an = "_lane_18jed_89", rn = "_laneHead_18jed_333", on = "_laneModel_18jed_357", ln = "_laneTime_18jed_365", cn = "_laneMetrics_18jed_382", dn = "_laneTitle_18jed_386", un = "_laneTitleText_18jed_406", hn = "_activity_18jed_188", pn = "_activityLabel_18jed_423", mn = "_output_18jed_431", gn = "_clip_18jed_447", fn = "_ticker_18jed_454", _n = "_tickerText_18jed_465", yn = "_laneFoot_18jed_481", kn = "_dot_18jed_503", xn = "_chevron_18jed_511", bn = "_collapse_18jed_523", wn = "_transcript_18jed_528", Nn = "_logEmpty_18jed_534", $n = "_log_18jed_197", vn = "_logRow_18jed_549", In = "_logMain_18jed_566", jn = "_logTitle_18jed_571", Tn = "_logTarget_18jed_577", Mn = "_logDetail_18jed_581", Sn = "_logTime_18jed_590", An = "_totalsWrap_18jed_596", Cn = "_summaryBox_18jed_600", Rn = "_summaryText_18jed_604", Dn = "_totals_18jed_596", Bn = "_stats_18jed_633", En = "_speedRow_18jed_656", Ln = "_speed_18jed_656", Wn = "_copy_18jed_677", On = "_wires_18jed_692", Fn = "_trunk_18jed_701", zn = "_branch_18jed_707", Pn = "_port_18jed_720", Hn = "_pulse_18jed_734", qn = "_gIdle_18jed_742", Vn = "_gTrack_18jed_748", Qn = "_gArc_18jed_754", Kn = "_spin_18jed_761", Gn = "_gDone_18jed_772", Un = "_gError_18jed_776", Zn = "_gInk_18jed_780", Jn = "_gInkDot_18jed_788", Xn = "_gQueued_18jed_792", Yn = "_gHands_18jed_799", es = "_gStop_18jed_807", ts = "_shimmer_18jed_813", ns = "_shimmerStage_18jed_819", ss = "_shimmerLabel_18jed_828", a = {
  root: vt,
  srOnly: It,
  tabular: jt,
  header: Tt,
  goal: Mt,
  toolbar: St,
  limit: At,
  limitLabel: Ct,
  run: Rt,
  laneButton: Dt,
  flow: Bt,
  swapBox: Et,
  node: Lt,
  nodeRow: Wt,
  nodeMark: Ot,
  laneMark: Ft,
  nodeName: zt,
  nodeRole: Pt,
  nodeStatus: Ht,
  statusInner: qt,
  nodeTime: Vt,
  activityIcon: Qt,
  logIcon: Kt,
  nodeBody: Gt,
  hint: Ut,
  hintInner: Zt,
  plan: Jt,
  planItem: Xt,
  planInner: Yt,
  planDot: en,
  planText: tn,
  chunk: nn,
  lanes: sn,
  lane: an,
  laneHead: rn,
  laneModel: on,
  laneTime: ln,
  laneMetrics: cn,
  laneTitle: dn,
  laneTitleText: un,
  activity: hn,
  activityLabel: pn,
  output: mn,
  clip: gn,
  ticker: fn,
  tickerText: _n,
  laneFoot: yn,
  dot: kn,
  chevron: xn,
  collapse: bn,
  transcript: wn,
  logEmpty: Nn,
  log: $n,
  logRow: vn,
  logMain: In,
  logTitle: jn,
  logTarget: Tn,
  logDetail: Mn,
  logTime: Sn,
  totalsWrap: An,
  summaryBox: Cn,
  summaryText: Rn,
  totals: Dn,
  stats: Bn,
  speedRow: En,
  speed: Ln,
  copy: Wn,
  wires: On,
  trunk: Fn,
  branch: zn,
  port: Pn,
  pulse: Hn,
  gIdle: qn,
  gTrack: Vn,
  gArc: Qn,
  spin: Kn,
  gDone: Gn,
  gError: Un,
  gInk: Zn,
  gInkDot: Jn,
  gQueued: Xn,
  gHands: Yn,
  gStop: es,
  shimmer: ts,
  shimmerStage: ns,
  shimmerLabel: ss
}, as = { idle: "Copy summary", copied: "Copied", failed: "Failed" };
function rs({ text: e }) {
  const [t, r] = S("idle"), s = k(0);
  ce(() => () => clearTimeout(s.current), []);
  const o = async () => {
    clearTimeout(s.current);
    try {
      await navigator.clipboard.writeText(e), r("copied");
    } catch {
      r("failed");
    }
    s.current = window.setTimeout(() => r("idle"), 1600);
  };
  return /* @__PURE__ */ u(z, { children: [
    /* @__PURE__ */ u(Me, { type: "button", variant: "ghost", size: "sm", className: a.copy, "aria-label": "Copy summary", "data-copy-state": t, onClick: o, children: [
      t === "copied" ? /* @__PURE__ */ n(bt, {}) : t === "failed" ? /* @__PURE__ */ n(wt, {}) : /* @__PURE__ */ n(xt, {}),
      as[t]
    ] }),
    /* @__PURE__ */ n("span", { className: a.srOnly, role: "status", "aria-live": "polite", children: t === "copied" ? "Summary copied" : t === "failed" ? "Copy failed" : "" })
  ] });
}
const os = (e) => ({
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
}), Ce = (e) => ({
  run: 0,
  status: "idle",
  startedAt: null,
  endedAt: null,
  plan: [],
  dispatching: !1,
  lanes: e.map(os),
  leadTokens: 0,
  leadCost: 0,
  summary: "",
  firstDispatchAt: null,
  lastReturnAt: null,
  nextKey: 1,
  announcement: ""
}), ls = ["starting", "working", "error"], Re = ["done", "failed"], De = (e) => ls.includes(e.phase), O = (e, t, r = {}) => {
  let s = e.length - 1;
  for (; s >= 0 && !(e[s].kind === "tool" && e[s].end === null); ) s--;
  return s < 0 ? e : e.map((o, c) => c === s && o.kind === "tool" ? { ...o, end: t, ...r } : o);
}, ee = (e) => `${(Math.max(0, e) / 1e3).toFixed(1)}s`, ne = (e) => {
  const t = e.lanes.reduce((l, d) => l + d.tokens, e.leadTokens), r = e.lanes.reduce((l, d) => l + d.cost, e.leadCost), s = e.startedAt !== null && e.endedAt !== null ? e.endedAt - e.startedAt : 0, o = e.lanes.reduce((l, d) => l + (d.dispatchedAt !== null && d.endedAt !== null ? d.endedAt - d.dispatchedAt : 0), 0), c = e.firstDispatchAt !== null && e.lastReturnAt !== null ? e.lastReturnAt - e.firstDispatchAt : 0, i = s - c + o;
  return { tokens: t, cost: r, wallMs: s, sequentialMs: i, speedup: s > 0 ? i / s : 1 };
}, Be = (e) => {
  const { speedup: t } = ne(e);
  return t < 1.05 ? "About the same as running in sequence" : `${t.toFixed(1)}x faster than running in sequence`;
};
function R(e, t, r) {
  const s = e.lanes.findIndex((c) => c.subtask?.id === t);
  if (s < 0) return e;
  const o = e.lanes.slice();
  return o[s] = r(o[s]), { ...e, lanes: o };
}
const U = (e, t) => e.lanes.find((r) => r.subtask?.id === t);
function $e(e, t) {
  return e.lanes.some((s) => s.subtask && !Re.includes(s.phase)) ? e : { ...e, status: "merging", lastReturnAt: t };
}
function cs(e, t, r) {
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
        ...R(e, t.subtaskId, (c) => ({ ...c, phase: "starting", dispatchedAt: r })),
        status: "running",
        dispatching: !0,
        firstDispatchAt: e.firstDispatchAt ?? r,
        announcement: s ? `Plan ready. Dispatching ${e.plan.length} subtasks.` : e.announcement
      };
    }
    case "tool":
      return R(e, t.subtaskId, (s) => ({
        ...s,
        phase: "working",
        reached: !0,
        tool: { name: t.tool, target: t.target, attempt: s.attempt },
        attempt: 1,
        toolCalls: s.toolCalls + 1,
        log: [...O(s.log, r), { kind: "tool", tool: t.tool, target: t.target, start: r, end: null, failed: !1 }]
      }));
    case "toolResult":
      return R(e, t.subtaskId, (s) => ({ ...s, log: O(s.log, r, { detail: t.detail }) }));
    case "output": {
      const s = e.nextKey;
      return { ...R(e, t.subtaskId, (c) => ({
        ...c,
        line: t.newLine || !c.line ? { key: s, text: t.delta } : { key: c.line.key, text: c.line.text + t.delta }
      })), nextKey: s + 1 };
    }
    case "usage":
      return t.subtaskId ? R(e, t.subtaskId, (s) => ({ ...s, tokens: s.tokens + t.tokens, cost: s.cost + t.cost })) : { ...e, leadTokens: e.leadTokens + t.tokens, leadCost: e.leadCost + t.cost };
    case "error": {
      const s = U(e, t.subtaskId), o = R(e, t.subtaskId, (i) => ({
        ...i,
        phase: "error",
        error: { message: t.message, retryAt: t.retryInMs !== void 0 ? r + t.retryInMs : null },
        log: O(i.log, r, { detail: t.message, failed: !0 })
      })), c = t.retryInMs !== void 0 ? " Retrying." : "";
      return { ...o, announcement: s ? `${s.worker.name} hit an error: ${t.message}.${c}` : e.announcement };
    }
    case "retry": {
      const s = U(e, t.subtaskId), o = e.nextKey;
      return { ...R(e, t.subtaskId, (i) => {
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
      const s = R(e, t.subtaskId, (i) => ({
        ...i,
        phase: "done",
        endedAt: r,
        tool: null,
        error: null,
        result: t.text,
        log: [...O(i.log, r), { kind: "result", text: t.text }]
      })), o = U(e, t.subtaskId), c = s.lanes.filter((i) => i.phase === "done").length;
      return $e({ ...s, announcement: o ? `${o.worker.name} returned. ${c} of ${s.plan.length} done.` : e.announcement }, r);
    }
    case "fail": {
      const s = U(e, t.subtaskId), o = R(e, t.subtaskId, (c) => ({
        ...c,
        phase: "failed",
        endedAt: r,
        tool: null,
        error: { message: t.message, retryAt: null },
        log: [...O(c.log, r, { failed: !0 }), { kind: "fail", message: t.message }]
      }));
      return $e({ ...o, announcement: s ? `${s.worker.name} gave up: ${t.message}.` : e.announcement }, r);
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
      return { ...s, announcement: `Done in ${ee(ne(s).wallMs)}, ${Be(s)}.` };
    }
  }
}
function is(e, t) {
  switch (t.type) {
    case "start":
      return {
        ...Ce(t.workers),
        run: e.run + 1,
        status: "planning",
        startedAt: t.at,
        announcement: "Planning."
      };
    case "event":
      return e.status === "idle" || e.status === "done" || e.status === "stopped" ? e : cs(e, t.event, t.at);
    case "stop": {
      if (e.status === "idle" || e.status === "done" || e.status === "stopped") return e;
      const r = e.lanes.map((s) => !s.subtask || Re.includes(s.phase) || s.phase === "waiting" ? s : { ...s, phase: "stopped", endedAt: s.dispatchedAt !== null ? t.at : null, tool: null, log: O(s.log, t.at) });
      return { ...e, lanes: r, status: "stopped", endedAt: t.at, announcement: "Stopped" };
    }
  }
}
function Ee(e, t, r) {
  return t.phase !== "planned" || !e.dispatching || e.status !== "running" || e.lanes.filter(De).length < r ? null : e.plan.filter((c) => e.lanes.some((i) => i.subtask?.id === c.id && i.phase === "planned")).findIndex((c) => c.id === t.subtask?.id) + 1;
}
const ds = (e) => {
  if (e === 1) return "next";
  const t = e % 100, r = t >= 11 && t <= 13 ? "th" : ["th", "st", "nd", "rd"][e % 10] ?? "th";
  return `${e}${r}`;
}, Le = (e) => e < 1e3 ? String(Math.round(e)) : `${(e / 1e3).toFixed(1)}k`, us = (e) => `$${e.toFixed(3)}`, hs = (e) => `$${e.toFixed(2)}`;
function ps(e) {
  const t = ne(e);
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
const ms = 25, We = Ue(!1), W = () => Ze(We), he = "cubic-bezier(0.22, 1, 0.36, 1)", ie = "cubic-bezier(0.16, 1, 0.3, 1)", Z = /* @__PURE__ */ new Set();
let J = 0;
function Oe(e) {
  return Z.add(e), e(performance.now()), J || (J = window.setInterval(() => Z.forEach((t) => t(performance.now())), 50)), () => {
    Z.delete(e), Z.size || (clearInterval(J), J = 0);
  };
}
function F({ id: e, className: t, attrs: r, as: s = "span", children: o }) {
  return /* @__PURE__ */ n(
    gt,
    {
      swapKey: e,
      as: s,
      reduced: W(),
      className: a.swapBox,
      itemClassName: t,
      itemProps: r,
      onEnter: (c) => {
        c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: ie, fill: "backwards" }), c.animate([{ transform: "translateY(2px)" }, { transform: "none" }], { duration: 160, easing: ie, fill: "backwards" });
      },
      onExit: (c) => {
        for (const i of c.getAnimations()) i.cancel();
        c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: he, fill: "both" });
      },
      children: o
    }
  );
}
function te({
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
  const y = W(), f = k(null), b = k(null), h = k(!0), _ = k(() => {
  }), [w, $] = S(e || !s);
  e && !w && $(!0);
  const N = k(null), p = k(null);
  return T(() => {
    const m = f.current;
    if (!m) return;
    const x = h.current;
    if (h.current = !1, p.current === e) return;
    p.current = e;
    const I = () => {
      m.style.height = e ? "auto" : "0px", m.style.opacity = e ? "1" : "0", !e && s && $(!1);
    };
    if (N.current?.cancel(), x && !(t && e) || y) {
      b.current?.t.stop(), I();
      return;
    }
    const A = x ? 0 : m.getBoundingClientRect().height;
    m.style.height = "auto";
    const D = e ? m.scrollHeight : 0;
    if (m.style.height = `${A}px`, !b.current) {
      const L = new pt(A, { omega: ms, eps: 0.3 }), V = new mt((P) => (L.step(P), f.current && (f.current.style.height = `${L.x}px`), L.resting ? (_.current(), !1) : !0));
      b.current = { s: L, t: V };
    }
    const { s: E, t: H } = b.current;
    x && E.snap(A), E.target = D, _.current = I;
    const q = x ? 0 : Number(getComputedStyle(m).opacity);
    m.style.opacity = e ? "1" : "0", N.current = m.animate([{ opacity: q }, { opacity: e ? 1 : 0 }], {
      duration: e ? 150 : 100,
      delay: e ? r : 0,
      easing: e ? ie : he,
      fill: "backwards"
    }), H.kick();
  }, [e, y]), T(
    () => () => {
      b.current?.t.stop(), p.current = null;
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
const ve = [4, 3, 5, 4, 6, 4], gs = 31;
function pe(e) {
  const t = e.match(/\S+\s*/g) ?? [], r = [];
  for (let s = 0, o = 0; o < t.length; s++) {
    const c = ve[s % ve.length];
    r.push(t.slice(o, o + c).join("")), o += c;
  }
  return r;
}
function me(e, t) {
  const r = W(), s = !t || r, [o, c] = S(s ? e : Math.min(1, e)), i = s ? e : o;
  return T(() => {
    if (s || o >= e) return;
    const l = setTimeout(() => c((d) => Math.min(e, d + 1)), gs);
    return () => clearTimeout(l);
  }, [s, o, e]), Math.min(e, s ? i : o);
}
function fs({ text: e, streaming: t }) {
  const r = ue(() => pe(e), [e]), s = me(r.length, t);
  return /* @__PURE__ */ n(z, { children: r.slice(0, s).map((o, c) => /* @__PURE__ */ n("span", { className: a.chunk, children: o }, c)) });
}
function Ie({ text: e, streaming: t, settled: r }) {
  const s = W(), o = ue(() => pe(e), [e]), c = me(o.length, t && !r), i = k(null), l = k(null), [d, y] = S(0), [f, b] = S(!0);
  return T(() => {
    const h = l.current, _ = i.current;
    if (!h || !_ || r) return;
    const w = Math.max(0, Math.ceil(h.scrollWidth - _.clientWidth));
    w !== d && (b(s), y(w));
  }, [c, r, d, s]), /* @__PURE__ */ n("span", { ref: i, className: a.ticker, "data-settled": r || void 0, "data-shifted": !r && d > 0 ? "" : void 0, children: /* @__PURE__ */ n(
    "span",
    {
      ref: l,
      className: a.tickerText,
      "data-still": f || void 0,
      style: !r && d > 0 ? { transform: `translateX(-${d}px)` } : void 0,
      onTransitionEnd: () => b(!0),
      children: o.slice(0, c).map((h, _) => /* @__PURE__ */ n("span", { children: h }, _))
    }
  ) });
}
function je({ value: e, format: t, className: r }) {
  const s = W(), o = k(null), c = k({ shown: e, target: e, raf: 0, last: 0 }), i = k(t);
  return i.current = t, T(() => {
    const l = c.current, d = o.current;
    if (!d) return;
    if (l.target = e, s || l.shown === e || e < l.shown) {
      cancelAnimationFrame(l.raf), l.raf = 0, l.shown = e, d.textContent = i.current(e);
      return;
    }
    if (l.raf) return;
    l.last = performance.now();
    const y = (f) => {
      const b = Math.max(0, f - l.last);
      l.last = f, l.shown += (l.target - l.shown) * (1 - Math.exp(-b / 75)), Math.abs(l.target - l.shown) <= Math.max(Math.abs(l.target) * 2e-4, 1e-7) && (l.shown = l.target), d.textContent = i.current(l.shown), l.raf = l.shown === l.target ? 0 : requestAnimationFrame(y);
    };
    l.raf = requestAnimationFrame(y);
  }, [e, s]), T(() => {
    o.current && (o.current.textContent = i.current(c.current.shown));
    const l = c.current;
    return () => cancelAnimationFrame(l.raf);
  }, []), /* @__PURE__ */ n("span", { ref: o, className: r });
}
function ge({ from: e, to: t, className: r }) {
  const s = k(null);
  return T(() => {
    const o = s.current;
    if (!o) return;
    const c = (i) => {
      o.textContent = ee(e === null ? 0 : (t ?? i) - e);
    };
    return e === null || t !== null ? c(performance.now()) : Oe(c);
  }, [e, t]), /* @__PURE__ */ n("span", { ref: s, className: r });
}
function _s({ at: e, className: t }) {
  const r = k(null);
  return T(() => {
    const s = r.current;
    if (s)
      return Oe((o) => {
        s.textContent = `${Math.max(1, Math.ceil((e - o) / 1e3))}s`;
      });
  }, [e]), /* @__PURE__ */ n("span", { ref: r, className: t });
}
function Fe({ children: e }) {
  return W() ? /* @__PURE__ */ n(z, { children: e }) : /* @__PURE__ */ n("span", { className: a.shimmer, "data-state": "active", "aria-busy": "true", children: /* @__PURE__ */ n("span", { className: a.shimmerStage, children: /* @__PURE__ */ n("span", { className: a.shimmerLabel, children: e }) }) });
}
function ys() {
  const e = W(), t = k(null);
  return T(() => {
    if (e) return;
    const r = t.current?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 260, delay: 60, easing: he, fill: "backwards" });
    return () => r?.cancel();
  }, []), /* @__PURE__ */ n("path", { ref: t, d: "M5 8.25 7.1 10.3 11 6", className: a.gInk, pathLength: 1, strokeDashoffset: 0, strokeDasharray: "1 1" });
}
function Y({ kind: e }) {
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
const j = 8, X = 18, ks = 460;
function xs(e, t, r, s) {
  if (!s.length) return null;
  const o = e.getBoundingClientRect(), c = (m) => {
    const x = m.getBoundingClientRect();
    return { left: x.left - o.left, top: x.top - o.top, right: x.right - o.left, bottom: x.bottom - o.top, width: x.width };
  }, i = c(t), l = Math.floor(i.left + i.width / 2) + 0.5, d = i.bottom + 6, y = c(r).top - 6, f = s.map(c);
  if (!(getComputedStyle(e).getPropertyValue("--ao-layout").trim() === "wide"))
    return {
      width: o.width,
      height: o.height,
      trunk: `M${l} ${d}V${y}`,
      lanes: f.map((m) => {
        const x = m.top + 21.5;
        return {
          top: `M${l} ${x}H${m.left}`,
          bottom: null,
          ports: [[m.left + 0.5, x]],
          down: `M${l} ${d}V${x}H${m.left}`,
          up: `M${m.left} ${x}H${l}V${y}`
        };
      })
    };
  const h = Math.min(...f.map((m) => m.top)) - 19.5, _ = Math.max(...f.map((m) => m.bottom)) + 20.5, w = f.map((m) => Math.floor(m.left + m.width / 2) + 0.5), $ = w[w.length - 1], N = `M${l} ${d}V${h - j}Q${l} ${h} ${l + j} ${h}`, p = `H${l + j}Q${l} ${_} ${l} ${_ + j}V${y}`;
  return {
    width: o.width,
    height: o.height,
    trunk: `${N}H${$ - j}M${$ - j} ${_}${p}`,
    lanes: f.map((m, x) => {
      const I = w[x], A = x === w.length - 1, D = A ? `H${I - j}Q${I} ${h} ${I} ${h + j}V${m.top}` : `H${I}V${m.top}`, E = A ? `V${_ - j}Q${I} ${_} ${I - j} ${_}` : `V${_}`;
      return {
        top: A ? `M${I - j} ${h}Q${I} ${h} ${I} ${h + j}V${m.top}` : `M${I} ${h}V${m.top}`,
        bottom: `M${I} ${m.bottom}${E}`,
        ports: [
          [I, m.top + 0.5],
          [I, m.bottom - 0.5]
        ],
        down: `${N}${D}`,
        up: `M${I} ${m.bottom}${E}${p}`
      };
    })
  };
}
function bs({
  mark: e,
  summary: t,
  lanes: r,
  colors: s,
  on: o,
  handle: c,
  reduced: i
}) {
  const l = k(null), [d, y] = S(null), f = k(null), b = k("");
  return T(() => {
    const h = l.current?.parentElement;
    if (!h) return;
    const _ = () => {
      const $ = (r.current ?? []).filter((m) => !!m);
      if (!e.current || !t.current) return;
      const N = xs(h, e.current, t.current, $), p = JSON.stringify(N);
      p !== b.current && (b.current = p, f.current = N, y(N));
    };
    _();
    const w = new ResizeObserver(_);
    w.observe(h);
    for (const $ of r.current ?? []) $ && w.observe($);
    return e.current && w.observe(e.current), t.current && w.observe(t.current), () => w.disconnect();
  }, [e, t, r, s.length]), T(() => {
    c.current = {
      pulse(h, _) {
        const w = f.current, $ = l.current;
        if (i || !w || !$ || !w.lanes[h]) return;
        const N = document.createElementNS("http://www.w3.org/2000/svg", "path");
        N.setAttribute("d", _ === "down" ? w.lanes[h].down : w.lanes[h].up), N.setAttribute("class", a.pulse), $.appendChild(N);
        const p = N.getTotalLength();
        N.style.stroke = s[h], N.style.strokeDasharray = `${X}, ${p + X}`, N.style.strokeDashoffset = String(X);
        const m = N.animate([{ strokeDashoffset: X }, { strokeDashoffset: -p }], {
          duration: ks,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "forwards"
        }), x = () => N.remove();
        m.onfinish = x, m.oncancel = x;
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
      children: d && /* @__PURE__ */ u(z, { children: [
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
const ws = 4, fe = (e) => `var(--pui-series-${e % ws + 1})`;
function de({ status: e, tool: t, children: r }) {
  return /* @__PURE__ */ u(z, { children: [
    /* @__PURE__ */ n("span", { className: a.activityIcon, children: e.glyph === "tool" ? /* @__PURE__ */ n(Ae, { tool: t ?? "" }) : /* @__PURE__ */ n(Y, { kind: e.glyph }) }),
    r ?? (e.shimmer ? /* @__PURE__ */ n(Fe, { children: e.text }) : /* @__PURE__ */ n("span", { children: e.text }))
  ] });
}
function Ns(e, t) {
  switch (e.status) {
    case "idle":
      return { glyph: "idle", text: "Ready" };
    case "planning":
      return { glyph: "spin", text: "Planning", shimmer: !0 };
    case "running": {
      const r = e.lanes.filter(De).length, s = e.lanes.filter((o) => Ee(e, o, t) !== null).length;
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
function $s(e, t) {
  const r = e.dispatching ? e.plan.length : t, s = e.lanes.filter((o) => o.phase === "done").length;
  return e.status === "summarizing" ? { glyph: "spin", text: `Merging ${s} results` } : e.status === "done" ? { glyph: "done", text: `Merged ${s} results` } : e.status === "stopped" ? { glyph: "stop", text: `${s} of ${r} returned` } : e.dispatching ? { glyph: "idle", text: `${s} of ${r} returned` } : { glyph: "idle", text: `Waits for ${r} results` };
}
function vs(e, t) {
  const r = e.tool;
  switch (e.phase) {
    case "waiting":
      return { key: "waiting", glyph: "idle", text: "Waiting for the plan", label: "Waiting for the plan" };
    case "planned":
      return t !== null ? { key: "queued", glyph: "queued", text: `Queued, ${ds(t)} in line`, label: "Queued" } : { key: "planned", glyph: "idle", text: "Planned", label: "Planned" };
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
function Is(e) {
  const t = (s) => /* @__PURE__ */ n("span", { className: a.clip, children: s });
  if (!e.subtask) return { key: "empty", tone: "muted", node: t(" ") };
  if ((e.phase === "error" || e.phase === "failed") && e.error) return { key: `error:${e.error.message}`, tone: "danger", node: t(e.error.message) };
  if (e.phase === "done" && e.result !== null) return { key: "result", node: /* @__PURE__ */ n(Ie, { text: e.result, streaming: !1, settled: !0 }) };
  if (e.line) {
    const s = e.phase === "working" || e.phase === "starting";
    return { key: `line:${e.line.key}`, node: /* @__PURE__ */ n(Ie, { text: e.line.text, streaming: s, settled: !s }) };
  }
  const r = e.subtask.instruction ?? e.subtask.title;
  return { key: `brief:${r}`, tone: "muted", node: t(r) };
}
function js({ row: e }) {
  switch (e.kind) {
    case "tool":
      return /* @__PURE__ */ u("li", { className: a.logRow, "data-tone": e.failed ? "danger" : void 0, children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: e.failed ? /* @__PURE__ */ n(Y, { kind: "error" }) : /* @__PURE__ */ n(Ae, { tool: e.tool }) }),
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
        /* @__PURE__ */ n(ge, { from: e.start, to: e.end, className: `${a.tabular} ${a.logTime}` })
      ] });
    case "retry":
      return /* @__PURE__ */ u("li", { className: a.logRow, children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: /* @__PURE__ */ n(Se, {}) }),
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
        /* @__PURE__ */ n("span", { className: a.logIcon, children: /* @__PURE__ */ n(Y, { kind: "done" }) }),
        /* @__PURE__ */ u("span", { className: a.logMain, children: [
          /* @__PURE__ */ n("span", { className: a.logTitle, children: "Returned to the lead" }),
          /* @__PURE__ */ n("span", { className: a.logDetail, children: e.text })
        ] })
      ] });
    case "fail":
      return /* @__PURE__ */ u("li", { className: a.logRow, "data-tone": "danger", children: [
        /* @__PURE__ */ n("span", { className: a.logIcon, children: /* @__PURE__ */ n(Y, { kind: "error" }) }),
        /* @__PURE__ */ u("span", { className: a.logMain, children: [
          /* @__PURE__ */ n("span", { className: a.logTitle, children: "Gave up" }),
          /* @__PURE__ */ n("span", { className: a.logDetail, children: e.message })
        ] })
      ] });
  }
}
function Ts({
  lane: e,
  index: t,
  place: r,
  open: s,
  onToggle: o,
  laneRef: c
}) {
  const i = Je(), l = vs(e, r), d = Is(e), y = e.subtask?.title ?? "Unassigned", f = e.dispatchedAt !== null;
  return /* @__PURE__ */ u("div", { ref: c, className: a.lane, "data-phase": r !== null ? "queued" : e.phase, style: { "--lane": fe(t) }, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: a.laneButton,
        "aria-expanded": s,
        "aria-controls": i,
        "aria-label": `${y}, ${e.worker.name}. ${l.label}. ${s ? "Hide" : "Show"} transcript`,
        onClick: o,
        children: [
          /* @__PURE__ */ u("span", { className: a.laneHead, children: [
            /* @__PURE__ */ n("span", { className: a.laneMark, "aria-hidden": "true", children: e.worker.mark }),
            /* @__PURE__ */ n("span", { className: a.laneModel, children: e.worker.name }),
            /* @__PURE__ */ n("span", { className: a.laneTime, "data-hidden": !f || void 0, children: /* @__PURE__ */ n(ge, { from: e.dispatchedAt, to: e.endedAt, className: a.tabular }) })
          ] }),
          /* @__PURE__ */ n("span", { className: a.laneTitle, "data-muted": !e.subtask || void 0, children: /* @__PURE__ */ n(F, { id: y, className: a.laneTitleText, children: y }) }),
          /* @__PURE__ */ n(F, { id: l.key, className: a.activity, attrs: { "data-tone": l.tone }, children: /* @__PURE__ */ n(de, { status: l, tool: e.tool?.name, children: /* @__PURE__ */ n("span", { className: a.activityLabel, children: l.key === "error" && e.error?.retryAt != null ? /* @__PURE__ */ u(z, { children: [
            "Failed, retrying in ",
            /* @__PURE__ */ n(_s, { at: e.error.retryAt, className: a.tabular })
          ] }) : l.shimmer ? /* @__PURE__ */ n(Fe, { children: l.text }) : l.text }) }) }),
          /* @__PURE__ */ n(F, { id: d.key, className: a.output, attrs: { "data-tone": d.tone }, children: d.node }),
          /* @__PURE__ */ u("span", { className: a.laneFoot, children: [
            /* @__PURE__ */ u("span", { className: a.laneMetrics, "data-hidden": !f || void 0, children: [
              /* @__PURE__ */ u("span", { children: [
                /* @__PURE__ */ n(je, { value: e.tokens, format: Le, className: a.tabular }),
                " tokens"
              ] }),
              /* @__PURE__ */ n("span", { className: a.dot, "aria-hidden": "true" }),
              /* @__PURE__ */ n(je, { value: e.cost, format: us, className: a.tabular })
            ] }),
            /* @__PURE__ */ n(yt, { className: a.chevron })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ n(te, { open: s, id: i, className: a.collapse, children: /* @__PURE__ */ n("div", { className: a.transcript, children: e.subtask ? e.log.length ? /* @__PURE__ */ n("ol", { className: a.log, children: e.log.map((b, h) => /* @__PURE__ */ n(js, { row: b }, h)) }) : /* @__PURE__ */ n("p", { className: a.logEmpty, children: "No tool calls yet." }) : /* @__PURE__ */ n("p", { className: a.logEmpty, children: "This lane has no subtask yet." }) }) })
  ] });
}
function Ms({ text: e }) {
  const t = ue(() => {
    const l = e.split(`
`).filter((y) => y.trim()), d = [];
    for (const y of l) {
      const f = y.startsWith("- ");
      d.push({ list: f, chunks: pe(f ? y.slice(2) : y) });
    }
    return d;
  }, [e]), r = t.reduce((l, d) => l + d.chunks.length, 0);
  let o = me(r, !0);
  const c = t.map((l) => {
    const d = Math.max(0, Math.min(l.chunks.length, o));
    return o -= d, { ...l, chunks: l.chunks.slice(0, d) };
  }), i = [];
  for (let l = 0; l < c.length; l++) {
    const d = c[l];
    if (!d.chunks.length) continue;
    if (!d.list) {
      i.push(
        /* @__PURE__ */ n("p", { children: d.chunks.map((b, h) => /* @__PURE__ */ n("span", { className: a.chunk, children: b }, h)) }, l)
      );
      continue;
    }
    const y = [];
    let f = l;
    for (; f < c.length && c[f].list; f++)
      c[f].chunks.length && y.push(
        /* @__PURE__ */ n("li", { children: c[f].chunks.map((b, h) => /* @__PURE__ */ n("span", { className: a.chunk, children: b }, h)) }, f)
      );
    i.push(/* @__PURE__ */ n("ul", { children: y }, l)), l = f - 1;
  }
  return /* @__PURE__ */ n("div", { className: a.summaryText, children: i });
}
const Te = (e) => e.plan.map((t) => ({ subtask: t, lane: e.lanes.findIndex((r) => r.subtask?.id === t.id) }));
function Ss({ subtask: e, lane: t, open: r }) {
  return /* @__PURE__ */ n(te, { open: r, appear: !0, unmountClosed: !0, as: "li", className: a.planItem, children: /* @__PURE__ */ u("span", { className: a.planInner, children: [
    /* @__PURE__ */ n("span", { className: a.planDot, "aria-hidden": "true", style: { "--lane": fe(Math.max(0, t)) } }),
    /* @__PURE__ */ n("span", { className: a.planText, children: /* @__PURE__ */ n(fs, { text: e.instruction ?? e.title, streaming: !0 }) })
  ] }) });
}
const As = (e) => e.split(`
`).map((t) => t.trim()).filter(Boolean).join(`
`);
function zs({
  goal: e,
  workers: t,
  lead: r,
  run: s,
  plan: o,
  concurrency: c,
  defaultConcurrency: i,
  onConcurrencyChange: l,
  autoStart: d = !1,
  onComplete: y,
  className: f
}) {
  const b = Xe(), h = Math.max(1, Math.min(4, t.length)), [_, w] = S(() => Math.min(h, Math.max(1, i ?? h))), $ = Math.min(h, Math.max(1, c ?? _)), N = k($);
  N.current = $;
  const [p, m] = S(() => Ce(t)), x = k(p), [I, A] = S(() => t.map(() => !1)), [D, E] = S(null), H = k(null), q = k(null), L = k(null), V = k([]), P = k(null), Q = k(null), _e = k(!1), se = k({ goal: e, plan: o, workers: t, run: s, onComplete: y });
  se.current = { goal: e, plan: o, workers: t, run: s, onComplete: y };
  const ae = (g) => {
    x.current = is(x.current, g), m(x.current);
  }, ye = (g) => x.current.lanes.findIndex((v) => v.subtask?.id === g), ze = (g) => {
    ae({ type: "event", at: performance.now(), event: g }), g.type === "dispatch" && P.current?.pulse(ye(g.subtaskId), "down"), g.type === "result" && P.current?.pulse(ye(g.subtaskId), "up"), g.type === "done" && se.current.onComplete?.(ps(x.current));
  }, ke = async () => {
    Q.current?.abort();
    const g = new AbortController();
    Q.current = g, _e.current = !0;
    const { goal: v, plan: M, workers: C, run: re } = se.current, oe = x.current;
    E(oe.plan.length ? { run: oe.run, rows: Te(oe) } : null), ae({ type: "start", at: performance.now(), workers: C });
    try {
      const le = re({ goal: v, plan: M ?? [], workers: C, concurrency: () => N.current, signal: g.signal });
      for await (const Ge of le) {
        if (g.signal.aborted) break;
        ze(Ge);
      }
    } catch (le) {
      g.signal.aborted || console.error(le);
    }
  }, Pe = () => {
    Q.current?.abort(), ae({ type: "stop", at: performance.now() });
  };
  ce(() => () => Q.current?.abort(), []);
  const xe = k(b);
  xe.current = b, ce(() => {
    const g = H.current;
    if (!g || !d) return;
    const v = new IntersectionObserver((M) => {
      M.some((C) => C.isIntersecting) && (v.disconnect(), !_e.current && !xe.current && !matchMedia("(prefers-reduced-motion: reduce)").matches && ke());
    });
    return v.observe(g), () => v.disconnect();
  }, [d]), T(() => {
    A((g) => g.length === t.length ? g : t.map((v, M) => g[M] ?? !1));
  }, [t.length]);
  const He = (g) => {
    c === void 0 && w(g), l?.(g);
  }, K = p.status === "planning" || p.status === "running" || p.status === "merging" || p.status === "summarizing", be = p.status === "done" || p.status === "stopped", we = Ns(p, $), Ne = $s(p, o?.length ?? t.length), [B, qe] = S(null);
  p.status === "done" && B?.run !== p.run && qe({ ...ne(p), run: p.run, speed: Be(p), summary: As(p.summary) });
  const Ve = t.map((g, v) => fe(v)), Qe = p.lanes.map((g) => ({ top: g.reached, bottom: g.phase === "done" })), Ke = Te(p), G = p.summary ? "summary" : p.status === "stopped" ? "stopped" : "hint";
  return /* @__PURE__ */ n(We.Provider, { value: b, children: /* @__PURE__ */ u(
    "div",
    {
      ref: H,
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
                Ye,
                {
                  label: "Concurrency limit",
                  options: Array.from({ length: h }, (g, v) => ({ value: String(v + 1), label: String(v + 1) })),
                  value: String($),
                  onValueChange: (g) => He(Number(g))
                }
              )
            ] }),
            /* @__PURE__ */ u(Me, { type: "button", variant: K ? "secondary" : "primary", className: a.run, onClick: K ? Pe : () => {
              ke();
            }, children: [
              K ? /* @__PURE__ */ n(_t, {}) : be ? /* @__PURE__ */ n(Se, {}) : /* @__PURE__ */ n(ft, {}),
              K ? "Stop" : be ? "Run again" : "Run"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u("div", { className: a.flow, children: [
          /* @__PURE__ */ u("section", { className: a.node, "aria-label": "Lead agent", children: [
            /* @__PURE__ */ u("div", { className: a.nodeRow, children: [
              /* @__PURE__ */ n("span", { ref: q, className: a.nodeMark, "aria-hidden": "true", children: r.mark }),
              /* @__PURE__ */ u("span", { className: a.nodeName, children: [
                r.name,
                /* @__PURE__ */ n("span", { className: a.nodeRole, children: "Lead" })
              ] }),
              /* @__PURE__ */ u("span", { className: a.nodeStatus, children: [
                /* @__PURE__ */ n(F, { id: we.text, className: a.statusInner, children: /* @__PURE__ */ n(de, { status: we }) }),
                p.startedAt !== null && /* @__PURE__ */ n(ge, { from: p.startedAt, to: p.endedAt, className: `${a.tabular} ${a.nodeTime}` })
              ] })
            ] }),
            /* @__PURE__ */ u("div", { className: a.nodeBody, children: [
              /* @__PURE__ */ n(te, { open: p.status === "idle", unmountClosed: !0, as: "p", className: a.hint, children: /* @__PURE__ */ u("span", { className: a.hintInner, children: [
                "Writes a plan, then splits it across ",
                t.length,
                " subagents."
              ] }) }),
              /* @__PURE__ */ n("ol", { className: a.plan, "aria-label": "Plan", children: [
                ...D && D.run !== p.run ? D.rows.map((g) => ({ ...g, run: D.run, open: !1 })) : [],
                ...Ke.map((g) => ({ ...g, run: p.run, open: !0 }))
              ].map(({ subtask: g, lane: v, run: M, open: C }) => /* @__PURE__ */ n(Ss, { subtask: g, lane: v, open: C }, `${M}:${g.id}`)) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: a.lanes, style: { "--count": t.length }, children: p.lanes.map((g, v) => /* @__PURE__ */ n(
            Ts,
            {
              lane: g,
              index: v,
              place: Ee(p, g, $),
              open: I[v] ?? !1,
              onToggle: () => A((M) => M.map((C, re) => re === v ? !C : C)),
              laneRef: (M) => {
                V.current[v] = M;
              }
            },
            g.worker.id
          )) }),
          /* @__PURE__ */ u("section", { ref: L, className: a.node, "aria-label": "Summary", children: [
            /* @__PURE__ */ u("div", { className: a.nodeRow, children: [
              /* @__PURE__ */ n("span", { className: a.nodeMark, "aria-hidden": "true", children: r.mark }),
              /* @__PURE__ */ n("span", { className: a.nodeName, children: "Summary" }),
              /* @__PURE__ */ n("span", { className: a.nodeStatus, children: /* @__PURE__ */ n(F, { id: Ne.text, className: a.statusInner, children: /* @__PURE__ */ n(de, { status: Ne }) }) })
            ] }),
            /* @__PURE__ */ u("div", { className: a.nodeBody, children: [
              /* @__PURE__ */ n(F, { id: G, as: "div", className: G === "summary" ? a.summaryBox : a.hint, children: G === "summary" ? /* @__PURE__ */ n(Ms, { text: p.summary }) : G === "stopped" ? "Stopped before the lead could merge the results." : "The lead merges what the subagents return here." }),
              B && /* @__PURE__ */ n(te, { open: p.status === "done", appear: !0, unmountClosed: !0, delay: 40, className: a.totalsWrap, children: /* @__PURE__ */ u("div", { className: a.totals, children: [
                /* @__PURE__ */ u("dl", { className: a.stats, children: [
                  /* @__PURE__ */ u("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Tokens" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: Le(B.tokens) })
                  ] }),
                  /* @__PURE__ */ u("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Cost" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: hs(B.cost) })
                  ] }),
                  /* @__PURE__ */ u("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "Wall time" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: ee(B.wallMs) })
                  ] }),
                  /* @__PURE__ */ u("div", { children: [
                    /* @__PURE__ */ n("dt", { children: "In sequence" }),
                    /* @__PURE__ */ n("dd", { className: a.tabular, children: ee(B.sequentialMs) })
                  ] })
                ] }),
                /* @__PURE__ */ u("div", { className: a.speedRow, children: [
                  /* @__PURE__ */ u("span", { className: a.speed, children: [
                    /* @__PURE__ */ n(kt, {}),
                    B.speed
                  ] }),
                  /* @__PURE__ */ n(rs, { text: B.summary })
                ] })
              ] }) })
            ] })
          ] }),
          /* @__PURE__ */ n(bs, { mark: q, summary: L, lanes: V, colors: Ve, on: Qe, handle: P, reduced: b })
        ] }),
        /* @__PURE__ */ n("p", { className: a.srOnly, role: "status", "aria-live": "polite", "data-ao-live": "", children: p.announcement })
      ]
    }
  ) });
}
export {
  zs as AgentOrchestrator
};
