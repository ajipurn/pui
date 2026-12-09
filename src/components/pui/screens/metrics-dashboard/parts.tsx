import type { Dim } from "./metrics-dashboard-data";
import { Icon, SourceLogo } from "./icons";
import type { Delta } from "./model";
import styles from "./metrics-dashboard.module.css";

/** A change with its arrow, coloured by whether it is good, and its direction in words for screen readers. */
export function DeltaBadge({ delta, compact }: { delta: Delta; compact?: boolean }) {
  return (
    <span className={styles.delta} data-good={delta.good ? "" : undefined} data-bad={delta.good ? undefined : ""} data-compact={compact ? "" : undefined}>
      <Icon name={delta.up ? "arrowUpRight" : "arrowDownRight"} size={13} stroke={2} />
      {delta.text}
      <span className={styles.srOnly}>{`${delta.up ? "up" : "down"} on the previous period`}</span>
    </span>
  );
}

/** What sits before a row's name: a referrer's logo or a country code. */
export function RowMarker({ dim, id, code }: { dim: Dim; id: string; code?: string }) {
  if (dim === "source")
    return (
      <span className={styles.rowMarker}>
        <SourceLogo id={id} logoClass={styles.logo} mutedClass={styles.logoMuted} />
      </span>
    );
  if (code)
    return (
      <span className={styles.rowMarker}>
        <span className={styles.code}>{code}</span>
      </span>
    );
  return null;
}
