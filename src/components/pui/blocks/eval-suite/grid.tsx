import { useState, type CSSProperties } from "react";
import { Count } from "./count";
import { changeOf, fixed1, percent, plural, type CategoryStats, type Tally } from "./eval-math";
import { ArrowRightIcon, Glyph } from "./icons";
import { Delta, toneOf, type Status } from "./summary";
import type { EvalCase, EvalCaseResult, Outcome } from "./types";
import styles from "./eval-suite.module.css";

/** A small outcome square; empty when the case has not run. A regression is the only solid one. */
export function Mini({ outcome, strong }: { outcome?: Outcome; strong?: boolean }) {
  return (
    <span className={styles.mini} data-outcome={outcome} data-strong={strong || undefined} aria-hidden="true">
      {outcome && <Glyph outcome={outcome} className={styles.glyph} />}
    </span>
  );
}

const whole = (n: number) => `${Math.round(n)}%`;

function rowLabel(cat: CategoryStats, status: Status, baselineVersion: string) {
  const t = cat.tally;
  if (status === "idle") return `${cat.name}: ${plural(t.total, "case", "cases")}, not run. ${baselineVersion} passed ${t.baselinePassed}.`;
  const counts = `${t.passed} of ${t.total} passed, ${t.failed} failed, ${plural(t.errors, "error", "errors")}`;
  const pct = percent(t.passed, t.total);
  if (status === "done") {
    const delta = pct - percent(t.baselinePassed, t.total);
    const change = toneOf(delta) === "flat" ? `level with ${baselineVersion}` : `${delta > 0 ? "up" : "down"} ${fixed1(Math.abs(delta))} points against ${baselineVersion}`;
    return `${cat.name}: ${counts}. ${Math.round(pct)} percent, ${change}.`;
  }
  return `${cat.name}: ${counts}, ${t.total - t.scored} not scored yet. ${Math.round(pct)} percent.`;
}

interface GridProps {
  categories: CategoryStats[];
  tally: Tally;
  regressions: number;
  status: Status;
  run: string;
  results: ReadonlyMap<string, EvalCaseResult>;
  inFlight: ReadonlySet<string>;
  /** Cases outside the list's current filter, dimmed once a run has stopped or finished. */
  dimmed: (id: string) => boolean;
  selected: ReadonlySet<string>;
  clickable: (c: EvalCase) => boolean;
  onOpen: (id: string) => void;
  baselineVersion: string;
  candidateVersion: string;
}

/** One image per category: label, a cell per case, the pass rate bar with the baseline tick, percent and change. */
export function CategoryGrid(props: GridProps) {
  const { categories, tally, regressions, status, run, results, inFlight, dimmed, selected, clickable, onOpen, baselineVersion, candidateVersion } = props;
  const [hovered, setHovered] = useState<EvalCase | null>(null);
  const [showing, setShowing] = useState(false);
  const done = status === "done";

  return (
    <div className={styles.gridSection}>
      <div className={styles.rows} data-running={status === "running" || undefined}>
        {categories.map((cat) => {
          const t = cat.tally;
          const pct = percent(t.passed, t.total);
          const base = percent(t.baselinePassed, t.total);
          return (
            <div key={cat.name} className={styles.catRow} role="img" aria-label={rowLabel(cat, status, baselineVersion)}>
              <span className={styles.catLabel}>{cat.name}</span>
              <span
                className={styles.cells}
                style={{ "--n": cat.cases.length, "--half": Math.ceil(cat.cases.length / 2) } as CSSProperties}
                onPointerLeave={() => setShowing(false)}
              >
                {cat.cases.map((c) => {
                  const r = results.get(c.id);
                  const open = clickable(c);
                  return (
                    <span
                      key={c.id}
                      className={styles.cell}
                      data-case={c.id}
                      data-outcome={r?.outcome}
                      data-running={(!r && inFlight.has(c.id)) || undefined}
                      data-strong={changeOf(c, r) === "regression" || undefined}
                      data-clickable={open || undefined}
                      data-selected={selected.has(c.id) || undefined}
                      data-dim={dimmed(c.id) || undefined}
                      onPointerEnter={() => {
                        setHovered(c);
                        setShowing(true);
                      }}
                      onClick={open ? () => onOpen(c.id) : undefined}
                    >
                      {r && <Glyph key={`${run}-${r.outcome}`} outcome={r.outcome} className={styles.glyph} />}
                    </span>
                  );
                })}
              </span>
              <span className={styles.catStats}>
                <span className={styles.bar} aria-hidden="true" data-tone={done ? toneOf(pct - base) : undefined}>
                  <span className={styles.barFill} style={{ "--p": t.passed / (t.total || 1) } as CSSProperties} />
                  <span className={styles.ghost} style={{ "--b": t.baselinePassed / (t.total || 1) } as CSSProperties} />
                </span>
                <span className={styles.catPct}>
                  {status === "idle" ? <span className={styles.muted}>–</span> : <Count value={pct} format={whole} run={run} step={1} />}
                </span>
                <span className={styles.catDelta} data-on={done || undefined}>
                  <Delta value={pct - base} />
                </span>
              </span>
            </div>
          );
        })}
      </div>
      <div className={styles.readout} aria-hidden="true">
        <div className={styles.legend} data-hidden={showing || undefined}>
          {status === "idle" ? (
            <>
              <span className={styles.legendItem}>
                <Mini outcome="pass" />
                Pass
              </span>
              <span className={styles.legendItem}>
                <Mini outcome="fail" />
                Fail
              </span>
              <span className={styles.legendItem}>
                <Mini outcome="error" />
                Error
              </span>
              <span className={styles.legendItem}>
                <Mini outcome="fail" strong />
                Regression
              </span>
            </>
          ) : (
            <>
              <span className={styles.legendItem}>
                <Mini outcome="pass" />
                {tally.passed} passed
              </span>
              <span className={styles.legendItem}>
                <Mini outcome="fail" />
                {tally.failed} failed
              </span>
              <span className={styles.legendItem}>
                <Mini outcome="error" />
                {plural(tally.errors, "error", "errors")}
              </span>
              <span className={styles.legendItem}>
                <Mini outcome="fail" strong />
                {plural(regressions, "regression", "regressions")}
              </span>
            </>
          )}
          <span className={styles.legendItem}>
            <span className={styles.ghostKey} />
            {baselineVersion}
          </span>
        </div>
        <div className={styles.hoverLine} data-hidden={!showing || undefined}>
          {hovered && (
            <>
              <span className={styles.hoverTitle}>{hovered.title}</span>
              <span className={styles.hoverOutcomes}>
                <Mini outcome={hovered.baseline} />
                {baselineVersion}
                <ArrowRightIcon className={styles.transArrow} />
                <Mini outcome={results.get(hovered.id)?.outcome} strong={changeOf(hovered, results.get(hovered.id)) === "regression"} />
                {candidateVersion}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
