import { type KeyTestResult, type ProviderId, type ProviderKey } from "./providers";
export type FormMode = "add" | "rotate";
interface KeyFormProps {
    provider: ProviderId;
    mode: FormMode;
    stored: ProviderKey | undefined;
    testKey?: (request: {
        provider: ProviderId;
        key?: string;
        signal: AbortSignal;
    }) => Promise<KeyTestResult>;
    onCancel: () => void;
    onSaved: (value: string) => void;
}
/** The inline add or rotate form: checks the format as you type, then tests the key before saving. */
export declare function KeyForm({ provider, mode, stored, testKey, onCancel, onSaved }: KeyFormProps): import("react").JSX.Element;
export {};
