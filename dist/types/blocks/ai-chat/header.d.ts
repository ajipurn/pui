import type { ChatModel } from "./types";
export interface ChatListing {
    id: string;
    title: string;
    group?: string;
}
interface HeaderProps {
    title: string;
    /** Chats with messages, newest group first. */
    chats: ChatListing[];
    openId: string;
    model: ChatModel;
    models: ChatModel[];
    onOpenChat: (id: string) => void;
    onNewChat: () => void;
    onModel: (id: string) => void;
}
export declare const Header: import("react").NamedExoticComponent<HeaderProps>;
export {};
