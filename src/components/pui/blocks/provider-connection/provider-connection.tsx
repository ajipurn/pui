"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { IconAlertCircle, IconCircleCheck } from "@tabler/icons-react";
import { Button } from "../../button/button";
import { Dialog, DialogClose, DialogContent } from "../../dialog/dialog";
import { Input } from "../../input/input";
import type { ControlSize } from "../../lib/field";
import { PasswordField } from "../../password-field/password-field";
import { SegmentedControl } from "../../segmented-control/segmented-control";
import { Select } from "../../select/select";
import { Switch } from "../../switch/switch";
import { TagInput } from "../../tag-input/tag-input";
import {
  defaultProviderConnectionMessages, initialValues, isShown, keepsStored, mustReenter, validate,
  type ConnectionDraft, type ConnectionField, type ConnectionKind, type ConnectionValues, type ProviderConnectionMessages,
  type StoredConnection, type TestResult,
} from "./model";
import "../../lib/pui-foundation.css";
import control from "../../lib/control.module.css";
import styles from "./provider-connection.module.css";

export { defaultProviderConnectionMessages } from "./model";
export type {
  ConnectionChoice, ConnectionDraft, ConnectionField, ConnectionKind, ConnectionValue, ConnectionValues,
  ProviderConnectionMessages, StoredConnection, TestResult,
} from "./model";

export interface ProviderConnectionProps {
  /** The kinds of connection the app supports. At least one. */
  kinds: readonly ConnectionKind[];
  /** The connection to edit. Without it the form adds one, starting on `defaultKind`; with it the kind is locked. */
  connection?: StoredConnection;
  /** The kind a new connection starts on. Defaults to the first kind. */
  defaultKind?: string;
  /** The app's own fields after every kind's, declared like them, such as a pricing catalog. */
  extraFields?: readonly ConnectionField[];
  /** Tests the draft and lists its models. The form aborts a test when a field changes or the form closes. */
  onTest?: (draft: ConnectionDraft, options: { signal: AbortSignal }) => Promise<TestResult>;
  /** Saves the draft. A rejection's message shows in the form, which stays open. */
  onSave: (draft: ConnectionDraft) => Promise<unknown> | void;
  /** Cancel in the card. In the dialog, Cancel closes it. */
  onCancel?: () => void;
  /** Every field and button on the control ramp. */
  size?: ControlSize;
  /** The app's own content under the fields, before Models. */
  children?: ReactNode;
  messages?: Partial<ProviderConnectionMessages>;
  className?: string;
}

type Test = { state: "idle" } | { state: "testing" } | { state: "done"; result: TestResult };
const messageOf = (error: unknown, fallback: string) =>
  error instanceof Error && error.message ? error.message : typeof error === "string" && error ? error : fallback;

/** The form's state and actions, shared by the card and the dialog. */
function useConnectionForm(props: ProviderConnectionProps, onSaved?: () => void) {
  const { kinds, connection, extraFields = [], onTest, onSave } = props;
  const text = { ...defaultProviderConnectionMessages, ...props.messages };
  const [kindId, setKindId] = useState(connection?.kind ?? props.defaultKind ?? kinds[0].id);
  const kind = kinds.find((k) => k.id === kindId) ?? kinds[0];
  const fields = [...kind.fields, ...extraFields];
  const [name, setName] = useState(connection?.name ?? "");
  const [enabled, setEnabled] = useState(connection?.enabled ?? true);
  const [values, setValues] = useState<ConnectionValues>(() => initialValues(fields, connection?.values));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [test, setTest] = useState<Test>({ state: "idle" });
  // The models on screen: the stored ones at first, then the last successful test's.
  const [models, setModels] = useState<readonly string[] | undefined>(connection?.models);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string>();
  const controller = useRef<AbortController | null>(null);
  const root = useRef<HTMLFormElement>(null);
  useEffect(() => () => controller.current?.abort(), []);

  const shown = fields.filter((field) => isShown(field, values));
  const stopTest = () => {
    controller.current?.abort();
    controller.current = null;
  };

  function draft(): ConnectionDraft {
    const visible = Object.fromEntries(shown.map((field) => [field.id, values[field.id]]));
    const typed = kind.modelsField ? values[kind.modelsField] : undefined;
    return {
      kind: kind.id,
      name: name.trim(),
      enabled,
      values: visible,
      keep: shown.filter((field) => !values[field.id] && keepsStored(field, values, connection)).map((field) => field.id),
      models: Array.isArray(typed) ? [...typed] : [...(models ?? [])],
    };
  }

  // Changing what the connection reaches makes the last test and the loaded models stale.
  function setValue(id: string, value: ConnectionValues[string]) {
    setValues((old) => ({ ...old, [id]: value }));
    setErrors(({ [id]: _, ...rest }) => rest);
    setSaveError(undefined);
    // The app's own fields and the typed models don't change what the connection reaches.
    if (id === kind.modelsField || extraFields.some((field) => field.id === id)) return;
    stopTest();
    setTest({ state: "idle" });
    setModels(undefined);
  }

  function chooseKind(id: string) {
    const next = kinds.find((k) => k.id === id);
    if (!next || next.id === kind.id) return;
    const kept = Object.fromEntries(extraFields.map((field) => [field.id, values[field.id]]));
    stopTest();
    setKindId(next.id);
    setValues(initialValues([...next.fields, ...extraFields], kept));
    setErrors({});
    setTest({ state: "idle" });
    setModels(undefined);
  }

  function focusFirstError() {
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  }

  async function runTest() {
    if (!onTest) return;
    const found = validate(fields, values, null, connection, text);
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError();
    stopTest();
    const current = new AbortController();
    controller.current = current;
    setTest({ state: "testing" });
    try {
      const result = await onTest(draft(), { signal: current.signal });
      if (current.signal.aborted) return;
      setTest({ state: "done", result });
      if (result.ok && result.models && !kind.modelsField) setModels(result.models);
    } catch (error) {
      if (current.signal.aborted) return;
      setTest({ state: "done", result: { ok: false, message: messageOf(error, text.testFailed) } });
    } finally {
      if (controller.current === current) controller.current = null;
    }
  }

  async function save(event?: FormEvent) {
    event?.preventDefault();
    if (saving) return;
    const found = validate(fields, values, name, connection, text);
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError();
    setSaving(true);
    setSaveError(undefined);
    try {
      await onSave(draft());
      onSaved?.();
    } catch (error) {
      setSaveError(messageOf(error, text.saveFailed));
    } finally {
      setSaving(false);
    }
  }

  const title = connection ? text.editTitle(connection.name) : text.addTitle;
  return {
    text, kinds, kind, fields: shown, name, setName, enabled, setEnabled, values, setValue, chooseKind, errors, setErrors,
    test, canTest: !!onTest, runTest, models, saving, saveError, save, root, title, connection,
  };
}

type Form = ReturnType<typeof useConnectionForm>;

/** A visible label and hint around a control that labels itself, such as a segmented control. */
function GroupField({ id, label, description, error, children }: {
  id: string; label: string; description?: string; error?: string; children: ReactNode;
}) {
  return (
    <div className={control.field} data-slot="field" role="group" aria-labelledby={`${id}-label`}
      aria-describedby={[description && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined}>
      <span id={`${id}-label`} className={control.label} data-slot="label">{label}</span>
      {children}
      {description && <span id={`${id}-hint`} className={control.message} data-slot="description">{description}</span>}
      {error && (
        <span id={`${id}-error`} role="alert" className={control.error} data-slot="error">
          <IconAlertCircle size="1.1em" aria-hidden />{error}
        </span>
      )}
    </div>
  );
}

function FieldControl({ form, field, size, idBase }: { form: Form; field: ConnectionField; size: ControlSize; idBase: string }) {
  const { values, setValue, errors, connection, text } = form;
  const id = `${idBase}-${field.id}`;
  const value = values[field.id];
  const error = errors[field.id];
  const common = { id, label: field.label, size, error, placeholder: field.placeholder };
  switch (field.type) {
    case "secret": {
      const hint = connection?.secrets?.[field.id];
      const reenter = mustReenter(field, values, connection);
      const description = reenter ? text.reenter : hint ? text.keepSecret(hint) : field.description;
      return (
        <PasswordField {...common} autoComplete="off" description={error ? undefined : description}
          placeholder={hint && !reenter ? hint : field.placeholder}
          value={String(value ?? "")} onChange={(event) => setValue(field.id, event.target.value)} />
      );
    }
    case "select":
      return (
        <Select {...common} description={field.description} value={String(value ?? "")}
          options={field.options.map((choice) => ({ ...choice }))} onValueChange={(next) => setValue(field.id, next)} />
      );
    case "segmented":
      return (
        <GroupField id={id} label={field.label} description={field.description} error={error}>
          <SegmentedControl label={field.label} size={size} fullWidth options={field.options}
            value={String(value ?? "")} onValueChange={(next) => setValue(field.id, next)} />
        </GroupField>
      );
    case "tags":
      return (
        <div className={styles.tags}>
          <TagInput id={id} label={field.label} size={size} description={field.description} placeholder={field.placeholder}
            value={Array.isArray(value) ? value : []} onValueChange={(next) => setValue(field.id, next)} />
          {error && (
            <span role="alert" className={control.error} data-slot="error"><IconAlertCircle size="1.1em" aria-hidden />{error}</span>
          )}
        </div>
      );
    default:
      return (
        <Input {...common} type={field.type === "url" ? "url" : "text"} inputMode={field.type === "url" ? "url" : undefined}
          autoComplete="off" spellCheck={false} description={field.description}
          value={String(value ?? "")} onChange={(event) => setValue(field.id, event.target.value)} />
      );
  }
}

/** The kind, the name, the kind's fields in a two-column grid, the app's content and the Models section. */
function Body({ form, size, children, formId }: { form: Form; size: ControlSize; children?: ReactNode; formId: string }) {
  const { text, kind, connection, errors, test, models } = form;
  const idBase = useId();
  const typed = kind.modelsField ? form.fields.find((field) => field.id === kind.modelsField) : undefined;
  const loading = test.state === "testing";
  const result = test.state === "done" ? test.result : undefined;
  return (
    <form ref={form.root} id={formId} className={styles.form} noValidate onSubmit={form.save} aria-busy={form.saving || undefined}>
      <div className={styles.grid}>
        {/* An edited connection keeps its kind: it shows, read-only and out of the tab order, where the choice was. */}
        {connection ? (
          <Input id={`${idBase}-kind`} label={text.kind} size={size} description={kind.description} value={kind.label} readOnly
            tabIndex={-1} />
        ) : (
          <Select id={`${idBase}-kind`} label={text.kind} size={size} description={kind.description} value={kind.id}
            options={form.kinds.map((k) => ({ value: k.id, label: k.label, description: k.description }))}
            onValueChange={form.chooseKind} />
        )}
        <Input id={`${idBase}-name`} label={text.name} size={size} placeholder={kind.label} autoComplete="off"
          error={errors.name} value={form.name}
          onChange={(event) => {
            form.setName(event.target.value);
            form.setErrors(({ name: _, ...rest }) => rest);
          }} />
        {form.fields.filter((field) => field !== typed).map((field) => (
          <div key={field.id} className={field.full ? styles.full : undefined}>
            <FieldControl form={form} field={field} size={size} idBase={idBase} />
          </div>
        ))}
      </div>
      {children}
      <section className={styles.models} aria-labelledby={`${idBase}-models`}>
        <div className={styles.modelsHead}>
          <h3 id={`${idBase}-models`} className={styles.modelsTitle}>{text.models}</h3>
          {!typed && models && models.length > 0 && <span className={styles.count}>{text.modelCount(models.length)}</span>}
          {form.canTest && (
            <Button variant="secondary" size={size} className={styles.test} loading={loading} onClick={form.runTest}>
              {typed ? text.testKey : text.loadModels}
            </Button>
          )}
        </div>
        {typed ? (
          <FieldControl form={form} field={typed} size={size} idBase={idBase} />
        ) : models && models.length > 0 ? (
          <div className={styles.list} role="region" aria-label={text.modelCount(models.length)} tabIndex={0}>
            <ul className={styles.chips}>
              {models.map((model) => <li key={model} className={styles.chip}>{model}</li>)}
            </ul>
          </div>
        ) : (
          <p className={styles.empty}>{text.notLoaded}</p>
        )}
        <p role="status" className={styles.result} data-tone={result ? (result.ok ? "ok" : "error") : undefined}>
          {result && (
            <>
              {result.ok ? <IconCircleCheck size="1.1em" aria-hidden /> : <IconAlertCircle size="1.1em" aria-hidden />}
              {result.message}
            </>
          )}
        </p>
      </section>
      {form.saveError && (
        <p role="alert" className={styles.saveError}><IconAlertCircle size="1.1em" aria-hidden />{form.saveError}</p>
      )}
    </form>
  );
}

/** Enabled at the start, then Cancel and Save. Save submits the form by its id, so it works outside it in a dialog. */
function Footer({ form, size, formId, cancel }: { form: Form; size: ControlSize; formId: string; cancel: ReactNode }) {
  return (
    <div className={styles.footer}>
      <Switch label={form.text.enabled} size={size === "xs" ? "sm" : size} checked={form.enabled}
        onCheckedChange={form.setEnabled} />
      <span className={styles.actions}>
        {cancel}
        <Button type="submit" form={formId} size={size} loading={form.saving}>{form.text.save}</Button>
      </span>
    </div>
  );
}

/** A connection to a model provider, on a card of its own. */
export function ProviderConnection(props: ProviderConnectionProps) {
  const { size = "md", className, onCancel, children } = props;
  const form = useConnectionForm(props);
  const formId = useId();
  const titleId = useId();
  return (
    <section className={[styles.card, className].filter(Boolean).join(" ")} aria-labelledby={titleId} data-size={size}>
      <header className={styles.header}>
        {form.kind.mark != null && <span className={styles.mark} aria-hidden="true">{form.kind.mark}</span>}
        <h2 id={titleId} className={styles.title}>{form.title}</h2>
      </header>
      <Body form={form} size={size} formId={formId}>{children}</Body>
      <Footer form={form} size={size} formId={formId}
        cancel={onCancel && <Button variant="secondary" size={size} onClick={onCancel}>{form.text.cancel}</Button>} />
    </section>
  );
}

export interface ProviderConnectionDialogProps extends ProviderConnectionProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** A `DialogTrigger`, to skip managing `open`. */
  trigger?: ReactNode;
  /** The panel's width. */
  width?: number | string;
}

function DialogBody(props: ProviderConnectionDialogProps & { close: () => void }) {
  const { size = "md", children, width = 600, close } = props;
  const form = useConnectionForm(props, close);
  const formId = useId();
  return (
    <DialogContent title={form.title} width={width} className={props.className} data-size={size}
      // Nothing closes the dialog while it saves.
      onEscapeKeyDown={(event) => { if (form.saving) event.preventDefault(); }}
      onInteractOutside={(event) => { if (form.saving) event.preventDefault(); }}
      footer={<Footer form={form} size={size} formId={formId}
        cancel={<DialogClose asChild><Button variant="secondary" size={size} disabled={form.saving}>{form.text.cancel}</Button></DialogClose>} />}>
      <Body form={form} size={size} formId={formId}>{children}</Body>
    </DialogContent>
  );
}

/** A connection to a model provider in a dialog: the form is the body, and Enabled, Cancel and Save are the footer. */
export function ProviderConnectionDialog(props: ProviderConnectionDialogProps) {
  const { open, defaultOpen = false, onOpenChange, trigger } = props;
  const [own, setOwn] = useState(defaultOpen);
  const visible = open ?? own;
  const setVisible = (next: boolean) => {
    if (open === undefined) setOwn(next);
    onOpenChange?.(next);
  };
  // Every opening starts a fresh form from the props; the closing one stays mounted for its exit.
  const [opening, setOpening] = useState(0);
  const [was, setWas] = useState(visible);
  if (visible !== was) {
    setWas(visible);
    if (visible) setOpening((n) => n + 1);
  }
  return (
    <Dialog open={visible} onOpenChange={(next) => {
      setVisible(next);
      if (!next) props.onCancel?.();
    }}>
      {trigger}
      <DialogBody key={opening} {...props} close={() => setVisible(false)} />
    </Dialog>
  );
}

export default ProviderConnection;
