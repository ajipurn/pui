import { FIRST_DAY, METRICS, type Metric, type Range } from "./metric-data";

/** Index of "today", the last day of every series. */
export const LAST = METRICS[0].series.length - 1;

const DAY = 86_400_000;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const dateOf = (i: number) => new Date(FIRST_DAY + i * DAY);

export function dayLabel(i: number, withYear = false) {
  const d = dateOf(i);
  const day = `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
  return withYear ? `${day}, ${d.getUTCFullYear()}` : day;
}

export const windowStart = (range: Range) => LAST - range.days + 1;

/** The points a scrubber stops at and the table lists: every day, or every week back from today. */
export function scrubPoints(range: Range) {
  const start = windowStart(range);
  const out: number[] = [];
  for (let i = LAST; i >= start; i -= range.step) out.unshift(i);
  return out;
}

/** Card sparklines: the window's points, with the comparison day in front for the weekly view. */
export const sparkPoints = (range: Range) =>
  range.step === 1 ? scrubPoints(range) : [LAST - range.days, ...scrubPoints(range)];

export function windowLabel(range: Range) {
  const start = windowStart(range);
  const years = dateOf(start).getUTCFullYear() !== dateOf(LAST).getUTCFullYear();
  return `${dayLabel(start, years)} – ${dayLabel(LAST, years)}`;
}

export type Tone = "good" | "bad" | "flat";

export interface Comparison {
  /** "+1.2%", "−1.1 pts", "0.0 pts" */
  text: string;
  /** "up 1.2%", "down 1.1 points" */
  words: string;
  tone: Tone;
}

export function compare(metric: Metric, value: number, base: number): Comparison {
  const delta = metric.change === "relative" ? (value / base - 1) * 100 : value - base;
  const size = Math.abs(delta).toFixed(1);
  const tone: Tone = size === "0.0" ? "flat" : delta > 0 ? "good" : "bad";
  const sign = tone === "good" ? "+" : tone === "bad" ? "−" : "";
  const unit = metric.change === "relative" ? "%" : " pts";
  const wordUnit = metric.change === "relative" ? "%" : " points";
  return {
    text: `${sign}${size}${unit}`,
    words: tone === "flat" ? "unchanged" : `${tone === "good" ? "up" : "down"} ${size}${wordUnit}`,
    tone,
  };
}

/** The window's comparison: today against the same day one window earlier. */
export const windowChange = (metric: Metric, range: Range) =>
  compare(metric, metric.series[LAST], metric.series[LAST - range.days]);

export const agoLabel = (range: Range) => `${range.span} ago`;

export interface Domain {
  lo: number;
  hi: number;
  step: number;
}

const STEPS = [1, 1.5, 2, 2.5, 3, 4, 5];
const TICKS = 5;
const PAD = 0.03;

/**
 * A y domain of five evenly spaced ticks on a readable step that covers the window and its
 * comparison line with a little air. Steps the tick format would have to round are skipped.
 */
export function niceDomain(metric: Metric, range: Range): Domain {
  const s = metric.series;
  let min = Infinity;
  let max = -Infinity;
  for (let i = windowStart(range); i <= LAST; i++) {
    for (const v of [s[i], s[i - range.days]]) {
      if (v < min) min = v;
      if (v > max) max = v;
    }
  }
  const pad = (max - min) * PAD || Math.abs(max) * 0.01 || 1;
  min -= pad;
  max += pad;
  const raw = (max - min) / (TICKS - 1);
  const mag = 10 ** Math.floor(Math.log10(raw));
  for (const scale of [mag / 10, mag, mag * 10, mag * 100]) {
    for (const m of STEPS) {
      const step = m * scale;
      const units = step / metric.tickUnit;
      if (step < raw - 1e-9 || Math.abs(units - Math.round(units)) > 1e-6 || units < 1) continue;
      const lo = Math.floor(min / step + 1e-9) * step;
      const hi = lo + step * (TICKS - 1);
      if (hi >= max - 1e-9) return { lo: +lo.toFixed(6), hi: +hi.toFixed(6), step };
    }
  }
  return { lo: min, hi: max, step: (max - min) / (TICKS - 1) };
}

export interface Tick {
  index: number;
  label: string;
}

interface TickLevel {
  /** Typical days between ticks, for spacing. */
  days: number;
  at: (d: Date, i: number, monday: number) => boolean;
  label: (d: Date, i: number) => string;
}

const firstOf = (d: Date) => d.getUTCDate() === 1;
const LEVELS: Record<string, TickLevel> = {
  week: { days: 7, at: (_, i, monday) => (monday - i) % 7 === 0, label: (_, i) => dayLabel(i) },
  fortnight: { days: 14, at: (_, i, monday) => (monday - i) % 14 === 0, label: (_, i) => dayLabel(i) },
  half: { days: 365.25 / 24, at: (d) => d.getUTCDate() === 1 || d.getUTCDate() === 15, label: (_, i) => dayLabel(i) },
  month: { days: 365.25 / 12, at: firstOf, label: (d) => MONTHS[d.getUTCMonth()] },
  quarter: {
    days: 365.25 / 4,
    at: (d) => firstOf(d) && d.getUTCMonth() % 3 === 0,
    label: (d) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`,
  },
};
const DAILY = [LEVELS.week, LEVELS.fortnight, LEVELS.half, LEVELS.month];
const WEEKLY = [LEVELS.month, LEVELS.quarter];
/** Neighbouring ticks need about two label widths between their centres. */
const ROOM = 2;

/**
 * The finest tick level whose labels have room at this plot width: Mondays every week or two,
 * the 1st and 15th, month starts, then quarters. The coarsest level is the fallback.
 */
export function xTicks(range: Range, plotWidth: number, measure: (label: string) => number): Tick[] {
  const start = windowStart(range);
  const perDay = plotWidth / (LAST - start);
  let monday = LAST;
  while (dateOf(monday).getUTCDay() !== 1) monday--;
  const levels = range.step === 7 ? WEEKLY : DAILY;
  let ticks: Tick[] = [];
  for (const level of levels) {
    ticks = [];
    for (let i = start; i <= LAST; i++) {
      const d = dateOf(i);
      if (level.at(d, i, monday)) ticks.push({ index: i, label: level.label(d, i) });
    }
    const widest = Math.max(0, ...ticks.map((t) => measure(t.label)));
    if (level.days * perDay >= ROOM * widest - 0.5) break;
  }
  return ticks;
}
