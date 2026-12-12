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
export declare const DEFAULT_LABELS: Required<DateReelLabels>;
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
export declare const startOfDay: (d: Date) => Date;
export declare const addDays: (d: Date, n: number) => Date;
export declare const daysBetween: (a: Date, b: Date) => number;
/** The day reel's entry: "Today", or a short weekday and date. */
export declare function dayText(cal: Calendar, day: Date): string;
/** The summary's first line: relative words for the day, then the time. */
export declare function headline(cal: Calendar, value: Date): string;
/** The summary's second line: the full date. */
export declare function detail(cal: Calendar, value: Date): string;
export declare function buildReels(cal: Calendar): Reel[];
/** Where each reel stands for a moment. Out-of-range days clamp to the ends. */
export declare function indicesOf(cal: Calendar, reels: Reel[], value: Date): number[];
/** The moment a row of entries reads. A day past the month's end reads as the month's last day. */
export declare function dateOf(cal: Calendar, reels: Reel[], indices: number[], base: Date): Date;
/** In date mode, days that do not exist in the shown month are dimmed. */
export declare function isDimmed(cal: Calendar, reels: Reel[], shown: number[], reel: number, entry: number): boolean;
/** The last real day for the shown month, when the date reel rests past it. */
export declare function lastRealDay(cal: Calendar, reels: Reel[], indices: number[]): {
    reel: number;
    index: number;
} | null;
