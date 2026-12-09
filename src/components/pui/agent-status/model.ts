import { PauseIcon } from "./icons";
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

const seconds = (ms: number) => Math.max(0, Math.floor(ms / 1000));

/** "0:07", the pill's timer. */
export function formatClock(ms: number) {
  const s = seconds(ms);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** "14s" or "1m 12s", in the pill's settled labels. */
export function formatShort(ms: number) {
  const s = seconds(ms);
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
}

/** "14 seconds" or "1 minute 12 seconds", for announcements. */
export function formatLong(ms: number) {
  const s = seconds(ms);
  const unit = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
  return s < 60 ? unit(s, "second") : `${unit(Math.floor(s / 60), "minute")} ${unit(s % 60, "second")}`;
}

/** A step's time: tenths once finished ("1.9s"), whole seconds while live ("2s"). */
export function formatStepTime(ms: number, live: boolean) {
  if (live) return `${seconds(ms)}s`;
  const s = ms / 1000;
  return s < 60 ? `${s.toFixed(1)}s` : formatShort(ms);
}

const countOf = (activity?: AgentActivity) => (activity?.progress ? ` ${activity.progress.value} of ${activity.progress.total}` : undefined);

export function pillView(status: AgentRunStatus, activity: AgentActivity | undefined, settled: boolean, runMs: number): PillView {
  if (settled || status === "idle") return { state: "idle", tone: "quiet", text: "Ready", timer: false, glyph: "mark" };
  switch (status) {
    case "working":
      return { state: status, tone: "live", icon: activity?.icon, text: activity?.label ?? "Working", count: countOf(activity), timer: true, glyph: "mark" };
    case "paused":
      return { state: status, tone: "quiet", icon: PauseIcon, text: "Paused", timer: true, glyph: "mark" };
    case "needs-input":
      return { state: status, tone: "plain", icon: activity?.icon, text: activity?.label ?? "Needs your approval", count: countOf(activity), timer: true, glyph: "mark" };
    case "done":
      return { state: status, tone: "plain", text: `Done in ${formatShort(runMs)}${activity?.label ? ` · ${activity.label}` : ""}`, timer: false, glyph: "check" };
    case "failed":
      return { state: status, tone: "plain", text: activity?.label ?? "Failed", timer: false, glyph: "cross" };
    case "stopped":
      return { state: status, tone: "quiet", text: `Stopped after ${formatShort(runMs)}`, timer: false, glyph: "stop" };
  }
}

/** The pill's accessible name: the agent, the activity, the count and, while the timer shows, the elapsed time. */
export function pillName(name: string, view: PillView, runMs: number, timerShown: boolean) {
  const elapsed = timerShown ? `, ${formatClock(runMs)} elapsed` : "";
  return `${name}: ${view.text}${view.count ?? ""}${elapsed}`;
}

/** The polite announcement: each new activity and the outcome, never a tick of the count or the timer. */
export function announcement(name: string, view: PillView, activity: AgentActivity | undefined, runMs: number, notice?: string) {
  const base =
    view.state === "done"
      ? `${name}: done in ${formatLong(runMs)}${activity?.label ? `, ${activity.label}` : ""}`
      : view.state === "stopped"
        ? `${name}: stopped after ${formatLong(runMs)}`
        : `${name}: ${view.text}`;
  return notice ? `${base}. ${notice}` : base;
}

const finished = (steps: AgentStep[]) => steps.filter((s) => s.status === "done" || s.status === "skipped").length;

/** The panel's progress: "Step 3 of 6" while a step is current, "6 of 6 steps" once settled. */
export function progressOf(steps: AgentStep[], live: boolean) {
  const total = steps.length;
  const done = finished(steps);
  const current = steps.findIndex((s) => s.status === "active" || s.status === "waiting" || s.status === "failed");
  return {
    total,
    done,
    meta: live && current >= 0 ? `Step ${current + 1} of ${total}` : `${done} of ${total} steps`,
    valueText: `${done} of ${total} steps finished`,
  };
}

/** How full a step's progress segment is. */
export function segmentFill(step: AgentStep, activity?: AgentActivity) {
  if (step.status === "done" || step.status === "skipped" || step.status === "failed") return 1;
  if (step.status === "active" && activity?.progress) return activity.progress.value / activity.progress.total;
  return 0;
}

export const toMs = (t?: number | Date) => (t == null ? undefined : typeof t === "number" ? t : t.getTime());
