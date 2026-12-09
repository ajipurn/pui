import { categoryNames } from "./eval-math";
import { sampleDurations, sampleResults } from "./sample-suite";
import type { EvalCase, EvalCaseResult, EvalRunContext, EvalSuiteData } from "./types";

const WORKERS = 8;
/** Workers join 40 ms apart, so the first results trickle in before the grid fills. */
const STAGGER_MS = 40;
/** The simulated clock: seconds of eval time per millisecond of animation, and where the sample run stops. */
const SIM_SECONDS_PER_MS = 0.046;
const SIM_SECONDS = 190;

export const simulatedSeconds = (elapsedMs: number) => Math.min(elapsedMs * SIM_SECONDS_PER_MS, SIM_SECONDS);

/** A stable small number per case id, for cases the sample does not cover. */
function hash(id: string) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967296;
}

/** Cases interleaved across categories, the order the workers take them in. */
function queue(suite: EvalSuiteData) {
  const rows = categoryNames(suite).map((name) => suite.cases.filter((c) => c.category === name));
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
export async function* simulateRun(suite: EvalSuiteData, { signal, started }: EvalRunContext): AsyncGenerator<EvalCaseResult> {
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
