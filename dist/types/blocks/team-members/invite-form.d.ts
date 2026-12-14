import { type ModeRules, type RoleOption } from "./model";
interface InviteFormProps {
    id: string;
    /** Inviting by email or adding by name. */
    rules: ModeRules;
    members: {
        name: string;
        email?: string;
    }[];
    invites: {
        email: string;
    }[];
    /** The plan's seats and how many are free. Without it no send is refused for lack of seats. */
    seats?: {
        total: number;
        left: number;
    };
    roles: RoleOption[];
    defaultRole: string;
    hint: string;
    reduced: boolean;
    onStatus: (status: string) => void;
    /** The app's invite or add; the button is busy until it settles. */
    onSend: (entries: string[], role: string) => void | Promise<void>;
    /** Called once onSend went through, with where each chip stood so its entry can fly from there. */
    onSent: (entries: string[], role: string, from: Map<string, DOMRect>) => void;
}
/**
 * The invite row: typed addresses turn into chips on Enter, comma, semicolon or space (names on all but space);
 * Backspace on an empty field takes the last chip back; Enter on an empty field sends. Validation and seat
 * warnings sit in a polite live region under the row.
 */
export declare function InviteForm({ id, rules, members, invites, seats, roles, defaultRole, hint, reduced, onStatus, onSend, onSent }: InviteFormProps): import("react").JSX.Element;
export {};
