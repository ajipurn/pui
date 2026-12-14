# team-members

A workspace's members and pending invites, with a seat meter when the plan has a seat limit, an invite row that turns typed addresses into chips, role selects, and a remove confirmation. Your app owns the people: pass `members` and `invites`, and update them in the callbacks. Each callback may return a Promise. The control it came from shows pending until it settles, and a rejection's `message` goes to the status line while the input stays as it was.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `workspace` | `string` | required | Used in the copy: "Manage who can work in the Fieldnote workspace". |
| `seats` | `number` | – | Members and pending invites each take one. Invites past the limit are refused. Leave it out when the plan has no seat limit: the block draws no seat meter, refuses no invite for lack of seats, and no message mentions seats. |
| `roles` | `RoleOption[]` | required | The roles in menu order. |
| `members` | `Member[]` | required | |
| `invites` | `Invite[]` | required | |
| `onInvite` | `(emails: string[], role: string) => void \| Promise<void>` | required | Send is busy while it runs. On success the chips fly into the pending list once `invites` holds them. On rejection the chips stay and the message shows under the row. |
| `onRoleChange` | `(member: Member, role: string) => void \| Promise<void>` | required | The select shows the new role while pending, and the member's own role again after a rejection. |
| `onRemove` | `(member: Member) => void \| Promise<void>` | required | Called by Remove in the row's confirmation. Drop the member from `members` to let the row leave. |
| `onResend` | `(invite: Invite) => void \| Promise<void>` | required | "Sent" shows once it settles. |
| `onRevoke` | `(invite: Invite) => void \| Promise<void>` | required | Drop the invite from `invites` to let the row leave. |
| `defaultInviteRole` | `string` | the first role | The role the invite row starts on. |
| `inviteHint` | `string` | `"Separate addresses with commas or press Enter"` | The line under the invite row while nothing is wrong. Add your expiry policy here. |
| `idleStatus` | `string` | `"Changes apply right away"` | The status line before anything changes. |
| `className` | `string` | – | Added to the section. |

## Types

All exported from `team-members.tsx`.

```ts
interface RoleOption { value: string; label: string; description?: string }
interface Member {
  id: string;
  name: string;
  email: string;
  photo?: string;     // without one, the avatar shows initials
  role: string;       // a RoleOption value
  owner?: boolean;    // fixed role, no remove button
  active?: string;    // "Active 2 hours ago"
  online?: boolean;
  you?: boolean;
}
interface Invite { id: string; email: string; role: string; sent: string }
```

## Usage

```tsx
import { TeamMembers } from "pui/team-members";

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

## Changed in v0.5.3

- `seats` is optional. Without it the block has no seat meter and no seat limit. With it the block works as before.

## Breaking changes from v0.3.0

- `TeamMembers` took no props and rendered the Fieldnote sample. `workspace`, `seats`, `roles`, `members`, `invites`, and the five action callbacks are now required. The sample, its avatars, and the simulated latency moved to the gallery.
- Roles are your own `RoleOption[]` instead of the fixed admin / member / viewer. The owner is `owner: true` on a member instead of `role: "owner"`.
- `Member.photo` is optional; without it the avatar shows initials.
- The buttons, the search field, and the role selects are pui's `Button`, `IconButton`, `SearchField`, and `Select`. A member's role select is pui's quiet `Select` (`variant="quiet"`, v0.4.0): no border or fill until hover. The invite row's select keeps the bordered field. The role label crossfades instead of morphing letter by letter. The private `button`, `search-field`, `text-morph`, and `role-select` files are gone.
- The "Invites expire in 7 days" hint is gone from the default. Pass it in `inviteHint` if it is your policy.
