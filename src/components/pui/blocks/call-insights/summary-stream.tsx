import { useEffect, useMemo, useState } from "react";
import styles from "./call-insights.module.css";

type Phase = "waiting" | "thinking" | "streaming" | "done";

const THINK_MS = 700;
const CHUNK_MS = 35;
/** Words per streamed chunk, cycled: three to eight, uneven like a model's output. */
const CHUNK_WORDS = [4, 6, 3, 7, 5, 8, 4, 6];

function chunk(text: string) {
  const words = text.match(/\S+\s*/g) ?? [];
  const out: string[] = [];
  for (let i = 0, k = 0; i < words.length; k++) {
    const n = CHUNK_WORDS[k % CHUNK_WORDS.length];
    out.push(words.slice(i, i + n).join(""));
    i += n;
  }
  return out;
}

interface SummaryStreamProps {
  text: string;
  /** Muted label shown before the text arrives. */
  label: string;
  /** Starts the stream; it runs once. */
  start: boolean;
  /** Shows the whole text at once, with no thinking label or stream. */
  instant: boolean;
}

/**
 * The AI summary: a muted thinking label, then the text streams in chunks over a hidden copy of the full
 * text that reserves its height, so the card never grows.
 */
export function SummaryStream({ text, label, start, instant }: SummaryStreamProps) {
  const chunks = useMemo(() => chunk(text), [text]);
  const [phase, setPhase] = useState<Phase>(instant || !text ? "done" : "waiting");
  const [shown, setShown] = useState(instant ? chunks.length : 0);

  useEffect(() => {
    if (instant || !text) {
      setPhase("done");
      setShown(chunks.length);
    }
  }, [instant, text, chunks.length]);

  useEffect(() => {
    if (phase === "waiting" && start) setPhase("thinking");
    if (phase === "thinking") {
      const id = setTimeout(() => setPhase("streaming"), THINK_MS);
      return () => clearTimeout(id);
    }
    if (phase === "streaming") {
      const id = setInterval(() => setShown((n) => n + 1), CHUNK_MS);
      return () => clearInterval(id);
    }
  }, [phase, start]);

  useEffect(() => {
    if (phase === "streaming" && shown >= chunks.length) setPhase("done");
  }, [phase, shown, chunks.length]);

  if (!text) {
    return (
      <div className={styles.summary}>
        <p className={styles.summaryEmpty}>No summary for this call yet.</p>
      </div>
    );
  }

  const done = phase === "done";
  return (
    <div className={styles.summary} aria-busy={!done}>
      <p className={styles.summaryGhost} aria-hidden="true">
        {text}
      </p>
      <p className={styles.summaryText} aria-hidden={!done}>
        {chunks.slice(0, shown).map((c, i) => (
          <span key={i} className={styles.chunk}>
            {c}
          </span>
        ))}
      </p>
      <span className={styles.thinking} aria-hidden="true" data-on={phase === "waiting" || phase === "thinking" || undefined}>
        {label}
      </span>
    </div>
  );
}
