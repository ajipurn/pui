import type { ReactNode } from "react";
export type ChatRole = "user" | "assistant";
export interface ChatModel {
    id: string;
    name: string;
    /** The provider, right-aligned in the model menu. */
    note?: string;
    mark?: ReactNode;
}
export interface ChatSource {
    title: string;
    url: string;
    domain?: string;
    snippet?: string;
    mark?: ReactNode;
}
export type ChatToolStatus = "running" | "done" | "error";
export interface ChatTool {
    id: string;
    /** While it runs, such as "Searching the web". */
    label: string;
    /** Once it is done, such as "Searched the web". Defaults to `label`. */
    doneLabel?: string;
    status: ChatToolStatus;
    /** Muted after the label, such as "4 sources" or "40,213,880 rows". */
    summary?: string;
    icon?: ReactNode;
    /** A search lists its sources when opened. */
    sources?: ChatSource[];
    /** A query shows its input and output when opened. */
    input?: string;
    output?: string;
}
export interface ChatAttachment {
    name: string;
    size?: number;
    type?: string;
}
export type ChatReplyStatus = "thinking" | "streaming" | "done" | "stopped" | "error";
export interface AiChatMessage {
    id: string;
    role: ChatRole;
    content: string;
    /** Assistant: id of the model that wrote it. */
    model?: string;
    reasoning?: string;
    /** Seconds the model thought for. */
    thoughtFor?: number;
    tools?: ChatTool[];
    /** 1-based targets for `[n]` citations in the content. */
    sources?: ChatSource[];
    status?: ChatReplyStatus;
    error?: string;
    attachments?: ChatAttachment[];
}
export type ChatStreamEvent = {
    type: "reasoning";
    delta: string;
} | {
    type: "reasoning-end";
    seconds?: number;
} | {
    type: "tool";
    tool: ChatTool;
} | {
    type: "sources";
    sources: ChatSource[];
} | {
    type: "text";
    delta: string;
} | {
    type: "error";
    message: string;
};
export type ChatRespond = (messages: AiChatMessage[], options: {
    signal: AbortSignal;
    model: ChatModel;
}) => AsyncIterable<ChatStreamEvent>;
export interface AiChatHistoryItem {
    id: string;
    title: string;
    group?: string;
    messages: AiChatMessage[];
}
export interface ChatSuggestion {
    label: string;
    /** Sent instead of the label. */
    prompt?: string;
    icon?: ReactNode;
}
export type ChatFeedback = "up" | "down" | null;
