import { createElement, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpenIcon,
  ClaudeMark,
  FilePenIcon,
  FileSearchIcon,
  FilesIcon,
  FlaskConicalIcon,
  GeminiMark,
  GlobeIcon,
  ListChecksIcon,
  NotebookPenIcon,
  ScaleIcon,
  SearchIcon,
  SquareTerminalIcon,
} from "@/components/pui/agent-status/icons";
import type { AgentActivity, AgentIcon, AgentRunStatus, AgentStep } from "@/components/pui/agent-status/agent-status";

export type AgentScenarioId = "coding" | "research";

interface ScriptStep {
  id: string;
  icon: AgentIcon;
  /** Present tense while it runs. */
  active: string;
  /** Past tense once finished. */
  done: string;
}

interface RunState {
  status: AgentRunStatus;
  activity?: AgentActivity;
  steps: AgentStep[];
  startedAt?: number;
  notice?: string;
  /** Virtual ms the current step has run, paused time left out. */
  stepMs: number;
}

/** One scripted moment: after `delay` ms of running time, `run` moves the state on. */
interface Beat {
  delay: number;
  run: (s: RunState) => RunState;
}

interface Scenario {
  agent: { name: string; mark: ReactNode };
  steps: ScriptStep[];
  beats: Beat[];
  /** The run waits here for Approve or Deny. */
  gate?: { at: number; approve: (s: RunState) => RunState; deny: (s: RunState) => RunState; approveNotice: string; denyNotice: string };
  /** The run fails here once; Retry resumes with the next beat. */
  failure?: { at: number; retry: (s: RunState) => RunState; notice: string };
}

const setStep = (s: RunState, i: number, patch: Partial<AgentStep>): RunState => ({ ...s, steps: s.steps.map((step, k) => (k === i ? { ...step, ...patch } : step)) });

function scenario(agent: Scenario["agent"], steps: ScriptStep[], build: (h: Helpers) => Omit<Scenario, "agent" | "steps">): Scenario {
  const h: Helpers = {
    activate: (i, progress) => (s) => ({
      ...setStep(s, i, { status: "active", label: steps[i].active, startedAt: Date.now(), durationMs: undefined }),
      status: "working",
      activity: { label: steps[i].active, icon: steps[i].icon, progress },
      stepMs: 0,
    }),
    finish: (i) => (s) => setStep(s, i, { status: "done", label: steps[i].done, durationMs: s.stepMs, startedAt: undefined }),
    tick: (s) => (s.activity?.progress ? { ...s, activity: { ...s.activity, progress: { ...s.activity.progress, value: s.activity.progress.value + 1 } } } : s),
    complete: (outcome) => (s) => ({ ...s, status: "done", activity: { label: outcome } }),
  };
  return { agent, steps, ...build(h) };
}

interface Helpers {
  activate: (i: number, progress?: { value: number; total: number }) => (s: RunState) => RunState;
  finish: (i: number) => (s: RunState) => RunState;
  tick: (s: RunState) => RunState;
  complete: (outcome: string) => (s: RunState) => RunState;
}

const then =
  (...fns: ((s: RunState) => RunState)[]) =>
  (s: RunState) =>
    fns.reduce((acc, f) => f(acc), s);

const CODING_STEPS: ScriptStep[] = [
  { id: "read", icon: FileSearchIcon, active: "Reading 12 files", done: "Read 12 files" },
  { id: "search", icon: SearchIcon, active: "Searching for prorateInvoice", done: "Found 4 call sites" },
  { id: "edit", icon: FilePenIcon, active: "Editing src/billing/invoice.ts", done: "Edited src/billing/invoice.ts" },
  { id: "tests-update", icon: FilesIcon, active: "Updating 5 test files", done: "Updated 5 test files" },
  { id: "tests", icon: FlaskConicalIcon, active: "Running tests", done: "Passed 12 of 12 tests" },
  { id: "push", icon: SquareTerminalIcon, active: "Pushing fix/proration-rounding", done: "Pushed fix/proration-rounding" },
];

/** Gaps between test results, as the original paces them. */
const TEST_TICKS = [300, 300, 250, 300, 235, 300, 250, 300, 300, 235, 300];

const coding = scenario({ name: "Claude Sonnet 5.5", mark: createElement(ClaudeMark, { style: { color: "#D97757" } }) }, CODING_STEPS, ({ activate, finish, tick, complete }) => {
  const beats: Beat[] = [
    { delay: 0, run: activate(0) },
    { delay: 1900, run: then(finish(0), activate(1)) },
    { delay: 1500, run: then(finish(1), activate(2)) },
    { delay: 2500, run: then(finish(2), activate(3)) },
    { delay: 1900, run: then(finish(3), activate(4, { value: 1, total: 12 })) },
    ...TEST_TICKS.map((delay) => ({ delay, run: tick })),
    {
      delay: 250,
      run: then(finish(4), (s) => ({
        ...setStep(s, 5, { status: "waiting", label: "Waiting for approval to run git push", startedAt: Date.now() }),
        status: "needs-input",
        activity: { label: "Needs your approval to run git push", icon: SquareTerminalIcon },
      })),
    },
    { delay: 1450, run: then(finish(5), complete("6 files changed")) },
  ];
  return {
    beats,
    gate: {
      at: beats.length - 1,
      approve: activate(5),
      deny: (s) => ({ ...setStep(s, 5, { status: "skipped", label: "Skipped git push", startedAt: undefined }), status: "done", activity: { label: "6 files changed, not pushed" } }),
      approveNotice: "Approved. The push is simulated in this preview.",
      denyNotice: "Denied. Nothing was pushed.",
    },
  };
});

const RESEARCH_STEPS: ScriptStep[] = [
  { id: "plan", icon: ListChecksIcon, active: "Planning 4 research questions", done: "Planned 4 questions" },
  { id: "search", icon: GlobeIcon, active: "Searching the web", done: "Found 18 results" },
  { id: "read", icon: BookOpenIcon, active: "Reading sources", done: "Read 9 sources" },
  { id: "compare", icon: ScaleIcon, active: "Comparing pricing across 5 vendors", done: "Compared 5 vendors" },
  { id: "write", icon: NotebookPenIcon, active: "Writing the brief", done: "Wrote a 640 word brief" },
];

const research = scenario({ name: "Gemini 4 Argon", mark: createElement(GeminiMark) }, RESEARCH_STEPS, ({ activate, finish, tick, complete }) => {
  const beats: Beat[] = [
    { delay: 0, run: activate(0) },
    { delay: 1400, run: then(finish(0), activate(1)) },
    { delay: 1900, run: then(finish(1), activate(2, { value: 1, total: 9 })) },
    ...[366, 397, 334, 337].map((delay) => ({ delay, run: tick })),
    {
      delay: 399,
      run: (s) => ({ ...setStep(s, 2, { status: "failed", label: "2 sources timed out" }), status: "failed", activity: { label: "Fetch failed · 2 sources timed out" } }),
    },
    ...[69, 337, 332, 336].map((delay) => ({ delay, run: tick })),
    { delay: 334, run: then(finish(2), activate(3)) },
    { delay: 2200, run: then(finish(3), activate(4)) },
    { delay: 2300, run: then(finish(4), complete("9 sources cited")) },
  ];
  return {
    beats,
    failure: {
      at: 7,
      retry: (s) => ({
        ...setStep(s, 2, { status: "active", label: RESEARCH_STEPS[2].active, startedAt: Date.now() - s.stepMs }),
        status: "working",
        activity: { label: RESEARCH_STEPS[2].active, icon: RESEARCH_STEPS[2].icon, progress: { value: 5, total: 9 } },
      }),
      notice: "Retrying the sources that timed out.",
    },
  };
});

const SCENARIOS: Record<AgentScenarioId, Scenario> = { coding, research };

const ready = (sc: Scenario): RunState => ({ status: "idle", steps: sc.steps.map((s) => ({ id: s.id, label: s.active, icon: s.icon, status: "pending" })), stepMs: 0 });

/**
 * The scripted runs behind the preview. Returns every AgentStatus prop for a run plus replay(). Nothing runs for
 * real: approvals, pushes, searches and Open run only update local state and say so through notice.
 */
export function useAgentRunSimulation({ scenarioId = "coding", startDelay = 900 }: { scenarioId?: AgentScenarioId; startDelay?: number } = {}) {
  const sc = SCENARIOS[scenarioId];
  const [state, setState] = useState<RunState>(() => ready(sc));
  // A new scenario starts from Ready in the same render, so its agent never shows the old run's state.
  const [shown, setShown] = useState(scenarioId);
  if (shown !== scenarioId) {
    setShown(scenarioId);
    setState(ready(sc));
  }
  const live = useRef(state);
  live.current = state;
  // The pending beat: which one, when it is due, and how long it still had when paused.
  const timer = useRef<{ id?: ReturnType<typeof setTimeout>; next: number; due: number; left?: number; pausedAt?: number }>({ next: 0, due: 0 });

  const commit = (s: RunState) => {
    live.current = s;
    setState(s);
  };

  const schedule = useCallback(
    (next: number, delay: number) => {
      const t = timer.current;
      clearTimeout(t.id);
      Object.assign(t, { next, due: performance.now() + delay, left: undefined, pausedAt: undefined });
      if (next >= sc.beats.length) return;
      t.id = setTimeout(() => {
        const beat = sc.beats[next];
        const s = beat.run({ ...live.current, stepMs: live.current.stepMs + beat.delay, notice: undefined });
        commit(s);
        // A gate or a failure holds the script until the person answers.
        if (s.status === "needs-input" || s.status === "failed" || s.status === "done") return;
        if (next + 1 < sc.beats.length) schedule(next + 1, sc.beats[next + 1].delay);
      }, delay);
    },
    [sc],
  );

  const start = useCallback(
    (delay: number) => {
      clearTimeout(timer.current.id);
      commit(ready(sc));
      timer.current = { next: 0, due: 0 };
      timer.current.id = setTimeout(() => {
        commit({ ...live.current, startedAt: Date.now() });
        schedule(0, 0);
      }, delay);
    },
    [sc, schedule],
  );

  useEffect(() => {
    start(startDelay);
    return () => clearTimeout(timer.current.id);
  }, [start, startDelay]);

  const onPause = () => {
    const t = timer.current;
    if (live.current.status !== "working") return;
    clearTimeout(t.id);
    t.left = Math.max(0, t.due - performance.now());
    t.pausedAt = Date.now();
    commit({ ...live.current, status: "paused", notice: "Paused. The simulated run waits where it stopped." });
  };
  const onResume = () => {
    const t = timer.current;
    if (live.current.status !== "paused") return;
    const held = Date.now() - (t.pausedAt ?? Date.now());
    // The live step's clock skips the pause too.
    const steps = live.current.steps.map((s) => (s.status === "active" && typeof s.startedAt === "number" ? { ...s, startedAt: s.startedAt + held } : s));
    commit({ ...live.current, status: "working", steps, notice: "Resumed." });
    schedule(t.next, t.left ?? 0);
  };
  const onStop = () => {
    const s = live.current;
    if (s.status !== "working" && s.status !== "paused") return;
    clearTimeout(timer.current.id);
    const steps = s.steps.map((step) => (step.status === "active" ? { ...step, status: "skipped" as const, label: "Stopped by you", startedAt: undefined } : step));
    commit({ ...s, status: "stopped", steps, notice: "Run stopped. Nothing else runs in this simulation." });
  };
  const onApprove = () => {
    if (live.current.status !== "needs-input" || !sc.gate) return;
    commit({ ...sc.gate.approve(live.current), notice: sc.gate.approveNotice });
    schedule(sc.gate.at, sc.beats[sc.gate.at].delay);
  };
  const onDeny = () => {
    if (live.current.status !== "needs-input" || !sc.gate) return;
    commit({ ...sc.gate.deny(live.current), notice: sc.gate.denyNotice });
  };
  const onRetry = () => {
    if (live.current.status !== "failed" || !sc.failure) return;
    commit({ ...sc.failure.retry(live.current), notice: sc.failure.notice });
    schedule(sc.failure.at + 1, sc.beats[sc.failure.at + 1].delay);
  };
  const onOpenRun = () => commit({ ...live.current, notice: "Opening the run log is simulated in this preview." });

  const { stepMs: _stepMs, ...props } = state;
  return {
    ...props,
    agent: sc.agent,
    onPause,
    onResume,
    onStop,
    onApprove,
    onDeny,
    onRetry,
    onOpenRun,
    /** Starts the run over after a short Ready. */
    replay: () => start(startDelay / 2),
  };
}
