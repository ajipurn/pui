import { useCallback, useReducer, useRef } from "react";
import { ImportStep, type ImportResult } from "./import-step";
import { MapStep } from "./map-step";
import {
  CONTACT_TARGETS,
  SAMPLE_CSV,
  SAMPLE_EXISTING,
  SAMPLE_NAME,
  autoMap,
  checkCell,
  readFile,
  toCsv,
  type ColumnMapping,
  type ImportRecord,
  type ImportTarget,
  type ParsedFile,
} from "./model";
import { ReviewStep } from "./review-step";
import { Stepper } from "./stepper";
import { READ_MS, UploadStep, type Upload } from "./upload-step";
import { StepViewport } from "./viewport";
import styles from "./import-wizard.module.css";
import tokens from "./tokens.module.css";

export type { ImportRecord, ImportTarget } from "./model";

export interface ImportWizardProps {
  /** Fields to map to, each with exact and synonym header names, a validator, an optional safe fix, and an optional value sniffer. */
  targets?: ImportTarget[];
  /** Emails that already exist; matching rows count as updates in the summary. */
  existingEmails?: Set<string>;
  /** Imports one batch. Defaults to a simulation. */
  onImportBatch?: (records: ImportRecord[]) => void | Promise<void>;
  /** Called once every batch is done. */
  onComplete?: (result: { created: number; updated: number; skipped: number }) => void;
  /** Rows per batch. */
  batchSize?: number;
  /** Singular and plural names used in copy. */
  noun?: [string, string];
  className?: string;
}

const STEPS = ["upload", "map", "review", "import"] as const;
type Step = (typeof STEPS)[number];

interface State {
  step: Step;
  dir: 1 | -1;
  upload: Upload;
  /** The suggestions for the loaded file, kept to tell automatic matches from manual ones. */
  auto: ColumnMapping[];
  mapping: (string | null)[];
  /** The one-column-at-a-time resolve has played for this file. */
  matched: boolean;
  /** The file's rows with edits and fixes applied. */
  values: string[][];
  skipped: ReadonlySet<number>;
  result: ImportResult | null;
}

type Action =
  | { type: "read"; name: string; size: number }
  | { type: "loaded"; file: ParsedFile; targets: ImportTarget[] }
  | { type: "failed"; message: string }
  | { type: "remove" }
  | { type: "go"; step: Step }
  | { type: "matched" }
  | { type: "map"; col: number; target: string | null }
  | { type: "edit"; row: number; col: number; value: string }
  | { type: "skip"; row: number }
  | { type: "finished"; result: ImportResult }
  | { type: "restart" };

const INITIAL: State = {
  step: "upload",
  dir: 1,
  upload: { kind: "empty", error: null },
  auto: [],
  mapping: [],
  matched: false,
  values: [],
  skipped: new Set(),
  result: null,
};

function reduce(state: State, action: Action): State {
  switch (action.type) {
    case "read":
      return { ...state, upload: { kind: "reading", name: action.name, size: action.size } };
    case "loaded": {
      const auto = autoMap(action.file, action.targets);
      return {
        ...state,
        upload: { kind: "ready", file: action.file },
        auto,
        mapping: auto.map((m) => m.target),
        matched: false,
        values: action.file.rows.map((r) => [...r]),
        skipped: new Set(),
      };
    }
    case "failed":
      return { ...state, upload: { kind: "empty", error: action.message } };
    case "remove":
      return { ...state, upload: { kind: "empty", error: null } };
    case "go": {
      const dir = STEPS.indexOf(action.step) >= STEPS.indexOf(state.step) ? 1 : -1;
      return { ...state, step: action.step, dir };
    }
    case "matched":
      return { ...state, matched: true };
    case "map":
      return { ...state, mapping: state.mapping.map((t, col) => (col === action.col ? action.target : t)) };
    case "edit":
      return { ...state, values: state.values.map((r, i) => (i === action.row ? r.map((v, c) => (c === action.col ? action.value : v)) : r)) };
    case "skip":
      return { ...state, skipped: new Set(state.skipped).add(action.row) };
    case "finished":
      return { ...state, result: action.result };
    case "restart":
      return { ...INITIAL, dir: -1 };
  }
}

/**
 * A four step CSV import: drop a file and preview it, map columns with a confidence for every automatic
 * match, fix invalid cells inline while the issue counts roll down, then import in batches and read the
 * summary. The steps share one card that springs to each step's height.
 */
export function ImportWizard({
  targets = CONTACT_TARGETS,
  existingEmails = SAMPLE_EXISTING,
  onImportBatch,
  onComplete,
  batchSize = 5,
  noun = ["contact", "contacts"],
  className,
}: ImportWizardProps) {
  const [state, dispatch] = useReducer(reduce, INITIAL);
  const reading = useRef(0);
  const file = state.upload.kind === "ready" ? state.upload.file : null;

  const load = (name: string, size: number, text: Promise<string>) => {
    const token = ++reading.current;
    dispatch({ type: "read", name, size });
    const started = performance.now();
    text
      .then((t) => readFile(name, size, t))
      .catch(() => "That file could not be read. Try exporting it again as CSV.")
      .then(async (parsed) => {
        await new Promise((r) => setTimeout(r, Math.max(0, READ_MS - (performance.now() - started))));
        if (token !== reading.current) return;
        dispatch(typeof parsed === "string" ? { type: "failed", message: parsed } : { type: "loaded", file: parsed, targets });
      });
  };

  const onMatched = useCallback(() => dispatch({ type: "matched" }), []);

  /** Rows that pass every check, as records keyed by target. */
  const ready = () => {
    const columns = state.mapping.flatMap((key, col) => {
      const target = targets.find((t) => t.key === key);
      return target ? [{ col, target }] : [];
    });
    const passes = state.values.map((row, r) => !state.skipped.has(r) && columns.every(({ col, target }) => !checkCell(target, row[col])));
    return {
      records: state.values.filter((_, r) => passes[r]).map((row) => Object.fromEntries(columns.map(({ col, target }) => [target.key, row[col].trim()]))),
      skippedRows: state.values.filter((_, r) => !passes[r]),
    };
  };

  const tally = (records: ImportRecord[]): ImportResult => {
    const updated = records.filter((r) => r.email !== undefined && existingEmails.has(r.email.toLowerCase())).length;
    return { created: records.length - updated, updated, skipped: state.values.length - records.length };
  };

  const downloadSkipped = () => {
    if (!file) return;
    const blob = new Blob([toCsv(file.headers, ready().skippedRows)], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file.name.replace(/\.csv$/i, "") + "-skipped.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const current = state.result ? 4 : STEPS.indexOf(state.step);
  const step = (() => {
    switch (state.step) {
      case "upload":
        return (
          <UploadStep
            upload={state.upload}
            onFile={(f) => load(f.name, f.size, f.text())}
            onSample={() => load(SAMPLE_NAME, new Blob([SAMPLE_CSV]).size, Promise.resolve(SAMPLE_CSV))}
            onRemove={() => {
              reading.current++;
              dispatch({ type: "remove" });
            }}
            onNext={() => dispatch({ type: "go", step: "map" })}
          />
        );
      case "map":
        return (
          file && (
            <MapStep
              file={file}
              targets={targets}
              auto={state.auto}
              mapping={state.mapping}
              matched={state.matched}
              onMatched={onMatched}
              onMap={(col, target) => dispatch({ type: "map", col, target })}
              onBack={() => dispatch({ type: "go", step: "upload" })}
              onNext={() => dispatch({ type: "go", step: "review" })}
            />
          )
        );
      case "review":
        return (
          file && (
            <ReviewStep
              file={file}
              values={state.values}
              mapping={state.mapping}
              targets={targets}
              skipped={state.skipped}
              noun={noun}
              onEdit={(row, col, value) => dispatch({ type: "edit", row, col, value })}
              onSkip={(row) => dispatch({ type: "skip", row })}
              onBack={() => dispatch({ type: "go", step: "map" })}
              onImport={() => dispatch({ type: "go", step: "import" })}
            />
          )
        );
      case "import":
        return (
          <ImportStep
            records={ready().records}
            batchSize={batchSize}
            noun={noun}
            result={state.result}
            tally={tally}
            onImportBatch={onImportBatch}
            onFinished={(result) => {
              dispatch({ type: "finished", result });
              onComplete?.(result);
            }}
            onCancel={() => dispatch({ type: "go", step: "review" })}
            onDownload={downloadSkipped}
            onRestart={() => dispatch({ type: "restart" })}
          />
        );
    }
  })();

  return (
    <div className={`${tokens.tokens} ${styles.frame} ${className ?? ""}`} data-iw-root="">
      <Stepper current={current} locked={state.step === "import"} onGo={(i) => dispatch({ type: "go", step: STEPS[i] })} />
      <StepViewport stepKey={state.step} dir={state.dir}>
        {step}
      </StepViewport>
    </div>
  );
}
