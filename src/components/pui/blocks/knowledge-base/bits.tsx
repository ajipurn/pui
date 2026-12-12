import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "../../button/button";
import { Swap as Crossfade } from "../../lib/swap";
import { TextShimmer } from "../../lib/text-shimmer";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import { CheckIcon, CopyIcon } from "./icons";
import { SMOOTH, slideHeight, springTo } from "./motion";
import styles from "./parts.module.css";

/**
 * Crossfades content when `swapKey` changes: the old copy fades out in place while the new one fades in,
 * so a meta line or status never jumps. Reduced motion swaps at once.
 */
export function Swap({ swapKey, children, className, itemClassName }: { swapKey: string; children: ReactNode; className?: string; itemClassName?: string }) {
  return (
    <Crossfade
      swapKey={swapKey}
      className={className ? `${styles.swap} ${className}` : styles.swap}
      itemClassName={itemClassName ? `${styles.swapItem} ${itemClassName}` : styles.swapItem}
      order="enter-first"
    >
      {children}
    </Crossfade>
  );
}

/**
 * Mounts its content when `open` turns on and springs the height open from zero; closing springs it shut and
 * unmounts it afterwards, so hidden content never lingers in the page.
 */
export function Collapse({ open, className, children }: { open: boolean; className?: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  const el = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);
  const appear = useRef(false);
  if (open && !mounted) {
    appear.current = true;
    setMounted(true);
  }
  useLayoutEffect(() => {
    const node = el.current;
    if (!node) return;
    if (open) {
      if (!appear.current) return;
      appear.current = false;
      node.style.height = "0px";
      node.style.opacity = "0";
      slideHeight(node, true, { reduced });
    } else slideHeight(node, false, { reduced, onDone: () => setMounted(false) });
  }, [open, mounted, reduced]);
  if (!mounted) return null;
  return (
    <div ref={el} className={className} inert={!open || undefined}>
      {children}
    </div>
  );
}

/**
 * A working label: a brighter band sweeps across the muted text while the work runs, fading in over its first
 * 300 ms. Reduced motion shows the label plain.
 */
export function WorkingLabel({ children }: { children: string }) {
  return (
    <TextShimmer className={styles.shimmer} display="inline-block" sweep={1500} pause={500} delay={0} ramp={300}>
      {children}
    </TextShimmer>
  );
}

/** A count that rolls to each new value on the smooth spring, written straight into its text node. */
export function RollingCount({ value, className }: { value: number; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  const cancel = useRef<(() => void) | null>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const node = el.current;
    if (!node || shown.current === value) return;
    cancel.current?.();
    if (reduced) {
      shown.current = value;
      node.textContent = String(value);
      return;
    }
    cancel.current = springTo(shown.current, value, SMOOTH, (x) => {
      shown.current = x;
      node.textContent = String(Math.round(x));
    }, () => {
      shown.current = value;
      node.textContent = String(value);
    });
  }, [value, reduced]);

  useEffect(() => () => cancel.current?.(), []);

  return (
    <span ref={el} className={className}>
      {Math.round(shown.current)}
    </span>
  );
}

type CopyState = "idle" | "copied" | "failed";
const WORDS: Record<CopyState, string> = { idle: "Copy chunk", copied: "Copied", failed: "Failed" };

/** Copies the chunk text; the icon and label swap to "Copied" for two seconds and the result is announced. */
export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let next: CopyState = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }
    setState(next);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };

  return (
    <>
      <Button variant="ghost" size="sm" aria-label="Copy chunk" data-copy-state={state} onClick={copy}>
        <span className={styles.copyGlyph} data-state={state} aria-hidden="true">
          <span key={state === "copied" ? "check" : "copy"} className={styles.copyLayer}>
            {state === "copied" ? <CheckIcon /> : <CopyIcon />}
          </span>
        </span>
        <span className={styles.copyLabel} aria-hidden="true">
          {(Object.keys(WORDS) as CopyState[]).map((k) => (
            <span key={k} className={styles.copySizer}>
              {WORDS[k]}
            </span>
          ))}
          <span key={state} className={styles.copyWord}>
            {WORDS[state]}
          </span>
        </span>
      </Button>
      <span className={styles.srOnly} role="status" aria-live="polite">
        {state === "idle" ? "" : `Copy chunk: ${WORDS[state]}`}
      </span>
    </>
  );
}
