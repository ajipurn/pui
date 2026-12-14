import { type Invite, type Member, type RoleOption } from "./model";
interface InviteFormProps {
    id: string;
    members: Member[];
    invites: Invite[];
    seats: number;
    seatsLeft: number;
    roles: RoleOption[];
    defaultRole: string;
    hint: string;
    reduced: boolean;
    onStatus: (status: string) => void;
    /** The app's send; the button is busy until it settles. */
    onInvite: (emails: string[], role: string) => void | Promise<void>;
    /** Called once onInvite went through, with where each chip stood so its address can fly from there. */
    onInvited: (emails: string[], role: string, from: Map<string, DOMRect>) => void;
}
/**
 * The invite row: typed addresses turn into chips on Enter, comma, semicolon or space; Backspace on an empty
 * field takes the last chip back; Enter on an empty field sends. Validation and seat warnings sit in a polite
 * live region under the row.
 */
export declare function InviteForm({ id, members, invites, seats, seatsLeft, roles, defaultRole, hint, reduced, onStatus, onInvite, onInvited }: InviteFormProps): import("react").JSX.Element;
export {};
