import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AiMascot, type MascotStatus } from "./ai-mascot";
import { Spring, Ticker, useReducedMotion } from "./motion";
import { SegmentedControl, type SegmentedOption } from "./segmented-control";
import { TextShimmer } from "./text-shimmer";
import styles from "./showcase.module.css";

const STATES: readonly SegmentedOption<MascotStatus>[] = [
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
 * The docs preview: a large mascot playing through every state, the same mascot inline at 24px beside a
 * status line, and controls to pick a state or pause the loop.
 */
export function AiMascotShowcase() {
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

  const caption = (s: MascotStatus) => (CAPTIONS[s].busy ? <TextShimmer>{CAPTIONS[s].text}</TextShimmer> : CAPTIONS[s].text);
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
