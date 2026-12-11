// From Arc UI (https://uiarc.dev), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: the stylesheet gives the portal bubble Arc's body type and lets left and right bubbles travel sideways.
// pui adds disabled, closeOnClick, and passes other props and the ref through to the trigger, so a Tooltip can sit inside another trigger (a DropdownMenu's, say).
"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ComponentPropsWithRef, ReactElement, ReactNode } from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { motionTokens } from "../lib/motion-tokens";
import "../lib/pui-foundation.css";
import styles from "./tooltip.module.css";

export interface TooltipProps extends Omit<
  ComponentPropsWithRef<typeof TooltipPrimitive.Trigger>,
  "content" | "children" | "asChild"
> {
  content: ReactNode;
  children: ReactElement;
  side?: "top" | "bottom" | "left" | "right";
  /** pui: keeps the bubble shut, and closes it if it is open. The trigger stays mounted, so it keeps its focus when this flips. */
  disabled?: boolean;
  /** pui: `false` keeps the bubble open when its trigger is pressed, so new content (say "Copied") shows in it. Defaults to `true`. */
  closeOnClick?: boolean;
}

const DELAY = 250;
const SKIP_WINDOW = 300;

/* Every Tooltip brings its own provider, so the skip window is shared here: while any tooltip is open, and briefly after the last one closes, the next opens without delay or travel. */
let warm = false;
let openCount = 0;
let coolTimer = 0;
const listeners = new Set<() => void>();
const warmth = {
  subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; },
  get: () => warm,
  set(next: boolean) { if (warm === next) return; warm = next; listeners.forEach(listener => listener()); },
  opened() { openCount += 1; window.clearTimeout(coolTimer); warmth.set(true); },
  closed() { openCount = Math.max(0, openCount - 1); if (openCount) return; window.clearTimeout(coolTimer); coolTimer = window.setTimeout(() => warmth.set(false), SKIP_WINDOW); },
};

/** String content crossfades when it changes while open, and the bubble springs to the new text size. */
function TooltipText({ text }: { text: string }) {
  const reduced = useReducedMotion();
  const measure = useRef<HTMLSpanElement>(null);
  const measured = useRef<string | null>(null);
  const [size, setSize] = useState<{ width: number; height: number; animate: boolean } | null>(null);
  useLayoutEffect(() => {
    const node = measure.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const box = entry.borderBoxSize?.[0];
      const current = node.textContent;
      const animate = measured.current !== null && measured.current !== current;
      measured.current = current;
      setSize({ width: Math.ceil(box?.inlineSize ?? node.offsetWidth), height: Math.ceil(box?.blockSize ?? node.offsetHeight), animate });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <motion.span className={styles.text} initial={false} animate={size ? { width: size.width, height: size.height } : undefined} transition={size?.animate && !reduced ? motionTokens.spring.morph : { duration: 0 }}>
    <span ref={measure} className={styles.measure} aria-hidden="true">{text}</span>
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span key={text} className={styles.line} initial={reduced ? false : { opacity: 0, y: "0.3em", filter: `blur(${motionTokens.blur.soft}px)` }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: "-0.3em", filter: `blur(${motionTokens.blur.subtle}px)`, transition: { duration: motionTokens.duration.instant, ease: [...motionTokens.ease.standard] } }} transition={{ duration: motionTokens.duration.standard, ease: [...motionTokens.ease.enter] }}>{text}</motion.span>
    </AnimatePresence>
  </motion.span>;
}

export function Tooltip({ content, children, side = "top", disabled = false, closeOnClick = true, onPointerDown, onClick, onFocus, ...triggerProps }: TooltipProps) {
  const isWarm = useSyncExternalStore(warmth.subscribe, warmth.get, () => false);
  // Controlled so the instant flag lands in the same render that mounts the content (Radix reports uncontrolled changes a frame late).
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  // pui: Radix closes the bubble from the trigger's pointerdown and click; while this is set, closeOnClick={false} ignores that close.
  const pressing = useRef(false);
  /* pui: Radix opens the bubble on any focus. Focus that comes from nowhere (a menu or dialog handing focus back to its
     trigger once it unmounts, the window regaining focus) leaves it shut; focus moved by Tab or a click still opens it. */
  const unprompted = useRef(false);
  const shown = open && !disabled;
  useEffect(() => {
    if (!shown) return;
    warmth.opened();
    return warmth.closed;
  }, [shown]);
  const press = () => {
    if (closeOnClick) return;
    pressing.current = true;
    window.setTimeout(() => { pressing.current = false; });
  };
  return <TooltipPrimitive.Provider delayDuration={DELAY} skipDelayDuration={0}>
    <TooltipPrimitive.Root open={shown} delayDuration={isWarm ? 0 : DELAY} onOpenChange={next => {
      if (next && (disabled || unprompted.current)) return;
      if (!next && pressing.current) return;
      if (next) setInstant(warmth.get());
      setOpen(next);
    }}>
      <TooltipPrimitive.Trigger asChild {...triggerProps} onPointerDown={event => { onPointerDown?.(event); press(); }} onClick={event => { onClick?.(event); press(); }} onFocus={event => {
        onFocus?.(event);
        if (event.relatedTarget !== null) return;
        unprompted.current = true;
        window.setTimeout(() => { unprompted.current = false; });
      }}>{children}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content className={styles.tooltip} data-instant={instant || undefined} side={side} sideOffset={8} collisionPadding={12}>
          {typeof content === "string" || typeof content === "number" ? <TooltipText text={String(content)}/> : content}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  </TooltipPrimitive.Provider>;
}

export default Tooltip;
