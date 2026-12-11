import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Button } from "../../button/button";
import { CheckIcon, DownloadIcon, RestartIcon } from "./icons";
import { EASE, enter, usePresence } from "./motion";
import type { ImportBatchResult, ImportRecord, ImportResult } from "./model";
import { Roll } from "./roll";
import styles from "./import-wizard.module.css";

/** A beat on the full bar before the summary takes over. */
const HOLD_MS = 250;

interface ImportStepProps {
  records: ImportRecord[];
  batchSize: number;
  noun: [string, string];
  result: ImportResult | null;
  onImportBatch: (records: ImportRecord[]) => ImportBatchResult | Promise<ImportBatchResult>;
  /** Called with the summed counts of every batch once the last one settles. */
  onFinished: (totals: ImportBatchResult) => void;
  onCancel: () => void;
  onDownload: () => void;
  onRestart: () => void;
}

/** Sends the records batch by batch and counts what your import reports. A rejected batch stops the run until Retry resends it. */
export function ImportStep({ records, batchSize, noun, result, onImportBatch, onFinished, onCancel, onDownload, onRestart }: ImportStepProps) {
  const total = records.length;
  const size = Math.max(1, Math.floor(batchSize));
  const batches = Math.max(1, Math.ceil(total / size));
  const [done, setDone] = useState(0);
  const [batch, setBatch] = useState(1);
  /** The message of the batch that failed, or null while the run goes on. */
  const [failure, setFailure] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const next = useRef(0);
  const totals = useRef<ImportBatchResult>({ created: 0, updated: 0 });
  const latest = useRef({ onImportBatch, onFinished });
  latest.current = { onImportBatch, onFinished };

  useEffect(() => {
    if (result) return;
    let cancelled = false;
    // Started on the next tick so a mount that is torn down at once (StrictMode) never sends a batch.
    const start = setTimeout(async () => {
      for (let k = next.current; k < batches; k++) {
        setBatch(k + 1);
        let counts: ImportBatchResult;
        try {
          counts = await latest.current.onImportBatch(records.slice(k * size, (k + 1) * size));
        } catch (error) {
          if (!cancelled) setFailure(error instanceof Error && error.message ? error.message : "The batch could not be imported.");
          return;
        }
        if (cancelled) return;
        totals.current = { created: totals.current.created + counts.created, updated: totals.current.updated + counts.updated };
        next.current = k + 1;
        setDone(Math.min(total, (k + 1) * size));
      }
      await new Promise((r) => setTimeout(r, HOLD_MS));
      if (!cancelled) latest.current.onFinished(totals.current);
    });
    return () => {
      cancelled = true;
      clearTimeout(start);
    };
  }, [attempt]); // eslint-disable-line react-hooks/exhaustive-deps

  const progressRef = useRef<HTMLDivElement>(null);
  const showProgress = usePresence(!result, progressRef, { to: { opacity: 0 }, pop: true, duration: 300, easing: EASE });

  return (
    <div className={styles.step}>
      {showProgress && (
        <div ref={progressRef} className={styles.progressView}>
          <p className={styles.bigCount} aria-live="polite">
            <Roll value={done} />
            <span className={styles.of}> of {total}</span>
          </p>
          <p className={styles.progressText}>Importing {noun[1]}</p>
          <div className={styles.bar} role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label="Import progress" data-failed={failure !== null || undefined}>
            <span style={{ transform: `scaleX(${total ? done / total : 1})` }} />
          </div>
          {failure === null ? (
            <p className={styles.batch}>
              Batch {batch} of {batches}
            </p>
          ) : (
            <p className={styles.batchError} role="alert">
              Batch {batch} of {batches} failed. {failure}
            </p>
          )}
          <div className={styles.progressActions}>
            <Button variant={failure === null ? "ghost" : "secondary"} size="sm" onClick={onCancel}>
              {failure === null ? "Cancel" : "Back to review"}
            </Button>
            {failure !== null && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setFailure(null);
                  setAttempt((n) => n + 1);
                }}
              >
                <RestartIcon /> Retry batch
              </Button>
            )}
          </div>
        </div>
      )}
      {result && <Summary result={result} noun={noun} onDownload={onDownload} onRestart={onRestart} />}
    </div>
  );
}

function Summary({ result, noun, onDownload, onRestart }: { result: ImportResult; noun: [string, string]; onDownload: () => void; onRestart: () => void }) {
  const view = useRef<HTMLDivElement>(null);
  const tick = useRef<SVGPathElement>(null);
  const [saved, setSaved] = useState(false);
  useLayoutEffect(() => {
    enter(view.current, { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" }, { duration: 520, easing: EASE });
    enter(tick.current, { strokeDashoffset: 1 }, { duration: 500, delay: 120, easing: EASE });
  }, []);
  const imported = result.created + result.updated;
  return (
    <div ref={view} className={styles.doneView}>
      <span className={styles.doneMark} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path ref={tick} d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDashoffset={0} strokeDasharray="1 1" />
        </svg>
      </span>
      <h2 className={styles.doneTitle}>
        <Roll value={imported} countUp /> {imported === 1 ? noun[0] : noun[1]} imported
      </h2>
      <dl className={styles.summary}>
        {(
          [
            ["Created", result.created],
            ["Updated", result.updated],
            ["Skipped", result.skipped],
          ] as const
        ).map(([label, n]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <Roll value={n} countUp />
            </dd>
          </div>
        ))}
      </dl>
      <div className={styles.doneActions}>
        {result.skipped > 0 && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              onDownload();
              setSaved(true);
            }}
          >
            {saved ? <CheckIcon size={15} /> : <DownloadIcon />} {saved ? "Saved skipped rows" : "Skipped rows CSV"}
          </Button>
        )}
        <Button variant="primary" size="sm" onClick={onRestart}>
          <RestartIcon /> Import another file
        </Button>
      </div>
    </div>
  );
}
