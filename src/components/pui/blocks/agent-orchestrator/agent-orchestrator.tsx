"use client";

import "../../lib/pui-foundation.css";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Button } from "../../button/button";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import { SegmentedControl } from "../../segmented-control/segmented-control";
import { CopyButton } from "./controls";
import { ChevronIcon, PlayIcon, RotateIcon, StopIcon, ToolIcon, ZapIcon } from "./icons";
import {
  formatLaneCost,
  formatSeconds,
  formatTokens,
  formatTotalCost,
  initialState,
  isActive,
  ordinal,
  queuePlace,
  reduce,
  result,
  speedText,
  totals,
  type Action,
  type LaneState,
  type LogRow,
  type OrchestratorEvent,
  type OrchestratorLead,
  type OrchestratorResult,
  type OrchestratorRun,
  type OrchestratorSubtask,
  type OrchestratorWorker,
  type RunState,
} from "./model";
import { ReducedMotion } from "./motion";
import { ChunkText, Collapse, Countdown, Counter, Elapsed, Glyph, OutputLine, Shimmer, Swap, chunkWords, useReveal, type GlyphKind } from "./parts";
import { Wires, type WiresHandle } from "./wires";
import styles from "./agent-orchestrator.module.css";

export type {
  OrchestratorEvent,
  OrchestratorLaneResult,
  OrchestratorLead,
  OrchestratorResult,
  OrchestratorRun,
  OrchestratorRunContext,
  OrchestratorSubtask,
  OrchestratorWorker,
} from "./model";

export interface AgentOrchestratorProps {
  /** What the lead was asked to do, shown as the card title. */
  goal: string;
  /** The subagents, one lane each, in order. */
  workers: OrchestratorWorker[];
  /** The lead agent that plans and merges. */
  lead: OrchestratorLead;
  /** Runs the orchestration: Run and Run again call it, Stop aborts its signal, and the card renders the events it yields. */
  run: OrchestratorRun;
  /** Subtasks known before the run. They reach `run` in its context; leave it out when the lead plans at run time. */
  plan?: OrchestratorSubtask[];
  /** How many lanes may work at once. `run` reads the live value through `context.concurrency()`. */
  concurrency?: number;
  defaultConcurrency?: number;
  onConcurrencyChange?: (value: number) => void;
  /** Calls `run` once, the first time the card scrolls into view, unless the reader prefers reduced motion. */
  autoStart?: boolean;
  /** The run finished: the summary, the totals and every lane's result. */
  onComplete?: (result: OrchestratorResult) => void;
  className?: string;
}

const SERIES = 4;
const laneColor = (k: number) => `var(--pui-series-${(k % SERIES) + 1})`;

/** What a status line shows: a glyph, a word, and whether the word shimmers while work runs. */
interface Status {
  glyph: GlyphKind | "tool";
  text: string;
  shimmer?: boolean;
  tone?: "success" | "danger";
}

function StatusBody({ status, tool, children }: { status: Status; tool?: string; children?: ReactNode }) {
  return (
    <>
      <span className={styles.activityIcon}>{status.glyph === "tool" ? <ToolIcon tool={tool ?? ""} /> : <Glyph kind={status.glyph} />}</span>
      {children ?? (status.shimmer ? <Shimmer>{status.text}</Shimmer> : <span>{status.text}</span>)}
    </>
  );
}

function leadStatus(s: RunState, limit: number): Status {
  switch (s.status) {
    case "idle":
      return { glyph: "idle", text: "Ready" };
    case "planning":
      return { glyph: "spin", text: "Planning", shimmer: true };
    case "running": {
      const working = s.lanes.filter(isActive).length;
      const queued = s.lanes.filter((l) => queuePlace(s, l, limit) !== null).length;
      return { glyph: "spin", text: queued ? `${working} working, ${queued} queued` : `${working} working` };
    }
    case "merging":
      return { glyph: "spin", text: "Merging results" };
    case "summarizing":
      return { glyph: "spin", text: "Writing summary", shimmer: true };
    case "done":
      return { glyph: "done", text: "Done" };
    case "stopped":
      return { glyph: "stop", text: "Stopped" };
  }
}

function summaryStatus(s: RunState, expected: number): Status {
  const total = s.dispatching ? s.plan.length : expected;
  const returned = s.lanes.filter((l) => l.phase === "done").length;
  if (s.status === "summarizing") return { glyph: "spin", text: `Merging ${returned} results` };
  if (s.status === "done") return { glyph: "done", text: `Merged ${returned} results` };
  if (s.status === "stopped") return { glyph: "stop", text: `${returned} of ${total} returned` };
  if (!s.dispatching) return { glyph: "idle", text: `Waits for ${total} results` };
  return { glyph: "idle", text: `${returned} of ${total} returned` };
}

/** The lane's current activity: its glyph and word, plus the short status for its accessible name. */
function laneActivity(lane: LaneState, place: number | null): Status & { key: string; label: string } {
  const tool = lane.tool;
  switch (lane.phase) {
    case "waiting":
      return { key: "waiting", glyph: "idle", text: "Waiting for the plan", label: "Waiting for the plan" };
    case "planned":
      if (place !== null) {
        return { key: "queued", glyph: "queued", text: `Queued, ${ordinal(place)} in line`, label: "Queued" };
      }
      return { key: "planned", glyph: "idle", text: "Planned", label: "Planned" };
    case "starting":
      return { key: "starting", glyph: "spin", text: "Starting", shimmer: true, label: "Starting" };
    case "working": {
      if (!tool) return { key: "starting", glyph: "spin", text: "Starting", shimmer: true, label: "Working" };
      const name = tool.attempt > 1 ? `${tool.name}, attempt ${tool.attempt}` : tool.name;
      const text = tool.target ? `${name} · ${tool.target}` : name;
      return { key: `tool:${lane.toolCalls}`, glyph: "tool", text, shimmer: true, label: "Working" };
    }
    case "error":
      return { key: "error", glyph: "error", tone: "danger", text: "Failed", label: lane.error?.retryAt != null ? "Failed, retrying" : "Failed" };
    case "done": {
      const n = lane.toolCalls;
      return { key: "done", glyph: "done", tone: "success", text: `Returned after ${n} tool ${n === 1 ? "call" : "calls"}`, label: "Returned" };
    }
    case "failed":
      return { key: "failed", glyph: "error", tone: "danger", text: "Gave up", label: "Gave up" };
    case "stopped": {
      return { key: "stopped", glyph: "stop", text: lane.dispatchedAt === null ? "Not started" : "Stopped", label: "Stopped" };
    }
  }
}

/** Which kind of output a lane shows; the key decides when the line crossfades. */
function laneOutput(lane: LaneState): { key: string; tone?: "muted" | "danger"; node: ReactNode } {
  const clip = (text: string) => <span className={styles.clip}>{text}</span>;
  if (!lane.subtask) return { key: "empty", tone: "muted", node: clip(" ") };
  if ((lane.phase === "error" || lane.phase === "failed") && lane.error) return { key: `error:${lane.error.message}`, tone: "danger", node: clip(lane.error.message) };
  if (lane.phase === "done" && lane.result !== null) return { key: "result", node: <OutputLine text={lane.result} streaming={false} settled /> };
  if (lane.line) {
    const live = lane.phase === "working" || lane.phase === "starting";
    return { key: `line:${lane.line.key}`, node: <OutputLine text={lane.line.text} streaming={live} settled={!live} /> };
  }
  const brief = lane.subtask.instruction ?? lane.subtask.title;
  return { key: `brief:${brief}`, tone: "muted", node: clip(brief) };
}

function LogItem({ row }: { row: LogRow }) {
  switch (row.kind) {
    case "tool":
      return (
        <li className={styles.logRow} data-tone={row.failed ? "danger" : undefined}>
          <span className={styles.logIcon}>{row.failed ? <Glyph kind="error" /> : <ToolIcon tool={row.tool} />}</span>
          <span className={styles.logMain}>
            <span className={styles.logTitle}>
              {row.failed ? `${row.tool} failed` : row.tool}
              {row.target && <span className={styles.logTarget}> {row.target}</span>}
            </span>
            {row.detail && <span className={styles.logDetail}>{row.detail}</span>}
          </span>
          <Elapsed from={row.start} to={row.end} className={`${styles.tabular} ${styles.logTime}`} />
        </li>
      );
    case "retry":
      return (
        <li className={styles.logRow}>
          <span className={styles.logIcon}>
            <RotateIcon />
          </span>
          <span className={styles.logMain}>
            <span className={styles.logTitle}>Retried</span>
            <span className={styles.logDetail}>Attempt {row.attempt}</span>
          </span>
        </li>
      );
    case "result":
      return (
        <li className={styles.logRow} data-tone="success">
          <span className={styles.logIcon}>
            <Glyph kind="done" />
          </span>
          <span className={styles.logMain}>
            <span className={styles.logTitle}>Returned to the lead</span>
            <span className={styles.logDetail}>{row.text}</span>
          </span>
        </li>
      );
    case "fail":
      return (
        <li className={styles.logRow} data-tone="danger">
          <span className={styles.logIcon}>
            <Glyph kind="error" />
          </span>
          <span className={styles.logMain}>
            <span className={styles.logTitle}>Gave up</span>
            <span className={styles.logDetail}>{row.message}</span>
          </span>
        </li>
      );
  }
}

function Lane({
  lane,
  index,
  place,
  open,
  onToggle,
  laneRef,
}: {
  lane: LaneState;
  index: number;
  place: number | null;
  open: boolean;
  onToggle: () => void;
  laneRef: (el: HTMLDivElement | null) => void;
}) {
  const id = useId();
  const activity = laneActivity(lane, place);
  const output = laneOutput(lane);
  const title = lane.subtask?.title ?? "Unassigned";
  const started = lane.dispatchedAt !== null;
  return (
    <div ref={laneRef} className={styles.lane} data-phase={place !== null ? "queued" : lane.phase} style={{ ["--lane" as string]: laneColor(index) }}>
      <button
        type="button"
        className={styles.laneButton}
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${title}, ${lane.worker.name}. ${activity.label}. ${open ? "Hide" : "Show"} transcript`}
        onClick={onToggle}
      >
        <span className={styles.laneHead}>
          <span className={styles.laneMark} aria-hidden="true">
            {lane.worker.mark}
          </span>
          <span className={styles.laneModel}>{lane.worker.name}</span>
          <span className={styles.laneTime} data-hidden={!started || undefined}>
            <Elapsed from={lane.dispatchedAt} to={lane.endedAt} className={styles.tabular} />
          </span>
        </span>
        <span className={styles.laneTitle} data-muted={!lane.subtask || undefined}>
          <Swap id={title} className={styles.laneTitleText}>
            {title}
          </Swap>
        </span>
        <Swap id={activity.key} className={styles.activity} attrs={{ "data-tone": activity.tone }}>
          <StatusBody status={activity} tool={lane.tool?.name}>
            <span className={styles.activityLabel}>
              {activity.key === "error" && lane.error?.retryAt != null ? (
                <>
                  Failed, retrying in <Countdown at={lane.error.retryAt} className={styles.tabular} />
                </>
              ) : activity.shimmer ? (
                <Shimmer>{activity.text}</Shimmer>
              ) : (
                activity.text
              )}
            </span>
          </StatusBody>
        </Swap>
        <Swap id={output.key} className={styles.output} attrs={{ "data-tone": output.tone }}>
          {output.node}
        </Swap>
        <span className={styles.laneFoot}>
          <span className={styles.laneMetrics} data-hidden={!started || undefined}>
            <span>
              <Counter value={lane.tokens} format={formatTokens} className={styles.tabular} /> tokens
            </span>
            <span className={styles.dot} aria-hidden="true" />
            <Counter value={lane.cost} format={formatLaneCost} className={styles.tabular} />
          </span>
          <ChevronIcon className={styles.chevron} />
        </span>
      </button>
      <Collapse open={open} id={id} className={styles.collapse}>
        <div className={styles.transcript}>
          {!lane.subtask ? (
            <p className={styles.logEmpty}>This lane has no subtask yet.</p>
          ) : !lane.log.length ? (
            <p className={styles.logEmpty}>No tool calls yet.</p>
          ) : (
            <ol className={styles.log}>
              {lane.log.map((row, k) => (
                <LogItem key={k} row={row} />
              ))}
            </ol>
          )}
        </div>
      </Collapse>
    </div>
  );
}

/** The summary is a paragraph and a list; it streams as one sequence of chunks across both. */
function SummaryText({ text }: { text: string }) {
  const blocks = useMemo(() => {
    const lines = text.split("\n").filter((l) => l.trim());
    const out: { list: boolean; chunks: string[] }[] = [];
    for (const line of lines) {
      const list = line.startsWith("- ");
      out.push({ list, chunks: chunkWords(list ? line.slice(2) : line) });
    }
    return out;
  }, [text]);
  const total = blocks.reduce((n, b) => n + b.chunks.length, 0);
  const shown = useReveal(total, true);
  let left = shown;
  const rendered = blocks.map((b) => {
    const n = Math.max(0, Math.min(b.chunks.length, left));
    left -= n;
    return { ...b, chunks: b.chunks.slice(0, n) };
  });
  const paragraphs: ReactNode[] = [];
  for (let k = 0; k < rendered.length; k++) {
    const b = rendered[k];
    if (!b.chunks.length) continue;
    if (!b.list) {
      paragraphs.push(
        <p key={k}>
          {b.chunks.map((c, i) => (
            <span key={i} className={styles.chunk}>
              {c}
            </span>
          ))}
        </p>,
      );
      continue;
    }
    const items: ReactNode[] = [];
    let j = k;
    for (; j < rendered.length && rendered[j].list; j++) {
      if (!rendered[j].chunks.length) continue;
      items.push(
        <li key={j}>
          {rendered[j].chunks.map((c, i) => (
            <span key={i} className={styles.chunk}>
              {c}
            </span>
          ))}
        </li>,
      );
    }
    paragraphs.push(<ul key={k}>{items}</ul>);
    k = j - 1;
  }
  return <div className={styles.summaryText}>{paragraphs}</div>;
}

const planRows = (s: RunState) => s.plan.map((subtask) => ({ subtask, lane: s.lanes.findIndex((l) => l.subtask?.id === subtask.id) }));

function PlanItem({ subtask, lane, open }: { subtask: OrchestratorSubtask; lane: number; open: boolean }) {
  return (
    <Collapse open={open} appear unmountClosed as="li" className={styles.planItem}>
      <span className={styles.planInner}>
        <span className={styles.planDot} aria-hidden="true" style={{ ["--lane" as string]: laneColor(Math.max(0, lane)) } as CSSProperties} />
        <span className={styles.planText}>
          <ChunkText text={subtask.instruction ?? subtask.title} streaming />
        </span>
      </span>
    </Collapse>
  );
}

const plainSummary = (text: string) =>
  text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .join("\n");

export function AgentOrchestrator({
  goal,
  workers,
  lead,
  run,
  plan,
  concurrency,
  defaultConcurrency,
  onConcurrencyChange,
  autoStart = false,
  onComplete,
  className,
}: AgentOrchestratorProps) {
  const reduced = useReducedMotion();
  const maxLimit = Math.max(1, Math.min(4, workers.length));
  const [ownLimit, setOwnLimit] = useState(() => Math.min(maxLimit, Math.max(1, defaultConcurrency ?? maxLimit)));
  const limit = Math.min(maxLimit, Math.max(1, concurrency ?? ownLimit));
  const limitRef = useRef(limit);
  limitRef.current = limit;

  const [state, setState] = useState<RunState>(() => initialState(workers));
  const stateRef = useRef(state);
  const [open, setOpen] = useState<boolean[]>(() => workers.map(() => false));
  // The previous run's plan collapses away while the new one is being written.
  const [leavingPlan, setLeavingPlan] = useState<{ run: number; rows: { subtask: OrchestratorSubtask; lane: number }[] } | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const laneEls = useRef<(HTMLElement | null)[]>([]);
  const wires = useRef<WiresHandle | null>(null);
  const controller = useRef<AbortController | null>(null);
  const started = useRef(false);
  const latest = useRef({ goal, plan, workers, run, onComplete });
  latest.current = { goal, plan, workers, run, onComplete };

  const apply = (action: Action) => {
    stateRef.current = reduce(stateRef.current, action);
    setState(stateRef.current);
  };

  const laneIndex = (subtaskId: string) => stateRef.current.lanes.findIndex((l) => l.subtask?.id === subtaskId);

  const handle = (event: OrchestratorEvent) => {
    apply({ type: "event", at: performance.now(), event });
    if (event.type === "dispatch") wires.current?.pulse(laneIndex(event.subtaskId), "down");
    if (event.type === "result") wires.current?.pulse(laneIndex(event.subtaskId), "up");
    if (event.type === "done") latest.current.onComplete?.(result(stateRef.current));
  };

  const start = async () => {
    controller.current?.abort();
    const ctl = new AbortController();
    controller.current = ctl;
    started.current = true;
    const { goal, plan, workers, run } = latest.current;
    const prev = stateRef.current;
    setLeavingPlan(prev.plan.length ? { run: prev.run, rows: planRows(prev) } : null);
    apply({ type: "start", at: performance.now(), workers });
    try {
      const events = run({ goal, plan: plan ?? [], workers, concurrency: () => limitRef.current, signal: ctl.signal });
      for await (const event of events) {
        if (ctl.signal.aborted) break;
        handle(event);
      }
    } catch (error) {
      if (!ctl.signal.aborted) console.error(error);
    }
  };

  const stop = () => {
    controller.current?.abort();
    apply({ type: "stop", at: performance.now() });
  };

  useEffect(() => () => controller.current?.abort(), []);

  // The first run starts when the block first scrolls into view, never on its own with reduced motion.
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !autoStart) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      if (!started.current && !reducedRef.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) void start();
    });
    io.observe(el);
    return () => io.disconnect();
    // Starting reads the latest props through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  useLayoutEffect(() => {
    setOpen((o) => (o.length === workers.length ? o : workers.map((_, k) => o[k] ?? false)));
  }, [workers.length]);

  const pickLimit = (v: number) => {
    if (concurrency === undefined) setOwnLimit(v);
    onConcurrencyChange?.(v);
  };

  const busy = state.status === "planning" || state.status === "running" || state.status === "merging" || state.status === "summarizing";
  const ran = state.status === "done" || state.status === "stopped";
  const lStatus = leadStatus(state, limit);
  const sStatus = summaryStatus(state, plan?.length ?? workers.length);
  // The totals keep the finished run's numbers while they collapse away for the next run.
  const [shownTotals, setShownTotals] = useState<(ReturnType<typeof totals> & { run: number; speed: string; summary: string }) | null>(null);
  if (state.status === "done" && shownTotals?.run !== state.run) {
    setShownTotals({ ...totals(state), run: state.run, speed: speedText(state), summary: plainSummary(state.summary) });
  }
  const colors = workers.map((_, k) => laneColor(k));
  const on = state.lanes.map((l) => ({ top: l.reached, bottom: l.phase === "done" }));
  const planned = planRows(state);
  const summaryBody: "hint" | "stopped" | "summary" = state.summary ? "summary" : state.status === "stopped" ? "stopped" : "hint";

  return (
    <ReducedMotion.Provider value={reduced}>
      <div
        ref={rootRef}
        className={`${styles.root}${className ? ` ${className}` : ""}`}
        data-lanes={workers.length}
        data-stack={workers.length > 4 || undefined}
        data-ao-root=""
      >
        <header className={styles.header}>
          <h3 className={styles.goal}>{goal}</h3>
          <div className={styles.toolbar}>
            <div className={styles.limit}>
              <span className={styles.limitLabel} aria-hidden="true">
                Concurrency
              </span>
              <SegmentedControl
                label="Concurrency limit"
                options={Array.from({ length: maxLimit }, (_, k) => ({ value: String(k + 1), label: String(k + 1) }))}
                value={String(limit)}
                onValueChange={(v) => pickLimit(Number(v))}
              />
            </div>
            <Button type="button" variant={busy ? "secondary" : "primary"} className={styles.run} onClick={busy ? stop : () => void start()}>
              {busy ? <StopIcon /> : ran ? <RotateIcon /> : <PlayIcon />}
              {busy ? "Stop" : ran ? "Run again" : "Run"}
            </Button>
          </div>
        </header>

        <div className={styles.flow}>
          <section className={styles.node} aria-label="Lead agent">
            <div className={styles.nodeRow}>
              <span ref={markRef} className={styles.nodeMark} aria-hidden="true">
                {lead.mark}
              </span>
              <span className={styles.nodeName}>
                {lead.name}
                <span className={styles.nodeRole}>Lead</span>
              </span>
              <span className={styles.nodeStatus}>
                <Swap id={lStatus.text} className={styles.statusInner}>
                  <StatusBody status={lStatus} />
                </Swap>
                {state.startedAt !== null && <Elapsed from={state.startedAt} to={state.endedAt} className={`${styles.tabular} ${styles.nodeTime}`} />}
              </span>
            </div>
            <div className={styles.nodeBody}>
              <Collapse open={state.status === "idle"} unmountClosed as="p" className={styles.hint}>
                <span className={styles.hintInner}>Writes a plan, then splits it across {workers.length} subagents.</span>
              </Collapse>
              <ol className={styles.plan} aria-label="Plan">
                {[
                  ...(leavingPlan && leavingPlan.run !== state.run ? leavingPlan.rows.map((r) => ({ ...r, run: leavingPlan.run, open: false })) : []),
                  ...planned.map((r) => ({ ...r, run: state.run, open: true })),
                ].map(({ subtask, lane, run, open }) => (
                  <PlanItem key={`${run}:${subtask.id}`} subtask={subtask} lane={lane} open={open} />
                ))}
              </ol>
            </div>
          </section>

          <div className={styles.lanes} style={{ ["--count" as string]: workers.length }}>
            {state.lanes.map((lane, k) => (
              <Lane
                key={lane.worker.id}
                lane={lane}
                index={k}
                place={queuePlace(state, lane, limit)}
                open={open[k] ?? false}
                onToggle={() => setOpen((o) => o.map((v, i) => (i === k ? !v : v)))}
                laneRef={(el) => void (laneEls.current[k] = el)}
              />
            ))}
          </div>

          <section ref={summaryRef} className={styles.node} aria-label="Summary">
            <div className={styles.nodeRow}>
              <span className={styles.nodeMark} aria-hidden="true">
                {lead.mark}
              </span>
              <span className={styles.nodeName}>Summary</span>
              <span className={styles.nodeStatus}>
                <Swap id={sStatus.text} className={styles.statusInner}>
                  <StatusBody status={sStatus} />
                </Swap>
              </span>
            </div>
            <div className={styles.nodeBody}>
              <Swap id={summaryBody} as="div" className={summaryBody === "summary" ? styles.summaryBox : styles.hint}>
                {summaryBody === "summary" ? (
                  <SummaryText text={state.summary} />
                ) : summaryBody === "stopped" ? (
                  "Stopped before the lead could merge the results."
                ) : (
                  "The lead merges what the subagents return here."
                )}
              </Swap>
              {shownTotals && (
                <Collapse open={state.status === "done"} appear unmountClosed delay={40} className={styles.totalsWrap}>
                  <div className={styles.totals}>
                    <dl className={styles.stats}>
                      <div>
                        <dt>Tokens</dt>
                        <dd className={styles.tabular}>{formatTokens(shownTotals.tokens)}</dd>
                      </div>
                      <div>
                        <dt>Cost</dt>
                        <dd className={styles.tabular}>{formatTotalCost(shownTotals.cost)}</dd>
                      </div>
                      <div>
                        <dt>Wall time</dt>
                        <dd className={styles.tabular}>{formatSeconds(shownTotals.wallMs)}</dd>
                      </div>
                      <div>
                        <dt>In sequence</dt>
                        <dd className={styles.tabular}>{formatSeconds(shownTotals.sequentialMs)}</dd>
                      </div>
                    </dl>
                    <div className={styles.speedRow}>
                      <span className={styles.speed}>
                        <ZapIcon />
                        {shownTotals.speed}
                      </span>
                      <CopyButton text={shownTotals.summary} />
                    </div>
                  </div>
                </Collapse>
              )}
            </div>
          </section>

          <Wires mark={markRef} summary={summaryRef} lanes={laneEls} colors={colors} on={on} handle={wires} reduced={reduced} />
        </div>

        <p className={styles.srOnly} role="status" aria-live="polite" data-ao-live="">
          {state.announcement}
        </p>
      </div>
    </ReducedMotion.Provider>
  );
}
