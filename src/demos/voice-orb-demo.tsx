import { useEffect, useLayoutEffect, useReducer, useRef } from "react";
import { prefersReducedMotion } from "@/components/pui/lib/use-reduced-motion";
import { settleEasing } from "@/components/pui/voice-orb/motion";
import { usePresence } from "@/components/pui/voice-orb/presence";
import { VoiceControls, VoiceOrb, VoiceTranscript, useMicLevel, useMotionValue, type VoiceOrbState } from "@/components/pui/voice-orb/voice-orb";
import styles from "@/components/pui/voice-orb/demo.module.css";
import { EXCHANGES, NOTE, PROMPT, TIMING, WAITING, wordDelay } from "./voice-orb-data";

type Phase = "ready" | "listening" | "thinking" | "speaking";
type Speaker = "system" | "user" | "assistant";

interface Session {
  phase: Phase;
  muted: boolean;
  elapsed: number;
  /** Transcript line id; a new one crossfades the old line out. */
  line: number;
  speaker: Speaker;
  words: string[];
  /** How many of the words are revealed. */
  shown: number;
  /** Index into the scripted exchanges. */
  exchange: number;
}

type Action =
  | { type: "start" | "end" | "tick" | "reveal" | "think" | "speak" | "listen" | "sendNow" | "cancel" | "interrupt" }
  | { type: "mute"; muted: boolean };

const split = (text: string) => text.split(/\s+/).filter(Boolean);
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const say = (s: Session, speaker: Speaker, text: string, shown = 0): Session => ({ ...s, line: s.line + 1, speaker, words: split(text), shown });

const INITIAL: Session = { phase: "ready", muted: false, elapsed: 0, line: 0, speaker: "system", words: split(PROMPT), shown: split(PROMPT).length, exchange: 0 };

function reduce(s: Session, a: Action): Session {
  const exchange = EXCHANGES[s.exchange % EXCHANGES.length];
  switch (a.type) {
    case "start":
      return { ...say(s, "user", EXCHANGES[0].user), phase: "listening", muted: false, elapsed: 0, exchange: 0 };
    case "end": {
      const text = `Call ended after ${clock(s.elapsed)}.`;
      return { ...say(s, "system", text, split(text).length), phase: "ready", muted: false, elapsed: 0 };
    }
    case "tick":
      return s.phase === "ready" ? s : { ...s, elapsed: s.elapsed + 1 };
    case "mute":
      return { ...s, muted: a.muted };
    case "reveal":
      return { ...s, shown: Math.min(s.words.length, s.shown + 1) };
    case "think":
    case "sendNow":
      return s.phase === "listening" ? { ...s, phase: "thinking", shown: s.words.length } : s;
    case "cancel":
      return s.phase === "thinking" ? { ...s, phase: "listening" } : s;
    case "speak":
      return { ...say(s, "assistant", exchange.assistant), phase: "speaking" };
    case "listen":
    case "interrupt": {
      const next = (s.exchange + 1) % EXCHANGES.length;
      return { ...say(s, "user", EXCHANGES[next].user), phase: "listening", exchange: next };
    }
  }
}

/** The script: reveal words at speech pace, think, answer, and listen again. Muting holds the person's words. */
function useScript(s: Session, dispatch: (a: Action) => void) {
  useEffect(() => {
    const after = (ms: number, a: Action) => {
      const id = window.setTimeout(() => dispatch(a), ms);
      return () => window.clearTimeout(id);
    };
    const nextWord = (first: number) => (s.shown === 0 ? first : wordDelay(s.words[s.shown - 1]));
    if (s.phase === "listening") {
      if (s.muted) return;
      return s.shown < s.words.length ? after(nextWord(TIMING.firstUserWord), { type: "reveal" }) : after(TIMING.endOfTurn, { type: "think" });
    }
    if (s.phase === "thinking") return after(TIMING.thinking, { type: "speak" });
    if (s.phase === "speaking")
      return s.shown < s.words.length ? after(nextWord(TIMING.firstAssistantWord), { type: "reveal" }) : after(TIMING.afterReply, { type: "listen" });
  }, [s.phase, s.muted, s.shown, s.line, s.words, dispatch]);

  const live = s.phase !== "ready";
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => dispatch({ type: "tick" }), 1000);
    return () => window.clearInterval(id);
  }, [live, dispatch]);
}

/** The assistant's voice level: a pulse on every spoken word over a low floor once the reply has begun. */
function useSpeechLevel(speaking: boolean, words: number) {
  const level = useMotionValue(0);
  const pulse = useRef(0);
  useEffect(() => {
    if (speaking && words > 0) pulse.current = performance.now();
  }, [speaking, words]);
  useEffect(() => {
    if (!speaking) {
      level.set(0);
      return;
    }
    let frame = 0;
    let value = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const target = pulse.current ? 0.06 + 0.22 * Math.exp(-(now - pulse.current) / 220) : 0;
      value += (target - value) * (1 - Math.exp(-dt / 0.04));
      level.set(value);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      pulse.current = 0;
    };
  }, [speaking, level]);
  return level;
}

const STATUS_IN = settleEasing(30, 220);

function StatusText({ text, appear, exiting, onExited }: { text: string; appear: boolean; exiting: boolean; onExited?: () => void }) {
  const ref = useRef<HTMLSpanElement>(null);
  const exited = useRef(onExited);
  exited.current = onExited;
  useLayoutEffect(() => {
    if (!appear) return;
    const frames = prefersReducedMotion() ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, filter: "blur(4px)", transform: "translateY(4px)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }];
    ref.current?.animate(frames, { duration: 220, easing: STATUS_IN });
  }, []);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!exiting || !el) return;
    const to = prefersReducedMotion() ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)", transform: "translateY(4px)" };
    const anim = el.animate([{ opacity: 1, filter: "blur(0px)", transform: "none" }, to], { duration: 105, easing: "cubic-bezier(0.3, 0.7, 0.5, 1)", fill: "forwards" });
    anim.onfinish = () => exited.current?.();
    return () => anim.cancel();
  }, [exiting]);
  return (
    <span ref={ref} className={styles.statusText} aria-hidden={exiting || undefined}>
      {text}
    </span>
  );
}

function Status({ text }: { text: string }) {
  const { exits, drop, appear } = usePresence(text, null);
  return (
    <p className={styles.status} aria-live="polite">
      {[...exits.map((x) => <StatusText key={x.key} text={x.key} appear={false} exiting onExited={() => drop(x.key)} />), <StatusText key={text} text={text} appear={appear} exiting={false} />]}
    </p>
  );
}

const ORB_STATE: Record<Phase, VoiceOrbState> = { ready: "idle", listening: "listening", thinking: "thinking", speaking: "speaking" };
const STATUS: Record<Phase, string> = { ready: "Ready", listening: "Listening", thinking: "Thinking", speaking: "Speaking" };
const ORB_LABEL: Record<Phase, string> = { ready: "Start voice chat", listening: "Send now", thinking: "Cancel and keep talking", speaking: "Interrupt" };

export function VoiceOrbDemo() {
  const [s, dispatch] = useReducer(reduce, INITIAL);
  useScript(s, dispatch);
  const active = s.phase !== "ready";
  // The microphone stays open while muted; the orb ignores its level.
  const mic = useMicLevel(active);
  const speech = useSpeechLevel(s.phase === "speaking", s.phase === "speaking" ? s.shown : 0);
  const text = s.words.slice(0, s.shown).join(" ");
  const complete = s.speaker === "system" || (s.speaker === "user" ? s.phase === "thinking" : s.shown === s.words.length);

  const onOrb = () => {
    const action = { ready: "start", listening: "sendNow", thinking: "cancel", speaking: "interrupt" } as const;
    dispatch({ type: action[s.phase] });
  };

  return (
    <div className={styles.demo}>
      <Status text={s.phase === "listening" && s.muted ? "Muted" : STATUS[s.phase]} />
      <button type="button" className={styles.orb} aria-label={ORB_LABEL[s.phase]} disabled={s.phase === "listening" && s.shown === 0} onClick={onOrb}>
        <VoiceOrb state={ORB_STATE[s.phase]} inputLevel={mic.level} outputLevel={speech} muted={s.muted} size={200} />
      </button>
      <VoiceTranscript text={text} turn={s.line} speaker={s.speaker} complete={complete} />
      <VoiceControls
        active={active}
        muted={s.muted}
        elapsed={s.elapsed}
        onStart={() => dispatch({ type: "start" })}
        onMuteChange={(muted) => dispatch({ type: "mute", muted })}
        onEnd={() => dispatch({ type: "end" })}
      />
      <p className={styles.note} aria-live="polite">
        {!active ? NOTE : mic.source === "pending" ? WAITING : ""}
      </p>
    </div>
  );
}
