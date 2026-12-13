import type { SidebarPerson, SidebarTone, SidebarUser } from "./model";
export type InboxFolderId = "inbox" | "snoozed" | "sent" | "drafts" | "archive" | "spam" | "trash";
/** A folder, a computed view (starred, all mail), or a label's id. Label ids must not reuse these names. */
export type InboxViewId = InboxFolderId | "starred" | "all" | (string & {});
export interface InboxLabel {
    id: string;
    name: string;
    tone: SidebarTone;
}
export interface InboxMessage {
    id: string;
    /** The sender; for mail in Sent, the recipient (drawn as "To …"). */
    from: SidebarPerson;
    folder: InboxFolderId;
    labelId?: string;
    time: string;
    subject: string;
    preview: string;
    unread?: boolean;
    starred?: boolean;
}
export type InboxMessageChanges = Partial<Pick<InboxMessage, "folder" | "labelId" | "starred" | "unread">>;
export interface InboxDraft {
    to: string;
    subject: string;
    body: string;
}
export interface InboxEmptyState {
    title: string;
    body?: string;
}
export interface InboxSidebarProps {
    messages: InboxMessage[];
    labels: InboxLabel[];
    /** The signed-in person in the footer; `detail` is the email under the name. */
    user: SidebarUser;
    /** The open folder, view, or label. */
    activeId?: InboxViewId;
    /** The view to open first when `activeId` is not set. Default "inbox". */
    defaultActiveId?: InboxViewId;
    onActiveIdChange?: (id: InboxViewId) => void;
    /** Every change the reader makes to a message: star, archive, move, label, read, and Undo, which sends back the old values. */
    onMessageChange?: (message: InboxMessage, changes: InboxMessageChanges) => void;
    onSend?: (draft: InboxDraft) => void;
    /** Called when the composer closes with something in it (Escape or the close button). */
    onSaveDraft?: (draft: InboxDraft) => void;
    /** What an empty view says. Default: { trash: { title: "Trash is empty" } }. */
    emptyStates?: Partial<Record<InboxViewId, InboxEmptyState>>;
    className?: string;
    /** Start with the sidebar collapsed to its icon rail. */
    defaultCollapsed?: boolean;
    /** Called when the sidebar collapses or expands, from the toggle or the [ shortcut. */
    onCollapsedChange?: (collapsed: boolean) => void;
}
/**
 * A mail shell with folders, labels, a message list you can drag onto folders, row quick actions,
 * and a Compose button that grows into a composer. The app owns the messages: every change the reader
 * makes comes back through `onMessageChange`, and the list shows whatever `messages` holds next.
 */
export declare function InboxSidebar({ messages, labels, user, activeId, defaultActiveId, onActiveIdChange, onMessageChange, onSend, onSaveDraft, emptyStates, className, defaultCollapsed, onCollapsedChange, }: InboxSidebarProps): import("react").JSX.Element;
