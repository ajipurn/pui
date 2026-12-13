import { isComposing } from "@ui-sdk/core";
import { ArrowUp, FileText, Paperclip, Square, X } from "lucide-react";
import { memo, useRef, useState, type KeyboardEvent, type Ref } from "react";
import { Swap } from "../../lib/swap";
import { Action, Fold, cx } from "./parts";
import type { ChatAttachment } from "./types";
import s from "./ai-chat.module.css";

interface AutoFieldProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  fieldRef?: Ref<HTMLTextAreaElement>;
  className?: string;
}

/** A textarea that grows with its text: a hidden copy of the text in the same grid cell sets the height. */
export function AutoField({ value, onChange, label, placeholder, onKeyDown, fieldRef, className }: AutoFieldProps) {
  return (
    <div className={cx(s.field, className)} data-value={value}>
      <textarea
        ref={fieldRef}
        rows={1}
        aria-label={label}
        placeholder={placeholder}
        value={value}
        className={s.input}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={onKeyDown}
      />
    </div>
  );
}

/** Enter sends, Shift+Enter breaks the line, and an input method's Enter picks its candidate. */
export const sendsOnEnter = (event: KeyboardEvent) => event.key === "Enter" && !event.shiftKey && !isComposing(event);

export function formatSize(bytes: number | undefined) {
  if (bytes == null) return undefined;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AttachmentChip({ file, onRemove }: { file: ChatAttachment; onRemove?: () => void }) {
  const size = formatSize(file.size);
  return (
    <span className={s.attachment}>
      <FileText size={14} strokeWidth={1.8} aria-hidden className={s.attachmentIcon} />
      <span className={s.attachmentName}>{file.name}</span>
      {size && <span className={s.attachmentSize}>{size}</span>}
      {onRemove && (
        <button type="button" className={s.attachmentRemove} aria-label={`Remove ${file.name}`} onClick={onRemove}>
          <X size={13} strokeWidth={2} aria-hidden />
        </button>
      )}
    </span>
  );
}

export interface ComposerProps {
  placeholder: string;
  /** A reply is on its way: the send button stops it. */
  busy: boolean;
  onSend: (text: string, attachments: ChatAttachment[]) => void;
  onStop: () => void;
  fieldRef?: Ref<HTMLTextAreaElement>;
}

export const Composer = memo(function Composer({ placeholder, busy, onSend, onStop, fieldRef }: ComposerProps) {
  const [text, setText] = useState("");
  const [files, setFiles] = useState<ChatAttachment[]>([]);
  const picker = useRef<HTMLInputElement>(null);
  const ready = Boolean(text.trim() || files.length);

  const submit = () => {
    if (!ready) return;
    onSend(text.trim(), files);
    setText("");
    setFiles([]);
  };

  return (
    <form
      className={s.composer}
      onSubmit={(event) => {
        event.preventDefault();
        if (busy && !ready) onStop();
        else submit();
      }}
    >
      <Fold open={files.length > 0}>
        <ul className={s.attachments} aria-label="Attachments">
          {files.map((file, i) => (
            <li key={`${file.name}-${i}`}>
              <AttachmentChip file={file} onRemove={() => setFiles((list) => list.filter((_, j) => j !== i))} />
            </li>
          ))}
        </ul>
      </Fold>
      <div className={s.composerRow}>
        <Action label="Attach files" className={s.roundButton} onClick={() => picker.current?.click()}>
          <Paperclip size={18} strokeWidth={1.8} aria-hidden />
        </Action>
        <input
          ref={picker}
          type="file"
          multiple
          hidden
          onChange={(event) => {
            const picked = [...(event.target.files ?? [])].map((file) => ({ name: file.name, size: file.size, type: file.type || undefined }));
            setFiles((list) => [...list, ...picked]);
            event.target.value = "";
          }}
        />
        <AutoField
          value={text}
          onChange={setText}
          label="Message"
          placeholder={placeholder}
          fieldRef={fieldRef}
          className={s.composerField}
          onKeyDown={(event) => {
            if (event.key === "Escape" && busy) {
              event.preventDefault();
              onStop();
            } else if (sendsOnEnter(event)) {
              event.preventDefault();
              submit();
            }
          }}
        />
        <button
          type={busy ? "button" : "submit"}
          className={s.send}
          data-state={busy ? "stop" : ready ? "ready" : "idle"}
          aria-label={busy ? "Stop reply" : "Send message"}
          disabled={!busy && !ready}
          onClick={busy ? onStop : undefined}
        >
          <Swap swapKey={busy ? "stop" : "send"} className={s.glyph} itemClassName={s.glyphItem}>
            {busy ? <Square size={13} fill="currentColor" strokeWidth={0} aria-hidden /> : <ArrowUp size={18} strokeWidth={2} aria-hidden />}
          </Swap>
        </button>
      </div>
    </form>
  );
});
