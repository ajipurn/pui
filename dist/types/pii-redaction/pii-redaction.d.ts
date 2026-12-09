import { type ReactNode } from "react";
import { type PiiEntity, type PiiMatch } from "./pii";
export { detectPii, redactPii, restorePii } from "./pii";
export type { PiiEntity, PiiMatch, PiiType } from "./pii";
export { piiSampleMessage } from "./sample";
export type PiiRedactionPhase = "idle" | "scanning" | "redacted" | "sending" | "thinking" | "streaming" | "restoring" | "done" | "error";
export interface PiiRedactionProps {
    defaultMessage?: string;
    editable?: boolean;
    names?: string[];
    detect?: (text: string, signal: AbortSignal) => PiiMatch[] | Promise<PiiMatch[]>;
    send?: (prompt: string, signal: AbortSignal) => Promise<string>;
    model?: {
        name: string;
        mark?: ReactNode;
    };
    autoPlay?: boolean;
    showOriginal?: boolean;
    defaultShowOriginal?: boolean;
    onShowOriginalChange?: (show: boolean) => void;
    onRedact?: (result: {
        prompt: string;
        entities: PiiEntity[];
    }) => void;
    onReply?: (reply: {
        raw: string;
        restored: string;
    }) => void;
    onPhaseChange?: (phase: PiiRedactionPhase) => void;
    className?: string;
}
/**
 * A guardrail card where personal data is redacted before the prompt reaches the model: scan marks each entity,
 * swaps it for a placeholder, sends the safe prompt and puts the values back into the reply.
 */
export declare function PiiRedaction({ defaultMessage, editable, names, detect, send, model, autoPlay, showOriginal: showOriginalProp, defaultShowOriginal, onShowOriginalChange, onRedact, onReply, onPhaseChange, className, }: PiiRedactionProps): import("react").JSX.Element;
