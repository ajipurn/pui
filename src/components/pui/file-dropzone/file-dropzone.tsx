"use client";

import { motion } from "motion/react";
import { motionTokens } from "../lib/motion-tokens";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { forwardRef, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Check, FileText, RotateCcw, Upload, X } from "lucide-react";
import { Button, IconButton, type ButtonProps } from "../button/button";
import { Progress } from "../progress/progress";
import "../lib/pui-foundation.css";
import s from "./file-dropzone.module.css";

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
export type FileDropzoneUpload = (
  item: FileDropzoneItem,
  options: { signal: AbortSignal; onProgress: (percent: number) => void },
) => Promise<void>;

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

export const FileButton = forwardRef<HTMLButtonElement, FileButtonProps>(function FileButton(
  { accept, multiple, onFiles, onClick, ...button }, ref,
) {
  const picker = useRef<HTMLInputElement>(null);
  return (
    <>
      <Button {...button} ref={ref} type="button" onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) picker.current?.click();
      }} />
      <input hidden type="file" ref={picker} accept={accept} multiple={multiple}
        disabled={button.disabled || button.loading} onChange={(event) => {
          const selected = Array.from(event.currentTarget.files ?? []);
          event.currentTarget.value = "";
          if (selected.length) onFiles(selected);
        }} />
    </>
  );
});

export function formatFileSize(bytes: number) {
  const value = Number.isFinite(bytes) && bytes > 0 ? bytes : 0;
  const units = ["B", "KB", "MB", "GB", "TB"];
  const power = Math.min(units.length - 1, Math.max(0, Math.floor(Math.log2(value) / 10)));
  return Number((value / 1024 ** power).toFixed(1)) + " " + units[power];
}

function matches(file: File, accept?: string) {
  const types = accept?.toLowerCase().split(",").map((type) => type.trim()).filter(Boolean);
  if (!types?.length) return true;
  return types.some((type) => {
    if (type === "*" || type === "*/*") return true;
    if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
    if (type.endsWith("/*")) return file.type.startsWith(type.slice(0, -1));
    return file.type === type;
  });
}

function Thumbnail({ item }: { item: FileDropzoneItem }) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    if (item.preview || !item.file?.type.startsWith("image/") || !URL.createObjectURL) return;
    const local = URL.createObjectURL(item.file);
    setUrl(local);
    return () => URL.revokeObjectURL(local);
  }, [item.file, item.preview]);
  const src = item.preview || url;
  return src ? <img className={s.preview} alt="" src={src} /> : <FileText size="1.2em" aria-hidden />;
}

export function FileDropzone({
  label = "Add files", description = "Drop files here or choose from your device",
  multiple = true, accept, maxSize, note, dropLabel, children, className, onFiles,
  maxFiles, onFilesChange, onUpload, defaultItems = [], listPlacement = "below", compactAt = 3,
}: FileDropzoneProps) {
  const id = useId();
  const sequence = useRef(0);
  const [rows, setRows] = useState(defaultItems);
  const jobs = useRef(new Map<string, AbortController>());
  const zone = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const region = children != null;

  useEffect(() => {
    const active = jobs.current;
    return () => {
      active.forEach((job) => job.abort());
      active.clear();
    };
  }, []);

  async function upload(item: FileDropzoneItem) {
    if (!onUpload || jobs.current.has(item.id)) return;
    const job = new AbortController();
    jobs.current.set(item.id, job);
    function patch(update: Partial<FileDropzoneItem>) {
      if (job.signal.aborted || jobs.current.get(item.id) !== job) return;
      setRows((current) => current.map((row) => row.id === item.id ? { ...row, ...update } : row));
    }
    patch({ status: "uploading", progress: 0, error: undefined });
    try {
      await onUpload(item, { signal: job.signal, onProgress: (progress) => patch({ progress }) });
      patch({ status: "uploaded", progress: 100 });
    } catch (failure) {
      patch({ status: "failed", error: failure instanceof Error ? failure.message : "Upload failed" });
    } finally {
      jobs.current.delete(item.id);
    }
  }

  function change(next: FileDropzoneItem[]) {
    setRows(next);
    onFilesChange?.(next.flatMap((entry) => entry.file ? [entry.file] : []));
  }
  function add(files: File[]) {
    const accepted: File[] = [];
    let refusal = "";
    for (const file of files) {
      if (!matches(file, accept)) refusal ||= file.name + " is not an accepted file type.";
      else if (maxSize != null && file.size > maxSize) refusal ||= file.name + " is larger than " + formatFileSize(maxSize) + ".";
      else if (!multiple && accepted.length) refusal ||= "You can add one file at a time.";
      else if (maxFiles != null && rows.length + accepted.length >= maxFiles) refusal ||= "File limit reached.";
      else accepted.push(file);
    }
    setError(refusal);
    setNotice(accepted.length ? accepted.length + (accepted.length === 1 ? " file added." : " files added.") : "");
    if (!accepted.length) return;
    if (onFiles) return onFiles(accepted);
    const additions = accepted.map((file) => ({
      file, name: file.name, size: file.size, id: id + "-" + sequence.current++,
    }));
    change([...rows, ...additions]);
    if (onUpload) additions.forEach(upload);
  }

  useEffect(() => {
    const parent = zone.current;
    if (!parent) return;
    function paste(event: ClipboardEvent) {
      if (!parent || event.defaultPrevented || !event.clipboardData?.files.length) return;
      if (event.target instanceof Element && event.target.closest('input,textarea,[contenteditable="true"]')) return;
      const focused = parent.contains(document.activeElement);
      if (!focused && (!parent.matches(":hover") || document.activeElement?.closest('[data-slot="dropzone"]'))) return;
      event.preventDefault();
      add(Array.from(event.clipboardData.files));
    }
    document.addEventListener("paste", paste);
    return () => document.removeEventListener("paste", paste);
  });

  const reduced = useReducedMotion();
  const list = rows.length > 0 && !onFiles && (
    <ul className={s.files} data-slot="files">
      {rows.map((row, index) => (
        <motion.li layout={reduced ? false : "position"} layoutDependency={index}
          transition={motionTokens.spring.morph} key={row.id} className={s.file} data-state={row.status}>
          <Thumbnail item={row} />
          <div className={s.info}>
            <span>{row.name}</span>
            {row.error ? <span className={s.error} role="alert">{row.error}</span> :
              <span className={s.detail}>{formatFileSize(row.size)}{row.status === "uploaded" && " · Uploaded"}</span>}
            {row.status === "uploading" && <Progress aria-label={"Uploading " + row.name} value={row.progress ?? null} />}
          </div>
          {row.status === "uploaded" && <Check aria-hidden size="1.1em" />}
          {row.status === "failed" && row.retryable !== false && onUpload && (
            <IconButton variant="ghost" size="sm" aria-label={"Retry " + row.name} onClick={() => upload(row)}>
              <RotateCcw size="1em" aria-hidden />
            </IconButton>
          )}
          <IconButton variant="ghost" size="sm" aria-label={"Remove " + row.name} onClick={() => {
            jobs.current.get(row.id)?.abort();
            change(rows.filter((other) => other.id !== row.id));
            setError("");
            setNotice("Removed " + row.name);
          }}>
            <X size="1.1em" aria-hidden />
          </IconButton>
        </motion.li>
      ))}
    </ul>
  );
  const help = note ?? (accept && "Accepted: " + accept);
  return (
    <div ref={zone} role="group" aria-label={label} data-slot="dropzone" data-region={region || undefined}
      className={[s.zone, className].filter(Boolean).join(" ")} data-dragging={dragging || undefined}
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
        setDragging(true);
      }}
      onDragLeave={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDragging(false);
      }}
      onDrop={(event) => {
        setDragging(false);
        if (!event.dataTransfer.files.length || event.defaultPrevented) return;
        event.preventDefault();
        add(Array.from(event.dataTransfer.files));
      }}>
      {region ? children : (
        <div className={s.target}>
          <FileButton variant="ghost" accept={accept} multiple={multiple} onFiles={add}
            className={s.pick} data-compact={rows.length >= compactAt && !dragging || undefined}>
            <Upload size="1.3em" aria-hidden />
            <span>{dragging ? dropLabel ?? (multiple ? "Drop to add files" : "Drop to add the file") : label}</span>
            <span className={s.detail}>{description}</span>
            {help && <span className={s.detail}>{help}</span>}
          </FileButton>
          {listPlacement === "inside" && list}
        </div>
      )}
      {error && <div className={s.error} role="alert">{error}</div>}
      {listPlacement === "below" && list}
      <span className={s.status} role="status">{notice}</span>
    </div>
  );
}
export default FileDropzone;
