import { Badge, type BadgeTone } from "@/components/pui/badge/badge";
import { SortableDataTable, type DataColumn } from "@/components/pui/sortable-data-table/sortable-data-table";
import styles from "./sortable-data-table-demo.module.css";

type Project = { name: string; owner: string; status: string; due: string; score: number };

const projects: Project[] = [
  { name: "Aurora redesign", owner: "Emma Collins", status: "In review", due: "2026-10-02", score: 92 },
  { name: "Billing migration", owner: "Noah Williams", status: "On track", due: "2026-10-14", score: 86 },
  { name: "Cinder analytics", owner: "Inez Park", status: "At risk", due: "2026-09-28", score: 64 },
  { name: "Docs refresh", owner: "Marcus Johnson", status: "Done", due: "2026-09-18", score: 97 },
  { name: "Mobile onboarding", owner: "Ari Singh", status: "On track", due: "2026-11-06", score: 78 },
];

const statusTone: Record<string, BadgeTone> = { "On track": "success", "In review": "info", "At risk": "warning", Done: "neutral" };
const dueDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

const columns: DataColumn<Project>[] = [
  { key: "name", label: "Project" },
  { key: "owner", label: "Owner" },
  { key: "status", label: "Status", render: (value) => <Badge tone={statusTone[String(value)] ?? "neutral"} size="sm">{String(value)}</Badge> },
  { key: "due", label: "Due", render: (value) => dueDate.format(new Date(`${String(value)}T00:00:00Z`)) },
  { key: "score", label: "Score", numeric: true },
];

/** The uiarc Sortable data table preview: five projects sorted by score, high first, with row selection. */
export function SortableDataTableDemo() {
  return (
    <div className={styles.canvas}>
      <SortableDataTable rows={projects} columns={columns} rowKey="name" caption="Project health" defaultSort={{ key: "score", direction: "desc" }} selectable itemName={{ one: "project", other: "projects" }} />
    </div>
  );
}
