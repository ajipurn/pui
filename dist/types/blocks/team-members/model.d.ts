/** A role a member can hold, as the role selects list it. */
export interface RoleOption {
    /** The value your app stores on `Member.role` and `Invite.role`. */
    value: string;
    label: string;
    /** A muted second line in the role menu: what the role can do. */
    description?: string;
}
/**
 * How people join the team. "invite" (the default): an invite goes to each typed email address and waits in the
 * pending list until it is accepted. "add": each typed name becomes a member right away, so nothing is pending.
 */
export type TeamMembersMode = "invite" | "add";
interface MemberFields {
    id: string;
    name: string;
    /** The row's second line, under the name. Defaults to the email address. */
    detail?: string;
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
/** A member. In mode "add" the block knows people by name, so `email` is optional there. */
export type Member<Mode extends TeamMembersMode = "invite"> = MemberFields & (Mode extends "add" ? {
    email?: string;
} : {
    email: string;
});
export interface Invite {
    id: string;
    email: string;
    /** A `RoleOption` value. */
    role: string;
    /** When it went out, as your app words it: "Invited Sep 19", "Resent just now". */
    sent: string;
}
/** A button of your app's on every member row but the owner's: "New key", "Reset password". */
export interface MemberAction<Mode extends TeamMembersMode = "invite"> {
    label: string;
    /** The button shows pending until it settles; a rejection's message goes to the status line. */
    onAction: (member: Member<Mode>) => void | Promise<void>;
}
export declare const isEmail: (text: string) => boolean;
/** Up to two initials: from a name's words (Emma Collins → EC), or from an address's local part (jordan.blake → JB). */
export declare function initials(nameOrEmail: string): string;
export declare const roleLabel: (roles: RoleOption[], value: string) => string;
/** The message of a rejected action, or the fallback when it carries none. */
export declare const failure: (error: unknown, fallback: string) => string;
/** What the block says and does differently when it invites by email and when it adds by name. */
export interface ModeRules {
    /** The field of a member that a typed entry is compared with. */
    key: "email" | "name";
    /** Typed text as an entry: an address in lower case, or a name with its spaces tidied. */
    read: (raw: string) => string;
    /** Whether an entry can go. Any name can; an address must be complete. */
    complete: (entry: string) => boolean;
    /** What separates entries in typed and pasted text. A name keeps its spaces. */
    split: RegExp;
    /** The attribute of the row a sent chip flies into. */
    lands: "data-invite" | "data-member";
    keyboard: "email" | "name";
    label: string;
    roleLabel: string;
    placeholder: string;
    hint: string;
    search: string;
    submit: (count: number) => string;
    done: (entries: string[], role: string) => string;
    failed: string;
    chipRemoved: (entry: string) => string;
    fullWithChips: (seats: number) => string;
    overSeats: (left: number, over: number) => string;
}
export declare const MODES: Record<TeamMembersMode, ModeRules>;
export declare const text: {
    incomplete: (draft: string) => string;
    alreadyMember: (name: string) => string;
    alreadyInvited: (email: string) => string;
    full: (seats: number) => string;
    memberRemoved: (name: string, workspace: string) => string;
    removeFailed: (name: string) => string;
    roleChanged: (name: string, role: string) => string;
    roleFailed: (name: string) => string;
    actionFailed: (label: string, name: string) => string;
    resent: (email: string) => string;
    resendFailed: (email: string) => string;
    revoked: (email: string) => string;
    revokeFailed: (email: string) => string;
    noMembers: (query: string) => string;
};
export {};
