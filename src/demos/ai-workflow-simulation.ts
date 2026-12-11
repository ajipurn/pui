import { useEffect, useRef, useState, type RefObject } from "react";
import type { WorkflowRun, WorkflowStep } from "@/components/pui/ai-workflow/ai-workflow";
import type { ScriptedStep } from "./data/ai-workflow";

/** The gap between one step finishing and the next starting. */
const PAUSE_MS = 120;
/** AiWorkflow holds a step on idle this long while the dot travels down to it, so the run waits it out. */
const TRAVEL_MS = 240;
const AUTOPLAY_DELAY = 600;
const AUTOPLAY_REPEAT = 4100;

const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

/**
 * A fake test run for the gallery. It walks the flow with timers, takes each step's scripted output and duration,
 * fails a step with a scripted `error` on its first attempt, and follows a branch's route. While `root` is on screen it
 * starts a run on its own and repeats it, until `stopAutoplay` (the first press or key inside the card).
 */
export function useWorkflowSimulation(steps: WorkflowStep[], { root, enabled }: { root: RefObject<HTMLElement | null>; enabled: boolean }) {
  const [run, setRun] = useState<WorkflowRun>({ status: "idle", steps: {} });
  const abort = useRef<AbortController | null>(null);
  const attempts = useRef<Record<string, number>>({});
  const latest = useRef({ steps, run, enabled });
  latest.current = { steps, run, enabled };
  const autoplay = useRef({ off: false, visible: false, timer: 0 });

  const execute = async (resumeFrom?: string) => {
    abort.current?.abort();
    const ctrl = new AbortController();
    abort.current = ctrl;
    const { signal } = ctrl;
    const flow = latest.current.steps as ScriptedStep[];
    let state: WorkflowRun = { status: "running", steps: resumeFrom ? { ...latest.current.run.steps } : {} };
    const commit = (next: WorkflowRun) => setRun((state = next));
    commit(state);
    const queue = [...flow];
    let started = !resumeFrom;
    let first = true;
    try {
      while (queue.length) {
        const step = queue.shift()!;
        if (!started) {
          if (step.id !== resumeFrom) {
            const route = state.steps[step.id]?.output;
            if (step.paths && route?.type === "route") queue.push(...(step.paths.find((p) => p.id === route.pathId)?.steps ?? []));
            continue;
          }
          started = true;
        }
        if (!first) await wait(PAUSE_MS, signal);
        first = false;
        commit({ ...state, steps: { ...state.steps, [step.id]: { status: "running" } } });
        const attempt = (attempts.current[step.id] = (attempts.current[step.id] ?? 0) + 1);
        const ms = step.durationMs ?? 400;
        await wait((step.id !== flow[0]?.id && !reducedMotion() ? TRAVEL_MS : 0) + ms, signal);
        if (step.error && attempt === 1) {
          commit({ status: "failed", steps: { ...state.steps, [step.id]: { status: "error", error: step.error, durationMs: ms } } });
          return;
        }
        const done = { ...state.steps, [step.id]: { status: "done" as const, durationMs: ms, output: step.output } };
        if (step.paths) {
          const chosen = step.output?.type === "route" ? step.output.pathId : step.paths[0].id;
          for (const path of step.paths) if (path.id !== chosen) for (const s of path.steps) done[s.id] = { status: "skipped" } as never;
          queue.push(...(step.paths.find((p) => p.id === chosen)?.steps ?? []));
        }
        commit({ ...state, steps: done });
      }
    } catch {
      return;
    }
    commit({ ...state, status: "passed" });
  };

  const start = () => {
    attempts.current = {};
    void execute();
  };
  const stop = () => {
    abort.current?.abort();
    abort.current = null;
    setRun((r) => ({ status: "stopped", steps: Object.fromEntries(Object.entries(r.steps).filter(([, s]) => s.status !== "running")) }));
  };
  const retry = (step: WorkflowStep) => void execute(step.id);

  const schedule = (ms: number) => {
    const a = autoplay.current;
    clearTimeout(a.timer);
    const { steps, run, enabled } = latest.current;
    if (a.off || !a.visible || !enabled || steps.length === 0 || run.status === "running") return;
    a.timer = window.setTimeout(() => {
      if (!a.off && a.visible && latest.current.run.status !== "running") start();
    }, ms);
  };
  useEffect(() => {
    const el = root.current;
    const a = autoplay.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      a.visible = entry.isIntersecting;
      schedule(AUTOPLAY_DELAY);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(a.timer);
      abort.current?.abort();
    };
    // Set up once; schedule reads the latest state through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (run.status === "passed" || run.status === "failed") schedule(AUTOPLAY_REPEAT);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run.status]);
  const stopAutoplay = () => {
    autoplay.current.off = true;
    clearTimeout(autoplay.current.timer);
  };

  return { run, start, stop, retry, stopAutoplay };
}
