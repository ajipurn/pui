/** A role a member can hold, as the role selects list it. */
export interface RoleOption {
    /** The value your app stores on `Member.role` and `Invite.role`. */
    value: string;
    label: string;
    /** A muted second line in the role menu: what the role can do. */
    description?: string;
}
export interface Member {
    id: string;
    name: string;
    email: string;
    /** Photo URL. Without one the avatar shows the name's initials. */
    photo?: string;
    /** A `RoleOption` value. */
    role: string;
    /** The owner's role is fixed and they cannot be removed: the row shows "Owner" instead of a role select and a remove button. */
    owner?: boolean;
    /** Last activity, as your app words it: "Active now", "Active 2 hours ago". */
    active?: string;
    online?: boolean;
    /** Marks the signed-in person with a "You" tag. */
    you?: boolean;
}
export interface Invite {
    id: string;
    email: string;
    /** A `RoleOption` value. */
    role: string;
    /** When it went out, as your app words it: "Invited Sep 19", "Resent just now". */
    sent: string;
}
export declare const isEmail: (text: string) => boolean;
/** Up to two initials: from a name's words (Emma Collins → EC), or from an address's local part (jordan.blake → JB). */
export declare function initials(nameOrEmail: string): string;
export declare const roleLabel: (roles: RoleOption[], value: string) => string;
/** The message of a rejected action, or the fallback when it carries none. */
export declare const failure: (error: unknown, fallback: string) => string;
export declare const text: {
    incomplete: (draft: string) => string;
    alreadyMember: (name: string) => string;
    alreadyInvited: (email: string) => string;
    full: (seats: number) => string;
    fullWithChips: (seats: number) => string;
    overSeats: (left: number, over: number) => string;
    sendLabel: (count: number) => string;
    invited: (emails: string[], role: string) => string;
    inviteFailed: string;
    chipRemoved: (email: string) => string;
    memberRemoved: (name: string, workspace: string) => string;
    removeFailed: (name: string) => string;
    roleChanged: (name: string, role: string) => string;
    roleFailed: (name: string) => string;
    resent: (email: string) => string;
    resendFailed: (email: string) => string;
    revoked: (email: string) => string;
    revokeFailed: (email: string) => string;
    noMembers: (query: string) => string;
};
