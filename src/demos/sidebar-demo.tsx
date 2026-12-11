import { useEffect, useState, type JSX } from "react";
import { Badge } from "@/components/pui/badge/badge";
import {
  DocsSidebar,
  InboxSidebar,
  SidebarRail,
  WorkspaceSidebar,
  type InboxDraft,
  type InboxMessage,
  type InboxSidebarProps,
  type SidebarPerson,
  type SidebarRailItem,
  type SidebarTone,
  type Workspace,
  type WorkspaceSidebarProps,
} from "@/components/pui/blocks/sidebar/sidebar";
import {
  DOCS,
  INBOX_EMPTY_STATES,
  INBOX_LABELS,
  INBOX_MESSAGES,
  INBOX_USER,
  peopleOn,
  RAIL,
  RAIL_PAGES,
  WORKSPACE_USER,
  WORKSPACES,
  type RailPage,
} from "./data/sidebar";
import { report } from "./sidebar-report";
import styles from "./sidebar-demo.module.css";

const SIDEBAR_VARIANTS = [
  { id: "sidebar-rail", label: "App rail" },
  { id: "workspace-sidebar", label: "Workspace" },
  { id: "inbox-sidebar", label: "Inbox" },
  { id: "docs-sidebar", label: "Docs" },
] as const;

type VariantId = (typeof SIDEBAR_VARIANTS)[number]["id"];

// ---------- App rail ----------

/** Northline's mark: a folded paper plane. */
const northline = (
  <svg viewBox="0 0 24 24">
    <path d="M12 3.5 5.5 19.5 12 15.6z" fill="currentColor" />
    <path d="M12 3.5l6.5 16-6.5-3.9z" fill="currentColor" opacity=".55" />
  </svg>
);

/** The app's page for a nav item: the block only frames it. */
function RailPageView({ title, page }: { title: string; page: RailPage }) {
  return (
    <div className={styles.page}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.summary}>{page.summary}</p>
      <div className={styles.stats}>
        {page.stats.map(([label, value]) => (
          <div key={label} className={styles.stat}>
            <span className={styles.counter}>
              <span className={styles.statLabel}>{label}</span>
              <span className={styles.statValue}>{value}</span>
            </span>
          </div>
        ))}
      </div>
      <div className={styles.listBlock}>
        <h3 className={styles.listTitle}>{page.listTitle}</h3>
        <ul className={styles.rows} role="list">
          {page.rows.map((row) => (
            <li key={row.title} className={styles.row}>
              <img className={styles.face} src={row.person.avatar} alt={row.person.name} width={28} height={28} />
              <span className={styles.rowText}>
                <strong>{row.title}</strong>
                <span>{row.detail}</span>
              </span>
              <Badge tone={row.tone} size="sm">
                {row.status}
              </Badge>
              <span className={styles.when}>{row.when}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

type RailPageId = keyof typeof RAIL_PAGES;

const railLabel = (id: string) =>
  [...RAIL.sections.flatMap((section) => section.entries.flatMap((entry) => ("items" in entry ? entry.items : [entry]))), ...RAIL.footer].find(
    (item) => item.id === id,
  )!.label;

function RailPreview() {
  const [activeId, setActiveId] = useState<RailPageId>("checkout");
  const page: RailPage = RAIL_PAGES[activeId];
  return (
    <SidebarRail
      {...RAIL}
      brand={{ ...RAIL.brand, logo: northline }}
      activeId={activeId}
      onActiveIdChange={(id: string, item: SidebarRailItem) => {
        report("onActiveIdChange", id, item);
        setActiveId(id as RailPageId);
      }}
      people={peopleOn(page)}
      morePeople={page.extra}
    >
      <RailPageView key={activeId} title={railLabel(activeId)} page={page} />
    </SidebarRail>
  );
}

// ---------- Workspace ----------

/** The app's side of the workspace variant: it owns the workspaces and applies every reorder and new project. */
export function useWorkspaces(initial: Workspace[]) {
  const [workspaces, setWorkspaces] = useState(initial);
  const patch = (id: string, fn: (w: Workspace) => Workspace) => setWorkspaces((all) => all.map((w) => (w.id === id ? fn(w) : w)));
  const onFavoritesReorder: WorkspaceSidebarProps["onFavoritesReorder"] = (workspaceId, favorites) => {
    report("onFavoritesReorder", workspaceId, favorites);
    patch(workspaceId, (w) => ({ ...w, favorites }));
  };
  /** Adds the project and returns its id. */
  const createProject = ({ workspaceId, name, tone }: { workspaceId: string; name: string; tone: SidebarTone }) => {
    const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    patch(workspaceId, (w) => ({ ...w, projects: [...w.projects, { id, name, tone }] }));
    return id;
  };
  /** Opening a project clears its new-activity dot. */
  const markRead = (workspaceId: string, id: string) =>
    patch(workspaceId, (w) => ({ ...w, projects: w.projects.map((p) => (p.id === id && p.unread ? { ...p, unread: false } : p)) }));
  return { workspaces, onFavoritesReorder, createProject, markRead };
}

/** Each workspace remembers its open item, and a switch lands there. */
function WorkspacePreview() {
  const { workspaces, onFavoritesReorder, createProject, markRead } = useWorkspaces(WORKSPACES);
  const [workspaceId, setWorkspaceId] = useState(WORKSPACES[0].id);
  const [openIds, setOpenIds] = useState<Record<string, string>>(() => Object.fromEntries(WORKSPACES.map((w) => [w.id, w.projects[0].id])));
  const openItem = (workspaceId: string, id: string) => {
    setOpenIds((all) => ({ ...all, [workspaceId]: id }));
    markRead(workspaceId, id);
  };
  // The preview stands the sidebar alone in a 704px tall frame.
  return (
    <div style={{ display: "flex", height: 704, maxWidth: "100%" }}>
      <WorkspaceSidebar
        workspaces={workspaces}
        user={WORKSPACE_USER}
        workspaceId={workspaceId}
        onWorkspaceIdChange={(id, workspace) => {
          report("onWorkspaceIdChange", id, workspace);
          setWorkspaceId(id);
        }}
        activeId={openIds[workspaceId]}
        onActiveIdChange={(id, item, workspace) => {
          report("onActiveIdChange", id, item, workspace);
          openItem(workspace.id, id);
        }}
        onPresenceChange={(presence) => report("onPresenceChange", presence)}
        onFavoritesReorder={onFavoritesReorder}
        onProjectCreate={(project) => {
          report("onProjectCreate", project);
          openItem(project.workspaceId, createProject(project));
        }}
        onCollapsedChange={(collapsed) => report("onCollapsedChange", collapsed)}
      />
    </div>
  );
}

// ---------- Inbox ----------

/** The app's side of the inbox variant: it owns the messages, applies every change, and files saved drafts. */
export function useMailbox(initial: InboxMessage[], author: SidebarPerson) {
  const [messages, setMessages] = useState(initial);
  const handlers: Pick<InboxSidebarProps, "onActiveIdChange" | "onMessageChange" | "onSend" | "onSaveDraft" | "onCollapsedChange"> = {
    onActiveIdChange: (id) => report("onActiveIdChange", id),
    onMessageChange: (message, changes) => {
      report("onMessageChange", message, changes);
      setMessages((all) => all.map((m) => (m.id === message.id ? { ...m, ...changes } : m)));
    },
    onSend: (draft) => report("onSend", draft),
    onSaveDraft: (draft: InboxDraft) => {
      report("onSaveDraft", draft);
      setMessages((all) => [
        ...all,
        {
          id: `d${Date.now()}`,
          from: { name: author.name, avatar: author.avatar },
          folder: "drafts",
          time: "Now",
          subject: draft.subject || "(No subject)",
          preview: draft.body,
        },
      ]);
    },
    onCollapsedChange: (collapsed) => report("onCollapsedChange", collapsed),
  };
  return { messages, handlers };
}

function InboxPreview() {
  const { messages, handlers } = useMailbox(INBOX_MESSAGES, INBOX_USER);
  return <InboxSidebar messages={messages} labels={INBOX_LABELS} user={INBOX_USER} emptyStates={INBOX_EMPTY_STATES} {...handlers} />;
}

// ---------- Docs ----------

/** The app owns the open page and the version; the docs report every change. */
function DocsPreview() {
  const [activeId, setActiveId] = useState(DOCS.defaultActiveId);
  const [version, setVersion] = useState(DOCS.versions[0]);
  return (
    <DocsSidebar
      {...DOCS}
      activeId={activeId}
      onActiveIdChange={(id, page) => {
        report("onActiveIdChange", id, page.title);
        setActiveId(id);
      }}
      version={version}
      onVersionChange={(v) => {
        report("onVersionChange", v);
        setVersion(v);
      }}
      onCollapsedChange={(collapsed) => report("onCollapsedChange", collapsed)}
    />
  );
}

/** Each variant as the docs preview frames it. */
const VARIANTS: Record<VariantId, () => JSX.Element> = {
  "sidebar-rail": RailPreview,
  "workspace-sidebar": WorkspacePreview,
  "inbox-sidebar": InboxPreview,
  "docs-sidebar": DocsPreview,
};

function readVariant(): VariantId {
  const v = new URLSearchParams(location.search).get("variant");
  return SIDEBAR_VARIANTS.some((x) => x.id === v) ? (v as VariantId) : "sidebar-rail";
}

/** The docs page shows one variant at a time behind a segmented switch; the preview is 864px at its widest. */
export function SidebarDemo() {
  const [variant, setVariant] = useState<VariantId>(readVariant);
  useEffect(() => {
    const url = new URL(location.href);
    url.searchParams.set("variant", variant);
    history.replaceState(null, "", url);
  }, [variant]);
  const Variant = VARIANTS[variant];
  return (
    <div style={{ display: "grid", gap: 16, width: "min(864px, 100%)" }}>
      <div className="periods" role="group" aria-label="Variant" style={{ justifySelf: "start" }}>
        {SIDEBAR_VARIANTS.map((v) => (
          <button key={v.id} type="button" className="period" aria-pressed={variant === v.id} onClick={() => setVariant(v.id)}>
            {v.label}
          </button>
        ))}
      </div>
      <div data-variant-layer={variant}>
        <Variant key={variant} />
      </div>
    </div>
  );
}
