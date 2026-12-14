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
export type Member<Mode extends TeamMembersMode = "invite"> = MemberFields & (Mode extends "add" ? { email?: string } : { email: string });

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

const EMAIL = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/;
export const isEmail = (text: string) => EMAIL.test(text);

/** Up to two initials: from a name's words (Emma Collins → EC), or from an address's local part (jordan.blake → JB). */
export function initials(nameOrEmail: string) {
  return nameOrEmail
    .split("@")[0]
    .split(/[\s._+-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export const roleLabel = (roles: RoleOption[], value: string) => roles.find((r) => r.value === value)?.label ?? value;

/** The message of a rejected action, or the fallback when it carries none. */
export const failure = (error: unknown, fallback: string) => (error instanceof Error && error.message ? error.message : fallback);

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const article = (label: string) => `${/^[aeiou]/i.test(label) ? "an" : "a"} ${label.toLowerCase()}`;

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

const allTaken = (seats: number) => `All ${seats} seats are taken`;

export const MODES: Record<TeamMembersMode, ModeRules> = {
  invite: {
    key: "email",
    read: (raw) => raw.trim().toLowerCase(),
    complete: isEmail,
    split: /[\s,;]+/,
    lands: "data-invite",
    keyboard: "email",
    label: "Invite people",
    roleLabel: "Invite as",
    placeholder: "name@example.com",
    hint: "Separate addresses with commas or press Enter",
    search: "Search by name or email",
    submit: (count) => (count > 1 ? `Send ${count} invites` : "Send invite"),
    done: (emails, role) =>
      emails.length === 1 ? `Invited ${emails[0]} as ${article(role)}` : `Invited ${emails.length} people as ${role.toLowerCase()}s`,
    failed: "The invites could not be sent. Try again",
    chipRemoved: (email) => `Removed ${email} from the invite`,
    fullWithChips: (seats) => `${allTaken(seats)}. Remove someone or revoke an invite first`,
    overSeats: (left, over) => `${plural(left, "seat", "seats")} left. Remove ${plural(over, "address", "addresses")} to send`,
  },
  add: {
    key: "name",
    read: (raw) => raw.trim().replace(/\s+/g, " "),
    complete: () => true,
    split: /[,;\t\n]+/,
    lands: "data-member",
    keyboard: "name",
    label: "Add members",
    roleLabel: "Add as",
    placeholder: "Full name",
    hint: "Separate names with commas or press Enter",
    search: "Search by name",
    submit: (count) => (count > 1 ? `Add ${count} members` : "Add"),
    done: (names, role) =>
      names.length === 1 ? `Added ${names[0]} as ${article(role)}` : `Added ${names.length} people as ${role.toLowerCase()}s`,
    failed: "The members could not be added. Try again",
    chipRemoved: (name) => `Removed ${name} from the list`,
    fullWithChips: (seats) => `${allTaken(seats)}. Remove someone first`,
    overSeats: (left, over) => `${plural(left, "seat", "seats")} left. Remove ${plural(over, "name", "names")} to add`,
  },
};

export const text = {
  incomplete: (draft: string) => `“${draft}” is not a complete email address`,
  alreadyMember: (name: string) => `${name} is already a member`,
  alreadyInvited: (email: string) => `${email} already has a pending invite`,
  full: allTaken,
  memberRemoved: (name: string, workspace: string) => `${name} was removed from ${workspace}`,
  removeFailed: (name: string) => `${name} could not be removed. Try again`,
  roleChanged: (name: string, role: string) => `${name} is now ${article(role)}`,
  roleFailed: (name: string) => `The role for ${name} could not be changed. Try again`,
  actionFailed: (label: string, name: string) => `${label} for ${name} did not go through. Try again`,
  resent: (email: string) => `Invite resent to ${email}`,
  resendFailed: (email: string) => `The invite to ${email} could not be resent. Try again`,
  revoked: (email: string) => `Invite to ${email} revoked`,
  revokeFailed: (email: string) => `The invite to ${email} could not be revoked. Try again`,
  noMembers: (query: string) => `No members match “${query}”`,
};
