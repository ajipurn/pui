import { type Invite, type Member, type Role } from "./team-data";
interface InviteFormProps {
    id: string;
    members: Member[];
    invites: Invite[];
    seatsLeft: number;
    reduced: boolean;
    layerClass: string;
    onStatus: (status: string) => void;
    /** Called when the simulated request lands, with where each chip stood so its address can fly from there. */
    onInvited: (emails: string[], role: Role, from: Map<string, DOMRect>) => void;
}
/**
 * The invite row: typed addresses turn into chips on Enter, comma, semicolon or space; Backspace on an empty
 * field takes the last chip back; Enter on an empty field sends. Validation and seat warnings sit in a polite
 * live region under the row.
 */
export declare function InviteForm({ id, members, invites, seatsLeft, reduced, layerClass, onStatus, onInvited }: InviteFormProps): import("react").JSX.Element;
export {};
