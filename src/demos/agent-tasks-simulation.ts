import { useEffect, useMemo, useRef, useState } from "react";
import type { AgentTask, StartRequest } from "@/components/pui/blocks/agent-tasks/agent-tasks";
import { FIRST_PR, FLAKY_RUN, PR_MS, seedTasks, standardRun, type RunScript } from "./data/agent-tasks";

type Update = (id: string, change: (task: AgentTask) => AgentTask) => void;

const secondsOf = (ms: number) => Math.max(1, Math.round(ms / 1000));

/**
 * Walks preview tasks through their scripts. Each task runs on one chained timer, cleared on cancel,
 * retry and unmount; other one-shot timers (the simulated pull request) share the same bookkeeping.
 */
class DemoRunner {
  private timers = new Map<string, number>();

  private readonly update: Update;

  constructor(update: Update) {
    this.update = update;
  }

  later(key: string, ms: number, fn: () => void) {
    clearTimeout(this.timers.get(key));
    this.timers.set(
      key,
      window.setTimeout(() => {
        this.timers.delete(key);
        fn();
      }, ms),
    );
  }

  stop(key: string) {
    clearTimeout(this.timers.get(key));
    this.timers.delete(key);
  }

  stopAll() {
    for (const t of this.timers.values()) clearTimeout(t);
    this.timers.clear();
  }

  /** Runs from queued when the script has a queue time, otherwise from its first step, already live. */
  run(id: string, script: RunScript) {
    const { steps } = script;
    const finishStep = (i: number) => {
      const next = steps[i + 1];
      this.update(id, (t) => {
        const log = [...(t.steps ?? [])];
        log[log.length - 1] = { text: steps[i].done, state: "done", seconds: secondsOf(steps[i].ms) };
        if (!next) return { ...t, status: "ready", steps: log, step: undefined, finishedAt: Date.now(), files: script.files, checks: script.checks };
        log.push({ text: next.active, state: "active" });
        return { ...t, status: next.status, steps: log, step: next.status === "running" ? next.active : undefined };
      });
      if (next) this.later(id, next.ms, () => finishStep(i + 1));
    };
    const begin = () => {
      const first = steps[0];
      this.update(id, (t) => ({ ...t, status: first.status, steps: [{ text: first.active, state: "active" }], step: first.status === "running" ? first.active : undefined }));
      this.later(id, first.ms, () => finishStep(0));
    };
    if (script.queuedMs === undefined) this.later(id, steps[0].ms, () => finishStep(0));
    else this.later(id, script.queuedMs, begin);
  }
}

const STOP_WORDS = new Set(["a", "an", "the", "to", "of", "for", "in", "on", "at", "by", "and", "or", "with", "from", "into", "onto", "our", "my", "is", "be"]);

/** A branch name from the prompt: agent/ plus its first four meaningful words. */
function branchFor(prompt: string) {
  const words = prompt
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP_WORDS.has(w))
    .slice(0, 4);
  return `agent/${words.join("-") || "task"}`;
}

const SEEDED_RUN = "task-flaky-checkout";
const SEEDED_ELAPSED = 112_000;

/**
 * Plays the gallery preview's agents: the seeded run finishes, started and retried tasks walk through a
 * script, pull requests open after a moment, and archived tasks leave the list until restored.
 * Returns the block's `tasks` and handlers.
 */
export function useAgentTasksSimulation() {
  const [tasks, setTasks] = useState<AgentTask[]>(() => seedTasks(Date.now()));
  const [archived, setArchived] = useState<ReadonlySet<string>>(() => new Set());
  const runner = useRef<DemoRunner | null>(null);
  runner.current ??= new DemoRunner((id, change) => setTasks((ts) => ts.map((t) => (t.id === id ? change(t) : t))));
  const latest = useRef(tasks);
  latest.current = tasks;
  const nextPr = useRef(FIRST_PR);

  // The seeded run continues from its live step, re-anchored so it reads 1m 52s as its timer starts.
  useEffect(() => {
    const r = runner.current!;
    const seeded = latest.current.find((t) => t.id === SEEDED_RUN);
    if (seeded?.status === "running" && seeded.steps?.at(-1)?.text === FLAKY_RUN.steps[0].active) {
      const startedAt = Date.now() - SEEDED_ELAPSED;
      setTasks((ts) => ts.map((t) => (t.id === SEEDED_RUN && t.status === "running" ? { ...t, startedAt } : t)));
      r.run(SEEDED_RUN, FLAKY_RUN);
    }
    return () => r.stopAll();
  }, []);

  const update = (id: string, change: (task: AgentTask) => AgentTask) => setTasks((ts) => ts.map((t) => (t.id === id ? change(t) : t)));
  const shown = useMemo(() => tasks.filter((t) => !archived.has(t.id)), [tasks, archived]);

  return {
    tasks: shown,
    onStart: ({ prompt, repo, branch, model }: StartRequest) => {
      const task: AgentTask = { id: `task-${Date.now().toString(36)}`, title: prompt, repo, branch: branchFor(prompt), baseBranch: branch, model, status: "queued", startedAt: Date.now() };
      setTasks((ts) => [task, ...ts]);
      runner.current!.run(task.id, standardRun(repo, branch));
    },
    onCreatePullRequest: (task: AgentTask) =>
      new Promise<void>((opened) =>
        runner.current!.later(`pr:${task.id}`, PR_MS, () => {
          update(task.id, (t) => ({ ...t, pullRequest: { number: nextPr.current++, state: "open" } }));
          opened();
        }),
      ),
    onCancel: (task: AgentTask) => {
      runner.current!.stop(task.id);
      update(task.id, (t) => ({
        ...t,
        status: "cancelled",
        finishedAt: Date.now(),
        step: undefined,
        steps: t.steps?.map((s) => (s.state === "active" ? { ...s, state: "stopped" } : s)),
      }));
    },
    onRetry: (task: AgentTask) => {
      update(task.id, (t) => ({
        ...t,
        status: "queued",
        startedAt: Date.now(),
        finishedAt: undefined,
        step: undefined,
        steps: undefined,
        files: undefined,
        checks: undefined,
        error: undefined,
        pullRequest: undefined,
      }));
      runner.current!.run(task.id, standardRun(task.repo, task.baseBranch ?? "main"));
    },
    onArchive: (task: AgentTask) => setArchived((a) => new Set(a).add(task.id)),
    onRestore: (task: AgentTask) =>
      setArchived((a) => {
        const next = new Set(a);
        next.delete(task.id);
        return next;
      }),
  };
}
