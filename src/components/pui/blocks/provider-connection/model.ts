import type { ReactNode } from "react";

/** A field's value: text for most types, a list for "tags". */
export type ConnectionValue = string | string[];
export type ConnectionValues = Record<string, ConnectionValue>;

export interface ConnectionChoice {
  value: string;
  label: string;
  /** A line under the choice in a select's list. */
  description?: string;
}

interface FieldBase {
  /** The field's key in `values`, unique across a kind's fields and `extraFields`. */
  id: string;
  label: string;
  description?: string;
  placeholder?: string;
  /** Spans both columns of the grid. */
  full?: boolean;
  /** Shows the field only while another field holds this value, or one of these values. */
  when?: { field: string; is: string | readonly string[] };
  /** Save asks for a value. A secret that is stored, and still bound to the same endpoint, counts as filled. */
  required?: boolean;
}

export type ConnectionField =
  | (FieldBase & { type: "text" | "url"; default?: string })
  | (FieldBase & {
      type: "secret";
      /** Fields the stored secret was saved with. Change one and the secret has to be entered again. */
      boundTo?: readonly string[];
    })
  | (FieldBase & { type: "select" | "segmented"; options: readonly ConnectionChoice[]; default?: string })
  | (FieldBase & { type: "tags"; default?: readonly string[] });

export interface ConnectionKind {
  id: string;
  label: string;
  /** One line under the kind's name. */
  description: string;
  mark?: ReactNode;
  fields: readonly ConnectionField[];
  /**
   * The id of one of the kind's tags fields that holds its models, for an API that can't list them, such as typed
   * deployment names. The field moves into the Models section and the test button reads "Test key".
   */
  modelsField?: string;
}

/** A saved connection, as the app holds it. */
export interface StoredConnection {
  kind: string;
  name: string;
  enabled: boolean;
  /** The saved field values. Secrets never come back to the browser: give their hints in `secrets`. */
  values: ConnectionValues;
  /** A hint per stored secret, by field id, such as "sk-…3456". A blank secret field keeps the stored value. */
  secrets?: Record<string, string>;
  /** The models the app last loaded for this connection. */
  models?: readonly string[];
}

/** What the form hands to `onTest` and `onSave`. */
export interface ConnectionDraft {
  kind: string;
  name: string;
  enabled: boolean;
  /** The values of the fields on screen. A secret left blank to keep its stored value is "". */
  values: ConnectionValues;
  /** Secret fields left blank to keep their stored values. */
  keep: string[];
  /** The loaded models, or the typed ones for a kind with `modelsField`. */
  models: string[];
}

export interface TestResult {
  ok: boolean;
  /** Shown under the Models section, as the app words it. */
  message: string;
  /** The ids the connection lists. Leave out for a kind with `modelsField`. */
  models?: readonly string[];
}

export interface ProviderConnectionMessages {
  addTitle: string;
  editTitle: (name: string) => string;
  kind: string;
  name: string;
  enabled: string;
  cancel: string;
  save: string;
  models: string;
  loadModels: string;
  testKey: string;
  notLoaded: string;
  modelCount: (count: number) => string;
  keepSecret: (hint: string) => string;
  reenter: string;
  required: (label: string) => string;
  url: string;
  saveFailed: string;
  testFailed: string;
}

export const defaultProviderConnectionMessages: ProviderConnectionMessages = {
  addTitle: "Add a connection",
  editTitle: (name) => `Edit ${name}`,
  kind: "Provider",
  name: "Name",
  enabled: "Enabled",
  cancel: "Cancel",
  save: "Save",
  models: "Models",
  loadModels: "Load models",
  testKey: "Test key",
  notLoaded: "Not loaded yet. Load the models to check the connection.",
  modelCount: (count) => (count === 1 ? "1 model" : `${count} models`),
  keepSecret: (hint) => `Stored as ${hint}. Leave blank to keep it.`,
  reenter: "The endpoint changed, so enter this again.",
  required: (label) => `${label} is required.`,
  url: "Enter a full URL, such as https://api.example.com.",
  saveFailed: "The connection wasn't saved.",
  testFailed: "The test didn't finish.",
};

const defaultOf = (field: ConnectionField): ConnectionValue => {
  if (field.type === "tags") return [...(field.default ?? [])];
  if (field.type === "secret") return "";
  if (field.type === "select" || field.type === "segmented") return field.default ?? field.options[0]?.value ?? "";
  return field.default ?? "";
};

/** Each field's stored value, else its default. Secrets start blank. */
export function initialValues(fields: readonly ConnectionField[], stored?: ConnectionValues): ConnectionValues {
  return Object.fromEntries(fields.map((field) => {
    const saved = field.type === "secret" ? undefined : stored?.[field.id];
    return [field.id, saved === undefined ? defaultOf(field) : Array.isArray(saved) ? [...saved] : saved];
  }));
}

/** Whether a field's `when` holds for these values. */
export function isShown(field: ConnectionField, values: ConnectionValues) {
  if (!field.when) return true;
  const value = values[field.when.field];
  const allowed: readonly string[] = typeof field.when.is === "string" ? [field.when.is] : field.when.is;
  return typeof value === "string" && allowed.includes(value);
}

const same = (a: ConnectionValue | undefined, b: ConnectionValue | undefined) =>
  Array.isArray(a) || Array.isArray(b) ? JSON.stringify(a ?? []) === JSON.stringify(b ?? []) : (a ?? "") === (b ?? "");

/** A stored secret whose endpoint changed: it is only sent where it was saved, so it has to be entered again. */
export function mustReenter(field: ConnectionField, values: ConnectionValues, stored?: StoredConnection) {
  if (field.type !== "secret" || !stored?.secrets?.[field.id]) return false;
  return (field.boundTo ?? []).some((id) => !same(values[id], stored.values[id]));
}

/** A stored secret the blank field keeps. */
export const keepsStored = (field: ConnectionField, values: ConnectionValues, stored?: StoredConnection) =>
  field.type === "secret" && !!stored?.secrets?.[field.id] && !mustReenter(field, values, stored);

const isUrl = (text: string) => {
  try {
    const url = new URL(text);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

/** Errors by field id ("name" for the name) for the fields on screen. */
export function validate(
  fields: readonly ConnectionField[], values: ConnectionValues, name: string | null, stored: StoredConnection | undefined,
  text: ProviderConnectionMessages,
) {
  const errors: Record<string, string> = {};
  if (name !== null && !name.trim()) errors.name = text.required(text.name);
  for (const field of fields) {
    if (!isShown(field, values)) continue;
    const value = values[field.id];
    const empty = Array.isArray(value) ? value.length === 0 : !value?.trim();
    if (field.type === "secret" && empty) {
      if (mustReenter(field, values, stored)) errors[field.id] = text.reenter;
      else if (field.required && !keepsStored(field, values, stored)) errors[field.id] = text.required(field.label);
    } else if (empty && field.required) errors[field.id] = text.required(field.label);
    else if (field.type === "url" && !empty && !isUrl(String(value).trim())) errors[field.id] = text.url;
  }
  return errors;
}
