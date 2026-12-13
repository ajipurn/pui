import { type CrmActivityGroup, type CrmBreadcrumb, type CrmCompanyRecord, type CrmPerson, type CrmWorkspace, type PersonId } from "./model";
import { type CrmCompanyNav } from "./sidebar";
export type { CrmActivityGroup, CrmActivityItem, CrmBreadcrumb, CrmCompanyRecord, CrmPerson, CrmWorkspace, PersonId, Rsvp, Stage, Strength } from "./model";
export type { CrmCompanyNav } from "./sidebar";
export { CrmFace } from "./parts";
export interface CrmCompanyProps {
    /** The record the page shows: its facts, deal, lists and team. */
    company: CrmCompanyRecord;
    /** Everyone the page names, by id: your side and theirs. */
    people: Record<PersonId, CrmPerson>;
    /** The signed-in person's id in `people`: the sidebar's footer and the switcher's "Signed in as" line. */
    me: PersonId;
    /** What happened on the record, in groups from what's coming up back through the past. Tab and filter counts are counted from it. */
    activity: CrmActivityGroup[];
    /** Links in the top bar before the company's name, such as Companies / Customers. */
    breadcrumbs?: CrmBreadcrumb[];
    /** The sidebar's views of links, its pinned links and the current page. */
    nav: CrmCompanyNav;
    /** The workspaces in the sidebar's switcher. At least one. */
    workspaces: CrmWorkspace[];
    /** The current workspace's id. Pass it with `onWorkspaceChange` to own it; leave it out to let the screen keep it. */
    workspace?: string;
    /** The workspace the screen opens on when `workspace` is not passed. Defaults to the first. */
    defaultWorkspace?: string;
    onWorkspaceChange?: (id: string) => void;
    /** Adds "New workspace" to the switcher. */
    onCreateWorkspace?: () => void;
    /** Adds "Workspace settings" to the switcher. */
    onWorkspaceSettings?: () => void;
    /** Adds "Your profile" to the account menu. */
    onProfile?: () => void;
    /** Adds "Sign out" to the account menu. */
    onSignOut?: () => void;
    /** Whether the record is starred, controlled or uncontrolled. */
    starred?: boolean;
    defaultStarred?: boolean;
    onStarredChange?: (starred: boolean) => void;
    /** Class on the outer element. The screen fills its parent's height; its layout follows its own width. */
    className?: string;
}
export declare function CrmCompany({ company, people, me, activity, breadcrumbs, nav: links, workspaces, workspace: workspaceProp, defaultWorkspace, onWorkspaceChange, onCreateWorkspace, onWorkspaceSettings, onProfile, onSignOut, starred, defaultStarred, onStarredChange, className, }: CrmCompanyProps): import("react").JSX.Element;
