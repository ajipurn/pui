import { Fragment, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Check, ChevronDown, CircleAlert, Copy, ModelMark, Play, Square } from "./icons";
import { ModelMenu, VersionMenu } from "./menus";
import { useIndicator, useReducedMotion } from "./motion";
import {
  EFFORTS,
  FLAKY_CASE,
  SAMPLE_NOW,
  sampleCases,
  sampleVariables,
  sampleVersions,
  simulatedReply,
  studioModels,
  type Effort,
  type PromptModel,
  type PromptPart,
  type PromptTemplate,
  type PromptTestCase,
  type PromptVersion,
} from "./prompt-data";
import { PromptEditor } from "./prompt-editor";
import { estimateTokens, parse, render, variablesIn, wordDiff, type DiffRun } from "./prompt-math";
import { AutoHeight, Popover, Roll, Segmented, Swap, cx, stepKey } from "./parts";
import { useRunner, type RunFn, type RunView } from "./run";
import styles from "./prompt-studio.module.css";

export type { Effort, PromptModel, PromptRunRequest, PromptTemplate, PromptTestCase, PromptVersion } from "./prompt-data";
export { sampleCases, sampleVersions, studioModels } from "./prompt-data";

export interface PromptStudioProps {
  /** Name of the prompt, shown in the header. */
  name?: string;
  /** Saved versions, newest first. */
  versions?: PromptVersion[];
  /** The version open in the editor. Defaults to the newest. */
  versionId?: string;
  /** The version production serves. Defaults to the open version. */
  productionId?: string | null;
  /** The draft the editor opens with. Defaults to the open version's text. */
  template?: PromptTemplate;
  /** Variable order for colours and fields. */
  variables?: string[];
  /** Saved test cases; the first is loaded on mount. */
  testCases?: PromptTestCase[];
  models?: PromptModel[];
  defaultModel?: string;
  defaultEffort?: Effort;
  /** Reference moment for the version menu's relative dates. */
  now?: string | number | Date;
  onRun?: RunFn;
  onPromote?: (versionId: string, previousId: string | null) => void;
  onTemplateChange?: (template: PromptTemplate) => void;
  className?: string;
}

const PARTS: { id: PromptPart; tab: string; label: string; placeholder: string }[] = [
  { id: "system", tab: "System", label: "System prompt", placeholder: "Describe how the model should behave" },
  { id: "user", tab: "User", label: "User prompt", placeholder: "Write the message, with {{variables}}" },
];

/** A variable is laid out wide when any of its values runs long. */
const WIDE_VALUE = 28;

const effortOf = (id: Effort) => EFFORTS.find((e) => e.id === id) ?? EFFORTS[2];

/** Diff text with placeholders drawn as static chips. */
function DiffText({ text, toneOf }: { text: string; toneOf: (name: string) => number }) {
  return (
    <>
      {parse(text).map((p, i) =>
        p.kind === "text" ? (
          <Fragment key={i}>{p.text}</Fragment>
        ) : (
          <span key={i} className={styles.varChip} data-tone={toneOf(p.name)} data-static="">
            {p.name}
          </span>
        ),
      )}
    </>
  );
}

function DiffRunView({ run, toneOf }: { run: DiffRun; toneOf: (name: string) => number }) {
  if (run.kind === "same") return <DiffText text={run.text} toneOf={toneOf} />;
  const added = run.kind === "add";
  const lead = run.text.match(/^(\{\{[A-Za-z_][\w.-]*\}\}|\S+)/)?.[0] ?? "";
  const Tag = added ? "ins" : "del";
  return (
    <Tag className={added ? styles.added : styles.removed}>
      <span className={styles.srOnly}>{added ? "Added: " : "Removed: "}</span>
      <span className={styles.diffLead}>
        <span className={styles.diffSign} aria-hidden="true">
          {added ? "+" : "−"}
        </span>
        <DiffText text={lead} toneOf={toneOf} />
      </span>
      <DiffText text={run.text.slice(lead.length)} toneOf={toneOf} />
    </Tag>
  );
}

function CopyButton({ text, disabled }: { text: string; disabled: boolean }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1400);
    return () => clearTimeout(id);
  }, [copied]);
  return (
    <>
      <button
        type="button"
        className={styles.copy}
        aria-label="Copy reply"
        data-copy-state={copied ? "copied" : "idle"}
        disabled={disabled}
        onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {})}
      >
        {copied ? <Check key="done" width={16} height={16} /> : <Copy key="copy" />}
      </button>
      <span className={styles.srOnly} role="status" aria-live="polite">
        {copied ? "Copy reply: Copied" : ""}
      </span>
    </>
  );
}

const STATUS: Record<RunView["status"], { label: string; icon?: ReactNode; shimmer?: boolean }> = {
  thinking: { label: "Thinking", shimmer: true },
  streaming: { label: "Writing", shimmer: true },
  done: { label: "Reply", icon: <Check className={styles.statusIcon} /> },
  stopped: { label: "Stopped", icon: <Square className={styles.statusIcon} /> },
  error: { label: "Run failed", icon: <CircleAlert className={styles.statusIcon} /> },
};

function footer(run: RunView): string {
  const sim = run.simulated ? "Simulated · " : "";
  if (run.status === "done" && run.stats) return `${sim}${run.stats.seconds} · ${run.stats.tokens} tokens · ${run.stats.cost}`;
  if (run.status === "error") return `${run.simulated ? "Simulated error" : "Error"} · ${run.model.name}`;
  return `${sim}${run.model.name} · ${effortOf(run.effort).long} effort`;
}

/**
 * One card for editing, testing and shipping a prompt template: a header with the version and model
 * chips, System and User editors with {{variable}} chips, a field per variable filled from saved
 * test cases, and a run panel that streams the reply with its latency, tokens and cost.
 */
export function PromptStudio({
  name = "Support reply",
  versions = sampleVersions,
  versionId,
  productionId: productionProp,
  template,
  variables: variableOrder,
  testCases = sampleCases,
  models = studioModels,
  defaultModel = "claude-sonnet-5-5",
  defaultEffort,
  now,
  onRun,
  onPromote,
  onTemplateChange,
  className,
}: PromptStudioProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const open = versions.find((v) => v.id === versionId) ?? versions[0];
  const nowMs = now !== undefined ? new Date(now).getTime() : versions === sampleVersions ? Date.parse(SAMPLE_NOW) : Date.now();

  const [draft, setDraft] = useState<PromptTemplate>(() => template ?? { system: open.system, user: open.user });
  const [part, setPart] = useState<PromptPart>("system");
  const [caseId, setCaseId] = useState(testCases[0]?.id ?? "");
  const [values, setValues] = useState<Record<string, string>>(() => ({ ...testCases[0]?.values }));
  const [modelId, setModelId] = useState(defaultModel);
  const model = models.find((m) => m.id === modelId) ?? models[0];
  const [effort, setEffort] = useState<Effort>(defaultEffort ?? model.defaultEffort);
  const [production, setProduction] = useState<string | null>(productionProp === undefined ? open.id : productionProp);
  const [undo, setUndo] = useState<{ from: string | null; to: string } | null>(null);
  const [pick, setPick] = useState(() => (versions.find((v) => v.id !== open.id) ?? open).id);
  const [compare, setCompare] = useState<string | null>(null);
  const [menu, setMenu] = useState<"version" | "model" | null>(null);
  const [live, setLive] = useState("");
  const [activeVar, setActiveVar] = useState<string | null>(null);
  const [flash, setFlash] = useState<{ name: string; at: number } | null>(null);

  const versionChip = useRef<HTMLButtonElement>(null);
  const modelChip = useRef<HTMLButtonElement>(null);
  const versionList = useRef<HTMLDivElement>(null);
  const modelList = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const tabHighlight = useRef<HTMLSpanElement>(null);
  const reply = useRef<HTMLDivElement>(null);
  const failed = useRef(new Set<string>());
  const { run, start, stop } = useRunner(reply, setLive);
  useIndicator(tabs, tabHighlight, '[role="tab"]', PARTS.findIndex((p) => p.id === part), reduced);

  const testCase = testCases.find((c) => c.id === caseId) ?? testCases[0];
  const listed = variableOrder ?? (versions === sampleVersions ? sampleVariables : variablesIn(open.system, open.user));
  const inDraft = variablesIn(draft.system, draft.user);
  const order = [...listed, ...inDraft.filter((n) => !listed.includes(n))];
  const toneOf = (n: string) => (Math.max(0, order.indexOf(n)) % 4) + 1;
  const fields = order.filter((n) => inDraft.includes(n));
  const missing = fields.filter((n) => !values[n]);
  const wide = (n: string) => Math.max((values[n] ?? "").length, ...testCases.map((c) => (c.values[n] ?? "").length)) > WIDE_VALUE;
  const compared = compare ? versions.find((v) => v.id === compare) : undefined;
  const diff = compared ? wordDiff(compared[part], draft[part]) : null;
  const busy = run?.status === "thinking" || run?.status === "streaming";
  const effortInfo = effortOf(effort);
  const label = (vid: string | null) => versions.find((v) => v.id === vid)?.label ?? "";

  const updateDraft = (p: PromptPart, text: string) => {
    if (draft[p] === text) return;
    const next = { ...draft, [p]: text };
    setDraft(next);
    onTemplateChange?.(next);
  };

  const runPrompt = () => {
    if (!testCase) return;
    const rendered = { system: render(draft.system, values), user: render(draft.user, values) };
    const fail = !onRun && testCases === sampleCases && testCase.id === FLAKY_CASE && !failed.current.has(testCase.id);
    if (fail) failed.current.add(testCase.id);
    start({
      request: { template: draft, rendered, values: { ...values }, model: model.id, effort, testCaseId: testCase.id, versionId: open.id },
      caseLabel: testCase.label,
      model,
      effort,
      inputTokens: estimateTokens(`${rendered.system} ${rendered.user}`),
      onRun,
      simulated: { text: simulatedReply(testCase, values), fail },
    });
  };

  const selectCase = (cid: string) => {
    const c = testCases.find((x) => x.id === cid);
    if (!c) return;
    setCaseId(cid);
    setValues({ ...c.values });
    setLive(`${c.label} test case loaded`);
  };

  const selectModel = (mid: string) => {
    const m = models.find((x) => x.id === mid);
    if (!m) return;
    setModelId(mid);
    setEffort(m.defaultEffort);
    setLive(`${m.name} selected, ${m.defaultEffort} effort`);
  };

  const selectEffort = (e: Effort) => {
    setEffort(e);
    setLive(`${e} effort`);
  };

  const startCompare = () => {
    setCompare(pick);
    setMenu(null);
    setLive(`Comparing ${label(pick)} with ${open.label}`);
    versionChip.current?.focus();
  };

  const exitCompare = () => {
    setCompare(null);
    setLive("Back to editing");
  };

  const promote = () => {
    const previous = production;
    setProduction(pick);
    setUndo({ from: previous, to: pick });
    onPromote?.(pick, previous);
    setLive(`${label(pick)} promoted to production. Undo is available.`);
  };

  const undoPromotion = () => {
    if (!undo) return;
    setProduction(undo.from);
    setUndo(null);
    if (undo.from) onPromote?.(undo.from, undo.to);
    setLive(`Promotion undone. ${undo.from ? `Production serves ${label(undo.from)}.` : "No version is in production."}`);
  };

  const focusField = (n: string) => document.getElementById(`${id}-field-${n}`)?.focus();

  const onCardKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      runPrompt();
    } else if (e.key === "Escape" && compare) {
      e.preventDefault();
      exitCompare();
    }
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") return;
    const next = stepKey(e.key, PARTS.findIndex((p) => p.id === part), PARTS.length);
    if (next === null) return;
    e.preventDefault();
    setPart(PARTS[next].id);
    tabs.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };

  const inProduction = production === open.id;
  const chipState = inProduction ? "Production" : open.id === versions[0].id ? "Latest" : "";
  const tokens = estimateTokens(render(draft[part], values));
  const status = run ? STATUS[run.status] : null;
  const copyable = !!run && (run.status === "done" || run.status === "stopped") && run.text.length > 0;

  return (
    <div className={cx(styles.root, className)}>
      <section className={styles.card} aria-label={`${name} prompt`} onKeyDown={onCardKeyDown}>
        <header className={styles.header}>
          <div className={styles.titleGroup}>
            <h2 className={styles.title}>{name}</h2>
            <button
              ref={versionChip}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={menu === "version"}
              data-state={menu === "version" ? "open" : "closed"}
              aria-label={`Version ${open.label}${inProduction ? ", in production" : ""}. Open versions`}
              className={styles.chip}
              onClick={() => setMenu((m) => (m === "version" ? null : "version"))}
            >
              <span className={styles.chipVersion}>{open.label}</span>
              {chipState && (
                <Swap value={chipState} className={styles.chipState} reduced={reduced}>
                  {inProduction && <span className={styles.liveDot} aria-hidden="true" />}
                  {chipState}
                </Swap>
              )}
              <ChevronDown className={styles.chevron} />
            </button>
          </div>
          <button
            ref={modelChip}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={menu === "model"}
            data-state={menu === "model" ? "open" : "closed"}
            aria-label={`Model ${model.name}, ${effortInfo.long} effort. Change model`}
            className={cx(styles.chip, styles.modelChip)}
            onClick={() => setMenu((m) => (m === "model" ? null : "model"))}
          >
            <Swap value={model.id} reduced={reduced}>
              <ModelMark mark={model.mark} className={styles.mark} />
              <span>{model.short}</span>
            </Swap>
            <Swap value={effort} className={styles.chipState} reduced={reduced}>
              {effortInfo.short}
            </Swap>
            <ChevronDown className={styles.chevron} />
          </button>
        </header>

        <div className={styles.editor}>
          <div className={styles.editorBar}>
            <div ref={tabs} className={styles.tabs} role="tablist" aria-label="Prompt part">
              <span ref={tabHighlight} className={styles.highlight} aria-hidden="true" />
              {PARTS.map((p) => {
                const changed = !!compared && compared[p.id] !== draft[p.id];
                return (
                  <button
                    key={p.id}
                    id={`${id}-tab-${p.id}`}
                    type="button"
                    className={styles.tab}
                    role="tab"
                    aria-selected={part === p.id}
                    aria-controls={`${id}-${p.id}`}
                    tabIndex={part === p.id ? 0 : -1}
                    data-on={part === p.id || undefined}
                    onClick={() => setPart(p.id)}
                    onKeyDown={onTabKeyDown}
                  >
                    <span className={styles.segLabel}>
                      {p.tab}
                      {changed && (
                        <>
                          <span className={styles.tabDot} aria-hidden="true" />
                          <span className={styles.srOnly}>, changed</span>
                        </>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className={styles.corner}>
              {diff ? (
                <div key="diff" className={styles.cornerItem}>
                  <span className={styles.diffStats}>
                    <span className={styles.statAdd}>
                      <span aria-hidden="true">+</span>
                      {diff.added}
                      <span className={styles.srOnly}> words added</span>
                    </span>
                    <span className={styles.statRemove}>
                      <span aria-hidden="true">−</span>
                      {diff.removed}
                      <span className={styles.srOnly}> words removed</span>
                    </span>
                  </span>
                  <button type="button" className={styles.button} onClick={exitCompare}>
                    Back to editing
                  </button>
                </div>
              ) : (
                <div key="tokens" className={styles.cornerItem}>
                  <span className={styles.tokens}>
                    <Roll value={tokens} />
                    <span>tokens</span>
                  </span>
                </div>
              )}
            </div>
          </div>

          <AutoHeight reduced={reduced}>
            <div className={styles.editorStack}>
              {PARTS.map((p) => {
                const hidden = !!compared || part !== p.id;
                return (
                  <div
                    key={p.id}
                    id={`${id}-${p.id}`}
                    role="tabpanel"
                    aria-labelledby={`${id}-tab-${p.id}`}
                    className={styles.pane}
                    data-hidden={hidden || undefined}
                    inert={hidden}
                  >
                    <PromptEditor
                      value={draft[p.id]}
                      onChange={(text) => updateDraft(p.id, text)}
                      variables={order}
                      toneOf={toneOf}
                      label={p.label}
                      missing={missing}
                      activeVariable={activeVar}
                      flash={flash}
                      onChipClick={focusField}
                      onSubmit={runPrompt}
                      placeholder={p.placeholder}
                      aria-describedby={`${id}-hint`}
                      contentEditable={!hidden}
                      tabIndex={hidden ? -1 : 0}
                    />
                  </div>
                );
              })}
              {compared && diff && (
                <div className={styles.diffPane} role="region" aria-label={`Changes from ${compared.label} to ${open.label}, ${part} prompt`}>
                  <div className={styles.diffText}>
                    {diff.runs.map((r, i) => (
                      <DiffRunView key={i} run={r} toneOf={toneOf} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </AutoHeight>

          <div className={styles.hint} id={`${id}-hint`}>
            <Swap value={compared ? `compare-${compared.id}` : "edit"} reduced={reduced}>
              {compared ? (
                <>
                  <span className={styles.hintVersions}>
                    {compared.label} to {open.label}
                  </span>
                  <span className={styles.legendAdd}>+ added</span>
                  <span className={styles.legendRemove}>− removed</span>
                </>
              ) : (
                <>
                  Type <span className={styles.hintKey}>{"{{"}</span> to add a variable
                </>
              )}
            </Swap>
          </div>
        </div>

        <div className={styles.vars}>
          <AutoHeight reduced={reduced}>
            <div className={styles.fields}>
              {fields.map((n) => (
                <label key={n} className={styles.field} data-tone={toneOf(n)} data-wide={wide(n) || undefined}>
                  <span className={styles.fieldLabel}>
                    <span className={styles.fieldDot} aria-hidden="true" />
                    {n}
                  </span>
                  <input
                    id={`${id}-field-${n}`}
                    className={styles.input}
                    spellCheck={false}
                    autoComplete="off"
                    placeholder="Empty"
                    value={values[n] ?? ""}
                    onChange={(e) => {
                      const v = e.target.value;
                      setValues((cur) => ({ ...cur, [n]: v }));
                      setFlash({ name: n, at: performance.now() });
                    }}
                    onFocus={() => setActiveVar(n)}
                    onBlur={() => setActiveVar((a) => (a === n ? null : a))}
                  />
                </label>
              ))}
            </div>
          </AutoHeight>
          <div className={styles.runRow}>
            <Segmented
              label="Test case"
              options={testCases.map((c) => ({ value: c.id, label: c.label }))}
              value={caseId}
              onChange={selectCase}
              className={styles.cases}
              reduced={reduced}
            />
            <button
              type="button"
              className={styles.run}
              aria-label={busy ? "Stop run" : "Run prompt"}
              aria-keyshortcuts="Meta+Enter Control+Enter"
              data-running={busy || undefined}
              onClick={busy ? stop : runPrompt}
            >
              <span className={styles.runIcon} aria-hidden="true">
                <Play data-on={!busy || undefined} />
                <Square data-on={busy || undefined} />
              </span>
              <span className={styles.runLabel} aria-hidden="true">
                <span data-on={!busy || undefined}>Run</span>
                <span data-on={busy || undefined}>Stop</span>
              </span>
              <span className={styles.runKeys} aria-hidden="true">
                ⌘↵
              </span>
            </button>
          </div>
        </div>

        <AutoHeight className={styles.outputFrame} hold={busy} reduced={reduced}>
          <div className={styles.output} data-state={run?.status ?? "idle"}>
            {!run || !status ? (
              <div className={styles.outputIdle}>
                <span>
                  Run <span className={styles.idleCase}>{testCase?.label}</span> to see the reply here.{onRun ? "" : " Runs are simulated."}
                </span>
              </div>
            ) : (
              <>
                <div className={styles.outputHead}>
                  <Swap value={`${run.status}:${run.caseLabel}`} className={styles.outputStatus} reduced={reduced}>
                    <span className={styles.outputStatusInner} data-status={run.status}>
                      {status.icon}
                      <span className={status.shimmer ? styles.shimmer : undefined}>{status.label}</span>
                      <span className={styles.outputCase}>{run.caseLabel}</span>
                    </span>
                  </Swap>
                  <span className={styles.outputCopy} data-on={copyable || undefined}>
                    <CopyButton text={run.text} disabled={!copyable} />
                  </span>
                </div>
                <div className={styles.outputBody}>
                  <div className={styles.outputRun}>
                    {run.status === "error" ? (
                      <div className={styles.errorBox} role="alert">
                        <p className={styles.errorText}>{run.error}</p>
                        <button type="button" className={styles.button} data-variant="secondary" onClick={runPrompt}>
                          Retry
                        </button>
                      </div>
                    ) : (
                      <div ref={reply} className={styles.reply} aria-busy={busy || undefined} />
                    )}
                  </div>
                </div>
                <div className={styles.outputFoot}>
                  <Swap value={footer(run)} className={styles.outputFootText} reduced={reduced}>
                    {footer(run)}
                  </Swap>
                </div>
              </>
            )}
          </div>
        </AutoHeight>
      </section>

      <div className={styles.srOnly} role="status" aria-live="polite">
        {live}
      </div>

      <Popover
        open={menu === "version"}
        anchor={versionChip}
        align="start"
        label="Versions"
        className={styles.versionMenu}
        onClose={() => setMenu(null)}
        initialFocus={() => versionList.current?.querySelector<HTMLElement>('[aria-checked="true"]')}
        reduced={reduced}
      >
        <VersionMenu
          versions={versions}
          openId={open.id}
          productionId={production}
          pickId={pick}
          canUndo={!!undo}
          now={nowMs}
          reduced={reduced}
          listRef={versionList}
          onPick={setPick}
          onCompare={startCompare}
          onPromote={promote}
          onUndo={undoPromotion}
        />
      </Popover>
      <Popover
        open={menu === "model"}
        anchor={modelChip}
        align="end"
        label="Model and effort"
        className={styles.modelMenu}
        onClose={() => setMenu(null)}
        initialFocus={() => modelList.current?.querySelector<HTMLElement>('[aria-checked="true"]')}
        reduced={reduced}
      >
        <ModelMenu
          models={models}
          modelId={model.id}
          effort={effort}
          reduced={reduced}
          listRef={modelList}
          onModel={selectModel}
          onEffort={selectEffort}
        />
      </Popover>
    </div>
  );
}
