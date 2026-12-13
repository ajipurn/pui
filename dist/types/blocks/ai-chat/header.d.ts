import { type ReactNode } from "react";
import type { ChatModel } from "./types";
export interface ChatListing {
    id: string;
    title: string;
    group?: string;
}
interface HeaderProps {
    title: string;
    /** Chats with messages, newest group first. Null shows the title as plain text, with no chat menu. */
    chats: ChatListing[] | null;
    openId: string;
    /** Takes the model chip's place. */
    modelPicker?: ReactNode;
    model?: ChatModel;
    models?: ChatModel[];
    onOpenChat: (id: string) => void;
    onNewChat: () => void;
    onModel: (id: string) => void;
}
export declare const Header: import("react").NamedExoticComponent<HeaderProps>;
export {};
