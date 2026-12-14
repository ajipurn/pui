import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  IconAlertOctagon, IconAntennaBars2, IconAntennaBars3, IconAntennaBars4, IconCircle, IconCircleCheck, IconCircleDashed,
  IconCircleDot, IconCircleX, IconMinus, IconUser,
} from "@tabler/icons-react";
import { MorphSelect, type MorphSelectItem, type MorphSelectOption } from "@/components/pui/morph-select/morph-select";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import danielKim from "@/components/pui/morph-select/avatars/daniel-kim.svg";
import emmaCollins from "@/components/pui/morph-select/avatars/emma-collins.svg";
import hannahWalsh from "@/components/pui/morph-select/avatars/hannah-walsh.svg";
import jasmineBrooks from "@/components/pui/morph-select/avatars/jasmine-brooks.svg";
import jordanReyes from "@/components/pui/morph-select/avatars/jordan-reyes.svg";
import marcusJohnson from "@/components/pui/morph-select/avatars/marcus-johnson.svg";
import mateoAlvarez from "@/components/pui/morph-select/avatars/mateo-alvarez.svg";
import nathanCole from "@/components/pui/morph-select/avatars/nathan-cole.svg";
import oliviaBennett from "@/components/pui/morph-select/avatars/olivia-bennett.svg";
import styles from "./morph-select-demo.module.css";

const icon = { size: "var(--pui-icon-md)", strokeWidth: "var(--pui-icon-stroke, 2)" } as const;
const avatar = (src: string) => <img src={src} alt="" width={40} height={40} loading="lazy" decoding="async" />;

const STATUS: MorphSelectItem[] = [
  { label: "Open", options: [
    { value: "backlog", label: "Backlog", icon: <IconCircleDashed {...icon} /> },
    { value: "todo", label: "Todo", icon: <IconCircle {...icon} /> },
    { value: "in-progress", label: "In progress", icon: <IconCircleDashed {...icon} /> },
    { value: "in-review", label: "In review", icon: <IconCircleDot {...icon} /> },
  ] },
  { label: "Closed", options: [
    { value: "done", label: "Done", icon: <IconCircleCheck {...icon} /> },
    { value: "canceled", label: "Canceled", icon: <IconCircleX {...icon} /> },
  ] },
];

const ASSIGNEE: MorphSelectItem[] = [
  { value: "unassigned", label: "Unassigned", icon: <IconUser {...icon} /> },
  { label: "Design", options: [
    { value: "emma-collins", label: "Emma Collins", icon: avatar(emmaCollins), keywords: "product designer" },
    { value: "jasmine-brooks", label: "Jasmine Brooks", icon: avatar(jasmineBrooks), keywords: "design lead" },
  ] },
  { label: "Engineering", options: [
    { value: "marcus-johnson", label: "Marcus Johnson", icon: avatar(marcusJohnson), meta: "3 open", keywords: "frontend engineer" },
    { value: "olivia-bennett", label: "Olivia Bennett", icon: avatar(oliviaBennett), meta: "5 open", keywords: "platform engineer" },
    { value: "daniel-kim", label: "Daniel Kim", icon: avatar(danielKim), meta: "1 open", keywords: "backend engineer" },
    { value: "mateo-alvarez", label: "Mateo Alvarez", icon: avatar(mateoAlvarez), meta: "4 open", keywords: "mobile engineer" },
    { value: "nathan-cole", label: "Nathan Cole", icon: avatar(nathanCole), meta: "Away", keywords: "engineering manager", disabled: true },
  ] },
  { label: "Support", options: [
    { value: "hannah-walsh", label: "Hannah Walsh", icon: avatar(hannahWalsh), keywords: "customer success" },
    { value: "jordan-reyes", label: "Jordan Reyes", icon: avatar(jordanReyes), keywords: "support specialist" },
  ] },
];

const PRIORITY: MorphSelectItem[] = [
  { value: "none", label: "No priority", icon: <IconMinus {...icon} /> },
  { value: "urgent", label: "Urgent", icon: <IconAlertOctagon {...icon} /> },
  { value: "high", label: "High", icon: <IconAntennaBars4 {...icon} /> },
  { value: "medium", label: "Medium", icon: <IconAntennaBars3 {...icon} /> },
  { value: "low", label: "Low", icon: <IconAntennaBars2 {...icon} /> },
];

type Entry = { id: number; text: string };

/** An issue card whose Status, Assignee and Priority are morph selects. Each pick is logged; the log keeps the last three. */
export function MorphSelectDemo() {
  const reduced = useReducedMotion();
  const [status, setStatus] = useState<string | null>("in-progress");
  const [assignee, setAssignee] = useState<string | null>("marcus-johnson");
  const [priority, setPriority] = useState<string | null>("high");
  const [log, setLog] = useState<Entry[]>([{ id: 0, text: "Emma Collins opened this issue" }]);
  const nextId = useRef(1);

  const track = (field: string, set: (value: string) => void) => (value: string, option: MorphSelectOption) => {
    set(value);
    const id = nextId.current++;
    setLog((entries) => [{ id, text: `You set ${field} to ${option.label}` }, ...entries].slice(0, 3));
  };

  return (
    <div className={styles.canvas}>
      <div className={styles.stage}>
        <article className={styles.card}>
          <header className={styles.header}>
            <h3 className={styles.title}>Checkout button stalls on Safari 17</h3>
            <p className={styles.body}>Tapping Pay leaves the spinner running after the card is approved. Reproduced on iOS and macOS.</p>
          </header>
          <dl className={styles.properties}>
            <div className={styles.row}>
              <dt aria-hidden="true">Status</dt>
              <dd><MorphSelect label="Status" hideLabel align="end" panelWidth={232} items={STATUS} value={status} onValueChange={track("status", setStatus)} /></dd>
            </div>
            <div className={styles.row}>
              <dt aria-hidden="true">Assignee</dt>
              <dd><MorphSelect label="Assignee" hideLabel align="end" panelWidth={264} searchPlaceholder="Find a teammate" items={ASSIGNEE} value={assignee} onValueChange={track("assignee", setAssignee)} /></dd>
            </div>
            <div className={styles.row}>
              <dt aria-hidden="true">Priority</dt>
              <dd><MorphSelect label="Priority" hideLabel align="end" panelWidth={208} items={PRIORITY} value={priority} onValueChange={track("priority", setPriority)} /></dd>
            </div>
          </dl>
          <ol className={styles.log} aria-label="Activity" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              {log.map((entry) => (
                <motion.li key={entry.id} layout={!reduced} className={styles.entry}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8, filter: `blur(${motionTokens.blur.soft}px)` }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, transition: { duration: motionTokens.duration.instant, ease: "easeOut" } }}
                  transition={reduced ? { duration: motionTokens.duration.fast, ease: "easeOut" } : motionTokens.spring.smooth}>
                  {entry.text}
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        </article>
      </div>
    </div>
  );
}
