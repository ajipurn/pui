import { type ReactNode } from "react";
export type ProviderId = "anthropic" | "openai" | "google" | "mistral" | "xai";
export type KeyStatus = "connected" | "invalid" | "unset";
export type Moment = number | string | Date;
export interface ProviderKey {
    provider: ProviderId;
    status: KeyStatus;
    /** The full key. Enables reveal and copy. */
    value?: string;
    /** Last four characters, for servers that never return full keys. */
    last4?: string;
    lastUsedAt?: Moment;
    checkedAt?: Moment;
    /** Why the provider rejected the key. */
    error?: string;
}
/** What the app's test of a key found. `detail` follows "Connected" in the form, such as "answered in 380 ms". */
export type KeyTestResult = {
    ok: true;
    detail?: string;
} | {
    ok: false;
    error: string;
};
/** A test the card asks the app to run. Without `key`, test the stored key. Abort the request when `signal` fires. */
export interface KeyTestRequest {
    provider: ProviderId;
    key?: string;
    signal: AbortSignal;
}
export type FormMode = "add" | "rotate";
/** What the format check says about a pasted key. `incomplete` stays quiet until the form is submitted. */
export type Format = "empty" | "ok" | "incomplete" | "bad";
interface Provider {
    name: string;
    /** "an Anthropic", "a Google AI": used in "Paste an Anthropic key first". */
    article: string;
    console: string;
    placeholder: string;
    /** Required start; a value that cannot grow into it is rejected as you type. */
    prefix: string;
    pattern: RegExp;
    maxLength?: number;
    /** Characters that can never appear; rejected as you type. */
    forbidden?: RegExp;
    rule: string;
    displayPrefix: (value?: string) => string;
    Mark: () => ReactNode;
}
export declare const PROVIDERS: Record<ProviderId, Provider>;
export declare const DEFAULT_PROVIDERS: ProviderId[];
/** Classifies a pasted key. A value that can still grow into a valid key is `incomplete`, never `bad`. */
export declare function checkFormat(provider: ProviderId, raw: string): Format;
export declare function lastFour(key: ProviderKey): string;
export declare function maskedKey(key: ProviderKey): string;
export declare function relativeTime(m: Moment, now: number): string;
export {};
