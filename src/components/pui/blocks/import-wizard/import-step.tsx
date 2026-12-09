import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CheckIcon, DownloadIcon, RestartIcon } from "./icons";
import { EASE, enter, usePresence } from "./motion";
import type { ImportRecord } from "./model";
import { Roll } from "./roll";
import styles from "./import-wizard.module.css";

export interface ImportResult {
  created: number;
  updated: number;
  skipped: number;
}

/** The preview's stand-in for an API call. */
const SIMULATED_BATCH_MS = 400;
/** A beat on the full bar before the summary takes over. */
const HOLD_MS = 250;

interface ImportStepProps {
  records: ImportRecord[];
  batchSize: number;
  noun: [string, string];
  result: ImportResult | null;
  tally: (records: ImportRecord[]) => ImportResult;
  onImportBatch?: (records: ImportRecord[]) => void | Promise<void>;
  onFinished: (result: ImportResult) => void;
  onCancel: () => void;
  onDownload: () => void;
  onRestart: () => void;
}

export function ImportStep({ records, batchSize, noun, result, tally, onImportBatch, onFinished, onCancel, onDownload, onRestart }: ImportStepProps) {
  const total = records.length;
  const size = Math.max(1, Math.floor(batchSize));
  const batches = Math.max(1, Math.ceil(total / size));
  const [done, setDone] = useState(0);
  const [batch, setBatch] = useState(1);
  const latest = useRef({ onImportBatch, onFinished, tally });
  latest.current = { onImportBatch, onFinished, tally };

  useEffect(() => {
    if (result) return;
    let cancelled = false;
    // Started on the next tick so a mount that is torn down at once (StrictMode) never sends a batch.
    const start = setTimeout(async () => {
      for (let k = 0; k < batches; k++) {
        const chunk = records.slice(k * size, (k + 1) * size);
        setBatch(k + 1);
        const { onImportBatch: send } = latest.current;
        if (send) await send(chunk);
        else await new Promise((r) => setTimeout(r, SIMULATED_BATCH_MS));
        if (cancelled) return;
        setDone(Math.min(total, (k + 1) * size));
      }
      await new Promise((r) => setTimeout(r, HOLD_MS));
      if (!cancelled) latest.current.onFinished(latest.current.tally(records));
    });
    return () => {
      cancelled = true;
      clearTimeout(start);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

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
          <div className={styles.bar} role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label="Import progress">
            <span style={{ transform: `scaleX(${total ? done / total : 1})` }} />
          </div>
          <p className={styles.batch}>
            Batch {batch} of {batches}
          </p>
          <button type="button" className={styles.ghost} onClick={onCancel}>
            Cancel
          </button>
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
          <button
            type="button"
            className={styles.ghost}
            onClick={() => {
              onDownload();
              setSaved(true);
            }}
          >
            <span key={saved ? "saved" : "csv"} className={styles.inline}>
              {saved ? <CheckIcon size={15} /> : <DownloadIcon />} {saved ? "Saved skipped rows" : "Skipped rows CSV"}
            </span>
          </button>
        )}
        <button type="button" className={styles.primary} onClick={onRestart}>
          <RestartIcon /> Import another file
        </button>
      </div>
    </div>
  );
}
