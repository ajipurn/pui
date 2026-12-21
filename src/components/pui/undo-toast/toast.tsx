import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { AlertIcon, CheckIcon, SpinnerIcon } from "./icons";
import { MotionLayer, REST, Roll, RollNumber, paint, useLayerMotion, useLayers, usePresence, type Visual, type VisualKey } from "./layers";
import type { Message } from "./model";
import { Animator, EASE_EXIT, EASE_OUT, LINEAR, MORPH, SNAPPY, blurTween, tween } from "./motion";
import styles from "./undo-toast.module.css";

export type Lead = "ring" | "done" | "spinner" | "alert";

/** What the toast says right now. */
export interface ToastView {
  phase: "pending" | "restoring" | "restored" | "error";
  lead: Lead;
  message: Message;
  /** The Undo button is shown. */
  undoable: boolean;
}

export interface ToastProps {
  /** Null hides the toast, which plays out its exit first. */
  view: ToastView | null;
  /** Starts or refills the countdown each time it changes while `counting`. */
  run: number;
  counting: boolean;
  duration: number;
  pauseOnHover: boolean;
  reduced: boolean;
  liveId: string;
  /** The shortcut hint on the Undo button, or null for none. */
  kbd: string | null;
  undoRef: RefObject<HTMLButtonElement | null>;
  onUndo: () => void;
  onExpire: () => void;
  onEscape: () => void;
}

/** Mounts the toast while there is something to say, and keeps it until its exit has played. */
export function Toast(props: ToastProps) {
  const last = useRef(props.view);
  if (props.view) last.current = props.view;
  const [mounted, gone] = usePresence(props.view !== null);
  if (!mounted || !last.current) return null;
  return <ToastShell {...props} view={last.current} leaving={props.view === null} onGone={gone} />;
}

/**
 * The countdown: one value from 1 to 0 drained linearly. A merge springs it back to full before it drains
 * again; hover, focus and a hidden tab stop it where it is.
 */
class Countdown {
  readonly value: Animator<"v">;
  private active = false;
  private paused = false;
  private readonly duration: number;
  private readonly expire: () => void;
  constructor(
    duration: number,
    render: (v: number) => void,
    expire: () => void,
  ) {
    this.duration = duration;
    this.expire = expire;
    this.value = new Animator({ v: 1 }, ({ v }) => render(v));
  }

  get running() {
    return this.active;
  }

  /** Starts from full, or springs back to full when already running. */
  start(refill: boolean) {
    const wasActive = this.active;
    this.active = true;
    if (!refill || !wasActive) {
      this.value.set({ v: 1 });
      this.drain();
      return;
    }
    void this.value.to({ v: 1 }, MORPH).then((ok) => ok && this.drain());
  }

  stop() {
    this.active = false;
    this.value.stop();
  }

  setPaused(paused: boolean) {
    if (paused === this.paused) return;
    this.paused = paused;
    if (!this.active) return;
    if (paused) this.value.stop();
    else this.drain();
  }

  private drain() {
    if (!this.active || this.paused) return;
    const v = this.value.get("v");
    void this.value.to({ v: 0 }, tween((v * this.duration) / 1000, LINEAR)).then((ok) => {
      if (!ok || !this.active) return;
      this.active = false;
      this.expire();
    });
  }
}

function useDocumentHidden() {
  const [hidden, setHidden] = useState(() => typeof document !== "undefined" && document.hidden);
  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  return hidden;
}

const SHELL_KEYS: readonly VisualKey[] = ["opacity", "blur", "y", "scale"];
const SHELL_FROM: Partial<Visual> = { opacity: 0, blur: 4, y: 18, scale: 0.94 };
const SHELL_EXIT: Partial<Visual> = { opacity: 0, blur: 2, y: 12, scale: 0.96 };
const SHELL_IN = { opacity: MORPH, y: MORPH, scale: MORPH, blur: blurTween() };
/** With reduced motion the toast only fades. */
const FADE = tween(0.15, EASE_OUT);

const FACE_KEYS: readonly VisualKey[] = ["opacity", "blur", "y"];
const LEAD_KEYS: readonly VisualKey[] = ["opacity", "scale", "rotate"];
const UNDO_KEYS: readonly VisualKey[] = ["opacity", "scale", "blur"];

const secondsOf = (v: number, duration: number) => Math.max(1, Math.ceil((v * duration) / 1000 - 1e-6));

function ToastShell({ view, leaving, onGone, run, counting, duration, pauseOnHover, reduced, liveId, kbd, undoRef, onUndo, onExpire, onEscape }: ToastProps & { view: ToastView; leaving: boolean; onGone: () => void }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const toastRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const shell = useRef<Animator<VisualKey> | null>(null);
  const nudge = useRef<Animator<VisualKey> | null>(null);
  const shown = useRef(false);

  const [seconds, setSeconds] = useState(() => secondsOf(1, duration));
  const secondsRef = useRef(seconds);
  const expire = useRef(onExpire);
  expire.current = onExpire;
  const countdown = useRef<Countdown | null>(null);
  if (!countdown.current) {
    countdown.current = new Countdown(
      duration,
      (v) => {
        ringRef.current?.setAttribute("stroke-dasharray", `${v} 1`);
        const s = secondsOf(v, duration);
        if (s !== secondsRef.current) {
          secondsRef.current = s;
          setSeconds(s);
        }
      },
      () => expire.current(),
    );
  }

  // The shell rises from its bottom edge on the morph spring; with reduced motion it only fades.
  useLayoutEffect(() => {
    const el = shellRef.current!;
    const a = new Animator<VisualKey>({ ...REST, ...(reduced ? { opacity: 0 } : SHELL_FROM) }, (v) => paint(el, v, SHELL_KEYS));
    shell.current = a;
    a.set({});
    void a.to(REST, reduced ? FADE : SHELL_IN);
    const t = toastRef.current!;
    nudge.current = new Animator<VisualKey>({ ...REST }, (v) => paint(t, v, ["scale"]));
    nudge.current.set({});
    shown.current = true;
    return () => {
      a.stop();
      nudge.current?.stop();
      countdown.current?.stop();
    };
  }, []);

  const seenLeaving = useRef(leaving);
  useLayoutEffect(() => {
    const a = shell.current;
    if (!a || seenLeaving.current === leaving) return;
    seenLeaving.current = leaving;
    if (leaving) {
      countdown.current?.stop();
      void a.to(reduced ? { opacity: 0 } : SHELL_EXIT, reduced ? FADE : tween(0.15, EASE_EXIT)).then((done) => done && onGone());
    } else {
      void a.to(REST, reduced ? FADE : SHELL_IN);
    }
  }, [leaving, reduced, onGone]);

  // Start, refill or stop the countdown; a refill gives the toast a small nudge on its scale.
  useEffect(() => {
    const c = countdown.current!;
    if (!counting || leaving) {
      c.stop();
      return;
    }
    const merging = c.running;
    c.start(!reduced);
    if (merging && !reduced) void nudge.current?.to({ scale: 1 }, { ...SNAPPY, velocity: 0.9 });
  }, [run, counting, leaving, reduced]);

  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const hidden = useDocumentHidden();
  const paused = (pauseOnHover && (hover || focus)) || hidden;
  useEffect(() => countdown.current!.setPaused(paused), [paused]);

  const [leads, dropLead] = useLayers(view.lead, view.lead);
  const [faces, dropFace] = useLayers(view.message.shape, view.message);
  const [undoMounted, undoGone] = usePresence(view.undoable && !leaving);

  // A focused Undo button that leaves takes focus with it and no blur fires, so re-read where focus is
  // whenever it comes or goes; otherwise the countdown would stay paused for good.
  useEffect(() => {
    setFocus(!!toastRef.current?.contains(document.activeElement));
  }, [undoMounted, view.phase]);

  return (
    <div ref={shellRef} className={styles.toastShell}>
      <div
        ref={toastRef}
        className={styles.toast}
        data-phase={view.phase}
        role="group"
        aria-label="Undo"
        aria-describedby={liveId}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setFocus(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setFocus(false)}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          e.preventDefault();
          onEscape();
        }}
      >
        <span className={styles.lead} aria-hidden="true">
          {leads.map((l) => (
            <MotionLayer
              key={l.id}
              className={styles.leadFace}
              attrs={{ "data-lead": l.value }}
              appear={l.appear}
              leaving={l.leaving}
              from={{ opacity: 0, scale: 0.5, rotate: l.value === "done" ? -45 : 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              keys={LEAD_KEYS}
              reduced={reduced}
              onExited={() => dropLead(l.id)}
            >
              {l.value === "ring" ? (
                <span className={styles.countdown}>
                  <svg viewBox="0 0 24 24" className={styles.ring}>
                    <circle cx="12" cy="12" r="10" className={styles.ringTrack} />
                    <circle ref={l.leaving ? undefined : ringRef} cx="12" cy="12" r="10" className={styles.ringFill} pathLength={1} strokeDashoffset={0} strokeDasharray="1 1" />
                  </svg>
                  <span className={styles.seconds}>{seconds > 9 ? <RollNumber value={seconds} reduced={reduced} /> : <Roll digit={String(seconds)} reduced={reduced} />}</span>
                </span>
              ) : l.value === "done" ? (
                <CheckIcon />
              ) : l.value === "alert" ? (
                <AlertIcon />
              ) : (
                <SpinnerIcon className={styles.spin} />
              )}
            </MotionLayer>
          ))}
        </span>
        <span className={styles.message}>
          {faces.map((f) => (
            <MotionLayer
              key={f.id}
              className={styles.messageFace}
              appear={f.appear}
              leaving={f.leaving}
              from={{ opacity: 0, blur: 2, y: 8 }}
              exit={{ opacity: 0, blur: 2, y: -8 }}
              keys={FACE_KEYS}
              reduced={reduced}
              onExited={() => dropFace(f.id)}
            >
              {"text" in f.value ? (
                f.value.text
              ) : (
                <>
                  <RollNumber value={f.value.count} reduced={reduced} />
                  {f.value.after}
                </>
              )}
            </MotionLayer>
          ))}
        </span>
        {undoMounted && <UndoButton buttonRef={undoRef} appear={shown.current} leaving={!view.undoable || leaving} reduced={reduced} kbd={kbd} onClick={onUndo} onGone={undoGone} />}
      </div>
    </div>
  );
}

function UndoButton({ buttonRef, appear, leaving, reduced, kbd, onClick, onGone }: { buttonRef: RefObject<HTMLButtonElement | null>; appear: boolean; leaving: boolean; reduced: boolean; kbd: string | null; onClick: () => void; onGone: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useLayerMotion(ref, { appear, leaving, from: { opacity: 0, scale: 0.9, blur: 2 }, exit: { opacity: 0, scale: 0.9, blur: 2 }, keys: UNDO_KEYS, reduced, onExited: onGone });
  return (
    <button
      ref={(el) => {
        ref.current = el;
        if (!leaving) buttonRef.current = el;
        else if (buttonRef.current === el) buttonRef.current = null;
      }}
      type="button"
      className={styles.undo}
      aria-keyshortcuts="Meta+Z Control+Z"
      tabIndex={leaving ? -1 : 0}
      onClick={onClick}
    >
      Undo
      {kbd && (
        <kbd className={styles.kbd} aria-hidden="true">
          {kbd}
        </kbd>
      )}
    </button>
  );
}
