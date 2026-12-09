import type { AgentTask } from "./model";
import type { RunScript } from "./sample-data";

type Update = (id: string, change: (task: AgentTask) => AgentTask) => void;

const secondsOf = (ms: number) => Math.max(1, Math.round(ms / 1000));

/**
 * Walks preview tasks through their scripts. Each task runs on one chained timer, cleared on cancel,
 * retry and unmount; other one-shot timers (the simulated pull request) share the same bookkeeping.
 */
export class DemoRunner {
  private timers = new Map<string, number>();

  constructor(private readonly update: Update) {}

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
