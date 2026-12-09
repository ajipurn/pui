import { useLayoutEffect, useRef, type RefObject } from "react";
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
  const last = useRef<{ key: string; node: HTMLElement | null; box: { left: number; top: number; width: number } }>({
    key: swapKey,
    node: null,
    box: { left: 0, top: 0, width: 0 },
  });
  useLayoutEffect(() => {
    const h = holder.current;
    if (!h) return;
    const node = h.querySelector<HTMLElement>(":scope > [data-swap]");
    const prev = last.current;
    const hb = h.getBoundingClientRect();
    const nb = node?.getBoundingClientRect();
    last.current = { key: swapKey, node, box: nb ? { left: nb.left - hb.left, top: nb.top - hb.top, width: nb.width } : prev.box };
    if (prev.key === swapKey || reduced || !prev.node || !node || prev.node === node) return;
    const ghost = prev.node;
    ghost.removeAttribute("data-swap");
    ghost.setAttribute("aria-hidden", "true");
    ghost.inert = true;
    ghost.classList.add(styles.ghost);
    Object.assign(ghost.style, { left: `${prev.box.left}px`, top: `${prev.box.top}px`, width: `${prev.box.width}px` });
    h.appendChild(ghost);
    const drop = () => ghost.remove();
    swapOut(ghost, opts.fall, opts.blurOut).then(drop, drop);
    swapIn(node, opts.rise, opts.settle);
  }, [swapKey, reduced, holder, opts.rise, opts.fall, opts.blurOut, opts.settle]);
}

/** Text that swaps with a rise-and-blur whenever it changes. */
export function TextSwap({ text, reduced, className, fadeBlur }: { text: string; reduced: boolean; className?: string; fadeBlur?: number }) {
  const holder = useRef<HTMLSpanElement>(null);
  useSwap(holder, text, reduced, { rise: 5.4, fall: -4.2, blurOut: fadeBlur });
  return (
    <span ref={holder} className={className ? `${styles.swap} ${className}` : styles.swap} aria-hidden="true">
      <span key={text} data-swap="" className={styles.swapText}>
        {text}
      </span>
    </span>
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
