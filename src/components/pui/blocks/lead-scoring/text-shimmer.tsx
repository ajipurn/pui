import styles from "./text-shimmer.module.css";

/** Text with a highlight band sweeping across it while work is in progress. */
export function TextShimmer({ children }: { children: string }) {
  return (
    <span className={styles.shimmer} data-state="active" aria-busy="true">
      <span className={styles.stage}>
        <span className={styles.label}>{children}</span>
      </span>
    </span>
  );
}
