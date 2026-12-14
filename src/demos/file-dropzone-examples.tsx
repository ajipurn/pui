import { useState } from "react";
import { IconArrowUp, IconPaperclip, IconUpload, IconX } from "@tabler/icons-react";
import { Button, IconButton } from "@/components/pui/button/button";
import { FileButton, FileDropzone, formatFileSize } from "@/components/pui/file-dropzone/file-dropzone";
import { Textarea } from "@/components/pui/textarea/textarea";
import styles from "./file-dropzone-examples.module.css";

const MB = 1024 * 1024;
const MAX_IMAGES = 4;
let nextId = 0;
const describe = (files: File[]) => files.map((file) => `${file.name} (${formatFileSize(file.size)})`).join(", ");

/** The simple mode as a prompt: each drop, pick or paste goes to onFiles, and the app keeps its own list. */
function SimplePrompt() {
  const [received, setReceived] = useState<File[]>([]);
  return (
    <div className={styles.example}>
      <p className={styles.caption}>onFiles: the target hands over each drop, pick or paste and keeps no list.</p>
      <FileDropzone
        label="Add receipts"
        description="Drop, paste, or choose files from your device"
        note="PDF or images up to 5 MB."
        accept="image/*,.pdf"
        maxSize={5 * MB}
        onFiles={setReceived}
      />
      <p className={styles.received}>{received.length ? `onFiles got ${describe(received)}` : "Nothing received yet."}</p>
    </div>
  );
}

/** The simple mode around a composer, with FileButton as its Attach action: the app shows the attachments. */
function Composer() {
  const [attached, setAttached] = useState<{ id: string; file: File }[]>([]);
  const attach = (files: File[]) =>
    setAttached((current) => [...current, ...files.map((file) => ({ id: String(nextId++), file }))].slice(0, MAX_IMAGES));
  return (
    <div className={styles.example}>
      <p className={styles.caption}>With children: a drop region around the app's own composer. Hold an image over it.</p>
      <FileDropzone onFiles={attach} accept="image/*" maxSize={5 * MB} label="Drop images to attach">
        <div className={styles.composer}>
          {attached.length > 0 && (
            <ul className={styles.attachments} aria-label="Attachments">
              {attached.map(({ id, file }) => (
                <li key={id} className={styles.attachment}>
                  <span className={styles.attachmentName} title={file.name}>{file.name}</span>
                  <IconButton size="xs" variant="ghost" aria-label={`Remove ${file.name}`} onClick={() => setAttached((current) => current.filter((item) => item.id !== id))}>
                    <IconX size={12} aria-hidden="true" />
                  </IconButton>
                </li>
              ))}
            </ul>
          )}
          <Textarea label="Message" hideLabel rows={3} placeholder="Write a message. Drop or attach images." />
          <div className={styles.toolbar}>
            <FileButton accept="image/*" multiple onFiles={attach} size="sm" variant="ghost" disabled={attached.length >= MAX_IMAGES}>
              <IconPaperclip size={16} aria-hidden="true" /> Attach
            </FileButton>
            <span className={styles.count}>{attached.length ? `${attached.length} of ${MAX_IMAGES} images` : null}</span>
            <Button size="sm">
              <IconArrowUp size={16} aria-hidden="true" /> Send
            </Button>
          </div>
        </div>
      </FileDropzone>
    </div>
  );
}

/** FileButton at every Button size: it opens the picker and hands the chosen files to onFiles. */
function FileButtons() {
  const [picked, setPicked] = useState<File[]>([]);
  return (
    <div className={styles.example}>
      <p className={styles.caption}>FileButton: the Button look and sizes, opening the file picker.</p>
      <div className={styles.buttons}>
        <FileButton onFiles={setPicked} size="xs" variant="secondary">
          Choose file
        </FileButton>
        <FileButton onFiles={setPicked} size="sm" variant="ghost" accept="image/*" multiple>
          <IconPaperclip size={16} aria-hidden="true" /> Attach images
        </FileButton>
        <FileButton onFiles={setPicked} variant="secondary" accept="audio/*,video/*" multiple>
          Upload audio
        </FileButton>
        <FileButton onFiles={setPicked} size="lg" multiple>
          <IconUpload size={16} aria-hidden="true" /> Upload files
        </FileButton>
      </div>
      <p className={styles.received}>{picked.length ? `onFiles got ${describe(picked)}` : "Nothing picked yet."}</p>
    </div>
  );
}

export function Examples() {
  return (
    <div className={styles.examples}>
      <SimplePrompt />
      <Composer />
      <FileButtons />
    </div>
  );
}
