import { type ColumnMapping, type ImportTarget, type ParsedFile } from "./model";
interface MapStepProps {
    file: ParsedFile;
    targets: ImportTarget[];
    auto: ColumnMapping[];
    mapping: (string | null)[];
    matched: boolean;
    onMatched: () => void;
    onMap: (col: number, target: string | null) => void;
    onBack: () => void;
    onNext: () => void;
}
export declare function MapStep({ file, targets, auto, mapping, matched, onMatched, onMap, onBack, onNext }: MapStepProps): import("react").JSX.Element;
export {};
