import { useEffect, useState } from "react";
import { AiMascot, type MascotStatus } from "@/components/pui/ai-mascot/ai-mascot";
import { Button } from "@/components/pui/button/button";
import { TextShimmer } from "@/components/pui/lib/text-shimmer";
import { useReducedMotion } from "@/components/pui/lib/use-reduced-motion";
import { SegmentedControl } from "@/components/pui/segmented-control/segmented-control";
import styles from "./ai-mascot-demo.module.css";

const STATES: { value: MascotStatus; label: string }[] = [
  { value: "idle", label: "Idle" },
  { value: "listening", label: "Listening" },
  { value: "thinking", label: "Thinking" },
  { value: "writing", label: "Writing" },
  { value: "done", label: "Done" },
  { value: "error", label: "Error" },
];

/** Busy captions shimmer. */
const CAPTIONS: Record<MascotStatus, { text: string; busy: boolean }> = {
  idle: { text: "Atlas is ready when you are", busy: false },
  listening: { text: "Listening", busy: true },
  thinking: { text: "Thinking", busy: true },
  writing: { text: "Writing a reply", busy: true },
  done: { text: "Reply ready, 214 words", busy: false },
  error: { text: "Could not finish the reply", busy: false },
};

/**
 * The docs preview at its own width: a large mascot playing through every state, the same mascot inline at
 * 24px beside a status line, and controls to pick a state or pause the loop.
 */
export function AiMascotDemo() {
  const reduced = useReducedMotion();
  const [status, setStatus] = useState<MascotStatus>("idle");
  const [playing, setPlaying] = useState(true);

  return (
    <div className={styles.demo}>
      <div className={styles.card}>
        <div className={styles.stage}>
          <AiMascot size={148} name="Atlas" announce status={playing ? undefined : status} onStatusChange={setStatus} />
        </div>
        <div className={styles.inline}>
          <AiMascot size={24} name="Atlas" status={status} followPointer={false} />
          <StatusLine status={status} reduced={reduced} />
        </div>
        <div className={styles.controls}>
          <SegmentedControl
            label="Mascot state"
            className={styles.states}
            options={STATES}
            value={status}
            onValueChange={(value) => {
              setStatus(value as MascotStatus);
              setPlaying(false);
            }}
          />
          <Button variant="ghost" size="sm" className={styles.play} aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying((p) => !p)}>
            {playing ? <PauseIcon /> : <PlayIcon />}
            <span className={styles.playText}>{playing ? "Pause" : "Play"}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

/**
 * The status line keeps the width of its longest caption. A new caption rises in over the old one, which
 * fades out in 100ms.
 */
function StatusLine({ status, reduced }: { status: MascotStatus; reduced: boolean }) {
  const [shown, setShown] = useState(status);
  const [leaving, setLeaving] = useState<MascotStatus | null>(null);
  if (status !== shown) {
    setLeaving(reduced ? null : shown);
    setShown(status);
  }
  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setLeaving(null), 100);
    return () => clearTimeout(timer);
  }, [leaving]);

  const caption = (s: MascotStatus) => (CAPTIONS[s].busy ? <TextShimmer display="inline" delay={0} reducedTone="muted">{CAPTIONS[s].text}</TextShimmer> : CAPTIONS[s].text);
  return (
    <span className={styles.line}>
      {STATES.map(({ value }) => (
        <span key={value} className={styles.lineSizer} aria-hidden="true">
          {CAPTIONS[value].text}
        </span>
      ))}
      {leaving && (
        <span key={`out-${leaving}`} className={styles.lineText} data-leaving="">
          {caption(leaving)}
        </span>
      )}
      <span key={shown} className={styles.lineText} data-entering={leaving ? "" : undefined}>
        {caption(shown)}
      </span>
    </span>
  );
}

const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
  </svg>
);

const PauseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="14" y="3" width="5" height="18" rx="1" />
    <rect x="5" y="3" width="5" height="18" rx="1" />
  </svg>
);
