import { type Ref } from "react";
import { type NavSidebarLink, type NavSidebarView } from "../../nav-sidebar/nav-sidebar";
import type { CrmWorkspace, PersonId } from "./model";
/** The sidebar's links: its views (a switch shows above them when there are several), the links pinned above the footer, and the current page. */
export interface CrmCompanyNav {
    views: NavSidebarView[];
    secondary?: NavSidebarLink[];
    /** The href of the current page; that row gets aria-current="page". */
    current?: string;
}
/** What the sidebar shows and does, as the screen passes it on. */
export interface SidebarModel {
    nav: CrmCompanyNav;
    workspaces: CrmWorkspace[];
    workspace: string;
    onWorkspace: (id: string) => void;
    onCreateWorkspace?: () => void;
    onWorkspaceSettings?: () => void;
    me: PersonId;
    onProfile?: () => void;
    onSignOut?: () => void;
}
type Props = SidebarModel & {
    /** The desktop column: a button that hides it (focus moves to the one that brings it back). */
    onHide?: () => void;
    hideButtonRef?: Ref<HTMLButtonElement>;
    /** The drawer: a close button instead. */
    onClose?: () => void;
};
export declare function Sidebar({ nav, workspaces, workspace, onWorkspace, onCreateWorkspace, onWorkspaceSettings, me, onProfile, onSignOut, onHide, hideButtonRef, onClose }: Props): import("react").JSX.Element;
export {};
