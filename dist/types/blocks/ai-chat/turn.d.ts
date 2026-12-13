import { type ReactNode } from "react";
import { type Reveal } from "./stream";
import type { AiChatMessage, ChatFeedback } from "./types";
export declare const formatSeconds: (seconds: number) => string;
/** What the block's props add to every reply. */
export interface ReplyOptions {
    /** Thumbs show only when ratings go somewhere. */
    rateable: boolean;
    /** Approve and Deny show only when the answers go somewhere. */
    approvable: boolean;
    renderMeta?: (message: AiChatMessage) => ReactNode;
}
export interface TurnViewProps {
    turnId: string;
    versionId: string;
    active: number;
    count: number;
    user: AiChatMessage;
    reply?: AiChatMessage;
    index: number;
    last: boolean;
    /** Only the turn whose reply is revealing gets one. */
    reveal: Reveal | null;
    feedback: ChatFeedback;
    editing: boolean;
    options: ReplyOptions;
}
/** One turn: the user's message and the reply to it, for the version on screen. */
export declare const TurnView: import("react").NamedExoticComponent<TurnViewProps>;
