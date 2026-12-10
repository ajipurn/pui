import { type ParsedFile } from "./model";
export type Upload = {
    kind: "empty";
    error: string | null;
} | {
    kind: "reading";
    name: string;
    size: number;
} | {
    kind: "ready";
    file: ParsedFile;
};
/** How long the card shows its reading bar, so even an instant parse reads as a step. */
export declare const READ_MS = 380;
interface UploadStepProps {
    upload: Upload;
    onFile: (file: File) => void;
    onSample: () => void;
    onRemove: () => void;
    onNext: () => void;
}
export declare function UploadStep({ upload, onFile, onSample, onRemove, onNext }: UploadStepProps): import("react").JSX.Element;
export {};
