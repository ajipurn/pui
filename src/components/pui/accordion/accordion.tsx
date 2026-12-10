// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: adds Disclosure, one collapsible section on the same row; the stylesheet gives triggers Arc's heading type and tracking and their own keyboard focus outline.
"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { TargetAndTransition, Variants } from "motion/react";
import { motionTokens } from "../lib/motion-tokens";
import "../lib/pui-foundation.css";
import styles from "./accordion.module.css";

export interface AccordionItem { title: string; content: ReactNode; }
export interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: number;
  /** "lg" suits page-level FAQs: questions at the large text size, answers at body size. */
  size?: "md" | "lg";
}

/** Height follows the content on a spring that never overshoots; closed panels leave the accessibility tree once they finish collapsing. */
const panelOpen: TargetAndTransition = { height: "auto", opacity: 1, visibility: "visible" };
const panelClosed: TargetAndTransition = { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } };
/** The answer settles down into place with a brief focus pull as the panel opens. */
const contentOpen: TargetAndTransition = { y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } };
const contentClosed: TargetAndTransition = { y: -6, filter: `blur(${motionTokens.blur.subtle}px)` };
const panelMotion: Variants = {
  open: { ...panelOpen, transition: { height: motionTokens.spring.smooth, opacity: { duration: motionTokens.duration.standard, ease: [...motionTokens.ease.enter] } } },
  closed: { ...panelClosed, transition: { height: motionTokens.spring.smooth, opacity: { duration: motionTokens.duration.fast, ease: [...motionTokens.ease.standard] } } },
};
const contentMotion: Variants = {
  open: { ...contentOpen, transition: { y: motionTokens.spring.smooth, filter: { duration: motionTokens.duration.standard, ease: [...motionTokens.ease.enter] } } },
  closed: { ...contentClosed, transition: { duration: motionTokens.duration.fast, ease: [...motionTokens.ease.standard] } },
};
/** Reduced motion: same end states in one step, so server and client render identical styles. */
const panelStill: Variants = { open: { ...panelOpen, transition: { duration: 0 } }, closed: { ...panelClosed, transition: { duration: 0 } } };
const contentStill: Variants = { open: { ...contentOpen, transition: { duration: 0 } }, closed: { ...contentClosed, transition: { duration: 0 } } };

/** pui: one row, shared by Accordion and Disclosure. */
function Row({ value, title, open, children }: { value: string; title: ReactNode; open: boolean; children: ReactNode }) {
  const reduced = useReducedMotion();
  return <AccordionPrimitive.Item className={styles.item} value={value}>
    <AccordionPrimitive.Header className={styles.header}>
      <AccordionPrimitive.Trigger className={styles.trigger}>
        <span className={styles.title}>{title}</span><motion.span className={styles.icon} initial={false} animate={{ rotate: open ? 180 : 0 }} transition={reduced ? { duration: 0 } : motionTokens.spring.snappy}><ChevronDown width={17} height={17} aria-hidden="true" /></motion.span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
    {/* Radix keeps semantics and ids; motion owns the height so a toggle mid-flight retargets instead of restarting. */}
    <AccordionPrimitive.Content forceMount asChild>
      <motion.div className={styles.panel} initial={false} animate={open ? "open" : "closed"} variants={reduced ? panelStill : panelMotion}>
        <motion.div className={styles.panelInner} variants={reduced ? contentStill : contentMotion}>{children}</motion.div>
      </motion.div>
    </AccordionPrimitive.Content>
  </AccordionPrimitive.Item>;
}

export function Accordion({ items, defaultOpen = 0, size = "md" }: AccordionProps) {
  const initialValue = defaultOpen >= 0 && defaultOpen < items.length ? String(defaultOpen) : "";
  const [openValue, setOpenValue] = useState(initialValue);
  return <AccordionPrimitive.Root className={[styles.accordion, size === "lg" ? styles.lg : ""].filter(Boolean).join(" ")} type="single" collapsible value={openValue} onValueChange={setOpenValue}>
    {items.map((item, index) => <Row key={`${item.title}-${index}`} value={String(index)} title={item.title} open={openValue === String(index)}>{item.content}</Row>)}
  </AccordionPrimitive.Root>;
}

export interface DisclosureProps {
  /** The trigger's label; any content, such as an icon, a name and a status chip. */
  title: ReactNode;
  children: ReactNode;
  /** Controlled open state; pair with onOpenChange. */
  open?: boolean;
  /** Uncontrolled start state. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const SECTION = "section";

/** pui: one collapsible section, drawn as a one-row Accordion with the same height spring and reduced-motion behaviour. */
export function Disclosure({ title, children, open, defaultOpen = false, onOpenChange, className }: DisclosureProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const expanded = open ?? internal;
  function handleChange(next: string) {
    const now = next === SECTION;
    if (open === undefined) setInternal(now);
    onOpenChange?.(now);
  }
  return <AccordionPrimitive.Root className={[styles.accordion, styles.disclosure, className].filter(Boolean).join(" ")} type="single" collapsible value={expanded ? SECTION : ""} onValueChange={handleChange}>
    <Row value={SECTION} title={title} open={expanded}>{children}</Row>
  </AccordionPrimitive.Root>;
}

export default Accordion;
