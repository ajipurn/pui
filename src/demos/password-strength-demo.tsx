import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, type Transition, type Variants } from "motion/react";
import { ArrowRight, WandSparkles } from "lucide-react";
import { PasswordStrength, estimateStrength } from "@/components/pui/password-strength/password-strength";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import styles from "./password-strength-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };

/** The passphrases uiarc's "Suggest one" cycles through, in order, typed one character every 40ms. */
const SUGGESTIONS = ["Juniper-Harbor-48", "Copper-Lantern-73", "Meadow-Signal-26"];
const TYPE_MS = 40;
/** The fake save: pending, then a success state that returns to idle. Measured on uiarc. */
const PENDING_MS = 900;
const SUCCESS_MS = 2400;

type SaveState = "idle" | "pending" | "success";
const SAVE_LABEL: Record<SaveState, string> = { idle: "Save", pending: "Saving", success: "Saved" };

const enter = [...motionTokens.ease.enter] as [number, number, number, number];
const standard = [...motionTokens.ease.standard] as [number, number, number, number];

// Timings read from the uiarc Save button: opacity and blur from its running Web Animations, transforms fitted to frame-by-frame samples (see .re/password-strength).
const labelIn: Transition = { opacity: { duration: motionTokens.duration.fast, ease: enter }, y: { duration: motionTokens.duration.fast, ease: standard } };
const labelOut: Transition = { duration: motionTokens.duration.instant, ease: standard };
const phaseIn: Transition = { opacity: { duration: motionTokens.duration.fast, ease: enter }, filter: { duration: motionTokens.duration.fast, ease: enter }, x: motionTokens.spring.snappy, scale: motionTokens.spring.snappy };
const phaseOut: Transition = { duration: motionTokens.duration.fast, ease: standard };
/** The arrow slides in from the left and out to the right; the spinner and check grow in place. */
const phase: Record<"arrow" | "grow", Variants> = {
  arrow: { enter: { opacity: 0, x: -6, filter: `blur(${motionTokens.blur.subtle}px)` }, center: { opacity: 1, x: 0, filter: "blur(0px)", transition: phaseIn }, exit: { opacity: 0, x: 8, filter: `blur(${motionTokens.blur.subtle}px)`, transition: phaseOut } },
  grow: { enter: { opacity: 0, scale: .6, filter: `blur(${motionTokens.blur.subtle}px)` }, center: { opacity: 1, scale: 1, filter: "blur(0px)", transition: phaseIn }, exit: { opacity: 0, scale: .6, filter: `blur(${motionTokens.blur.subtle}px)`, transition: phaseOut } },
};
const fade: Variants = { enter: { opacity: 0 }, center: { opacity: 1, transition: { duration: motionTokens.duration.fast } }, exit: { opacity: 0, transition: { duration: motionTokens.duration.instant } } };

/** The demo's Save button: the label morphs between Save, Saving and Saved while the icon swaps arrow, spinner and a drawn check. */
function SaveButton({ state }: { state: SaveState }) {
  const reduced = useReducedMotion() ?? false;
  const label = SAVE_LABEL[state];
  const morph = useRef<HTMLSpanElement>(null), sizer = useRef<HTMLSpanElement>(null);
  const width = useMotionValue<number | "auto">("auto");
  // Only a label change springs the width; a late web font or a first measure jumps.
  const armedUntil = useRef(0), lastLabel = useRef(label);
  useLayoutEffect(() => {
    if (lastLabel.current === label) return;
    lastLabel.current = label;
    armedUntil.current = performance.now() + 700;
  }, [label]);
  useEffect(() => {
    const node = sizer.current, slot = morph.current;
    if (!node || !slot || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      const next = entry?.borderBoxSize?.[0]?.inlineSize ?? node.offsetWidth;
      if (reduced || performance.now() > armedUntil.current) { width.jump(next); delete slot.dataset.morphing; return; }
      slot.dataset.morphing = "";
      animate(width, next, { ...motionTokens.spring.morph, onComplete: () => { delete slot.dataset.morphing; } });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced, width]);

  const pending = state === "pending";
  return (
    <motion.button type="submit" tabIndex={0} className={styles.button} aria-busy={pending} data-state={state} aria-disabled={pending || undefined}
      whileTap={reduced || pending ? undefined : { scale: .97, transition: { duration: motionTokens.duration.instant, ease: standard } }} transition={motionTokens.spring.snappy}
      onClick={pending ? event => event.preventDefault() : undefined}>
      <span className={styles.content} aria-hidden="true">
        <motion.span ref={morph} className={styles.morph} aria-hidden="true" style={{ width }}>
          <span ref={sizer} className={styles.sizer}>{label}</span>
          <AnimatePresence initial={false}>
            <motion.span key={label} className={styles.label} initial={reduced ? { opacity: 0 } : { opacity: 0, y: 2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: labelOut }} transition={reduced ? { duration: motionTokens.duration.fast } : labelIn}>{label}</motion.span>
          </AnimatePresence>
        </motion.span>
        <span className={styles.iconSlot}>
          <AnimatePresence initial={false}>
            <motion.span key={state} className={styles.phase} variants={reduced ? fade : phase[state === "idle" ? "arrow" : "grow"]} initial="enter" animate="center" exit="exit">
              {state === "idle" ? <ArrowRight size={17} strokeWidth={2} aria-hidden="true" /> : state === "pending" ? <span className={styles.spinner} /> : (
                <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <motion.path d="M4 12l5 5L20 6" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={reduced ? { duration: 0 } : { pathLength: { duration: motionTokens.duration.standard, ease: enter, delay: .05 }, opacity: { duration: .05, delay: .05 } }} />
                </svg>
              )}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
      <span className={styles.visuallyHidden}>Save</span>
      <span className={styles.visuallyHidden} role="status">{state === "idle" ? "" : label}</span>
    </motion.button>
  );
}

/** The uiarc preview: a new password form whose Suggest one types out a passphrase and whose Save refuses weak passwords with a shake. */
export function PasswordStrengthDemo() {
  const [value, setValue] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState<string>();
  const [save, setSave] = useState<SaveState>("idle");
  const next = useRef(0);
  const typing = useRef<ReturnType<typeof setInterval>>(undefined);
  const saving = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => { clearInterval(typing.current); clearTimeout(saving.current); }, []);

  function suggest() {
    const phrase = SUGGESTIONS[next.current % SUGGESTIONS.length]!;
    next.current += 1;
    clearInterval(typing.current);
    setRevealed(true);
    setError(undefined);
    setValue("");
    let typed = 0;
    typing.current = setInterval(() => {
      typed += 1;
      setValue(phrase.slice(0, typed));
      if (typed >= phrase.length) clearInterval(typing.current);
    }, TYPE_MS);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (save === "pending") return;
    const strength = estimateStrength(value);
    if (!value) return setError("Enter a password first.");
    if (strength.short) return setError("Too short to save. Use at least 8 characters.");
    if (strength.level < 3) return setError("Too weak to save. Meet at least three requirements.");
    setSave("pending");
    clearTimeout(saving.current);
    saving.current = setTimeout(() => {
      setSave("success");
      saving.current = setTimeout(() => setSave("idle"), SUCCESS_MS);
    }, PENDING_MS);
  }

  return (
    <div className={styles.canvas} style={type}>
      <form className={styles.card} aria-label="Set a new password" onSubmit={submit}>
        <PasswordStrength label="New password" name="new-password" value={value} revealed={revealed} onRevealedChange={setRevealed} error={error}
          onValueChange={text => { clearInterval(typing.current); setValue(text); setError(undefined); }} />
        <div className={styles.actions}>
          <button type="button" className={styles.suggest} onClick={suggest}>
            <WandSparkles size={16} strokeWidth={1.75} className={styles.suggestIcon} aria-hidden="true" />
            <span className={styles.suggestLabel}>Suggest one</span>
          </button>
          <div className={styles.save}><SaveButton state={save} /></div>
        </div>
      </form>
    </div>
  );
}
