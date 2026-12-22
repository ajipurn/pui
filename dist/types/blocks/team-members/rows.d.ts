import { type ReactNode } from "react";
import { type Invite, type Member, type RoleOption, type TeamMembersMode } from "./model";
interface Presence {
    leaving: boolean;
    appear: boolean;
    reduced: boolean;
    onGone: () => void;
}
interface MemberRowProps extends Presence {
    member: Member<TeamMembersMode>;
    /** The role to show: the member's own, or one picked while its change is pending. */
    role: string;
    roles: RoleOption[];
    workspace: string;
    confirming: boolean;
    removing: boolean;
    onRoleChange: (role: string) => void;
    onAskRemove: () => void;
    onCancel: () => void;
    onConfirm: () => void;
    /** Your app's button for this member. The owner's row holds its place without one. */
    action?: {
        label: string;
        busy: boolean;
        onRun: () => void;
    };
}
/**
 * A member: avatar, name and detail (the email by default), last active, role, your action and remove. Remove
 * swaps the row in place for a confirmation (Cancel takes focus); Escape or Cancel swaps back and returns focus to
 * the remove button.
 */
export declare function MemberRow({ member, role, roles, workspace, confirming, removing, onRoleChange, onAskRemove, onCancel, onConfirm, action, ...presence }: MemberRowProps): import("react").JSX.Element;
export interface Flight {
    from: DOMRect;
    /** Position in the batch that was sent together; later ones land a beat after. */
    order: number;
}
interface PendingRowProps extends Presence {
    invite: Invite;
    roles: RoleOption[];
    resend?: "busy" | "sent";
    revoking: boolean;
    onResend: () => void;
    onRevoke: () => void;
}
/**
 * Lands a freshly sent invite, or a freshly added member: its address or name flies from where the chip stood into
 * the row, shedding the chip's shell as it arrives, then the avatar, details and actions settle in. Call it once
 * every new row has started growing, so the measured start already accounts for the rows opening around it.
 */
export declare function launchFlight(li: HTMLElement, flight: Flight): void;
/** A pending invite: dashed initials, the address, its role and when it went out, Resend and Revoke. */
export declare function PendingRow({ invite, roles, resend, revoking, onResend, onRevoke, ...presence }: PendingRowProps): import("react").JSX.Element;
/** A full-width line for an empty list, which arrives and leaves like any other row. */
export declare function EmptyRow({ children, ...presence }: Presence & {
    children: ReactNode;
}): import("react").JSX.Element;
export {};
