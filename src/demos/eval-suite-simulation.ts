import { useEffect, useRef, useState } from "react";
import type { EvalCase, EvalCaseResult, EvalRun, EvalSuiteData, EvalTriage, TriageAction } from "@/components/pui/blocks/eval-suite/eval-suite";
import { sampleDurations, sampleResults } from "./data/eval-suite";

interface RunContext {
  signal: AbortSignal;
  started: (caseId: string) => void;
}

const WORKERS = 8;
/** Workers join 40 ms apart, so the first results trickle in before the grid fills. */
const STAGGER_MS = 40;
/** The simulated clock: seconds of eval time per millisecond of animation, and where the sample run stops. */
const SIM_SECONDS_PER_MS = 0.046;
const SIM_SECONDS = 190;

const simulatedSeconds = (elapsedMs: number) => Math.min(elapsedMs * SIM_SECONDS_PER_MS, SIM_SECONDS);

/** A stable small number per case id, for cases the sample does not cover. */
function hash(id: string) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967296;
}

/** Cases interleaved across categories, the order the workers take them in. */
function queue(suite: EvalSuiteData) {
  const names = [...(suite.categories ?? [])];
  for (const c of suite.cases) if (!names.includes(c.category)) names.push(c.category);
  const rows = names.map((name) => suite.cases.filter((c) => c.category === name));
  const out: EvalCase[] = [];
  for (let i = 0; i < Math.max(0, ...rows.map((r) => r.length)); i++) for (const row of rows) if (row[i]) out.push(row[i]);
  return out;
}

function resultFor(c: EvalCase, index: number): EvalCaseResult {
  const sample = sampleResults[c.id];
  // Sample costs: 2.5 cents a case, every sixth a cent more.
  const costUsd = index % 6 === 5 ? 0.026 : 0.025;
  if (sample) return { caseId: c.id, costUsd, ...sample };
  return { caseId: c.id, outcome: hash(c.id) < 0.1 ? (c.baseline === "pass" ? "fail" : "pass") : c.baseline, costUsd };
}

/**
 * Runs the suite on eight simulated workers: each takes the next case, marks it started, and yields its result
 * when its time is up. Aborting clears every timer.
 */
async function* simulateRun(suite: EvalSuiteData, { signal, started }: RunContext): AsyncGenerator<EvalCaseResult> {
  const cases = queue(suite);
  const ready: EvalCaseResult[] = [];
  const timers = new Set<ReturnType<typeof setTimeout>>();
  let wake: (() => void) | null = null;
  let next = 0;
  let pending = cases.length;
  const notify = () => {
    wake?.();
    wake = null;
  };
  const later = (ms: number, fn: () => void) => {
    const t = setTimeout(() => {
      timers.delete(t);
      fn();
    }, ms);
    timers.add(t);
  };
  const work = () => {
    if (next >= cases.length) return;
    const index = next++;
    const c = cases[index];
    started(c.id);
    later(sampleDurations[c.id] ?? 150 + Math.round(hash(c.id) * 240), () => {
      ready.push(resultFor(c, index));
      pending--;
      notify();
      work();
    });
  };
  const abort = () => {
    for (const t of timers) clearTimeout(t);
    timers.clear();
    notify();
  };
  signal.addEventListener("abort", abort);
  for (let w = 0; w < WORKERS; w++) {
    if (w === 0) work();
    else later(w * STAGGER_MS, work);
  }
  try {
    while (!signal.aborted && (pending > 0 || ready.length)) {
      if (!ready.length) await new Promise<void>((ok) => (wake = ok));
      while (ready.length && !signal.aborted) yield ready.shift()!;
    }
  } finally {
    abort();
    signal.removeEventListener("abort", abort);
  }
}

/** Simulated issues get keys from here, as a tracker would hand them out. */
const FIRST_ISSUE = 2482;
const ISSUE_MS = 800;

/**
 * Plays the gallery preview's app: Run scores the suite on the simulated workers and reports each result
 * through `run`, Stop aborts it, and triage marks cases at once or opens an issue after a moment.
 * Returns the block's `run`, `triage` and handlers.
 */
export function useEvalSuiteSimulation(suite: EvalSuiteData) {
  const [run, setRun] = useState<EvalRun>();
  const [triage, setTriage] = useState<Record<string, EvalTriage>>({});
  const abort = useRef<AbortController | null>(null);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const nextIssue = useRef(FIRST_ISSUE);
  useEffect(
    () => () => {
      abort.current?.abort();
      for (const t of timers.current) clearTimeout(t);
    },
    [],
  );

  const play = async () => {
    abort.current?.abort();
    const controller = new AbortController();
    abort.current = controller;
    const id = `run-${Date.now().toString(36)}`;
    const t0 = performance.now();
    const update = (change: (r: EvalRun) => EvalRun) => setRun((r) => (r?.id === id ? change(r) : r));
    setRun({ id, status: "running", results: [], inFlight: [], seconds: 0 });
    const started = (caseId: string) => update((r) => ({ ...r, inFlight: [...(r.inFlight ?? []), caseId] }));
    for await (const result of simulateRun(suite, { signal: controller.signal, started })) {
      const seconds = simulatedSeconds(performance.now() - t0);
      update((r) => ({ ...r, results: [...r.results, result], inFlight: r.inFlight?.filter((c) => c !== result.caseId), seconds }));
    }
    if (controller.signal.aborted) return;
    abort.current = null;
    update((r) => ({ ...r, status: "done", inFlight: [], seconds: r.seconds || simulatedSeconds(performance.now() - t0) }));
  };

  return {
    run,
    triage,
    onRun: () => void play(),
    onStop: () => {
      abort.current?.abort();
      abort.current = null;
      setRun((r) => r && { ...r, status: "stopped", inFlight: [] });
    },
    onTriage: (caseId: string, action: TriageAction) => {
      if (action === "expected") return setTriage((t) => ({ ...t, [caseId]: { kind: "expected" } }));
      return new Promise<void>((opened) => {
        const t = setTimeout(() => {
          timers.current.delete(t);
          setTriage((all) => ({ ...all, [caseId]: { kind: "issue", key: `SUP-${nextIssue.current++}` } }));
          opened();
        }, ISSUE_MS);
        timers.current.add(t);
      });
    },
    onUndoTriage: (caseId: string) => setTriage(({ [caseId]: _, ...rest }) => rest),
  };
}
