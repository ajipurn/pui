import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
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
  const [exits, setExits] = useState<{ id: number; node: ReactNode }[]>([]);
  const last = useRef({ key: swapKey, node: children });
  const live = useRef<HTMLDivElement>(null);
  const seq = useRef(0);

  useLayoutEffect(() => {
    const prev = last.current;
    last.current = { key: swapKey, node: children };
    if (prev.key === swapKey || reduced) return;
    const id = ++seq.current;
    setExits((list) => [...list, { id, node: prev.node }]);
    enterItems(live.current);
  });

  return (
    <div className={`${styles.swap}${className ? ` ${className}` : ""}`}>
      <div ref={live}>{children}</div>
      {exits.map((exit) => (
        <div
          key={exit.id}
          className={styles.exit}
          aria-hidden="true"
          inert
          ref={(el) => {
            if (!el || el.dataset.leaving) return;
            el.dataset.leaving = "1";
            el.animate(EXIT, { duration: 260, easing: EASE, fill: "forwards" }).onfinish = () =>
              setExits((list) => list.filter((e) => e.id !== exit.id));
          }}
        >
          {exit.node}
        </div>
      ))}
    </div>
  );
}

/**
 * Text that rises into its new value: the old words lift and blur away above while the new ones
 * come up from below. The outgoing copy is a throwaway node outside React's tree.
 */
export function TextSwap({ text, reduced, className }: { text: string; reduced: boolean; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(text);
  useLayoutEffect(() => {
    const old = prev.current;
    prev.current = text;
    const el = ref.current;
    if (old === text || reduced || !el) return;
    const holder = el.parentElement;
    if (holder) {
      const ghost = document.createElement("span");
      ghost.className = styles.ghost;
      ghost.textContent = old;
      ghost.setAttribute("aria-hidden", "true");
      holder.appendChild(ghost);
      ghost.animate(EXIT, { duration: 240, easing: EASE, fill: "forwards" }).onfinish = () => ghost.remove();
    }
    el.animate(ENTER, { duration: 320, easing: EASE, fill: "backwards" });
  }, [text, reduced]);
  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
