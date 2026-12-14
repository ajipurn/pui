import { type FormMode, type KeyTestRequest, type KeyTestResult, type ProviderId, type ProviderKey } from "./providers";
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
export declare function KeyForm({ provider, mode, stored, onTest, onSave, onCancel, onSaved, sampleKey }: KeyFormProps): import("react").JSX.Element;
export {};
