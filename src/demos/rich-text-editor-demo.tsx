import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconArrowBackUp, IconArrowForwardUp, IconCheck, IconCopy, IconRotate, IconX } from "@tabler/icons-react";
import { IconButton } from "@/components/pui/button/button";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import { RichTextEditor, type RichTextEditorHandle, type RichTextValue } from "@/components/pui/rich-text-editor/rich-text-editor";
import styles from "./rich-text-editor-demo.module.css";

const SAMPLE = `# Release notes

Version 2.4 ships **Thursday**. Select any text to format it, or type \`/\` on an empty line for blocks.

## What changed

- Exports stream up to _one million_ rows
- Shared views keep their filters
- Comments on [dashboards](https://example.com/changelog)

> Keep the public note under 120 words.`;

const FORMATS = [
  { id: "markdown", label: "Markdown" },
  { id: "html", label: "HTML" },
] as const;
type Format = (typeof FORMATS)[number]["id"];
type CopyState = "idle" | "done" | "failed";

const FACES: Record<CopyState, { icon: typeof IconCopy; label: string }> = {
  idle: { icon: IconCopy, label: "Copy" },
  done: { icon: IconCheck, label: "Copied" },
  failed: { icon: IconX, label: "Failed" },
};
const hidden = { opacity: 0, filter: `blur(${motionTokens.blur.subtle}px)`, y: 6 };
const fade = { duration: motionTokens.duration.fast, ease: "easeOut" } as const;

/** One block per line, so the HTML reads like the Markdown beside it. */
const prettyHtml = (html: string) => html.replace(/(<\/(?:h[1-3]|p|li|ul|ol|blockquote|pre)>|<(?:ul|ol)>|<hr>)(?!$)/g, "$1\n");
const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length;

/** The docs preview: undo, redo and reset over the editor, a live word count, and its Markdown or HTML with a copy button. */
export function RichTextEditorDemo() {
  const editor = useRef<RichTextEditorHandle>(null);
  const [value, setValue] = useState<RichTextValue | null>(null);
  const [history, setHistory] = useState({ canUndo: false, canRedo: false });
  const [format, setFormat] = useState<Format>("markdown");
  const [copy, setCopy] = useState<CopyState>("idle");
  const highlight = useId();

  useEffect(() => {
    if (copy === "idle") return;
    const id = setTimeout(() => setCopy("idle"), 1600);
    return () => clearTimeout(id);
  }, [copy]);

  const words = countWords(value?.text ?? "");
  const output = value ? (format === "markdown" ? value.markdown : prettyHtml(value.html)) : "";
  const formatLabel = FORMATS.find((f) => f.id === format)!.label;
  const face = FACES[copy];

  const reset = () => {
    editor.current?.setMarkdown(SAMPLE);
    editor.current?.focus();
  };
  // Outside a secure context there is no clipboard, which shows as a failed copy.
  const copyOutput = () => (navigator.clipboard?.writeText(output) ?? Promise.reject()).then(() => setCopy("done"), () => setCopy("failed"));

  return (
    <div className={styles.demo}>
      <div className={styles.card}>
        <header className={styles.header}>
          <div className={styles.history}>
            <IconButton variant="ghost" size="sm" className={styles.icon} aria-label="Undo" title="Undo (⌘Z)" disabled={!history.canUndo} onClick={() => editor.current?.undo()}>
              <IconArrowBackUp size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden />
            </IconButton>
            <IconButton variant="ghost" size="sm" className={styles.icon} aria-label="Redo" title="Redo (⌘⇧Z)" disabled={!history.canRedo} onClick={() => editor.current?.redo()}>
              <IconArrowForwardUp size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden />
            </IconButton>
            <IconButton variant="ghost" size="sm" className={styles.icon} aria-label="Reset sample" title="Reset sample" onClick={reset}>
              <IconRotate size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden />
            </IconButton>
          </div>
          <p className={styles.count} aria-live="polite">
            <span className={styles.number}>{words}</span> {words === 1 ? "word" : "words"}
          </p>
        </header>
        <div className={styles.body}>
          <div className={styles.writer}>
            <RichTextEditor ref={editor} aria-label="Release notes" placeholder="Write release notes" defaultMarkdown={SAMPLE} onChange={setValue} onHistoryChange={setHistory} />
          </div>
          <section className={styles.output} aria-label="Output">
            <div className={styles.outputBar}>
              <div className={styles.segments} role="radiogroup" aria-label="Output format">
                {FORMATS.map((f) => (
                  <button key={f.id} type="button" role="radio" aria-checked={format === f.id} className={styles.segment} onClick={() => setFormat(f.id)}>
                    {format === f.id && <motion.span layoutId={highlight} className={styles.segmentHighlight} transition={motionTokens.spring.morph} />}
                    <span className={styles.segmentLabel}>{f.label}</span>
                  </button>
                ))}
              </div>
              <button type="button" className={styles.copy} data-state={copy} aria-label={`Copy ${formatLabel}`} onClick={copyOutput}>
                <AnimatePresence initial={false}>
                  <motion.span key={copy} className={styles.copyFace} initial={hidden} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }} exit={{ ...hidden, transition: fade }} transition={motionTokens.spring.snappy}>
                    <face.icon size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden />
                    {face.label}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.pre key={format} className={styles.source} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade}>
                <code>{output}</code>
              </motion.pre>
            </AnimatePresence>
          </section>
        </div>
      </div>
    </div>
  );
}
