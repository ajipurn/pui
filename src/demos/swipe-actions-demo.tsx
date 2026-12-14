import { useEffect, useReducer, useRef, type CSSProperties } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type TargetAndTransition,
  type Transition,
} from "motion/react";
import { IconArchive, IconArrowBackUp, IconClock, IconRotate, IconTrash } from "@tabler/icons-react";
import {
  SwipeActions,
  SwipeActionsRow,
} from "@/components/pui/swipe-actions/swipe-actions";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import avaMitchell from "./sidebar-avatars/ava-mitchell.svg";
import emmaCollins from "./sidebar-avatars/emma-collins.svg";
import marcusJohnson from "./sidebar-avatars/marcus-johnson.svg";
import sofiaRamirez from "./sidebar-avatars/sofia-ramirez.svg";
import styles from "./swipe-actions-demo.module.css";

// uiarc's page typography, which its preview inherits: 15px body text, tracking and leading.
const type: CSSProperties = {
  fontSize: "var(--pui-text-base)",
  letterSpacing: "-0.15px",
  lineHeight: "var(--pui-leading-compact)",
};

interface Message {
  id: string;
  sender: string;
  avatar: string;
  time: string;
  subject: string;
  preview: string;
}

const MESSAGES: Message[] = [
  {
    id: "atlas",
    sender: "Emma Collins",
    avatar: emmaCollins,
    time: "9:41",
    subject: "Atlas launch checklist",
    preview: "QA signed off. Two billing blockers left before Thursday.",
  },
  {
    id: "invoice",
    sender: "Marcus Johnson",
    avatar: marcusJohnson,
    time: "8:15",
    subject: "Invoice INV-2048 from Northwind",
    preview: "$4,280.00 is due on October 3. The PDF is attached.",
  },
  {
    id: "readout",
    sender: "Ava Mitchell",
    avatar: avaMitchell,
    time: "Yesterday",
    subject: "Research readout moved to Friday",
    preview: "Room 4B, 2:00 to 3:30. Interview clips are in the deck.",
  },
  {
    id: "crit",
    sender: "Sofia Ramirez",
    avatar: sofiaRamirez,
    time: "Mon",
    subject: "Design crit notes",
    preview: "Navigation feedback, with an owner for each follow-up.",
  },
];

/** The inbox: which messages remain (in inbox order), which way the count last moved, what Undo brings back, and the footer line. */
interface Inbox {
  ids: string[];
  direction: 1 | -1;
  removed: { key: number; message: Message } | null;
  line: { key: number; text: string };
}
type InboxEvent =
  | { type: "remove"; message: Message; result: string }
  | { type: "undo" }
  | { type: "restore" };

const initialInbox: Inbox = {
  ids: MESSAGES.map((message) => message.id),
  direction: 1,
  removed: null,
  line: { key: 0, text: "Swipe a message, or use its menu." },
};

function inboxReducer(inbox: Inbox, event: InboxEvent): Inbox {
  const say = (text: string) => ({ key: inbox.line.key + 1, text });
  switch (event.type) {
    case "remove":
      if (!inbox.ids.includes(event.message.id)) return inbox;
      return {
        ids: inbox.ids.filter((id) => id !== event.message.id),
        direction: -1,
        removed: { key: inbox.line.key + 1, message: event.message },
        line: say(event.result),
      };
    case "undo": {
      const back = inbox.removed?.message;
      if (!back) return inbox;
      return {
        ids: MESSAGES.filter(
          (message) => message.id === back.id || inbox.ids.includes(message.id),
        ).map((message) => message.id),
        direction: 1,
        removed: null,
        line: say(`Restored “${back.subject}”`),
      };
    }
    case "restore":
      return {
        ids: MESSAGES.map((message) => message.id),
        direction: 1,
        removed: null,
        line: say(`Restored ${MESSAGES.length - inbox.ids.length} messages`),
      };
  }
}

const enter = [...motionTokens.ease.enter] as [number, number, number, number];
const standard = [...motionTokens.ease.standard] as [
  number,
  number,
  number,
  number,
];
const rest: TargetAndTransition = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
};
const settle: Transition = {
  duration: motionTokens.duration.standard,
  ease: enter,
};
const leave: Transition = {
  duration: motionTokens.duration.fast,
  ease: standard,
};
const quick: Transition = { duration: motionTokens.duration.fast, ease: enter };
// Reduced motion keeps plain crossfades.
const fadeIn: TargetAndTransition = { opacity: 0 };
const fadeOut: TargetAndTransition = {
  opacity: 0,
  transition: { duration: motionTokens.duration.instant },
};

/** The Swipe actions preview from uiarc.dev: an inbox to triage by swipe or menu, with a rolling count, Undo, and an empty state. */
export function SwipeActionsDemo() {
  const reduced = useReducedMotion() ?? false;
  const [inbox, dispatch] = useReducer(inboxReducer, initialInbox);
  const stage = useRef<HTMLDivElement>(null);
  const focusAfter = useRef<string | null>(null);
  const messages = MESSAGES.filter((message) => inbox.ids.includes(message.id));
  const count = messages.length;

  // Undo and Restore leave with their button, so focus moves to the menu button of the message they brought back.
  useEffect(() => {
    const subject = focusAfter.current;
    if (!subject) return;
    focusAfter.current = null;
    stage.current
      ?.querySelector<HTMLElement>(
        `[data-swipe-more][aria-label="More actions for ${subject}"]`,
      )
      ?.focus();
  }, [inbox.ids]);

  const undo = () => {
    focusAfter.current = inbox.removed?.message.subject ?? null;
    dispatch({ type: "undo" });
  };
  const restore = () => {
    focusAfter.current = MESSAGES[0].subject;
    dispatch({ type: "restore" });
  };
  const remove = (message: Message, result: string) => () =>
    dispatch({ type: "remove", message, result });

  // The count rolls toward its change: down as messages leave, up as they come back. A leaving digit keeps the exit it was given on arrival,
  // as uiarc's does, so right after a change of direction both digits pass the same edge.
  const offset = (sign: number) => `${sign * 0.55}em`;
  const digitIn: TargetAndTransition = reduced
    ? fadeIn
    : {
        opacity: 0,
        y: offset(inbox.direction),
        filter: `blur(${motionTokens.blur.subtle}px)`,
      };
  const digitOut: TargetAndTransition = reduced
    ? fadeOut
    : {
        opacity: 0,
        y: offset(-inbox.direction),
        filter: `blur(${motionTokens.blur.subtle}px)`,
        transition: leave,
      };
  const lineIn: TargetAndTransition = reduced
    ? fadeIn
    : { opacity: 0, y: "0.3em", filter: `blur(${motionTokens.blur.soft}px)` };
  const lineOut: TargetAndTransition = reduced
    ? fadeOut
    : {
        opacity: 0,
        y: "-0.3em",
        filter: `blur(${motionTokens.blur.subtle}px)`,
        transition: leave,
      };
  const buttonIn: TargetAndTransition = reduced
    ? fadeIn
    : { opacity: 0, scale: 0.9, filter: `blur(${motionTokens.blur.subtle}px)` };
  const buttonOut: TargetAndTransition = reduced
    ? {
        opacity: 0,
        transition: { duration: motionTokens.duration.instant, ease: standard },
      }
    : { opacity: 0, scale: 0.94, transition: leave };
  const buttonEnter: Transition = reduced
    ? { duration: motionTokens.duration.fast }
    : {
        ...motionTokens.spring.snappy,
        opacity: { duration: motionTokens.duration.fast, ease: enter },
        filter: { duration: motionTokens.duration.fast, ease: enter },
      };

  return (
    <div className={styles.demo} style={type}>
      <div className={styles.header}>
        <h3 className={styles.title}>Inbox</h3>
        <p className={styles.count}>
          <span className={styles.rolling} aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={count}
                className={styles.rollingDigit}
                initial={digitIn}
                animate={rest}
                exit={digitOut}
                transition={reduced ? quick : settle}
              >
                {count}
              </motion.span>
            </AnimatePresence>
          </span>
          <span aria-hidden="true">left to triage</span>
          <span className={styles.srOnly}>{count} left to triage</span>
        </p>
      </div>
      <div ref={stage} className={styles.stage}>
        <SwipeActions label="Inbox">
          {messages.map((message) => (
            <SwipeActionsRow
              key={message.id}
              label={message.subject}
              leading={[
                {
                  label: "Archive",
                  icon: <IconArchive aria-hidden="true" strokeWidth="var(--pui-icon-stroke, 2)" />,
                  tone: "accent",
                  onSelect: remove(message, `Archived “${message.subject}”`),
                },
              ]}
              trailing={[
                {
                  label: "Snooze",
                  icon: <IconClock aria-hidden="true" strokeWidth="var(--pui-icon-stroke, 2)" />,
                  onSelect: remove(
                    message,
                    `Snoozed “${message.subject}” until tomorrow, 9:00`,
                  ),
                },
                {
                  label: "Delete",
                  icon: <IconTrash aria-hidden="true" strokeWidth="var(--pui-icon-stroke, 2)" />,
                  tone: "danger",
                  onSelect: remove(message, `Deleted “${message.subject}”`),
                },
              ]}
            >
              <div className={styles.message}>
                <img
                  className={styles.avatar}
                  src={message.avatar}
                  alt=""
                  width={40}
                  height={40}
                  draggable={false}
                />
                <div className={styles.copy}>
                  <span className={styles.topline}>
                    <span className={styles.sender}>{message.sender}</span>
                    <span className={styles.time}>{message.time}</span>
                  </span>
                  <span className={styles.subject}>{message.subject}</span>
                  <span className={styles.preview}>{message.preview}</span>
                </div>
              </div>
            </SwipeActionsRow>
          ))}
        </SwipeActions>
        <AnimatePresence>
          {count === 0 && (
            <motion.div
              className={styles.empty}
              initial={
                reduced
                  ? fadeIn
                  : {
                      opacity: 0,
                      y: 8,
                      filter: `blur(${motionTokens.blur.soft}px)`,
                    }
              }
              animate={rest}
              exit={fadeOut}
              transition={
                reduced
                  ? { duration: motionTokens.duration.fast }
                  : {
                      duration: motionTokens.duration.considered,
                      ease: enter,
                      delay: 0.5,
                    }
              }
            >
              <p className={styles.emptyTitle}>Inbox zero</p>
              <p className={styles.emptyText}>
                Every message is archived, snoozed, or deleted.
              </p>
              <button type="button" className={styles.button} onClick={restore}>
                <IconRotate size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" />
                Restore messages
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className={styles.footer}>
        <span className={styles.rise} aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={inbox.line.key}
              className={styles.riseLine}
              initial={lineIn}
              animate={rest}
              exit={lineOut}
              transition={reduced ? quick : settle}
            >
              {inbox.line.text}
            </motion.span>
          </AnimatePresence>
        </span>
        <AnimatePresence mode="popLayout" initial={false}>
          {inbox.removed && (
            <motion.button
              key={inbox.removed.key}
              type="button"
              className={styles.button}
              onClick={undo}
              initial={buttonIn}
              animate={rest}
              exit={buttonOut}
              transition={buttonEnter}
            >
              <IconArrowBackUp size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" />
              Undo
            </motion.button>
          )}
        </AnimatePresence>
        <span className={styles.srOnly} role="status">
          {inbox.line.key ? inbox.line.text : ""}
        </span>
      </div>
    </div>
  );
}
