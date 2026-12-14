import "../../lib/pui-foundation.css";
import { type ImportBatchResult, type ImportRecord, type ImportResult, type ImportTarget, type SkippedRows } from "./model";
export type { ImportBatchResult, ImportRecord, ImportResult, ImportTarget, SkippedRows } from "./model";
export interface ImportWizardProps {
    /** Fields to map to, each with exact and synonym header names, a validator, an optional safe fix, and an optional value sniffer. */
    targets: ImportTarget[];
    /** Imports one batch and reports how many records it created and updated. The step waits for it; a rejection stops the run
     *  on that batch with your error's message, and Retry sends the same batch again. */
    onImportBatch: (records: ImportRecord[]) => ImportBatchResult | Promise<ImportBatchResult>;
    /** Called once every batch is done, with the summed counts and the rows the wizard skipped. */
    onComplete?: (result: ImportResult) => void;
    /** A file to offer as "Use sample file" on the upload step, such as a template of your columns. No button without it. */
    sampleFile?: File;
    /** Called by "Skipped rows CSV" on the summary. Without it the wizard saves the CSV through the browser. */
    onDownloadSkipped?: (skipped: SkippedRows) => void;
    /** Rows per batch. */
    batchSize?: number;
    /** Singular and plural names used in copy. */
    noun?: [string, string];
    className?: string;
}
/**
 * A four step CSV import: drop a file and preview it, map columns with a confidence for every automatic
 * match, fix invalid cells inline while the issue counts roll down, then import in batches and read the
 * summary. The steps share one card that springs to each step's height.
 */
export declare function ImportWizard({ targets, onImportBatch, onComplete, sampleFile, onDownloadSkipped, batchSize, noun, className, }: ImportWizardProps): import("react").JSX.Element;
