# team-members

A workspace's members and pending invites, with a seat meter when the plan has a seat limit, an invite row that turns typed addresses into chips, role selects, and a remove confirmation. With `mode="add"`, the row turns typed names into chips and adds them as members right away, and there are no invites. Your app owns the people: pass `members`, and `invites` when you invite, and update them in the callbacks. Each callback may return a Promise. The control it came from shows pending until it settles, and a rejection's `message` goes to the status line while the input stays as it was.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `mode` | `"invite" \| "add"` | `"invite"` | `"invite"` sends invites to typed email addresses. `"add"` adds typed names as members right away. Pass `onAdd` in place of `invites`, `onInvite`, `onResend`, and `onRevoke`. See [Add members by name](#add-members-by-name). |
| `workspace` | `string` | required | Used in the copy: "Manage who can work in the Fieldnote workspace". |
| `seats` | `number` | – | Members and pending invites each take one. Invites past the limit are refused. Leave it out when the plan has no seat limit: the block draws no seat meter, refuses no invite for lack of seats, and no message mentions seats. |
| `roles` | `RoleOption[]` | required | The roles in menu order. |
| `members` | `Member[]` | required | `Member<"add">[]` with `mode="add"`. |
| `invites` | `Invite[]` | required | Leave it out with `mode="add"`. |
| `onInvite` | `(emails: string[], role: string) => void \| Promise<void>` | required | Send is busy while it runs. On success the chips fly into the pending list once `invites` holds them. On rejection the chips stay and the message shows under the row. Leave it out with `mode="add"`. |
| `onAdd` | `(names: string[], role: string) => void \| Promise<void>` | required with `mode="add"` | Gets the names as typed, trimmed. Add is busy while it runs. On success the chips fly into the members list once `members` holds them. On rejection the chips stay and the message shows under the row. |
| `onRoleChange` | `(member: Member, role: string) => void \| Promise<void>` | required | The select shows the new role while pending, and the member's own role again after a rejection. |
| `onRemove` | `(member: Member) => void \| Promise<void>` | required | Called by Remove in the row's confirmation. Drop the member from `members` to let the row leave. |
| `onResend` | `(invite: Invite) => void \| Promise<void>` | required | "Sent" shows once it settles. Leave it out with `mode="add"`. |
| `onRevoke` | `(invite: Invite) => void \| Promise<void>` | required | Drop the invite from `invites` to let the row leave. Leave it out with `mode="add"`. |
| `memberAction` | `MemberAction` | – | A button of your app's on every member row but the owner's, labeled `label`. It shows pending while `onAction` runs, and a rejection's `message` goes to the status line. |
| `defaultInviteRole` | `string` | the first role | The role the invite row, or the add row, starts on. |
| `inviteHint` | `string` | `"Separate addresses with commas or press Enter"`, or `"Separate names with commas or press Enter"` with `mode="add"` | The line under the row while nothing is wrong. Add your expiry policy here. |
| `idleStatus` | `string` | `"Changes apply right away"` | The status line before anything changes. |
| `className` | `string` | – | Added to the section. |

## Types

All exported from `team-members.tsx`.

```ts
type TeamMembersMode = "invite" | "add";
interface RoleOption { value: string; label: string; description?: string }
type Member<Mode extends TeamMembersMode = "invite"> = {
  id: string;
  name: string;
  email: string;      // optional in Member<"add">
  detail?: string;    // the line under the name; without it, the email
  photo?: string;     // without one, the avatar shows initials
  role: string;       // a RoleOption value
  owner?: boolean;    // fixed role, no remove button
  active?: string;    // "Active 2 hours ago"
  online?: boolean;
  you?: boolean;
};
interface Invite { id: string; email: string; role: string; sent: string }
interface MemberAction<Mode extends TeamMembersMode = "invite"> {
  label: string;
  onAction: (member: Member<Mode>) => void | Promise<void>;
}
```

`TeamMembersProps` is the props of `mode="invite"`, as before. `TeamMembersProps<"add">` is the props of `mode="add"`.

## Usage

```tsx
import { TeamMembers } from "@/components/pui/blocks/team-members/team-members";

<TeamMembers
  workspace={workspace.name}
  seats={workspace.seats}
  roles={[
    { value: "admin", label: "Admin", description: "Manages members and billing" },
    { value: "member", label: "Member", description: "Creates and edits projects" },
  ]}
  defaultInviteRole="member"
  members={members}
  invites={invites}
  onInvite={async (emails, role) => setInvites(await api.invite(emails, role))}
  onRoleChange={async (member, role) => setMembers(await api.setRole(member.id, role))}
  onRemove={async (member) => setMembers(await api.removeMember(member.id))}
  onResend={(invite) => api.resend(invite.id)}
  onRevoke={async (invite) => setInvites(await api.revoke(invite.id))}
/>;
```

## Add members by name

Use `mode="add"` when people join without an invitation to accept, for example when your app gives each person a key and knows them only by name and role. The owner types names, picks a role, and adds them. Each name becomes a member at once.

```tsx
import { TeamMembers, type Member } from "@/components/pui/blocks/team-members/team-members";

const [members, setMembers] = useState<Member<"add">[]>(initial);

<TeamMembers
  mode="add"
  workspace={workspace.name}
  roles={roles}
  members={members}
  onAdd={async (names, role) => setMembers(await api.addMembers(names, role))}
  onRoleChange={async (member, role) => setMembers(await api.setRole(member.id, role))}
  onRemove={async (member) => setMembers(await api.removeMember(member.id))}
  memberAction={{ label: "New key", onAction: async (member) => showKey(await api.newKey(member.id)) }}
/>;
```

In this mode:

- The row is labeled "Add members". Its field takes full names, and its button reads "Add" or "Add 2 members".
- Enter, a comma, or a semicolon ends a name. A space belongs to the name. The block trims each name and keeps its case.
- A name that matches a member's name, in any case, is refused with "Jordan Blake is already a member".
- The block has no pending list, and no copy mentions addresses or invitations. Search matches names, and emails where members have them.
- `seats` counts members only.
- Set `detail` on a member to put your own line under the name, such as "APP_ACCESS_KEY: every permission".

## Changed in v0.5.5

- `mode="add"` adds people by name as members right away. It takes `onAdd` in place of `invites`, `onInvite`, `onResend`, and `onRevoke`. Its members are `Member<"add">`, whose `email` is optional.
- `Member.detail` sets the line under the name. Without it the row shows the email, as before.
- `memberAction` puts a button of your app's on every member row but the owner's.
- `Member`, `MemberAction`, and `TeamMembersProps` take the mode as a type parameter that defaults to `"invite"`. Code written for v0.5.4 compiles unchanged.

## Changed in v0.5.3

- `seats` is optional. Without it the block has no seat meter and no seat limit. With it the block works as before.

## Breaking changes from v0.3.0

- `TeamMembers` took no props and rendered the Fieldnote sample. `workspace`, `seats`, `roles`, `members`, `invites`, and the five action callbacks are now required. The sample, its avatars, and the simulated latency moved to the gallery.
- Roles are your own `RoleOption[]` instead of the fixed admin / member / viewer. The owner is `owner: true` on a member instead of `role: "owner"`.
- `Member.photo` is optional; without it the avatar shows initials.
- The buttons, the search field, and the role selects are pui's `Button`, `IconButton`, `SearchField`, and `Select`. A member's role select is pui's quiet `Select` (`variant="quiet"`, v0.4.0): no border or fill until hover. The invite row's select keeps the bordered field. The role label crossfades instead of morphing letter by letter. The private `button`, `search-field`, `text-morph`, and `role-select` files are gone.
- The "Invites expire in 7 days" hint is gone from the default. Pass it in `inviteHint` if it is your policy.
