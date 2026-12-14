import "../../lib/pui-foundation.css";
import { type Invite, type Member, type RoleOption } from "./model";
export type { Invite, Member, RoleOption } from "./model";
/** An action your app runs. It may return a Promise: the control shows it pending until it settles, and a rejection's message goes to the status line. */
type Action = void | Promise<void>;
export interface TeamMembersProps {
    /** The workspace's name, used in the copy ("Manage who can work in the Fieldnote workspace"). */
    workspace: string;
    /** Seats on the plan. Members and pending invites both take one; invites past the limit are refused. Without it there is no seat meter and no limit. */
    seats?: number;
    /** The roles a member or invite can hold, in menu order. */
    roles: RoleOption[];
    members: Member[];
    invites: Invite[];
    /** Sends invites. On success the chips fly into the pending list once your `invites` holds them; on rejection the chips stay. */
    onInvite: (emails: string[], role: string) => Action;
    /** The select shows the new role while this is pending, and the member's own role again if it rejects. */
    onRoleChange: (member: Member, role: string) => Action;
    /** Called by Remove in the row's confirmation. Remove the member from `members` to let the row leave. */
    onRemove: (member: Member) => Action;
    /** "Sent" shows once it settles. */
    onResend: (invite: Invite) => Action;
    /** Remove the invite from `invites` to let the row leave. */
    onRevoke: (invite: Invite) => Action;
    /** The role the invite row starts on. Defaults to the first role. */
    defaultInviteRole?: string;
    /** The line under the invite row while nothing is wrong. */
    inviteHint?: string;
    /** The status line before anything changes. */
    idleStatus?: string;
    className?: string;
}
/**
 * A workspace's members and pending invites. Typed emails turn into chips and, when sent, fly into the pending
 * list while the seat count, if there is one, rolls; roles change through a select; removing a member asks first.
 * Every change goes to your app through a callback and is announced in a status region.
 */
export declare function TeamMembers({ workspace, seats, roles, members, invites, onInvite, onRoleChange, onRemove, onResend, onRevoke, defaultInviteRole, inviteHint, idleStatus, className, }: TeamMembersProps): import("react").JSX.Element;
