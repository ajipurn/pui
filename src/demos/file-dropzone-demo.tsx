import { FileDropzone, type FileDropzoneItem, type FileDropzoneUpload } from "@/components/pui/file-dropzone/file-dropzone";
import loungeChair from "./folder-stack-photos/lounge-chair.svg";
import s from "./control-demo.module.css";

const MB = 1024 ** 2;

/** Two finished uploads, one with a photo, and a video that failed. */
const launchAssets: FileDropzoneItem[] = [
  { id: "lounge-chair-hero", name: "lounge-chair-hero.jpg", size: 1.8 * MB, status: "uploaded", preview: loungeChair },
  { id: "brand-guidelines", name: "brand-guidelines.pdf", size: 2.4 * MB, status: "uploaded" },
  { id: "launch-video", name: "launch-video.mov", size: 8.6 * MB, status: "failed", error: "Connection lost" },
];

/** A pretend upload: uneven steps every 130 to 350ms, slower for larger files. Removing the row stops it. */
const pretendUpload: FileDropzoneUpload = (item, { onProgress, signal }) => new Promise((resolve, reject) => {
  const pace = Math.min(1, Math.max(0.6, MB / (0.6 * item.size)));
  let progress = 0;
  const step = () => {
    progress += (7.5 + Math.random() * 25.5) * pace;
    if (progress >= 100) return resolve();
    onProgress(progress);
    timer = window.setTimeout(step, 130 + Math.random() * 220);
  };
  let timer = window.setTimeout(step, 220);
  signal.addEventListener("abort", () => { window.clearTimeout(timer); reject(signal.reason); }, { once: true });
});

export function FileDropzoneDemo() {
  return (
    <div className={s.actions}>
      <FileDropzone label="Add launch assets" description="Drop, paste, or choose files from your device"
        note="PDF, images, or video up to 10 MB." accept="image/*,video/*,.pdf" maxFiles={6} maxSize={10 * MB}
        compactAt={5} defaultItems={launchAssets} onUpload={pretendUpload} />
    </div>
  );
}
