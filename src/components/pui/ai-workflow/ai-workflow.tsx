import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { AddMenu } from "./add-menu";
import {
  workflowSampleCatalog,
  workflowSampleSteps,
  type StepKind,
  type WorkflowApp,
  type WorkflowCatalogItem,
  type WorkflowOutput,
  type WorkflowStep,
} from "./data";
import { APP_MARKS, Check, CircleAlert, Play, RotateCcw, Spinner, Square, X } from "./marks";
import { Fold, Stream, Swap, cx, prefersReducedMotion } from "./motion";
import styles from "./ai-workflow.module.css";

export { workflowSampleCatalog, workflowSampleSteps, workflowFailingSteps } from "./data";
export type { WorkflowApp, WorkflowCatalogItem, WorkflowOutput, WorkflowPath, WorkflowStep } from "./data";

type RunResult = { status: "passed" | "failed"; durationMs: number; outputs: Record<string, WorkflowOutput>; failedStepId?: string };

export interface AiWorkflowProps {
  title?: string;
  description?: string;
  steps?: WorkflowStep[];
  defaultSteps?: WorkflowStep[];
  onStepsChange?: (steps: WorkflowStep[]) => void;
  catalog?: WorkflowCatalogItem[];
  onRunStep?: (step: WorkflowStep, context: { signal: AbortSignal; previous: Record<string, WorkflowOutput>; attempt: number }) => Promise<WorkflowOutput | void>;
  onRunComplete?: (result: RunResult) => void;
  loading?: boolean;
  autoPlay?: boolean;
  editable?: boolean;
  className?: string;
}

type StepStatus = "idle" | "running" | "done" | "error" | "skipped";
type StepRun = { status: StepStatus; ms?: number; output?: WorkflowOutput; error?: string };
type RunPhase = "idle" | "running" | "passed" | "failed" | "stopped";
type RunState = {
  phase: RunPhase;
  steps: Record<string, StepRun>;
  /** The step whose incoming connector the dot is travelling down. */
  travel: string | null;
  totalMs: number;
  failedId?: string;
};

const IDLE: RunState = { phase: "idle", steps: {}, travel: null, totalMs: 0 };
const KIND_LABEL: Record<StepKind, string> = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" };
const PAUSE_MS = 120;
const TRAVEL_MS = 240;
const AUTOPLAY_DELAY = 600;
const AUTOPLAY_REPEAT = 4100;

const formatMs = (ms: number) => (ms < 1000 ? `${Math.round(ms)}ms` : `${(ms / 1000).toFixed(1)}s`);
const appOf = (app: WorkflowApp) => (typeof app === "string" ? APP_MARKS[app] : app);

function countSteps(steps: WorkflowStep[]): number {
  return steps.reduce((n, s) => n + 1 + (s.paths?.reduce((m, p) => m + countSteps(p.steps), 0) ?? 0), 0);
}

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(t);
      reject(signal.reason);
    });
  });
}

/** What the live region says when a step finishes. */
function summarize(output: WorkflowOutput | undefined, pathLabel: (id: string) => string) {
  switch (output?.type) {
    case "email":
      return `${output.from}, ${output.subject}.`;
    case "label":
      return `${output.label}${output.confidence !== undefined ? `, ${Math.round(output.confidence * 100)}% confidence` : ""}.`;
    case "route":
      return `${output.note ?? `took the ${pathLabel(output.pathId)} path`}.`;
    case "message":
      return `posted to ${output.channel}.`;
    case "record":
      return `${output.id}, ${output.title}.`;
    case "text":
      return "draft ready.";
    default:
      return "done.";
  }
}

export function AiWorkflow({
  title = "Escalate urgent support email",
  description = "Runs on every new email to support@northwind.dev",
  steps: controlled,
  defaultSteps,
  onStepsChange,
  catalog = workflowSampleCatalog,
  onRunStep,
  onRunComplete,
  loading = false,
  autoPlay = true,
  editable = true,
  className,
}: AiWorkflowProps) {
  const [inner, setInner] = useState<WorkflowStep[]>(() => defaultSteps ?? workflowSampleSteps);
  const steps = controlled ?? inner;
  const [run, setRun] = useState<RunState>(IDLE);
  const [paths, setPaths] = useState<Record<string, string>>({});
  const [live, setLive] = useState("");
  const root = useRef<HTMLElement>(null);
  const abort = useRef<AbortController | null>(null);
  const autoplay = useRef({ off: !autoPlay, visible: false, timer: 0 });
  const latest = useRef({ steps, run });
  latest.current = { steps, run };
  const simulated = !onRunStep;
  const ids = useRef(0);
  /** Attempts per step in the current run; a simulated failure only fails attempt one. */
  const attemptsRef = useRef<Record<string, number>>({});

  const setSteps = (next: WorkflowStep[]) => {
    if (controlled === undefined) setInner(next);
    onStepsChange?.(next);
    // An edited flow no longer matches the last outcome, so the footer goes back to the step count.
    setRun((r) => (r.phase === "passed" || r.phase === "failed" || r.phase === "stopped" ? { ...r, phase: "idle" } : r));
  };

  const branch = steps.at(-1)?.paths ? steps.at(-1)! : null;
  const pathOf = (b: WorkflowStep) => paths[b.id] ?? b.paths![0].id;
  const pathLabel = (id: string) => branch?.paths?.find((p) => p.id === id)?.label ?? id;

  /** Runs from `start` (a step id) or from the top. Each step: dot travels in, step runs, output opens. */
  const execute = async (resume?: { from: string; state: RunState }) => {
    abort.current?.abort();
    const ctrl = new AbortController();
    abort.current = ctrl;
    const { signal } = ctrl;
    const flow = latest.current.steps;
    let state: RunState = resume ? { ...resume.state, phase: "running", failedId: undefined } : { phase: "running", steps: {}, travel: null, totalMs: 0 };
    const commit = (patch: Partial<RunState>) => setRun((state = { ...state, ...patch }));
    const mark = (id: string, r: StepRun) => commit({ steps: { ...state.steps, [id]: r } });
    commit({});
    setLive(resume ? "Retrying the failed step." : `Test run started.${simulated ? " Simulated, nothing is sent." : ""}`);
    const outputs: Record<string, WorkflowOutput> = {};
    for (const [id, r] of Object.entries(state.steps)) if (r.output) outputs[id] = r.output;
    const attempts = attemptsRef.current;

    // The executed order: top-level steps, then the chosen path's steps once the branch decides.
    const queue = [...flow];
    let started = !resume;
    let first = true;
    try {
      while (queue.length) {
        const step = queue.shift()!;
        if (!started) {
          if (step.id !== resume!.from) {
            if (step.paths) queue.push(...(step.paths.find((p) => p.id === (state.steps[step.id]?.output as { pathId?: string } | undefined)?.pathId)?.steps ?? []));
            continue;
          }
          started = true;
        }
        if (!(first && !resume)) {
          if (!resume || !first) await wait(PAUSE_MS, signal);
          commit({ travel: step.id });
          await wait(prefersReducedMotion() ? 0 : TRAVEL_MS, signal);
        }
        first = false;
        mark(step.id, { status: "running" });
        commit({ travel: null });
        const attempt = (attempts[step.id] = (attempts[step.id] ?? 0) + 1);
        const t0 = performance.now();
        let output: WorkflowOutput | undefined;
        try {
          if (onRunStep) output = (await onRunStep(step, { signal, previous: { ...outputs }, attempt })) ?? undefined;
          else {
            await wait(step.durationMs ?? 400, signal);
            if (step.error && attempt === 1) throw new Error(step.error);
            output = step.output;
          }
        } catch (e) {
          if (signal.aborted) throw e;
          const message = e instanceof Error ? e.message : String(e);
          mark(step.id, { status: "error", error: message, ms: performance.now() - t0 });
          commit({ phase: "failed", failedId: step.id });
          setLive(`${step.title} failed. ${message}`);
          onRunComplete?.({ status: "failed", durationMs: state.totalMs, outputs, failedStepId: step.id });
          return;
        }
        const ms = performance.now() - t0;
        if (output) outputs[step.id] = output;
        mark(step.id, { status: "done", ms, output });
        commit({ totalMs: state.totalMs + ms });
        setLive(`${step.title}: ${summarize(output, pathLabel)}`);
        if (step.paths) {
          const chosen = output?.type === "route" ? output.pathId : step.paths[0].id;
          setPaths((p) => ({ ...p, [step.id]: chosen }));
          const skipped = Object.fromEntries(step.paths.filter((p) => p.id !== chosen).flatMap((p) => p.steps.map((s) => [s.id, { status: "skipped" as const }])));
          commit({ steps: { ...state.steps, ...skipped } });
          queue.push(...(step.paths.find((p) => p.id === chosen)?.steps ?? []));
        }
      }
    } catch {
      return;
    }
    commit({ phase: "passed", travel: null });
    setLive(`Test run passed in ${formatMs(state.totalMs)}.${simulated ? " Simulated, nothing was sent." : ""}`);
    onRunComplete?.({ status: "passed", durationMs: state.totalMs, outputs });
  };
  const start = () => {
    attemptsRef.current = {};
    void execute();
  };
  const stop = () => {
    abort.current?.abort();
    abort.current = null;
    setRun((r) => ({
      ...r,
      phase: "stopped",
      travel: null,
      steps: Object.fromEntries(Object.entries(r.steps).filter(([, s]) => s.status !== "running")),
    }));
    setLive("Test run stopped. Nothing was sent.");
  };
  const retry = (id: string) => void execute({ from: id, state: latest.current.run });

  // Autoplay: only while the card is on screen, until someone presses or types inside it.
  useEffect(() => {
    const a = autoplay.current;
    a.off = !autoPlay;
    const el = root.current;
    if (!el || !autoPlay) return;
    const io = new IntersectionObserver(([e]) => {
      a.visible = e.isIntersecting;
      schedule(AUTOPLAY_DELAY);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(a.timer);
    };
  }, [autoPlay]);
  const schedule = (ms: number) => {
    const a = autoplay.current;
    clearTimeout(a.timer);
    if (a.off || !a.visible || loading || latest.current.steps.length === 0) return;
    if (latest.current.run.phase === "running") return;
    a.timer = window.setTimeout(() => {
      if (!a.off && a.visible && latest.current.run.phase !== "running") start();
    }, ms);
  };
  useEffect(() => {
    if (run.phase === "passed" || run.phase === "failed") schedule(AUTOPLAY_REPEAT);
  }, [run.phase]);
  const stopAutoplay = () => {
    autoplay.current.off = true;
    clearTimeout(autoplay.current.timer);
  };

  useEffect(() => () => abort.current?.abort(), []);

  const running = run.phase === "running";
  const disabled = loading || steps.length === 0;

  const add = (item: WorkflowCatalogItem) => {
    const step: WorkflowStep = { ...item, id: `step-${Date.now().toString(36)}-${++ids.current}` };
    if (steps.length === 0) {
      setSteps([step]);
      setLive(`Added ${step.title}.`);
      return;
    }
    if (branch) {
      const pid = pathOf(branch);
      const label = pathLabel(pid);
      setSteps(steps.map((s) => (s === branch ? { ...s, paths: s.paths!.map((p) => (p.id === pid ? { ...p, steps: [...p.steps, step] } : p)) } : s)));
      setLive(`Added ${step.title} to the ${label} path.`);
    } else {
      setSteps([...steps, step]);
      setLive(`Added ${step.title}.`);
    }
  };
  const remove = (id: string) => {
    const drop = (list: WorkflowStep[]): WorkflowStep[] =>
      list.filter((s) => s.id !== id).map((s) => (s.paths ? { ...s, paths: s.paths.map((p) => ({ ...p, steps: drop(p.steps) })) } : s));
    const found = (function find(list: WorkflowStep[]): WorkflowStep | undefined {
      for (const s of list) {
        if (s.id === id) return s;
        const inner = s.paths?.flatMap((p) => p.steps);
        const hit = inner && find(inner);
        if (hit) return hit;
      }
    })(steps);
    setSteps(drop(steps));
    if (found) setLive(`Removed ${found.title}.`);
  };

  const count = countSteps(steps);
  const runLabel = running ? "stop" : run.phase === "passed" || run.phase === "failed" ? "again" : "test";
  const summary: { id: string; node: ReactNode } = loading
    ? { id: "loading", node: <span className={styles.summaryText}>Loading steps</span> }
    : steps.length === 0
      ? { id: "empty", node: <span className={styles.summaryText}>No steps yet</span> }
      : running
        ? {
            id: "running",
            node: (
              <>
                <span className={styles.liveDot} aria-hidden="true" />
                <span className={cx(styles.summaryText, styles.shimmer)}>Test run in progress</span>
              </>
            ),
          }
        : run.phase === "passed"
          ? {
              id: "passed",
              node: (
                <>
                  <span className={cx(styles.summaryIcon, styles.ok)}>
                    <Check />
                  </span>
                  <span className={styles.summaryText}>
                    Passed in <span className={styles.tabular}>{formatMs(run.totalMs)}</span>
                    {simulated && <span className={styles.summarySuffix}>, simulated, nothing was sent</span>}
                  </span>
                </>
              ),
            }
          : run.phase === "failed"
            ? {
                id: "failed",
                node: (
                  <>
                    <span className={cx(styles.summaryIcon, styles.bad)}>
                      <CircleAlert />
                    </span>
                    <span className={styles.summaryText}>Failed at {findTitle(steps, run.failedId)}</span>
                  </>
                ),
              }
            : run.phase === "stopped"
              ? {
                  id: "stopped",
                  node: (
                    <>
                      <span className={styles.summaryIcon}>
                        <Square />
                      </span>
                      <span className={styles.summaryText}>
                        Stopped
                        {simulated && <span className={styles.summarySuffix}>, nothing was sent</span>}
                      </span>
                    </>
                  ),
                }
              : {
                id: `idle:${count}`,
                node: (
                  <span className={styles.summaryText}>
                    <span className={styles.tabular}>{count}</span> {count === 1 ? "step" : "steps"}
                    {simulated && <span className={styles.summarySuffix}>, test runs are simulated</span>}
                  </span>
                ),
              };

  const menuItems = catalog.filter((c) => c.kind !== "trigger");
  const addLabel = branch ? `Add to ${pathLabel(pathOf(branch))}` : "Add step";

  const renderList = (list: WorkflowStep[], label?: string, nested = false) => (
    <ol className={styles.list} aria-label={label}>
      {list.map((step, i) => (
          <Step
            key={step.id}
            step={step}
            head={nested || i > 0}
            tail={i < list.length - 1 || !!step.paths}
            run={run.steps[step.id]}
            travelling={run.travel === step.id}
            removable={editable && !running && step.kind !== "trigger"}
            onRemove={() => remove(step.id)}
            onRetry={() => retry(step.id)}
            tabs={
              step.paths ? (
                <PathTabs
                  step={step}
                  selected={pathOf(step)}
                  onSelect={(id) => setPaths((p) => ({ ...p, [step.id]: id }))}
                />
              ) : null
            }
          />
      ))}
      {list.at(-1)?.paths && (
        <li className={styles.pathItem}>
          <Fold>
            <Swap id={pathOf(list.at(-1)!)} className={styles.pathSwap}>
              {renderList(
                list.at(-1)!.paths!.find((p) => p.id === pathOf(list.at(-1)!))?.steps ?? [],
                `${pathLabel(pathOf(list.at(-1)!))} path`,
                true,
              )}
            </Swap>
          </Fold>
        </li>
      )}
    </ol>
  );

  return (
    <section
      ref={root}
      className={cx(styles.root, className)}
      aria-label={title}
      aria-busy={running || loading || undefined}
      onPointerDownCapture={stopAutoplay}
      onKeyDownCapture={stopAutoplay}
    >
      <header className={styles.header}>
        <div className={styles.headText}>
          <h3 className={styles.title}>{title}</h3>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        <button
          type="button"
          className={cx(styles.runButton, running && styles.runButtonStop)}
          disabled={disabled}
          onClick={() => (running ? stop() : start())}
        >
          <Swap id={runLabel} className={styles.runLabel}>
            <span className={styles.runPhase}>
              {runLabel === "stop" ? <Square /> : runLabel === "again" ? <RotateCcw /> : <Play />}
              {runLabel === "stop" ? "Stop" : runLabel === "again" ? "Run again" : "Test run"}
            </span>
          </Swap>
        </button>
      </header>
      <div className={styles.canvas}>
        {loading ? (
          <ol className={styles.list} aria-hidden="true">
            {["52%", "64%", "44%"].map((w, i) => (
              <li key={w} className={styles.item}>
                <div className={styles.inner} data-head={i > 0 ? "" : undefined}>
                  {i > 0 && <span className={styles.head} />}
                  <div className={styles.body}>
                    {i < 2 && <span className={styles.tail} />}
                    <div className={styles.row}>
                      <span className={cx(styles.mark, styles.skeletonMark)} />
                      <span className={styles.skeletonLine} style={{ "--w": w } as CSSProperties} />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        ) : steps.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Start with a trigger</p>
            <p className={styles.emptyText}>Pick the event that starts this workflow.</p>
            <ul className={styles.triggerList}>
              {catalog
                .filter((c) => c.kind === "trigger")
                .map((c) => (
                  <li key={c.title}>
                    <button type="button" className={styles.triggerOption} onClick={() => add(c)} disabled={!editable}>
                      <span className={styles.mark}>{appOf(c.app).mark}</span>
                      <span className={styles.optionTitle}>{c.title}</span>
                      <span className={styles.triggerDetail}>{c.detail}</span>
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ) : (
          renderList(steps)
        )}
      </div>
      <footer className={styles.footer}>
        <p className={styles.summary} aria-hidden="true">
          <Swap id={summary.id} className={styles.summarySwap} itemClassName={styles.summaryInner}>
            {summary.node}
          </Swap>
        </p>
        {editable && !loading && steps.length > 0 && menuItems.length > 0 && (
          <AddMenu label={addLabel} items={menuItems} disabled={running} onAdd={add} />
        )}
      </footer>
      <p className={styles.srOnly} role="status" aria-live="polite">
        {live}
      </p>
    </section>
  );
}

function findTitle(steps: WorkflowStep[], id?: string): string {
  for (const s of steps) {
    if (s.id === id) return s.title;
    for (const p of s.paths ?? []) {
      const t = findTitle(p.steps, id);
      if (t) return t;
    }
  }
  return "";
}

interface StepProps {
  step: WorkflowStep;
  head: boolean;
  tail: boolean;
  run: StepRun | undefined;
  travelling: boolean;
  removable: boolean;
  onRemove: () => void;
  onRetry: () => void;
  tabs: ReactNode;
}

function Step({ step, head, tail, run, travelling, removable, onRemove, onRetry, tabs }: StepProps) {
  const app = appOf(step.app);
  const status: StepStatus = run?.status ?? "idle";
  const started = status !== "idle" && status !== "skipped";
  const statusText =
    status === "running" ? "Running" : status === "done" ? `Done in ${formatMs(run!.ms!)}` : status === "error" ? "Failed" : status === "skipped" ? "Skipped" : KIND_LABEL[step.kind];
  const fill = (on: boolean) => (on ? "done" : "idle");
  const showOutput = (status === "done" && run?.output && run.output.type !== "route") || status === "error";
  return (
    <li className={styles.item}>
      <div className={styles.inner} data-head={head ? "" : undefined}>
        {head && (
          <span className={styles.head} aria-hidden="true">
            <span className={styles.fill} data-state={travelling ? "active" : fill(started)} />
          </span>
        )}
        {travelling && <span className={styles.dot} aria-hidden="true" />}
        <div className={styles.body} data-status={status}>
          {tail && (
            <span className={styles.tail} aria-hidden="true">
              <span className={styles.fill} data-state={fill(status === "done" || status === "error")} />
            </span>
          )}
          <div className={styles.row}>
            <span className={styles.mark}>{app.mark}</span>
            <div className={styles.text}>
              <p className={styles.stepTitle}>
                {step.title}
                <span className={styles.srOnly}>
                  , {app.name}, {statusText}
                </span>
              </p>
              <p className={styles.stepDetail}>
                <span className={styles.detailText} data-hidden={status === "running" || undefined}>
                  {step.detail}
                </span>
                <span className={styles.activity} data-hidden={status === "running" ? undefined : "true"} aria-hidden="true">
                  <span className={cx(styles.shimmer, status === "running" && styles.shimmerOn)}>{step.activity ?? "Working"}</span>
                </span>
              </p>
            </div>
            <span className={styles.status} aria-hidden="true">
              <Swap id={status === "done" ? `done:${formatMs(run!.ms!)}` : status} className={styles.statusSwap} itemClassName={styles.statusInner}>
                <span className={styles.statusContent} data-status={status}>
                  {status === "running" ? (
                    <>
                      <Spinner className={styles.spinner} />
                      <span>Running</span>
                    </>
                  ) : status === "done" ? (
                    <>
                      <Check className={styles.ok} />
                      <span className={styles.tabular}>{formatMs(run!.ms!)}</span>
                    </>
                  ) : status === "error" ? (
                    <>
                      <CircleAlert />
                      <span>Failed</span>
                    </>
                  ) : (
                    <span>{status === "skipped" ? "Skipped" : KIND_LABEL[step.kind]}</span>
                  )}
                </span>
              </Swap>
            </span>
            <span className={styles.removeSlot}>
              {removable && (
                <button type="button" className={styles.remove} aria-label={`Remove ${step.title}`} onClick={onRemove}>
                  <X />
                </button>
              )}
            </span>
          </div>
          {tabs}
          <Fold open={!!showOutput}>
            {status === "error" ? (
              <div className={cx(styles.output, styles.errorOut)}>
                <p className={styles.errorText}>{run?.error}</p>
                <button type="button" className={styles.retry} aria-label={`Retry ${step.title}`} onClick={onRetry}>
                  <RotateCcw />
                  Retry
                </button>
              </div>
            ) : run?.output ? (
              <Output output={run.output} />
            ) : null}
          </Fold>
        </div>
      </div>
    </li>
  );
}

function Output({ output }: { output: WorkflowOutput }) {
  switch (output.type) {
    case "email":
      return (
        <div className={styles.output}>
          <p className={styles.outLine}>
            <span className={styles.name}>{output.from}</span>
            {output.address && <span className={styles.mono}>{output.address}</span>}
          </p>
          <p className={cx(styles.outStrong, styles.clamp1)}>{output.subject}</p>
          <p className={styles.clamp1}>{output.preview}</p>
        </div>
      );
    case "label":
      return (
        <div className={styles.output}>
          <p className={styles.outLine}>
            <span className={styles.label}>
              <span className={styles.labelDot} data-tone={output.label.toLowerCase()} aria-hidden="true" />
              {output.label}
            </span>
            {output.confidence !== undefined && <span className={styles.mono}>{output.confidence.toFixed(2)} confidence</span>}
          </p>
          {output.reason && <Stream text={output.reason} />}
        </div>
      );
    case "message":
      return (
        <div className={styles.output}>
          <p className={styles.outLine}>
            <span className={styles.name}>{output.author}</span>
            <span className={styles.muted}>{output.channel}</span>
            <span className={styles.muted}>now</span>
          </p>
          <p className={styles.clamp2}>{output.text}</p>
        </div>
      );
    case "record":
      return (
        <div className={styles.output}>
          <p className={styles.outLine}>
            <span className={styles.mono}>{output.id}</span>
            <span className={cx(styles.outStrong, styles.clamp1)}>{output.title}</span>
          </p>
          {output.meta && <p className={cx(styles.muted, styles.clamp1)}>{output.meta}</p>}
        </div>
      );
    case "text":
      return (
        <div className={styles.output}>
          <Stream text={output.text} />
        </div>
      );
    default:
      return null;
  }
}

/** Branch paths as a radio group with roving focus; the highlight slides between tabs. */
function PathTabs({ step, selected, onSelect }: { step: WorkflowStep; selected: string; onSelect: (id: string) => void }) {
  const list = step.paths!;
  const track = useRef<HTMLDivElement>(null);
  const hl = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);
  useEffect(() => {
    const el = track.current?.querySelector<HTMLElement>(`[data-path="${selected}"]`);
    const h = hl.current;
    if (!el || !h) return;
    if (!placed.current) h.style.transition = "none";
    h.style.width = `${el.offsetWidth}px`;
    h.style.height = `${el.offsetHeight}px`;
    h.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
    if (!placed.current) {
      void h.offsetWidth;
      h.style.transition = "";
      placed.current = true;
    }
  });
  const onKeyDown = (e: KeyboardEvent) => {
    const i = list.findIndex((p) => p.id === selected);
    const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: list.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const p = list[(next + list.length) % list.length];
    onSelect(p.id);
    track.current?.querySelector<HTMLElement>(`[data-path="${p.id}"]`)?.focus();
  };
  return (
    <div ref={track} className={styles.tabs} role="radiogroup" aria-label={`Paths for ${step.title}`} onKeyDown={onKeyDown}>
      <span ref={hl} className={styles.tabHighlight} aria-hidden="true" />
      {list.map((p) => (
        <button
          key={p.id}
          type="button"
          role="radio"
          aria-checked={p.id === selected}
          tabIndex={p.id === selected ? 0 : -1}
          className={styles.tab}
          data-selected={p.id === selected || undefined}
          data-path={p.id}
          onClick={() => onSelect(p.id)}
        >
          <span className={styles.tabLabel}>{p.label}</span>
        </button>
      ))}
    </div>
  );
}
