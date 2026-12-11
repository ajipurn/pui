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

export const text = {
  incomplete: (draft: string) => `“${draft}” is not a complete email address`,
  alreadyMember: (name: string) => `${name} is already a member`,
  alreadyInvited: (email: string) => `${email} already has a pending invite`,
  full: (seats: number) => `All ${seats} seats are taken`,
  fullWithChips: (seats: number) => `All ${seats} seats are taken. Remove someone or revoke an invite first`,
  overSeats: (left: number, over: number) => `${plural(left, "seat", "seats")} left. Remove ${plural(over, "address", "addresses")} to send`,
  sendLabel: (count: number) => (count > 1 ? `Send ${count} invites` : "Send invite"),
  invited: (emails: string[], role: string) =>
    emails.length === 1 ? `Invited ${emails[0]} as ${article(role)}` : `Invited ${emails.length} people as ${role.toLowerCase()}s`,
  inviteFailed: "The invites could not be sent. Try again",
  chipRemoved: (email: string) => `Removed ${email} from the invite`,
  memberRemoved: (name: string, workspace: string) => `${name} was removed from ${workspace}`,
  removeFailed: (name: string) => `${name} could not be removed. Try again`,
  roleChanged: (name: string, role: string) => `${name} is now ${article(role)}`,
  roleFailed: (name: string) => `The role for ${name} could not be changed. Try again`,
  resent: (email: string) => `Invite resent to ${email}`,
  resendFailed: (email: string) => `The invite to ${email} could not be resent. Try again`,
  revoked: (email: string) => `Invite to ${email} revoked`,
  revokeFailed: (email: string) => `The invite to ${email} could not be revoked. Try again`,
  noMembers: (query: string) => `No members match “${query}”`,
};
