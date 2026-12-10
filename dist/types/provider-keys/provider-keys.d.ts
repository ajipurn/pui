import { type ReactNode } from "react";
import { type FormMode } from "./key-form";
import { type KeyTestResult, type ProviderId, type ProviderKey } from "./providers";
export type { KeyTestResult, ProviderId, ProviderKey } from "./providers";
export interface ProviderKeysProps {
    keys?: ProviderKey[];
    defaultKeys?: ProviderKey[];
    onKeysChange?: (keys: ProviderKey[]) => void;
    providers?: ProviderId[];
    testKey?: (request: {
        provider: ProviderId;
        key?: string;
        signal: AbortSignal;
    }) => Promise<KeyTestResult>;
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
export declare function ProviderKeys({ keys: controlled, defaultKeys, onKeysChange, providers, testKey, onSave, onRemove, onCopy, revealDuration, undoDuration, loading, title, description, footer, className, }: ProviderKeysProps): import("react").JSX.Element;
