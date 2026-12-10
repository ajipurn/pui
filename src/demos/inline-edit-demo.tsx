import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, type Variants } from "motion/react";
import { InlineEdit } from "@/components/pui/inline-edit/inline-edit";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import styles from "./inline-edit-demo.module.css";

// uiarc's page typography, which its preview inherits. The card's tracking is em-based, so the base size matters here too.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };

// Stands in for a network call.
const SAVE_MS = 900;
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
/** Long values are cut in the activity line so it stays on one line. */
const clip = (text: string) => (text.length > 28 ? `${text.slice(0, 27)}…` : text);

const validateName = (next: string) =>
  !next ? "Give the project a name." : next.length > 32 ? `Keep it to 32 characters. This one has ${next.length}.` : null;
const validateDescription = (next: string) => (next.length > 140 ? `Keep it to 140 characters. This one has ${next.length}.` : null);

/** A project settings card: rename it, rewrite its description, and make the next save fail to see the rollback. */
export function InlineEditDemo() {
  const [name, setName] = useState("Atlas web app");
  const [description, setDescription] = useState("Offline-first field notes for the Atlas survey team. Drafts sync the moment a connection returns.");
  const [failNext, setFailNext] = useState(false);
  const [activity, setActivity] = useState("Last edited by Emma Collins on Mon 15 Sep");

  /** The switch arms one failure: the save that starts next takes it, and the switch turns itself off. */
  function persist(noun: "Name" | "Description", next: string, commit: (value: string) => void) {
    const fail = failNext;
    setFailNext(false);
    setActivity(`Saving ${noun.toLowerCase()}…`);
    return wait(SAVE_MS).then(() => {
      if (fail) {
        setActivity("The save failed.");
        throw new Error("Save failed");
      }
      commit(next);
      setActivity(`${noun} saved as “${clip(next)}”.`);
    });
  }

  return (
    <div className={styles.canvas} style={type}>
      <section className={styles.panel} aria-label="Project settings">
        <div className={styles.field}>
          <span className={styles.label} aria-hidden="true">
            Project name
          </span>
          <InlineEdit as="h3" label="Project name" value={name} validate={validateName} onSave={(next) => persist("Name", next, setName)} />
        </div>
        <div className={styles.field}>
          <span className={styles.label} aria-hidden="true">
            Description
          </span>
          <InlineEdit
            multiline
            variant="body"
            label="Description"
            placeholder="Add a short description"
            value={description}
            validate={validateDescription}
            onSave={(next) => persist("Description", next, setDescription)}
          />
        </div>
        <footer className={styles.footer}>
          <DemoSwitch label="Fail the next save" checked={failNext} onCheckedChange={setFailNext} />
          <Activity text={activity} />
        </footer>
      </section>
    </div>
  );
}

/** The new line rises in from a soft blur while the old one lifts away, as the field text does. */
const rise: Variants = {
  enter: { opacity: 0, y: "0.3em", filter: `blur(${motionTokens.blur.soft}px)` },
  rest: { opacity: 1, y: "0em", filter: "blur(0px)", transition: { duration: motionTokens.duration.standard, ease: [...motionTokens.ease.enter] } },
  exit: { opacity: 0, y: "-0.3em", filter: `blur(${motionTokens.blur.subtle}px)`, transition: { duration: motionTokens.duration.fast, ease: [...motionTokens.ease.standard] } },
};
const fade: Variants = {
  enter: { opacity: 0, y: "0em", filter: "blur(0px)" },
  rest: { opacity: 1, y: "0em", filter: "blur(0px)", transition: { duration: motionTokens.duration.fast } },
  exit: { opacity: 0, transition: { duration: motionTokens.duration.instant } },
};

function Activity({ text }: { text: string }) {
  const reduced = useReducedMotion() ?? false;
  return (
    <p className={styles.activity}>
      <span className={styles.rise}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={text} className={styles.riseLine} variants={reduced ? fade : rise} initial="enter" animate="rest" exit="exit">
            {text}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}

/** Thumb travel inside the 42px track (minus 6px padding and the 18px thumb), and how far a press widens it toward the other side. */
const THUMB = 18;
const TRAVEL = 18;
const STRETCH = 5;
const glide = motionTokens.spring.smooth;

/** Arc's Switch as the uiarc preview renders it: the thumb stretches while held, then glides on a spring. */
function DemoSwitch({ label, checked, onCheckedChange }: { label: string; checked: boolean; onCheckedChange: (next: boolean) => void }) {
  const reduced = useReducedMotion() ?? false;
  const [pressed, setPressed] = useState(false);
  const scaleX = useMotionValue(1);
  const shown = useRef(checked);
  // A pointer or Space press already stretched the thumb, so its release adds no second stretch.
  const releasedAt = useRef(-Infinity);
  useEffect(() => {
    if (shown.current === checked) return;
    shown.current = checked;
    if (reduced || performance.now() - releasedAt.current < 250) return;
    const controls = animate(scaleX, [1, 1.16, 1], { duration: glide.visualDuration, times: [0, 0.4, 1], ease: ["easeOut", "easeInOut"] });
    return () => controls.stop();
  }, [checked, reduced, scaleX]);
  const release = () => {
    if (pressed) releasedAt.current = performance.now();
    setPressed(false);
  };
  const extra = pressed && !reduced ? STRETCH : 0;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      data-state={checked ? "checked" : "unchecked"}
      value="on"
      className={styles.switch}
      onClick={() => onCheckedChange(!checked)}
      onPointerDown={(event) => event.button === 0 && setPressed(true)}
      onPointerUp={release}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onKeyDown={(event) => event.key === " " && setPressed(true)}
      onKeyUp={release}
      onBlur={() => setPressed(false)}
    >
      <span className={styles.track}>
        <motion.span
          className={styles.thumb}
          style={{ scaleX }}
          initial={false}
          animate={{ x: checked ? TRAVEL - extra : 0, width: THUMB + extra }}
          transition={reduced ? { duration: 0 } : { x: glide, width: motionTokens.spring.snappy }}
        />
      </span>
      <span className={styles.switchLabel}>{label}</span>
    </button>
  );
}
