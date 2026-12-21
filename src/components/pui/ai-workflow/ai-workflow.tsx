"use client";

import "../lib/pui-foundation.css";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Button, IconButton } from "../button/button";
import { prefersReducedMotion } from "../lib/use-reduced-motion";
import { SegmentedControl } from "../segmented-control/segmented-control";
import { AddMenu } from "./add-menu";
import { APP_MARKS, Check, CircleAlert, Play, RotateCcw, Spinner, Square, X } from "./marks";
import type { RunStatus, StepKind, StepRun, StepStatus, WorkflowApp, WorkflowCatalogItem, WorkflowOutput, WorkflowRun, WorkflowStep } from "./model";
import { Fold, Stream, Swap, cx } from "./motion";
import styles from "./ai-workflow.module.css";

export type {
  AppId,
  RunStatus,
  StepKind,
  StepRun,
  StepStatus,
  WorkflowApp,
  WorkflowCatalogItem,
  WorkflowOutput,
  WorkflowPath,
  WorkflowRun,
  WorkflowStep,
} from "./model";

export interface AiWorkflowProps {
  title: string;
  description?: string;
  /** The flow, when the app owns it. */
  steps?: WorkflowStep[];
  /** The first flow, when the card owns it. */
  defaultSteps?: WorkflowStep[];
  /** Called with the whole flow after the user adds or removes a step. */
  onStepsChange?: (steps: WorkflowStep[]) => void;
  /** What the add menu and the empty state offer. */
  catalog?: WorkflowCatalogItem[];
  /** The current test run. The card animates each step as its status changes. */
  run?: WorkflowRun;
  /** Test run and Run again. The button shows only with this. */
  onRun?: () => void;
  /** Stop, while a run is in progress. */
  onStop?: () => void;
  /** Retry on a failed step. */
  onRetry?: (step: WorkflowStep) => void;
  loading?: boolean;
  editable?: boolean;
  className?: string;
}

const IDLE_RUN: WorkflowRun = { status: "idle", steps: {} };
const KIND_LABEL: Record<StepKind, string> = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" };
/** How long the dot takes down a connector before the step it reaches shows as running. */
const TRAVEL_MS = 240;

const formatMs = (ms: number) => (ms < 1000 ? `${Math.round(ms)}ms` : `${(ms / 1000).toFixed(1)}s`);
const appOf = (app: WorkflowApp) => (typeof app === "string" ? APP_MARKS[app] : app);

function countSteps(steps: WorkflowStep[]): number {
  return steps.reduce((n, s) => n + 1 + (s.paths?.reduce((m, p) => m + countSteps(p.steps), 0) ?? 0), 0);
}

function findStep(steps: WorkflowStep[], id: string): WorkflowStep | undefined {
  for (const s of steps) {
    if (s.id === id) return s;
    const hit = s.paths && findStep(s.paths.flatMap((p) => p.steps), id);
    if (hit) return hit;
  }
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

const totalMs = (run: WorkflowRun) => Object.values(run.steps).reduce((ms, r) => ms + (r.status === "done" ? (r.durationMs ?? 0) : 0), 0);

/** What changed between two runs, for the live region: the run starting or ending, a step finishing or failing. */
function announce(before: WorkflowRun, after: WorkflowRun, steps: WorkflowStep[], pathLabel: (id: string) => string): string | null {
  if (after.status !== before.status) {
    if (after.status === "running") return before.status === "failed" ? "Retrying the failed step." : "Test run started.";
    if (after.status === "passed") return `Test run passed in ${formatMs(totalMs(after))}.`;
    if (after.status === "stopped") return "Test run stopped.";
  }
  for (const [id, r] of Object.entries(after.steps)) {
    if (before.steps[id]?.status === r.status) continue;
    const title = findStep(steps, id)?.title ?? id;
    if (r.status === "done") return `${title}: ${summarize(r.output, pathLabel)}`;
    if (r.status === "error") return `${title} failed. ${r.error ?? ""}`.trim();
  }
  return null;
}

/** The step that just started running, when it has a connector above it for the dot to travel down. */
function startedStep(before: WorkflowRun, after: WorkflowRun, firstId: string | undefined) {
  for (const [id, r] of Object.entries(after.steps)) if (r.status === "running" && before.steps[id]?.status !== "running" && id !== firstId) return id;
  return null;
}

export function AiWorkflow({
  title,
  description,
  steps: controlled,
  defaultSteps,
  onStepsChange,
  catalog = [],
  run = IDLE_RUN,
  onRun,
  onStop,
  onRetry,
  loading = false,
  editable = true,
  className,
}: AiWorkflowProps) {
  const [inner, setInner] = useState<WorkflowStep[]>(() => defaultSteps ?? []);
  const steps = controlled ?? inner;
  const [paths, setPaths] = useState<Record<string, string>>({});
  const [live, setLive] = useState("");
  /** An edit after a run ends puts the footer back on the step count until the next run. */
  const [edited, setEdited] = useState(false);
  /** The step whose incoming connector the dot is travelling down; it shows as idle until the dot arrives. */
  const [travel, setTravel] = useState<string | null>(null);
  const [seen, setSeen] = useState(run);

  const branch = steps.at(-1)?.paths ? steps.at(-1)! : null;
  const pathOf = (b: WorkflowStep) => paths[b.id] ?? b.paths![0].id;
  const pathLabel = (id: string) => branch?.paths?.find((p) => p.id === id)?.label ?? id;

  // A new run from the app: announce what changed, start the dot toward a step that just began, and follow a branch's decision.
  if (seen !== run) {
    setSeen(run);
    setEdited(false);
    const said = announce(seen, run, steps, pathLabel);
    if (said) setLive(said);
    const started = prefersReducedMotion() ? null : startedStep(seen, run, steps[0]?.id);
    if (started) setTravel(started);
    if (branch) {
      const route = run.steps[branch.id]?.output;
      if (route?.type === "route" && seen.steps[branch.id]?.output !== route && paths[branch.id] !== route.pathId) setPaths((p) => ({ ...p, [branch.id]: route.pathId }));
    }
  }
  useEffect(() => {
    if (!travel) return;
    const timer = setTimeout(() => setTravel(null), TRAVEL_MS);
    return () => clearTimeout(timer);
  }, [travel]);

  const setSteps = (next: WorkflowStep[]) => {
    if (controlled === undefined) setInner(next);
    onStepsChange?.(next);
    setEdited(true);
  };

  const add = (item: WorkflowCatalogItem) => {
    const step: WorkflowStep = { ...item, id: `step-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}` };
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
    const found = findStep(steps, id);
    setSteps(drop(steps));
    if (found) setLive(`Removed ${found.title}.`);
  };

  const running = run.status === "running";
  /** After an edit, a finished run no longer describes the flow. */
  const status: RunStatus = edited && !running ? "idle" : run.status;
  const failedId = Object.entries(run.steps).find(([, r]) => r.status === "error")?.[0];
  const disabled = loading || steps.length === 0;

  const count = countSteps(steps);
  const runLabel = running ? "stop" : status === "passed" || status === "failed" ? "again" : "test";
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
        : status === "passed"
          ? {
              id: "passed",
              node: (
                <>
                  <span className={cx(styles.summaryIcon, styles.ok)}>
                    <Check />
                  </span>
                  <span className={styles.summaryText}>
                    Passed in <span className={styles.tabular}>{formatMs(totalMs(run))}</span>
                  </span>
                </>
              ),
            }
          : status === "failed"
            ? {
                id: "failed",
                node: (
                  <>
                    <span className={cx(styles.summaryIcon, styles.bad)}>
                      <CircleAlert />
                    </span>
                    <span className={styles.summaryText}>Failed at {failedId ? findStep(steps, failedId)?.title : ""}</span>
                  </>
                ),
              }
            : status === "stopped"
              ? {
                  id: "stopped",
                  node: (
                    <>
                      <span className={styles.summaryIcon}>
                        <Square />
                      </span>
                      <span className={styles.summaryText}>Stopped</span>
                    </>
                  ),
                }
              : {
                id: `idle:${count}`,
                node: (
                  <span className={styles.summaryText}>
                    <span className={styles.tabular}>{count}</span> {count === 1 ? "step" : "steps"}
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
            travelling={travel === step.id}
            removable={editable && !running && step.kind !== "trigger"}
            onRemove={() => remove(step.id)}
            onRetry={onRetry && (() => onRetry(step))}
            tabs={
              step.paths ? (
                <div className={styles.tabs}>
                  <SegmentedControl
                    size="xs"
                    label={`Paths for ${step.title}`}
                    options={step.paths.map((path) => ({ value: path.id, label: path.label }))}
                    value={pathOf(step)}
                    onValueChange={(id) => setPaths((p) => ({ ...p, [step.id]: id }))}
                  />
                </div>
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
    <section className={cx(styles.root, className)} aria-label={title} aria-busy={running || loading || undefined}>
      <header className={styles.header}>
        <div className={styles.headText}>
          <h3 className={styles.title}>{title}</h3>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        {onRun && (
          <Button
            type="button"
            variant={running ? "secondary" : "primary"}
            size="sm"
            className={cx(styles.runButton, running && styles.runButtonStop)}
            disabled={disabled || (running && !onStop)}
            onClick={() => (running ? onStop?.() : onRun())}
          >
            {runLabel === "stop" ? <Square /> : runLabel === "again" ? <RotateCcw /> : <Play />}
            {runLabel === "stop" ? "Stop" : runLabel === "again" ? "Run again" : "Test run"}
          </Button>
        )}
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

interface StepProps {
  step: WorkflowStep;
  head: boolean;
  tail: boolean;
  run: StepRun | undefined;
  travelling: boolean;
  removable: boolean;
  onRemove: () => void;
  onRetry?: () => void;
  tabs: ReactNode;
}

function Step({ step, head, tail, run: given, travelling, removable, onRemove, onRetry, tabs }: StepProps) {
  const app = appOf(step.app);
  const run: StepRun | undefined = travelling ? undefined : given;
  const status: StepStatus = run?.status ?? "idle";
  const started = status !== "idle" && status !== "skipped";
  const statusText =
    status === "running" ? "Running" : status === "done" ? `Done in ${formatMs(run?.durationMs ?? 0)}` : status === "error" ? "Failed" : status === "skipped" ? "Skipped" : KIND_LABEL[step.kind];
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
              <Swap id={status === "done" ? `done:${formatMs(run?.durationMs ?? 0)}` : status} className={styles.statusSwap} itemClassName={styles.statusInner}>
                <span className={styles.statusContent} data-status={status}>
                  {status === "running" ? (
                    <>
                      <Spinner className={styles.spinner} />
                      <span>Running</span>
                    </>
                  ) : status === "done" ? (
                    <>
                      <Check className={styles.ok} />
                      <span className={styles.tabular}>{formatMs(run?.durationMs ?? 0)}</span>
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
                <IconButton type="button" variant="ghost" size="xs" className={styles.remove} aria-label={`Remove ${step.title}`} onClick={onRemove}>
                  <X />
                </IconButton>
              )}
            </span>
          </div>
          {tabs}
          <Fold open={!!showOutput}>
            {status === "error" ? (
              <div className={cx(styles.output, styles.errorOut)}>
                <p className={styles.errorText}>{run?.error}</p>
                {onRetry && (
                  <Button type="button" variant="secondary" size="xs" className={styles.retry} aria-label={`Retry ${step.title}`} onClick={onRetry}>
                    <RotateCcw />
                    Retry
                  </Button>
                )}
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
