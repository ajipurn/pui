"use client";

import "../../lib/pui-foundation.css";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Button } from "../../button/button";
import { Cases, PAGE } from "./cases";
import { changeOf, filterIds, fixed1, hasDrilldown, percent, plural, runStats } from "./eval-math";
import { CategoryGrid } from "./grid";
import { ModelMark, PlayIcon, RotateIcon, SquareIcon } from "./icons";
import { CostStat, ScoreStat, Spark, toneOf } from "./summary";
import type { EvalCaseResult, EvalFilter, EvalRun, EvalRunRecord, EvalSuiteData, EvalTriage, IssueTracker, TriageAction } from "./types";
import styles from "./eval-suite.module.css";

export type {
  EvalCase,
  EvalCaseResult,
  EvalFilter,
  EvalModel,
  EvalRun,
  EvalRunRecord,
  EvalSuiteData,
  EvalTriage,
  IssueTracker,
  Outcome,
  TriageAction,
} from "./types";

export interface EvalSuiteProps {
  suite: EvalSuiteData;
  /** Earlier runs, oldest first; the last seven draw the history line. */
  runs: EvalRunRecord[];
  /** The current run. Leave it out before the first run. */
  run?: EvalRun;
  /** Shows Run, Run again or Try again. Start a run and report it through `run`. A returned Promise keeps the button busy until it settles. */
  onRun?: () => void | Promise<void>;
  /** Turns the button into Stop while a run is going. */
  onStop?: () => void;
  /** How each case was triaged, by case id. */
  triage?: Record<string, EvalTriage>;
  /** Shows Mark as expected and Open issue on cases that ran. Busy while the returned Promise runs; the result comes back through `triage`. */
  onTriage?: (caseId: string, action: TriageAction) => void | Promise<void>;
  /** Shows Undo on a case marked as expected. */
  onUndoTriage?: (caseId: string) => void;
  /** Where Open issue files issues. Names it in the confirmation and shows its mark. */
  tracker?: IssueTracker;
  /** The case list's filter, when the app owns it. */
  filter?: EvalFilter;
  defaultFilter?: EvalFilter;
  onFilterChange?: (filter: EvalFilter) => void;
  className?: string;
}

const NO_TRIAGE: Record<string, EvalTriage> = {};

/**
 * One card for running an evaluation suite on a new version of an LLM feature against its baseline: a live grid
 * of graded cases per category, the score against the baseline, cost, time and run history, and a case list that
 * opens into a side by side drilldown with the judge's rubric and triage. The app runs the suite and reports the
 * run through `run`; the block draws and animates it.
 */
export function EvalSuite({
  suite,
  runs,
  run,
  onRun,
  onStop,
  triage = NO_TRIAGE,
  onTriage,
  onUndoTriage,
  tracker,
  filter: filterProp,
  defaultFilter = "regressions",
  onFilterChange,
  className,
}: EvalSuiteProps) {
  const uid = useId();
  const [ownFilter, setOwnFilter] = useState<EvalFilter>(defaultFilter);
  const filter = filterProp ?? ownFilter;
  const changeFilter = (next: EvalFilter) => {
    if (filterProp === undefined) setOwnFilter(next);
    if (next !== filter) onFilterChange?.(next);
  };
  const [expanded, setExpanded] = useState(false);
  /** The one case whose drilldown is open; opening another closes it. */
  const [openId, setOpenId] = useState<string | null>(null);
  const open = useMemo<ReadonlySet<string>>(() => new Set(openId ? [openId] : []), [openId]);
  /** Triage actions waiting on the app. */
  const [busy, setBusy] = useState<ReadonlyMap<string, TriageAction>>(new Map());
  const [requesting, setRequesting] = useState(false);
  const [live, setLive] = useState("");

  const status = run?.status ?? "idle";
  const runKey = run?.id ?? "";
  // Latest result per case, and the order cases first arrived in.
  const { results, order } = useMemo(() => {
    const results = new Map<string, EvalCaseResult>();
    const order: string[] = [];
    for (const r of run?.results ?? []) {
      if (!results.has(r.caseId)) order.push(r.caseId);
      results.set(r.caseId, r);
    }
    return { results, order };
  }, [run?.results]);
  const inFlight = useMemo<ReadonlySet<string>>(
    () => new Set(status === "running" ? (run?.inFlight ?? []).filter((id) => !results.has(id)) : []),
    [status, run?.inFlight, results],
  );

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

  // Announce the run as it starts and settles, whoever moved it.
  const announced = useRef(`${runKey}|${status}`);
  useEffect(() => {
    const key = `${runKey}|${status}`;
    if (announced.current === key) return;
    announced.current = key;
    if (status === "running") setLive(`Running ${total} cases`);
    else if (status === "stopped") setLive(`Run stopped after ${results.size} of ${total} cases`);
    else if (status === "failed") setLive(`Run failed${run?.error ? `: ${run.error}` : ""}. Try again.`);
    else if (status === "done") {
      const delta = score - baselineScore;
      const change =
        toneOf(delta) === "flat"
          ? `level with ${suite.baseline.version}`
          : `${delta > 0 ? "up" : "down"} ${fixed1(Math.abs(delta))} points against ${suite.baseline.version}`;
      setLive(
        `Run finished. Score ${fixed1(score)} percent, ${change}. ${plural(stats.regressions.length, "regression", "regressions")}, ${stats.improved.length} improved.`,
      );
    }
  });

  const requestRun = async () => {
    if (!onRun || requesting) return;
    setRequesting(true);
    try {
      await onRun();
    } catch (error) {
      setLive(`The run could not start${error instanceof Error && error.message ? `: ${error.message}` : ""}.`);
    } finally {
      setRequesting(false);
    }
  };

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  const pickFilter = (f: EvalFilter) => {
    changeFilter(f);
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
    changeFilter(f);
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

  // Triage results arrive through `triage`; announce each change, whoever made it.
  const lastTriage = useRef(triage);
  useEffect(() => {
    const was = lastTriage.current;
    lastTriage.current = triage;
    if (was === triage) return;
    for (const id of new Set([...Object.keys(was), ...Object.keys(triage)])) {
      const before = was[id];
      const now = triage[id];
      if (before?.kind === now?.kind && (now?.kind !== "issue" || (before as typeof now).key === now.key)) continue;
      if (now?.kind === "expected") setLive(`${titleOf(id)} marked as expected`);
      else if (now?.kind === "issue") setLive(`Issue ${now.key} opened${tracker ? ` in ${tracker.name}` : ""} for ${titleOf(id)}`);
      else {
        const c = suite.cases.find((x) => x.id === id);
        const change = c ? changeOf(c, results.get(id)) : "same";
        setLive(`${titleOf(id)} ${change === "regression" ? "is a regression again" : change === "improved" ? "is improved again" : "is no longer marked as expected"}`);
      }
    }
  }, [triage]);

  const setBusyFor = (id: string, action: TriageAction | null) =>
    setBusy((prev) => {
      const next = new Map(prev);
      if (action) next.set(id, action);
      else next.delete(id);
      return next;
    });

  const doTriage = async (id: string, action: TriageAction) => {
    if (!onTriage) return;
    setBusyFor(id, action);
    try {
      await onTriage(id, action);
    } catch {
      setLive(`Could not ${action === "expected" ? "mark" : "open an issue for"} ${titleOf(id)}. Try again.`);
    } finally {
      setBusyFor(id, null);
    }
  };

  const triaged = stats.regressions.filter((id) => triage[id]).length;

  const settled = status === "done" || status === "stopped";
  const dimmed = (id: string) => settled && filter !== "all" && !inFilter.has(id);
  const clickable = (c: (typeof suite.cases)[number]) => hasDrilldown(c) && results.has(c.id);

  const running = status === "running";
  const runLabel = running ? "Stop run" : `${status === "idle" ? "Run" : status === "failed" ? "Try again" : "Run again"}, ${total} cases`;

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
          {onRun && (
            <Button
              size="sm"
              variant={running ? "secondary" : "primary"}
              className={styles.run}
              aria-label={runLabel}
              loading={requesting}
              disabled={running && !onStop}
              onClick={() => (running ? onStop?.() : void requestRun())}
            >
              {running ? <SquareIcon data-fill="" /> : status === "idle" ? <PlayIcon data-fill="" /> : <RotateIcon />}
              {running ? "Stop" : status === "idle" ? "Run" : status === "failed" ? "Try again" : "Run again"}
            </Button>
          )}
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
            run={runKey}
            score={score}
            baselineScore={baselineScore}
            scored={results.size}
            total={total}
            baselineVersion={baseline.version}
          />
          <Spark runs={runs} version={candidate.version} current={status === "done" ? score : null} baselineScore={baselineScore} />
          <CostStat status={status} run={runKey} costUsd={stats.costUsd} seconds={run?.seconds ?? 0} estimate={suite.estimate} />
        </div>

        <CategoryGrid
          categories={stats.categories}
          tally={stats.tally}
          regressions={stats.regressions.length}
          status={status}
          run={runKey}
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
          busy={busy}
          onTriage={onTriage && doTriage}
          onUndo={onUndoTriage}
          tracker={tracker}
          triaged={triaged}
        />

        <p className={styles.srOnly} role="status" aria-live="polite">
          {live}
        </p>
      </section>
    </div>
  );
}

