import avaMitchell from "./avatars/ava-mitchell.svg";
import emmaCollins from "./avatars/emma-collins.svg";
import jasmineBrooks from "./avatars/jasmine-brooks.svg";
import marcusJohnson from "./avatars/marcus-johnson.svg";
import sofiaRamirez from "./avatars/sofia-ramirez.svg";

export type Role = "admin" | "member" | "viewer";

export const ROLES: { value: Role; label: string; hint: string }[] = [
  { value: "admin", label: "Admin", hint: "Manages members, billing, and settings" },
  { value: "member", label: "Member", hint: "Creates and edits projects" },
  { value: "viewer", label: "Viewer", hint: "Views and comments, no editing" },
];

export const roleLabel = (role: Role) => ROLES.find((r) => r.value === role)!.label;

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

export const WORKSPACE = "Fieldnote";
export const SEATS = 10;

export const MEMBERS: Member[] = [
  { id: "emma", name: "Emma Collins", email: "emma@fieldnote.example", photo: emmaCollins, role: "owner", active: "Active now", online: true, you: true },
  { id: "ava", name: "Ava Mitchell", email: "ava@fieldnote.example", photo: avaMitchell, role: "admin", active: "Active now", online: true },
  { id: "marcus", name: "Marcus Johnson", email: "marcus@fieldnote.example", photo: marcusJohnson, role: "member", active: "Active 2 hours ago" },
  { id: "jasmine", name: "Jasmine Brooks", email: "jasmine@fieldnote.example", photo: jasmineBrooks, role: "member", active: "Active yesterday" },
  { id: "sofia", name: "Sofia Ramirez", email: "sofia@fieldnote.example", photo: sofiaRamirez, role: "viewer", active: "Active Sep 14" },
];

export const INVITES: Invite[] = [
  { id: "jordan.blake@fieldnote.example", email: "jordan.blake@fieldnote.example", role: "member", sent: "Invited Sep 19" },
  { id: "priya.shah@harborline.studio", email: "priya.shah@harborline.studio", role: "viewer", sent: "Invited Sep 20" },
];

export const HINT = "Separate addresses with commas or press Enter. Invites expire in 7 days";
export const IDLE_STATUS = "Changes apply right away";

const EMAIL = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/;
export const isEmail = (text: string) => EMAIL.test(text);

/** Up to two initials from the address's local part: jordan.blake → JB, alex → A. */
export function initials(email: string) {
  return email
    .split("@")[0]
    .split(/[._+-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const article = (role: Role) => (role === "admin" ? "an admin" : `a ${role}`);

export const text = {
  incomplete: (draft: string) => `“${draft}” is not a complete email address`,
  alreadyMember: (name: string) => `${name} is already a member`,
  alreadyInvited: (email: string) => `${email} already has a pending invite`,
  full: `All ${SEATS} seats are taken`,
  fullWithChips: `All ${SEATS} seats are taken. Remove someone or revoke an invite first`,
  overSeats: (left: number, over: number) => `${plural(left, "seat", "seats")} left. Remove ${plural(over, "address", "addresses")} to send`,
  sendLabel: (count: number) => (count > 1 ? `Send ${count} invites` : "Send invite"),
  invited: (emails: string[], role: Role) =>
    emails.length === 1 ? `Invited ${emails[0]} as ${article(role)}` : `Invited ${emails.length} people as ${role}s`,
  chipRemoved: (email: string) => `Removed ${email} from the invite`,
  memberRemoved: (name: string) => `${name} was removed from ${WORKSPACE}`,
  roleChanged: (name: string, role: Role) => `${name} is now ${article(role)}`,
  resent: (email: string) => `Invite resent to ${email}`,
  revoked: (email: string) => `Invite to ${email} revoked`,
  noMembers: (query: string) => `No members match “${query}”`,
};
