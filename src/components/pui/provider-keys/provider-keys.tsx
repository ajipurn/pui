import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Check, CircleAlert, CircleCheck, CircleDashed, Copy, Eye, EyeOff, Plus, RefreshCw, ShieldCheck, Trash } from "./icons";
import { KeyForm, type FormMode } from "./key-form";
import { Collapse, Swap } from "./motion";
import {
  DEFAULT_PROVIDERS,
  PROVIDERS,
  lastFour,
  relativeTime,
  sampleWorkspace,
  type KeyTestResult,
  type ProviderId,
  type ProviderKey,
} from "./providers";
import { useTooltip } from "./tooltip";
import styles from "./provider-keys.module.css";

export type { KeyTestResult, ProviderId, ProviderKey } from "./providers";

export interface ProviderKeysProps {
  keys?: ProviderKey[];
  defaultKeys?: ProviderKey[];
  onKeysChange?: (keys: ProviderKey[]) => void;
  providers?: ProviderId[];
  testKey?: (request: { provider: ProviderId; key?: string; signal: AbortSignal }) => Promise<KeyTestResult>;
  onSave?: (provider: ProviderId, key: string, mode: FormMode) => void;
  onRemove?: (provider: ProviderId) => void;
  onCopy?: (provider: ProviderId) => void;
  revealDuration?: number;
  undoDuration?: number;
  loading?: boolean;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode | null;
  className?: string;
}

const COPIED_MS = 1450;
const RETEST_MS = 750;
const CLOCK_MS = 30_000;

type Editing = { provider: ProviderId; mode: FormMode; from: "row" | "header"; session: number };
type Removal = { previous: ProviderKey; index: number; at: number };

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");

/** Simulated test: stored invalid keys fail again, everything else connects with its model's latency. */
function simulate(provider: ProviderId, stored: ProviderKey | undefined, delay: number, signal: AbortSignal) {
  return new Promise<KeyTestResult>((resolve, reject) => {
    const t = setTimeout(() => {
      if (stored?.status === "invalid") resolve({ ok: false, error: stored.error ?? "The provider rejected the key" });
      else resolve({ ok: true, detail: `${PROVIDERS[provider].model} answered in ${PROVIDERS[provider].latency} ms` });
    }, delay);
    signal.addEventListener("abort", () => {
      clearTimeout(t);
      reject(signal.reason);
    });
  });
}

export function ProviderKeys({
  keys: controlled,
  defaultKeys,
  onKeysChange,
  providers = DEFAULT_PROVIDERS,
  testKey,
  onSave,
  onRemove,
  onCopy,
  revealDuration = 5000,
  undoDuration = 5000,
  loading = false,
  title = "Provider keys",
  description,
  footer,
  className,
}: ProviderKeysProps) {
  const titleId = useId();
  const root = useRef<HTMLElement>(null);
  const [inner, setInner] = useState<ProviderKey[]>(() => defaultKeys ?? sampleWorkspace());
  const keys = controlled ?? inner;
  const latest = useRef(keys);
  latest.current = keys;

  const [now, setNow] = useState(() => Date.now());
  const [live, setLive] = useState("");
  const [revealed, setRevealed] = useState<Partial<Record<ProviderId, true>>>({});
  const [copied, setCopied] = useState<ProviderId | null>(null);
  const [testing, setTesting] = useState<Partial<Record<ProviderId, true>>>({});
  const [removed, setRemoved] = useState<Partial<Record<ProviderId, Removal>>>({});
  const [editing, setEditing] = useState<Editing | null>(null);
  const timers = useRef(new Map<string, number>());
  const aborts = useRef(new Set<AbortController>());
  const pendingFocus = useRef<string | null>(null);
  const sessions = useRef(0);

  const simulated = !testKey;
  const say = (text: string, sim = true) => setLive(sim && simulated ? `${text} Simulated, nothing was sent.` : text);
  const later = (name: string, ms: number, fn: () => void) => {
    clearTimeout(timers.current.get(name));
    timers.current.set(name, window.setTimeout(() => {
      timers.current.delete(name);
      fn();
    }, ms));
  };
  const commit = (next: ProviderKey[]) => {
    latest.current = next;
    if (controlled === undefined) setInner(next);
    onKeysChange?.(next);
  };
  const put = (key: ProviderKey) => {
    const list = latest.current;
    const i = list.findIndex((k) => k.provider === key.provider);
    commit(i < 0 ? [...list, key] : list.map((k, j) => (j === i ? key : k)));
  };
  const focusLater = (selector: string) => (pendingFocus.current = selector);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), CLOCK_MS);
    const t = timers.current;
    const a = aborts.current;
    return () => {
      clearInterval(id);
      for (const v of t.values()) clearTimeout(v);
      for (const c of a) c.abort();
    };
  }, []);

  useLayoutEffect(() => {
    const sel = pendingFocus.current;
    if (!sel) return;
    pendingFocus.current = null;
    root.current?.querySelector<HTMLElement>(`${sel}:not([inert] *)`)?.focus();
  });

  const byId = new Map(keys.map((k) => [k.provider, k]));
  const isSet = (p: ProviderId) => {
    const k = byId.get(p);
    return !!k && k.status !== "unset";
  };

  const reveal = (p: ProviderId) => {
    const name = PROVIDERS[p].name;
    if (revealed[p]) {
      setRevealed(({ [p]: _, ...rest }) => rest);
      clearTimeout(timers.current.get(`reveal:${p}`));
      say(`${name} key hidden.`);
      return;
    }
    setRevealed((r) => ({ ...r, [p]: true }));
    say(`${name} key shown for ${Math.round(revealDuration / 1000)} seconds.`);
    later(`reveal:${p}`, revealDuration, () => setRevealed(({ [p]: _, ...rest }) => rest));
  };

  const copy = (p: ProviderId) => {
    const value = byId.get(p)?.value;
    if (!value) return;
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(p);
    say(`${PROVIDERS[p].name} key copied to the clipboard`, false);
    onCopy?.(p);
    later("copied", COPIED_MS, () => setCopied(null));
  };

  const retest = async (p: ProviderId) => {
    if (testing[p]) return;
    const name = PROVIDERS[p].name;
    setTesting((t) => ({ ...t, [p]: true }));
    say(`Testing the ${name} key.`);
    const ctrl = new AbortController();
    aborts.current.add(ctrl);
    let result: KeyTestResult;
    try {
      result = testKey ? await testKey({ provider: p, signal: ctrl.signal }) : await simulate(p, byId.get(p), RETEST_MS, ctrl.signal);
    } catch {
      if (ctrl.signal.aborted) return;
      result = { ok: false, error: "The test could not reach the provider" };
    } finally {
      aborts.current.delete(ctrl);
    }
    const t = Date.now();
    setNow(t);
    setTesting(({ [p]: _, ...rest }) => rest);
    const stored = latest.current.find((k) => k.provider === p);
    if (!stored) return;
    if (result.ok) {
      put({ ...stored, status: "connected", lastUsedAt: t, checkedAt: t, error: undefined });
      say(`${name} connected.${result.detail ? ` ${result.detail}.` : ""}`);
    } else {
      put({ ...stored, status: "invalid", checkedAt: t, error: result.error });
      say(`${name} rejected the key: ${result.error}.`);
    }
  };

  const remove = (p: ProviderId) => {
    const list = latest.current;
    const index = list.findIndex((k) => k.provider === p);
    if (index < 0) return;
    const t = Date.now();
    setNow(t);
    setRemoved((r) => ({ ...r, [p]: { previous: list[index], index, at: t } }));
    setRevealed(({ [p]: _, ...rest }) => rest);
    if (editing?.provider === p) setEditing(null);
    commit(list.filter((_, j) => j !== index));
    say(`${PROVIDERS[p].name} key removed. Undo is available for ${Math.round(undoDuration / 1000)} seconds.`);
    focusLater(`[data-undo="${p}"]`);
    later(`undo:${p}`, undoDuration, () => {
      setRemoved(({ [p]: _, ...rest }) => rest);
      onRemove?.(p);
      if (document.activeElement?.matches(`[data-undo="${p}"]`)) focusLater(`[data-add="${p}"]`);
    });
  };

  const undo = (p: ProviderId) => {
    const r = removed[p];
    if (!r) return;
    clearTimeout(timers.current.get(`undo:${p}`));
    setRemoved(({ [p]: _, ...rest }) => rest);
    const list = latest.current.filter((k) => k.provider !== p);
    commit([...list.slice(0, r.index), r.previous, ...list.slice(r.index)]);
    setNow(Date.now());
    say(`${PROVIDERS[p].name} key restored.`);
    focusLater(`[data-remove="${p}"]`);
  };

  const openForm = (p: ProviderId, mode: FormMode, from: Editing["from"]) => {
    if (editing?.provider === p && editing.from === from) return closeForm(true);
    setEditing({ provider: p, mode, from, session: ++sessions.current });
  };
  const closeForm = (refocus: boolean) => {
    if (!editing) return;
    const { provider: p, mode, from } = editing;
    setEditing(null);
    if (refocus) focusLater(from === "header" ? "header button" : mode === "add" ? `[data-add="${p}"]` : `[data-rotate="${p}"]`);
  };
  const saved = (p: ProviderId, value: string, mode: FormMode) => {
    const t = Date.now();
    setNow(t);
    put({ provider: p, status: "connected", value, lastUsedAt: undefined, checkedAt: t });
    onSave?.(p, value, mode);
    say(`${PROVIDERS[p].name} key ${mode === "add" ? "added" : "rotated"} and connected.`);
    setEditing(null);
    focusLater(`[data-rotate="${p}"]`);
  };

  const firstUnset = providers.find((p) => !isSet(p) && !removed[p]);

  const tipLabel = (id: string) => {
    const [kind, p] = id.split(":") as [string, ProviderId];
    const key = byId.get(p);
    switch (kind) {
      case "status":
        return key?.status === "invalid" ? `${key.error ?? "The key was rejected"}. Test again` : "Test connection";
      case "reveal":
        return revealed[p] ? "Hide key" : `Reveal for ${Math.round(revealDuration / 1000)} seconds`;
      case "copy":
        return copied === p ? "Copied" : "Copy key";
      case "rotate":
        return key?.status === "invalid" ? "Replace key" : "Rotate key";
      case "remove":
        return "Remove key";
    }
    return null;
  };
  const tip = useTooltip(root, tipLabel, copied ? `copy:${copied}` : null);

  return (
    <section ref={root} className={cx(styles.root, className)} aria-labelledby={titleId} {...tip.handlers}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h3 id={titleId} className={styles.title}>
            {title}
          </h3>
          {description ? <p className={styles.description}>{description}</p> : null}
        </div>
        <button
          type="button"
          className={styles.headerButton}
          disabled={loading || !firstUnset}
          aria-expanded={editing?.from === "header" ? true : undefined}
          onClick={() => firstUnset && openForm(firstUnset, "add", "header")}
        >
          <Plus />
          Add key
        </button>
      </header>
      <ul className={styles.list} aria-label="API keys by provider" aria-busy={loading || undefined}>
        {providers.map((p) =>
          loading ? (
            <SkeletonRow key={p} />
          ) : (
            <Row
              key={p}
              provider={p}
              entry={byId.get(p)}
              now={now}
              revealed={!!revealed[p]}
              copied={copied === p}
              testing={!!testing[p]}
              removal={removed[p]}
              editing={editing?.provider === p ? editing : null}
              revealDuration={revealDuration}
              actions={{ reveal, copy, retest, remove, undo, openForm }}
              form={{
                testKey,
                onCancel: () => closeForm(true),
                onSaved: saved,
              }}
            />
          ),
        )}
      </ul>
      {footer === null ? null : (
        <p className={styles.footer}>
          {footer ?? (
            <>
              <ShieldCheck />
              <span>Keys are encrypted with AES-256 and never written to logs.</span>
            </>
          )}
        </p>
      )}
      <span className={styles.srOnly} role="status" aria-live="polite">
        {live}
      </span>
      {tip.layer}
    </section>
  );
}

interface RowProps {
  provider: ProviderId;
  entry: ProviderKey | undefined;
  now: number;
  revealed: boolean;
  copied: boolean;
  testing: boolean;
  removal: Removal | undefined;
  editing: Editing | null;
  revealDuration: number;
  actions: {
    reveal: (p: ProviderId) => void;
    copy: (p: ProviderId) => void;
    retest: (p: ProviderId) => void;
    remove: (p: ProviderId) => void;
    undo: (p: ProviderId) => void;
    openForm: (p: ProviderId, mode: FormMode, from: Editing["from"]) => void;
  };
  form: {
    testKey: ProviderKeysProps["testKey"];
    onCancel: () => void;
    onSaved: (p: ProviderId, value: string, mode: FormMode) => void;
  };
}

function Row({ provider: p, entry, now, revealed, copied, testing, removal, editing, revealDuration, actions, form }: RowProps) {
  const info = PROVIDERS[p];
  const status = entry?.status ?? "unset";
  const set = status !== "unset";
  const name = info.name;
  const seconds = Math.round(revealDuration / 1000);
  // The form keeps rendering its last session while it closes.
  const session = useRef<Editing | null>(editing);
  if (editing) session.current = editing;

  const keyView = !set ? (
    <span className={styles.hint}>
      Get one at {info.console}
    </span>
  ) : revealed && entry?.value ? (
    <span className={cx(styles.mono, styles.revealed)}>{entry.value}</span>
  ) : (
    <span className={styles.mono}>
      <span className={styles.prefix}>{info.displayPrefix(entry?.value)}</span>
      <span className={styles.dots}>••••</span>
      <span>{entry ? lastFour(entry) : ""}</span>
    </span>
  );
  const keyId = !set ? "hint" : revealed ? "revealed" : `masked:${entry?.value ?? entry?.last4}`;

  const shownStatus = testing ? "testing" : status;
  const statusView = (
    <span className={styles.statusInner}>
      {shownStatus === "testing" ? (
        <span className={styles.spinner} aria-hidden="true" />
      ) : shownStatus === "connected" ? (
        <CircleCheck className={styles.ok} />
      ) : shownStatus === "invalid" ? (
        <CircleAlert className={styles.bad} />
      ) : (
        <CircleDashed className={styles.idle} />
      )}
      <span>{{ testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[shownStatus]}</span>
    </span>
  );
  const statusLabel = `${name}: ${{ testing: "Testing", connected: "Connected", invalid: "Invalid", unset: "Not set" }[shownStatus]}. ${
    status === "invalid" ? `${entry?.error ?? "The key was rejected"}. Test again` : "Test connection"
  }`;

  const meta = removal
    ? `Removed ${relativeTime(removal.at, now)}`
    : status === "connected"
      ? entry?.lastUsedAt !== undefined
        ? `Used ${relativeTime(entry.lastUsedAt, now)}`
        : "Not used yet"
      : status === "invalid" && entry?.checkedAt !== undefined
        ? `Rejected ${relativeTime(entry.checkedAt, now)}`
        : "";

  const actionId = set ? "icons" : removal ? "undo" : "add";
  const actionView = set ? (
    <span className={styles.iconRow}>
      <button
        type="button"
        className={styles.icon}
        data-reveal={p}
        data-tip={`reveal:${p}`}
        aria-pressed={revealed}
        aria-label={revealed ? `Hide the ${name} key` : `Reveal the ${name} key for ${seconds} seconds`}
        disabled={!entry?.value}
        onClick={() => actions.reveal(p)}
      >
        <Swap id={revealed ? "off" : "on"} kind="icon">
          {revealed ? <EyeOff /> : <Eye />}
        </Swap>
        {revealed && (
          <svg className={styles.countdown} viewBox="0 0 32 32" aria-hidden="true" style={{ "--reveal-ms": `${revealDuration}ms` } as CSSProperties}>
            <circle cx="16" cy="16" r="15" pathLength="100" />
          </svg>
        )}
      </button>
      <button
        type="button"
        className={cx(styles.icon, copied && styles.copied)}
        data-tip={`copy:${p}`}
        data-tip-keep=""
        aria-label={`Copy the ${name} key`}
        disabled={!entry?.value}
        onClick={() => actions.copy(p)}
      >
        <Swap id={copied ? "check" : "copy"} kind="icon">
          {copied ? <Check /> : <Copy />}
        </Swap>
      </button>
      <button
        type="button"
        className={styles.icon}
        data-rotate={p}
        data-tip={`rotate:${p}`}
        aria-expanded={!!editing}
        aria-label={`${status === "invalid" ? "Replace" : "Rotate"} the ${name} key`}
        onClick={() => actions.openForm(p, "rotate", "row")}
      >
        <span className={styles.iconSlot} aria-hidden="true">
          <RefreshCw />
        </span>
      </button>
      <button
        type="button"
        className={cx(styles.icon, styles.danger)}
        data-remove={p}
        data-tip={`remove:${p}`}
        aria-label={`Remove the ${name} key`}
        onClick={() => actions.remove(p)}
      >
        <span className={styles.iconSlot} aria-hidden="true">
          <Trash />
        </span>
      </button>
    </span>
  ) : removal ? (
    <button type="button" className={styles.pill} data-undo={p} aria-label={`Undo removing the ${name} key`} onClick={() => actions.undo(p)}>
      Undo
    </button>
  ) : (
    <button
      type="button"
      className={styles.pill}
      data-add={p}
      aria-expanded={!!editing}
      aria-label={`Add ${info.article} ${name} key`}
      onClick={() => actions.openForm(p, "add", "row")}
    >
      <Plus />
      Add key
    </button>
  );

  const last = session.current;
  return (
    <li className={styles.row} data-state={testing ? "testing" : status} data-editing={editing ? "" : undefined}>
      <span className={styles.mark}>
        <info.Mark />
      </span>
      <span className={styles.name}>{name}</span>
      <span className={styles.key}>
        <Swap id={keyId}>{keyView}</Swap>
      </span>
      <span className={styles.status}>
        {set ? (
          <button
            type="button"
            className={cx(styles.statusChip, styles.statusButton)}
            data-status={p}
            data-tip={`status:${p}`}
            data-testing={testing || undefined}
            aria-label={statusLabel}
            onClick={() => actions.retest(p)}
          >
            <Swap id={shownStatus}>{statusView}</Swap>
          </button>
        ) : (
          <span className={styles.statusChip}>
            <Swap id={shownStatus}>{statusView}</Swap>
          </span>
        )}
      </span>
      <span className={styles.meta}>
        <Swap id={meta}>
          <span className={styles.metaText}>{meta}</span>
        </Swap>
      </span>
      <span className={styles.actions}>
        <Swap id={actionId} className={styles.actionSwap}>
          {actionView}
        </Swap>
      </span>
      <Collapse open={!!editing} className={styles.formWrap}>
        {last && (
          <KeyForm
            key={last.session}
            provider={p}
            mode={last.mode}
            stored={entry}
            testKey={form.testKey}
            onCancel={form.onCancel}
            onSaved={(value) => form.onSaved(p, value, last.mode)}
          />
        )}
      </Collapse>
    </li>
  );
}

function SkeletonRow() {
  return (
    <li className={styles.row} data-state="loading" aria-hidden="true">
      <span className={cx(styles.mark, styles.skeleton)} />
      <span className={styles.name}>
        <span className={styles.skeleton} style={{ width: 84, height: 12 }} />
      </span>
      <span className={styles.key}>
        <span className={styles.skeleton} style={{ width: 120, height: 10 }} />
      </span>
      <span className={styles.status}>
        <span className={styles.skeleton} style={{ width: 72, height: 12 }} />
      </span>
      <span className={styles.meta}>
        <span className={styles.skeleton} style={{ width: 64, height: 10 }} />
      </span>
      <span className={styles.actions}>
        <span className={styles.skeleton} style={{ width: 126, height: 32, borderRadius: 16 }} />
      </span>
    </li>
  );
}
