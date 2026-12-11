import { useEffect, useState } from "react";
import { Button } from "@/components/pui/button/button";
import { GhostMascot, type GhostStatus, type GhostTone } from "@/components/pui/ghost-mascot/ghost-mascot";
import { useReducedMotion } from "@/components/pui/lib/use-reduced-motion";
import { SegmentedControl } from "@/components/pui/segmented-control/segmented-control";
import { TextShimmer } from "./ghost-mascot-text-shimmer";
import styles from "./ghost-mascot-demo.module.css";

const STATES: { value: GhostStatus; label: string }[] = [
  { value: "idle", label: "Idle" },
  { value: "listening", label: "Listening" },
  { value: "thinking", label: "Thinking" },
  { value: "writing", label: "Writing" },
  { value: "done", label: "Done" },
  { value: "error", label: "Error" },
];

/** Busy captions shimmer. */
const CAPTIONS: Record<GhostStatus, { text: string; busy: boolean }> = {
  idle: { text: "Ready when you are", busy: false },
  listening: { text: "Listening", busy: true },
  thinking: { text: "Thinking", busy: true },
  writing: { text: "Writing a reply", busy: true },
  done: { text: "Reply ready, 186 words", busy: false },
  error: { text: "Could not finish the reply", busy: false },
};

const SIZES: readonly { size: number; tone?: GhostTone; label: string; wide?: boolean }[] = [
  { size: 24, label: "24" },
  { size: 40, label: "40" },
  { size: 64, label: "64" },
  { size: 64, tone: "sheet", label: "Sheet" },
  { size: 64, tone: "ink", label: "Ink", wide: true },
];

/**
 * The docs preview at its own width: a large ghost playing through every state, its caption, the sizes and
 * tones it comes in, and controls to pick a state or pause the loop.
 */
export function GhostMascotDemo() {
  const reduced = useReducedMotion();
  const [status, setStatus] = useState<GhostStatus>("idle");
  const [playing, setPlaying] = useState(true);

  return (
    <div className={styles.demo}>
      <div className={styles.card}>
        <div className={styles.stage}>
          <GhostMascot size={152} name="Atlas" announce status={playing ? undefined : status} onStatusChange={setStatus} />
        </div>
        <Caption status={status} reduced={reduced} />
        <ul className={styles.sizes} aria-label="Sizes and tones">
          {SIZES.map((s) => (
            <li key={s.label} className={s.wide ? `${styles.size} ${styles.wideOnly}` : styles.size}>
              <span className={styles.slot}>
                <GhostMascot size={s.size} tone={s.tone} name="Atlas" status={status} />
              </span>
              <span className={styles.sizeLabel}>{s.label}</span>
            </li>
          ))}
        </ul>
        <div className={styles.controls}>
          <SegmentedControl
            label="Ghost state"
            className={styles.states}
            options={STATES}
            value={status}
            onValueChange={(value) => {
              setStatus(value as GhostStatus);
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

/** The caption fades out in 100ms, then the next one rises in. */
function Caption({ status, reduced }: { status: GhostStatus; reduced: boolean }) {
  const [shown, setShown] = useState(status);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (status === shown) return setLeaving(false);
    if (reduced) return setShown(status);
    setLeaving(true);
    const timer = setTimeout(() => {
      setShown(status);
      setLeaving(false);
    }, 100);
    return () => clearTimeout(timer);
  }, [status, shown, reduced]);
  const { text, busy } = CAPTIONS[shown];
  return (
    <div className={styles.caption}>
      <span key={shown} className={styles.captionText} data-leaving={leaving || undefined}>
        {busy ? <TextShimmer>{text}</TextShimmer> : text}
      </span>
    </div>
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
