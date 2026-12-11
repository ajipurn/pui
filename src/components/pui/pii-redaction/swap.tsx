import type { ReactNode } from "react";
import { Swap as Crossfade } from "../lib/swap";
import styles from "./pii-redaction.module.css";

/**
 * Crossfades content in place when `swapKey` changes: the old item fades out in 100ms on top while the new one
 * fades in over 150ms in the flow, so the slot takes the new size at once and nothing slides.
 */
export function Swap({ swapKey, children, className }: { swapKey: string; children: ReactNode; className?: string }) {
  return (
    <Crossfade swapKey={swapKey} className={className ? `${styles.swap} ${className}` : styles.swap} itemClassName={styles.swapItem} order="enter-first">
      {children}
    </Crossfade>
  );
}
