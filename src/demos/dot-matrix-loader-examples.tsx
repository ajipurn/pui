import type { CSSProperties } from "react";
import { DotMatrixLoader, type DotMatrixLoaderState, type DotMatrixLoaderVariant } from "@/components/pui/dot-matrix-loader/dot-matrix-loader";

interface Job {
  name: string;
  variant: DotMatrixLoaderVariant;
  state: DotMatrixLoaderState;
  progress?: number;
  note: string;
}

/** A sync queue: small loaders inline with text, one per state, and a file name long enough to wrap. */
const JOBS: Job[] = [
  { name: "invoices-2026-q3.csv", variant: "snake", state: "loading", note: "Waiting for size" },
  {
    name: "Annual report, board review copy with appendices A through F and the auditor's letter (final, signed).pdf",
    variant: "rain",
    state: "loading",
    progress: 0.42,
    note: "42%",
  },
  { name: "logo.svg", variant: "ripple", state: "success", progress: 1, note: "Synced" },
  { name: "backup.tar.gz", variant: "scan", state: "error", note: "Disk full" },
];

const list: CSSProperties = { display: "grid", gap: 10, width: "min(420px, 100%)", margin: 0, padding: 0, listStyle: "none", fontSize: 13, lineHeight: 1.4 };
const row: CSSProperties = { display: "flex", alignItems: "center", gap: 12, minWidth: 0 };
const name: CSSProperties = { flex: 1, minWidth: 0, overflowWrap: "anywhere" };
const note: CSSProperties = { color: "var(--pui-text-secondary)", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };

export function Examples() {
  return (
    <ul style={list}>
      {JOBS.map((job) => (
        <li key={job.name} style={row}>
          <DotMatrixLoader
            variant={job.variant}
            state={job.state}
            progress={job.progress}
            size={28}
            accent="oklch(0.6 0.16 255)"
            label={`Syncing ${job.name}`}
            successLabel={`${job.name} synced`}
            errorLabel={`${job.name} failed`}
          />
          <span style={name}>{job.name}</span>
          <span style={note}>{job.note}</span>
        </li>
      ))}
    </ul>
  );
}
