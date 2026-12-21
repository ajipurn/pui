"use client";

import "../lib/pui-foundation.css";
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Button, IconButton } from "../button/button";
import { Tooltip } from "../tooltip/tooltip";
import { Check, CircleAlert, CircleCheck, CircleDashed, Copy, Eye, EyeOff, Plus, RefreshCw, Trash } from "./icons";
import { KeyForm } from "./key-form";
import { Collapse, Swap } from "./motion";
import {
  DEFAULT_PROVIDERS,
  PROVIDERS,
  lastFour,
  relativeTime,
  type FormMode,
  type KeyTestRequest,
  type KeyTestResult,
  type ProviderId,
  type ProviderKey,
} from "./providers";
import styles from "./provider-keys.module.css";

export type { FormMode, KeyStatus, KeyTestRequest, KeyTestResult, Moment, ProviderId, ProviderKey } from "./providers";

export interface ProviderKeysProps {
  /** The workspace's keys, when the app owns the list. One entry per provider at most. */
  keys?: ProviderKey[];
  /** The first list when the card owns it. */
  defaultKeys?: ProviderKey[];
  /** Called with the whole list after a save, a test result, a removal, or an undo. */
  onKeysChange?: (keys: ProviderKey[]) => void;
  providers?: ProviderId[];
  /** Tests a key with its provider: a new key from the form, or the stored key (no `key`) from the status chip. Reject when the provider cannot be reached. */
  onTest: (request: KeyTestRequest) => Promise<KeyTestResult>;
  /** Stores a key that passed its test. Return a Promise to keep the form busy until it settles; a rejection shows its message and keeps the key in the field. */
  onSave: (provider: ProviderId, key: string, mode: FormMode) => void | Promise<void>;
  /** Deletes a key once its undo window closes, or when the card unmounts first. A rejection puts the key back. */
  onRemove: (provider: ProviderId) => void | Promise<void>;
  onCopy?: (provider: ProviderId) => void;
  /** Fills the form with a key, for demos and tests. Shows "Use sample key" when set. */
  sampleKey?: (provider: ProviderId) => string;
  revealDuration?: number;
  undoDuration?: number;
  loading?: boolean;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode | null;
  className?: string;
}

const COPIED_MS = 1450;
const CLOCK_MS = 30_000;

type Editing = { provider: ProviderId; mode: FormMode; from: "row" | "header"; session: number };
type Removal = { previous: ProviderKey; index: number; at: number };

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");

export function ProviderKeys({
  keys: controlled,
  defaultKeys,
  onKeysChange,
  providers = DEFAULT_PROVIDERS,
  onTest,
  onSave,
  onRemove,
  onCopy,
  sampleKey,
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
  const [inner, setInner] = useState<ProviderKey[]>(() => defaultKeys ?? []);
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
  /** Removals still inside their undo window. Each finishes when the window closes, or at once when the card unmounts. */
  const pendingRemovals = useRef(new Map<ProviderId, (unmounting: boolean) => void>());

  const say = setLive;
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
    const r = pendingRemovals.current;
    return () => {
      clearInterval(id);
      for (const v of t.values()) clearTimeout(v);
      for (const c of a) c.abort();
      for (const finish of [...r.values()]) finish(true);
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
    say(`${PROVIDERS[p].name} key copied to the clipboard`);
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
      result = await onTest({ provider: p, signal: ctrl.signal });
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
    const removal = { previous: list[index], index, at: t };
    const finish = (unmounting: boolean) => {
      pendingRemovals.current.delete(p);
      if (!unmounting) {
        setRemoved(({ [p]: _, ...rest }) => rest);
        if (document.activeElement?.matches(`[data-undo="${p}"]`)) focusLater(`[data-add="${p}"]`);
      }
      Promise.resolve()
        .then(() => onRemove(p))
        .catch(() => {
          if (unmounting) return;
          restore(p, removal);
          say(`The ${PROVIDERS[p].name} key could not be removed. It is back in the list.`);
        });
    };
    pendingRemovals.current.set(p, finish);
    later(`undo:${p}`, undoDuration, () => finish(false));
  };

  const restore = (p: ProviderId, r: Removal) => {
    const list = latest.current.filter((k) => k.provider !== p);
    commit([...list.slice(0, r.index), r.previous, ...list.slice(r.index)]);
    setNow(Date.now());
  };

  const undo = (p: ProviderId) => {
    const r = removed[p];
    if (!r) return;
    clearTimeout(timers.current.get(`undo:${p}`));
    pendingRemovals.current.delete(p);
    setRemoved(({ [p]: _, ...rest }) => rest);
    restore(p, r);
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
    say(`${PROVIDERS[p].name} key ${mode === "add" ? "added" : "rotated"} and connected.`);
    setEditing(null);
    focusLater(`[data-rotate="${p}"]`);
  };

  const firstUnset = providers.find((p) => !isSet(p) && !removed[p]);

  return (
    <section ref={root} className={cx(styles.root, className)} aria-labelledby={titleId}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h3 id={titleId} className={styles.title}>
            {title}
          </h3>
          {description ? <p className={styles.description}>{description}</p> : null}
        </div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className={styles.headerButton}
          disabled={loading || !firstUnset}
          aria-expanded={editing?.from === "header" ? true : undefined}
          onClick={() => firstUnset && openForm(firstUnset, "add", "header")}
        >
          <Plus />
          Add key
        </Button>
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
                onTest,
                onSave,
                sampleKey,
                onCancel: () => closeForm(true),
                onSaved: saved,
              }}
            />
          ),
        )}
      </ul>
      {footer == null ? null : <div className={styles.footer}>{footer}</div>}
      <span className={styles.srOnly} role="status" aria-live="polite">
        {live}
      </span>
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
    onTest: ProviderKeysProps["onTest"];
    onSave: ProviderKeysProps["onSave"];
    sampleKey: ProviderKeysProps["sampleKey"];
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
      <span className={styles.revealCell}>
        <Tooltip content={revealed ? "Hide key" : `Reveal for ${seconds} seconds`}>
          <IconButton
            type="button"
            variant="ghost"
            size="sm"
            data-reveal={p}
            aria-pressed={revealed}
            aria-label={revealed ? `Hide the ${name} key` : `Reveal the ${name} key for ${seconds} seconds`}
            disabled={!entry?.value}
            onClick={() => actions.reveal(p)}
          >
            {revealed ? <EyeOff /> : <Eye />}
          </IconButton>
        </Tooltip>
        {revealed && (
          <svg className={styles.countdown} viewBox="0 0 32 32" aria-hidden="true" style={{ "--reveal-ms": `${revealDuration}ms` } as CSSProperties}>
            <circle cx="16" cy="16" r="15" pathLength="100" />
          </svg>
        )}
      </span>
      <Tooltip content={copied ? "Copied" : "Copy key"} closeOnClick={false}>
        <IconButton
          type="button"
          variant="ghost"
          size="sm"
          className={cx(copied && styles.copied)}
          aria-label={`Copy the ${name} key`}
          disabled={!entry?.value}
          onClick={() => actions.copy(p)}
        >
          {copied ? <Check /> : <Copy />}
        </IconButton>
      </Tooltip>
      <Tooltip content={status === "invalid" ? "Replace key" : "Rotate key"}>
        <IconButton
          type="button"
          variant="ghost"
          size="sm"
          data-rotate={p}
          aria-expanded={!!editing}
          aria-label={`${status === "invalid" ? "Replace" : "Rotate"} the ${name} key`}
          onClick={() => actions.openForm(p, "rotate", "row")}
        >
          <RefreshCw />
        </IconButton>
      </Tooltip>
      <Tooltip content="Remove key">
        <IconButton
          type="button"
          variant="ghost"
          size="sm"
          className={styles.danger}
          data-remove={p}
          aria-label={`Remove the ${name} key`}
          onClick={() => actions.remove(p)}
        >
          <Trash />
        </IconButton>
      </Tooltip>
    </span>
  ) : removal ? (
    <Button type="button" variant="secondary" size="sm" className={styles.pill} data-undo={p} aria-label={`Undo removing the ${name} key`} onClick={() => actions.undo(p)}>
      Undo
    </Button>
  ) : (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      className={styles.pill}
      data-add={p}
      aria-expanded={!!editing}
      aria-label={`Add ${info.article} ${name} key`}
      onClick={() => actions.openForm(p, "add", "row")}
    >
      <Plus />
      Add key
    </Button>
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
          <Tooltip content={status === "invalid" ? `${entry?.error ?? "The key was rejected"}. Test again` : "Test connection"}>
            <button
              type="button"
              className={cx(styles.statusChip, styles.statusButton)}
              data-status={p}
              data-testing={testing || undefined}
              aria-label={statusLabel}
              onClick={() => actions.retest(p)}
            >
              <Swap id={shownStatus}>{statusView}</Swap>
            </button>
          </Tooltip>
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
            onTest={form.onTest}
            onSave={(value) => form.onSave(p, value, last.mode)}
            sampleKey={form.sampleKey && (() => form.sampleKey!(p))}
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
        <span className={styles.skeleton} style={{ width: 126, height: "var(--pui-control-height-sm)", borderRadius: "var(--pui-radius-control)" }} />
      </span>
    </li>
  );
}
