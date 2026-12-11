import { Fragment, useLayoutEffect, useMemo, useRef, type CSSProperties, type ReactNode } from "react";
import { Button } from "../../button/button";
import { outcomeWord, wordDiff, type DiffSegment } from "./eval-math";
import { AlertIcon, CheckIcon, Glyph, ModelMark, RotateIcon } from "./icons";
import { Delta, toneOf } from "./summary";
import type { EvalCase, EvalCaseResult, EvalModel, EvalSuiteData, EvalTriage, IssueTracker, Outcome, TriageAction } from "./types";
import styles from "./eval-suite.module.css";

/** A reply with its changed words marked: struck through on the baseline side, highlighted on the new side. */
function DiffText({ segments }: { segments: DiffSegment[] }) {
  return (
    <>
      {segments.map((s, i) => {
        const last = i === segments.length - 1;
        if (s.kind === "same") return <span key={i}>{last ? s.text : `${s.text} `}</span>;
        const Tag = s.kind === "del" ? "del" : "ins";
        return (
          <Fragment key={i}>
            <Tag className={s.kind === "del" ? styles.diffDel : styles.diffAdd}>{s.text}</Tag>
            {last ? null : " "}
          </Fragment>
        );
      })}
    </>
  );
}

function Pane({ version, model, outcome, children }: { version: string; model: EvalModel; outcome?: Outcome; children: ReactNode }) {
  return (
    <section className={styles.pane} aria-label={`${version} output`}>
      <header className={styles.paneHead}>
        <span className={styles.paneTitle}>
          <ModelMark model={model} className={styles.mark} />
          {version}
          <span className={styles.paneModel}>{model.name}</span>
        </span>
        {outcome && (
          <span className={styles.outcomeTag} data-outcome={outcome}>
            <Glyph outcome={outcome} className={styles.glyph} />
            {outcomeWord[outcome]}
          </span>
        )}
      </header>
      {children}
    </section>
  );
}

function RubricRow({ name, score, base, candidate, baseline }: { name: string; score: number; base?: number; candidate: string; baseline: string }) {
  const delta = base === undefined ? 0 : score - base;
  return (
    <li className={styles.rubricRow}>
      <span className={styles.rubricName}>{name}</span>
      <span className={`${styles.bar} ${styles.rubricBar}`} data-tone={base === undefined ? undefined : toneOf(delta)} aria-hidden="true">
        <span className={styles.barFill} style={{ "--p": score / 5 } as CSSProperties} />
        {base !== undefined && <span className={styles.ghost} style={{ "--b": base / 5 } as CSSProperties} />}
      </span>
      <span className={styles.rubricScore}>
        <span className={styles.srOnly}>
          {candidate} {score} of 5{base === undefined ? "" : `, ${baseline} ${base}`}
        </span>
        <span aria-hidden="true">
          {score}
          <span className={styles.muted}> / 5</span>
        </span>
      </span>
      <span className={styles.rubricDelta} aria-hidden="true">
        {base === undefined ? null : delta === 0 ? <span className={styles.muted}>Same</span> : <Delta value={delta} />}
      </span>
    </li>
  );
}

interface DrilldownProps {
  suite: EvalSuiteData;
  evalCase: EvalCase;
  result?: EvalCaseResult;
  triage?: EvalTriage;
  /** The triage action waiting on the app. */
  busy?: TriageAction;
  onTriage?: (action: TriageAction) => void;
  onUndo?: () => void;
  tracker?: IssueTracker;
}

/**
 * Input and expected behavior, both replies in one frame with a word diff, the judge's rubric and rationale, and
 * the triage buttons, which a confirmation replaces once the case is triaged.
 */
export function Drilldown({ suite, evalCase: c, result: r, triage, busy, onTriage, onUndo, tracker }: DrilldownProps) {
  const { candidate, baseline, judge, rubric } = suite;
  const diff = useMemo(
    () => (c.baselineOutput && r?.output ? wordDiff(c.baselineOutput, r.output) : null),
    [c.baselineOutput, r?.output],
  );
  const scored = r?.scores && r.scores.length > 0;

  // Focus follows triage: onto Undo or the confirmation when the buttons go, back to the first button on undo.
  const actions = useRef<HTMLDivElement>(null);
  const prev = useRef(triage?.kind);
  useLayoutEffect(() => {
    const was = prev.current;
    prev.current = triage?.kind;
    if (was === triage?.kind) return;
    const box = actions.current;
    // Only when focus was on the pressed button, which has just gone; a change from elsewhere leaves focus alone.
    const focus = document.activeElement;
    if (!box || (focus && focus !== document.body && !box.contains(focus))) return;
    if (triage) (box.querySelector<HTMLElement>("button") ?? box.querySelector<HTMLElement>("p"))?.focus();
    else if (!triage && (was === "expected" || was === "issue")) box.querySelector<HTMLElement>("button")?.focus();
  }, [triage?.kind]);

  let rationale = r?.rationale;
  if (!r) rationale = "Scores appear once the case runs.";
  else if (r.outcome === "error" && !rationale) rationale = "Not scored. The case errored before the judge could read a reply.";

  return (
    <div className={styles.detail}>
      {(c.input !== undefined || c.expected !== undefined) && (
        <dl className={styles.defs}>
          {c.input !== undefined && (
            <div className={styles.def}>
              <dt>Input</dt>
              <dd className={styles.quote}>{c.input}</dd>
            </div>
          )}
          {c.expected !== undefined && (
            <div className={styles.def}>
              <dt>Expected</dt>
              <dd>{c.expected}</dd>
            </div>
          )}
        </dl>
      )}
      <div className={styles.compare}>
        <Pane version={baseline.version} model={baseline.model} outcome={c.baseline}>
          <p className={styles.paneBody}>{diff ? <DiffText segments={diff.before} /> : c.baselineOutput}</p>
        </Pane>
        <Pane version={candidate.version} model={candidate.model} outcome={r?.outcome}>
          {!r ? (
            <p className={styles.paneBody}>
              <span className={styles.muted}>Not run yet</span>
            </p>
          ) : r.outcome === "error" && r.error ? (
            <p className={styles.paneError}>
              <AlertIcon />
              {r.error}
            </p>
          ) : (
            <p className={styles.paneBody}>{diff ? <DiffText segments={diff.after} /> : r.output}</p>
          )}
        </Pane>
      </div>
      <section className={styles.judge} aria-label={`Judge, ${judge.name}`}>
        <div className={styles.judgeHead} aria-hidden="true">
          Judge
        </div>
        <div className={styles.judgeBody}>
          <p className={styles.judgeModel}>
            <span className={styles.judgeKey}>Judge</span>
            <ModelMark model={judge} className={styles.mark} />
            <span className={styles.judgeName}>{judge.name}</span>
            {scored && c.baselineScores && (
              <span className={styles.judgeLegend} aria-hidden="true">
                <span className={styles.ghostKey} />
                {baseline.version}
              </span>
            )}
          </p>
          {scored && (
            <ul className={styles.rubric}>
              {rubric.map((name, i) =>
                r!.scores![i] === undefined ? null : (
                  <RubricRow key={name} name={name} score={r!.scores![i]} base={c.baselineScores?.[i]} candidate={candidate.version} baseline={baseline.version} />
                ),
              )}
            </ul>
          )}
          {rationale && <p className={styles.rationale}>{rationale}</p>}
        </div>
      </section>
      {(triage || onTriage) && (
        <div ref={actions} className={styles.actions}>
          {triage ? (
            <p className={styles.triaged} tabIndex={-1}>
              <span className={styles.triagedMain}>
                <span className={styles.triagedIcon}>
                  {triage.kind === "issue" && tracker?.mark ? <span className={styles.trackerMark}>{tracker.mark}</span> : <CheckIcon />}
                </span>
                <span className={styles.triagedText}>
                  {triage.kind === "expected" ? "Marked as expected. Later runs will not count it as a regression." : `${triage.key} opened${tracker ? ` in ${tracker.name}` : ""}`}
                </span>
              </span>
              {triage.kind === "expected" && onUndo && (
                <Button variant="ghost" size="sm" className={`${styles.triageButton} ${styles.undo}`} onClick={onUndo}>
                  <RotateIcon />
                  Undo
                </Button>
              )}
            </p>
          ) : (
            <>
              <Button variant="secondary" size="sm" className={styles.triageButton} disabled={busy === "issue"} loading={busy === "expected"} onClick={() => onTriage?.("expected")}>
                <CheckIcon />
                Mark as expected
              </Button>
              <Button variant="secondary" size="sm" className={styles.triageButton} disabled={busy === "expected"} loading={busy === "issue"} onClick={() => onTriage?.("issue")}>
                {tracker?.mark && <span className={styles.trackerMark}>{tracker.mark}</span>}
                Open issue
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
