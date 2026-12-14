import "../../lib/pui-foundation.css";
import { type ReactNode, type Ref } from "react";
import { type ComposerProps } from "./composer";
import type { AiChatHistoryItem, AiChatMessage, ChatAttachment, ChatFeedback, ChatModel, ChatRespond, ChatSuggestion, ChatTool } from "./types";
export type { AiChatHistoryItem, AiChatMessage, ChatAttachment, ChatFeedback, ChatModel, ChatReplyStatus, ChatRespond, ChatRespondOptions, ChatRole, ChatSource, ChatStreamEvent, ChatSuggestion, ChatTool, ChatToolStatus, } from "./types";
export interface AiChatProps {
    /** Streams one reply for the messages on screen. Stop, a new message and unmounting abort its signal. */
    respond: ChatRespond;
    /** Models in the header menu. They also name and mark the model of each reply. */
    models?: ChatModel[];
    /** Id of the selected model. Controlled: pair it with `onModelChange`. */
    model?: string;
    /** Id of the model selected first. Defaults to the first model. */
    defaultModel?: string;
    /** Takes the place of the model chip and its menu, such as a pui ModelPicker. */
    modelPicker?: ReactNode;
    /** Identifies the open conversation. A new id starts the block over from `initialMessages` and `title`. */
    chatId?: string;
    /** The open conversation, read on mount. A trailing user message is answered once the block first scrolls into view. */
    initialMessages?: AiChatMessage[];
    /** Title of the open conversation. Defaults to one taken from its first message. */
    title?: string;
    /** Earlier conversations in the chat menu, read on mount. Each opens settled at its latest message. Without it the title is plain text. */
    history?: AiChatHistoryItem[];
    /** Up to three prompts in the empty state. */
    suggestions?: ChatSuggestion[];
    /** Heading of the empty state. */
    greeting?: string;
    /** Composer placeholder. */
    placeholder?: string;
    /** Stores picked, dropped or pasted files; the chips become the attachments it resolves to. */
    onAttach?: (files: File[]) => Promise<ChatAttachment[]>;
    /** File types the composer takes, as a file input's `accept`. Other files are refused and announced. */
    accept?: string;
    /** The visible branch, each time it settles: a message sent, a reply finished, an edit, a retry, a version or chat switch, New chat. */
    onMessagesChange?: (messages: AiChatMessage[]) => void;
    /** Muted content at the end of a settled reply's actions row, such as pui GenerationStats or a link. Always visible. */
    renderMeta?: (message: AiChatMessage) => ReactNode;
    /** A reply was rated, or its rating cleared (null). Without it the thumbs are not shown. */
    onFeedback?: (message: AiChatMessage, value: ChatFeedback) => void;
    /** A model was picked. New replies use it; earlier replies keep the mark of the model that wrote them. */
    onModelChange?: (model: ChatModel) => void;
    /** The New chat button or menu item. */
    onNewChat?: () => void;
    /** A tool waiting in "approval" was approved. With `onDeny`, the chip shows Approve and Deny. */
    onApprove?: (tool: ChatTool, message: AiChatMessage) => void;
    /** A tool waiting in "approval" was denied. */
    onDeny?: (tool: ChatTool, message: AiChatMessage) => void;
    /**
     * Draws the composer. Pass false to send from outside through `ref`, such as one ChatComposer under two chats side
     * by side; the empty state then shows the greeting without suggestions.
     */
    composer?: boolean;
    /** A reply started, or settled once its text is all on screen. An outside composer switches Send and Stop on it. */
    onBusyChange?: (busy: boolean) => void;
    /** Sends and stops from outside the block. */
    ref?: Ref<AiChatHandle>;
    /** Accessible name of the card. Name each one when a page holds several, such as two chats compared side by side. */
    label?: string;
    /** Fills a flex column or sized parent (`height: 100%`) instead of `var(--chat-height, 100dvh)`. */
    fill?: boolean;
    className?: string;
}
/** What `ref` gets: the composer's two commands. */
export interface AiChatHandle {
    /** Sends a message in the open chat, as the composer does. A reply still on its way stops first. */
    send: (text: string, attachments?: ChatAttachment[]) => void;
    /** Stops the reply on its way, keeping what is on screen. */
    stop: () => void;
}
/**
 * A full AI chat: a header with the chat and model menus, a thread of turns that stream in as markdown with reasoning,
 * tools and citations, and a composer. Edits and retries make versions of a turn; `respond` sees the visible branch.
 */
export declare function AiChat(props: AiChatProps): import("react").JSX.Element;
export interface ChatComposerProps extends Pick<ComposerProps, "busy" | "onSend" | "onStop" | "onAttach" | "accept"> {
    /** Defaults to "Ask anything". */
    placeholder?: string;
    className?: string;
}
/**
 * AiChat's composer on its own, for chats drawn with `composer={false}`: one composer that sends the same message to
 * each chat's `ref`. It takes its parent's width and announces refused or failed files itself.
 */
export declare function ChatComposer({ placeholder, className, ...props }: ChatComposerProps): import("react").JSX.Element;
