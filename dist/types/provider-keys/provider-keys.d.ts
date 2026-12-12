import "../lib/pui-foundation.css";
import { type ReactNode } from "react";
import { type FormMode, type KeyTestRequest, type KeyTestResult, type ProviderId, type ProviderKey } from "./providers";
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
export declare function ProviderKeys({ keys: controlled, defaultKeys, onKeysChange, providers, onTest, onSave, onRemove, onCopy, sampleKey, revealDuration, undoDuration, loading, title, description, footer, className, }: ProviderKeysProps): import("react").JSX.Element;
