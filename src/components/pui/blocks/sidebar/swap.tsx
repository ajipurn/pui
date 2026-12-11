import { useMemo, useRef, type ReactNode } from "react";
import { Swap as Crossfade, useGhostSwap } from "../../lib/swap";
import styles from "./swap.module.css";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const ENTER = [
  { opacity: 0, filter: "blur(4px)", transform: "translateY(8px)" },
  { opacity: 1, filter: "blur(0px)", transform: "none" },
];
const EXIT = [
  { opacity: 1, filter: "blur(0px)", transform: "none" },
  { opacity: 0, filter: "blur(2px)", transform: "translateY(-6px)" },
];

/** Staggers the entrance of every `[data-swap-item]` inside `root`, in document order. */
export function enterItems(root: HTMLElement | null, stagger = 35) {
  if (!root) return;
  const items = root.querySelectorAll<HTMLElement>("[data-swap-item]");
  items.forEach((el, i) => {
    const step = Number(el.dataset.swapItem) || 0;
    el.animate(ENTER, { duration: 320, delay: (step || i) * stagger, easing: EASE, fill: "backwards" });
  });
}

interface SwapProps {
  /** Changing the key swaps the content: the old copy lifts away while the new one settles in. */
  swapKey: string;
  reduced: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Cross-fades content when its key changes. The outgoing copy stays mounted on top, out of flow and
 * inert, until its exit finishes, so the incoming layout never waits.
 */
export function Swap({ swapKey, reduced, className, children }: SwapProps) {
  return (
    <Crossfade
      as="div"
      swapKey={swapKey}
      reduced={reduced}
      className={className ? `${styles.swap} ${className}` : styles.swap}
      order="enter-first"
      onEnter={(el) => enterItems(el)}
      onExit={(el) => void el.animate(EXIT, { duration: 260, easing: EASE, fill: "forwards" })}
    >
      {children}
    </Crossfade>
  );
}

/**
 * Text that rises into its new value: the old words lift and blur away above while the new ones
 * come up from below. The outgoing copy is lifted out of React's tree and placed where it stood in the parent.
 */
export function TextSwap({ text, reduced, className }: { text: string; reduced: boolean; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const parent = useMemo(() => ({ get current() { return ref.current?.parentElement ?? null; } }), []);
  useGhostSwap(parent, text, reduced, {
    enter: (el) => el.animate(ENTER, { duration: 320, easing: EASE, fill: "backwards" }),
    exit: (ghost) => ghost.animate(EXIT, { duration: 240, easing: EASE, fill: "forwards" }).finished,
    ghostClassName: styles.ghost,
  });
  return (
    <span ref={ref} key={text} data-swap="" className={className}>
      {text}
    </span>
  );
}
