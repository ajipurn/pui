import { useState, type ReactNode } from "react";
import { DocsSidebar, InboxSidebar, SidebarRail, WorkspaceSidebar } from "@/components/pui/blocks/sidebar/sidebar";
import {
  DOCS_SMALL,
  INBOX_EXAMPLE_LABELS,
  INBOX_EXAMPLE_MESSAGES,
  INBOX_EXAMPLE_USER,
  RAIL_SMALL,
  WORKSPACE_EXAMPLE_USER,
  WORKSPACE_EXAMPLES,
} from "./data/sidebar";
import { useMailbox, useWorkspaces } from "./sidebar-demo";
import { report } from "./sidebar-report";
import styles from "./sidebar-demo.module.css";

/** A clinic's front desk, narrow enough to start on the icon rail, with a user who has no photo and one very long item. */
function RailExample() {
  const [activeId, setActiveId] = useState("follow-ups");
  return (
    <div style={{ width: "min(640px, 100%)" }}>
      <SidebarRail
        {...RAIL_SMALL}
        activeId={activeId}
        onActiveIdChange={(id) => {
          report("onActiveIdChange", id);
          setActiveId(id);
        }}
        people={[RAIL_SMALL.user]}
        morePeople={3}
      >
        <p className={styles.note}>The app renders its own page here.</p>
      </SidebarRail>
    </div>
  );
}

/** A very long workspace, project and user name, a nearly full storage meter, and an empty workspace with no meter. */
function WorkspaceExample() {
  const { workspaces, onFavoritesReorder, createProject, markRead } = useWorkspaces(WORKSPACE_EXAMPLES);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, height: 480, width: "min(560px, 100%)" }}>
      {[WORKSPACE_EXAMPLES[0].id, WORKSPACE_EXAMPLES[1].id].map((id) => (
        <WorkspaceSidebar
          key={id}
          workspaces={workspaces}
          user={WORKSPACE_EXAMPLE_USER}
          defaultWorkspaceId={id}
          onWorkspaceIdChange={(next, workspace) => report("onWorkspaceIdChange", next, workspace)}
          onActiveIdChange={(next, item, workspace) => {
            report("onActiveIdChange", next, item, workspace);
            markRead(workspace.id, next);
          }}
          defaultPresence="away"
          onPresenceChange={(presence) => report("onPresenceChange", presence)}
          onFavoritesReorder={onFavoritesReorder}
          onProjectCreate={(project) => {
            report("onProjectCreate", project);
            createProject(project);
          }}
          onCollapsedChange={(collapsed) => report("onCollapsedChange", collapsed)}
        />
      ))}
    </div>
  );
}

/** A support desk: two labels, no photos, a very long sender and subject; Trash and Spam show their empty states. */
function InboxExample() {
  const { messages, handlers } = useMailbox(INBOX_EXAMPLE_MESSAGES, INBOX_EXAMPLE_USER);
  return (
    <div style={{ width: "min(760px, 100%)" }}>
      <InboxSidebar
        messages={messages}
        labels={INBOX_EXAMPLE_LABELS}
        user={INBOX_EXAMPLE_USER}
        emptyStates={{ trash: { title: "Trash is empty" }, spam: { title: "No spam", body: "Nothing was filtered this week." } }}
        {...handlers}
      />
    </div>
  );
}

/** A small handbook with one version and no copy link; one page title runs very long. */
function DocsExample() {
  return (
    <div style={{ width: "min(640px, 100%)" }}>
      <DocsSidebar
        {...DOCS_SMALL}
        defaultActiveId="expenses"
        onActiveIdChange={(id, page) => report("onActiveIdChange", id, page.title)}
        onCollapsedChange={(collapsed) => report("onCollapsedChange", collapsed)}
      />
    </div>
  );
}

function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ display: "grid", gap: 8 }}>
      <h3 style={{ margin: 0, fontSize: "var(--pui-text-sm)", fontWeight: 500 }}>{title}</h3>
      {children}
    </section>
  );
}

/** Each variant again with a second, smaller data set. */
export function Examples() {
  return (
    <div style={{ display: "grid", gap: 32, width: "min(864px, 100%)" }}>
      <Example title="App rail">
        <RailExample />
      </Example>
      <Example title="Workspace">
        <WorkspaceExample />
      </Example>
      <Example title="Inbox">
        <InboxExample />
      </Example>
      <Example title="Docs">
        <DocsExample />
      </Example>
    </div>
  );
}
