import { Fragment, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  IconAlignCenter, IconAlignJustified, IconAlignLeft, IconAlignRight, IconBold, IconItalic, IconUnderline,
} from "@tabler/icons-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/pui/toggle-group/toggle-group";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import styles from "./toggle-group-demo.module.css";

// The Toggle group preview on uiarc.dev: a text style group (multiple) and an alignment group (single) that format the page below.
const TEXT = "Our spring release is about the details people touch every day: faster search, calmer notifications, and a sidebar that remembers where you left off. Every change was tested with the teams who asked for it.";
const WORDS = TEXT.split(" ");

type Align = "left" | "center" | "right" | "justify";

/** Formatting marks and alignment applied live: words glide to their new places and the underline wipes in word by word. */
export function ToggleGroupDemo() {
  const [marks, setMarks] = useState<string[]>(["bold"]);
  const [align, setAlign] = useState<Align>("left");
  const reduced = useReducedMotion() ?? false;
  const text = useRef<HTMLParagraphElement>(null);
  const bold = marks.includes("bold");
  const italic = marks.includes("italic");
  const underline = marks.includes("underline");

  // Each word's underline reaches across the space after it, so a line reads as one stroke. The space is measured on the
  // layout box (one pixel extra so the strokes meet) and is zero at the end of a line.
  useLayoutEffect(() => {
    const node = text.current;
    if (!node) return;
    const measure = () => {
      const words = Array.from(node.querySelectorAll<HTMLElement>("[data-word]"));
      words.forEach((word, index) => {
        const next = words[index + 1];
        const gap = next && next.offsetTop === word.offsetTop ? next.offsetLeft - word.offsetLeft - word.offsetWidth + 1 : 0;
        word.style.setProperty("--gap", `${gap}px`);
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    void document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [bold, italic, align]);

  return (
    <div className={styles.demo}>
      <div className={styles.toolbar}>
        <ToggleGroup type="multiple" label="Text style" value={marks} onValueChange={setMarks}>
          <ToggleGroupItem value="bold" label="Bold"><IconBold aria-hidden="true" /></ToggleGroupItem>
          <ToggleGroupItem value="italic" label="Italic"><IconItalic aria-hidden="true" /></ToggleGroupItem>
          <ToggleGroupItem value="underline" label="Underline"><IconUnderline aria-hidden="true" /></ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup label="Alignment" value={align} onValueChange={value => setAlign(value as Align)}>
          <ToggleGroupItem value="left" label="Align left"><IconAlignLeft aria-hidden="true" /></ToggleGroupItem>
          <ToggleGroupItem value="center" label="Align center"><IconAlignCenter aria-hidden="true" /></ToggleGroupItem>
          <ToggleGroupItem value="right" label="Align right"><IconAlignRight aria-hidden="true" /></ToggleGroupItem>
          <ToggleGroupItem value="justify" label="Justify"><IconAlignJustified aria-hidden="true" /></ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div className={styles.page}>
        <p ref={text} className={styles.text} style={{ textAlign: align }} data-bold={bold || undefined} data-italic={italic || undefined} data-underline={underline || undefined}>
          {WORDS.map((word, index) => (
            <Fragment key={index}>
              {index > 0 ? " " : null}
              <motion.span data-word="" className={styles.word} style={{ "--i": index } as CSSProperties} layout="position" transition={reduced ? { duration: 0 } : motionTokens.spring.morph}>{word}</motion.span>
            </Fragment>
          ))}
        </p>
      </div>
    </div>
  );
}
