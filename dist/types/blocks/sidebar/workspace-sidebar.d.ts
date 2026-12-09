export interface WorkspaceSidebarProps {
    /** Extra class on the root element. */
    className?: string;
    /** Called when a favorite or project is opened. Connect it to your router. */
    onNavigate?: (target: {
        workspace: string;
        id: string;
        name: string;
    }) => void;
    /** Start as the narrow icon rail. */
    defaultCollapsed?: boolean;
    /** Called when the sidebar collapses or expands, from the toggle or the [ shortcut. */
    onCollapsedChange?: (collapsed: boolean) => void;
}
/**
 * A product sidebar with a workspace switcher, live search, draggable favorites, inline project
 * creation, and a collapsible icon rail. Workspaces, favorites, and projects are sample data.
 */
export declare function WorkspaceSidebar({ className, onNavigate, defaultCollapsed, onCollapsedChange }: WorkspaceSidebarProps): import("react").JSX.Element;
