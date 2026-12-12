import { isComposing } from "@ui-sdk/core";
import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { Button } from "../button/button";
import { Input } from "../input/input";
import { Check, CircleAlert, CircleCheck } from "./icons";
import { Swap } from "./motion";
import { PROVIDERS, checkFormat, maskedKey, type FormMode, type KeyTestRequest, type KeyTestResult, type ProviderId, type ProviderKey } from "./providers";
import styles from "./provider-keys.module.css";

/** How long "Connected" and "Saved" stay before the row takes the new key. */
const CONFIRM_MS = 750;

type Phase =
  | { name: "edit"; submitted: boolean; error?: string }
  | { name: "testing" }
  | { name: "saving"; detail?: string }
  | { name: "connected"; detail?: string };

const message = (error: unknown, fallback: string) => (error instanceof Error && error.message ? error.message : fallback);

type Help = { id: string; tone: "muted" | "bad" | "ok"; icon?: "bad" | "check" | "connected" | "spin"; text: ReactNode; shimmer?: boolean };

interface KeyFormProps {
  provider: ProviderId;
  mode: FormMode;
  stored: ProviderKey | undefined;
  onTest: (request: KeyTestRequest) => Promise<KeyTestResult>;
  /** Stores a key that passed its test. The form stays busy while the Promise runs; a rejection shows its message. */
  onSave: (value: string) => void | Promise<void>;
  onCancel: () => void;
  /** After the save settles and "Saved" has shown, the row takes the new key. */
  onSaved: (value: string) => void;
  sampleKey?: () => string;
}

/** The inline add or rotate form: checks the format as you type, then tests the key and saves it. */
export function KeyForm({ provider, mode, stored, onTest, onSave, onCancel, onSaved, sampleKey }: KeyFormProps) {
  const info = PROVIDERS[provider];
  const helpId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [phase, setPhase] = useState<Phase>({ name: "edit", submitted: false });
  const abort = useRef<AbortController | null>(null);
  const timer = useRef(0);
  // The masked key this form replaces, frozen when the form opens.
  const [replaces] = useState(() => (mode === "rotate" && stored ? maskedKey(stored) : null));

  useLayoutEffect(() => {
    input.current?.focus({ preventScroll: true });
  }, []);
  useEffect(
    () => () => {
      abort.current?.abort();
      clearTimeout(timer.current);
    },
    [],
  );

  const format = checkFormat(provider, value);
  const busy = phase.name !== "edit";

  const submit = async (e?: FormEvent) => {
    e?.preventDefault();
    if (busy) return;
    if (format !== "ok") {
      setPhase({ name: "edit", submitted: true });
      return;
    }
    const key = value.trim();
    setPhase({ name: "testing" });
    const ctrl = new AbortController();
    abort.current = ctrl;
    const fail = (error: string) => {
      setPhase({ name: "edit", submitted: true, error });
      requestAnimationFrame(() => input.current?.focus());
    };
    let result: KeyTestResult;
    try {
      result = await onTest({ provider, key, signal: ctrl.signal });
    } catch {
      if (ctrl.signal.aborted) return;
      result = { ok: false, error: "The test could not reach the provider" };
    }
    if (ctrl.signal.aborted) return;
    if (!result.ok) return fail(result.error);
    setPhase({ name: "saving", detail: result.detail });
    try {
      await onSave(key);
    } catch (error) {
      if (!ctrl.signal.aborted) fail(message(error, "The key could not be saved"));
      return;
    }
    if (ctrl.signal.aborted) return;
    setPhase({ name: "connected", detail: result.detail });
    timer.current = window.setTimeout(() => onSaved(key), CONFIRM_MS);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (isComposing(e)) return;
    if (e.key !== "Escape") return;
    e.preventDefault();
    e.stopPropagation();
    abort.current?.abort();
    onCancel();
  };

  const idle: Help =
    replaces !== null
      ? { id: "idle", tone: "muted", text: <>Replaces <span className={styles.mono}>{replaces}</span> once the new key connects</> }
      : { id: "idle", tone: "muted", text: `Create one at ${info.console}` };
  const bad = (text: string): Help => ({ id: `bad:${text}`, tone: "bad", icon: "bad", text });
  let help: Help;
  if (phase.name === "testing") help = { id: "testing", tone: "muted", icon: "spin", text: "Testing connection", shimmer: true };
  else if (phase.name === "saving") help = { id: "saving", tone: "muted", icon: "spin", text: "Saving key", shimmer: true };
  else if (phase.name === "connected") help = { id: "connected", tone: "ok", icon: "connected", text: `Connected${phase.detail ? ` · ${phase.detail}` : ""}` };
  else if (phase.error && format !== "empty") help = bad(phase.error);
  else if (format === "ok") help = { id: "ok", tone: "ok", icon: "check", text: "Format looks right" };
  else if (format === "bad") help = bad(info.rule);
  else if (!phase.submitted) help = idle;
  else if (format === "empty") help = bad(`Paste ${info.article} ${info.name} key first`);
  else help = bad(`That ${info.name} key looks incomplete`);

  const label = mode === "add" ? "Save key" : "Rotate";

  return (
    <form className={styles.form} noValidate data-phase={phase.name} onSubmit={submit} onKeyDown={onKeyDown}>
      <div className={styles.inputCell}>
        <Input
          ref={input}
          label={mode === "add" ? `${info.name} API key` : `New ${info.name} key`}
          hideLabel
          size="sm"
          placeholder={info.placeholder}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-describedby={helpId}
          aria-invalid={help.tone === "bad" || undefined}
          readOnly={busy}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (phase.name === "edit" && phase.error) setPhase({ name: "edit", submitted: phase.submitted });
          }}
        />
      </div>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className={styles.cancel}
        onClick={() => {
          abort.current?.abort();
          onCancel();
        }}
      >
        Cancel
      </Button>
      <Button type="submit" size="sm" className={styles.save} loading={phase.name === "testing" || phase.name === "saving"}>
        {phase.name === "connected" ? (
          <>
            <Check />
            {mode === "add" ? "Saved" : "Rotated"}
          </>
        ) : (
          label
        )}
      </Button>
      <p id={helpId} className={styles.help} data-tone={help.tone} aria-live="polite">
        <Swap id={help.id}>
          <span className={styles.helpInner}>
            {help.icon === "spin" ? (
              <span className={styles.spinner} aria-hidden="true" />
            ) : help.icon === "check" ? (
              <Check className={styles.helpOk} />
            ) : help.icon === "connected" ? (
              <CircleCheck className={styles.helpOk} />
            ) : help.icon === "bad" ? (
              <CircleAlert />
            ) : null}
            <span className={styles.helpText}>{help.shimmer ? <span className={styles.shimmer}>{help.text}</span> : help.text}</span>
          </span>
        </Swap>
      </p>
      {sampleKey ? (
        <Button
          type="button"
          variant="ghost"
          size="xs"
          className={styles.sample}
          disabled={busy}
          onClick={() => {
            setValue(sampleKey());
            setPhase({ name: "edit", submitted: false });
            input.current?.focus();
          }}
        >
          Use sample key
        </Button>
      ) : null}
    </form>
  );
}
