/**
 * What the reels hold, as data: which reels a mode shows, what each entry reads, and how a row of entries maps to a
 * moment and back. Everything here is pure; the engine draws it and the component commits it.
 */
export type DateReelMode = "datetime" | "date" | "time";
export type ReelKind = "day" | "month" | "date" | "year" | "hour" | "minute" | "period";

export interface DateReelLabels {
  day?: string;
  month?: string;
  date?: string;
  year?: string;
  hour?: string;
  minute?: string;
  period?: string;
  /** Joins the day and the time in the summary, as in "Tomorrow at 9:00 AM". */
  at?: string;
  presets?: string;
  confirm?: string;
  pending?: string;
  done?: string;
  error?: string;
}

export const DEFAULT_LABELS: Required<DateReelLabels> = {
  day: "Day",
  month: "Month",
  date: "Day",
  year: "Year",
  hour: "Hour",
  minute: "Minute",
  period: "AM or PM",
  at: "at",
  presets: "Quick picks",
  confirm: "Schedule",
  pending: "Scheduling",
  done: "Scheduled",
  error: "Try again",
};

export interface Calendar {
  mode: DateReelMode;
  locale: string;
  /** Start of today. */
  today: Date;
  /** First and last selectable days, at midnight. */
  min: Date;
  max: Date;
  minuteStep: number;
  hourCycle: 12 | 24;
  labels: Required<DateReelLabels>;
}

export interface Reel {
  kind: ReelKind;
  label: string;
  count: number;
  /** Hours, minutes and months wrap around; days, years and the period stop at their ends. */
  cyclic: boolean;
  align: "start" | "end";
  /** Entries per Page up or Page down. */
  page: number;
  /** The drawn entry. */
  text: (i: number) => string;
  valueText: (i: number) => string;
  /** Lowercase words that typing can match. */
  keys: (i: number) => string[];
  /** Every distinct shape an entry takes, digits masked, so the reel sizes to its widest entry. */
  sizer: string[];
}

const DAY_MS = 86_400_000;

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const daysBetween = (a: Date, b: Date) => Math.round((startOfDay(b).getTime() - startOfDay(a).getTime()) / DAY_MS);
const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const pad2 = (n: number) => String(n).padStart(2, "0");
const mask = (s: string) => s.replace(/\d/g, "0");

/** Intl formatters are slow to build, so each locale and shape is built once. */
const formats = new Map<string, Intl.DateTimeFormat>();
function fmt(locale: string, options: Intl.DateTimeFormatOptions) {
  const key = locale + JSON.stringify(options);
  let f = formats.get(key);
  if (!f) formats.set(key, (f = new Intl.DateTimeFormat(locale, options)));
  return f;
}

const capitalize = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);

function periodWords(locale: string): [string, string] {
  const part = (h: number) =>
    fmt(locale, { hour: "numeric", hour12: true })
      .formatToParts(new Date(2026, 0, 1, h))
      .find((p) => p.type === "dayPeriod")?.value ?? (h < 12 ? "AM" : "PM");
  return [part(9), part(21)];
}

function relativeWord(cal: Calendar, day: Date) {
  const diff = daysBetween(cal.today, day);
  const rtf = new Intl.RelativeTimeFormat(cal.locale, { numeric: "auto" });
  if (Math.abs(diff) <= 1) return capitalize(rtf.format(diff, "day"));
  return null;
}

/** The day reel's entry: "Today", or a short weekday and date. */
export function dayText(cal: Calendar, day: Date) {
  if (daysBetween(cal.today, day) === 0) return relativeWord(cal, day)!;
  return fmt(cal.locale, { weekday: "short", month: "short", day: "numeric" }).format(day);
}

/** The summary's first line: relative words for the day, then the time. */
export function headline(cal: Calendar, value: Date) {
  const time = fmt(cal.locale, { hour: "numeric", minute: "2-digit", hourCycle: cal.hourCycle === 12 ? "h12" : "h23" }).format(value);
  if (cal.mode === "time") return time;
  const diff = daysBetween(cal.today, value);
  let day = relativeWord(cal, value);
  if (!day && cal.mode === "date") day = capitalize(new Intl.RelativeTimeFormat(cal.locale, { numeric: "auto" }).format(diff, "day"));
  if (!day && diff > 1 && diff < 7) day = fmt(cal.locale, { weekday: "long" }).format(value);
  if (!day) day = fmt(cal.locale, { weekday: "short", month: "short", day: "numeric" }).format(value);
  return cal.mode === "date" ? day : `${day} ${cal.labels.at} ${time}`;
}

/** The summary's second line: the full date. */
export function detail(cal: Calendar, value: Date) {
  return fmt(cal.locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(value);
}

function numberReel(kind: ReelKind, label: string, count: number, text: (i: number) => string, page: number, align: "start" | "end"): Reel {
  return {
    kind,
    label,
    count,
    cyclic: true,
    align,
    page,
    text,
    valueText: text,
    keys: (i) => [text(i)],
    sizer: [...new Set(Array.from({ length: count }, (_, i) => mask(text(i))))],
  };
}

export function buildReels(cal: Calendar): Reel[] {
  const { labels, locale } = cal;
  const reels: Reel[] = [];
  if (cal.mode === "datetime") {
    const count = daysBetween(cal.min, cal.max) + 1;
    const day = (i: number) => addDays(cal.min, i);
    const long = fmt(locale, { weekday: "long" });
    reels.push({
      kind: "day",
      label: labels.day,
      count,
      cyclic: false,
      align: "end",
      page: 7,
      text: (i) => dayText(cal, day(i)),
      valueText: (i) => dayText(cal, day(i)),
      keys: (i) => [dayText(cal, day(i)).toLowerCase(), String(day(i).getDate()), long.format(day(i)).toLowerCase()],
      sizer: [...new Set(Array.from({ length: count }, (_, i) => mask(dayText(cal, day(i)))))],
    });
  }
  if (cal.mode === "date") {
    const month = fmt(locale, { month: "short" });
    const monthLong = fmt(locale, { month: "long" });
    const names = Array.from({ length: 12 }, (_, m) => month.format(new Date(2026, m, 1)));
    reels.push({
      kind: "month",
      label: labels.month,
      count: 12,
      cyclic: true,
      align: "end",
      page: 3,
      text: (i) => names[i],
      valueText: (i) => monthLong.format(new Date(2026, i, 1)),
      keys: (i) => [names[i].toLowerCase(), monthLong.format(new Date(2026, i, 1)).toLowerCase()],
      sizer: [...new Set(names)],
    });
    reels.push(numberReel("date", labels.date, 31, (i) => String(i + 1), 7, "end"));
    const first = cal.min.getFullYear();
    const years = cal.max.getFullYear() - first + 1;
    reels.push({ ...numberReel("year", labels.year, years, (i) => String(first + i), 10, "start"), cyclic: false });
  }
  if (cal.mode !== "date") {
    if (cal.hourCycle === 12) reels.push(numberReel("hour", labels.hour, 12, (i) => String(i === 0 ? 12 : i), 3, "end"));
    else reels.push(numberReel("hour", labels.hour, 24, (i) => pad2(i), 6, "end"));
    const step = cal.minuteStep;
    reels.push(numberReel("minute", labels.minute, 60 / step, (i) => pad2(i * step), Math.max(1, Math.round(15 / step)), "start"));
    if (cal.hourCycle === 12) {
      const words = periodWords(locale);
      reels.push({
        kind: "period",
        label: labels.period,
        count: 2,
        cyclic: false,
        align: "start",
        page: 1,
        text: (i) => words[i],
        valueText: (i) => words[i],
        keys: (i) => [words[i].toLowerCase()],
        sizer: words,
      });
    }
  }
  return reels;
}

/** Where each reel stands for a moment. Out-of-range days clamp to the ends. */
export function indicesOf(cal: Calendar, reels: Reel[], value: Date): number[] {
  return reels.map((r) => {
    switch (r.kind) {
      case "day":
        return Math.min(r.count - 1, Math.max(0, daysBetween(cal.min, value)));
      case "month":
        return value.getMonth();
      case "date":
        return value.getDate() - 1;
      case "year":
        return Math.min(r.count - 1, Math.max(0, value.getFullYear() - cal.min.getFullYear()));
      case "hour":
        return cal.hourCycle === 12 ? value.getHours() % 12 : value.getHours();
      case "minute":
        return Math.floor(value.getMinutes() / cal.minuteStep);
      case "period":
        return value.getHours() >= 12 ? 1 : 0;
    }
  });
}

/** The moment a row of entries reads. A day past the month's end reads as the month's last day. */
export function dateOf(cal: Calendar, reels: Reel[], indices: number[], base: Date): Date {
  let y = base.getFullYear();
  let m = base.getMonth();
  let d = base.getDate();
  let h = base.getHours();
  let min = base.getMinutes();
  let pm = h >= 12;
  let hour12: number | null = null;
  reels.forEach((r, k) => {
    const i = indices[k];
    switch (r.kind) {
      case "day": {
        const day = addDays(cal.min, i);
        [y, m, d] = [day.getFullYear(), day.getMonth(), day.getDate()];
        break;
      }
      case "month":
        m = i;
        break;
      case "date":
        d = i + 1;
        break;
      case "year":
        y = cal.min.getFullYear() + i;
        break;
      case "hour":
        if (cal.hourCycle === 12) hour12 = i;
        else h = i;
        break;
      case "minute":
        min = i * cal.minuteStep;
        break;
      case "period":
        pm = i === 1;
        break;
    }
  });
  if (hour12 !== null) h = hour12 + (pm ? 12 : 0);
  if (cal.mode === "date") [h, min] = [0, 0];
  return new Date(y, m, Math.min(d, daysInMonth(y, m)), h, min);
}

/** In date mode, days that do not exist in the shown month are dimmed. */
export function isDimmed(cal: Calendar, reels: Reel[], shown: number[], reel: number, entry: number) {
  if (reels[reel].kind !== "date") return false;
  const month = reels.findIndex((r) => r.kind === "month");
  const year = reels.findIndex((r) => r.kind === "year");
  const y = year >= 0 ? cal.min.getFullYear() + shown[year] : 2026;
  return entry + 1 > daysInMonth(y, shown[month]);
}

/** The last real day for the shown month, when the date reel rests past it. */
export function lastRealDay(cal: Calendar, reels: Reel[], indices: number[]) {
  const date = reels.findIndex((r) => r.kind === "date");
  if (date < 0) return null;
  const month = reels.findIndex((r) => r.kind === "month");
  const year = reels.findIndex((r) => r.kind === "year");
  const last = daysInMonth(cal.min.getFullYear() + indices[year], indices[month]) - 1;
  return indices[date] > last ? { reel: date, index: last } : null;
}
