import { useId, useLayoutEffect, useRef, useState, type DragEvent } from "react";
import { Button, IconButton } from "../../button/button";
import { ArrowRightIcon, SheetIcon, UploadIcon, XIcon } from "./icons";
import { EASE, enter, play, usePresence } from "./motion";
import { formatSize, type ParsedFile } from "./model";
import styles from "./import-wizard.module.css";

export type Upload = { kind: "empty"; error: string | null } | { kind: "reading"; name: string; size: number } | { kind: "ready"; file: ParsedFile };

/** How long the card shows its reading bar, so even an instant parse reads as a step. */
export const READ_MS = 380;
const PREVIEW_ROWS = 5;

interface UploadStepProps {
  upload: Upload;
  onFile: (file: File) => void;
  /** Loads the app's sample file; the "Use sample file" button shows only when it is given. */
  onSample?: () => void;
  onRemove: () => void;
  onNext: () => void;
}

export function UploadStep({ upload, onFile, onSample, onRemove, onNext }: UploadStepProps) {
  const inputId = `${useId()}-file`;
  const drop = useRef<HTMLLabelElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const error = useRef<HTMLParagraphElement>(null);
  const [dragging, setDragging] = useState(false);
  const empty = upload.kind === "empty";
  const showDrop = usePresence(empty, drop, { from: { opacity: 0, transform: "scale(0.98)" }, to: { opacity: 0, transform: "scale(0.98)" }, pop: true });
  const showCard = usePresence(!empty, card, { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 0, transform: "translateY(-8px)" }, pop: true });
  const message = empty ? upload.error : null;
  const showError = usePresence(message !== null, error, { from: { opacity: 0 }, to: { opacity: 0 }, duration: 200, easing: EASE });
  const lastMessage = useRef(message);
  if (message) lastMessage.current = message;
  const shownFile = useRef<{ name: string; detail: string; file: ParsedFile | null }>({ name: "", detail: "", file: null });
  if (upload.kind === "reading") shownFile.current = { name: upload.name, detail: "Reading", file: null };
  if (upload.kind === "ready") {
    const f = upload.file;
    shownFile.current = { name: f.name, detail: `${f.rows.length} rows · ${f.headers.length} columns · ${formatSize(f.size)}`, file: f };
  }

  useLayoutEffect(() => {
    play(drop.current?.querySelector(`.${styles.dropIcon}`), [{ transform: dragging ? "translateY(-4px)" : "none" }]);
    play(drop.current, [{ transform: dragging ? "scale(1.01)" : "none" }]);
  }, [dragging]);

  const onDrag = (e: DragEvent, over: boolean) => {
    e.preventDefault();
    setDragging(over);
  };

  return (
    <div className={styles.step}>
      <div className={styles.stepHead}>
        <h2>Upload a file</h2>
        <p>A CSV with a header row. Up to 5,000 rows.</p>
      </div>
      {showCard && (
        <div ref={card} className={styles.fileCard}>
          <div className={styles.fileRow}>
            <SheetIcon size={20} className={styles.fileIcon} />
            <div className={styles.fileText}>
              <span>{shownFile.current.name}</span>
              <small>{shownFile.current.detail}</small>
            </div>
            <IconButton variant="ghost" size="sm" aria-label="Remove file" onClick={onRemove}>
              <XIcon />
            </IconButton>
          </div>
          {upload.kind === "reading" && <ReadingBar />}
          {shownFile.current.file && <Preview file={shownFile.current.file} />}
        </div>
      )}
      {showDrop && (
        <label
          ref={drop}
          htmlFor={inputId}
          className={styles.drop}
          data-dragging={dragging || undefined}
          onDragEnter={(e) => onDrag(e, true)}
          onDragOver={(e) => onDrag(e, true)}
          onDragLeave={(e) => onDrag(e, false)}
          onDrop={(e) => {
            onDrag(e, false);
            const file = e.dataTransfer.files[0];
            if (file) onFile(file);
          }}
        >
          <span className={styles.dropIcon}>
            <UploadIcon />
          </span>
          <span className={styles.dropTitle}>{dragging ? "Drop to upload" : "Drop a CSV file here"}</span>
          <span className={styles.dropText}>
            or <span className={styles.link}>choose a file</span>
          </span>
          <input
            id={inputId}
            type="file"
            accept=".csv,text/csv"
            className={styles.srOnly}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) onFile(file);
            }}
          />
        </label>
      )}
      {showError && (
        <p ref={error} className={styles.error} role="alert">
          {lastMessage.current}
        </p>
      )}
      <div className={styles.foot}>
        {empty && onSample ? (
          <Button variant="secondary" size="sm" onClick={onSample}>
            <SheetIcon /> Use sample file
          </Button>
        ) : (
          <span />
        )}
        <Button variant="primary" size="sm" className={styles.next} disabled={upload.kind !== "ready"} onClick={onNext}>
          Map columns <ArrowRightIcon />
        </Button>
      </div>
    </div>
  );
}

function ReadingBar() {
  const bar = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    enter(bar.current, { transform: "scaleX(0)" }, { duration: READ_MS, easing: EASE });
  }, []);
  return (
    <div className={styles.reading} aria-hidden="true">
      <span ref={bar} />
    </div>
  );
}

/** The first rows of the file; they settle in one after another. */
function Preview({ file }: { file: ParsedFile }) {
  const wrap = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    enter(wrap.current, { opacity: 0 }, { duration: 160, easing: EASE });
    wrap.current?.querySelectorAll("tbody tr").forEach((tr, k) => enter(tr, { opacity: 0, transform: "translateY(6px)" }, { delay: 30 + k * 35 }));
  }, []);
  const rows = file.rows.slice(0, PREVIEW_ROWS);
  return (
    <div ref={wrap} className={styles.previewWrap}>
      <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="File preview">
        <table className={styles.table}>
          <thead>
            <tr>
              {file.headers.map((h, k) => (
                <th key={k} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((v, k) => (
                  <td key={k}>{v.trim() ? v : <span className={styles.empty}>Empty</span>}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.more}>
        Showing {rows.length} of {file.rows.length} rows
      </p>
    </div>
  );
}
