import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, GitBranch, GitHubMark, ProviderMark, Undo } from "./icons";
import { ChipMenu } from "./menu";
import {
  FILTERS,
  branchFor,
  inFilter,
  isActive,
  type AgentModel,
  type AgentTask,
  type Filter,
  type PullRequest,
  type Repository,
  type StartRequest,
} from "./model";
import { slideHeight, stopSlide, usePresence, useReducedMotion } from "./motion";
import { FIRST_PR, FLAKY_RUN, PR_MS, sampleModels, sampleRepositories, seedTasks, standardRun } from "./sample-data";
import { SegmentedControl } from "./segmented-control";
import { DemoRunner } from "./simulation";
import { TaskCard, type CardEnter, type PrPhase } from "./task-card";
import { RollingCount } from "./transitions";
import styles from "./agent-tasks.module.css";

export type { AgentModel, AgentTask, ChangedFile, Filter, PullRequest, Repository, StartRequest, TaskStatus, TaskStep } from "./model";
export { sampleModels, sampleRepositories } from "./sample-data";

export interface AgentTasksProps {
  /** Newest first. Passing it makes the list controlled: nothing is simulated and every action calls back. */
  tasks?: AgentTask[];
  repositories?: Repository[];
  models?: AgentModel[];
  onStart?: (request: StartRequest) => void | Promise<void>;
  onCreatePullRequest?: (task: AgentTask) => PullRequest | Promise<PullRequest>;
  onCancel?: (task: AgentTask) => void;
  onRetry?: (task: AgentTask) => void;
  onArchive?: (task: AgentTask) => void;
  defaultFilter?: Filter;
  className?: string;
}

const SIMULATED = "The agent run is simulated in this preview.";
const UNDO_MS = 6000;
const SEEDED_RUN = "task-flaky-checkout";
const SEEDED_ELAPSED = 112_000;

type FocusTarget = { id: string; target: "toggle" | "cancel" | "retry" } | "composer";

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
        <button type="button" className={styles.action} onClick={() => onUndo(shown)}>
          <Undo />
          Undo
        </button>
      </div>
    </div>
  );
}

/**
 * A home for background coding agents: a composer starts a task on a repository, branch and model,
 * and each card follows it from queued to ready for review, then to a pull request. Without `tasks`
 * the block simulates its runs and says so to assistive technology.
 */
export function AgentTasks({
  tasks: controlled,
  repositories = sampleRepositories,
  models = sampleModels,
  onStart,
  onCreatePullRequest,
  onCancel,
  onRetry,
  onArchive,
  defaultFilter = "all",
  className,
}: AgentTasksProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const demo = controlled === undefined;
  const [demoTasks, setDemoTasks] = useState<AgentTask[]>(() => (demo ? seedTasks(Date.now()) : []));
  const tasks = controlled ?? demoTasks;

  const [filter, setFilter] = useState<Filter>(defaultFilter);
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() => new Set());
  const [archived, setArchived] = useState<ReadonlySet<string>>(() => new Set());
  const [undo, setUndo] = useState<AgentTask | null>(null);
  const [localPrs, setLocalPrs] = useState<Record<string, PullRequest>>({});
  const [prPhases, setPrPhases] = useState<Record<string, PrPhase>>({});
  const [live, setLive] = useState("");

  const [prompt, setPrompt] = useState("");
  const [repo, setRepo] = useState(repositories[0]?.name ?? "");
  const [branch, setBranch] = useState(repositories[0]?.defaultBranch ?? "");
  const [model, setModel] = useState(models[0]?.id ?? "");
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);

  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const focusNext = useRef<FocusTarget | null>(null);
  const nextPr = useRef(FIRST_PR);
  const updateDemo = (taskId: string, change: (t: AgentTask) => AgentTask) => setDemoTasks((ts) => ts.map((t) => (t.id === taskId ? change(t) : t)));
  const runner = useRef<DemoRunner | null>(null);
  runner.current ??= new DemoRunner(updateDemo);
  const latestDemo = useRef(demoTasks);
  latestDemo.current = demoTasks;

  // The seeded run continues from its live step, re-anchored so it reads 1m 52s as its timer starts.
  // Every timer stops on unmount.
  useEffect(() => {
    const r = runner.current!;
    const seeded = latestDemo.current.find((t) => t.id === SEEDED_RUN);
    if (demo && seeded?.status === "running" && seeded.steps?.at(-1)?.text === FLAKY_RUN.steps[0].active) {
      const startedAt = Date.now() - SEEDED_ELAPSED;
      setDemoTasks((ts) => ts.map((t) => (t.id === SEEDED_RUN && t.status === "running" ? { ...t, startedAt } : t)));
      r.run(SEEDED_RUN, FLAKY_RUN);
    }
    return () => r.stopAll();
  }, [demo]);

  // One shared clock ticks once a second, only while something is queued, setting up or running.
  const anyActive = tasks.some((t) => isActive(t.status));
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!anyActive) return;
    setNow(Date.now());
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(tick);
  }, [anyActive]);

  // Announce runs that finish, whoever moved them there.
  const statuses = useRef(new Map(tasks.map((t) => [t.id, t.status])));
  useEffect(() => {
    for (const t of tasks) {
      const was = statuses.current.get(t.id);
      if (!was || was === t.status || !isActive(was)) continue;
      if (t.status === "ready") setLive(`${t.title} is ready for review.`);
      if (t.status === "failed") setLive(`${t.title} failed.`);
    }
    statuses.current = new Map(tasks.map((t) => [t.id, t.status]));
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

  const kept = useMemo(() => tasks.filter((t) => !archived.has(t.id)), [tasks, archived]);
  const visible = useMemo(() => kept.filter((t) => inFilter(t, filter)), [kept, filter]);
  const counts = useMemo(() => Object.fromEntries(FILTERS.map((f) => [f.value, kept.filter((t) => inFilter(t, f.value)).length])) as Record<Filter, number>, [kept]);
  const [entries, removeEntry] = usePresence(visible, (t) => t.id);

  // Tasks first seen after mount are new: they grow in and flash. Known ones only grow back.
  const seen = useRef<Set<string> | null>(null);
  const enterFor = (taskId: string): CardEnter => (!seen.current ? "none" : seen.current.has(taskId) ? "grow" : "fresh");
  useLayoutEffect(() => {
    seen.current ??= new Set();
    for (const t of tasks) seen.current.add(t.id);
  });

  const modelOf = (modelId: string) => models.find((m) => m.id === modelId);
  const defaultBranchOf = (name: string) => repositories.find((r) => r.name === name)?.defaultBranch ?? "main";

  const start = async () => {
    const text = prompt.trim();
    if (!text || starting) return;
    const request: StartRequest = { prompt: text, repo, branch, model };
    if (onStart) {
      setStarting(true);
      try {
        await onStart(request);
      } catch (error) {
        setStarting(false);
        setStartError(error instanceof Error && error.message ? error.message : "The task could not start. Try again.");
        return;
      }
      setStarting(false);
    }
    setPrompt("");
    setStartError(null);
    if (!demo) {
      setLive(`Started ${text} on ${repo}.`);
      return;
    }
    const task: AgentTask = { id: `task-${Date.now().toString(36)}`, title: text, repo, branch: branchFor(text), baseBranch: branch, model, status: "queued", startedAt: Date.now() };
    setDemoTasks((ts) => [task, ...ts]);
    runner.current!.run(task.id, standardRun(repo, branch));
    setLive(`Started ${text} on ${repo}. ${SIMULATED}`);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void start();
  };

  const onFieldKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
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

  const createPullRequest = (task: AgentTask) => {
    setPrPhases((p) => ({ ...p, [task.id]: "creating" }));
    const opened = (pr: PullRequest, simulated: boolean) => {
      if (demo) updateDemo(task.id, (t) => ({ ...t, pullRequest: pr }));
      else setLocalPrs((p) => ({ ...p, [task.id]: pr }));
      setPrPhases((p) => ({ ...p, [task.id]: "idle" }));
      setLive(`Opened pull request #${pr.number} for ${task.title}.${simulated ? " Simulated in this preview." : ""}`);
      focusNext.current = { id: task.id, target: "toggle" };
    };
    if (!onCreatePullRequest) {
      runner.current!.later(`pr:${task.id}`, PR_MS, () => opened({ number: nextPr.current++, state: "open" }, true));
      return;
    }
    Promise.resolve()
      .then(() => onCreatePullRequest(task))
      .then(
        (pr) => opened(pr, false),
        () => {
          setPrPhases((p) => ({ ...p, [task.id]: "error" }));
          setLive(`The pull request for ${task.title} could not be opened.`);
        },
      );
  };

  const cancel = (task: AgentTask) => {
    onCancel?.(task);
    if (demo) {
      runner.current!.stop(task.id);
      updateDemo(task.id, (t) => ({
        ...t,
        status: "cancelled",
        finishedAt: Date.now(),
        step: undefined,
        steps: t.steps?.map((s) => (s.state === "active" ? { ...s, state: "stopped" } : s)),
      }));
    }
    setLive(`Cancelled ${task.title}.`);
    focusNext.current = { id: task.id, target: "retry" };
  };

  const retry = (task: AgentTask) => {
    onRetry?.(task);
    setLocalPrs(({ [task.id]: _, ...rest }) => rest);
    setPrPhases(({ [task.id]: _, ...rest }) => rest);
    if (demo) {
      updateDemo(task.id, (t) => ({
        ...t,
        status: "queued",
        startedAt: Date.now(),
        finishedAt: undefined,
        step: undefined,
        steps: undefined,
        files: undefined,
        checks: undefined,
        error: undefined,
        pullRequest: undefined,
      }));
      runner.current!.run(task.id, standardRun(task.repo, task.baseBranch ?? defaultBranchOf(task.repo)));
    }
    setLive(`Retrying ${task.title}.${demo ? ` ${SIMULATED}` : ""}`);
    focusNext.current = { id: task.id, target: "cancel" };
  };

  const archive = (task: AgentTask) => {
    onArchive?.(task);
    const at = visible.findIndex((t) => t.id === task.id);
    const neighbour = visible[at + 1] ?? visible[at - 1];
    focusNext.current = neighbour ? { id: neighbour.id, target: "toggle" } : "composer";
    setArchived((a) => new Set(a).add(task.id));
    setUndo(task);
    setLive(`Archived ${task.title}.`);
  };

  const restore = (task: AgentTask) => {
    setArchived((a) => {
      const next = new Set(a);
      next.delete(task.id);
      return next;
    });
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

  const filterOptions = FILTERS.map((f) => ({
    value: f.value,
    label: (
      <>
        {f.label}
        <RollingCount value={counts[f.value]} reduced={reduced} />
      </>
    ),
  }));

  const repoOptions = repositories.map((r) => ({ value: r.name, label: r.name, icon: <GitHubMark /> }));
  const branchOptions = (repositories.find((r) => r.name === repo)?.branches ?? [branch]).map((b) => ({ value: b, label: b, icon: <GitBranch className={styles.lucideMark} /> }));
  const modelOptions = models.map((m) => ({ value: m.id, label: m.short, icon: <ProviderMark provider={m.provider} /> }));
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
                <ChipMenu
                  label="Repository"
                  value={repo}
                  options={repoOptions}
                  reduced={reduced}
                  onValueChange={(name) => {
                    setRepo(name);
                    setBranch(defaultBranchOf(name));
                  }}
                />
                <ChipMenu label="Branch" value={branch} options={branchOptions} reduced={reduced} onValueChange={setBranch} />
                <ChipMenu label="Model" value={model} options={modelOptions} reduced={reduced} onValueChange={setModel} />
              </div>
              <div className={styles.submit}>
                <kbd aria-hidden="true" className={styles.hint}>
                  <kbd className={styles.key}>⌘</kbd>
                  <kbd className={styles.key}>↵</kbd>
                </kbd>
                <button type="submit" className={styles.start} disabled={!prompt.trim() || starting} aria-busy={starting || undefined}>
                  <span className={styles.startText}>Start</span>
                  <ArrowUp className={styles.startIcon} />
                </button>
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
          <SegmentedControl label="Filter tasks" options={filterOptions} value={filter} onValueChange={setFilter} reduced={reduced} className={styles.filters} />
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
              pullRequest={task.pullRequest ?? localPrs[task.id]}
              prPhase={prPhases[task.id] ?? "idle"}
              enter={enterFor(task.id)}
              exiting={exiting}
              reduced={reduced}
              onToggle={() => toggle(task.id)}
              onCreatePullRequest={() => createPullRequest(task)}
              onCancel={() => cancel(task)}
              onRetry={() => retry(task)}
              onArchive={() => archive(task)}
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
