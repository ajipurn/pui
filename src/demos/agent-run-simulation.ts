// The gallery's stand-in for an agent runtime: it plays a RunScript on a clock and feeds AgentRun the state it would get from a real run.
import { useCallback, useEffect, useRef, useState } from "react";
import type { AgentRunState, ChangedFile, ProposedChange, PullRequest, ResultFile, RunStep } from "@/components/pui/blocks/agent-run/agent-run";

/** A step of a simulated run. `ms` is how long it runs; a step with a change stops for approval. */
export interface ScriptStep extends Omit<RunStep, "status" | "elapsedMs" | "progress" | "text"> {
  ms: number;
  /** Counts up to this total while the step runs, as in "3 of 12". */
  total?: number;
  /** Static text, or text written from the reviewer's note when it follows a rejection. */
  text?: string | ((reason: string) => string);
  /** Played once after the first rejection; its summary replaces the result's when its change is approved. */
  revise?: { steps: ScriptStep[]; summary: string };
}

export interface RunScript {
  steps: ScriptStep[];
  result: { summary: string; tests?: { passed: number; total: number }; checks?: string[] };
}

const IDLE: AgentRunState = { status: "idle", elapsedMs: 0, steps: [] };
/** The simulation commits about 25 times a second. */
const COMMIT_MS = 40;

const fileStats = (files: ChangedFile[]): ResultFile[] =>
  files.map((f) => ({
    path: f.path,
    additions: f.lines.filter((l) => l.type === "add").length,
    deletions: f.lines.filter((l) => l.type === "del").length,
  }));

/**
 * Plays a RunScript. Finished steps are frozen objects, so memoized rows skip them; only the live step is
 * rebuilt as time passes.
 */
class Run {
  state: AgentRunState = IDLE;
  private queue: ScriptStep[] = [];
  private live: { script: ScriptStep; elapsed: number } | null = null;
  private revised = false;
  private summary: string;
  private reason = "";
  private approved: ProposedChange | null = null;
  private readonly script: RunScript;

  constructor(script: RunScript) {
    this.script = script;
    this.summary = script.result.summary;
  }

  start() {
    this.queue = [...this.script.steps];
    this.revised = false;
    this.reason = "";
    this.approved = null;
    this.summary = this.script.result.summary;
    this.state = { status: "working", elapsedMs: 0, steps: [] };
    this.next();
  }

  /** Advances the clock by `dt` milliseconds of work. */
  tick(dt: number) {
    if (this.state.status !== "working" || !this.live) return;
    const live = this.live;
    live.elapsed += dt;
    this.state = { ...this.state, elapsedMs: this.state.elapsedMs + dt };
    if (live.elapsed >= live.script.ms) this.finish();
    else if (live.script.total) this.replaceLive(this.stepOf(live.script, "running", live.elapsed));
  }

  approve() {
    const step = this.waiting();
    if (!step?.change) return;
    this.replaceLive({ ...step, status: "done", change: { ...step.change, outcome: { decision: "approved" } } });
    this.approved = step.change;
    this.state = { ...this.state, status: "working" };
    this.next();
  }

  reject(reason: string) {
    const step = this.waiting();
    if (!step?.change) return;
    this.replaceLive({ ...step, status: "rejected", change: { ...step.change, outcome: { decision: "rejected", reason } } });
    const script = this.live!.script;
    if (script.revise && !this.revised) {
      this.revised = true;
      this.reason = reason;
      this.summary = script.revise.summary;
      this.queue.unshift(...script.revise.steps);
      this.state = { ...this.state, status: "working" };
      this.next();
      return;
    }
    this.live = null;
    const sentBack = this.revised ? "sent back twice" : "sent back";
    this.state = { ...this.state, status: "stopped", result: { summary: `The change was ${sentBack}, so the agent stopped. No files were written.`, files: [] } };
  }

  private waiting() {
    const last = this.state.steps.at(-1);
    return this.state.status === "waiting" && last?.status === "waiting" ? last : null;
  }

  private stepOf(s: ScriptStep, status: RunStep["status"], elapsed: number): RunStep {
    const { ms, total, revise: _revise, text, ...rest } = s;
    const step: RunStep = { ...rest, status };
    const written = typeof text === "function" ? text(this.reason) : text;
    if (written) step.text = written;
    if (status !== "running") step.elapsedMs = ms;
    if (total && status === "running") step.progress = { value: Math.min(total, 1 + Math.floor((elapsed / ms) * total)), total };
    return step;
  }

  private replaceLive(step: RunStep) {
    this.state = { ...this.state, steps: [...this.state.steps.slice(0, -1), step] };
  }

  private finish() {
    const s = this.live!.script;
    if (s.change) {
      this.replaceLive(this.stepOf(s, "waiting", s.ms));
      this.state = { ...this.state, status: "waiting" };
      return;
    }
    this.replaceLive(this.stepOf(s, "done", s.ms));
    this.next();
  }

  private next() {
    const s = this.queue.shift();
    if (!s) {
      this.live = null;
      const { tests, checks } = this.script.result;
      this.state = {
        ...this.state,
        status: "done",
        result: { summary: this.summary, files: fileStats(this.approved?.files ?? []), tests, checks },
      };
      return;
    }
    this.live = { script: s, elapsed: 0 };
    this.state = { ...this.state, steps: [...this.state.steps, this.stepOf(s, "running", 0)] };
  }
}

/** Opens pull request #482 after 900ms. Nothing is sent anywhere. */
export const openSimulatedPullRequest = () => new Promise<PullRequest>((resolve) => setTimeout(() => resolve({ number: 482, url: "#" }), 900));

/**
 * The hook behind the simulation. Plays a RunScript on one requestAnimationFrame clock that only ticks while
 * `running` is true and the tab is visible, and never while a change waits for a decision.
 */
export function useSimulatedRun(script: RunScript, options: { running: boolean }) {
  const run = useRef<Run | null>(null);
  if (!run.current) run.current = new Run(script);
  const [state, setState] = useState<AgentRunState>(IDLE);
  const [visible, setVisible] = useState(() => typeof document === "undefined" || document.visibilityState === "visible");

  useEffect(() => {
    const sync = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    run.current = new Run(script);
    setState(IDLE);
  }, [script]);

  const ticking = options.running && visible && state.status === "working";
  useEffect(() => {
    if (!ticking) return;
    let raf = 0;
    let last = performance.now();
    let pending = 0;
    const frame = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      const r = run.current!;
      r.tick(dt);
      pending += dt;
      if (pending >= COMMIT_MS || r.state.status !== "working") {
        pending = 0;
        setState(r.state);
      }
      if (r.state.status === "working") raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [ticking]);

  const start = useCallback(() => {
    run.current!.start();
    setState(run.current!.state);
  }, []);
  const approve = useCallback(() => {
    run.current!.approve();
    setState(run.current!.state);
  }, []);
  const reject = useCallback((reason: string) => {
    run.current!.reject(reason);
    setState(run.current!.state);
  }, []);

  return { state, start, restart: start, approve, reject };
}
