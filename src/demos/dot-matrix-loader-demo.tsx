import { useEffect, useRef, useState } from "react";
import { DotMatrixLoader, type DotMatrixLoaderState, type DotMatrixLoaderVariant } from "@/components/pui/dot-matrix-loader/dot-matrix-loader";
import styles from "@/components/pui/dot-matrix-loader/demo.module.css";
import { SegmentedControl } from "@/components/pui/dot-matrix-loader/segmented-control";

type Mode = "loading" | "progress" | "success" | "error";
interface Shown {
  state: DotMatrixLoaderState;
  progress?: number;
}
/** A scripted upload: [ms after the start, what the loaders show]. */
type Run = readonly (readonly [number, Shown])[];

const MODES = [
  { value: "loading", label: "Loading" },
  { value: "progress", label: "Progress" },
  { value: "success", label: "Success" },
  { value: "error", label: "Error" },
] as const;

const VARIANTS: { variant: DotMatrixLoaderVariant; name: string }[] = [
  { variant: "wave", name: "Wave" },
  { variant: "spiral", name: "Spiral" },
  { variant: "rain", name: "Rain" },
  { variant: "ripple", name: "Ripple" },
  { variant: "snake", name: "Snake" },
  { variant: "scan", name: "Scan" },
];

const uploading = (progress: number): Shown => ({ state: "loading", progress });

/** The size arrives after a moment, then progress climbs in uneven steps; Replay reruns the mode's story. */
const RUNS: Record<Mode, Run> = {
  loading: [],
  progress: [
    [900, uploading(0.06)],
    [1300, uploading(0.17)],
    [1750, uploading(0.29)],
    [2500, uploading(0.36)],
    [2900, uploading(0.52)],
    [3300, uploading(0.64)],
    [3900, uploading(0.78)],
    [4300, uploading(0.9)],
    [4800, uploading(1)],
    [5300, { state: "success", progress: 1 }],
  ],
  success: [[1500, { state: "success" }]],
  error: [
    [800, uploading(0.08)],
    [1200, uploading(0.22)],
    [1700, uploading(0.37)],
    [2300, uploading(0.44)],
    [3000, { state: "error" }],
  ],
};

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduced;
}

function caption({ state, progress }: Shown) {
  if (state === "success") return "Uploaded";
  if (state === "error") return "Upload failed";
  return progress === undefined ? "Waiting for size" : `${Math.round(progress * 100)}%`;
}

/** The docs preview at its own width: six loaders driven by one simulated upload. */
export function DotMatrixLoaderDemo() {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<Mode>("loading");
  const [shown, setShown] = useState<Shown>({ state: "loading" });
  // A new run remounts the loaders so every pattern starts from its first frame.
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);

  const cancel = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => cancel, []);

  const play = (steps: Run) => {
    cancel();
    setRun((n) => n + 1);
    setShown({ state: "loading" });
    timers.current = steps.map(([ms, next]) => window.setTimeout(() => setShown(next), ms));
  };

  const choose = (next: Mode) => {
    if (next === mode) return;
    setMode(next);
    if (next === "progress") return play(RUNS.progress);
    cancel();
    setShown({ state: next === "loading" ? "loading" : next });
  };

  return (
    <div style={{ display: "grid", width: "min(521.625px, 100%)" }}>
      <div className={styles.demo} data-demo="dot-matrix-loader">
        <div className={styles.bar}>
          <SegmentedControl label="Loader state" options={MODES} value={mode} onValueChange={choose} reduced={reduced} />
          <button type="button" className={styles.ghost} onClick={() => play(RUNS[mode])}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Replay
          </button>
        </div>
        <div className={styles.frame}>
          <ul className={styles.grid}>
            {VARIANTS.map(({ variant, name }, i) => (
              <li key={variant} className={styles.cell}>
                <DotMatrixLoader
                  key={run}
                  variant={variant}
                  state={shown.state}
                  progress={shown.progress}
                  size={64}
                  label={`Uploading, ${variant} pattern`}
                  successLabel="Upload complete"
                  errorLabel="Upload failed"
                  decorative={i > 0}
                />
                <span className={styles.name}>{name}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.status} aria-hidden="true">
          <span className={styles.dot} data-state={shown.state} />
          <span className={styles.caption}>{caption(shown)}</span>
        </p>
      </div>
    </div>
  );
}
