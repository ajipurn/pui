export interface DocsSidebarProps {
    /** Start with the navigation collapsed to its icon rail. */
    defaultCollapsed?: boolean;
    /** Called when the navigation collapses or expands, from the toggle or the [ shortcut. */
    onCollapsedChange?: (collapsed: boolean) => void;
}
/**
 * A docs layout with a filterable nav tree, version switcher, page content with code blocks, and an
 * on this page outline that tracks scroll. The tree, pages, and versions are sample content.
 */
export declare function DocsSidebar({ defaultCollapsed, onCollapsedChange }: DocsSidebarProps): import("react").JSX.Element;
