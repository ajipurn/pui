import { FileDropzone } from "@/components/pui/file-dropzone/file-dropzone";
import s from "./control-demo.module.css";

export function FileDropzoneDemo() {
  return (
    <div className={s.actions}>
      <FileDropzone label="Attach project files" description="Drop files here or browse this device"
        note="PDF, TXT or PNG · 5 MB per file · Preview only" accept=".pdf,.txt,.png" maxSize={5 * 1024 ** 2}
        maxFiles={4} listPlacement="inside" />
    </div>
  );
}
