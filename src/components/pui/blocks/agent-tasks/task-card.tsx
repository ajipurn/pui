import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import {
  Archive,
  Check,
  ChevronDown,
  CircleCheck,
  CircleSlash,
  CircleX,
  Clock,
  FileDiff,
  FileMinus,
  FilePlus,
  GitBranch,
  GitHubMark,
  GitMerge,
  ProviderMark,
  PullRequestArrow,
  RotateCcw,
  Shield,
  ShieldCheck,
  ShieldX,
  Spinner,
  Square,
} from "./icons";
import { useTooltip } from "./menu";
import {
  CHANGE_WORD,
  STATUS_LABEL,
  STEP_WORD,
  addShare,
  compactDuration,
  diffStat,
  isActive,
  splitPath,
  spokenDuration,
  type AgentModel,
  type AgentTask,
  type ChangedFile,
  type PullRequest,
  type TaskStep,
} from "./model";
import { slideHeight, stopSlide, usePresence } from "./motion";
import { Fade, Swap } from "./transitions";
import styles from "./agent-tasks.module.css";

export type PrPhase = "idle" | "creating" | "error";
export type CardEnter = "none" | "grow" | "fresh";

interface TaskCardProps {
  task: AgentTask;
  model?: AgentModel;
  now: number;
  detailsId: string;
  expanded: boolean;
  /** The pull request to show: the task's own wins over a locally created one. */
  pullRequest?: PullRequest;
  prPhase: PrPhase;
  enter: CardEnter;
  exiting: boolean;
  reduced: boolean;
  onToggle: () => void;
  onCreatePullRequest: () => void;
  onCancel: () => void;
  onRetry: () => void;
  onArchive: () => void;
  onExited: () => void;
}

type ActionsKind = "cancel" | "create" | "pr" | "retry";

function actionsKind(task: AgentTask, pr?: PullRequest): ActionsKind {
  if (isActive(task.status)) return "cancel";
  if (task.status === "failed" || task.status === "cancelled") return "retry";
  return pr ? "pr" : "create";
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function Diff({ files }: { files: ChangedFile[] }) {
  const stat = diffStat(files);
  const share = addShare(stat);
  return (
    <span className={styles.diff}>
      <span className={styles.srOnly}>
        {plural(stat.additions, "line")} added, {stat.deletions} removed,{" "}
        {plural(stat.files, "file")} changed
      </span>
      <span className={styles.diffNumbers} aria-hidden="true">
        <span className={styles.add}>+{stat.additions}</span>
        <span className={styles.del}>−{stat.deletions}</span>
      </span>
      <span className={styles.diffBar} aria-hidden="true">
        <span className={styles.diffAdd} style={{ flexGrow: share }} />
        <span className={styles.diffDel} style={{ flexGrow: 100 - share }} />
      </span>
      <span className={styles.diffFiles} aria-hidden="true">
        {plural(stat.files, "file")}
      </span>
    </span>
  );
}

function Checks({ task }: { task: AgentTask }) {
  if (!task.checks) return null;
  const [tone, icon, text] =
    task.checks === "passed"
      ? (["success", <ShieldCheck key="i" />, "Checks passed"] as const)
      : task.checks === "failed"
        ? (["danger", <ShieldX key="i" />, "Checks failed"] as const)
        : (["quiet", <Shield key="i" />, "Checks running"] as const);
  return (
    <span className={styles.fact} data-tone={tone}>
      {icon}
      <span>{text}</span>
    </span>
  );
}

/** The live line: spinner, a spoken status word and the step, which crossfades when it changes. */
function LiveStatus({ task, reduced }: { task: AgentTask; reduced: boolean }) {
  const active = [...(task.steps ?? [])]
    .reverse()
    .find((s) => s.state === "active")?.text;
  const text =
    task.status === "setting-up"
      ? (task.step ?? STATUS_LABEL["setting-up"])
      : (task.step ?? active ?? STATUS_LABEL.running);
  return (
    <span className={styles.status} data-status={task.status}>
      <Spinner className={styles.spin} />
      <span className={styles.srOnly}>{STATUS_LABEL[task.status]}: </span>
      <Fade
        k={text}
        reduced={reduced}
        rise="live"
        className={styles.live}
        itemClassName={`${styles.liveText} ${styles.shimmer}`}
        title={text}
      >
        {text}
      </Fade>
    </span>
  );
}

const STATUS_ICON: Record<string, () => ReactNode> = {
  queued: () => <Clock />,
  ready: () => <CircleCheck />,
  merged: () => <GitMerge />,
  failed: () => <CircleX />,
  cancelled: () => <CircleSlash />,
};

function StateLine({ task, reduced }: { task: AgentTask; reduced: boolean }) {
  if (task.status === "running" || task.status === "setting-up") {
    return (
      <span className={styles.stateLine}>
        <LiveStatus task={task} reduced={reduced} />
      </span>
    );
  }
  const files = task.files ?? [];
  const finished = task.status === "ready" || task.status === "merged";
  return (
    <span className={styles.stateLine}>
      <span className={styles.status} data-status={task.status}>
        {STATUS_ICON[task.status]()}
        <span>{STATUS_LABEL[task.status]}</span>
      </span>
      {task.status === "queued" && (
        <span className={styles.quietFact}>Waiting for a runner</span>
      )}
      {finished && files.length > 0 && <Diff files={files} />}
      {finished && <Checks task={task} />}
      {task.status === "failed" && task.error && (
        <span className={styles.reason}>{task.error}</span>
      )}
    </span>
  );
}

function prText(pr: PullRequest, task: AgentTask) {
  const state = pr.state ?? (task.status === "merged" ? "merged" : "open");
  return state === "merged" ? "" : ` ${state}`;
}

const STEP_ICON: Record<TaskStep["state"], () => ReactNode> = {
  done: () => <Check />,
  active: () => <Spinner className={styles.spin} />,
  failed: () => <CircleX />,
  stopped: () => <Square />,
};

interface KeyedStep extends TaskStep {
  key: string;
}

function StepRow({
  step,
  appear,
  exiting,
  open,
  reduced,
  onExited,
}: {
  step: KeyedStep;
  appear: boolean;
  exiting: boolean;
  open: boolean;
  reduced: boolean;
  onExited: () => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !appear || reduced || !open) return;
    el.style.height = "0px";
    el.style.opacity = "0";
    slideHeight(el, true, { reduced });
  }, []);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !exiting) return;
    if (!open || reduced) onExited();
    else slideHeight(el, false, { reduced, onDone: onExited });
  }, [exiting]);
  useLayoutEffect(() => () => stopSlide(ref.current), []);
  return (
    <li
      ref={ref}
      className={styles.step}
      data-state={step.state}
      aria-hidden={exiting || undefined}
    >
      <span className={styles.stepRow}>
        <span className={styles.stepIcon}>{STEP_ICON[step.state]()}</span>
        <span className={styles.srOnly}>{STEP_WORD[step.state]}: </span>
        <span className={styles.stepText}>{step.text}</span>
        {step.seconds !== undefined && (
          <span className={styles.stepTime}>
            {compactDuration(step.seconds)}
          </span>
        )}
      </span>
      {step.detail && <span className={styles.stepDetail}>{step.detail}</span>}
    </li>
  );
}

/** The step log; a step that changes state leaves as its successor grows in, like new log lines. */
function StepList({
  steps,
  open,
  reduced,
}: {
  steps: TaskStep[];
  open: boolean;
  reduced: boolean;
}) {
  const keyed = useMemo(
    () => steps.map((s, i) => ({ ...s, key: `${i}-${s.state}` })),
    [steps],
  );
  const [entries, remove] = usePresence(keyed, (s) => s.key);
  const mounted = useRef(false);
  useLayoutEffect(() => {
    mounted.current = true;
  }, []);
  return (
    <ol className={styles.steps}>
      {entries.map((e) => (
        <StepRow
          key={e.key}
          step={e.item}
          appear={mounted.current}
          exiting={e.exiting}
          open={open}
          reduced={reduced}
          onExited={() => remove(e.key)}
        />
      ))}
    </ol>
  );
}

const FILE_ICON: Record<ChangedFile["change"], () => ReactNode> = {
  added: () => <FilePlus />,
  modified: () => <FileDiff />,
  deleted: () => <FileMinus />,
};

function FileRow({ file }: { file: ChangedFile }) {
  const { dir, base } = splitPath(file.path);
  return (
    <li className={styles.file} data-change={file.change}>
      <span className={styles.fileIcon}>{FILE_ICON[file.change]()}</span>
      <span className={styles.srOnly}>{CHANGE_WORD[file.change]}: </span>
      <span className={styles.path} title={file.path}>
        {dir && <span className={styles.dir}>{dir}</span>}
        <span className={styles.base}>{base}</span>
      </span>
      <span className={styles.fileStat}>
        <span className={styles.add}>+{file.additions}</span>
        <span className={styles.del}>−{file.deletions}</span>
      </span>
    </li>
  );
}

export function TaskCard(props: TaskCardProps) {
  const {
    task,
    model,
    now,
    detailsId,
    expanded,
    pullRequest,
    prPhase,
    enter,
    exiting,
    reduced,
  } = props;
  const card = useRef<HTMLLIElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const archiveTip = useTooltip("Archive");
  const kind = actionsKind(task, pullRequest);
  const active = isActive(task.status);
  const elapsed =
    ((active ? now : (task.finishedAt ?? now)) - task.startedAt) / 1000;
  const files = task.files ?? [];
  const steps = task.steps ?? [];

  // Entering: grow from nothing, and flash the accent once when the task was just started.
  useLayoutEffect(() => {
    const el = card.current;
    if (!el || enter === "none" || reduced) return;
    el.style.height = "0px";
    el.style.opacity = "0";
    slideHeight(el, true, { reduced, fadeMs: 200 });
    if (enter !== "fresh") return;
    el.dataset.fresh = "";
    const t = setTimeout(() => delete el.dataset.fresh, 1800);
    return () => clearTimeout(t);
  }, []);

  // Leaving (archived or filtered out): collapse so the list closes the gap; coming back reverses it.
  const wasExiting = useRef(false);
  useLayoutEffect(() => {
    const el = card.current;
    if (!el) return;
    if (exiting)
      slideHeight(el, false, { reduced, fadeMs: 200, onDone: props.onExited });
    else if (wasExiting.current)
      slideHeight(el, true, { reduced, fadeMs: 200 });
    wasExiting.current = exiting;
  }, [exiting]);

  // Details: closed ones stay mounted at zero height; opening animates height and opacity together.
  const firstDetails = useRef(true);
  useLayoutEffect(() => {
    const el = clip.current;
    if (!el) return;
    if (firstDetails.current) {
      firstDetails.current = false;
      if (!expanded) {
        el.style.height = "0px";
        el.style.opacity = "0";
      }
      return;
    }
    slideHeight(el, expanded, { reduced });
  }, [expanded]);

  useLayoutEffect(
    () => () => {
      stopSlide(card.current);
      stopSlide(clip.current);
    },
    [],
  );

  const time = (
    <>
      <span className={styles.time} aria-hidden="true">
        {compactDuration(elapsed)}
      </span>
      <span className={styles.srOnly}>
        , {active ? "running for" : "took"} {spokenDuration(elapsed)}
      </span>
    </>
  );

  const archive = (
    <>
      <button
        type="button"
        className={styles.iconAction}
        data-focus="archive"
        aria-label={`Archive ${task.title}`}
        onClick={props.onArchive}
        {...archiveTip.props}
      >
        <Archive />
      </button>
      {archiveTip.node}
    </>
  );

  const actions: Record<ActionsKind, () => ReactNode> = {
    cancel: () => (
      <button
        type="button"
        className={styles.action}
        data-focus="cancel"
        aria-label={`Cancel ${task.title}`}
        onClick={props.onCancel}
      >
        <Square />
        Cancel
      </button>
    ),
    retry: () => (
      <>
        <button
          type="button"
          className={styles.action}
          data-focus="retry"
          aria-label={`Retry ${task.title}`}
          onClick={props.onRetry}
        >
          <RotateCcw />
          Retry
        </button>
        {archive}
      </>
    ),
    create: () => (
      <>
        <button
          type="button"
          className={styles.primary}
          data-focus="create"
          aria-busy={prPhase === "creating" || undefined}
          aria-disabled={prPhase === "creating" || undefined}
          onClick={() => prPhase !== "creating" && props.onCreatePullRequest()}
        >
          <Swap k={prPhase} reduced={reduced}>
            <span className={styles.primaryLabel}>
              {prPhase === "creating" ? (
                <>
                  <Spinner className={styles.spin} />
                  Creating pull request
                </>
              ) : prPhase === "error" ? (
                <>
                  <RotateCcw />
                  Try again
                </>
              ) : (
                <>
                  <PullRequestArrow />
                  Create pull request
                </>
              )}
            </span>
          </Swap>
        </button>
        {archive}
      </>
    ),
    pr: () => {
      const pr = pullRequest!;
      const content = (
        <>
          <GitHubMark />
          PR #{pr.number}
          {prText(pr, task)}
        </>
      );
      return (
        <>
          {pr.url ? (
            <a
              className={styles.prChip}
              href={pr.url}
              target="_blank"
              rel="noreferrer"
              data-focus="pr"
            >
              {content}
            </a>
          ) : (
            <span className={styles.prChip}>{content}</span>
          )}
          {archive}
        </>
      );
    },
  };

  return (
    <li
      ref={card}
      className={styles.card}
      data-task-id={task.id}
      data-status={task.status}
      data-open={expanded || undefined}
      data-exiting={exiting || undefined}
      inert={exiting || undefined}
    >
      <div className={styles.summary}>
        <button
          type="button"
          className={styles.toggle}
          data-focus="toggle"
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={props.onToggle}
        >
          <span className={styles.titleRow}>
            <span className={styles.title}>{task.title}</span>
            {time}
            <ChevronDown className={styles.chevron} />
          </span>
          <span className={styles.meta}>
            <span className={styles.metaItem}>
              <GitHubMark />
              <span className={styles.metaText}>{task.repo}</span>
            </span>
            <span className={`${styles.metaItem} ${styles.metaBranch}`}>
              <GitBranch className={styles.lucideMark} />
              <span className={styles.metaText}>{task.branch}</span>
            </span>
            {model && (
              <span className={styles.metaItem}>
                <ProviderMark provider={model.provider} />
                <span className={styles.metaText}>{model.short}</span>
              </span>
            )}
          </span>
        </button>
        <div
          className={styles.stateRow}
          data-actions={kind === "cancel" ? "compact" : "wide"}
        >
          <Fade k={task.status} reduced={reduced} className={styles.stateFade}>
            <StateLine task={task} reduced={reduced} />
          </Fade>
          <Swap
            k={kind}
            reduced={reduced}
            align="end"
            className={styles.actionsSwap}
          >
            <span className={styles.actions}>{actions[kind]()}</span>
          </Swap>
        </div>
      </div>
      <div
        ref={clip}
        id={detailsId}
        className={styles.clip}
        inert={!expanded || undefined}
      >
        <div
          className={styles.details}
          data-files={files.length > 0 || undefined}
        >
          <section
            className={styles.section}
            aria-labelledby={`${detailsId}-steps`}
          >
            <span id={`${detailsId}-steps`} className={styles.sectionTitle}>
              Steps
            </span>
            {steps.length ? (
              <StepList steps={steps} open={expanded} reduced={reduced} />
            ) : (
              <p className={styles.quiet}>Waiting for a runner</p>
            )}
          </section>
          {files.length > 0 && (
            <section
              className={styles.section}
              aria-labelledby={`${detailsId}-files`}
            >
              <span id={`${detailsId}-files`} className={styles.sectionTitle}>
                Changed files
                <span className={styles.sectionCount}>{files.length}</span>
              </span>
              <ul className={styles.files}>
                {files.map((f) => (
                  <FileRow key={f.path} file={f} />
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </li>
  );
}
