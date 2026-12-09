import { useCallback, useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { Button } from "./button";
import { Brand, Icon, type IconName } from "./icons";
import { useCollapse } from "./motion";
import { Result, type PrState } from "./result";
import { Reveal } from "./reveal";
import { DEFAULT_TASK, sampleScript } from "./sample-script";
import { useSimulatedRun } from "./simulation";
import { StepRow } from "./step-row";
import { Swap } from "./swap";
import { TextShimmer } from "./text-shimmer";
import { useTooltip } from "./tooltip";
import type { AgentRunState, ProposedChange, PullRequest, RunScript, RunStatus, RunStep } from "./types";
import styles from "./agent-run.module.css";

export { useSimulatedRun } from "./simulation";
export { sampleScript } from "./sample-script";
export type * from "./types";

export interface AgentRunProps {
  /** What the agent was asked to do, shown as the card title. */
  task?: string;
  /** The model doing the work. The mark is decorative; the name is read out. */
  model?: { name: string; mark?: ReactNode };
  /** The simulated run. Ignored when `run` is set. */
  script?: RunScript;
  /** A live run from your agent runtime; the card renders exactly what you pass. */
  run?: AgentRunState;
  /** Start the simulation once the card is on screen. When false, the card shows a Start run button. */
  autoPlay?: boolean;
  onApprove?: (change: ProposedChange) => void;
  onReject?: (change: ProposedChange, reason: string) => void;
  /** Opens a pull request from the result. Throw to report a failure. Without it the preview simulates PR #482. */
  onOpenPullRequest?: () => Promise<PullRequest | void> | PullRequest | void;
  onRestart?: () => void;
  className?: string;
}

const DEFAULT_MODEL = { name: "Claude Sonnet 5.5", mark: <Brand name="claude" /> };
const SIMULATED_PR: PullRequest = { number: 482, url: "#" };
const SIMULATED_PR_MS = 900;

const STATUS: Record<RunStatus, { icon: IconName; label: string }> = {
  idle: { icon: "circle", label: "Ready" },
  working: { icon: "loader", label: "Working" },
  waiting: { icon: "hand", label: "Waiting for you" },
  done: { icon: "circleCheck", label: "Done" },
  stopped: { icon: "circleMinus", label: "Stopped" },
};

const clock = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const roundSeconds = (ms: number) => Math.round(ms / 1000);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** What the polite live region says for a state. */
function announcement(state: AgentRunState) {
  const last = state.steps.at(-1);
  switch (state.status) {
    case "working":
      return last?.status === "running" ? [last.verb, last.target].filter(Boolean).join(" ") : "";
    case "waiting":
      return `Waiting for you. Review the changes to ${plural(last?.change?.files.length ?? 0, "file")}, then approve or reject.`;
    case "done": {
      const tests = state.result?.tests;
      return `Done in ${roundSeconds(state.elapsedMs)}s.${tests ? ` ${tests.passed} of ${tests.total} tests passed.` : ""}`;
    }
    case "stopped":
      return "Stopped. No files were written.";
    default:
      return "";
  }
}

function useInView(ref: RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

type Row = { step: RunStep; present: boolean };

/** Keeps rows that left the list rendered while they collapse out, at the place they held. */
function useRows(steps: RunStep[]) {
  const [rows, setRows] = useState<Row[]>(() => steps.map((step) => ({ step, present: true })));
  const [seen, setSeen] = useState(steps);
  let out = rows;
  if (seen !== steps) {
    const next = new Map(steps.map((s) => [s.id, s]));
    out = rows.map((r) => {
      const step = next.get(r.step.id);
      next.delete(r.step.id);
      return step ? { step, present: true } : r.present ? { step: r.step, present: false } : r;
    });
    for (const step of next.values()) out.push({ step, present: true });
    setSeen(steps);
    setRows(out);
  }
  const exited = useCallback((id: string) => setRows((cur) => cur.filter((r) => r.present || r.step.id !== id)), []);
  return [out, exited] as const;
}

/**
 * One card that follows an AI coding agent through a task: steps stream in, tool steps open in place, the agent
 * stops on a diff for approval, and the run ends in a folded step line and a result.
 */
export function AgentRun({
  task = DEFAULT_TASK,
  model = DEFAULT_MODEL,
  script = sampleScript,
  run,
  autoPlay = true,
  onApprove,
  onReject,
  onOpenPullRequest,
  onRestart,
  className,
}: AgentRunProps) {
  const id = useId();
  const root = useRef<HTMLElement>(null);
  const inView = useInView(root);
  const sim = useSimulatedRun(script, { running: inView });
  const state = run ?? sim.state;
  const autoStarted = useRef(false);

  const { start } = sim;
  const idle = sim.state.status === "idle";
  useEffect(() => {
    if (run || !autoPlay || !inView || autoStarted.current) return;
    autoStarted.current = true;
    if (idle) start();
  }, [run, autoPlay, inView, idle, start]);

  const [rows, exited] = useRows(state.steps);
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(new Set());
  const [showSteps, setShowSteps] = useState(false);
  const [pr, setPr] = useState<PrState>({ status: "idle" });
  const focusStep = useRef<string | null>(null);
  // Bumped on restart, so a pull request that resolves afterwards is dropped.
  const generation = useRef(0);

  const finished = state.status === "done" || state.status === "stopped";
  const listOpen = !finished || showSteps;
  const listRef = useCollapse<HTMLDivElement>(listOpen);

  const restart = () => {
    generation.current++;
    setOpenIds(new Set());
    setShowSteps(false);
    setPr({ status: "idle" });
    onRestart?.();
    if (!run) sim.restart();
  };

  // Row callbacks stay stable so memoized rows only re-render when their own step changes.
  const latest = useRef({ steps: state.steps, run, onApprove, onReject, sim });
  latest.current = { steps: state.steps, run, onApprove, onReject, sim };
  const approve = useCallback(() => {
    const { steps, run, onApprove, sim } = latest.current;
    const step = steps.find((s) => s.status === "waiting");
    if (!step?.change) return;
    focusStep.current = step.id;
    onApprove?.(step.change);
    if (!run) sim.approve();
  }, []);
  const reject = useCallback((reason: string) => {
    const { steps, run, onReject, sim } = latest.current;
    const step = steps.find((s) => s.status === "waiting");
    if (!step?.change) return;
    focusStep.current = step.id;
    onReject?.(step.change, reason);
    if (!run) sim.reject(reason);
  }, []);

  useEffect(() => {
    const step = focusStep.current;
    if (!step) return;
    focusStep.current = null;
    document.getElementById(`${id}-step-${step}`)?.focus();
  }, [state, id]);

  const toggle = useCallback((stepId: string) => {
    setOpenIds((cur) => {
      const next = new Set(cur);
      if (!next.delete(stepId)) next.add(stepId);
      return next;
    });
  }, []);

  const openPullRequest = async () => {
    const gen = generation.current;
    const settle = (next: PrState) => gen === generation.current && setPr(next);
    setPr({ status: "opening" });
    if (!onOpenPullRequest) {
      await new Promise((r) => setTimeout(r, SIMULATED_PR_MS));
      settle({ status: "opened", pr: SIMULATED_PR });
      return;
    }
    try {
      const opened = await onOpenPullRequest();
      settle(opened ? { status: "opened", pr: opened } : { status: "idle" });
    } catch {
      settle({ status: "failed" });
    }
  };

  const prAnnouncement =
    pr.status === "opened"
      ? onOpenPullRequest
        ? `Pull request #${pr.pr.number} opened.`
        : `Simulated: pull request #${pr.pr.number} opened. Nothing was sent to GitHub.`
      : pr.status === "failed"
        ? "Could not open the pull request."
        : "";

  const tooltip = useTooltip("Restart run");
  const status = STATUS[state.status];
  const time = clock(state.elapsedMs);
  const stepsId = `${id}-steps`;

  return (
    <section ref={root} className={className ? `${styles.root} ${className}` : styles.root} aria-labelledby={`${id}-task`}>
      <header className={styles.header}>
        <div className={styles.titleRow}>
          <h3 id={`${id}-task`} className={styles.task}>
            {task}
          </h3>
          <Button variant="ghost" className={styles.iconButton} aria-label="Restart run" {...tooltip.triggerProps} onClick={restart}>
            <Icon name="rotate" />
          </Button>
          {tooltip.tooltip}
        </div>
        <div className={styles.metaRow}>
          <span className={styles.model}>
            {model.mark && <span className={styles.modelMark}>{model.mark}</span>}
            {model.name}
          </span>
          <span className={styles.statusLine}>
            <span className={styles.status} data-status={state.status}>
              <Swap swapKey={state.status}>
                <Icon name={status.icon} size={14} stroke={2} className={state.status === "working" ? `${styles.statusIcon} ${styles.spin}` : styles.statusIcon} />
                {state.status === "working" ? <TextShimmer>{status.label}</TextShimmer> : status.label}
              </Swap>
            </span>
            <span className={styles.timer} role="timer" aria-label={`Worked for ${time}`}>
              {time}
            </span>
          </span>
        </div>
      </header>
      <div className={styles.stepsArea}>
        <Reveal open={finished} className={styles.collapse}>
          <button type="button" className={styles.fold} aria-expanded={showSteps} aria-controls={stepsId} onClick={() => setShowSteps((v) => !v)}>
            <Icon name="listChecks" className={styles.stepIcon} />
            <span>
              {plural(state.steps.length, "step")} · {roundSeconds(state.elapsedMs)}s
            </span>
            <Icon name="chevronDown" className={styles.chevron} />
          </button>
        </Reveal>
        <div ref={listRef} id={stepsId} className={styles.listWrap} inert={!listOpen || undefined}>
          <ol className={styles.steps} aria-label="Steps">
            {rows.map(({ step, present }) => (
              <StepRow
                key={step.id}
                step={step}
                baseId={id}
                open={openIds.has(step.id)}
                present={present}
                onToggle={toggle}
                onExited={exited}
                onApprove={approve}
                onReject={reject}
              />
            ))}
          </ol>
        </div>
        {state.status === "idle" && !run && !autoPlay && (
          <div className={styles.startRow}>
            <Button variant="secondary" onClick={sim.start}>
              <Icon name="play" />
              Start run
            </Button>
          </div>
        )}
      </div>
      <Reveal open={finished && !!state.result} className={styles.collapse} role="region" aria-label={state.status === "stopped" ? "Run stopped" : "Result"}>
        {state.result && <Result result={state.result} stopped={state.status === "stopped"} pr={pr} onOpenPullRequest={openPullRequest} onRunAgain={restart} />}
      </Reveal>
      <p className={styles.srOnly} aria-live="polite">
        {announcement(state)}
      </p>
      <p className={styles.srOnly} aria-live="polite">
        {prAnnouncement}
      </p>
    </section>
  );
}
