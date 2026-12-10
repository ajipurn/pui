export type Role = "admin" | "member" | "viewer";
export declare const ROLES: {
    value: Role;
    label: string;
    hint: string;
}[];
export declare const roleLabel: (role: Role) => string;
export interface Member {
    id: string;
    name: string;
    email: string;
    photo: string;
    /** The owner's role is fixed; everyone else has a role select. */
    role: Role | "owner";
    active: string;
    online?: boolean;
    you?: boolean;
}
export interface Invite {
    id: string;
    email: string;
    role: Role;
    /** "Invited Sep 19", "Invited just now" or "Resent just now". */
    sent: string;
}
export declare const WORKSPACE = "Fieldnote";
export declare const SEATS = 10;
export declare const MEMBERS: Member[];
export declare const INVITES: Invite[];
export declare const HINT = "Separate addresses with commas or press Enter. Invites expire in 7 days";
export declare const IDLE_STATUS = "Changes apply right away";
export declare const isEmail: (text: string) => boolean;
/** Up to two initials from the address's local part: jordan.blake → JB, alex → A. */
export declare function initials(email: string): string;
export declare const text: {
    incomplete: (draft: string) => string;
    alreadyMember: (name: string) => string;
    alreadyInvited: (email: string) => string;
    full: string;
    fullWithChips: string;
    overSeats: (left: number, over: number) => string;
    sendLabel: (count: number) => string;
    invited: (emails: string[], role: Role) => string;
    chipRemoved: (email: string) => string;
    memberRemoved: (name: string) => string;
    roleChanged: (name: string, role: Role) => string;
    resent: (email: string) => string;
    revoked: (email: string) => string;
    noMembers: (query: string) => string;
};
