// The gallery's stand-in for an agent runtime: an OrchestratorRun that plans, dispatches and streams scripted lanes on timers.
import type { OrchestratorEvent, OrchestratorRun, OrchestratorRunContext, OrchestratorSubtask } from "@/components/pui/blocks/agent-orchestrator/agent-orchestrator";
import { PULSE_MS } from "@/components/pui/blocks/agent-orchestrator/wires";

/** A lane starts once the packet running down its connector lands. */
const LAND_MS = PULSE_MS;

/** One timed step of a lane's script, in ms from the moment work reaches the lane. */
type Beat =
  | [number, "tool", string, string?]
  | [number, "out", string]
  | [number, "res", string?]
  | [number, "err", string, number]
  | [number, "retry"]
  | [number, "done", string];

export interface LaneScript {
  beats: Beat[];
  /** Running totals the lane reports: [ms, tokens, cost]. */
  usage: [number, number, number][];
}

/** A plan nobody scripted still plays: search, read, write, with output drawn from its own words. */
function genericScript(subtask: OrchestratorSubtask, k: number): LaneScript {
  const topic = subtask.title.toLowerCase();
  const shift = (k % 3) * 180;
  return {
    beats: [
      [0, "tool", "Web search", topic],
      [380, "out", `Found sources on ${topic}`],
      [1400 + shift, "res", `${4 + (k % 4)} results`],
      [1400 + shift, "tool", "Fetch page", `${topic.split(" ")[0]}.com`],
      [1900 + shift, "out", `Read the main page about ${topic}`],
      [3500 + shift, "res", "Read 2,400 words"],
      [3500 + shift, "tool", "Write findings"],
      [3900 + shift, "out", `Summarised what matters about ${topic}`],
      [5300 + shift, "done", `Wrote up ${topic}.`],
    ],
    usage: [
      [400, 1200, 0.002],
      [1900 + shift, 6400, 0.009],
      [3900 + shift, 12800, 0.018],
      [5300 + shift, 16000, 0.022],
    ],
  };
}

/** Rejects when the run is stopped, so every pending wait unwinds at once. */
function sleep(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason);
    if (ms <= 0) return resolve();
    const id = setTimeout(done, Math.max(0, ms));
    function done() {
      signal.removeEventListener("abort", abort);
      resolve();
    }
    function abort() {
      clearTimeout(id);
      reject(signal.reason);
    }
    signal.addEventListener("abort", abort, { once: true });
  });
}

/** An async queue: producers push events from concurrent lanes, the generator drains them in order. */
function channel<T>() {
  const items: T[] = [];
  let wake: (() => void) | null = null;
  let closed = false;
  let failure: unknown = null;
  return {
    push(item: T) {
      items.push(item);
      wake?.();
    },
    close(error?: unknown) {
      closed = true;
      failure = error ?? null;
      wake?.();
    },
    async *drain() {
      for (;;) {
        while (items.length) yield items.shift()!;
        if (closed) {
          if (failure) throw failure;
          return;
        }
        await new Promise<void>((resolve) => (wake = resolve));
        wake = null;
      }
    },
  };
}

/** What a simulated run plays: a script per subtask id (a subtask without one gets a generic script) and the lead's summary in chunks. */
export interface RunScript {
  lanes: Record<string, LaneScript>;
  summary: string[];
}

/**
 * Builds the gallery's run. It plans the subtasks it is given, dispatches them up to the live concurrency limit,
 * runs each lane through its scripted tool calls with token usage, then streams the lead's summary.
 */
export const simulatedRun = (script: RunScript): OrchestratorRun => (context) => simulate(script, context);

async function* simulate({ lanes, summary }: RunScript, context: OrchestratorRunContext): AsyncGenerator<OrchestratorEvent> {
  const { plan, signal, concurrency } = context;
  const events = channel<OrchestratorEvent>();
  const t0 = performance.now();
  const at = (ms: number) => sleep(ms - (performance.now() - t0), signal);

  const runLane = async (subtask: OrchestratorSubtask, k: number) => {
    const script = lanes[subtask.id] ?? genericScript(subtask, k);
    const id = subtask.id;
    events.push({ type: "dispatch", subtaskId: id });
    await sleep(LAND_MS, signal);
    const start = performance.now();
    const wait = (ms: number) => sleep(ms - (performance.now() - start), signal);
    const timeline = [
      ...script.beats.map((b) => ({ t: b[0], beat: b })),
      ...script.usage.map(([t, tokens, cost], i) => {
        const [, pt, pc] = script.usage[i - 1] ?? [0, 0, 0];
        return { t, usage: { tokens: tokens - pt, cost: cost - pc } };
      }),
    ].sort((a, b) => a.t - b.t || ("usage" in a ? 1 : 0) - ("usage" in b ? 1 : 0));
    for (const step of timeline) {
      await wait(step.t);
      if ("usage" in step) {
        events.push({ type: "usage", subtaskId: id, ...step.usage });
        continue;
      }
      const b = step.beat;
      if (b[1] === "tool") events.push({ type: "tool", subtaskId: id, tool: b[2], target: b[3] });
      else if (b[1] === "out") events.push({ type: "output", subtaskId: id, delta: b[2], newLine: true });
      else if (b[1] === "res") events.push({ type: "toolResult", subtaskId: id, detail: b[2] });
      else if (b[1] === "err") events.push({ type: "error", subtaskId: id, message: b[2], retryInMs: b[3] });
      else if (b[1] === "retry") events.push({ type: "retry", subtaskId: id });
      else events.push({ type: "result", subtaskId: id, text: b[2] });
    }
  };

  const lead = async () => {
    for (const [k, subtask] of plan.entries()) {
      await at(510 + k * 240);
      events.push({ type: "plan", subtask });
    }
    await at(510 + Math.max(0, plan.length - 1) * 240 + 330);
    events.push({ type: "usage", tokens: 6100, cost: 0.034 });

    // Dispatch while slots are free. The first wave goes out 120ms apart; a returning lane hands its
    // slot to the next subtask in the same tick, and the live limit is rechecked as it changes.
    const waiting = plan.map((subtask, k) => [subtask, k] as const);
    let active = 0;
    let left = plan.length;
    let lastDispatch = -Infinity;
    let pumping = false;
    let settled!: () => void;
    let failed!: (error: unknown) => void;
    const all = new Promise<void>((resolve, reject) => {
      settled = resolve;
      failed = reject;
    });
    all.catch(() => {});
    const slots = () => Math.max(1, concurrency());
    const launch = () => {
      const next = waiting.shift();
      if (!next) return;
      active++;
      lastDispatch = performance.now();
      runLane(...next).then(() => {
        active--;
        left--;
        if (!left) settled();
        else pump();
      }, failed);
    };
    const pump = async () => {
      if (pumping) return;
      pumping = true;
      try {
        while (waiting.length && active < slots()) {
          const gap = lastDispatch + 120 - performance.now();
          if (gap > 0) await sleep(gap, signal);
          if (active < slots()) launch();
        }
      } catch (error) {
        failed(error);
      } finally {
        pumping = false;
      }
    };
    pump();
    while (left) {
      await Promise.race([all, sleep(100, signal)]);
      pump();
    }
    await all;
    await sleep(600, signal);
    events.push({ type: "usage", tokens: 9300, cost: 0.051 });
    for (const [k, delta] of summary.entries()) {
      if (k) await sleep(115, signal);
      events.push({ type: "summary", delta });
    }
    await sleep(110, signal);
    events.push({ type: "done" });
  };

  lead().then(
    () => events.close(),
    (error) => events.close(signal.aborted ? undefined : error),
  );
  yield* events.drain();
}
