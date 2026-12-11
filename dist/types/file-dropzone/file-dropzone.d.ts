import type { ReactNode } from "react";
import type { ButtonProps } from "../button/button";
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
type FileDropzoneSharedProps = {
    accept?: string;
    multiple?: boolean;
    label?: string;
    description?: string;
    /** Files above this many bytes fail with a size reason and never upload (in the simple mode they are refused on the error line). */
    maxSize?: number;
    /** Replaces the small line under the description. */
    note?: string;
    /** Label while files hover over the target. */
    dropLabel?: string;
};
/** Arc's dropzone: it keeps its own file list and uploads each file through onUpload. */
export type FileDropzoneListProps = FileDropzoneSharedProps & {
    maxFiles?: number;
    onFilesChange?: (files: File[]) => void;
    /** Rows present at mount, such as files uploaded earlier. They render in place without an entrance. */
    defaultItems?: FileDropzoneItem[];
    /** Uploads each added file. Without it the list shows plain selections. */
    onUpload?: FileDropzoneUpload;
    /** Render the file list under the drop target or inside its edge. */
    listPlacement?: "below" | "inside";
    /** Once the list holds this many files, the prompt folds to a slim bar so the list has room. A file dragged over brings the icon back. */
    compactAt?: number;
    onFiles?: never;
    children?: never;
};
export type FileDropzoneSimpleProps = FileDropzoneSharedProps & {
    /** Gets the files of one drop, pick or paste that pass accept and maxSize. Refused files show the error line instead. */
    onFiles: (files: File[]) => void;
    /** pui: wrap the app's own content (a composer, a table) instead of the prompt. Nothing shows at rest; a file held over it lights the edge, and label names the region. */
    children?: ReactNode;
    maxFiles?: never;
    onFilesChange?: never;
    defaultItems?: never;
    onUpload?: never;
    listPlacement?: never;
    compactAt?: never;
};
export type FileDropzoneProps = FileDropzoneListProps | FileDropzoneSimpleProps;
export declare function formatFileSize(bytes: number): string;
export declare function FileDropzone({ accept, multiple, maxFiles, onFilesChange, label, description, defaultItems, onUpload, maxSize, listPlacement, note, dropLabel, compactAt, onFiles, children, }: FileDropzoneProps): import("react").JSX.Element;
export type FileButtonProps = Omit<ButtonProps, "type"> & {
    /** File types the picker offers, as in the input's accept attribute: MIME types, wildcards such as image/*, or extensions. */
    accept?: string;
    multiple?: boolean;
    /** Gets the picked files. The picker filters by accept; nothing else is checked here. */
    onFiles: (files: File[]) => void;
};
export declare const FileButton: import("react").ForwardRefExoticComponent<Omit<ButtonProps, "type"> & {
    /** File types the picker offers, as in the input's accept attribute: MIME types, wildcards such as image/*, or extensions. */
    accept?: string;
    multiple?: boolean;
    /** Gets the picked files. The picker filters by accept; nothing else is checked here. */
    onFiles: (files: File[]) => void;
} & import("react").RefAttributes<HTMLButtonElement>>;
export default FileDropzone;
