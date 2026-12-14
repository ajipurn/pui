import { type ReactNode } from "react";
import type { SidebarPerson, SidebarTone } from "./model";
export interface WorkspaceFavorite {
    id: string;
    name: string;
    icon: ReactNode;
}
export interface WorkspaceProject {
    id: string;
    name: string;
    tone: SidebarTone;
    /** New activity: a dot after the name. */
    unread?: boolean;
}
/** A photo, or a glyph on a coloured tile. */
export type WorkspaceLogo = {
    image: string;
} | {
    icon: ReactNode;
    color: string;
};
export interface Workspace {
    id: string;
    name: string;
    /** Plan name, shortened in the switcher ("Business") and spelled out in the menu ("Business plan"). */
    plan: string;
    /** Shown after the plan, such as "24 members". */
    members: string;
    logo: WorkspaceLogo;
    favorites: WorkspaceFavorite[];
    projects: WorkspaceProject[];
    /** Storage in GB; leave it out to hide the meter. */
    storage?: {
        used: number;
        total: number;
    };
}
export type WorkspacePresence = "active" | "away";
export interface WorkspaceSidebarProps {
    /** Every workspace the switcher offers. Pass at least one. */
    workspaces: Workspace[];
    /** The signed-in person in the footer. */
    user: SidebarPerson;
    /** The workspace on show. */
    workspaceId?: string;
    /** The workspace on show at first, when `workspaceId` is not set. Default: the first. */
    defaultWorkspaceId?: string;
    /** Called when the switcher picks another workspace. */
    onWorkspaceIdChange?: (id: string, workspace: Workspace) => void;
    /** The open favorite or project. Switching workspace does not change it; the app decides where a switch lands. */
    activeId?: string;
    defaultActiveId?: string;
    /** Called when a favorite or project is opened. Connect it to your router. */
    onActiveIdChange?: (id: string, item: WorkspaceFavorite | WorkspaceProject, workspace: Workspace) => void;
    /** The user's status, toggled from the footer. */
    presence?: WorkspacePresence;
    /** Default "active". */
    defaultPresence?: WorkspacePresence;
    onPresenceChange?: (presence: WorkspacePresence) => void;
    /** Called while favorites are dragged or moved with Alt and an arrow, with the new order. Without it favorites do not reorder. Update `favorites` synchronously. */
    onFavoritesReorder?: (workspaceId: string, favorites: WorkspaceFavorite[]) => void;
    /** Called when "New project" is submitted with the name and the next colour in the cycle. Without it there is no "New project" row. The new project's row takes focus once it appears in `projects`. */
    onProjectCreate?: (project: {
        workspaceId: string;
        name: string;
        tone: SidebarTone;
    }) => void;
    /** Extra class on the root element. */
    className?: string;
    /** Start as the narrow icon rail. */
    defaultCollapsed?: boolean;
    /** Called when the sidebar collapses or expands, from the toggle or the [ shortcut. */
    onCollapsedChange?: (collapsed: boolean) => void;
}
/**
 * A product sidebar with a workspace switcher, live search, draggable favorites, inline project
 * creation, and a collapsible icon rail. The app passes the workspaces and hears every change.
 */
export declare function WorkspaceSidebar({ workspaces, user, workspaceId: workspaceIdProp, defaultWorkspaceId, onWorkspaceIdChange, activeId: activeIdProp, defaultActiveId, onActiveIdChange, presence: presenceProp, defaultPresence, onPresenceChange, onFavoritesReorder, onProjectCreate, className, defaultCollapsed, onCollapsedChange, }: WorkspaceSidebarProps): import("react").JSX.Element;
