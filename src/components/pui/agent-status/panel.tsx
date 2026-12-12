import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { Button, IconButton } from "../button/button";
import { ArrowUpRightIcon, CheckIcon } from "./icons";
import { formatStepTime, progressOf, segmentFill, toMs } from "./model";
import type { AgentActivity, AgentStep } from "./types";
import styles from "./agent-status.module.css";

export interface PanelAction {
  key: string;
  label: string;
  icon: ReactNode;
  variant: "primary" | "secondary";
  run: () => void;
}

interface PanelProps {
  id: string;
  /** False while closing: the content fades out faster than it came in. */
  open: boolean;
  name: string;
  steps: AgentStep[];
  activity?: AgentActivity;
  /** A step is current (live states), so the meta reads "Step 3 of 6". */
  live: boolean;
  working: boolean;
  /** The run's own current time, frozen while paused. */
  at: number;
  maxSteps: number;
  primary?: PanelAction;
  secondary?: PanelAction;
  onOpenRun?: () => void;
  compact: boolean;
  ref?: Ref<HTMLDivElement>;
}

const OPENED_MS = 1600;

/** The floating panel: progress, the latest steps and the run's controls. */
export function Panel({ id, open, name, steps, activity, live, working, at, maxSteps, primary, secondary, onOpenRun, compact, ref }: PanelProps) {
  const progress = progressOf(steps, live);
  const shown = steps.filter((s) => s.status !== "pending").slice(-maxSteps);
  // Steps that were already listed when the panel opened appear at once; later ones fade in.
  const known = useRef<Set<string> | null>(null);
  if (!known.current) known.current = new Set(shown.map((s) => s.id));
  useEffect(() => {
    for (const s of shown) known.current!.add(s.id);
  });
  // Open run confirms with a check for a moment after it is pressed.
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (!opened) return;
    const t = setTimeout(() => setOpened(false), OPENED_MS);
    return () => clearTimeout(t);
  }, [opened]);
  const openRun = () => {
    onOpenRun?.();
    setOpened(true);
  };

  return (
    <div ref={ref} id={id} role="region" aria-label={`${name} run details`} className={styles.body} data-open={open}>
      {steps.length > 0 && (
        <div className={styles.progress}>
          <div className={styles.meta}>
            <span className={styles.agentName}>{name}</span>
            <span>{progress.meta}</span>
          </div>
          <div
            className={styles.segments}
            role="progressbar"
            aria-label="Run progress"
            aria-valuemin={0}
            aria-valuemax={progress.total}
            aria-valuenow={progress.done}
            aria-valuetext={progress.valueText}
          >
            {steps.map((s) => (
              <span key={s.id} className={styles.segment} data-status={s.status}>
                <span className={styles.segmentFill} style={{ transform: `scaleX(${segmentFill(s, activity)})` }} />
              </span>
            ))}
          </div>
        </div>
      )}
      {shown.length > 0 ? (
        <ol className={styles.steps}>
          {shown.map((s) => {
            const Icon = s.icon;
            const isNew = !known.current!.has(s.id);
            const liveStep = s.status === "active" || s.status === "waiting";
            const started = toMs(s.startedAt);
            const time = s.durationMs != null && !liveStep ? formatStepTime(s.durationMs, false) : liveStep && started != null ? formatStepTime(at - started, true) : "";
            return (
              <li key={s.id} className={styles.step} data-status={s.status} data-new={isNew || undefined}>
                <span className={styles.stepIcon}>{Icon && <Icon />}</span>
                <span className={styles.stepText}>
                  <span className={s.status === "active" && working ? `${styles.stepLabel} ${styles.shimmer}` : styles.stepLabel}>
                    {s.label}
                    {s.status === "active" && activity?.progress && <span className={styles.count}>{` ${activity.progress.value} of ${activity.progress.total}`}</span>}
                  </span>
                </span>
                <span className={styles.stepTime}>{time}</span>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className={styles.empty}>No steps yet.</p>
      )}
      <div className={styles.footer}>
        {[primary, secondary].map(
          (a, i) =>
            a && (
              <span key={i ? "secondary" : "primary"} className={styles.slot}>
                <Button variant={a.variant} size="sm" className={a.variant === "primary" ? `${styles.action} ${styles.accentButton}` : styles.action} onClick={() => a.run()}>
                  {a.icon}
                  {a.label}
                </Button>
              </span>
            ),
        )}
        {onOpenRun &&
          (compact ? (
            <IconButton variant="ghost" size="sm" className={`${styles.iconAction} ${styles.open}`} aria-label={opened ? "Opened" : "Open run"} onClick={openRun}>
              {opened ? <CheckIcon /> : <ArrowUpRightIcon />}
            </IconButton>
          ) : (
            <Button variant="ghost" size="sm" className={`${styles.action} ${styles.open}`} onClick={openRun}>
              {opened ? (
                <>
                  <CheckIcon />
                  Opened
                </>
              ) : (
                <>
                  Open run
                  <ArrowUpRightIcon />
                </>
              )}
            </Button>
          ))}
      </div>
    </div>
  );
}
