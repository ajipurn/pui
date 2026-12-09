import type { EvalCase, EvalCaseResult, EvalFilter, EvalRunRecord, EvalSuiteData, Outcome } from "./types";

/** What happened to one case between the baseline and this run. */
export type Change = "regression" | "improved" | "same";

export interface Tally {
  passed: number;
  failed: number;
  errors: number;
  /** Cases with a result. */
  scored: number;
  total: number;
  baselinePassed: number;
}

export interface CategoryStats {
  name: string;
  cases: EvalCase[];
  tally: Tally;
}

/** Everything the card shows about a run, derived from one results map. */
export interface RunStats {
  categories: CategoryStats[];
  tally: Tally;
  regressions: string[];
  improved: string[];
  failed: string[];
  costUsd: number;
}

export const percent = (part: number, whole: number) => (whole ? (part / whole) * 100 : 0);

export function changeOf(c: EvalCase, r: EvalCaseResult | undefined): Change {
  if (!r) return "same";
  if (c.baseline === "pass" && r.outcome !== "pass") return "regression";
  if (c.baseline !== "pass" && r.outcome === "pass") return "improved";
  return "same";
}

/** Categories in row order: the suite's own order, then any category only the cases mention. */
export function categoryNames(suite: EvalSuiteData) {
  const names = [...(suite.categories ?? [])];
  for (const c of suite.cases) if (!names.includes(c.category)) names.push(c.category);
  return names;
}

function tally(cases: EvalCase[], results: ReadonlyMap<string, EvalCaseResult>): Tally {
  const t: Tally = { passed: 0, failed: 0, errors: 0, scored: 0, total: cases.length, baselinePassed: 0 };
  for (const c of cases) {
    if (c.baseline === "pass") t.baselinePassed++;
    const r = results.get(c.id);
    if (!r) continue;
    t.scored++;
    if (r.outcome === "pass") t.passed++;
    else if (r.outcome === "fail") t.failed++;
    else t.errors++;
  }
  return t;
}

/** `order` is the arrival order of results; the change lists keep it. */
export function runStats(suite: EvalSuiteData, results: ReadonlyMap<string, EvalCaseResult>, order: readonly string[]): RunStats {
  const byId = new Map(suite.cases.map((c) => [c.id, c]));
  const categories = categoryNames(suite).map((name) => {
    const cases = suite.cases.filter((c) => c.category === name);
    return { name, cases, tally: tally(cases, results) };
  });
  const stats: RunStats = { categories, tally: tally(suite.cases, results), regressions: [], improved: [], failed: [], costUsd: 0 };
  for (const id of order) {
    const c = byId.get(id);
    const r = results.get(id);
    if (!c || !r) continue;
    stats.costUsd += r.costUsd ?? 0;
    if (r.outcome !== "pass") stats.failed.push(id);
    const change = changeOf(c, r);
    if (change === "regression") stats.regressions.push(id);
    if (change === "improved") stats.improved.push(id);
  }
  return stats;
}

/** Case ids the list shows for a filter: suite order for All, arrival order for the rest. */
export function filterIds(filter: EvalFilter, stats: RunStats) {
  if (filter === "failed") return stats.failed;
  if (filter === "regressions") return stats.regressions;
  if (filter === "improved") return stats.improved;
  return stats.categories.flatMap((cat) => cat.cases.map((c) => c.id));
}

export const hasDrilldown = (c: EvalCase) => c.input !== undefined || c.baselineOutput !== undefined || c.expected !== undefined;

// ---------------------------------------------------------------------------------------------------------------
// Formatting

export const fixed1 = (n: number) => (Math.round(n * 10) / 10).toFixed(1);
export const money = (n: number) => `$${n.toFixed(2)}`;

export function duration(seconds: number) {
  const s = Math.max(0, Math.round(seconds));
  if (s < 60) return `${s}s`;
  return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;
}

export function aboutDuration(seconds: number) {
  if (seconds < 60) return `About ${Math.round(seconds)}s`;
  return `About ${Math.round(seconds / 60)} min`;
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const outcomeWord: Record<Outcome, string> = { pass: "Pass", fail: "Fail", error: "Error" };

// ---------------------------------------------------------------------------------------------------------------
// Run history

/** Each run's readout: version, a baseline mark on the last one, score and date. */
export function runText(run: EvalRunRecord, baseline: boolean) {
  return [`${run.label}${baseline ? " baseline" : ""}`, `${fixed1(run.score)}%`, run.date].filter(Boolean).join(" · ");
}

/** y in a 0..100 box, top down, over the shown scores padded by two points either way. */
export function sparkScale(scores: number[]) {
  const lo = Math.min(...scores) - 2;
  const hi = Math.max(...scores) + 2;
  return (score: number) => ((hi - score) / (hi - lo || 1)) * 100;
}

// ---------------------------------------------------------------------------------------------------------------
// Word diff

export interface DiffSegment {
  kind: "same" | "del" | "ins";
  text: string;
}

interface Run {
  same: boolean;
  a: string[];
  b: string[];
}

/** Below this share of words in common the two replies are shown whole, without highlights. */
const MIN_SHARED = 0.3;

function lcsRuns(a: string[], b: string[]): Run[] {
  const n = a.length;
  const m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const runs: Run[] = [];
  const push = (same: boolean, wa: string | null, wb: string | null) => {
    let last = runs[runs.length - 1];
    if (!last || last.same !== same) runs.push((last = { same, a: [], b: [] }));
    if (wa !== null) last.a.push(wa);
    if (wb !== null) last.b.push(wb);
  };
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) push(true, a[i++], b[j++]);
    else if (j >= m || (i < n && dp[i + 1][j] >= dp[i][j + 1])) push(false, a[i++], null);
    else push(false, null, b[j++]);
  }
  return runs;
}

/**
 * A word diff of the baseline reply against the new one, each side as segments to render. A single shared word
 * between two changes folds into them, so a change reads as one phrase. Returns null when the replies share too
 * little wording to be worth highlighting.
 */
export function wordDiff(before: string, after: string): { before: DiffSegment[]; after: DiffSegment[] } | null {
  const a = before.split(/\s+/).filter(Boolean);
  const b = after.split(/\s+/).filter(Boolean);
  const runs = lcsRuns(a, b);
  for (let k = 1; k < runs.length - 1; k++) {
    const r = runs[k];
    if (r.same && r.a.length < 2 && !runs[k - 1].same && !runs[k + 1].same) r.same = false;
  }
  const merged: Run[] = [];
  for (const r of runs) {
    const last = merged[merged.length - 1];
    if (last && !last.same && !r.same) {
      last.a.push(...r.a);
      last.b.push(...r.b);
    } else merged.push({ same: r.same, a: [...r.a], b: [...r.b] });
  }
  const shared = merged.reduce((sum, r) => sum + (r.same ? r.a.length : 0), 0);
  if (shared / Math.max(a.length, b.length, 1) < MIN_SHARED) return null;
  const side = (pick: "a" | "b", kind: "del" | "ins") =>
    merged.filter((r) => r[pick].length).map((r): DiffSegment => ({ kind: r.same ? "same" : kind, text: r[pick].join(" ") }));
  return { before: side("a", "del"), after: side("b", "ins") };
}
