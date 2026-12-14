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
    when?: {
        field: string;
        is: string | readonly string[];
    };
    /** Save asks for a value. A secret that is stored, and still bound to the same endpoint, counts as filled. */
    required?: boolean;
}
export type ConnectionField = (FieldBase & {
    type: "text" | "url";
    default?: string;
}) | (FieldBase & {
    type: "secret";
    /** Fields the stored secret was saved with. Change one and the secret has to be entered again. */
    boundTo?: readonly string[];
}) | (FieldBase & {
    type: "select" | "segmented";
    options: readonly ConnectionChoice[];
    default?: string;
}) | (FieldBase & {
    type: "tags";
    default?: readonly string[];
});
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
export declare const defaultProviderConnectionMessages: ProviderConnectionMessages;
/** Each field's stored value, else its default. Secrets start blank. */
export declare function initialValues(fields: readonly ConnectionField[], stored?: ConnectionValues): ConnectionValues;
/** Whether a field's `when` holds for these values. */
export declare function isShown(field: ConnectionField, values: ConnectionValues): boolean;
/** A stored secret whose endpoint changed: it is only sent where it was saved, so it has to be entered again. */
export declare function mustReenter(field: ConnectionField, values: ConnectionValues, stored?: StoredConnection): boolean;
/** A stored secret the blank field keeps. */
export declare const keepsStored: (field: ConnectionField, values: ConnectionValues, stored?: StoredConnection) => boolean;
/** Errors by field id ("name" for the name) for the fields on screen. */
export declare function validate(fields: readonly ConnectionField[], values: ConnectionValues, name: string | null, stored: StoredConnection | undefined, text: ProviderConnectionMessages): Record<string, string>;
export {};
