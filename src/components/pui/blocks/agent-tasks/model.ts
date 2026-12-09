/** Public data shapes of the Agent tasks block and the pure helpers derived from them. */

export type Provider = "anthropic" | "openai" | "google";

export interface AgentModel {
  id: string;
  name: string;
  short: string;
  provider: Provider;
}

export interface Repository {
  name: string;
  branches: string[];
  defaultBranch: string;
}

export type TaskStatus = "queued" | "setting-up" | "running" | "ready" | "merged" | "failed" | "cancelled";

export type StepState = "done" | "active" | "failed" | "stopped";

export interface TaskStep {
  text: string;
  state: StepState;
  /** How long a finished step took. */
  seconds?: number;
  /** A longer note under the step, such as the failing assertion. */
  detail?: string;
}

export type FileChange = "added" | "modified" | "deleted";

export interface ChangedFile {
  path: string;
  change: FileChange;
  additions: number;
  deletions: number;
}

export type ChecksState = "passed" | "failed" | "pending";

export interface PullRequest {
  number: number;
  url?: string;
  state?: "open" | "merged" | "closed";
}

export interface AgentTask {
  id: string;
  title: string;
  repo: string;
  branch: string;
  baseBranch?: string;
  /** An id from `models`. */
  model: string;
  status: TaskStatus;
  /** Epoch ms. */
  startedAt: number;
  finishedAt?: number;
  /** The live line while the agent works. */
  step?: string;
  steps?: TaskStep[];
  files?: ChangedFile[];
  checks?: ChecksState;
  pullRequest?: PullRequest;
  /** Why a failed run stopped. */
  error?: string;
}

export interface StartRequest {
  prompt: string;
  repo: string;
  branch: string;
  model: string;
}

export type Filter = "all" | "running" | "review" | "merged";

export const FILTERS: { value: Filter; label: string; empty: [string, string] }[] = [
  { value: "all", label: "All", empty: ["No tasks yet", "Describe a task above. An agent works on it in the background and comes back with a branch to review."] },
  { value: "running", label: "Running", empty: ["Nothing running", "Started tasks show here while an agent works on them."] },
  { value: "review", label: "Ready for review", empty: ["Nothing to review", "Finished runs wait here until you open a pull request."] },
  { value: "merged", label: "Merged", empty: ["Nothing merged yet", "Pull requests from agent runs land here once they merge."] },
];

export const isActive = (status: TaskStatus) => status === "queued" || status === "setting-up" || status === "running";

export function inFilter(task: AgentTask, filter: Filter) {
  if (filter === "running") return isActive(task.status);
  if (filter === "review") return task.status === "ready";
  if (filter === "merged") return task.status === "merged";
  return true;
}

export const STATUS_LABEL: Record<TaskStatus, string> = {
  queued: "Queued",
  "setting-up": "Setting up environment",
  running: "Running",
  ready: "Ready for review",
  merged: "Merged",
  failed: "Failed",
  cancelled: "Cancelled",
};

export const STEP_WORD: Record<StepState, string> = { done: "Done", active: "In progress", failed: "Failed", stopped: "Stopped" };
export const CHANGE_WORD: Record<FileChange, string> = { added: "Added", modified: "Modified", deleted: "Deleted" };

/** Compact duration: 52s, 1m 52s, 9m, 1h 4m. */
export function compactDuration(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  if (s < 60) return `${s}s`;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h) return m ? `${h}h ${m}m` : `${h}h`;
  return sec ? `${m}m ${sec}s` : `${m}m`;
}

const unit = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Spoken duration: 1 minute 52 seconds, 9 minutes, 0 seconds. */
export function spokenDuration(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const parts = [h && unit(h, "hour"), m && unit(m, "minute"), (sec || s === 0) && !h && unit(sec, "second")].filter(Boolean);
  return parts.join(" ");
}

export interface DiffStat {
  additions: number;
  deletions: number;
  files: number;
}

/** Totals are always summed from the files, never passed in. */
export function diffStat(files: ChangedFile[]): DiffStat {
  return files.reduce((d, f) => ({ additions: d.additions + f.additions, deletions: d.deletions + f.deletions, files: d.files + 1 }), {
    additions: 0,
    deletions: 0,
    files: 0,
  });
}

/** Share of added lines, as whole percent for the bar. */
export function addShare({ additions, deletions }: DiffStat) {
  const total = additions + deletions;
  return total ? Math.round((additions / total) * 100) : 100;
}

const STOP_WORDS = new Set(["a", "an", "the", "to", "of", "for", "in", "on", "at", "by", "and", "or", "with", "from", "into", "onto", "our", "my", "is", "be"]);

/** A branch name from the prompt: agent/ plus its first four meaningful words. */
export function branchFor(prompt: string) {
  const words = prompt
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP_WORDS.has(w))
    .slice(0, 4);
  return `agent/${words.join("-") || "task"}`;
}

export function splitPath(path: string) {
  const cut = path.lastIndexOf("/");
  return cut < 0 ? { dir: "", base: path } : { dir: path.slice(0, cut + 1), base: path.slice(cut + 1) };
}
