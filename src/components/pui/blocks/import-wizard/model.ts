/** A field records can be mapped to, with the header names that find it and the rules its values follow. */
export interface ImportTarget {
  key: string;
  label: string;
  required?: boolean;
  /** Header names that match exactly (99% confidence). */
  exact: string[];
  /** Header names that usually mean this field (88%, or 95% when the values also look right). */
  synonyms?: string[];
  /** Returns a message when the value is not acceptable. */
  validate?: (value: string) => string | null;
  /** Returns a safe cleaned value, or null when the value cannot be fixed without a person. */
  fix?: (value: string) => string | null;
  /** Says whether a value looks like this field, which raises a synonym match. */
  sniff?: (value: string) => boolean;
}

/** One record ready to import: target key to cleaned value. */
export type ImportRecord = Record<string, string>;

/** What your import reports for one batch: how many records it created and how many it updated. */
export interface ImportBatchResult {
  created: number;
  updated: number;
}

/** The run's totals: your batches' counts, plus the rows the wizard did not send (skipped by hand or still invalid). */
export interface ImportResult extends ImportBatchResult {
  skipped: number;
}

/** The rows the wizard did not send, with the file's own headers, ready to save as a CSV. */
export interface SkippedRows {
  /** The uploaded file's name with `-skipped` before the extension. */
  fileName: string;
  headers: string[];
  rows: string[][];
  csv: string;
}

export interface ParsedFile {
  name: string;
  size: number;
  headers: string[];
  rows: string[][];
}

export type Level = "Exact" | "Likely" | "Check";

/** How a source column was matched: automatically with a score, by hand, or not at all. */
export type Match = { kind: "auto"; score: number; level: Level } | { kind: "manual" } | { kind: "none" };

export interface ColumnMapping {
  target: string | null;
  match: Match;
}

/* Parsing */

const MAX_ROWS = 5000;
const NO_DATA = "That file has no header row or no data. Export it as CSV with column names in the first row.";
const TOO_MANY = "That file has more than 5,000 rows. Split it into smaller files and import them one at a time.";

/** Splits CSV text into rows of cells. Quoted fields may hold commas, quotes ("") and line breaks. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const src = text.replace(/^﻿/, "");
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

/** Parses a file's text into headers and padded rows, or returns the message to show. */
export function readFile(name: string, size: number, text: string): ParsedFile | string {
  const [head, ...body] = parseCsv(text);
  if (!head || head.length < 2 || !body.length) return NO_DATA;
  if (body.length > MAX_ROWS) return TOO_MANY;
  const headers = head.map((h) => h.trim());
  const rows = body.map((r) => headers.map((_, k) => r[k] ?? ""));
  return { name, size, headers, rows };
}

export const formatSize = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;

/* Matching */

const normalize = (h: string) => h.toLowerCase().replace(/[-_.]/g, "").replace(/\s+/g, " ").trim();

const levelOf = (score: number): Level => (score >= 0.9 ? "Exact" : score >= 0.75 ? "Likely" : "Check");

/** Scores a header against a target: exact name, synonym (raised when most values look right), or a partial name. */
function scoreColumn(header: string, values: string[], target: ImportTarget): number {
  const h = normalize(header);
  if (!h) return 0;
  const exact = target.exact.map(normalize);
  const synonyms = (target.synonyms ?? []).map(normalize);
  if (exact.includes(h)) return 0.99;
  if (synonyms.includes(h)) {
    const filled = values.filter((v) => v.trim());
    const fits = target.sniff ? filled.filter((v) => target.sniff!(v)).length : 0;
    return filled.length && fits / filled.length >= 0.6 ? 0.95 : 0.88;
  }
  if (h.length >= 3 && [...exact, ...synonyms].some((name) => name.includes(h) || h.includes(name))) return 0.64;
  return 0;
}

/** Gives every column its best free target, strongest matches first; each target is used once. */
export function autoMap(file: ParsedFile, targets: ImportTarget[]): ColumnMapping[] {
  const scores: { col: number; t: number; score: number }[] = [];
  file.headers.forEach((header, col) => {
    const values = file.rows.map((r) => r[col]);
    targets.forEach((target, t) => {
      const score = scoreColumn(header, values, target);
      if (score > 0) scores.push({ col, t, score });
    });
  });
  scores.sort((a, b) => b.score - a.score || a.col - b.col || a.t - b.t);
  const mapping: ColumnMapping[] = file.headers.map(() => ({ target: null, match: { kind: "none" } }));
  const used = new Set<number>();
  for (const { col, t, score } of scores) {
    if (mapping[col].target !== null || used.has(t)) continue;
    used.add(t);
    mapping[col] = { target: targets[t].key, match: { kind: "auto", score, level: levelOf(score) } };
  }
  return mapping;
}

/** First two filled values of a column, shown under its name while mapping. */
export const examples = (file: ParsedFile, col: number) =>
  file.rows
    .map((r) => r[col])
    .filter((v) => v.trim())
    .slice(0, 2)
    .join(", ");

/* Review */

export interface CellIssue {
  message: string;
  fix: string | null;
}

/** Checks one cell; a fix counts only when its result passes the same check. */
export function checkCell(target: ImportTarget | undefined, value: string): CellIssue | null {
  const message = target?.validate?.(value) ?? null;
  if (!message) return null;
  const fixed = target?.fix?.(value) ?? null;
  return { message, fix: fixed !== null && fixed !== value && !target?.validate?.(fixed) ? fixed : null };
}

/** Escapes one CSV cell. */
const csvCell = (v: string) => (/[",\n\r]/.test(v) || v !== v.trim() ? `"${v.replace(/"/g, '""')}"` : v);

export const toCsv = (headers: string[], rows: string[][]) => [headers, ...rows].map((r) => r.map(csvCell).join(",")).join("\n") + "\n";
