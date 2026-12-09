import type { ReactNode } from "react";

export interface OrchestratorSubtask {
  id: string;
  title: string;
  instruction?: string;
  workerId?: string;
}

export interface OrchestratorWorker {
  id: string;
  name: string;
  mark?: ReactNode;
}

export interface OrchestratorLead {
  name: string;
  mark?: ReactNode;
}

export type OrchestratorEvent =
  | { type: "plan"; subtask: OrchestratorSubtask }
  | { type: "dispatch"; subtaskId: string }
  | { type: "tool"; subtaskId: string; tool: string; target?: string }
  | { type: "toolResult"; subtaskId: string; detail?: string }
  | { type: "output"; subtaskId: string; delta: string; newLine?: boolean }
  | { type: "usage"; subtaskId?: string; tokens: number; cost: number }
  | { type: "error"; subtaskId: string; message: string; retryInMs?: number }
  | { type: "retry"; subtaskId: string }
  | { type: "result"; subtaskId: string; text: string }
  | { type: "fail"; subtaskId: string; message: string }
  | { type: "summary"; delta: string }
  | { type: "done" };

export interface OrchestratorRunContext {
  goal: string;
  plan: OrchestratorSubtask[];
  workers: OrchestratorWorker[];
  concurrency: () => number;
  signal: AbortSignal;
}

export type OrchestratorRun = (context: OrchestratorRunContext) => AsyncIterable<OrchestratorEvent>;

export interface OrchestratorLaneResult {
  subtask: OrchestratorSubtask;
  worker: OrchestratorWorker;
  status: "returned" | "failed" | "stopped";
  text: string;
  tokens: number;
  cost: number;
  ms: number;
}

export interface OrchestratorResult {
  summary: string;
  tokens: number;
  cost: number;
  wallMs: number;
  sequentialMs: number;
  speedup: number;
  lanes: OrchestratorLaneResult[];
}

/** Where a lane is in its life. Queued is not stored: it is a planned lane while every slot is taken. */
export type LanePhase = "waiting" | "planned" | "starting" | "working" | "error" | "done" | "failed" | "stopped";

export type LogRow =
  | { kind: "tool"; tool: string; target?: string; detail?: string; start: number; end: number | null; failed: boolean }
  | { kind: "retry"; attempt: number }
  | { kind: "result"; text: string }
  | { kind: "fail"; message: string };

/** One streamed line of output; a new key restarts the stream. */
export interface Line {
  key: number;
  text: string;
}

export interface LaneState {
  worker: OrchestratorWorker;
  subtask: OrchestratorSubtask | null;
  phase: LanePhase;
  dispatchedAt: number | null;
  endedAt: number | null;
  /** Work reached the lane: its connector and port take the lane colour. */
  reached: boolean;
  tool: { name: string; target?: string; attempt: number } | null;
  /** The attempt the next tool call belongs to, set by a retry. */
  attempt: number;
  toolCalls: number;
  log: LogRow[];
  line: Line | null;
  error: { message: string; retryAt: number | null } | null;
  result: string | null;
  tokens: number;
  cost: number;
}

export type RunStatus = "idle" | "planning" | "running" | "merging" | "summarizing" | "done" | "stopped";

export interface RunState {
  /** Counts runs, so a new run's rows never reuse the old run's keys. */
  run: number;
  status: RunStatus;
  simulated: boolean;
  startedAt: number | null;
  endedAt: number | null;
  plan: OrchestratorSubtask[];
  dispatching: boolean;
  lanes: LaneState[];
  leadTokens: number;
  leadCost: number;
  summary: string;
  firstDispatchAt: number | null;
  lastReturnAt: number | null;
  nextKey: number;
  announcement: string;
}

export type Action =
  | { type: "start"; at: number; simulated: boolean; workers: OrchestratorWorker[] }
  | { type: "event"; at: number; event: OrchestratorEvent }
  | { type: "stop"; at: number };

const blankLane = (worker: OrchestratorWorker): LaneState => ({
  worker,
  subtask: null,
  phase: "waiting",
  dispatchedAt: null,
  endedAt: null,
  reached: false,
  tool: null,
  attempt: 1,
  toolCalls: 0,
  log: [],
  line: null,
  error: null,
  result: null,
  tokens: 0,
  cost: 0,
});

export const initialState = (workers: OrchestratorWorker[]): RunState => ({
  run: 0,
  status: "idle",
  simulated: true,
  startedAt: null,
  endedAt: null,
  plan: [],
  dispatching: false,
  lanes: workers.map(blankLane),
  leadTokens: 0,
  leadCost: 0,
  summary: "",
  firstDispatchAt: null,
  lastReturnAt: null,
  nextKey: 1,
  announcement: "",
});

const ACTIVE: readonly LanePhase[] = ["starting", "working", "error"];
const SETTLED: readonly LanePhase[] = ["done", "failed"];

export const isActive = (lane: LaneState) => ACTIVE.includes(lane.phase);

/** Ends a tool call that is still running, as of `at`. */
const closeTool = (log: LogRow[], at: number, patch: Partial<Extract<LogRow, { kind: "tool" }>> = {}): LogRow[] => {
  let k = log.length - 1;
  while (k >= 0 && !(log[k].kind === "tool" && (log[k] as { end: number | null }).end === null)) k--;
  if (k < 0) return log;
  return log.map((row, i) => (i === k && row.kind === "tool" ? { ...row, end: at, ...patch } : row));
};

const formatSeconds = (ms: number) => `${(Math.max(0, ms) / 1000).toFixed(1)}s`;

export const totals = (s: RunState) => {
  const tokens = s.lanes.reduce((n, l) => n + l.tokens, s.leadTokens);
  const cost = s.lanes.reduce((n, l) => n + l.cost, s.leadCost);
  const wallMs = s.startedAt !== null && s.endedAt !== null ? s.endedAt - s.startedAt : 0;
  const laneMs = s.lanes.reduce((n, l) => n + (l.dispatchedAt !== null && l.endedAt !== null ? l.endedAt - l.dispatchedAt : 0), 0);
  const parallel = s.firstDispatchAt !== null && s.lastReturnAt !== null ? s.lastReturnAt - s.firstDispatchAt : 0;
  const sequentialMs = wallMs - parallel + laneMs;
  return { tokens, cost, wallMs, sequentialMs, speedup: wallMs > 0 ? sequentialMs / wallMs : 1 };
};

export const speedText = (s: RunState) => {
  const { speedup } = totals(s);
  return speedup < 1.05 ? "About the same as running in sequence" : `${speedup.toFixed(1)}x faster than running in sequence`;
};

function withLane(s: RunState, subtaskId: string, update: (lane: LaneState) => LaneState): RunState {
  const k = s.lanes.findIndex((l) => l.subtask?.id === subtaskId);
  if (k < 0) return s;
  const lanes = s.lanes.slice();
  lanes[k] = update(lanes[k]);
  return { ...s, lanes };
}

const laneOf = (s: RunState, subtaskId: string) => s.lanes.find((l) => l.subtask?.id === subtaskId);

/** After a lane settles: once nothing dispatched is still out, the lead starts merging. */
function settle(s: RunState, at: number): RunState {
  const out = s.lanes.some((l) => l.subtask && !SETTLED.includes(l.phase));
  return out ? s : { ...s, status: "merging", lastReturnAt: at };
}

function onEvent(s: RunState, e: OrchestratorEvent, at: number): RunState {
  switch (e.type) {
    case "plan": {
      if (s.lanes.some((l) => l.subtask?.id === e.subtask.id)) return s;
      const byId = s.lanes.findIndex((l) => !l.subtask && l.worker.id === e.subtask.workerId);
      const k = byId >= 0 ? byId : s.lanes.findIndex((l) => !l.subtask);
      if (k < 0) return s;
      const lanes = s.lanes.slice();
      lanes[k] = { ...lanes[k], subtask: e.subtask, phase: "planned" };
      return { ...s, lanes, plan: [...s.plan, e.subtask] };
    }
    case "dispatch": {
      const first = !s.dispatching;
      const next = withLane(s, e.subtaskId, (l) => ({ ...l, phase: "starting", dispatchedAt: at }));
      return {
        ...next,
        status: "running",
        dispatching: true,
        firstDispatchAt: s.firstDispatchAt ?? at,
        announcement: first ? `Plan ready. Dispatching ${s.plan.length} subtasks.` : s.announcement,
      };
    }
    case "tool":
      return withLane(s, e.subtaskId, (l) => ({
        ...l,
        phase: "working",
        reached: true,
        tool: { name: e.tool, target: e.target, attempt: l.attempt },
        attempt: 1,
        toolCalls: l.toolCalls + 1,
        log: [...closeTool(l.log, at), { kind: "tool", tool: e.tool, target: e.target, start: at, end: null, failed: false }],
      }));
    case "toolResult":
      return withLane(s, e.subtaskId, (l) => ({ ...l, log: closeTool(l.log, at, { detail: e.detail }) }));
    case "output": {
      const key = s.nextKey;
      const next = withLane(s, e.subtaskId, (l) => ({
        ...l,
        line: e.newLine || !l.line ? { key, text: e.delta } : { key: l.line.key, text: l.line.text + e.delta },
      }));
      return { ...next, nextKey: key + 1 };
    }
    case "usage":
      if (!e.subtaskId) return { ...s, leadTokens: s.leadTokens + e.tokens, leadCost: s.leadCost + e.cost };
      return withLane(s, e.subtaskId, (l) => ({ ...l, tokens: l.tokens + e.tokens, cost: l.cost + e.cost }));
    case "error": {
      const lane = laneOf(s, e.subtaskId);
      const next = withLane(s, e.subtaskId, (l) => ({
        ...l,
        phase: "error",
        error: { message: e.message, retryAt: e.retryInMs !== undefined ? at + e.retryInMs : null },
        log: closeTool(l.log, at, { detail: e.message, failed: true }),
      }));
      const tail = e.retryInMs !== undefined ? " Retrying." : "";
      return { ...next, announcement: lane ? `${lane.worker.name} hit an error: ${e.message}.${tail}` : s.announcement };
    }
    case "retry": {
      const lane = laneOf(s, e.subtaskId);
      const key = s.nextKey;
      const next = withLane(s, e.subtaskId, (l) => {
        const attempt = l.log.filter((r) => r.kind === "retry").length + 2;
        return {
          ...l,
          phase: "working",
          error: null,
          attempt,
          line: l.line ? { key, text: l.line.text } : null,
          log: [...l.log, { kind: "retry", attempt }],
        };
      });
      return { ...next, nextKey: key + 1, announcement: lane ? `${lane.worker.name} is retrying` : s.announcement };
    }
    case "result": {
      const next = withLane(s, e.subtaskId, (l) => ({
        ...l,
        phase: "done",
        endedAt: at,
        tool: null,
        error: null,
        result: e.text,
        log: [...closeTool(l.log, at), { kind: "result", text: e.text }],
      }));
      const lane = laneOf(s, e.subtaskId);
      const returned = next.lanes.filter((l) => l.phase === "done").length;
      return settle({ ...next, announcement: lane ? `${lane.worker.name} returned. ${returned} of ${next.plan.length} done.` : s.announcement }, at);
    }
    case "fail": {
      const lane = laneOf(s, e.subtaskId);
      const next = withLane(s, e.subtaskId, (l) => ({
        ...l,
        phase: "failed",
        endedAt: at,
        tool: null,
        error: { message: e.message, retryAt: null },
        log: [...closeTool(l.log, at, { failed: true }), { kind: "fail", message: e.message }],
      }));
      return settle({ ...next, announcement: lane ? `${lane.worker.name} gave up: ${e.message}.` : s.announcement }, at);
    }
    case "summary": {
      const first = s.status !== "summarizing";
      return {
        ...s,
        status: "summarizing",
        lastReturnAt: s.lastReturnAt ?? at,
        summary: s.summary + e.delta,
        announcement: first ? "Every subagent returned. Writing the summary." : s.announcement,
      };
    }
    case "done": {
      const next = { ...s, status: "done" as const, endedAt: at, lastReturnAt: s.lastReturnAt ?? at };
      return { ...next, announcement: `Done in ${formatSeconds(totals(next).wallMs)}, ${speedText(next)}.` };
    }
  }
}

export function reduce(s: RunState, a: Action): RunState {
  switch (a.type) {
    case "start":
      return {
        ...initialState(a.workers),
        run: s.run + 1,
        status: "planning",
        simulated: a.simulated,
        startedAt: a.at,
        announcement: a.simulated ? "Planning. This is a simulated run; nothing is sent." : "Planning.",
      };
    case "event":
      return s.status === "idle" || s.status === "done" || s.status === "stopped" ? s : onEvent(s, a.event, a.at);
    case "stop": {
      if (s.status === "idle" || s.status === "done" || s.status === "stopped") return s;
      const lanes = s.lanes.map((l): LaneState => {
        if (!l.subtask || SETTLED.includes(l.phase) || l.phase === "waiting") return l;
        return { ...l, phase: "stopped", endedAt: l.dispatchedAt !== null ? a.at : null, tool: null, log: closeTool(l.log, a.at) };
      });
      return { ...s, lanes, status: "stopped", endedAt: a.at, announcement: "Stopped" };
    }
  }
}

/** A planned lane waits in the queue while every slot is taken; its place counts from one. */
export function queuePlace(s: RunState, lane: LaneState, limit: number): number | null {
  if (lane.phase !== "planned" || !s.dispatching || s.status !== "running") return null;
  const active = s.lanes.filter(isActive).length;
  if (active < limit) return null;
  const waiting = s.plan.filter((t) => s.lanes.some((l) => l.subtask?.id === t.id && l.phase === "planned"));
  return waiting.findIndex((t) => t.id === lane.subtask?.id) + 1;
}

export const ordinal = (n: number) => {
  if (n === 1) return "next";
  const tens = n % 100;
  const suffix = tens >= 11 && tens <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th";
  return `${n}${suffix}`;
};

export const formatTokens = (n: number) => (n < 1000 ? String(Math.round(n)) : `${(n / 1000).toFixed(1)}k`);
export const formatLaneCost = (n: number) => `$${n.toFixed(3)}`;
export const formatTotalCost = (n: number) => `$${n.toFixed(2)}`;
export { formatSeconds };

export function result(s: RunState): OrchestratorResult {
  const t = totals(s);
  return {
    summary: s.summary,
    ...t,
    lanes: s.lanes.flatMap((l): OrchestratorLaneResult[] =>
      l.subtask
        ? [
            {
              subtask: l.subtask,
              worker: l.worker,
              status: l.phase === "done" ? "returned" : l.phase === "failed" ? "failed" : "stopped",
              text: l.result ?? l.error?.message ?? l.line?.text ?? "",
              tokens: l.tokens,
              cost: l.cost,
              ms: l.dispatchedAt !== null && l.endedAt !== null ? l.endedAt - l.dispatchedAt : 0,
            },
          ]
        : [],
    ),
  };
}
