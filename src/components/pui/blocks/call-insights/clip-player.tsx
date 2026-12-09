import { useCallback, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import styles from "./call-insights.module.css";
import { SAMPLE_PEAKS } from "./call-data";
import { CircleAlertIcon, PauseIcon, PlayIcon, RotateCcwIcon, Spinner } from "./icons";
import type { CallMoment } from "./types";

export type PlayerStatus = "idle" | "loading" | "playing" | "paused" | "error";

const BARS = 52;
/** How long a finished clip rests on its last frame before it rewinds (and the tour moves on). */
const END_HOLD_MS = 500;
const SIMULATED_LOAD_MS = 280;
const KEY_END_GAP = 0.01;

/** 0:07 for clip positions. */
export const clipTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** 06:41 for call positions, 1:02:03 past an hour. */
export function callTime(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(Math.floor(s % 60)).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${String(m).padStart(2, "0")}:${sec}`;
}

/** 52 bar heights (percent) per moment: the traced sample peaks, or a seeded speech-like shape. */
function peaksFor(moment: CallMoment) {
  const sample = SAMPLE_PEAKS.get(moment);
  if (sample) return sample;
  let seed = 2166136261;
  for (const c of `${moment.id}:${moment.quote}`) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619);
  const rand = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const phase = rand() * 6;
  return Array.from({ length: BARS }, (_, i) => {
    const t = i / (BARS - 1);
    const envelope = Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 0.6 * (0.7 + 0.3 * Math.sin(t * 9 + phase));
    return Math.round(Math.max(22, Math.min(100, 100 * envelope * (0.4 + 0.6 * rand()))) * 10) / 10;
  });
}

function simulateLoad(signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const id = setTimeout(resolve, SIMULATED_LOAD_MS);
    signal.addEventListener("abort", () => {
      clearTimeout(id);
      reject(signal.reason);
    });
  });
}

interface PlayerOptions {
  moment: CallMoment;
  speakerName: string;
  loadClip?: (moment: CallMoment, signal: AbortSignal) => Promise<void>;
  announce: (text: string) => void;
  /** Playback time only advances while the card is on screen. */
  running: boolean;
  /** Called once a finished clip has rested and rewound. */
  onEnded: () => void;
}

export type ClipPlayerHandle = ReturnType<typeof useClipPlayer>;

/**
 * Playback for the selected moment's clip. The position lives in a ref and is written to the
 * waveform's --p each frame; React re-renders only when the whole second changes.
 */
export function useClipPlayer(options: PlayerOptions) {
  const { moment } = options;
  const opts = useRef(options);
  opts.current = options;
  const [status, setStatusState] = useState<PlayerStatus>("idle");
  const [second, setSecond] = useState(0);
  const waveRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<PlayerStatus>("idle");
  const pos = useRef(0);
  const loaded = useRef(false);
  const abort = useRef<AbortController | null>(null);
  const raf = useRef(0);
  const endTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const setStatus = (s: PlayerStatus) => {
    statusRef.current = s;
    setStatusState(s);
  };

  const write = useCallback(() => {
    const clip = opts.current.moment.clip;
    waveRef.current?.style.setProperty("--p", String(clip ? pos.current / clip : 0));
    setSecond(Math.floor(pos.current + 1e-6));
  }, []);

  const halt = () => {
    cancelAnimationFrame(raf.current);
    abort.current?.abort();
    abort.current = null;
  };

  // A new moment (by id, so a re-created moments array keeps playing) starts from a clean, unloaded clip.
  useLayoutEffect(() => {
    pos.current = 0;
    loaded.current = false;
    setStatus("idle");
    write();
    return () => {
      halt();
      clearTimeout(endTimer.current);
    };
  }, [moment.id, write]);

  const loop = () => {
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      if (opts.current.running) pos.current += dt;
      const clip = opts.current.moment.clip;
      if (pos.current >= clip) {
        pos.current = clip;
        write();
        loaded.current = false;
        setStatus("idle");
        endTimer.current = setTimeout(() => {
          pos.current = 0;
          write();
          opts.current.onEnded();
        }, END_HOLD_MS);
        return;
      }
      write();
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const begin = () => {
    const { moment: m, speakerName, loadClip, announce } = opts.current;
    clearTimeout(endTimer.current);
    setStatus("playing");
    announce(`Playing the ${callTime(m.at)} clip from ${speakerName}.${loadClip ? "" : " Simulated, no audio."}`);
    loop();
  };

  const load = () => {
    const { moment: m, loadClip, announce } = opts.current;
    halt();
    clearTimeout(endTimer.current);
    if (pos.current >= m.clip) {
      pos.current = 0;
      write();
    }
    const ctrl = new AbortController();
    abort.current = ctrl;
    setStatus("loading");
    (loadClip ? loadClip(m, ctrl.signal) : simulateLoad(ctrl.signal)).then(
      () => {
        if (ctrl.signal.aborted) return;
        abort.current = null;
        loaded.current = true;
        begin();
      },
      () => {
        if (ctrl.signal.aborted) return;
        abort.current = null;
        setStatus("error");
        announce(`The ${callTime(m.at)} clip is unavailable.`);
      },
    );
  };

  /** Play, pause, cancel loading or retry, by state. A clip paused mid-way resumes; from the start or the end it loads again. */
  const toggle = () => {
    const s = statusRef.current;
    if (s === "loading") {
      halt();
      setStatus("idle");
    } else if (s === "playing") {
      cancelAnimationFrame(raf.current);
      setStatus("paused");
      opts.current.announce("Paused.");
    } else if (s === "paused" && loaded.current && pos.current > 0 && pos.current < opts.current.moment.clip) {
      setStatus("playing");
      loop();
    } else {
      load();
    }
  };

  /** Starts the clip unless it is already loading or playing. */
  const play = () => {
    if (statusRef.current !== "loading" && statusRef.current !== "playing") toggle();
  };

  const seek = (seconds: number) => {
    pos.current = Math.max(0, Math.min(opts.current.moment.clip, seconds));
    if (statusRef.current === "idle") setStatus("paused");
    write();
  };

  return { status, second, waveRef, toggle, play, seek, position: () => pos.current };
}

const PLAY_LABEL: Record<PlayerStatus, (at: string) => string> = {
  idle: (at) => `Play clip at ${at}`,
  paused: (at) => `Play clip at ${at}`,
  playing: () => "Pause clip",
  loading: () => "Cancel loading",
  error: (at) => `Retry clip at ${at}`,
};

/** The play button, the seekable waveform and the clip time. */
export function ClipPlayer({ player, moment }: { player: ClipPlayerHandle; moment: CallMoment }) {
  const { status, second, waveRef, toggle, seek, position } = player;
  const peaks = useMemo(() => peaksFor(moment), [moment]);
  const dragging = useRef(false);

  const seekTo = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    seek(((e.clientX - r.left) / r.width) * moment.clip);
  };

  // Keys stop just short of the end so a paused clip stays paused; playing on from there ends it.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = moment.clip - KEY_END_GAP;
    const to: Record<string, number> = {
      ArrowRight: position() + 1,
      ArrowUp: position() + 1,
      ArrowLeft: position() - 1,
      ArrowDown: position() - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in to)) return;
    e.preventDefault();
    seek(Math.min(last, to[e.key]));
  };

  const bars = peaks.map((h, i) => <span key={i} style={{ height: `${h}%` }} />);
  const face = (s: PlayerStatus[]) => (s.includes(status) ? true : undefined);

  return (
    <div className={styles.player} data-state={status}>
      <button type="button" className={styles.play} aria-label={PLAY_LABEL[status](callTime(moment.at))} onClick={toggle}>
        <span className={styles.playFace} data-active={face(["idle", "paused"])}>
          <PlayIcon className={styles.playGlyph} />
        </span>
        <span className={styles.playFace} data-active={face(["playing"])}>
          <PauseIcon />
        </span>
        <span className={styles.playFace} data-active={face(["loading"])}>
          <Spinner className={styles.spinner} />
        </span>
        <span className={styles.playFace} data-active={face(["error"])}>
          <RotateCcwIcon />
        </span>
      </button>
      <div className={styles.waveSlot}>
        <div
          ref={waveRef}
          className={styles.wave}
          role="slider"
          tabIndex={0}
          aria-label="Clip position"
          aria-valuemin={0}
          aria-valuemax={moment.clip}
          aria-valuenow={second}
          aria-valuetext={`${clipTime(second)} of ${clipTime(moment.clip)}`}
          onKeyDown={onKeyDown}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            seekTo(e);
          }}
          onPointerMove={(e) => dragging.current && seekTo(e)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          <span className={styles.bars} aria-hidden="true">
            {bars}
          </span>
          <span className={`${styles.bars} ${styles.played}`} aria-hidden="true">
            {bars}
          </span>
        </div>
        <span className={styles.clipError} aria-hidden={status !== "error"}>
          <CircleAlertIcon />
          Clip unavailable, try again
        </span>
      </div>
      <span className={styles.clipTime}>
        {clipTime(second)}
        <span className={styles.clipTotal}> / {clipTime(moment.clip)}</span>
      </span>
    </div>
  );
}
