import { type ImportRecord, type ImportTarget } from "./model";
export type { ImportRecord, ImportTarget } from "./model";
export interface ImportWizardProps {
    /** Fields to map to, each with exact and synonym header names, a validator, an optional safe fix, and an optional value sniffer. */
    targets?: ImportTarget[];
    /** Emails that already exist; matching rows count as updates in the summary. */
    existingEmails?: Set<string>;
    /** Imports one batch. Defaults to a simulation. */
    onImportBatch?: (records: ImportRecord[]) => void | Promise<void>;
    /** Called once every batch is done. */
    onComplete?: (result: {
        created: number;
        updated: number;
        skipped: number;
    }) => void;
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
export declare function ImportWizard({ targets, existingEmails, onImportBatch, onComplete, batchSize, noun, className, }: ImportWizardProps): import("react").JSX.Element;
