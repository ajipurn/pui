import { type ImportTarget, type ParsedFile } from "./model";
interface ReviewStepProps {
    file: ParsedFile;
    values: string[][];
    mapping: (string | null)[];
    targets: ImportTarget[];
    skipped: ReadonlySet<number>;
    noun: [string, string];
    onEdit: (row: number, col: number, value: string) => void;
    onSkip: (row: number) => void;
    onBack: () => void;
    onImport: () => void;
}
export declare function ReviewStep({ values, mapping, targets, skipped, noun, onEdit, onSkip, onBack, onImport }: ReviewStepProps): import("react").JSX.Element;
export {};
