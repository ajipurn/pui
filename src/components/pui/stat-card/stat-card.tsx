"use client";

// pui: the Metrics dashboard screen's "Online now" card as a component: a label and a value on a resting card,
// with an optional bar history. Colours come from the --pui-* tokens; the app supplies every value.
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { AnimatedCounter } from "../lib/animated-counter";
import "../lib/pui-foundation.css";
import styles from "./stat-card.module.css";

export interface StatCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Drawn before the label: an icon or a status dot. */
  icon?: ReactNode;
  label: ReactNode;
  /** A number rolls to each new value like an odometer; any other node renders as is. */
  value: ReactNode | number;
  /** Bar heights from 0 to 1, oldest first. The newest bar is drawn solid. */
  bars?: readonly number[];
  /** Labels under the bars: the start, then the end. */
  axis?: readonly [ReactNode, ReactNode];
}

const height = (v: number) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0).toFixed(3);

export function StatCard({ icon, label, value, bars, axis, className, ...props }: StatCardProps) {
  return (
    <div role="group" {...props} className={className ? `${styles.card} ${className}` : styles.card}>
      <div className={styles.head}>
        {icon ? <span className={styles.icon}>{icon}</span> : null}
        <span className={styles.label}>{label}</span>
        <span className={styles.value} aria-live="polite">
          {typeof value === "number" ? <AnimatedCounter value={String(value)} /> : value}
        </span>
      </div>
      {bars?.length ? (
        <div className={styles.bars} aria-hidden="true">
          {bars.map((v, i) => (
            <span key={i} style={{ "--h": height(v) } as CSSProperties} />
          ))}
        </div>
      ) : null}
      {axis ? (
        <div className={styles.axis} aria-hidden="true">
          <span>{axis[0]}</span>
          <span>{axis[1]}</span>
        </div>
      ) : null}
    </div>
  );
}
