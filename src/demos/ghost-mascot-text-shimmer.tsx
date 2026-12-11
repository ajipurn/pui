import styles from "./ghost-mascot-text-shimmer.module.css";

/** A calm highlight sweeping across the words while something is in progress. */
export function TextShimmer({ children }: { children: string }) {
  return (
    <span className={styles.shimmer} data-state="active" aria-busy="true">
      <span className={styles.stage}>
        <span className={styles.label}>{children}</span>
      </span>
    </span>
  );
}
