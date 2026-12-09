import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { Count } from "./count";
import { aboutDuration, duration, fixed1, money, runText, sparkScale } from "./eval-math";
import { ArrowDownIcon, ArrowUpIcon } from "./icons";
import { TextShimmer } from "./text-shimmer";
import type { EvalRunRecord } from "./types";
import styles from "./eval-suite.module.css";

export type Status = "idle" | "running" | "stopped" | "done" | "failed";
export type Tone = "up" | "down" | "flat";

export const toneOf = (delta: number): Tone => (Math.abs(delta) < 0.05 ? "flat" : delta > 0 ? "up" : "down");

/** An arrow and a change in points, in green or red. */
export function Delta({ value, suffix = "" }: { value: number; suffix?: string }) {
  const dir = toneOf(value);
  const Icon = value < 0 ? ArrowDownIcon : ArrowUpIcon;
  return (
    <span className={styles.delta} data-dir={dir}>
      {dir !== "flat" && <Icon className={styles.deltaIcon} />}
      <span>
        {fixed1(Math.abs(value))}
        {suffix}
      </span>
    </span>
  );
}

const pointsWords = (delta: number, against: string) =>
  toneOf(delta) === "flat" ? `level with ${against}` : `${delta > 0 ? "up" : "down"} ${fixed1(Math.abs(delta))} points against ${against}`;

interface ScoreProps {
  status: Status;
  run: number;
  score: number;
  baselineScore: number;
  scored: number;
  total: number;
  baselineVersion: string;
}

export function ScoreStat({ status, run, score, baselineScore, scored, total, baselineVersion }: ScoreProps) {
  const delta = score - baselineScore;
  const done = status === "done";
  return (
    <div>
      <div className={styles.statLabel}>
        {status === "running" ? (
          <span className={styles.scoring}>
            <TextShimmer>Scoring</TextShimmer>
            <span className={styles.scoringCount}>
              {scored} of {total}
            </span>
          </span>
        ) : (
          <span>{status === "stopped" ? `Partial score, ${scored} of ${total}` : "Score"}</span>
        )}
      </div>
      <div className={styles.scoreLine}>
        {status === "idle" ? (
          <span className={styles.scoreEmpty}>Not run yet</span>
        ) : (
          <span className={styles.score}>
            <Count value={score} format={fixed1} run={run} step={0.1} />
            <span className={styles.scoreUnit}>%</span>
          </span>
        )}
        <span className={styles.scoreDelta} data-on={done || undefined} aria-hidden={done ? undefined : true}>
          <Delta value={delta} suffix=" pts" />
          <span className={styles.srOnly}>{pointsWords(delta, baselineVersion)}</span>
        </span>
      </div>
      <div className={styles.baselineLine}>
        <span className={styles.ghostKey} aria-hidden="true" />
        <span>
          {baselineVersion} scored {fixed1(baselineScore)}%
        </span>
      </div>
    </div>
  );
}

interface CostProps {
  status: Status;
  run: number;
  costUsd: number;
  seconds: number;
  estimate?: { costUsd: number; seconds: number };
}

export function CostStat({ status, run, costUsd, seconds, estimate }: CostProps) {
  const idle = status === "idle";
  return (
    <dl className={styles.costStat}>
      <div>
        <dt className={styles.statLabel}>Cost</dt>
        <dd className={styles.costValue} data-estimate={idle || undefined}>
          {idle ? (estimate ? `About ${money(estimate.costUsd)}` : "–") : <Count value={costUsd} format={money} run={run} step={0.01} />}
        </dd>
      </div>
      <div>
        <dt className={styles.statLabel}>Time</dt>
        <dd className={styles.costValue} data-estimate={idle || undefined}>
          {idle ? (estimate ? aboutDuration(estimate.seconds) : "–") : duration(seconds)}
        </dd>
      </div>
    </dl>
  );
}

interface SparkProps {
  runs: EvalRunRecord[];
  version: string;
  /** The current run's score once it has finished. */
  current: number | null;
  baselineScore: number;
}

const SHOWN = 7;

/**
 * The last seven runs and a slot for this one. It is a slider: arrows and Home/End step through the runs and
 * read each one out, Escape returns to the latest, and hovering previews a run.
 */
export function Spark({ runs, version, current, baselineScore }: SparkProps) {
  const shown = runs.slice(-SHOWN);
  const slots = shown.length + 1;
  const latest = current === null ? shown.length - 1 : shown.length;
  const [picked, setPicked] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? picked;
  const index = active ?? latest;
  const tone = current === null ? "flat" : toneOf(current - baselineScore);
  const y = sparkScale([...shown.map((r) => r.score), ...(current === null ? [] : [current])]);
  const x = (i: number) => (slots > 1 ? (i / (slots - 1)) * 100 : 0);
  const text = (i: number) => {
    if (i < shown.length) return runText(shown[i], i === shown.length - 1);
    return current === null ? `${version} · not run` : `${version} · ${fixed1(current)}%`;
  };
  const points = shown.map((r, i) => [x(i), y(r.score)] as const);
  const line = points.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(2)} ${py.toFixed(2)}`).join(" ");
  const last = points[points.length - 1];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 };
    let next: number | null | undefined;
    if (e.key in step) next = Math.min(slots - 1, Math.max(0, index + step[e.key]));
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = slots - 1;
    else if (e.key === "Escape") next = null;
    if (next === undefined) return;
    e.preventDefault();
    setHover(null);
    setPicked(next);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const reach = current === null ? shown.length - 1 : shown.length;
    const i = Math.round(((e.clientX - box.left) / box.width) * (slots - 1));
    setHover(Math.min(reach, Math.max(0, i)));
  };

  return (
    <div className={styles.spark}>
      <div className={styles.statLabel}>
        <span>Last {slots} runs</span>
        <span className={styles.sparkReadout} aria-hidden="true">
          {text(index)}
        </span>
      </div>
      <div
        className={styles.sparkPlot}
        role="slider"
        tabIndex={0}
        aria-label="Run history"
        aria-valuemin={1}
        aria-valuemax={slots}
        aria-valuenow={index + 1}
        aria-valuetext={text(index)}
        onKeyDown={onKeyDown}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHover(null)}
      >
        <svg className={styles.sparkSvg} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className={styles.sparkLine} d={line} vectorEffect="non-scaling-stroke" />
          {current !== null && last && (
            <path
              className={styles.sparkTail}
              data-tone={tone}
              d={`M${last[0].toFixed(2)} ${last[1].toFixed(2)} L${x(shown.length).toFixed(2)} ${y(current).toFixed(2)}`}
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={0}
            />
          )}
        </svg>
        {current === null && <span className={styles.sparkSlot} style={{ left: `${x(shown.length)}%` }} aria-hidden="true" />}
        {points.map(([px, py], i) => (
          <span
            key={shown[i].id}
            aria-hidden="true"
            className={styles.sparkDot}
            data-kind={i === shown.length - 1 ? "baseline" : undefined}
            data-active={active === i || undefined}
            style={{ left: `${px}%`, top: `${py}%` }}
          />
        ))}
        {current !== null && (
          <span
            aria-hidden="true"
            className={styles.sparkDot}
            data-kind="current"
            data-tone={tone}
            data-active={active === shown.length || undefined}
            style={{ left: `${x(shown.length)}%`, top: `${y(current)}%` }}
          />
        )}
      </div>
      <div className={styles.sparkAxis} aria-hidden="true">
        <span>{shown[0]?.label}</span>
        <span>{version}</span>
      </div>
    </div>
  );
}
