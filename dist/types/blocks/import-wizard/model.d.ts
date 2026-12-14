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
export type Match = {
    kind: "auto";
    score: number;
    level: Level;
} | {
    kind: "manual";
} | {
    kind: "none";
};
export interface ColumnMapping {
    target: string | null;
    match: Match;
}
/** Splits CSV text into rows of cells. Quoted fields may hold commas, quotes ("") and line breaks. */
export declare function parseCsv(text: string): string[][];
/** Parses a file's text into headers and padded rows, or returns the message to show. */
export declare function readFile(name: string, size: number, text: string): ParsedFile | string;
export declare const formatSize: (bytes: number) => string;
/** Gives every column its best free target, strongest matches first; each target is used once. */
export declare function autoMap(file: ParsedFile, targets: ImportTarget[]): ColumnMapping[];
/** First two filled values of a column, shown under its name while mapping. */
export declare const examples: (file: ParsedFile, col: number) => string;
export interface CellIssue {
    message: string;
    fix: string | null;
}
/** Checks one cell; a fix counts only when its result passes the same check. */
export declare function checkCell(target: ImportTarget | undefined, value: string): CellIssue | null;
export declare const toCsv: (headers: string[], rows: string[][]) => string;
