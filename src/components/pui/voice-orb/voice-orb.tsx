"use client";

import { Fragment, useEffect, useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { Spring } from "../lib/spring";
import { prefersReducedMotion } from "../lib/use-reduced-motion";
import { readColors } from "./colors";
import { MicIcon, MicOffIcon, PhoneOffIcon } from "./icons";
import { ENTER, EXIT, LAYOUT, WIDTH_OMEGA, WORD, springEasing } from "./motion";
import type { MotionValue } from "./motion-value";
import { OrbModel, modeOf, speechEnvelope, stillFrame, type VoiceOrbState } from "./orb-model";
import { createCanvasRenderer, createGlRenderer } from "./orb-renderer";
import { usePresence } from "./presence";
import "../lib/pui-foundation.css";
import styles from "./voice-orb.module.css";

export type { VoiceOrbState } from "./orb-model";
export type { MotionValue } from "./motion-value";
export { motionValue, useMotionValue } from "./motion-value";
export { useMicLevel, type MicSource } from "./mic-level";

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/* ------------------------------------------------------------------------------------------------ VoiceOrb */

export interface VoiceOrbProps {
  /** Current voice state. Every shape parameter springs toward the new state, so changes blend mid-motion. */
  state: VoiceOrbState;
  /** Microphone level from 0 to 1, read every frame while listening. Simulated when omitted. */
  inputLevel?: MotionValue<number>;
  /** Voice level from 0 to 1 while speaking. A deterministic speech envelope is used when omitted. */
  outputLevel?: MotionValue<number>;
  /** Calms and desaturates the orb while listening and ignores the input level. */
  muted?: boolean;
  /** Rendered width and height in px. The sphere fills about 60% of it. */
  size?: number;
  /** Accessible description. Defaults to a sentence about the state, or "Muted" while listening muted. */
  label?: string;
  /** Extra class on the canvas. */
  className?: string;
}

const LABELS: Record<VoiceOrbState, string> = { idle: "Voice assistant is idle", listening: "Listening", thinking: "Thinking", speaking: "Speaking" };

/**
 * A luminous fluid sphere drawn with WebGL (canvas gradients without it). One rAF loop springs every shape
 * parameter toward the state and feeds the live level in; it pauses offscreen and in background tabs, and under
 * reduced motion draws one still frame per state instead.
 */
export function VoiceOrb({ state, inputLevel, outputLevel, muted = false, size = 208, label, className }: VoiceOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const live = useRef({ state, muted, inputLevel, outputLevel });
  live.current = { state, muted, inputLevel, outputLevel };
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    const renderer = createGlRenderer(canvas) ?? createCanvasRenderer(canvas);
    if (!renderer) return;

    let colors = readColors(canvas);
    const model = new OrbModel(modeOf(live.current.state, live.current.muted));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    const start = performance.now();
    let onscreen = true;
    let frame = 0;
    let last = 0;

    const still = () => renderer.draw(stillFrame(live.current.state, live.current.muted, colors));
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const { state, muted, inputLevel, outputLevel } = live.current;
      const t = (now - start) / 1000;
      const level =
        state === "listening" && !muted ? (inputLevel?.get() ?? speechEnvelope(t * 0.9 + 3)) : state === "speaking" ? (outputLevel?.get() ?? speechEnvelope(t)) : 0;
      model.step(dt, modeOf(state, muted), level);
      renderer.draw(model.frame(colors));
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      if (reduce.matches) still();
      else if (onscreen && document.visibilityState === "visible") frame = requestAnimationFrame(tick);
    };
    const recolor = () => {
      colors = readColors(canvas);
      if (reduce.matches) still();
    };
    redraw.current = () => {
      if (reduce.matches) still();
    };

    const io = new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    const mo = new MutationObserver(recolor);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    scheme.addEventListener("change", recolor);
    sync();

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      scheme.removeEventListener("change", recolor);
      redraw.current = () => {};
      renderer.dispose();
    };
  }, [size]);

  useEffect(() => redraw.current(), [state, muted]);

  return (
    <canvas
      ref={canvasRef}
      className={cx(styles.orb, className)}
      style={{ width: size, height: size }}
      data-state={state}
      role="img"
      aria-label={label ?? (state === "listening" && muted ? "Muted" : LABELS[state])}
    />
  );
}

/* ------------------------------------------------------------------------------------------ VoiceTranscript */

export interface VoiceTranscriptProps {
  /** Transcript text so far. Words are split on whitespace. */
  text: string;
  /** Change it when a new turn begins so the old line crossfades out. */
  turn?: string | number;
  /** Assistant reads in the foreground colour, the person in secondary, system smaller and muted. */
  speaker?: "user" | "assistant" | "system";
  /** Set when the turn is finished to announce it to screen readers. */
  complete?: boolean;
  /** Extra class on the wrapper. */
  className?: string;
}

function Word({ word, appear }: { word: string; appear: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!appear || !el) return;
    if (prefersReducedMotion()) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease-out" });
    else
      el.animate([{ opacity: 0, filter: "blur(4px)", transform: "translateY(3px)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], {
        duration: WORD.duration,
        easing: WORD.easing,
      });
  }, []);
  return (
    <span ref={ref} className={styles.word}>
      {word}
    </span>
  );
}

interface LineProps {
  speaker: string;
  text: string;
  appear: boolean;
  exiting: boolean;
  onExited?: () => void;
}

function Line({ speaker, text, appear, exiting, onExited }: LineProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const top = useRef<number | null>(null);
  const exited = useRef(onExited);
  exited.current = onExited;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!appear || !el) return;
    if (prefersReducedMotion()) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease-out" });
    else el.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: ENTER.duration, easing: ENTER.easing });
  }, []);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!exiting || !el) return;
    const to = prefersReducedMotion() ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)", transform: "translateY(-10px)" };
    const anim = el.animate([{ opacity: 1, filter: "blur(0px)", transform: "none" }, to], { duration: 130, easing: EXIT.easing, fill: "forwards" });
    anim.onfinish = () => exited.current?.();
    return () => anim.cancel();
  }, [exiting]);

  // Text grows upward from the bottom edge; when a new word wraps, glide the line into its new place.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || exiting) return;
    const now = el.offsetTop;
    const prev = top.current;
    top.current = now;
    if (prev === null || prev === now || prefersReducedMotion()) return;
    el.animate([{ transform: `translateY(${prev - now}px)` }, { transform: "translateY(0)" }], { duration: LAYOUT.duration, easing: LAYOUT.easing, composite: "add" });
  });

  const words = text.split(/\s+/).filter(Boolean);
  return (
    <p ref={ref} className={styles.line} data-speaker={speaker} data-exiting={exiting || undefined} aria-hidden="true">
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <Word word={word} appear={appear} />
        </Fragment>
      ))}
    </p>
  );
}

/**
 * One line of live transcript. Words settle in from a soft blur, two lines are kept under a top fade, and a new
 * turn crossfades the old line out. Only the completed turn is announced, through a polite live region.
 */
export function VoiceTranscript({ text, turn = 0, speaker = "assistant", complete = false, className }: VoiceTranscriptProps) {
  const key = String(turn);
  const { exits, drop, appear } = usePresence(key, { text, speaker });
  const lines = [
    ...exits.map((x) => <Line key={x.key} speaker={x.value.speaker} text={x.value.text} appear={false} exiting onExited={() => drop(x.key)} />),
    <Line key={key} speaker={speaker} text={text} appear={appear} exiting={false} />,
  ];
  return (
    <div className={cx(styles.transcript, className)}>
      {lines}
      <p className={styles.srOnly} aria-live="polite">
        {complete ? text : ""}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------------------------- VoiceControls */

export interface VoiceControlsProps {
  /** Whether a session is live. */
  active: boolean;
  /** Pressed state of the mute button. */
  muted?: boolean;
  /** Seconds since the session began, shown as m:ss with tabular numerals. */
  elapsed?: number;
  /** Called by the start button. */
  onStart?: () => void;
  /** Called with the next muted value. */
  onMuteChange?: (muted: boolean) => void;
  /** Called by the end button. */
  onEnd?: () => void;
  /** Content of the start button. */
  startLabel?: ReactNode;
  /** Extra class on the pill. */
  className?: string;
}

const POP = springEasing(15);

interface PanelProps {
  className: string;
  appear: boolean;
  exiting: boolean;
  onExited?: () => void;
  panelRef?: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}

/** One face of the pill. It crossfades in and out with a small scale and blur. */
function Panel({ className, appear, exiting, onExited, panelRef, children }: PanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const exited = useRef(onExited);
  exited.current = onExited;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!appear || !el) return;
    if (prefersReducedMotion()) {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease-out" });
      return;
    }
    el.animate([{ opacity: 0, filter: "blur(4px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: 155, easing: "cubic-bezier(0.2, 0.6, 0.4, 1)" });
    el.animate([{ transform: "scale(0.92)" }, { transform: "none" }], { duration: POP.duration, easing: POP.easing });
  }, []);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!exiting || !el) return;
    const to = prefersReducedMotion() ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)", transform: "scale(0.92)" };
    const anim = el.animate([{ opacity: 1, filter: "blur(0px)", transform: "none" }, to], { duration: 105, easing: EXIT.easing, fill: "forwards" });
    anim.onfinish = () => exited.current?.();
    return () => anim.cancel();
  }, [exiting]);

  return (
    <div
      ref={(el) => {
        ref.current = el;
        if (panelRef) panelRef.current = el;
      }}
      className={className}
      data-exiting={exiting || undefined}
      inert={exiting || undefined}
    >
      {children}
    </div>
  );
}

function MuteGlyph({ muted }: { muted: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    ref.current?.animate([{ opacity: 0, transform: "scale(0.7)", filter: "blur(2px)" }, { opacity: 1, transform: "none", filter: "blur(0px)" }], { duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  }, [muted]);
  return (
    <span ref={ref} className={styles.glyph}>
      {muted ? <MicOffIcon /> : <MicIcon />}
    </span>
  );
}

const clockText = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * Call controls in one pill: a start button at rest; mute, a running clock and end once live. The pill springs
 * its width to fit while the faces crossfade, and focus follows to mute on start and back to start on end when it
 * was inside the pill.
 */
export function VoiceControls({ active, muted = false, elapsed = 0, onStart, onMuteChange, onEnd, startLabel = "Start voice chat", className }: VoiceControlsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const muteRef = useRef<HTMLButtonElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  const focused = useRef(false);
  const width = useRef<Spring | null>(null);
  const { exits, drop, appear } = usePresence(active, null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const panel = panelRef.current;
    if (!root || !panel) return;
    // Computed width keeps subpixels and ignores the panel's own enter scale.
    const target = parseFloat(getComputedStyle(panel).width);
    const spring = width.current;
    if (!spring || prefersReducedMotion()) {
      width.current = new Spring(target, { omega: WIDTH_OMEGA, eps: 0.01, restSpeed: 0.01 });
      root.style.width = `${target}px`;
      return;
    }
    let frame = 0;
    let last = 0;
    spring.target = target;
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      spring.step(dt);
      root.style.width = `${spring.x}px`;
      if (!spring.resting) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, elapsed, startLabel]);

  useLayoutEffect(() => {
    if (focused.current) (active ? muteRef : startRef).current?.focus();
  }, [active]);

  const face = (live: boolean, exiting: boolean) =>
    live ? (
      <Panel key="live" className={styles.live} appear={appear || exiting} exiting={exiting} onExited={() => drop(true)} panelRef={exiting ? undefined : panelRef}>
        <button ref={exiting ? undefined : muteRef} type="button" className={styles.round} aria-pressed={muted} aria-label={muted ? "Unmute microphone" : "Mute microphone"} onClick={() => onMuteChange?.(!muted)}>
          <MuteGlyph muted={muted} />
        </button>
        <span className={styles.clock} role="timer" aria-label={`${Math.floor(elapsed / 60)} minutes ${elapsed % 60} seconds`}>
          {clockText(elapsed)}
        </span>
        <button type="button" className={styles.end} aria-label="End voice chat" onClick={onEnd}>
          <PhoneOffIcon />
        </button>
      </Panel>
    ) : (
      <Panel key="idle" className={styles.idle} appear={appear || exiting} exiting={exiting} onExited={() => drop(false)} panelRef={exiting ? undefined : panelRef}>
        <button ref={exiting ? undefined : startRef} type="button" className={styles.start} onClick={onStart}>
          <MicIcon />
          {startLabel}
        </button>
      </Panel>
    );

  return (
    <div
      ref={rootRef}
      className={cx(styles.controls, className)}
      data-active={active ? "" : undefined}
      onFocus={() => {
        focused.current = true;
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) focused.current = false;
      }}
    >
      {[...exits.map((x) => face(x.key, true)), face(active, false)]}
    </div>
  );
}
