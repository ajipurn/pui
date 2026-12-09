import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useReducer, useRef, useState } from "react";
import { Cases, PAGE } from "./cases";
import type { TriageState } from "./drilldown";
import { changeOf, filterIds, fixed1, hasDrilldown, percent, plural, runStats } from "./eval-math";
import { CategoryGrid } from "./grid";
import { ModelMark, PlayIcon, RotateIcon, SquareIcon } from "./icons";
import { useLatest, useWidthFollow } from "./motion";
import { sampleRuns, sampleSuite } from "./sample-suite";
import { simulateRun, simulatedSeconds } from "./simulation";
import { CostStat, ScoreStat, Spark, toneOf, type Status } from "./summary";
import type { EvalCaseResult, EvalFilter, EvalRunRecord, EvalRunner, EvalSuiteData, EvalTriageHandler, TriageAction } from "./types";
import styles from "./eval-suite.module.css";

export type { EvalCase, EvalCaseResult, EvalFilter, EvalModel, EvalRunRecord, EvalSuiteData, Outcome, TriageAction } from "./types";

export interface EvalSuiteProps {
  suite?: EvalSuiteData;
  runs?: EvalRunRecord[];
  onRun?: EvalRunner;
  onTriage?: EvalTriageHandler;
  defaultFilter?: EvalFilter;
  className?: string;
}

// ---------------------------------------------------------------------------------------------------------------
// Run state: one reducer owns the results map; everything shown is derived from it.

interface RunState {
  status: Status;
  /** Counts runs, so counters jump instead of counting when a new one starts. */
  run: number;
  results: ReadonlyMap<string, EvalCaseResult>;
  order: readonly string[];
  inFlight: ReadonlySet<string>;
  seconds: number;
}

type RunAction =
  | { type: "start" }
  | { type: "started"; id: string }
  | { type: "result"; result: EvalCaseResult; seconds: number }
  | { type: "end"; status: "done" | "stopped" | "failed"; seconds: number };

const initialRun: RunState = { status: "idle", run: 0, results: new Map(), order: [], inFlight: new Set(), seconds: 0 };

function reduceRun(state: RunState, action: RunAction): RunState {
  switch (action.type) {
    case "start":
      return { status: "running", run: state.run + 1, results: new Map(), order: [], inFlight: new Set(), seconds: 0 };
    case "started": {
      if (state.status !== "running" || state.results.has(action.id)) return state;
      const inFlight = new Set(state.inFlight);
      inFlight.add(action.id);
      return { ...state, inFlight };
    }
    case "result": {
      if (state.status !== "running") return state;
      const r = action.result;
      const results = new Map(state.results);
      results.set(r.caseId, r);
      const inFlight = new Set(state.inFlight);
      inFlight.delete(r.caseId);
      return { ...state, results, inFlight, order: state.results.has(r.caseId) ? state.order : [...state.order, r.caseId], seconds: action.seconds };
    }
    case "end":
      return { ...state, status: action.status, inFlight: new Set(), seconds: action.seconds };
  }
}

const isAsyncIterable = (v: unknown): v is AsyncIterable<EvalCaseResult> =>
  typeof v === "object" && v !== null && Symbol.asyncIterator in v;

const RUN_LABELS = [
  { key: "run", text: "Run" },
  { key: "stop", text: "Stop" },
  { key: "again", text: "Run again" },
] as const;

/** Simulated issues get keys from here, as a tracker would hand them out. */
const FIRST_ISSUE = 2482;
const SIMULATED_ISSUE_MS = 800;

/**
 * One card for running an evaluation suite on a new version of an LLM feature against its baseline: a live grid
 * of graded cases per category, the score against the baseline, cost, time and run history, and a case list that
 * opens into a side by side drilldown with the judge's rubric and triage.
 */
export function EvalSuite({ suite = sampleSuite, runs = sampleRuns, onRun, onTriage, defaultFilter = "regressions", className }: EvalSuiteProps) {
  const uid = useId();
  const [state, dispatch] = useReducer(reduceRun, initialRun);
  const [filter, setFilter] = useState<EvalFilter>(defaultFilter);
  const [expanded, setExpanded] = useState(false);
  /** The one case whose drilldown is open; opening another closes it. */
  const [openId, setOpenId] = useState<string | null>(null);
  const open = useMemo<ReadonlySet<string>>(() => new Set(openId ? [openId] : []), [openId]);
  const [triage, setTriage] = useState<ReadonlyMap<string, TriageState>>(new Map());
  const [live, setLive] = useState("");
  const abort = useRef<AbortController | null>(null);
  const nextIssue = useRef(FIRST_ISSUE);
  const latest = useLatest({ suite, onRun, onTriage, state });

  const { status, results, order, inFlight, run } = state;
  const stats = useMemo(() => runStats(suite, results, order), [suite, results, order]);
  const total = suite.cases.length;
  const score = percent(stats.tally.passed, total);
  const baselineScore = percent(stats.tally.baselinePassed, total);
  const ids = useMemo(() => filterIds(filter, stats), [filter, suite, stats]);
  const inFilter = useMemo(() => new Set(ids), [ids]);
  const counts: Record<EvalFilter, number> = {
    all: total,
    failed: stats.failed.length,
    regressions: stats.regressions.length,
    improved: stats.improved.length,
  };

  useEffect(() => () => abort.current?.abort(), []);

  const start = useCallback(async () => {
    const { suite, onRun } = latest.current;
    abort.current?.abort();
    const controller = new AbortController();
    abort.current = controller;
    const { signal } = controller;
    const simulated = !onRun;
    const t0 = performance.now();
    const elapsed = () => (simulated ? simulatedSeconds(performance.now() - t0) : (performance.now() - t0) / 1000);
    const got = new Map<string, EvalCaseResult>();
    const arrived: string[] = [];
    let seconds = 0;
    const take = (r: EvalCaseResult) => {
      if (!got.has(r.caseId)) arrived.push(r.caseId);
      got.set(r.caseId, r);
      seconds = elapsed();
      dispatch({ type: "result", result: r, seconds });
    };
    dispatch({ type: "start" });
    setLive(`Running ${suite.cases.length} cases${simulated ? ", simulated" : ""}`);
    try {
      const out = (onRun ?? simulateRun)(suite, {
        signal,
        started: (id) => {
          if (!signal.aborted) dispatch({ type: "started", id });
        },
      });
      if (isAsyncIterable(out)) {
        for await (const r of out) {
          if (signal.aborted) break;
          take(r);
        }
      } else {
        for (const r of await out) if (!signal.aborted) take(r);
      }
      if (signal.aborted) return;
      dispatch({ type: "end", status: "done", seconds: seconds || elapsed() });
      const s = runStats(suite, got, arrived);
      const delta = percent(s.tally.passed, s.tally.total) - percent(s.tally.baselinePassed, s.tally.total);
      const change =
        toneOf(delta) === "flat"
          ? `level with ${suite.baseline.version}`
          : `${delta > 0 ? "up" : "down"} ${fixed1(Math.abs(delta))} points against ${suite.baseline.version}`;
      setLive(
        `Run finished. Score ${fixed1(percent(s.tally.passed, s.tally.total))} percent, ${change}. ${plural(s.regressions.length, "regression", "regressions")}, ${s.improved.length} improved.`,
      );
    } catch (err) {
      if (signal.aborted) return;
      dispatch({ type: "end", status: "failed", seconds: elapsed() });
      setLive(`Run failed${err instanceof Error && err.message ? `: ${err.message}` : ""}. Try again.`);
    } finally {
      if (abort.current === controller) abort.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    const { state, suite } = latest.current;
    abort.current?.abort();
    abort.current = null;
    dispatch({ type: "end", status: "stopped", seconds: state.seconds });
    setLive(`Run stopped after ${state.results.size} of ${suite.cases.length} cases`);
  }, []);

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  const pickFilter = (f: EvalFilter) => {
    setFilter(f);
    setExpanded(false);
  };

  // A clicked cell opens its case, switching to a filter that lists it.
  const scrollTo = useRef<string | null>(null);
  const openFromGrid = (id: string) => {
    const c = suite.cases.find((x) => x.id === id);
    if (!c) return;
    let f = filter;
    if (!filterIds(f, stats).includes(id)) {
      const change = changeOf(c, results.get(id));
      f = change === "regression" ? "regressions" : change === "improved" ? "improved" : results.get(id)?.outcome !== "pass" ? "failed" : "all";
    }
    setFilter(f);
    setExpanded(filterIds(f, stats).indexOf(id) >= PAGE || (f === filter && expanded));
    setOpenId(id);
    scrollTo.current = id;
  };
  useLayoutEffect(() => {
    const id = scrollTo.current;
    if (!id) return;
    scrollTo.current = null;
    const row = document.getElementById(`${uid}-row-${id}`);
    row?.focus({ preventScroll: true });
    row?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });

  const titleOf = (id: string) => suite.cases.find((c) => c.id === id)?.title ?? id;

  const doTriage = async (id: string, action: TriageAction) => {
    const handler = latest.current.onTriage;
    const set = (t: TriageState | null) =>
      setTriage((prev) => {
        const next = new Map(prev);
        if (t) next.set(id, t);
        else next.delete(id);
        return next;
      });
    if (!handler && action === "expected") {
      set({ kind: "expected" });
      setLive(`${titleOf(id)} marked as expected`);
      return;
    }
    set({ kind: "busy", action });
    try {
      let key: string | undefined;
      if (handler) {
        const out = await handler(id, action);
        if (typeof out === "string") key = out;
      } else {
        await new Promise((ok) => setTimeout(ok, SIMULATED_ISSUE_MS));
        key = `SUP-${nextIssue.current++}`;
      }
      if (action === "expected") {
        set({ kind: "expected" });
        setLive(`${titleOf(id)} marked as expected`);
      } else {
        set({ kind: "issue", key: key ?? "Issue", simulated: !handler });
        setLive(`${key ? `Issue ${key}` : "Issue"} opened in Linear for ${titleOf(id)}${handler ? "" : ", simulated"}`);
      }
    } catch {
      set(null);
      setLive(`Could not ${action === "expected" ? "mark" : "open an issue for"} ${titleOf(id)}. Try again.`);
    }
  };

  const undo = (id: string) => {
    setTriage((prev) => {
      const next = new Map(prev);
      next.delete(id);
      return next;
    });
    const c = suite.cases.find((x) => x.id === id);
    const change = c ? changeOf(c, results.get(id)) : "same";
    setLive(`${titleOf(id)} ${change === "regression" ? "is a regression again" : change === "improved" ? "is improved again" : "is no longer marked as expected"}`);
  };

  const triaged = stats.regressions.filter((id) => {
    const t = triage.get(id);
    return t?.kind === "expected" || t?.kind === "issue";
  }).length;

  const settled = status === "done" || status === "stopped";
  const dimmed = (id: string) => settled && filter !== "all" && !inFilter.has(id);
  const clickable = (c: (typeof suite.cases)[number]) => hasDrilldown(c) && results.has(c.id);

  // Run, Stop and Run again crossfade in place while the pill's width follows the measured label.
  const labelBox = useRef<HTMLSpanElement>(null);
  const labelOn = useRef<HTMLSpanElement>(null);
  const runKey = status === "running" ? "stop" : status === "idle" ? "run" : "again";
  useWidthFollow(labelBox, labelOn, runKey);
  const runLabel =
    status === "running" ? "Stop run" : `${status === "idle" ? "Run" : status === "failed" ? "Try again" : "Run again"}, ${total} cases`;

  const { candidate, baseline, judge } = suite;
  return (
    <div className={[styles.root, className].filter(Boolean).join(" ")} data-eval-suite-root="">
      <section className={styles.card} aria-labelledby={`${uid}-title`} aria-busy={status === "running" || undefined}>
        <header className={styles.header}>
          <h2 id={`${uid}-title`} className={styles.title}>
            {suite.name}
          </h2>
          <p className={styles.subtitle}>
            <span>
              {candidate.version} against {baseline.version}
            </span>
            <span className={styles.subDot} aria-hidden="true">
              ·
            </span>
            <span>{plural(total, "test case", "test cases")}</span>
          </p>
          <button
            type="button"
            className={styles.run}
            aria-label={runLabel}
            data-running={status === "running" || undefined}
            onClick={() => (status === "running" ? stop() : void start())}
          >
            <span className={styles.runIcon} aria-hidden="true">
              <PlayIcon data-fill="" data-on={runKey === "run" || undefined} />
              <SquareIcon data-fill="" data-on={runKey === "stop" || undefined} />
              <RotateIcon data-on={runKey === "again" || undefined} />
            </span>
            <span ref={labelBox} className={styles.runLabel} aria-hidden="true">
              {RUN_LABELS.map((l) => (
                <span key={l.key} ref={l.key === runKey ? labelOn : undefined} data-on={l.key === runKey || undefined}>
                  {l.key === "again" && status === "failed" ? "Try again" : l.text}
                </span>
              ))}
            </span>
          </button>
          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <span className={styles.metaKey}>{candidate.version}</span>
              <span className={styles.chip}>
                <ModelMark model={candidate.model} className={styles.mark} />
                <span className={styles.chipName}>{candidate.model.name}</span>
                <span className={styles.chipVersion}>{candidate.version}</span>
              </span>
            </span>
            <span className={styles.metaAgainst}>against</span>
            <span className={styles.metaItem}>
              <span className={styles.metaKey}>{baseline.version}</span>
              <span className={styles.chip}>
                <ModelMark model={baseline.model} className={styles.mark} />
                <span className={styles.chipName}>{baseline.model.name}</span>
                <span className={styles.chipVersion}>{baseline.version}</span>
              </span>
            </span>
            <span className={styles.metaDivider} aria-hidden="true" />
            <span className={styles.metaItem}>
              <span className={styles.metaKey} data-keep="">
                Judge
              </span>
              <span className={styles.chip}>
                <ModelMark model={judge} className={styles.mark} />
                <span className={styles.chipName}>{judge.name}</span>
              </span>
            </span>
          </div>
        </header>

        <div className={styles.summary}>
          <ScoreStat
            status={status}
            run={run}
            score={score}
            baselineScore={baselineScore}
            scored={results.size}
            total={total}
            baselineVersion={baseline.version}
          />
          <Spark runs={runs} version={candidate.version} current={status === "done" ? score : null} baselineScore={baselineScore} />
          <CostStat status={status} run={run} costUsd={stats.costUsd} seconds={state.seconds} estimate={suite.estimate} />
        </div>

        <CategoryGrid
          categories={stats.categories}
          tally={stats.tally}
          regressions={stats.regressions.length}
          status={status}
          run={run}
          results={results}
          inFlight={inFlight}
          dimmed={dimmed}
          selected={open}
          clickable={clickable}
          onOpen={openFromGrid}
          baselineVersion={baseline.version}
          candidateVersion={candidate.version}
        />

        <Cases
          uid={uid}
          suite={suite}
          status={status}
          filter={filter}
          onFilter={pickFilter}
          counts={counts}
          ids={ids}
          results={results}
          open={open}
          onToggle={toggle}
          expanded={expanded}
          onExpanded={setExpanded}
          triage={triage}
          onTriage={doTriage}
          onUndo={undo}
          triaged={triaged}
        />

        <p className={styles.srOnly} role="status" aria-live="polite">
          {live}
        </p>
      </section>
    </div>
  );
}

