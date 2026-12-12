import type { ImportBatchResult, ImportRecord, ImportResult } from "./model";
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
export declare function ImportStep({ records, batchSize, noun, result, onImportBatch, onFinished, onCancel, onDownload, onRestart }: ImportStepProps): import("react").JSX.Element;
export {};
