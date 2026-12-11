import type { AgentActivity, AgentIcon, AgentRunStatus, AgentStep } from "./types";
export type Tone = "quiet" | "live" | "plain";
export type Glyph = "mark" | "check" | "cross" | "stop";
/** What the pill shows for one displayed state. */
export interface PillView {
    /** The displayed state: done and stopped read as idle once they settle. */
    state: AgentRunStatus;
    tone: Tone;
    icon?: AgentIcon;
    text: string;
    /** A progress count that ticks in place, " 8 of 12". */
    count?: string;
    timer: boolean;
    glyph: Glyph;
}
/** "0:07", the pill's timer. */
export declare function formatClock(ms: number): string;
/** "14s" or "1m 12s", in the pill's settled labels. */
export declare function formatShort(ms: number): string;
/** "14 seconds" or "1 minute 12 seconds", for announcements. */
export declare function formatLong(ms: number): string;
/** A step's time: tenths once finished ("1.9s"), whole seconds while live ("2s"). */
export declare function formatStepTime(ms: number, live: boolean): string;
export declare function pillView(status: AgentRunStatus, activity: AgentActivity | undefined, settled: boolean, runMs: number): PillView;
/** The pill's accessible name: the agent, the activity, the count and, while the timer shows, the elapsed time. */
export declare function pillName(name: string, view: PillView, runMs: number, timerShown: boolean): string;
/** The polite announcement: each new activity and the outcome, never a tick of the count or the timer. */
export declare function announcement(name: string, view: PillView, activity: AgentActivity | undefined, runMs: number, notice?: string): string;
/** The panel's progress: "Step 3 of 6" while a step is current, "6 of 6 steps" once settled. */
export declare function progressOf(steps: AgentStep[], live: boolean): {
    total: number;
    done: number;
    meta: string;
    valueText: string;
};
/** How full a step's progress segment is. */
export declare function segmentFill(step: AgentStep, activity?: AgentActivity): number;
export declare const toMs: (t?: number | Date) => number | undefined;
