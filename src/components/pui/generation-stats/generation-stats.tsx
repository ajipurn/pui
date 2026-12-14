import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { Breakdown, type Timing } from "./breakdown";
import { Counter } from "./counter";
import { PROVIDER_MARKS } from "./marks";
import { announcement, costBreakdown, formatMs, formatSpeed, formatTokens, formatUsd, measureSpeed, settledSpeed, statsJson, statusLabel } from "./model";
import { useOnScreen } from "./motion";
import { Reveal } from "./reveal";
import { useGenerationSimulation } from "./simulation";
import { Sparkline } from "./sparkline";
import { StatusSwap } from "./status";
import type { GenerationStatsProps, GenerationStatus } from "./types";
import "../lib/pui-foundation.css";
import styles from "./generation-stats.module.css";

export { useGenerationSimulation, generationSampleRuns, type GenerationSampleRun } from "./simulation";
export type * from "./types";

const SIMULATED_NOTE = "Simulated run with sample rates. Nothing was sent.";
const SIMULATED_SUFFIX = " Simulated, nothing was sent.";

/**
 * A live stats strip for a streaming LLM response: the model's mark and status, then time to first token, speed
 * with a sparkline, output tokens and cost, opening into a latency and token cost breakdown. With no `status`
 * it plays the sample runs.
 */
export function GenerationStats(props: GenerationStatsProps) {
  return props.status === undefined ? <SamplePlayer {...props} /> : <StatsView {...props} status={props.status} />;
}

/**
 * The self-playing preview. It pauses off screen, cues the breakdown open after each run until someone interacts,
 * holds a settled run while someone has the breakdown open, and keeps its status region quiet until then.
 */
function SamplePlayer({ expanded, defaultExpanded = false, onExpandedChange, note, variant, className }: GenerationStatsProps) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const onScreen = useOnScreen(root);
  const [interacted, setInteracted] = useState(false);
  const [userExpanded, setUserExpanded] = useState(defaultExpanded);
  const shown = expanded ?? userExpanded;
  const sim = useGenerationSimulation({ active: onScreen && !reduced, hold: interacted && shown });
  const { frame } = sim;
  const open = expanded ?? (interacted ? userExpanded : userExpanded || sim.cueOpen);

  return (
    <StatsView
      {...frame}
      variant={variant}
      className={className}
      note={note ?? SIMULATED_NOTE}
      expanded={open}
      onExpandedChange={(next) => {
        setInteracted(true);
        setUserExpanded(next);
        onExpandedChange?.(next);
      }}
      onRetry={() => {
        setInteracted(true);
        sim.retry();
      }}
      rootRef={root}
      quiet={interacted ? undefined : SIMULATED_NOTE}
      suffix={SIMULATED_SUFFIX}
      onInteract={() => setInteracted(true)}
    />
  );
}

interface ViewProps extends GenerationStatsProps {
  status: GenerationStatus;
  rootRef?: RefObject<HTMLDivElement | null>;
  /** While set, the status region says this instead of following the status. */
  quiet?: string;
  suffix?: string;
  onInteract?: () => void;
}

/** Speed as of the latest chunk: measured when outputTokens grows, so it holds still between chunks. */
function useChunkSpeed(status: GenerationStatus, outputTokens: number, startedAt?: number, ttftMs?: number) {
  const [speed, setSpeed] = useState<number | null>(null);
  const last = useRef(outputTokens);
  useEffect(() => {
    if (status === "waiting" || status === "idle" || outputTokens < last.current) setSpeed(null);
    else if (status === "streaming" && outputTokens > last.current && startedAt != null && ttftMs != null) {
      const measured = measureSpeed(outputTokens, Date.now() - startedAt - ttftMs);
      if (measured != null) setSpeed(measured);
    }
    last.current = outputTokens;
  }, [status, outputTokens, startedAt, ttftMs]);
  return speed;
}

function StatsView({
  status,
  model,
  startedAt,
  usage = {},
  pricing,
  speedSamples,
  error,
  onRetry,
  variant = "card",
  expanded: controlled,
  defaultExpanded = false,
  onExpandedChange,
  note,
  className,
  rootRef,
  quiet,
  suffix = "",
  onInteract,
}: ViewProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const panelId = `${id}-panel`;
  const [inner, setInner] = useState(defaultExpanded);
  const expanded = controlled ?? inner;
  const outputTokens = usage.outputTokens ?? 0;
  const measured = useChunkSpeed(status, outputTokens, startedAt, usage.ttftMs);
  const speed = settledSpeed(usage, measured);
  const costs = costBreakdown(usage, pricing);
  const cost = costs.totalCost;
  const name = model?.name ?? "Response";
  const mark = model?.provider ? PROVIDER_MARKS[model.provider] : undefined;

  const live = status === "waiting" || status === "streaming";
  const ttft: Timing = { value: usage.ttftMs ?? null, clock: usage.ttftMs == null && status === "waiting" && startedAt != null ? startedAt : null };
  const total: Timing = { value: usage.durationMs ?? null, clock: usage.durationMs == null && status === "streaming" && startedAt != null ? startedAt : null };
  const generation: Timing = {
    value: usage.durationMs != null && usage.ttftMs != null ? usage.durationMs - usage.ttftMs : null,
    clock: usage.durationMs == null && status === "streaming" && startedAt != null && usage.ttftMs != null ? startedAt + usage.ttftMs : null,
  };
  // Read at render, which happens on every chunk while streaming.
  const elapsed = live && startedAt != null ? Date.now() - startedAt : 0;
  const barTtft = usage.ttftMs ?? (status === "waiting" ? elapsed : 0);
  const barGen = generation.value ?? (generation.clock != null ? Math.max(0, elapsed - (usage.ttftMs ?? 0)) : 0);

  const message = quiet ?? (announcement({ status, name, usage, speed, cost, error }) + (status === "streaming" || status === "idle" ? "" : suffix)).trim();

  const toggle = () => {
    const next = !expanded;
    if (controlled === undefined) setInner(next);
    onExpandedChange?.(next);
  };

  const stat = (label: string, value: ReactNode) => (
    <div className={styles.cell}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>{value}</dd>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={[styles.root, variant === "inline" ? styles.inline : styles.card, className].filter(Boolean).join(" ")}
      data-status={status}
      data-open={expanded || undefined}
      role="group"
      aria-labelledby={labelId}
    >
      <div className={styles.head}>
        {mark && <mark.Mark className={styles.mark} style={mark.color ? { color: mark.color } : undefined} />}
        <span id={labelId} className={styles.model}>
          {name}
          <span className={styles.srOnly}> stats</span>
        </span>
        <span className={styles.status}>
          <StatusSwap status={status} label={statusLabel(status, usage.durationMs)} />
        </span>
      </div>
      <dl className={styles.stats}>
        {stat(
          "First token",
          <>
            <Counter className={styles.num} value={ttft.value} clock={ttft.clock} format={formatMs} />
            <span className={styles.unitInline}>to first token</span>
          </>,
        )}
        {stat(
          "Speed",
          <>
            <Counter className={styles.num} value={speed} format={formatSpeed} />
            <span className={styles.unit}>tok/s</span>
            <Sparkline
              status={status}
              outputTokens={outputTokens}
              samples={speedSamples}
              className={styles.spark}
              baseClassName={styles.sparkBase}
              lineClassName={styles.sparkLine}
              dotClassName={styles.sparkDot}
            />
          </>,
        )}
        {stat(
          "Output tokens",
          <>
            <Counter className={styles.num} value={status === "idle" ? null : outputTokens} format={formatTokens} />
            <span className={styles.unitInline}>tokens</span>
          </>,
        )}
        {stat("Cost", <Counter className={styles.num} value={cost ?? null} format={formatUsd} step={0.000001} />)}
      </dl>
      <button
        type="button"
        className={`${styles.button} ${styles.ghost} ${styles.toggle}`}
        aria-expanded={expanded}
        aria-controls={panelId}
        aria-label={expanded ? "Hide details" : "Show details"}
        onClick={toggle}
      >
        <span className={styles.labelPhase}>
          <span className={styles.toggleLabel}>Details</span>
          <svg className={styles.chevron} width="var(--pui-icon-md)" height="var(--pui-icon-md)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--pui-icon-stroke, 2)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>
      <Reveal open={status === "error"} className={styles.errorClip}>
        <div className={styles.error}>
          <svg className={styles.errorIcon} width="var(--pui-icon-md)" height="var(--pui-icon-md)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--pui-icon-stroke, 2)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" x2="12" y1="8" y2="12" />
            <line x1="12" x2="12.01" y1="16" y2="16" />
          </svg>
          <p className={styles.errorText}>{error ?? "The request failed."}</p>
          {onRetry && (
            <button type="button" className={`${styles.button} ${styles.secondary} ${styles.retry}`} onClick={onRetry}>
              <span className={styles.labelPhase}>
                <svg width="var(--pui-icon-xs)" height="var(--pui-icon-xs)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--pui-icon-stroke, 2)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                Retry
              </span>
            </button>
          )}
        </div>
      </Reveal>
      <Reveal open={expanded} id={panelId} className={styles.panelClip}>
        <Breakdown
          ttft={ttft}
          generation={generation}
          total={total}
          bar={{ ttft: barTtft, generation: barGen }}
          costs={costs}
          note={note}
          copyText={statsJson(model, status, usage, speed, cost)}
          onCopy={() => onInteract?.()}
        />
      </Reveal>
      <span className={styles.srOnly} role="status" aria-live="polite">
        {message}
      </span>
    </div>
  );
}
