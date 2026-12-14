# sidebar

Import: `@/components/pui/blocks/sidebar/sidebar`.

Four sidebars in one entry: `SidebarRail` (an app shell whose sidebar folds to an icon rail and becomes a sheet on phones), `WorkspaceSidebar` (a product sidebar with a workspace switcher), `InboxSidebar` (a mail client), and `DocsSidebar` (a docs layout). Each one takes its records through props, reports what the reader does through callbacks, and never edits the records it was given: the app applies a change and passes the new records back. None of them ship sample data any more.

## Shared

- **Trios.** State an app may own has a controlled/uncontrolled trio: `activeId` / `defaultActiveId` / `onActiveIdChange` on all four (the open item; this callback is where you navigate), plus `workspaceId` and `presence` on WorkspaceSidebar and `version` on DocsSidebar. Leave the value prop undefined to let the sidebar keep its own copy.
- **People.** Every person is a `SidebarPerson` (`{ name: string; avatar?: string }`). Without `avatar` the avatar draws the person's initials.
- **Icons.** Icons that come from your data are `ReactNode`. The sidebar draws them in a 16px slot and sizes any `svg` to fit, so `<IconHome size={16} strokeWidth={1.75} aria-hidden="true" />` from @tabler/icons-react matches the built-in glyphs exactly.
- **The `[` shortcut** folds a sidebar. With several sidebars on one page, one press folds one sidebar: the one holding focus, else the first on the page.
- **pui parts.** Tooltips are pui's `Tooltip`; the docs version menu, the workspace switcher and the inbox Move menu are pui's `DropdownMenu`; the New badge is pui's `Badge`; search fields are pui's `SearchField`; the workspace and status names morph with pui's `TextMorph`; the inbox's Send, Discard and Undo, and the "Clear search" and "Show all projects" buttons, are pui's `Button`.

Exported types: `SidebarPerson`, `SidebarUser` (a `SidebarPerson` with an optional `detail` line), `SidebarTone` (`"blue" | "green" | "violet" | "amber" | "coral" | "slate"`), and each variant's types below.

## Breaking changes from v0.3.0

- Every variant now requires its data. v0.3.0 rendered built-in sample data and took only `defaultCollapsed` / `onCollapsedChange` (`SidebarRail` took no props; `WorkspaceSidebar` also took `className` and `onNavigate`). See each variant's section.
- `SIDEBAR_VARIANTS` is gone from the barrel. It was the gallery's list of variant tabs and lives in the demo now.
- Tooltips sit 8px from their trigger (pui's distance) instead of 14px on the rails and 6px on the inbox row actions.
- The version menu, the workspace switcher and the Move menu are pui's `DropdownMenu`, so they take pui's panel, rows, highlight and motion. Their colours follow pui's theme on `<html>`, not the sidebar's `color-scheme`: a sidebar themed dark by a `.dark` ancestor on a light page opens a light menu. The version menu gains a "Documentation version" heading and, opened from the keyboard, starts on its first version rather than the checked one.

## SidebarRail

An app shell: a sidebar of sections, groups and items that folds to a 64px icon rail below a 760px shell width and leaves the layout for a sheet below 480px; a topbar with the fold toggle, a breadcrumb and a row of faces; and your page as `children`. The breadcrumb is built from the nav: the brand name, then the open item's group label or section heading, then the item.

### Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `brand` | `SidebarRailBrand` | required | Name, line under it, and the mark in the dark tile (the name's first letter without a `logo`). The name is also the shell's accessible name and the breadcrumb root. |
| `user` | `SidebarUser` | required | The signed-in person in the footer; `detail` is the line under the name. |
| `sections` | `SidebarRailSection[]` | required | The nav, top to bottom. |
| `footer` | `SidebarRailItem[]` | `[]` | Items pinned to the bottom of the nav, such as Settings. |
| `activeId` | `string` | | The open item. |
| `defaultActiveId` | `string` | none | The open item at first, when `activeId` is not set. |
| `onActiveIdChange` | `(id: string, item: SidebarRailItem) => void` | | Called when an item is picked in the sidebar, on the rail or in the sheet. Navigate here. |
| `people` | `SidebarPerson[]` | `[]` | Faces in the topbar, such as the people on the open page. |
| `morePeople` | `number` | `0` | People beyond `people`, drawn as "+N". |
| `children` | `ReactNode` | | The open page. The main area scrolls and pads it (24px 28px, 20px 16px on phones). |
| `className` | `string` | | Extra class on the shell. |

### Types

```ts
interface SidebarRailItem { id: string; label: string; icon?: ReactNode; /** A number in the full sidebar, a dot on the rail. */ count?: number }
interface SidebarRailGroup { id: string; label: string; icon?: ReactNode; items: SidebarRailItem[] }
type SidebarRailEntry = SidebarRailItem | SidebarRailGroup;
interface SidebarRailSection { id: string; /** Also the breadcrumb above its items. */ heading?: string; entries: SidebarRailEntry[] }
interface SidebarRailBrand { name: string; description?: string; logo?: ReactNode }
```

### Usage

```tsx
import { useNavigate, useParams } from "react-router";
import { IconFileText, IconFolder, IconHome, IconSettings } from "@tabler/icons-react";
import { SidebarRail, type SidebarRailSection } from "@/components/pui/blocks/sidebar/sidebar";

const glyph = { size: 16, strokeWidth: 1.75, "aria-hidden": true };
const sections: SidebarRailSection[] = [
  { id: "main", entries: [{ id: "home", label: "Home", icon: <IconHome {...glyph} /> }] },
  {
    id: "work",
    heading: "Work",
    entries: [
      { id: "projects", label: "Projects", icon: <IconFolder {...glyph} />, items: projects.map((p) => ({ id: p.slug, label: p.name })) },
      { id: "notes", label: "Notes", icon: <IconFileText {...glyph} />, count: unreadNotes },
    ],
  },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { page = "home" } = useParams();
  return (
    <SidebarRail
      brand={{ name: team.name, description: team.plan, logo: <TeamLogo /> }}
      user={{ name: me.name, avatar: me.photoUrl, detail: me.role }}
      sections={sections}
      footer={[{ id: "settings", label: "Settings", icon: <IconSettings {...glyph} /> }]}
      activeId={page}
      onActiveIdChange={(id) => navigate(`/${id}`)}
      people={viewers}
    >
      {children}
    </SidebarRail>
  );
}
```

### Breaking changes from v0.3.0

- `SidebarRail` took no props and drew Northline's nav, pages, people and user. `brand`, `user` and `sections` are now required, and the page is your `children`.
- The stats, the list and the status badges in the main area were sample content. They moved to the gallery demo; the shell draws only the topbar and your page.
- The breadcrumb comes from the nav. An item under a headed section now shows that heading (Northline's Roadmap reads "Northline / Workspace / Roadmap"; v0.3.0 hard-coded no middle crumb for it).
- Several groups can fold independently; each starts open.

## WorkspaceSidebar

A product sidebar with a workspace switcher, live search over favorites and projects, favorites that reorder by drag or Alt and an arrow, inline project creation, a storage meter, and a collapsible icon rail. The app passes its workspaces and the signed-in user, and hears every change through callbacks. The sidebar never changes the records it was given: it calls back, and shows what comes back through props.

### Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `workspaces` | `Workspace[]` | required | Every workspace the switcher offers. Pass at least one. |
| `user` | `SidebarPerson` | required | The signed-in person in the footer. Without `avatar` the footer draws their initials. |
| `workspaceId` | `string` | | The workspace on show. Set it to control the switcher. |
| `defaultWorkspaceId` | `string` | the first workspace | The workspace on show at first, when `workspaceId` is not set. |
| `onWorkspaceIdChange` | `(id: string, workspace: Workspace) => void` | | Called when the switcher picks another workspace. |
| `activeId` | `string` | | The open favorite or project. Switching workspace does not change it; the app decides where a switch lands. |
| `defaultActiveId` | `string` | none | The open item at first, when `activeId` is not set. |
| `onActiveIdChange` | `(id: string, item: WorkspaceFavorite \| WorkspaceProject, workspace: Workspace) => void` | | Called when a favorite or project is opened. Connect it to your router. |
| `presence` | `WorkspacePresence` | | The user's status, toggled from the footer. |
| `defaultPresence` | `WorkspacePresence` | `"active"` | The status at first, when `presence` is not set. |
| `onPresenceChange` | `(presence: WorkspacePresence) => void` | | Called when the footer toggles the status. |
| `onFavoritesReorder` | `(workspaceId: string, favorites: WorkspaceFavorite[]) => void` | | Called with the new order while favorites are dragged or moved with Alt and an arrow. Without it, favorites do not reorder. Update `favorites` synchronously. |
| `onProjectCreate` | `(project: { workspaceId: string; name: string; tone: SidebarTone }) => void` | | Called when "New project" is submitted, with the name and the next colour in the cycle. Without it there is no "New project" row. The new project's row takes focus once it appears in `projects`. A name that matches an existing project is refused in place. |
| `className` | `string` | | Extra class on the root element. |
| `defaultCollapsed` | `boolean` | `false` | Start as the narrow icon rail. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | | Called when the sidebar collapses or expands, from the toggle or the `[` shortcut. |

### Types

```ts
import type { ReactNode } from "react";
import type { SidebarPerson, SidebarTone } from "@/components/pui/blocks/sidebar/sidebar";

interface WorkspaceFavorite {
  id: string;
  name: string;
  /** Drawn in a 16px slot; any SVG icon fits. */
  icon: ReactNode;
}

interface WorkspaceProject {
  id: string;
  name: string;
  tone: SidebarTone;
  /** New activity: a dot after the name. */
  unread?: boolean;
}

/** A photo, or a glyph on a coloured tile. */
type WorkspaceLogo = { image: string } | { icon: ReactNode; color: string };

interface Workspace {
  id: string;
  name: string;
  /** Plan name, shortened in the switcher ("Business") and spelled out in the menu ("Business plan"). */
  plan: string;
  /** Shown after the plan, such as "24 members". */
  members: string;
  logo: WorkspaceLogo;
  favorites: WorkspaceFavorite[];
  projects: WorkspaceProject[];
  /** Storage in GB; leave it out to hide the meter. From 90% the meter turns into a warning. */
  storage?: { used: number; total: number };
}

type WorkspacePresence = "active" | "away";
```

### Usage

```tsx
import { useState } from "react";
import { IconFileText, IconMap } from "@tabler/icons-react";
import { WorkspaceSidebar, type Workspace } from "@/components/pui/blocks/sidebar/sidebar";

const initial: Workspace[] = [
  {
    id: "acme",
    name: "Acme",
    plan: "Team",
    members: "12 members",
    logo: { image: "/logos/acme.png" },
    favorites: [
      { id: "spec", name: "Launch spec", icon: <IconFileText size={16} strokeWidth={1.75} aria-hidden="true" /> },
      { id: "roadmap", name: "Roadmap", icon: <IconMap size={16} strokeWidth={1.75} aria-hidden="true" /> },
    ],
    projects: [{ id: "web", name: "Website", tone: "blue", unread: true }],
    storage: { used: 12.5, total: 50 },
  },
];

export function AppSidebar() {
  const [workspaces, setWorkspaces] = useState(initial);
  const [activeId, setActiveId] = useState("web");
  const patch = (id: string, fn: (w: Workspace) => Workspace) => setWorkspaces((all) => all.map((w) => (w.id === id ? fn(w) : w)));
  return (
    <WorkspaceSidebar
      workspaces={workspaces}
      user={{ name: "Dana Reyes", avatar: "/avatars/dana.jpg" }}
      activeId={activeId}
      onActiveIdChange={(id) => {
        setActiveId(id);
        router.push(`/items/${id}`);
      }}
      onFavoritesReorder={(workspaceId, favorites) => patch(workspaceId, (w) => ({ ...w, favorites }))}
      onProjectCreate={async ({ workspaceId, name, tone }) => {
        const project = await api.createProject(workspaceId, { name, tone });
        patch(workspaceId, (w) => ({ ...w, projects: [...w.projects, project] }));
        setActiveId(project.id);
      }}
      onPresenceChange={(presence) => api.setPresence(presence)}
    />
  );
}
```

### Breaking changes from v0.3.0

- `workspaces` and `user` are required. v0.3.0 rendered three built-in sample workspaces and Emma Collins; the variant now renders no sample data.
- `onNavigate({ workspace, id, name })` is removed. Use `onActiveIdChange(id, item, workspace)`.
- The open item, the workspace and the presence are props with `x` / `defaultX` / `onXChange`. Nothing is open by default; v0.3.0 opened each workspace's first project, and remembered the open item per workspace. The app now decides where a switch lands.
- The sidebar no longer changes its records. Opening a project no longer clears its `unread` dot, reordering favorites calls `onFavoritesReorder`, and "New project" calls `onProjectCreate` instead of adding a row with a made-up id. Favorites only reorder, and the "New project" row only shows, when their callback is passed.
- Favorite icons and workspace logos are `ReactNode`s from data, in place of built-in icon names and the `wind`, `leaf` and `photo` logo kinds.
- `storage` is optional; without it the meter is hidden.
- The search field and the empty-search "Show all projects" button are pui's `SearchField` and `Button`, so they take pui's look.

## InboxSidebar

A mail shell: folders, labels, a message list you can drag onto folders, row quick actions (star, archive, Move to), Undo, and a Compose button that grows into a composer. The app owns the messages. The variant never changes a message itself: it reports each change through `onMessageChange` and shows the `messages` that come back. A row that leaves the current view folds away, and after a quick action focus moves to its neighbour.

The folder list (Inbox, Starred, Snoozed, Sent, Drafts, Archive; under More: All mail, Spam, Trash), their icons, and how each one counts are part of the variant. Counts come from `messages`. Starred, labels and All mail look across the mailbox but never into Drafts, Spam or Trash.

### Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `messages` | `InboxMessage[]` | required | Every message in the mailbox. Apply each `onMessageChange` to it. |
| `labels` | `InboxLabel[]` | required | The Labels section and the Move menu's "Label as" group. Empty hides both. |
| `user` | `SidebarUser` | required | The footer: avatar, name, and `detail` (the email) under it. |
| `activeId` | `InboxViewId` | none | The open folder, view, or label. Set it to control the view. |
| `defaultActiveId` | `InboxViewId` | `"inbox"` | The first view when `activeId` is not set. |
| `onActiveIdChange` | `(id: InboxViewId) => void` | none | Called when the reader opens a view. |
| `onMessageChange` | `(message: InboxMessage, changes: InboxMessageChanges) => void` | none | Star, archive, move, label, read, and Undo. Undo sends back the old values of exactly the fields the last change set. |
| `onSend` | `(draft: InboxDraft) => void` | none | Send, or Cmd/Ctrl+Enter in the composer. Fields are trimmed. |
| `onSaveDraft` | `(draft: InboxDraft) => void` | none | The composer closed with something in it (Escape or the close button). Filing the draft is the app's job. |
| `emptyStates` | `Partial<Record<InboxViewId, InboxEmptyState>>` | `{ trash: { title: "Trash is empty" } }` | What an empty view says. A view without an entry shows an empty list. |
| `className` | `string` | none | Added to the root. |
| `defaultCollapsed` | `boolean` | `false` | Start on the icon rail. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | none | The toggle or the `[` shortcut. |

Below 720px of width the sidebar stays on its icon rail.

### Types

```ts
import type { SidebarPerson, SidebarTone, SidebarUser } from "@/components/pui/blocks/sidebar/sidebar";

type InboxFolderId = "inbox" | "snoozed" | "sent" | "drafts" | "archive" | "spam" | "trash";
/** A folder, a computed view (starred, all mail), or a label's id. Label ids must not reuse these names. */
type InboxViewId = InboxFolderId | "starred" | "all" | (string & {});
interface InboxLabel { id: string; name: string; tone: SidebarTone }
interface InboxMessage {
  id: string;
  /** The sender; for mail in Sent, the recipient (drawn as "To …"). */
  from: SidebarPerson;
  folder: InboxFolderId;
  labelId?: string;
  time: string;
  subject: string;
  preview: string;
  unread?: boolean;
  starred?: boolean;
}
type InboxMessageChanges = Partial<Pick<InboxMessage, "folder" | "labelId" | "starred" | "unread">>;
interface InboxDraft { to: string; subject: string; body: string }
interface InboxEmptyState { title: string; body?: string }
```

A sender without `avatar` is drawn with their initials.

### Usage

```tsx
import { useState } from "react";
import { InboxSidebar, type InboxDraft, type InboxLabel, type InboxMessage } from "@/components/pui/blocks/sidebar/sidebar";

const labels: InboxLabel[] = [
  { id: "billing", name: "Billing", tone: "coral" },
  { id: "escalated", name: "Escalated", tone: "slate" },
];

export function SupportInbox({ initial, me }: { initial: InboxMessage[]; me: { name: string; email: string } }) {
  const [messages, setMessages] = useState(initial);
  return (
    <InboxSidebar
      messages={messages}
      labels={labels}
      user={{ name: me.name, detail: me.email }}
      onMessageChange={(message, changes) => {
        setMessages((all) => all.map((m) => (m.id === message.id ? { ...m, ...changes } : m)));
        api.updateMessage(message.id, changes);
      }}
      onSend={(draft) => api.send(draft)}
      onSaveDraft={(draft: InboxDraft) =>
        setMessages((all) => [
          ...all,
          { id: crypto.randomUUID(), from: { name: me.name }, folder: "drafts", time: "Now", subject: draft.subject || "(No subject)", preview: draft.body },
        ])
      }
      emptyStates={{ trash: { title: "Trash is empty", body: "Deleted messages are kept here for 30 days." } }}
    />
  );
}
```

### Breaking changes from v0.3.0

- `messages`, `labels` and `user` are required. v0.3.0 took no data and drew a built-in mailbox for Sofia Ramirez.
- The variant no longer keeps its own copy of the messages. Star, archive, move, label, read and Undo do nothing visible until the app applies `onMessageChange` and passes the new `messages`.
- A saved draft is no longer filed in Drafts by the variant: `onSaveDraft` hands it to the app.
- Senders are `SidebarPerson` objects, not names. The special "DA" circle for the spam sender is gone; any sender without `avatar` gets initials.
- Labels carry a `tone` from `SidebarTone`. The fixed label ids (`design`, `launch`, `research`, `hiring`) and their colours are gone: design was violet, launch green, research blue, hiring amber.
- The Trash empty state's second line ("Deleted messages are kept here for 30 days.") is no longer built in. Pass it through `emptyStates`.
- Undo, Send and Discard are pui `Button`s (ghost, primary, ghost at `size="sm"`), and the tooltips are pui's `Tooltip`.
- New: `activeId` / `defaultActiveId` / `onActiveIdChange`, `onMessageChange`, `onSend`, `onSaveDraft`, `emptyStates`, `className`.

## DocsSidebar

A docs layout: a filterable nav tree that folds to an icon rail, a version menu, the open page's article with code blocks, and an On this page outline that tracks scroll. The app passes the brand, the groups with their pages, and the versions. The variant renders no content of its own.

### Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `brand` | `DocsBrand` | required | The wordmark: `name`, then a lighter `suffix` such as "docs". |
| `groups` | `DocsGroup[]` | required | The nav tree and every page's content. Page ids must be unique across groups. |
| `label` | `string` | `"Documentation"` | Accessible name of the whole layout. |
| `versions` | `string[]` | none | Newest first. Leave it out to hide the version menu. |
| `version` / `defaultVersion` / `onVersionChange` | `string` / `string` / `(version: string) => void` | `versions[0]` | The version shown. In an older version, pages marked `isNew` drop out of the tree and the pager. |
| `latestNote` | `string` | none | Told to readers of an older version after "You're reading v4.11.". |
| `activeId` / `defaultActiveId` / `onActiveIdChange` | `string` / `string` / `(id: string, page: DocsPage) => void` | the first page | The open page. A version switch that drops the open page lands on its group's first page that exists in that version, and reports it here. |
| `pageUrl` | `(page: DocsPage) => string` | none | The address Copy link copies. Without it there is no Copy link button. |
| `searchHint` | `string` | `"Check the spelling, or try a broader word."` | The line under "No pages match …". |
| `defaultCollapsed` | `boolean` | `false` | Start folded to the icon rail. Below 880px the frame folds itself. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | none | From the toggle or the `[` shortcut. |
| `className` | `string` | none | Added to the root. |

### Types

```ts
type DocsToken = "punctuation" | "keyword" | "string" | "function" | "number" | "comment";
type DocsInline = string | { code: string };
type DocsBlock =
  | { kind: "p"; text: DocsInline[] }
  | { kind: "note"; text: DocsInline[] }
  | { kind: "steps"; items: DocsInline[][] }
  | { kind: "code"; title: string; lang: string; tokens: [DocsToken | null, string][] };
interface DocsPage {
  id: string;
  title: string;
  isNew?: boolean; // only in the latest version; carries a New badge
  lede: string;
  author: SidebarPerson;
  updated: string; // shown as "Updated {updated}"
  sections: { id: string; title: string; blocks: DocsBlock[] }[]; // at least one
}
interface DocsGroup { id: string; title: string; icon: ReactNode; pages: DocsPage[]; defaultOpen?: boolean }
interface DocsBrand { name: string; suffix?: string }
```

`icon` draws in a 16px slot, so any icon works. A group whose pages are all missing from the current version is hidden.

### Usage

```tsx
import { IconBook } from "@tabler/icons-react";
import { DocsSidebar, type DocsGroup } from "@/components/pui/blocks/sidebar/sidebar";

const groups: DocsGroup[] = [
  {
    id: "guides",
    title: "Guides",
    icon: <IconBook size={16} strokeWidth={1.75} aria-hidden="true" />,
    defaultOpen: true,
    pages: [
      {
        id: "install",
        title: "Install",
        lede: "Add the client to your project.",
        author: { name: "Priya Raman" },
        updated: "Dec 1, 2026",
        sections: [{ id: "npm", title: "With npm", blocks: [{ kind: "code", title: "Source code", lang: "bash", tokens: [[null, "npm install acme"]] }] }],
      },
    ],
  },
];

function Docs() {
  const [pageId, setPageId] = useState("install");
  return (
    <DocsSidebar
      brand={{ name: "Acme", suffix: "docs" }}
      groups={groups}
      versions={["v2.0", "v1.9"]}
      latestNote="Version 2.0 adds webhooks."
      activeId={pageId}
      onActiveIdChange={(id) => setPageId(id)}
      pageUrl={(page) => `https://docs.acme.dev/${page.id}`}
    />
  );
}
```

### Breaking changes from v0.3.0

- `brand` and `groups` are required. v0.3.0 took no data and rendered Halden's sample docs; that content now lives in the gallery (`src/demos/data/sidebar.ts`).
- The nav entry and its article are one `DocsPage`. Group icons are `ReactNode`, not icon names.
- Without `versions` there is no version menu; without `pageUrl` there is no Copy link button.
- The search field, the Clear search button, the Use latest button, and the New badge are pui's SearchField, Button, and Badge, and take pui's look.
