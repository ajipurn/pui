export interface InboxSidebarProps {
    /** Start with the sidebar collapsed to its icon rail. */
    defaultCollapsed?: boolean;
    /** Called when the sidebar collapses or expands, from the toggle or the [ shortcut. */
    onCollapsedChange?: (collapsed: boolean) => void;
}
/**
 * A mail shell with folders, labels, a message list you can drag onto folders, row quick actions,
 * and a Compose button that grows into a composer. Folders, messages, and sending are simulated.
 */
export declare function InboxSidebar({ defaultCollapsed, onCollapsedChange, }: InboxSidebarProps): import("react").JSX.Element;
