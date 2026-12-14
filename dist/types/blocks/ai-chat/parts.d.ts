import { type ButtonHTMLAttributes, type ReactNode, type Ref } from "react";
import type { AiChatMessage, ChatFeedback, ChatModel, ChatTool } from "./types";
export declare const cx: (...names: (string | false | null | undefined)[]) => string;
/** What a turn asks of the block. The value is stable for the block's lifetime, so memoized turns skip re-rendering. */
export interface ChatApi {
    modelOf: (id: string | undefined) => ChatModel | undefined;
    /** Copies and announces the result; resolves to whether it worked. */
    copy: (text: string, what: string) => Promise<boolean>;
    retry: (turnId: string) => void;
    edit: (turnId: string, text: string) => void;
    setEditing: (turnId: string | null) => void;
    switchVersion: (turnId: string, index: number) => void;
    rate: (reply: AiChatMessage, value: ChatFeedback) => void;
    approve: (tool: ChatTool, reply: AiChatMessage) => void;
    deny: (tool: ChatTool, reply: AiChatMessage) => void;
}
export declare const ChatContext: import("react").Context<ChatApi | null>;
export declare function useChat(): ChatApi;
/** A label that crossfades when `swapKey` changes (out 100ms, in 160ms from 2px) while its box springs to the new width. */
export declare function Label({ swapKey, className, children }: {
    swapKey: string;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
/** Content that folds open by height. Closed content is inert. */
export declare function Fold({ open, id, className, children }: {
    open: boolean;
    id?: string;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
interface ActionProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
    label: string;
    children: ReactNode;
    ref?: Ref<HTMLButtonElement>;
}
/** A quiet icon button named by `label`, which its tooltip shows too. */
export declare function Action({ label, className, children, ...button }: ActionProps): import("react").JSX.Element;
/** Copy, then a check for a moment once it worked. */
export declare function CopyButton({ text, what, withLabel, className }: {
    text: string;
    what: string;
    withLabel?: boolean;
    className?: string;
}): import("react").JSX.Element;
export {};
