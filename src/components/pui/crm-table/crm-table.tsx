import { useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Menu } from "@base-ui/react/menu";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  EllipsisVertical,
  Eye,
  ListFilter,
  Minus,
  Plus,
  RefreshCw,
  Upload,
} from "lucide-react";
import {
  activeFilterCount,
  facetValues,
  formatCurrency,
  formatDate,
  initials,
  isFilterable,
  nextSort,
  priorityLabel,
  visibleRows,
  type CrmColumn,
  type CrmFilter,
  type CrmPriority,
  type CrmSort,
  type CrmTone,
} from "./crm-table-model";
import s from "./crm-table.module.css";

export type {
  CrmColumn,
  CrmCompany,
  CrmDate,
  CrmFilter,
  CrmPriority,
  CrmSort,
  CrmSortDirection,
  CrmStatus,
  CrmTone,
} from "./crm-table-model";

/** Someone else's cursor: a tinted outline on each of their cells, with their name above the topmost one. */
export interface CrmCollaborator {
  name: string;
  tone: CrmTone;
  cells: readonly { rowId: string; columnId: string }[];
}

/** Toolbar buttons whose work belongs to the app. Selection, filter and sort run inside the table. */
export type CrmTableAction = "update" | "add" | "import-export" | "toggle-visibility" | "more";

export interface CrmTableProps<Row extends { id: string }> {
  rows: readonly Row[];
  columns: readonly CrmColumn<Row>[];
  /** Describes the table to screen readers. */
  caption: string;
  defaultSelectedIds?: readonly string[];
  /** Rows it returns true for get a blue dot before the checkbox, as in an inbox. */
  unread?: (row: Row) => boolean;
  collaborators?: readonly CrmCollaborator[];
  /** Selected row ids, in row order. */
  onSelectionChange?: (ids: string[]) => void;
  onSortChange?: (sort: CrmSort | null) => void;
  onFilterChange?: (filter: CrmFilter) => void;
  onAction?: (action: CrmTableAction, selectedIds: string[]) => void;
}

type CheckState = boolean | "mixed";

/** A dense CRM table with its toolbar: row selection, facet filters and column sort, all kept inside. */
export function CrmTable<Row extends { id: string }>({
  rows,
  columns,
  caption,
  defaultSelectedIds,
  unread,
  collaborators,
  onSelectionChange,
  onSortChange,
  onFilterChange,
  onAction,
}: CrmTableProps<Row>) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set(defaultSelectedIds));
  const [sort, setSort] = useState<CrmSort | null>(null);
  const [filter, setFilter] = useState<CrmFilter>({});
  // The last row toggled by hand; shift-click selects the range from it.
  const anchor = useRef<string | null>(null);

  const shown = useMemo(() => visibleRows(rows, columns, filter, sort), [rows, columns, filter, sort]);
  const selectedIds = rows.filter((row) => selected.has(row.id)).map((row) => row.id);
  const shownSelected = shown.filter((row) => selected.has(row.id)).length;
  const allState: CheckState =
    shownSelected === 0 ? false : shownSelected === shown.length ? true : "mixed";

  const cursors = useMemo(() => cursorCells(collaborators, shown), [collaborators, shown]);
  // Checkboxes are named after the first text column, the row's name in a CRM table.
  const nameColumn = columns.find((column) => column.kind === "text");
  const rowLabel = (row: Row) => (nameColumn?.kind === "text" ? nameColumn.value(row) : row.id);

  function commitSelection(next: ReadonlySet<string>) {
    setSelected(next);
    onSelectionChange?.(rows.filter((row) => next.has(row.id)).map((row) => row.id));
  }

  function toggleRow(row: Row, event: MouseEvent) {
    const on = !selected.has(row.id);
    const next = new Set(selected);
    const from = anchor.current === null ? -1 : shown.findIndex((r) => r.id === anchor.current);
    const to = shown.indexOf(row);
    const range = event.shiftKey && from !== -1 ? shown.slice(Math.min(from, to), Math.max(from, to) + 1) : [row];
    for (const r of range) {
      if (on) next.add(r.id);
      else next.delete(r.id);
    }
    anchor.current = row.id;
    commitSelection(next);
  }

  function toggleAll() {
    const next = new Set(selected);
    for (const row of shown) {
      if (allState === true) next.delete(row.id);
      else next.add(row.id);
    }
    commitSelection(next);
  }

  function changeSort(next: CrmSort | null) {
    setSort(next);
    onSortChange?.(next);
  }

  function changeFilter(next: CrmFilter) {
    setFilter(next);
    onFilterChange?.(next);
  }

  return (
    <div className={`${s.tokens} ${s.root}`}>
      <div className={s.toolbar}>
        <div className={s.group}>
          <span className={s.selection} aria-live="polite" aria-atomic="true">
            <Box state={selectedIds.length > 0} />
            {selectedIds.length} Selected
          </span>
          <button type="button" className={s.button} onClick={() => onAction?.("update", selectedIds)}>
            <RefreshCw aria-hidden="true" />
            Update
          </button>
          <FilterMenu rows={rows} columns={columns} filter={filter} onChange={changeFilter} />
          <SortMenu columns={columns} sort={sort} onChange={changeSort} />
          <span className={s.result} aria-live="polite">
            {shown.length} Result
          </span>
        </div>
        <div className={`${s.group} ${s.end}`}>
          <button type="button" className={`${s.button} ${s.primary}`} onClick={() => onAction?.("add", selectedIds)}>
            <Plus aria-hidden="true" />
            Add new
          </button>
          <button type="button" className={s.button} onClick={() => onAction?.("import-export", selectedIds)}>
            <Upload aria-hidden="true" />
            Import / Export
          </button>
          <button
            type="button"
            className={`${s.button} ${s.icon}`}
            aria-label="Toggle visibility"
            onClick={() => onAction?.("toggle-visibility", selectedIds)}
          >
            <Eye aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${s.button} ${s.icon}`}
            aria-label="More actions"
            onClick={() => onAction?.("more", selectedIds)}
          >
            <EllipsisVertical aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={s.scroller}>
        <table className={s.table}>
          <caption className={s.srOnly}>{caption}</caption>
          <thead>
            <tr>
              <th scope="col" className={s.selectColumn}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={allState}
                  aria-label="Select all rows"
                  className={s.box}
                  data-state={boxState(allState)}
                  disabled={shown.length === 0}
                  onClick={toggleAll}
                >
                  <BoxGlyph state={allState} />
                </button>
              </th>
              {columns.map((column) => {
                const direction = sort?.columnId === column.id ? sort.direction : null;
                const SortIcon = direction === "asc" ? ChevronUp : direction === "desc" ? ChevronDown : ChevronsUpDown;
                return (
                  <th
                    key={column.id}
                    scope="col"
                    style={{ width: column.width, minWidth: column.minWidth }}
                    aria-sort={direction === "asc" ? "ascending" : direction === "desc" ? "descending" : undefined}
                  >
                    <button
                      type="button"
                      className={s.sortButton}
                      data-sorted={direction ?? undefined}
                      onClick={() => changeSort(nextSort(sort, column.id))}
                    >
                      {column.header}
                      <SortIcon aria-hidden="true" />
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => {
              const checked = selected.has(row.id);
              return (
                <tr key={row.id}>
                  <td>
                    <span className={s.select}>
                      <span className={s.dot} data-unread={unread?.(row) || undefined} aria-hidden="true" />
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        aria-label={`Select ${rowLabel(row)}`}
                        className={s.box}
                        data-state={boxState(checked)}
                        onClick={(event) => toggleRow(row, event)}
                      >
                        <BoxGlyph state={checked} />
                      </button>
                    </span>
                  </td>
                  {columns.map((column) => (
                    <Cell key={column.id} column={column} row={row} cursor={cursors.get(`${row.id}\u0000${column.id}`)} />
                  ))}
                </tr>
              );
            })}
            {shown.length === 0 && (
              <tr>
                <td className={s.empty} colSpan={columns.length + 1}>
                  No rows match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

type Cursor = { name: string; tone: CrmTone; labelled: boolean };

/** Each collaborator's cells among the shown rows; the topmost one carries the name tag. */
function cursorCells<Row extends { id: string }>(collaborators: readonly CrmCollaborator[] | undefined, shown: readonly Row[]) {
  const cells = new Map<string, Cursor>();
  const order = new Map(shown.map((row, index) => [row.id, index]));
  for (const { name, tone, cells: own } of collaborators ?? []) {
    const visible = own.filter((cell) => order.has(cell.rowId)).sort((a, b) => order.get(a.rowId)! - order.get(b.rowId)!);
    visible.forEach((cell, index) => cells.set(`${cell.rowId}\u0000${cell.columnId}`, { name, tone, labelled: index === 0 }));
  }
  return cells;
}

const CELL_CLASS: Record<CrmColumn<unknown>["kind"], string | undefined> = {
  priority: undefined,
  status: undefined,
  text: s.text,
  company: s.text,
  currency: s.text,
  date: `${s.text} ${s.muted}`,
  person: s.text,
};

function Cell<Row>({ column, row, cursor }: { column: CrmColumn<Row>; row: Row; cursor?: Cursor }) {
  const soft = column.kind === "text" && column.soft;
  const className = [CELL_CLASS[column.kind], soft && s.soft].filter(Boolean).join(" ") || undefined;
  const content = cellContent(column, row);
  return (
    <td className={className}>
      {cursor ? (
        <>
          <span className={s.cursor} data-tone={cursor.tone} aria-hidden="true" />
          <span className={s.cursorContent}>{content}</span>
          {cursor.labelled && (
            <span className={s.cursorName} data-tone={cursor.tone}>
              {cursor.name}
            </span>
          )}
        </>
      ) : (
        content
      )}
    </td>
  );
}

function cellContent<Row>(column: CrmColumn<Row>, row: Row): ReactNode {
  switch (column.kind) {
    case "priority":
      return <Priority value={column.value(row)} />;
    case "text":
      return column.value(row);
    case "company": {
      const company = column.value(row);
      return (
        <span className={s.inline}>
          <span className={s.logo} data-tone={company.tone}>
            {company.icon}
          </span>
          <span>{company.name}</span>
        </span>
      );
    }
    case "currency":
      return formatCurrency(column.value(row));
    case "status": {
      const status = column.value(row);
      return (
        <span className={s.status} data-tone={status.tone}>
          {status.label}
        </span>
      );
    }
    case "date":
      return formatDate(column.value(row));
    case "person": {
      const name = column.value(row);
      return (
        <span className={s.inline}>
          <span className={s.avatar} aria-hidden="true">
            {initials(name)}
          </span>
          {name}
        </span>
      );
    }
  }
}

function Priority({ value }: { value: CrmPriority }) {
  if (value === "high") {
    return (
      <span role="img" aria-label={priorityLabel(value)} className={s.urgent}>
        !
      </span>
    );
  }
  return (
    <span role="img" aria-label={priorityLabel(value)} className={s.bars}>
      {[1, 2, 3, 4].map((level) => (
        <span key={level} className={s.bar} data-on={level <= value || undefined} />
      ))}
    </span>
  );
}

function boxState(state: CheckState) {
  return state === "mixed" ? "mixed" : state ? "checked" : "unchecked";
}

function BoxGlyph({ state }: { state: CheckState }) {
  if (state === "mixed") return <Minus aria-hidden="true" />;
  return state ? <Check aria-hidden="true" /> : null;
}

/** The checkbox look without the control, for the selection chip and menu items. */
function Box({ state }: { state: CheckState }) {
  return (
    <span className={s.box} data-state={boxState(state)} aria-hidden="true">
      <BoxGlyph state={state} />
    </span>
  );
}

function MenuPopup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Menu.Portal>
      <Menu.Positioner className={s.positioner} side="bottom" align="start" sideOffset={4} collisionPadding={8}>
        <Menu.Popup className={`${s.tokens} ${s.menu}`} aria-label={label}>
          {children}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  );
}

function FilterMenu<Row>({
  rows,
  columns,
  filter,
  onChange,
}: {
  rows: readonly Row[];
  columns: readonly CrmColumn<Row>[];
  filter: CrmFilter;
  onChange: (filter: CrmFilter) => void;
}) {
  const facets = columns.filter(isFilterable);
  const active = activeFilterCount(filter);

  function toggle(columnId: string, key: string, on: boolean) {
    const keys = (filter[columnId] ?? []).filter((k) => k !== key);
    onChange({ ...filter, [columnId]: on ? [...keys, key] : keys });
  }

  return (
    <Menu.Root>
      <Menu.Trigger className={s.button} aria-label={active > 0 ? `Filter, ${active} active` : "Filter"}>
        <ListFilter aria-hidden="true" />
        Filter
        {active > 0 && <span className={s.badge}>{active}</span>}
      </Menu.Trigger>
      <MenuPopup label="Filter rows">
        {facets.map((column, index) => (
          <Menu.Group key={column.id}>
            {index > 0 && <Menu.Separator className={s.separator} />}
            <Menu.GroupLabel className={s.menuLabel}>{column.header}</Menu.GroupLabel>
            {facetValues(column, rows).map((value) => {
              const checked = filter[column.id]?.includes(value.key) ?? false;
              return (
                <Menu.CheckboxItem
                  key={value.key}
                  className={s.menuItem}
                  aria-label={`${value.label}, ${value.count} ${value.count === 1 ? "row" : "rows"}`}
                  checked={checked}
                  onCheckedChange={(on) => toggle(column.id, value.key, on)}
                >
                  <Box state={checked} />
                  <span className={s.menuText}>{value.label}</span>
                  <span className={s.menuCount}>{value.count}</span>
                </Menu.CheckboxItem>
              );
            })}
          </Menu.Group>
        ))}
        {active > 0 && (
          <>
            <Menu.Separator className={s.separator} />
            <Menu.Item className={s.menuItem} onClick={() => onChange({})}>
              Clear filters
            </Menu.Item>
          </>
        )}
      </MenuPopup>
    </Menu.Root>
  );
}

function SortMenu<Row>({
  columns,
  sort,
  onChange,
}: {
  columns: readonly CrmColumn<Row>[];
  sort: CrmSort | null;
  onChange: (sort: CrmSort | null) => void;
}) {
  return (
    <Menu.Root>
      <Menu.Trigger className={s.button} aria-label={sort ? "Sort, 1 active" : "Sort"}>
        <ArrowUpDown aria-hidden="true" />
        Sort
        {sort && <span className={s.badge}>1</span>}
      </Menu.Trigger>
      <MenuPopup label="Sort rows">
        <Menu.Group>
          <Menu.GroupLabel className={s.menuLabel}>Sort by</Menu.GroupLabel>
          <Menu.RadioGroup
            value={sort?.columnId ?? null}
            onValueChange={(columnId: string) => onChange({ columnId, direction: sort?.direction ?? "asc" })}
          >
            {columns.map((column) => (
              <Menu.RadioItem key={column.id} value={column.id} className={s.menuItem}>
                <span className={s.indicator}>
                  <Menu.RadioItemIndicator render={<Check aria-hidden="true" />} />
                </span>
                <span className={s.menuText}>{column.header}</span>
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Group>
        <Menu.Separator className={s.separator} />
        <Menu.Group>
          <Menu.GroupLabel className={s.menuLabel}>Order</Menu.GroupLabel>
          <Menu.RadioGroup
            value={sort?.direction ?? null}
            onValueChange={(direction: CrmSort["direction"]) => sort && onChange({ ...sort, direction })}
          >
            {(["asc", "desc"] as const).map((direction) => {
              const Icon = direction === "asc" ? ArrowUp : ArrowDown;
              return (
                <Menu.RadioItem key={direction} value={direction} disabled={!sort} className={s.menuItem}>
                  <span className={s.indicator}>
                    <Menu.RadioItemIndicator render={<Check aria-hidden="true" />} />
                  </span>
                  <span className={s.menuText}>{direction === "asc" ? "Ascending" : "Descending"}</span>
                  <Icon className={s.menuIcon} aria-hidden="true" />
                </Menu.RadioItem>
              );
            })}
          </Menu.RadioGroup>
        </Menu.Group>
        {sort && (
          <>
            <Menu.Separator className={s.separator} />
            <Menu.Item className={s.menuItem} onClick={() => onChange(null)}>
              Clear sort
            </Menu.Item>
          </>
        )}
      </MenuPopup>
    </Menu.Root>
  );
}
