import "../lib/pui-foundation.css";
export type FileDropzoneStatus = "uploading" | "uploaded" | "failed";
/** One row in the file list. A row without a status is a plain selection. */
/** `preview` is a thumbnail URL; image files added by the visitor get one automatically. */
export type FileDropzoneItem = {
    id: string;
    name: string;
    size: number;
    status?: FileDropzoneStatus;
    progress?: number;
    error?: string;
    retryable?: boolean;
    file?: File;
    preview?: string;
};
/** Report 0 to 100 through onProgress, resolve when the file lands, or reject with an Error whose message becomes the row's reason. Removing the row aborts the signal. */
export type FileDropzoneUpload = (item: FileDropzoneItem, options: {
    onProgress: (percent: number) => void;
    signal: AbortSignal;
}) => Promise<void>;
export type FileDropzoneProps = {
    accept?: string;
    multiple?: boolean;
    maxFiles?: number;
    onFilesChange?: (files: File[]) => void;
    label?: string;
    description?: string;
    /** Rows present at mount, such as files uploaded earlier. They render in place without an entrance. */
    defaultItems?: FileDropzoneItem[];
    /** Uploads each added file. Without it the list shows plain selections. */
    onUpload?: FileDropzoneUpload;
    /** Files above this many bytes fail with a size reason and never upload. */
    maxSize?: number;
    /** Render the file list under the drop target or inside its edge. */
    listPlacement?: "below" | "inside";
    /** Replaces the small line under the description. */
    note?: string;
    /** Label while files hover over the target. */
    dropLabel?: string;
    /** Once the list holds this many files, the prompt folds to a slim bar so the list has room. A file dragged over brings the icon back. */
    compactAt?: number;
};
export declare function formatFileSize(bytes: number): string;
export declare function FileDropzone({ accept, multiple, maxFiles, onFilesChange, label, description, defaultItems, onUpload, maxSize, listPlacement, note, dropLabel, compactAt, }: FileDropzoneProps): import("react").JSX.Element;
export default FileDropzone;
