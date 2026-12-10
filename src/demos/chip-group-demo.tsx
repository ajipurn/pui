import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue, type Transition } from "motion/react";
import { ChipGroup, type ChipOption } from "@/components/pui/chip-group/chip-group";
import { Button } from "@/components/pui/button/button";
import { SegmentedControl, type Segment } from "@/components/pui/segmented-control/segmented-control";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import styles from "./chip-group-demo.module.css";

// The Chip group preview on uiarc.dev: topic chips filter a list of resources, a Match control switches between any topic and one
// topic, and Clear filters empties the selection. Rebuilt from its rendered DOM, computed styles and recorded behaviour (.re/chip-group/).

const TOPICS: ChipOption[] = ["Typography", "Color", "Motion", "Accessibility", "Layout", "Components", "Icons", "Research", "Prototyping", "Design tokens", "Illustration"].map(topic => ({ value: topic, label: topic }));

const MATCH: Segment[] = [{ value: "any", label: "Any topic" }, { value: "one", label: "One topic" }];

interface Resource { title: string; author: string; kind: string; topics: readonly string[]; }

/* The order and topics were solved from the lists uiarc shows for every single topic, every pair, and the larger sets
   (/tmp/scripts/chip-group-solve.py); they reproduce all 72 recorded lists. The last two never reach the first three rows of any
   list there, so only their topics are known (they add to "+N more"); their titles are placeholders that never render. */
const RESOURCES: Resource[] = [
  { title: "Type scale for dense dashboards", author: "Emma Collins", kind: "Guide", topics: ["Typography", "Layout"] },
  { title: "Variable fonts in product UI", author: "Marcus Johnson", kind: "Video", topics: ["Typography"] },
  { title: "Choosing an accessible accent", author: "Ava Mitchell", kind: "Guide", topics: ["Color", "Accessibility"] },
  { title: "OKLCH palettes, explained", author: "Sofia Ramirez", kind: "Guide", topics: ["Color", "Design tokens"] },
  { title: "Spring motion cheat sheet", author: "Jasmine Brooks", kind: "Template", topics: ["Motion"] },
  { title: "Reduced motion patterns", author: "Ava Mitchell", kind: "Guide", topics: ["Motion", "Accessibility"] },
  { title: "Focus states that survive dark mode", author: "Emma Collins", kind: "Kit", topics: ["Accessibility", "Components"] },
  { title: "Twelve-column grid for marketing pages", author: "Marcus Johnson", kind: "Template", topics: ["Layout"] },
  { title: "Icon stroke and optical size", author: "Sofia Ramirez", kind: "Guide", topics: ["Icons"] },
  { title: "Command menu anatomy", author: "Jasmine Brooks", kind: "Kit", topics: ["Components"] },
  { title: "Interviewing power users", author: "Ava Mitchell", kind: "Guide", topics: ["Research"] },
  { title: "Prototyping gestures in Framer", author: "Marcus Johnson", kind: "Video", topics: ["Motion", "Prototyping"] },
  { title: "Token naming conventions", author: "Sofia Ramirez", kind: "Guide", topics: ["Design tokens"] },
  { title: "Spot illustrations in two weights", author: "Emma Collins", kind: "Kit", topics: ["Icons", "Illustration"] },
  { title: "Line length and reading comfort", author: "Emma Collins", kind: "Guide", topics: ["Typography", "Accessibility"] },
  { title: "Dark mode surface ramps", author: "Sofia Ramirez", kind: "Kit", topics: ["Color", "Accessibility"] },
  { title: "Empty states that teach", author: "Jasmine Brooks", kind: "Guide", topics: ["Components", "Illustration"] },
  { title: "Responsive tables", author: "Marcus Johnson", kind: "Guide", topics: ["Layout", "Components"] },
  { title: "Icon grid templates", author: "Sofia Ramirez", kind: "Template", topics: ["Icons"] },
  { title: "Diary studies on a budget", author: "Ava Mitchell", kind: "Template", topics: ["Research"] },
  { title: "Clickable prototype checklist", author: "Jasmine Brooks", kind: "Template", topics: ["Prototyping"] },
  { title: "Usability test script", author: "Emma Collins", kind: "Template", topics: ["Research", "Prototyping"] },
  { title: "Gamut mapping for wide color", author: "Sofia Ramirez", kind: "Guide", topics: ["Color"] },
  { title: "Choreographing page transitions", author: "Jasmine Brooks", kind: "Video", topics: ["Motion"] },
];

const SHOWN = 3;
/* Fitted to uiarc's list height and counter roll: both follow a critically damped spring at 17.4 rad/s, which is Motion's smooth spring
   (0.3s visual duration; Motion turns it into 2π / (1.2 × 0.3) rad/s). */
const settle = motionTokens.spring.smooth;
const ease = [...motionTokens.ease.enter] as [number, number, number, number];
const fade: Transition = { duration: motionTokens.duration.standard, ease };
const blurred = `blur(${motionTokens.blur.subtle}px)`;

/** Topic chips over the resources they match, with the Match switch and Clear filters below. */
export function ChipGroupDemo() {
  const [topics, setTopics] = useState<string[]>(["Motion"]);
  const [match, setMatch] = useState("any");
  const reduce = useReducedMotion() ?? false;
  const matches = RESOURCES.filter(resource => resource.topics.some(topic => topics.includes(topic)));
  const rest = matches.length - SHOWN;
  const instant: Transition = { duration: 0 };

  // One topic keeps the first chosen topic in chip order, as the chips report their value in that order.
  const onMatch = (next: string) => { setMatch(next); if (next === "one") setTopics(current => current.slice(0, 1)); };

  return (
    <div className={styles.demo}>
      <ChipGroup options={TOPICS} value={topics} onValueChange={setTopics} label="Topics" multiple={match === "any"} maxVisible={6} />
      <HeightFrame reduce={reduce}>
        <AnimatePresence mode="popLayout" initial={false}>
          {topics.length ? (
            <motion.ul key="list" className={styles.list} aria-label="Matching resources" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={reduce ? instant : fade}>
              <AnimatePresence mode="popLayout" initial={false}>
                {matches.slice(0, SHOWN).map(resource => (
                  <motion.li key={resource.title} className={styles.row} layout="position"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, filter: blurred }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={reduce ? { opacity: 0 } : { opacity: 0, filter: blurred }}
                    transition={reduce ? instant : { ...fade, layout: settle }}>
                    <span className={styles.rowTitle}>{resource.title}</span>
                    <span className={styles.rowMeta}>{resource.author} · {resource.kind}</span>
                  </motion.li>
                ))}
                {rest > 0 ? (
                  <motion.li key="rest" className={`${styles.row} ${styles.rest}`} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={reduce ? instant : { ...fade, layout: settle }}>
                    <span>+<span className={styles.inlineCount}><RollingCount value={rest} reduce={reduce} /></span> more</span>
                  </motion.li>
                ) : null}
              </AnimatePresence>
            </motion.ul>
          ) : (
            <motion.div key="empty" className={styles.empty} initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, filter: blurred }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={reduce ? { opacity: 0 } : { opacity: 0, filter: blurred }} transition={reduce ? instant : fade}>
              <p className={styles.emptyTitle}>No topic selected</p>
              <p className={styles.emptyText}>Pick a topic to see matching resources.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </HeightFrame>
      <div className={styles.footer}>
        <SegmentedControl label="Match" options={MATCH} value={match} onValueChange={onMatch} />
        <Button variant="ghost" size="sm" className={styles.clear} disabled={!topics.length} onClick={() => setTopics([])}>Clear filters</Button>
      </div>
    </div>
  );
}

/** The list's frame follows its content's height on a spring; outgoing content pops out of the flow, so the new height is known at once. */
function HeightFrame({ reduce, children }: { reduce: boolean; children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");
  useEffect(() => {
    const node = content.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setHeight(node.offsetHeight));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <motion.div className={styles.listFrame} initial={false} animate={{ height }} transition={reduce ? { duration: 0 } : settle}>
    <div ref={content} className={styles.listContent}>{children}</div>
  </motion.div>;
}

/** A count whose digits roll: each place is a strip of 0 to 9 that slides by whole digits on the spring, wrapping around. */
function RollingCount({ value, reduce }: { value: number; reduce: boolean }) {
  const digits = String(value).split("").map(Number);
  return <span className={styles.counter}>
    <span className={styles.srOnly}>{value}</span>
    <span className={styles.value} aria-hidden="true">
      <AnimatePresence initial={false}>
        {digits.map((digit, index) => <DigitColumn key={digits.length - index} digit={digit} reduce={reduce} />)}
      </AnimatePresence>
    </span>
  </span>;
}

function DigitColumn({ digit, reduce }: { digit: number; reduce: boolean }) {
  // The strip's position in digits; it only grows or shrinks by the shortest way round, so 9 to 0 rolls one step.
  const position = useMotionValue(digit);
  useEffect(() => {
    const from = position.get();
    const step = ((digit - from) % 10 + 15) % 10 - 5;
    if (step === 0) return;
    const controls = animate(position, from + step, reduce ? { duration: 0 } : settle);
    return () => controls.stop();
  }, [digit, position, reduce]);
  return <motion.span className={styles.column} initial={{ width: 0, opacity: 0 }} animate={{ width: "auto", opacity: 1 }} exit={{ width: 0, opacity: 0 }} transition={reduce ? { duration: 0 } : settle}>
    <span className={styles.sizer}>0</span>
    {Array.from({ length: 10 }, (_, glyph) => <Glyph key={glyph} glyph={glyph} position={position} />)}
  </motion.span>;
}

/** One digit of the strip: its offset from the shown digit in em, faded and softly blurred as it leaves the slot. */
function Glyph({ glyph, position }: { glyph: number; position: MotionValue<number> }) {
  const offset = useTransform(position, value => ((glyph - value) % 10 + 15) % 10 - 5);
  const y = useTransform(offset, value => value === 0 ? 0 : `${value}em`);
  const opacity = useTransform(offset, value => Math.max(0, 1 - Math.abs(value)));
  const visibility = useTransform(offset, value => Math.abs(value) < 1 ? "visible" : "hidden");
  const filter = useTransform(offset, value => value === 0 || Math.abs(value) >= 1 ? "none" : `blur(${Math.abs(value) * motionTokens.blur.subtle}px)`);
  return <motion.span className={styles.glyph} style={{ y, opacity, visibility, filter }}>{glyph}</motion.span>;
}
