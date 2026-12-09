import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { GhostMascot, type GhostStatus, type GhostTone } from "./ghost-mascot";
import { Spring, Ticker, useReducedMotion } from "./motion";
import { SegmentedControl, type SegmentedOption } from "./segmented-control";
import { TextShimmer } from "./text-shimmer";
import styles from "./showcase.module.css";

const STATES: readonly SegmentedOption<GhostStatus>[] = [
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
 * The docs preview: a large ghost playing through every state, its caption, the sizes and tones it
 * comes in, and controls to pick a state or pause the loop.
 */
export function GhostMascotShowcase() {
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
            options={STATES}
            value={status}
            reduced={reduced}
            onValueChange={(value) => {
              setStatus(value);
              setPlaying(false);
            }}
          />
          <PlayButton playing={playing} reduced={reduced} onToggle={() => setPlaying((p) => !p)} />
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

/** Pause or resume the loop. The label crossfades while its slot springs to the new width. */
function PlayButton({ playing, reduced, onToggle }: { playing: boolean; reduced: boolean; onToggle: () => void }) {
  const label = playing ? "Pause" : "Play";
  const [previous, setPrevious] = useState<string | null>(null);
  const last = useRef(label);
  const slot = useRef<HTMLSpanElement>(null);
  const phase = useRef<HTMLSpanElement>(null);
  const motion = useRef<{ width: Spring; ticker: Ticker } | null>(null);
  motion.current ??= (() => {
    const width = new Spring(0, 17);
    const ticker = new Ticker((dt) => {
      width.step(dt);
      if (slot.current) slot.current.style.width = `${width.x}px`;
      return !width.resting;
    });
    return { width, ticker };
  })();

  useLayoutEffect(() => {
    const { width, ticker } = motion.current!;
    const target = phase.current?.offsetWidth ?? 0;
    const changed = last.current !== label;
    if (changed && !reduced) setPrevious(last.current);
    last.current = label;
    if (!changed || reduced || !slot.current?.style.width) {
      width.snap(target);
      ticker.stop();
      if (slot.current) slot.current.style.width = `${target}px`;
    } else {
      width.target = target;
      ticker.kick();
    }
  }, [label, reduced]);

  useEffect(() => {
    if (!previous) return;
    const timer = setTimeout(() => setPrevious(null), 120);
    return () => clearTimeout(timer);
  }, [previous]);

  useEffect(() => () => motion.current?.ticker.stop(), []);

  const content = (text: string) => (
    <>
      {text === "Play" ? <PlayIcon /> : <PauseIcon />}
      <span className={styles.playText}>{text}</span>
    </>
  );

  return (
    <button type="button" className={styles.button} aria-label={label} onClick={onToggle}>
      <span ref={slot} className={styles.labelSlot}>
        {previous && previous !== label && (
          <span key={`out-${previous}`} className={styles.labelPhase} data-leaving="">
            {content(previous)}
          </span>
        )}
        <span ref={phase} key={label} className={styles.labelPhase} data-entering={previous ? "" : undefined}>
          {content(label)}
        </span>
      </span>
    </button>
  );
}
