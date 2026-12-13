import { type ReactNode } from "react";
import { type ButtonProps } from "../button/button";
import "../lib/pui-foundation.css";
export type FileDropzoneStatus = "uploading" | "uploaded" | "failed";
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
export type FileDropzoneUpload = (item: FileDropzoneItem, options: {
    signal: AbortSignal;
    onProgress: (percent: number) => void;
}) => Promise<void>;
type ZoneOptions = {
    accept?: string;
    multiple?: boolean;
    label?: string;
    description?: string;
    maxSize?: number;
    note?: string;
    dropLabel?: string;
    className?: string;
};
export type FileDropzoneListProps = ZoneOptions & {
    onFiles?: never;
    children?: never;
    defaultItems?: FileDropzoneItem[];
    maxFiles?: number;
    onFilesChange?: (files: File[]) => void;
    onUpload?: FileDropzoneUpload;
    listPlacement?: "below" | "inside";
    compactAt?: number;
};
export type FileDropzoneSimpleProps = ZoneOptions & {
    onFiles: (files: File[]) => void;
    children?: ReactNode;
    defaultItems?: never;
    maxFiles?: never;
    onFilesChange?: never;
    onUpload?: never;
    listPlacement?: never;
    compactAt?: never;
};
export type FileDropzoneProps = FileDropzoneListProps | FileDropzoneSimpleProps;
export type FileButtonProps = Omit<ButtonProps, "type"> & {
    accept?: string;
    multiple?: boolean;
    onFiles: (files: File[]) => void;
};
export declare const FileButton: import("react").ForwardRefExoticComponent<Omit<ButtonProps, "type"> & {
    accept?: string;
    multiple?: boolean;
    onFiles: (files: File[]) => void;
} & import("react").RefAttributes<HTMLButtonElement>>;
export declare function formatFileSize(bytes: number): string;
export declare function FileDropzone({ label, description, multiple, accept, maxSize, note, dropLabel, children, className, onFiles, maxFiles, onFilesChange, onUpload, defaultItems, listPlacement, compactAt, }: FileDropzoneProps): import("react").JSX.Element;
export default FileDropzone;
