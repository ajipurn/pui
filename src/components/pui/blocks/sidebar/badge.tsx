import styles from "./badge.module.css";

export type BadgeTone = "neutral" | "info" | "success" | "warning";

/** A small status pill. */
export function Badge({ tone, children }: { tone: BadgeTone; children: string }) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{children}</span>;
}
