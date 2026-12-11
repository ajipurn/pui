import { useLayoutEffect, type RefObject } from "react";
import { TextSwap as GhostTextSwap, useGhostSwap } from "../../lib/swap";
import { SPRING, swapIn, swapOut, useLatest } from "./motion";
import styles from "./team-members.module.css";

interface SwapOptions {
  rise?: number;
  fall?: number;
  blurOut?: number;
  settle?: "ease" | "spring";
}

/**
 * Cross-fades a holder's content whenever `swapKey` changes. The live child is marked `data-swap`; the node
 * React just removed comes back as an inert ghost at the spot it left and lifts away, while the new one rises
 * in. Nothing waits on the exit, so the new layout settles at once.
 */
export function useSwap(holder: RefObject<HTMLElement | null>, swapKey: string, reduced: boolean, opts: SwapOptions = {}) {
  useGhostSwap(holder, swapKey, reduced, {
    enter: (el) => swapIn(el, opts.rise, opts.settle),
    exit: (ghost) => swapOut(ghost, opts.fall, opts.blurOut),
    ghostClassName: styles.ghost,
  });
}

/** Text that swaps with a rise-and-blur whenever it changes. */
export function TextSwap({ text, reduced, className, fadeBlur }: { text: string; reduced: boolean; className?: string; fadeBlur?: number }) {
  return (
    <GhostTextSwap
      text={text}
      reduced={reduced}
      className={className ? `${styles.swap} ${className}` : styles.swap}
      textClassName={styles.swapText}
      aria-hidden
      enter={(el) => swapIn(el, 5.4)}
      exit={(ghost) => swapOut(ghost, -4.2, fadeBlur)}
      ghostClassName={styles.ghost}
    />
  );
}

/**
 * Lets `outer` follow `inner`'s height on the spring: a ResizeObserver catches every change (a message that
 * wraps, chips that spill onto a new line) and morphs from wherever the height stands.
 */
export function useAutoHeight(outer: RefObject<HTMLElement | null>, inner: RefObject<HTMLElement | null>, reduced: boolean) {
  const reducedRef = useLatest(reduced);
  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    let height = i.offsetHeight;
    let anim: Animation | null = null;
    const ro = new ResizeObserver(() => {
      const next = i.offsetHeight;
      if (Math.abs(next - height) < 0.5) return;
      const from = anim ? o.getBoundingClientRect().height : height;
      anim?.cancel();
      anim = null;
      height = next;
      if (reducedRef.current) return;
      anim = o.animate([{ height: `${from}px` }, { height: `${next}px` }], SPRING);
      anim.onfinish = () => (anim = null);
    });
    ro.observe(i);
    return () => ro.disconnect();
  }, [outer, inner, reducedRef]);
}
