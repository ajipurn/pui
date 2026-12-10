import { FileDropzone } from "@/components/pui/file-dropzone/file-dropzone";
import type { FileDropzoneItem, FileDropzoneUpload } from "@/components/pui/file-dropzone/file-dropzone";
import loungeChair from "./folder-stack-photos/lounge-chair.svg";
import styles from "./file-dropzone-demo.module.css";

const MB = 1024 * 1024;

/** The three rows the uiarc preview opens with: two finished uploads, one with a photo thumbnail, and a failed video. */
const launchAssets: FileDropzoneItem[] = [
  { id: "lounge-chair-hero", name: "lounge-chair-hero.jpg", size: 1.8 * MB, status: "uploaded", preview: loungeChair },
  { id: "brand-guidelines", name: "brand-guidelines.pdf", size: 2.4 * MB, status: "uploaded" },
  { id: "launch-video", name: "launch-video.mov", size: 8.6 * MB, status: "failed", error: "Connection lost", retryable: true },
];

/**
 * A pretend upload, timed like the uiarc preview's (measured there with Math.random pinned): the first report lands after 220ms,
 * then each step adds 7.5 to 33 points 130 to 350ms later, and 15% of steps stall a further 380ms. Files above 5/3 MB climb
 * slower, down to 0.6 of the pace from 2.8 MB. Removing the row stops the timer.
 */
const pretendUpload: FileDropzoneUpload = (item, { onProgress, signal }) => new Promise((resolve, reject) => {
  const pace = Math.min(1, Math.max(0.6, MB / (0.6 * item.size)));
  let progress = 0;
  const step = () => {
    progress += (7.5 + Math.random() * 25.5) * pace;
    if (progress >= 100) { resolve(); return; }
    onProgress(progress);
    timer = window.setTimeout(step, 130 + Math.random() * 220 + (Math.random() < 0.15 ? 380 : 0));
  };
  let timer = window.setTimeout(step, 220);
  signal.addEventListener("abort", () => { window.clearTimeout(timer); reject(signal.reason); }, { once: true });
});

/** The File dropzone preview on uiarc.dev: launch assets with earlier uploads, a 10 MB limit, and a prompt that folds at five files. */
export function FileDropzoneDemo() {
  return (
    <div className={styles.preview}>
      <div className={styles.surface}>
        <FileDropzone
          label="Add launch assets"
          description="Drop, paste, or choose files from your device"
          note="PDF, images, or video up to 10 MB."
          accept="image/*,video/*,.pdf"
          maxFiles={6}
          maxSize={10 * MB}
          compactAt={5}
          defaultItems={launchAssets}
          onUpload={pretendUpload}
        />
      </div>
      {/* uiarc's input previews keep a status line under the field; it stays empty for the dropzone but holds its 18px. */}
      <div className={styles.status} role="status" />
    </div>
  );
}
