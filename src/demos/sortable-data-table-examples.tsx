import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Badge, type BadgeTone } from "@/components/pui/badge/badge";
import { Button } from "@/components/pui/button/button";
import { SegmentedControl } from "@/components/pui/segmented-control/segmented-control";
import { DataTable, type DataTableColumn, type SortState } from "@/components/pui/sortable-data-table/sortable-data-table";

type Project = { id: string; name: string; owner: string; status: string; due: string; score: number | null };

const projects: Project[] = [
  { id: "aurora", name: "Aurora redesign", owner: "Emma Collins", status: "In review", due: "2026-10-02", score: 92 },
  { id: "billing", name: "Billing migration", owner: "Noah Williams", status: "On track", due: "2026-10-14", score: 86 },
  { id: "cinder", name: "Cinder analytics", owner: "Inez Park", status: "At risk", due: "2026-09-28", score: 64 },
  { id: "docs", name: "Docs refresh", owner: "Marcus Johnson", status: "Done", due: "2026-09-18", score: 97 },
  { id: "mobile", name: "Mobile onboarding", owner: "Ari Singh", status: "On track", due: "2026-11-06", score: 78 },
  { id: "pricing", name: "Pricing page", owner: "Lena Fischer", status: "In review", due: "2026-10-21", score: null },
  { id: "search", name: "Search v2", owner: "Omar Haddad", status: "At risk", due: "2026-12-01", score: 58 },
];

const statusTone: Record<string, BadgeTone> = { "On track": "success", "In review": "info", "At risk": "warning", Done: "neutral" };
const dueDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const status = (project: Project) => (
  <Badge tone={statusTone[project.status] ?? "neutral"} size="sm">
    {project.status}
  </Badge>
);
const due = (project: Project) => dueDate.format(new Date(`${project.due}T00:00:00Z`));

/** Sorted here: each header sorts by its column's value. */
const localColumns: DataTableColumn<Project>[] = [
  { key: "name", header: "Project", cell: (p) => p.name, sortValue: (p) => p.name },
  { key: "owner", header: "Owner", cell: (p) => p.owner, sortValue: (p) => p.owner },
  { key: "status", header: "Status", cell: status, sortValue: (p) => p.status },
  { key: "due", header: "Due", cell: due, sortValue: (p) => p.due },
  { key: "score", header: "Score", numeric: true, firstSort: "desc", cell: (p) => p.score ?? "–", sortValue: (p) => p.score },
];

/** Sorted by the "server": the headers only report the sort. */
const serverColumns: DataTableColumn<Project>[] = localColumns.map(({ sortValue, ...column }) =>
  sortValue ? { ...column, sortable: true } : column,
);

/** Stands in for an API that sorts and answers after a moment. */
function fetchProjects(sort: SortState): Promise<Project[]> {
  const sign = sort.direction === "asc" ? 1 : -1;
  const value = (p: Project) => p[sort.key as keyof Project] ?? "";
  const sorted = [...projects].sort((a, b) => sign * String(value(a)).localeCompare(String(value(b)), "en", { numeric: true }));
  return new Promise((resolve) => setTimeout(() => resolve(sorted), 700));
}

const text: CSSProperties = { margin: 0, color: "var(--pui-text-muted)", fontSize: "var(--pui-text-sm)" };

function Example({ title, note, controls, children }: { title: string; note: string; controls?: ReactNode; children: ReactNode }) {
  return (
    <section style={{ display: "grid", gap: 12, minWidth: 0 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "end", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "grid", gap: 4, minWidth: 0, flex: "1 1 320px" }}>
          <h3 style={{ margin: 0, color: "var(--pui-foreground)", fontSize: "var(--pui-text-base)", fontWeight: 500 }}>{title}</h3>
          <p style={text}>{note}</p>
        </div>
        {controls}
      </div>
      {children}
    </section>
  );
}

function SelectionExample() {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [opened, setOpened] = useState<string | null>(null);
  return (
    <Example
      title="Selection and row action"
      note="A click or Enter opens a row until a box is ticked; then clicks tick. Shift-click or Shift+↑/↓ for a range, ⌘A for all, Escape to clear. Done projects can't be ticked."
    >
      <DataTable
        aria-label="Projects"
        columns={localColumns}
        rows={projects}
        rowLabel={(p) => p.name}
        selectedKeys={selected}
        onSelectionChange={setSelected}
        canSelect={(p) => p.status !== "Done"}
        onRowAction={(p) => setOpened(p.name)}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 32 }}>
        <p style={text} role="status">
          {selected.size ? `${selected.size} selected` : opened ? `Opened ${opened}` : "Nothing opened yet"}
        </p>
        {selected.size ? (
          <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>
            Clear
          </Button>
        ) : null}
      </div>
    </Example>
  );
}

function ServerSortExample() {
  const [sort, setSort] = useState<SortState>({ key: "due", direction: "asc" });
  // The last answer and the sort it was for: loading until it answers the sort asked for.
  const [answer, setAnswer] = useState<{ sort: SortState; rows: Project[] } | null>(null);
  useEffect(() => {
    let live = true;
    void fetchProjects(sort).then((rows) => {
      if (live) setAnswer({ sort, rows });
    });
    return () => {
      live = false;
    };
  }, [sort]);
  return (
    <Example
      title="Server sort and loading"
      note="Sortable columns leave the order to the caller. Skeleton rows hold the place until the first answer; after that the old rows dim while the next order loads."
    >
      <DataTable
        aria-label="Projects sorted by the server"
        columns={serverColumns}
        rows={answer?.rows}
        loading={answer?.sort !== sort}
        sort={sort}
        onSortChange={setSort}
      />
    </Example>
  );
}

const states = [
  { value: "rows", label: "Rows" },
  { value: "loading", label: "Loading" },
  { value: "empty", label: "Empty" },
];

function StatesExample() {
  const [state, setState] = useState("empty");
  return (
    <Example
      title="Empty and loading"
      note="With no rows and nothing loading, the table is just its empty slot."
      controls={<SegmentedControl label="Table state" options={states} value={state} onValueChange={setState} size="sm" />}
    >
      <DataTable
        aria-label="New projects"
        columns={localColumns}
        rows={state === "rows" ? projects.slice(0, 3) : state === "empty" ? [] : undefined}
        loading={state === "loading"}
        skeletonRows={3}
        empty={
          <div
            style={{
              display: "grid",
              justifyItems: "center",
              gap: 12,
              padding: "32px 16px",
              border: "1px dashed var(--pui-border-strong)",
              borderRadius: "var(--pui-radius-control)",
              textAlign: "center",
            }}
          >
            <div style={{ display: "grid", gap: 4 }}>
              <p style={{ margin: 0, color: "var(--pui-foreground)", fontWeight: 500 }}>No projects yet</p>
              <p style={text}>Projects you create show up here with their owner, status and score.</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setState("rows")}>
              New project
            </Button>
          </div>
        }
      />
    </Example>
  );
}

const budget = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const teams: Record<string, string> = { aurora: "Design", billing: "Payments", cinder: "Data", docs: "Docs", mobile: "Growth", pricing: "Growth", search: "Platform" };

/** A wide table: the project column stays put while the rest scrolls, and every column's width can change. */
const wideColumns: DataTableColumn<Project>[] = [
  { key: "name", header: "Project", pinned: true, width: 180, minWidth: 120, cell: (p) => p.name, sortValue: (p) => p.name },
  { key: "owner", header: "Owner", cell: (p) => p.owner, sortValue: (p) => p.owner },
  { key: "team", header: "Team", cell: (p) => teams[p.id] ?? "–" },
  { key: "status", header: "Status", cell: status, sortValue: (p) => p.status },
  { key: "due", header: "Due", cell: due, sortValue: (p) => p.due },
  { key: "budget", header: "Budget", numeric: true, cell: (p) => budget.format((p.score ?? 40) * 1250), sortValue: (p) => p.score },
  { key: "score", header: "Score", numeric: true, firstSort: "desc", cell: (p) => p.score ?? "–", sortValue: (p) => p.score },
];

function ResizeExample() {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [widths, setWidths] = useState<Record<string, number>>({});
  const changed = Object.keys(widths).length > 0;
  return (
    <Example
      title="Pinned and resizable columns"
      note="Project stays put while the table scrolls sideways. Drag a header's edge, or press Alt+←/→ on a header, to change a width; double-click the edge for its natural width. The app holds the widths."
      controls={<Button size="sm" variant="secondary" disabled={!changed} onClick={() => setWidths({})}>Reset widths</Button>}
    >
      <div style={{ maxWidth: 520, minWidth: 0 }}>
        <DataTable
          aria-label="Projects with budgets"
          columns={wideColumns}
          rows={projects}
          resizable
          columnWidths={widths}
          onColumnWidthsChange={setWidths}
          selectedKeys={selected}
          onSelectionChange={setSelected}
        />
      </div>
      <p style={text} data-testid="dt-widths">{changed ? `Widths: ${JSON.stringify(widths)}` : "Natural widths"}</p>
    </Example>
  );
}

/** pui's DataTable: the same look as the preview, as a grid for app lists. */
export function Examples() {
  return (
    <div
      style={{
        display: "grid",
        gap: 48,
        width: "min(760px, 100%)",
        minWidth: 0,
        padding: 8,
        color: "var(--pui-foreground)",
        fontSize: "var(--pui-text-md)",
        letterSpacing: "-0.15px",
        lineHeight: "var(--pui-leading-compact)",
      }}
    >
      <SelectionExample />
      <ResizeExample />
      <ServerSortExample />
      <StatesExample />
    </div>
  );
}
