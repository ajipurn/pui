import { useEffect, useRef, useState, type FormEvent, type ReactNode, type Ref } from "react";
import { AnimatePresence, motion, useReducedMotion, type Transition } from "motion/react";
import emmaCollins from "@/components/pui/blocks/sidebar/avatars/emma-collins.svg";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import { Rating } from "@/components/pui/rating/rating";
import { Textarea } from "@/components/pui/textarea/textarea";
import styles from "./rating-demo.module.css";

/**
 * What the card shows under the stars, reconstructed from the uiarc.dev preview's behaviour (.re/rating/explore2.json, explore3.json,
 * compare-states.json): it is derived from the rating and what the rater did, so a note stays open while it holds a draft or was asked
 * for, a rating of three or less asks what would have made the handoff smoother until "Not now", and clearing the stars starts over.
 */
interface Feedback { rating: number; draft: string; noteOpen: boolean; dismissed: boolean; sent: boolean }
const fresh: Feedback = { rating: 0, draft: "", noteOpen: false, dismissed: false, sent: false };
type Shown = "closed" | "thanks" | "note" | "sent";

function shownFor({ rating, draft, noteOpen, dismissed, sent }: Feedback): Shown {
  if (rating === 0) return "closed";
  if (sent) return "sent";
  if (noteOpen || (!dismissed && (rating <= 3 || draft.trim() !== ""))) return "note";
  return "thanks";
}

/** The follow-up opens a beat after the first rating: about 250ms from the click on the uiarc.dev preview. */
const OPEN_DELAY = 240;

/** A handoff card: rate it, then a thank-you line or a short note for Emma. */
export function RatingDemo() {
  const reduced = useReducedMotion() ?? false;
  const [feedback, setFeedback] = useState(fresh);
  const opening = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(opening.current), []);
  const shown = shownFor(feedback);
  const openNote = () => setFeedback((f) => ({ ...f, noteOpen: true, sent: false }));

  const onRate = (rating: number) => {
    window.clearTimeout(opening.current);
    if (rating === 0) { setFeedback(fresh); return; }
    if (feedback.rating === 0 && !reduced) opening.current = window.setTimeout(() => setFeedback((f) => ({ ...f, rating })), OPEN_DELAY);
    else setFeedback((f) => ({ ...f, rating }));
  };
  const send = (event: FormEvent) => { event.preventDefault(); if (feedback.draft.trim()) setFeedback((f) => ({ ...f, sent: true, noteOpen: false })); };

  return (
    <div className={styles.demo}>
      <div className={styles.card}>
        <div className={styles.from}>
          <span aria-hidden="true">
            <span className={styles.avatar} role="img" aria-label="Emma Collins"><img alt="" src={emmaCollins} /></span>
          </span>
          <span><strong>Emma Collins</strong> handed off the checkout specs</span>
        </div>
        <Rating label="How was the handoff?" onChange={onRate} />
        <FollowUp open={shown !== "closed"} reduced={reduced}>
          {shown === "thanks" && <Line key="thanks" action="Add a note" onAction={openNote}><p>Thanks, Emma will see your rating</p></Line>}
          {shown === "sent" && <Line key="sent" action="Edit note" autoFocus onAction={openNote}><p role="status"><strong>Note sent to Emma</strong></p></Line>}
          {shown === "note" && (
            <View key="note" className={styles.note} as="form" onSubmit={send}>
              <Textarea label={feedback.noteOpen ? "Anything Emma should know?" : "What would have made it smoother?"} placeholder="Missing states, unclear specs, timing" rows={3} value={feedback.draft} onChange={(event) => { const draft = event.target.value; setFeedback((f) => ({ ...f, draft })); }} autoFocus={feedback.noteOpen} />
              <div className={styles.actions}>
                <button type="button" className={styles.button} onClick={() => setFeedback((f) => ({ ...f, noteOpen: false, dismissed: true }))}>Not now</button>
                <button type="submit" className={`${styles.button} ${styles.primary}`} disabled={!feedback.draft.trim()}>Send note</button>
              </div>
            </View>
          )}
        </FollowUp>
      </div>
    </div>
  );
}

/** The row under the stars: its height follows the view inside on a spring, and it clips only while it moves. */
function FollowUp({ open, reduced, children }: { open: boolean; reduced: boolean; children: ReactNode }) {
  const body = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    const node = body.current;
    if (!node) return;
    // The exact border-box height, not offsetHeight: the note is 217.19px tall and a rounded height would cut its last fraction.
    const observer = new ResizeObserver(() => setHeight(node.getBoundingClientRect().height));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <motion.div
      className={styles.follow}
      initial={false}
      animate={{ height: open ? height : 0 }}
      transition={reduced ? { duration: 0 } : motionTokens.spring.smooth}
      style={{ overflow: moving ? "hidden" : undefined }}
      onAnimationStart={() => setMoving(true)}
      onAnimationComplete={() => setMoving(false)}
    >
      <div ref={body} className={styles.body}>
        <AnimatePresence mode="popLayout" initial={false}>{children}</AnimatePresence>
      </div>
    </motion.div>
  );
}

/** Fitted to the preview's frames: the new view waits about 50ms, fades and unblurs over 200ms and drops on the smooth spring,
    while the one it replaces fades in 100ms. */
const ENTER_DELAY = 0.05;
const enterFade: Transition = { duration: motionTokens.duration.standard, ease: [...motionTokens.ease.enter], delay: ENTER_DELAY };

/** One view of the follow-up: it drops in from 8px above and unblurs, and the view it replaces fades out at once. */
function View({ ref, as: Tag = "div", className, children, onSubmit }: { ref?: Ref<HTMLDivElement>; as?: "div" | "form"; className?: string; children: ReactNode; onSubmit?: (event: FormEvent) => void }) {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.div
      ref={ref}
      className={styles.view}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8, filter: `blur(${motionTokens.blur.subtle}px)` }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
      exit={{ opacity: 0, transition: { duration: reduced ? 0 : motionTokens.duration.instant, ease: [...motionTokens.ease.enter] } }}
      transition={reduced ? { duration: 0 } : { opacity: enterFade, filter: enterFade, y: { ...motionTokens.spring.smooth, delay: ENTER_DELAY } }}
    >
      <Tag className={className} onSubmit={onSubmit}>{children}</Tag>
    </motion.div>
  );
}

/** AnimatePresence's popLayout measures the leaving view through its ref, so every view passes one on. */
function Line({ ref, children, action, onAction, autoFocus }: { ref?: Ref<HTMLDivElement>; children: ReactNode; action: string; onAction: () => void; autoFocus?: boolean }) {
  return (
    <View ref={ref} className={styles.line}>
      {children}
      <button type="button" className={styles.button} onClick={onAction} autoFocus={autoFocus}>{action}</button>
    </View>
  );
}
