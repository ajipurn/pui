import "../lib/pui-foundation.css";
import { type ReactNode, type Ref } from "react";
import { type PiiEntity, type PiiMatch } from "./pii";
export { detectPii, redactPii, restorePii } from "./pii";
export type { PiiEntity, PiiMatch, PiiType } from "./pii";
export type PiiRedactionPhase = "idle" | "scanning" | "redacted" | "sending" | "thinking" | "streaming" | "restoring" | "done" | "error";
/** The model the safe prompt goes to. Without a mark, a generic bot icon stands in. */
export interface PiiRedactionModel {
    name: string;
    mark?: ReactNode;
}
/** The person whose message is checked. Without an avatar, a generic person icon stands in. */
export interface PiiRedactionUser {
    name: string;
    avatar?: ReactNode;
}
/** Drives the card the way its buttons do, for a guided tour or a send that has to redact first. */
export interface PiiRedactionHandle {
    /** Scans the current message, as Scan does. Does nothing while the message is empty. */
    scan: () => void;
    /** Sends the safe prompt, as Send does. Does nothing before a scan has finished. */
    send: () => void;
    /** Returns to the message, as Reset does, keeping its text. */
    reset: () => void;
}
export interface PiiRedactionProps {
    /** The message to check, controlled. */
    message?: string;
    defaultMessage?: string;
    onMessageChange?: (message: string) => void;
    editable?: boolean;
    /** Names to redact wherever they appear, on top of the names found in introductions such as "this is Ana". */
    names?: string[];
    /** Replaces the built-in detector. */
    detect?: (text: string, signal: AbortSignal) => PiiMatch[] | Promise<PiiMatch[]>;
    /** Sends the safe prompt to the model and resolves with its reply, placeholders included. A rejection shows its message with Retry. */
    onSend: (prompt: string, signal: AbortSignal) => Promise<string>;
    model: PiiRedactionModel;
    user: PiiRedactionUser;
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
    ref?: Ref<PiiRedactionHandle>;
    className?: string;
}
/**
 * A guardrail card where personal data is redacted before the prompt reaches the model: scan marks each entity,
 * swaps it for a placeholder, sends the safe prompt and puts the values back into the reply.
 */
export declare function PiiRedaction({ message: messageProp, defaultMessage, onMessageChange, editable, names, detect, onSend, model, user, showOriginal: showOriginalProp, defaultShowOriginal, onShowOriginalChange, onRedact, onReply, onPhaseChange, ref, className, }: PiiRedactionProps): import("react").JSX.Element;
