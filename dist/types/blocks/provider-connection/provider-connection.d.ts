import { type ReactNode } from "react";
import type { ControlSize } from "../../lib/field";
import { type ConnectionDraft, type ConnectionField, type ConnectionKind, type ProviderConnectionMessages, type StoredConnection, type TestResult } from "./model";
import "../../lib/pui-foundation.css";
export { defaultProviderConnectionMessages } from "./model";
export type { ConnectionChoice, ConnectionDraft, ConnectionField, ConnectionKind, ConnectionValue, ConnectionValues, ProviderConnectionMessages, StoredConnection, TestResult, } from "./model";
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
    onTest?: (draft: ConnectionDraft, options: {
        signal: AbortSignal;
    }) => Promise<TestResult>;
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
/** A connection to a model provider, on a card of its own. */
export declare function ProviderConnection(props: ProviderConnectionProps): import("react").JSX.Element;
export interface ProviderConnectionDialogProps extends ProviderConnectionProps {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** A `DialogTrigger`, to skip managing `open`. */
    trigger?: ReactNode;
    /** The panel's width. */
    width?: number | string;
}
/** A connection to a model provider in a dialog: the form is the body, and Enabled, Cancel and Save are the footer. */
export declare function ProviderConnectionDialog(props: ProviderConnectionDialogProps): import("react").JSX.Element;
export default ProviderConnection;
