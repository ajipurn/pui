import type { ImportRecord } from "./model";
export interface ImportResult {
    created: number;
    updated: number;
    skipped: number;
}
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
export declare function ImportStep({ records, batchSize, noun, result, tally, onImportBatch, onFinished, onCancel, onDownload, onRestart }: ImportStepProps): import("react").JSX.Element;
export {};
