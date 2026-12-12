import { useState } from "react";
import { addDays } from "./components/pui/calendar/calendar";
import { Combobox } from "./components/pui/combobox/combobox";
import { DateRangePicker, useToday, type DateRange } from "./components/pui/date-range-picker/date-range-picker";
import { Pagination } from "./components/pui/pagination/pagination";
import { DataTable, type DataTableColumn, type SortState } from "./components/pui/sortable-data-table/sortable-data-table";
import s from "./theme-studio.module.css";

const regions = [
  { value: "jkt", label: "Jakarta", weight: 5 },
  { value: "sin", label: "Singapore", weight: 7 },
  { value: "tyo", label: "Tokyo", weight: 3 },
];
type Usage = { id: number; requests: number; transfer: number };
const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
const number = new Intl.NumberFormat("en-US");
const pageSize = 4;
const columns: DataTableColumn<Usage>[] = [
  { key: "id", header: "Day", cell: (row) => day.format(row.id), sortable: true, firstSort: "desc" },
  { key: "requests", header: "Requests", cell: (row) => number.format(row.requests), numeric: true, sortable: true, firstSort: "desc" },
  { key: "transfer", header: "GB", cell: (row) => row.transfer.toFixed(1), numeric: true, sortable: true, firstSort: "desc" },
];

// Sample traffic is deterministic for each local day. Sort the whole report before slicing a page.
function report(range: DateRange, region: string, sort: SortState) {
  const rows: Usage[] = [];
  const weight = regions.filter((item) => !region || item.value === region).reduce((sum, item) => sum + item.weight, 0);
  for (let date = range.start; date <= range.end; date = addDays(date, 1)) {
    const seed = date.getDate() * 13 + date.getMonth() * 7;
    rows.push({ id: +date, requests: (270 + seed * 17 % 800) * weight, transfer: (75 + seed * 11 % 200) * weight / 100 });
  }
  const key = sort.key as keyof Usage;
  return rows.sort((a, b) => (a[key] - b[key]) * (sort.direction === "asc" ? 1 : -1));
}

export function UsagePreview() {
  const today = useToday();
  const [region, setRegion] = useState("");
  const [range, setRange] = useState<DateRange>();
  const [sort, setSort] = useState<SortState>({ key: "id", direction: "desc" });
  const [page, setPage] = useState(1);
  if (!today) return null;
  const period = range ?? { start: addDays(today, -6), end: today };
  const rows = report(period, region, sort);
  const start = (page - 1) * pageSize;
  return (
    <section className={s.usage} aria-label="Usage report">
      <h2>API usage</h2>
      <div className={s.filters}>
        <Combobox label="Region" hideLabel size="sm" placeholder="All regions" options={regions} value={region}
          onValueChange={(next) => { setRegion(next); setPage(1); }} />
        <DateRangePicker label="Usage period" size="sm" minDate={addDays(today, -365)} maxDate={today}
          value={period} onChange={(next) => { setRange(next); setPage(1); }} />
      </div>
      <DataTable aria-label="Daily traffic" columns={columns} rows={rows.slice(start, start + pageSize)}
        sort={sort} onSortChange={(next) => { setSort(next); setPage(1); }} />
      <div className={s.pages}>
        <span role="status">{start + 1}–{Math.min(start + pageSize, rows.length)} of {rows.length} days</span>
        <Pagination label="Report pages" page={page} pageCount={Math.ceil(rows.length / pageSize)} onPageChange={setPage} />
      </div>
    </section>
  );
}
