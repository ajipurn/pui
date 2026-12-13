import type { AiChatMessage } from "./types";
/**
 * A conversation as a version tree. Each turn holds the versions an edit or a retry made of it; each version holds its
 * user message, its reply (absent until one is requested) and the turn that followed it. The visible thread walks the
 * active version of each turn, so later turns belong to the version they followed.
 */
export interface Version {
    id: string;
    user: AiChatMessage;
    reply?: AiChatMessage;
    next: Turn | null;
}
export interface Turn {
    id: string;
    versions: Version[];
    active: number;
}
export type Thread = Turn | null;
export interface VisibleTurn {
    turn: Turn;
    version: Version;
}
export declare function newTurn(user: AiChatMessage, reply?: AiChatMessage): Turn;
/** Pairs each user message with the assistant message after it. Assistant messages with no user message before them are dropped. */
export declare function threadFrom(messages: readonly AiChatMessage[]): Thread;
export declare function visibleTurns(thread: Thread): VisibleTurn[];
/** The messages on screen, in order: what `respond` receives. */
export declare function branchMessages(thread: Thread): AiChatMessage[];
/** Adds a turn after the last visible one. */
export declare function appendTurn(thread: Thread, turn: Turn): Thread;
/** An edit or a retry: a new version of the turn, made active, with nothing after it yet. */
export declare function addVersion(thread: Thread, turnId: string, user: AiChatMessage, reply?: AiChatMessage): Thread;
/** Gives a version that has no reply yet (a trailing question) its reply. */
export declare function answer(thread: Thread, versionId: string, reply: AiChatMessage): Thread;
export declare function setActive(thread: Thread, turnId: string, index: number): Thread;
/** Updates a reply wherever it sits, on screen or in a version that is not. */
export declare function updateReply(thread: Thread, replyId: string, update: (reply: AiChatMessage) => AiChatMessage): Thread;
export declare function findReply(thread: Thread, replyId: string): AiChatMessage | undefined;
