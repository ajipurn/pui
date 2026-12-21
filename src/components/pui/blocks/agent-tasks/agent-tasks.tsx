"use client";

import { command } from "../../lib/keyboard";
import { isComposing } from "@ui-sdk/core";
import "../../lib/pui-foundation.css";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Button } from "../../button/button";
import { DropdownMenu, type DropdownRadioOption } from "../../dropdown-menu/dropdown-menu";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import { SegmentedControl, type Segment } from "../../segmented-control/segmented-control";
import { ArrowUp, ChevronDown, GitBranch, GitHubMark, ProviderMark, Undo } from "./icons";
import { FILTERS, inFilter, isActive, type AgentModel, type AgentTask, type Filter, type Repository, type StartRequest, type TaskStatus } from "./model";
import { slideHeight, stopSlide, usePresence } from "./motion";
import { TaskCard, type CardEnter, type PrPhase } from "./task-card";
import { RollingCount, Swap } from "./transitions";
import styles from "./agent-tasks.module.css";

export type {
  AgentModel,
  AgentTask,
  ChangedFile,
  ChecksState,
  FileChange,
  Filter,
  Provider,
  PullRequest,
  Repository,
  StartRequest,
  StepState,
  TaskStatus,
  TaskStep,
} from "./model";

export interface AgentTasksProps {
  /** Newest first. The block shows them as given: progress, steps, files and pull requests all come from here. */
  tasks: AgentTask[];
  /** The composer's repository choices; the first is picked until the user picks another. */
  repositories: Repository[];
  /** The composer's model choices; the first is picked until the user picks another. */
  models: AgentModel[];
  /** Start pressed with a prompt. Return a Promise to keep Start busy until it settles; a rejection shows its message and keeps the prompt. */
  onStart: (request: StartRequest) => void | Promise<void>;
  /** Shows Create pull request on finished tasks. Busy while the returned Promise runs, Try again after a rejection. The pull request arrives on `task.pullRequest`. */
  onCreatePullRequest?: (task: AgentTask) => void | Promise<void>;
  /** Shows Cancel on queued and running tasks. Report the stop through `task.status`. */
  onCancel?: (task: AgentTask) => void;
  /** Shows Retry on failed and cancelled tasks. */
  onRetry?: (task: AgentTask) => void;
  /** Shows Archive on finished tasks. Remove the task from `tasks`. */
  onArchive?: (task: AgentTask) => void;
  /** Offers Undo for a few seconds after an archive. Put the task back in `tasks`. */
  onRestore?: (task: AgentTask) => void;
  /** The selected filter, when the app owns it. */
  filter?: Filter;
  defaultFilter?: Filter;
  onFilterChange?: (filter: Filter) => void;
  className?: string;
}

const UNDO_MS = 6000;

/** What a finished run announces, whoever moved it there. */
const SETTLED: Partial<Record<TaskStatus, (title: string) => string>> = {
  ready: (title) => `${title} is ready for review.`,
  failed: (title) => `${title} failed.`,
  cancelled: (title) => `Cancelled ${title}.`,
};

type FocusTarget = { id: string; target: "toggle" | "cancel" | "retry" } | "composer";

interface ChipMenuProps {
  /** Heads the menu and prefixes the chip's name, as in "Repository: pui/web". */
  label: string;
  value: string;
  options: DropdownRadioOption[];
  onValueChange: (value: string) => void;
  reduced: boolean;
}

/** A composer chip that opens pui's menu of radio options; the picked value crossfades into the chip. */
function ChipMenu({ label, value, options, onValueChange, reduced }: ChipMenuProps) {
  const current = options.find((o) => o.value === value) ?? options[0];
  if (!current) return null;
  return (
    <DropdownMenu
      align="start"
      items={[{ type: "label", label }, { type: "radio", value, onValueChange, options }]}
      trigger={
        <button type="button" className={styles.chip} aria-label={`${label}: ${current.label}`}>
          <Swap k={current.value} reduced={reduced}>
            <span className={styles.chipValue}>
              {current.icon}
              <span className={styles.chipText}>{current.label}</span>
            </span>
          </Swap>
          <ChevronDown className={styles.chipChevron} />
        </button>
      }
    />
  );
}

/** The line under the list that offers to bring back the last archived task. */
function UndoLine({ task, reduced, onUndo }: { task: AgentTask | null; reduced: boolean; onUndo: (task: AgentTask) => void }) {
  const [shown, setShown] = useState(task);
  if (task && task !== shown) setShown(task);
  const clip = useRef<HTMLDivElement>(null);
  const open = !!task;
  useLayoutEffect(() => {
    const el = clip.current;
    if (!el) return;
    if (open && el.dataset.state !== "open") {
      el.style.height = "0px";
      el.style.opacity = "0";
    }
    el.dataset.state = open ? "open" : "closed";
    slideHeight(el, open, { reduced, onDone: open ? undefined : () => setShown(null) });
  }, [open, !!shown]);
  useLayoutEffect(() => () => stopSlide(clip.current), []);
  if (!shown) return null;
  return (
    <div ref={clip} className={styles.clip} inert={!open || undefined}>
      <div className={styles.undo}>
        <span className={styles.undoText}>
          Archived <span className={styles.undoTitle}>{shown.title}</span>
        </span>
        <Button variant="secondary" size="sm" className={styles.cardButton} onClick={() => onUndo(shown)}>
          <Undo />
          Undo
        </Button>
      </div>
    </div>
  );
}

/**
 * A home for background coding agents: a composer starts a task on a repository, branch and model,
 * and each card follows it from queued to ready for review, then to a pull request. The app owns the
 * tasks: every action calls back, and the result comes back through `tasks`.
 */
export function AgentTasks({
  tasks,
  repositories,
  models,
  onStart,
  onCreatePullRequest,
  onCancel,
  onRetry,
  onArchive,
  onRestore,
  filter: filterProp,
  defaultFilter = "all",
  onFilterChange,
  className,
}: AgentTasksProps) {
  const id = useId();
  const reduced = useReducedMotion();

  const [ownFilter, setOwnFilter] = useState<Filter>(defaultFilter);
  const filter = filterProp ?? ownFilter;
  const changeFilter = (next: Filter) => {
    if (filterProp === undefined) setOwnFilter(next);
    onFilterChange?.(next);
  };

  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() => new Set());
  const [undo, setUndo] = useState<AgentTask | null>(null);
  const [prPhases, setPrPhases] = useState<Record<string, PrPhase>>({});
  const [live, setLive] = useState("");

  // The picks fall back to the first choice, so lists that load after mount (or drop the pick) still start somewhere real.
  const [prompt, setPrompt] = useState("");
  const [picked, setPicked] = useState({ repo: "", branch: "", model: "" });
  const repository = repositories.find((r) => r.name === picked.repo) ?? repositories[0];
  const repo = repository?.name ?? "";
  const branch = repository?.branches.includes(picked.branch) ? picked.branch : (repository?.defaultBranch ?? "");
  const model = (models.find((m) => m.id === picked.model) ?? models[0])?.id ?? "";
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);

  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const focusNext = useRef<FocusTarget | null>(null);

  // One shared clock ticks once a second, only while something is queued, setting up or running.
  const anyActive = tasks.some((t) => isActive(t.status));
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!anyActive) return;
    setNow(Date.now());
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(tick);
  }, [anyActive]);

  // Announce what changed in the tasks: runs that settle and pull requests that open.
  const previous = useRef(new Map(tasks.map((t) => [t.id, t])));
  useEffect(() => {
    for (const t of tasks) {
      const was = previous.current.get(t.id);
      if (!was) continue;
      const settled = SETTLED[t.status];
      if (t.pullRequest && !was.pullRequest) setLive(`Opened pull request #${t.pullRequest.number} for ${t.title}.`);
      else if (settled && was.status !== t.status && isActive(was.status)) setLive(settled(t.title));
    }
    previous.current = new Map(tasks.map((t) => [t.id, t]));
  }, [tasks]);

  useEffect(() => {
    if (!undo) return;
    const t = setTimeout(() => setUndo(null), UNDO_MS);
    return () => clearTimeout(t);
  }, [undo]);

  // Focus follows the control that replaced the pressed one, once it exists.
  useLayoutEffect(() => {
    const want = focusNext.current;
    if (!want) return;
    if (want === "composer") {
      field.current?.focus();
      focusNext.current = null;
      return;
    }
    const el = root.current?.querySelector<HTMLElement>(
      `li[data-task-id="${CSS.escape(want.id)}"]:not([data-exiting]) [data-focus="${want.target}"]:not([inert] *)`,
    );
    if (el) {
      el.focus();
      focusNext.current = null;
    }
  });

  const visible = useMemo(() => tasks.filter((t) => inFilter(t, filter)), [tasks, filter]);
  const counts = useMemo(() => Object.fromEntries(FILTERS.map((f) => [f.value, tasks.filter((t) => inFilter(t, f.value)).length])) as Record<Filter, number>, [tasks]);
  const [entries, removeEntry] = usePresence(visible, (t) => t.id);

  // Tasks first seen after mount are new: they grow in and flash. Known ones only grow back.
  const seen = useRef<Set<string> | null>(null);
  const enterFor = (taskId: string): CardEnter => (!seen.current ? "none" : seen.current.has(taskId) ? "grow" : "fresh");
  useLayoutEffect(() => {
    seen.current ??= new Set();
    for (const t of tasks) seen.current.add(t.id);
  });

  const modelOf = (modelId: string) => models.find((m) => m.id === modelId);

  const start = async () => {
    const text = prompt.trim();
    if (!text || !repo || !model || starting) return;
    setStarting(true);
    try {
      await onStart({ prompt: text, repo, branch, model });
    } catch (error) {
      setStarting(false);
      setStartError(error instanceof Error && error.message ? error.message : "The task could not start. Try again.");
      return;
    }
    setStarting(false);
    setPrompt("");
    setStartError(null);
    setLive(`Started ${text} on ${repo}.`);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void start();
  };

  const onFieldKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (isComposing(e)) return;
    if (command(e, "enter")) {
      e.preventDefault();
      void start();
    }
  };

  // The field grows with its text up to its CSS max height, then scrolls.
  useLayoutEffect(() => {
    const el = field.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight + (el.offsetHeight - el.clientHeight)}px`;
  }, [prompt]);

  const setPrPhase = (taskId: string, phase: PrPhase) => setPrPhases((p) => ({ ...p, [taskId]: phase }));

  const createPullRequest = (task: AgentTask) => {
    if (!onCreatePullRequest) return;
    setPrPhase(task.id, "creating");
    Promise.resolve()
      .then(() => onCreatePullRequest(task))
      .then(
        () => {
          setPrPhase(task.id, "idle");
          focusNext.current = { id: task.id, target: "toggle" };
        },
        () => {
          setPrPhase(task.id, "error");
          setLive(`The pull request for ${task.title} could not be opened.`);
        },
      );
  };

  const cancel = (task: AgentTask) => {
    onCancel?.(task);
    focusNext.current = { id: task.id, target: onRetry ? "retry" : "toggle" };
  };

  const retry = (task: AgentTask) => {
    onRetry?.(task);
    setPrPhases(({ [task.id]: _, ...rest }) => rest);
    setLive(`Retrying ${task.title}.`);
    focusNext.current = { id: task.id, target: onCancel ? "cancel" : "toggle" };
  };

  const archive = (task: AgentTask) => {
    onArchive?.(task);
    const at = visible.findIndex((t) => t.id === task.id);
    const neighbour = visible[at + 1] ?? visible[at - 1];
    focusNext.current = neighbour ? { id: neighbour.id, target: "toggle" } : "composer";
    if (onRestore) setUndo(task);
    setLive(`Archived ${task.title}.`);
  };

  const restore = (task: AgentTask) => {
    onRestore?.(task);
    setUndo(null);
    setLive(`Restored ${task.title}.`);
    focusNext.current = { id: task.id, target: "toggle" };
  };

  const toggle = (taskId: string) =>
    setExpanded((e) => {
      const next = new Set(e);
      if (!next.delete(taskId)) next.add(taskId);
      return next;
    });

  const filterOptions: Segment<Filter>[] = FILTERS.map((f) => ({ value: f.value, label: f.label, accessory: <RollingCount value={counts[f.value]} reduced={reduced} /> }));
  const repoOptions = repositories.map((r) => ({ value: r.name, label: r.name, icon: <GitHubMark className={styles.optionMark} /> }));
  const branchOptions = (repository?.branches ?? []).map((b) => ({ value: b, label: b, icon: <GitBranch className={styles.optionMark} /> }));
  const modelOptions = models.map((m) => ({ value: m.id, label: m.short, icon: <ProviderMark provider={m.provider} className={styles.optionMark} /> }));
  const empty = FILTERS.find((f) => f.value === filter)!.empty;
  const promptId = `${id}-prompt`;
  const errorId = `${id}-error`;

  return (
    <div ref={root} className={className ? `${styles.root} ${className}` : styles.root} data-agent-tasks="">
      <div className={styles.panel}>
        <form className={styles.composer} aria-label="New task" onSubmit={onSubmit}>
          <div className={styles.field}>
            <label className={styles.srOnly} htmlFor={promptId}>
              Describe a task
            </label>
            <textarea
              ref={field}
              id={promptId}
              className={styles.textarea}
              rows={2}
              placeholder="Describe a task"
              value={prompt}
              aria-invalid={startError ? true : undefined}
              aria-describedby={startError ? errorId : undefined}
              onChange={(e) => {
                setPrompt(e.target.value);
                if (startError) setStartError(null);
              }}
              onKeyDown={onFieldKeyDown}
            />
            <div className={styles.bar}>
              <div className={styles.pickers}>
                <ChipMenu label="Repository" value={repo} options={repoOptions} reduced={reduced} onValueChange={(name) => setPicked((p) => ({ ...p, repo: name, branch: "" }))} />
                <ChipMenu label="Branch" value={branch} options={branchOptions} reduced={reduced} onValueChange={(b) => setPicked((p) => ({ ...p, repo, branch: b }))} />
                <ChipMenu label="Model" value={model} options={modelOptions} reduced={reduced} onValueChange={(m) => setPicked((p) => ({ ...p, model: m }))} />
              </div>
              <div className={styles.submit}>
                <kbd aria-hidden="true" className={styles.hint}>
                  <kbd className={styles.key}>⌘</kbd>
                  <kbd className={styles.key}>↵</kbd>
                </kbd>
                <Button type="submit" size="sm" className={styles.start} disabled={!prompt.trim() || !repo || !model} loading={starting}>
                  <span className={styles.startText}>Start</span>
                  <ArrowUp className={styles.startIcon} />
                </Button>
              </div>
            </div>
          </div>
          {startError && (
            <p id={errorId} className={styles.error} role="alert">
              {startError}
            </p>
          )}
        </form>

        <div className={styles.toolbar}>
          <SegmentedControl label="Filter tasks" options={filterOptions} value={filter} onValueChange={changeFilter} className={styles.filters} />
        </div>

        <ul className={styles.list} aria-label="Tasks">
          {entries.map(({ key, item: task, exiting }) => (
            <TaskCard
              key={key}
              task={task}
              model={modelOf(task.model)}
              now={now}
              detailsId={`${id}-${task.id}-details`}
              expanded={expanded.has(task.id)}
              prPhase={prPhases[task.id] ?? "idle"}
              enter={enterFor(task.id)}
              exiting={exiting}
              reduced={reduced}
              onToggle={() => toggle(task.id)}
              onCreatePullRequest={onCreatePullRequest && (() => createPullRequest(task))}
              onCancel={onCancel && (() => cancel(task))}
              onRetry={onRetry && (() => retry(task))}
              onArchive={onArchive && (() => archive(task))}
              onExited={() => removeEntry(key)}
            />
          ))}
          {visible.length === 0 && (
            <li key={`empty-${filter}`} className={styles.empty}>
              <span className={styles.emptyTitle}>{empty[0]}</span>
              <span className={styles.emptyBody}>{empty[1]}</span>
            </li>
          )}
        </ul>

        <UndoLine task={undo} reduced={reduced} onUndo={restore} />

        <p className={styles.srOnly} role="status" aria-live="polite">
          {live}
        </p>
      </div>
    </div>
  );
}
