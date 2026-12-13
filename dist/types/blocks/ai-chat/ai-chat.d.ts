import "../../lib/pui-foundation.css";
import type { AiChatHistoryItem, AiChatMessage, ChatFeedback, ChatModel, ChatRespond, ChatSuggestion } from "./types";
export type { AiChatHistoryItem, AiChatMessage, ChatAttachment, ChatFeedback, ChatModel, ChatReplyStatus, ChatRespond, ChatRole, ChatSource, ChatStreamEvent, ChatSuggestion, ChatTool, ChatToolStatus, } from "./types";
export interface AiChatProps {
    /** Streams one reply for the messages on screen. Stop, a new message and unmounting abort its signal. */
    respond: ChatRespond;
    /** Models in the header menu; at least one. */
    models: ChatModel[];
    /** Id of the model selected first. Defaults to the first model. */
    defaultModel?: string;
    /** The open conversation, read on mount. A trailing user message is answered once the block first scrolls into view. */
    initialMessages?: AiChatMessage[];
    /** Title of the open conversation. Defaults to one taken from its first message. */
    title?: string;
    /** Earlier conversations in the chat menu, read on mount. Each opens settled at its latest message. */
    history?: AiChatHistoryItem[];
    /** Up to three prompts in the empty state. */
    suggestions?: ChatSuggestion[];
    /** Heading of the empty state. */
    greeting?: string;
    /** Composer placeholder. */
    placeholder?: string;
    /** A reply was rated, or its rating cleared (null). */
    onFeedback?: (message: AiChatMessage, value: ChatFeedback) => void;
    /** A model was picked. New replies use it; earlier replies keep the mark of the model that wrote them. */
    onModelChange?: (model: ChatModel) => void;
    /** The New chat button or menu item. */
    onNewChat?: () => void;
    className?: string;
}
/**
 * A full AI chat: a header with the chat and model menus, a thread of turns that stream in as markdown with reasoning,
 * tools and citations, and a composer. Edits and retries make versions of a turn; `respond` sees the visible branch.
 */
export declare function AiChat({ respond, models, defaultModel, initialMessages, title, history, suggestions, greeting, placeholder, onFeedback, onModelChange, onNewChat, className, }: AiChatProps): import("react").JSX.Element;
