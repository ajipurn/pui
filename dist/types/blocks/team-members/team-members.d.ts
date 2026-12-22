import "../../lib/pui-foundation.css";
import { type Invite, type Member, type MemberAction, type RoleOption, type TeamMembersMode } from "./model";
export type { Invite, Member, MemberAction, RoleOption, TeamMembersMode } from "./model";
/** An action your app runs. It may return a Promise: the control shows it pending until it settles, and a rejection's message goes to the status line. */
type Action = void | Promise<void>;
interface SharedProps<Mode extends TeamMembersMode> {
    /** "invite" (the default) sends invites to typed email addresses. "add" adds typed names as members right away. */
    mode?: Mode;
    /** The workspace's name, used in the copy ("Manage who can work in the Fieldnote workspace"). */
    workspace: string;
    /** Seats on the plan. Members and pending invites both take one; invites past the limit are refused. Without it there is no seat meter and no limit. */
    seats?: number;
    /** The roles a member or invite can hold, in menu order. */
    roles: RoleOption[];
    members: Member<Mode>[];
    /** The select shows the new role while this is pending, and the member's own role again if it rejects. */
    onRoleChange: (member: Member<Mode>, role: string) => Action;
    /** Called by Remove in the row's confirmation. Remove the member from `members` to let the row leave. */
    onRemove: (member: Member<Mode>) => Action;
    /** A button of your app's on every member row but the owner's, pending while it runs. */
    memberAction?: MemberAction<Mode>;
    /** The role the invite or add row starts on. Defaults to the first role. */
    defaultInviteRole?: string;
    /** The line under the invite or add row while nothing is wrong. */
    inviteHint?: string;
    /** The status line before anything changes. */
    idleStatus?: string;
    className?: string;
}
/** Mode "invite": people join by accepting an invite sent to their address, and wait in the pending list until then. */
interface InviteProps {
    mode?: "invite";
    invites: Invite[];
    /** Sends invites. On success the chips fly into the pending list once your `invites` holds them; on rejection the chips stay. */
    onInvite: (emails: string[], role: string) => Action;
    /** "Sent" shows once it settles. */
    onResend: (invite: Invite) => Action;
    /** Remove the invite from `invites` to let the row leave. */
    onRevoke: (invite: Invite) => Action;
    onAdd?: never;
}
/** Mode "add": there is nothing to accept, so there are no invites. */
interface AddProps {
    mode: "add";
    /** Adds members by name. On success the chips fly into the members list once your `members` holds them; on rejection the chips stay. */
    onAdd: (names: string[], role: string) => Action;
    invites?: never;
    onInvite?: never;
    onResend?: never;
    onRevoke?: never;
}
/** The props for inviting by email. `TeamMembersProps<"add">` is the props for adding by name. */
export type TeamMembersProps<Mode extends TeamMembersMode = "invite"> = SharedProps<Mode> & (Mode extends "add" ? AddProps : InviteProps);
/**
 * A workspace's members and pending invites. Typed emails turn into chips and, when sent, fly into the pending
 * list while the seat count, if there is one, rolls; roles change through a select; removing a member asks first.
 * With `mode="add"`, typed names fly straight into the members list and there are no invites.
 * Every change goes to your app through a callback and is announced in a status region.
 */
export declare function TeamMembers<Mode extends TeamMembersMode = "invite">(props: TeamMembersProps<Mode>): import("react").JSX.Element;
