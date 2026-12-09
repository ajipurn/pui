import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { Check, CircleAlert, CircleCheck } from "./icons";
import { Swap } from "./motion";
import { PROVIDERS, checkFormat, maskedKey, type KeyTestResult, type ProviderId, type ProviderKey } from "./providers";
import styles from "./provider-keys.module.css";

export type FormMode = "add" | "rotate";

const SIMULATED_TEST_MS = 950;
/** How long "Connected" and "Saved" stay before the row takes the new key. */
const CONFIRM_MS = 750;

type Phase =
  | { name: "edit"; submitted: boolean; error?: string }
  | { name: "testing" }
  | { name: "connected"; detail?: string };

type Help = { id: string; tone: "muted" | "bad" | "ok"; icon?: "bad" | "check" | "connected" | "spin"; text: ReactNode; shimmer?: boolean };

interface KeyFormProps {
  provider: ProviderId;
  mode: FormMode;
  stored: ProviderKey | undefined;
  testKey?: (request: { provider: ProviderId; key?: string; signal: AbortSignal }) => Promise<KeyTestResult>;
  onCancel: () => void;
  onSaved: (value: string) => void;
}

/** The inline add or rotate form: checks the format as you type, then tests the key before saving. */
export function KeyForm({ provider, mode, stored, testKey, onCancel, onSaved }: KeyFormProps) {
  const info = PROVIDERS[provider];
  const inputId = useId();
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
    let result: KeyTestResult;
    try {
      result = testKey
        ? await testKey({ provider, key, signal: ctrl.signal })
        : await new Promise<KeyTestResult>((resolve, reject) => {
            const t = setTimeout(() => resolve({ ok: true, detail: `${info.model} answered in ${info.latency} ms` }), SIMULATED_TEST_MS);
            ctrl.signal.addEventListener("abort", () => {
              clearTimeout(t);
              reject(ctrl.signal.reason);
            });
          });
    } catch {
      if (ctrl.signal.aborted) return;
      result = { ok: false, error: "The test could not reach the provider" };
    }
    if (!result.ok) {
      setPhase({ name: "edit", submitted: true, error: result.error });
      requestAnimationFrame(() => input.current?.focus());
      return;
    }
    setPhase({ name: "connected", detail: result.detail });
    timer.current = window.setTimeout(() => onSaved(key), CONFIRM_MS);
  };

  const onKeyDown = (e: KeyboardEvent) => {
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
  else if (phase.name === "connected") help = { id: "connected", tone: "ok", icon: "connected", text: `Connected${phase.detail ? ` · ${phase.detail}` : ""}` };
  else if (phase.error && format !== "empty") help = bad(phase.error);
  else if (format === "ok") help = { id: "ok", tone: "ok", icon: "check", text: "Format looks right" };
  else if (format === "bad") help = bad(info.rule);
  else if (!phase.submitted) help = idle;
  else if (format === "empty") help = bad(`Paste ${info.article} ${info.name} key first`);
  else help = bad(`That ${info.name} key looks incomplete`);

  const label = mode === "add" ? "Save key" : "Rotate";
  const saveId = phase.name === "testing" ? "testing" : phase.name === "connected" ? "saved" : "label";

  return (
    <form className={styles.form} noValidate data-phase={phase.name} onSubmit={submit} onKeyDown={onKeyDown}>
      <label htmlFor={inputId} className={styles.srOnly}>
        {mode === "add" ? `${info.name} API key` : `New ${info.name} key`}
      </label>
      <input
        ref={input}
        id={inputId}
        className={styles.input}
        placeholder={info.placeholder}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-describedby={helpId}
        aria-invalid={help.tone === "bad" || undefined}
        data-tone={help.tone === "bad" ? "bad" : phase.name === "connected" ? "ok" : undefined}
        readOnly={busy}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (phase.name === "edit" && phase.error) setPhase({ name: "edit", submitted: phase.submitted });
        }}
      />
      <button
        type="button"
        className={`${styles.formButton} ${styles.cancel}`}
        onClick={() => {
          abort.current?.abort();
          onCancel();
        }}
      >
        Cancel
      </button>
      <button type="submit" className={`${styles.formButton} ${styles.save}`} aria-disabled={busy || undefined}>
        <Swap id={saveId} wait>
          <span className={styles.saveLabel}>
            {saveId === "testing" ? (
              <>
                <span className={styles.spinner} aria-hidden="true" />
                Testing
              </>
            ) : saveId === "saved" ? (
              <>
                <Check className={styles.saveCheck} />
                {mode === "add" ? "Saved" : "Rotated"}
              </>
            ) : (
              label
            )}
          </span>
        </Swap>
      </button>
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
      <button
        type="button"
        className={styles.sample}
        disabled={busy}
        onClick={() => {
          setValue(info.sample());
          setPhase({ name: "edit", submitted: false });
          input.current?.focus();
        }}
      >
        Use sample key
      </button>
    </form>
  );
}
