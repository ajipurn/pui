import type { Invite, Member, RoleOption } from "@/components/pui/blocks/team-members/team-members";
import avaMitchell from "./team-members-avatars/ava-mitchell.svg";
import emmaCollins from "./team-members-avatars/emma-collins.svg";
import jasmineBrooks from "./team-members-avatars/jasmine-brooks.svg";
import marcusJohnson from "./team-members-avatars/marcus-johnson.svg";
import sofiaRamirez from "./team-members-avatars/sofia-ramirez.svg";

/** The Fieldnote workspace from the preview: five members, two pending invites, ten seats. */

export const WORKSPACE = "Fieldnote";
export const SEATS = 10;

export const ROLES: RoleOption[] = [
  { value: "admin", label: "Admin", description: "Manages members, billing, and settings" },
  { value: "member", label: "Member", description: "Creates and edits projects" },
  { value: "viewer", label: "Viewer", description: "Views and comments, no editing" },
];

export const INVITE_HINT = "Separate addresses with commas or press Enter. Invites expire in 7 days";

export const MEMBERS: Member[] = [
  { id: "emma", name: "Emma Collins", email: "emma@fieldnote.example", photo: emmaCollins, role: "admin", owner: true, active: "Active now", online: true, you: true },
  { id: "ava", name: "Ava Mitchell", email: "ava@fieldnote.example", photo: avaMitchell, role: "admin", active: "Active now", online: true },
  { id: "marcus", name: "Marcus Johnson", email: "marcus@fieldnote.example", photo: marcusJohnson, role: "member", active: "Active 2 hours ago" },
  { id: "jasmine", name: "Jasmine Brooks", email: "jasmine@fieldnote.example", photo: jasmineBrooks, role: "member", active: "Active yesterday" },
  { id: "sofia", name: "Sofia Ramirez", email: "sofia@fieldnote.example", photo: sofiaRamirez, role: "viewer", active: "Active Sep 14" },
];

export const INVITES: Invite[] = [
  { id: "jordan.blake@fieldnote.example", email: "jordan.blake@fieldnote.example", role: "member", sent: "Invited Sep 19" },
  { id: "priya.shah@harborline.studio", email: "priya.shah@harborline.studio", role: "viewer", sent: "Invited Sep 20" },
];

/* Examples: the Fieldnote team in an app that adds people by name, each with an access key of their own. */

export const KEY_HOLDERS: Member<"add">[] = [
  { id: "emma", name: "Emma Collins", detail: "APP_ACCESS_KEY: every permission", role: "admin", owner: true, active: "Active now", online: true, you: true },
  { id: "ava", name: "Ava Mitchell", detail: "Key made Sep 2", role: "admin", active: "Active now", online: true },
  { id: "marcus", name: "Marcus Johnson", detail: "Key made Sep 9", role: "member", active: "Active 2 hours ago" },
  { id: "sofia", name: "Sofia Ramirez", role: "viewer", active: "Active Sep 14" },
];

/* Examples: a three-seat studio with no photos, no pending invites, and one very long name. */

export const STUDIO_ROLES: RoleOption[] = [
  { value: "editor", label: "Editor", description: "Edits and publishes" },
  { value: "guest", label: "Guest", description: "Reads only" },
];

export const STUDIO_MEMBERS: Member[] = [
  { id: "ines", name: "Inês Albuquerque", email: "ines@atelier.example", role: "editor", owner: true, active: "Active now", online: true, you: true },
  {
    id: "maximilian",
    name: "Maximilian Alexander Wolfeschlegelsteinhausenbergerdorff",
    email: "maximilian.alexander.wolfeschlegelsteinhausenbergerdorff@atelier-international.example",
    role: "guest",
    active: "Active 3 weeks ago",
  },
];
