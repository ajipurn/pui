import type { IconName } from "./icons";
import type { Person } from "./people";
export type LabelId = "design" | "launch" | "research" | "hiring";
export type FolderId = "inbox" | "snoozed" | "sent" | "drafts" | "archive" | "spam" | "trash";
/** A mailbox view: a real folder, a computed view (starred, all mail), or a label. */
export type ViewId = FolderId | "starred" | "all" | LabelId;
export interface Message {
    id: string;
    from: Person | "Design Awards Guild";
    folder: FolderId;
    label?: LabelId;
    time: string;
    subject: string;
    preview: string;
    unread?: boolean;
    starred?: boolean;
}
export declare const LABELS: {
    id: LabelId;
    name: string;
}[];
/** How each folder row counts: unread messages, every message, or nothing. */
export declare const FOLDERS: {
    id: FolderId | "starred";
    name: string;
    icon: IconName;
    count: "unread" | "all" | null;
}[];
export declare const MORE: {
    id: "all" | "spam" | "trash";
    name: string;
    icon: IconName;
    count: "unread" | null;
}[];
export declare const EMPTY: Partial<Record<ViewId, [title: string, body: string]>>;
export declare const MESSAGES: Message[];
/** Which messages a view lists. Starred, labels and All mail look across the mailbox but never into drafts, spam or trash. */
export declare function inView(view: ViewId, m: Message): boolean;
export declare const viewName: (view: ViewId) => string;
