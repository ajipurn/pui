"use client";

import { useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Menu } from "@base-ui/react/menu";
import {
  IconArrowDown, IconArrowsSort, IconArrowUp, IconCheck, IconDotsVertical, IconDownload, IconEye, IconEyeOff,
  IconFilter, IconRotate, IconUpload, IconX,
} from "@tabler/icons-react";
import type { BadgeColor } from "../badge/badge";
import { Button, IconButton, type ButtonVariant } from "../button/button";
import { Checkbox } from "../checkbox/checkbox";
import { usePuiPortalProps } from "../theme/theme";
import "../lib/pui-foundation.css";
import {
  activeFilterCount,
  cellText,
  facetValues,
  initialView,
  nextSort,
  toCsv,
  visibleRows,
  type TableColumn,
  type TableDensity,
  type TableFilter,
  type TableSort,
  type TableView,
} from "./table-model";
import s from "./table.module.css";

export type { TableColumn, TableDensity, TableFilter, TableSort, TableSortDirection } from "./table-model";
export { parseCsv } from "./table-model";

export interface TableActionItem<Row> {
  label: string;
  icon?: ReactNode;
  destructive?: boolean;
  onClick: (selected: Row[]) => void;
}

export interface TableAction<Row> {
  label: string;
  icon?: ReactNode;
  onClick?: (selected: Row[]) => void;
  /** A menu instead of a button; each item receives the selected rows. */
  items?: TableActionItem<Row>[];
  /** The primary `Button`. Otherwise secondary, or danger when `destructive`. */
  primary?: boolean;
  destructive?: boolean;
}

export interface TableProps<Row extends { id: string }> {
  rows: readonly Row[];
  columns: readonly TableColumn<Row>[];
  /** Names the table for screen readers. */
  caption: string;
  /** Controlled selection, as row ids. */
  selectedIds?: readonly string[];
  defaultSelectedIds?: readonly string[];
  /** Selected row ids, in row order. */
  onSelectionChange?: (ids: string[]) => void;
  defaultSort?: TableSort | null;
  onSortChange?: (sort: TableSort | null) => void;
  defaultFilter?: TableFilter;
  onFilterChange?: (filter: TableFilter) => void;
  /** Act on the selected rows; shown after the selection count and disabled while nothing is selected.
   *  In a narrow table they shrink to their icon, like Filter, Sort and Import / Export. */
  bulkActions?: TableAction<Row>[];
  /** Buttons at the toolbar's end, such as Add new. They keep their label at every width. */
  actions?: TableAction<Row>[];
  /** File name of the CSV export, without the extension. */
  exportName?: string;
  /** Adds "Import CSV…" to the data menu; the app parses the file. */
  onImport?: (file: File) => void;
  /** Shown when no row is visible. */
  emptyMessage?: ReactNode;
}

type CheckState = boolean | "mixed";

/** A dense data table with its toolbar: selection, bulk actions, filters, sort, CSV export and import, column visibility and density. */
export function Table<Row extends { id: string }>({
  rows,
  columns,
  caption,
  selectedIds,
  defaultSelectedIds,
  onSelectionChange,
  defaultSort,
  onSortChange,
  defaultFilter,
  onFilterChange,
  bulkActions,
  actions,
  exportName = "table",
  onImport,
  emptyMessage,
}: TableProps<Row>) {
  const [view, setView] = useState(() => initialView(columns, defaultSort, defaultFilter));
  const [ownSelectedIds, setOwnSelectedIds] = useState<readonly string[]>(defaultSelectedIds ?? []);
  const selectedList = selectedIds ?? ownSelectedIds;
  const selected = useMemo(() => new Set(selectedList), [selectedList]);
  // The last row toggled by hand; shift-click selects the range from it.
  const anchor = useRef<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const visibleColumns = columns.filter((column) => !view.hidden.has(column.id));
  const shown = useMemo(() => visibleRows(rows, columns, view.filter, view.sort), [rows, columns, view.filter, view.sort]);
  const selectedRows = rows.filter((row) => selected.has(row.id));
  const shownSelected = shown.filter((row) => selected.has(row.id)).length;
  const allState: CheckState = shownSelected === 0 ? false : shownSelected === shown.length ? true : "mixed";
  const activeFilters = activeFilterCount(view.filter);

  function changeView(patch: Partial<TableView>) {
    const next = { ...view, ...patch };
    setView(next);
    if (next.sort !== view.sort) onSortChange?.(next.sort);
    if (next.filter !== view.filter) onFilterChange?.(next.filter);
  }

  function commitSelection(next: ReadonlySet<string>) {
    const ids = rows.filter((row) => next.has(row.id)).map((row) => row.id);
    if (selectedIds === undefined) setOwnSelectedIds(ids);
    onSelectionChange?.(ids);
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

  function exportCsv(exported: readonly Row[]) {
    const url = URL.createObjectURL(new Blob([toCsv(visibleColumns, exported)], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${exportName}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url));
  }

  // Checkboxes are named after the row's first text value, its name in most tables.
  function rowLabel(row: Row) {
    const column = columns.find((c) => typeof c.value(row) === "string");
    return column ? cellText(column, row) : row.id;
  }

  return (
    <div className={s.root} data-density={view.density}>
      <div className={s.toolbar}>
        <div className={s.group}>
          <span className={s.selection} data-empty={selectedRows.length === 0 || undefined}>
            <span aria-live="polite" aria-atomic="true">
              {selectedRows.length} selected
            </span>
            {selectedRows.length > 0 && (
              <IconButton
                type="button"
                variant="ghost"
                size="xs"
                className={s.clear}
                aria-label="Clear selection"
                title="Clear selection"
                onClick={() => commitSelection(new Set())}
              >
                <IconX aria-hidden="true" />
              </IconButton>
            )}
          </span>
          {bulkActions?.map((action) => (
            <ActionControl key={action.label} action={action} selected={selectedRows} disabled={selectedRows.length === 0} collapsible />
          ))}
          {columns.some((column) => column.filterable) && (
            <FilterMenu rows={rows} columns={columns} filter={view.filter} onChange={(filter) => changeView({ filter })} />
          )}
          {visibleColumns.some((column) => column.sortable !== false) && (
            <SortMenu columns={visibleColumns} sort={view.sort} onChange={(sort) => changeView({ sort })} />
          )}
          <span className={s.result} aria-live="polite" aria-atomic="true">
            {shown.length} {shown.length === 1 ? "result" : "results"}
          </span>
        </div>
        <div className={`${s.group} ${s.end}`}>
          {actions?.map((action) => (
            <ActionControl key={action.label} action={action} selected={selectedRows} />
          ))}
          <Menu.Root>
            <Menu.Trigger render={<Button variant="secondary" size="sm" className={s.collapsible} title={onImport ? "Import / Export" : "Export"} />}>
              <ToolLabel icon={onImport ? <IconUpload aria-hidden="true" /> : <IconDownload aria-hidden="true" />} label={onImport ? "Import / Export" : "Export"} />
            </Menu.Trigger>
            <MenuPopup label="Import and export" align="end">
              <MenuItem icon={<IconDownload aria-hidden="true" />} onClick={() => exportCsv(shown)}>
                Export CSV
              </MenuItem>
              {selectedRows.length > 0 && (
                <MenuItem icon={<IconDownload aria-hidden="true" />} onClick={() => exportCsv(visibleRows(selectedRows, columns, {}, view.sort))}>
                  Export {selectedRows.length} selected
                </MenuItem>
              )}
              {onImport && (
                <>
                  <Menu.Separator className={s.separator} />
                  <MenuItem icon={<IconUpload aria-hidden="true" />} onClick={() => fileInput.current?.click()}>
                    Import CSV…
                  </MenuItem>
                </>
              )}
            </MenuPopup>
          </Menu.Root>
          <ColumnsMenu columns={columns} hidden={view.hidden} onChange={(hidden) => changeView({ hidden })} />
          <MoreMenu
            density={view.density}
            onDensityChange={(density) => changeView({ density })}
            onReset={() => changeView(initialView(columns, defaultSort, defaultFilter))}
          />
        </div>
        {onImport && (
          <input
            ref={fileInput}
            type="file"
            accept=".csv,text/csv"
            hidden
            onChange={(event) => {
              const file = event.currentTarget.files?.[0];
              event.currentTarget.value = "";
              if (file) onImport(file);
            }}
          />
        )}
      </div>

      <div className={s.scroller}>
        <table className={s.table}>
          <caption className={s.srOnly}>{caption}</caption>
          <thead>
            <tr>
              <th scope="col" className={s.selectCell}>
                <Checkbox
                  className={s.check}
                  aria-label="Select all rows"
                  checked={allState === true}
                  indeterminate={allState === "mixed"}
                  disabled={shown.length === 0}
                  onCheckedChange={toggleAll}
                />
              </th>
              {visibleColumns.map((column) => {
                const direction = view.sort?.columnId === column.id ? view.sort.direction : null;
                const sortable = column.sortable !== false;
                return (
                  <th
                    key={column.id}
                    scope="col"
                    style={{ width: column.width, minWidth: column.minWidth }}
                    data-align={column.align}
                    data-sortable={sortable || undefined}
                    aria-sort={sortable && direction ? (direction === "asc" ? "ascending" : "descending") : undefined}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        className={s.sortButton}
                        data-sorted={direction ?? undefined}
                        onClick={() => changeView({ sort: nextSort(view.sort, column.id) })}
                      >
                        {column.header}
                        <IconArrowUp className={s.sortIcon} aria-hidden="true" />
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => {
              const checked = selected.has(row.id);
              return (
                <tr key={row.id} data-selected={checked || undefined}>
                  <td className={s.selectCell}>
                    {/* Controlled and toggled on click, where shift-click reads shiftKey; the click never changes the box by itself. */}
                    <Checkbox
                      className={s.check}
                      aria-label={`Select ${rowLabel(row)}`}
                      checked={checked}
                      onClick={(event) => toggleRow(row, event)}
                    />
                  </td>
                  {visibleColumns.map((column) => (
                    <td key={column.id} className={column.emphasis && s[column.emphasis]} data-align={column.align}>
                      {column.cell ? column.cell(row) : cellText(column, row)}
                    </td>
                  ))}
                </tr>
              );
            })}
            {shown.length === 0 && (
              <tr>
                <td className={s.emptyCell} colSpan={visibleColumns.length + 1}>
                  <div className={s.empty}>
                    {emptyMessage ?? (rows.length === 0 ? "No rows yet." : "No rows match these filters.")}
                    {activeFilters > 0 && (
                      <Button type="button" variant="secondary" size="sm" onClick={() => changeView({ filter: {} })}>
                        Clear filters
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** A person's initials in a round avatar, then their name. */
export function TablePerson({ name }: { name: string }) {
  return (
    <span className={s.inline}>
      <span className={s.avatar} aria-hidden="true">
        {initials(name)}
      </span>
      {name}
    </span>
  );
}

/** A company or project: its glyph on a tile tinted like a `Badge` of the same colour, then its name. Neutral without a colour.
 *  A Tabler icon fits the glyph. */
export function TableEntity({ name, icon, color }: { name: string; icon: ReactNode; color?: BadgeColor }) {
  return (
    <span className={s.inline}>
      <span className={s.tile} data-color={color ?? "neutral"} aria-hidden="true">
        {icon}
      </span>
      <span>{name}</span>
    </span>
  );
}

/** Signal bars from 1 to 4, or `"high"` for the danger exclamation tile that outranks them. */
export type TablePriorityLevel = 1 | 2 | 3 | 4 | "high";

export function TablePriority({ level }: { level: TablePriorityLevel }) {
  if (level === "high") {
    return (
      <span role="img" aria-label="High priority" className={s.urgent}>
        !
      </span>
    );
  }
  return (
    <span role="img" aria-label={`Priority ${level} of 4`} className={s.bars}>
      {[1, 2, 3, 4].map((bar) => (
        <span key={bar} className={s.bar} data-on={bar <= level || undefined} />
      ))}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

/** A toolbar button's content. Inside a `collapsible` button the label hides below the toolbar's breakpoint and stays its accessible name. */
function ToolLabel({ icon, label, count }: { icon?: ReactNode; label: string; count?: number }) {
  return (
    <>
      {icon && (
        <span className={s.glyph} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={s.label}>{label}</span>
      {count !== undefined && count > 0 && (
        <span className={s.count} aria-hidden="true">
          {count}
        </span>
      )}
    </>
  );
}

function variantOf(action: { primary?: boolean; destructive?: boolean }): ButtonVariant {
  return action.primary ? "primary" : action.destructive ? "danger" : "secondary";
}

function ActionControl<Row>({
  action,
  selected,
  disabled,
  collapsible,
}: {
  action: TableAction<Row>;
  selected: Row[];
  disabled?: boolean;
  collapsible?: boolean;
}) {
  const look = {
    variant: variantOf(action),
    size: "sm",
    className: collapsible ? s.collapsible : undefined,
    title: collapsible ? action.label : undefined,
  } as const;
  const content = <ToolLabel icon={action.icon} label={action.label} />;
  if (!action.items) {
    return (
      <Button type="button" {...look} disabled={disabled} onClick={() => action.onClick?.(selected)}>
        {content}
      </Button>
    );
  }
  return (
    <Menu.Root>
      <Menu.Trigger disabled={disabled} render={<Button {...look} />}>
        {content}
      </Menu.Trigger>
      <MenuPopup label={action.label}>
        {action.items.map((item) => (
          <MenuItem key={item.label} icon={item.icon} destructive={item.destructive} onClick={() => item.onClick(selected)}>
            {item.label}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu.Root>
  );
}

function MenuPopup({ label, align = "start", children }: { label: string; align?: "start" | "end"; children: ReactNode }) {
  const portal = usePuiPortalProps();
  return (
    <Menu.Portal>
      <Menu.Positioner className={s.positioner} side="bottom" align={align} sideOffset={6} collisionPadding={12}>
        <Menu.Popup {...portal} className={s.menu} aria-label={label}>
          {children}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  );
}

function MenuItem({
  icon,
  destructive,
  disabled,
  onClick,
  children,
}: {
  icon?: ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Menu.Item className={s.item} data-destructive={destructive || undefined} disabled={disabled} onClick={onClick}>
      {icon && (
        <span className={s.itemIcon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={s.itemText}>{children}</span>
    </Menu.Item>
  );
}

/** The check that marks a checkbox or radio item, in the slot where other items draw their icon. */
function ItemCheck({ radio }: { radio?: boolean }) {
  const Indicator = radio ? Menu.RadioItemIndicator : Menu.CheckboxItemIndicator;
  return (
    <span className={s.itemIcon}>
      <Indicator className={s.itemCheck} render={<IconCheck aria-hidden="true" />} />
    </span>
  );
}

function FilterMenu<Row>({
  rows,
  columns,
  filter,
  onChange,
}: {
  rows: readonly Row[];
  columns: readonly TableColumn<Row>[];
  filter: TableFilter;
  onChange: (filter: TableFilter) => void;
}) {
  const active = activeFilterCount(filter);

  function toggle(columnId: string, key: string, on: boolean) {
    const keys = (filter[columnId] ?? []).filter((k) => k !== key);
    onChange({ ...filter, [columnId]: on ? [...keys, key] : keys });
  }

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={active > 0 ? `Filter, ${active} active` : "Filter"}
        render={<Button variant="secondary" size="sm" className={s.collapsible} title="Filter" />}
      >
        <ToolLabel icon={<IconFilter aria-hidden="true" />} label="Filter" count={active} />
      </Menu.Trigger>
      <MenuPopup label="Filter rows">
        {columns
          .filter((column) => column.filterable)
          .map((column, index) => (
            <Menu.Group key={column.id}>
              {index > 0 && <Menu.Separator className={s.separator} />}
              <Menu.GroupLabel className={s.groupLabel}>{column.header}</Menu.GroupLabel>
              {facetValues(column, rows).map((value) => (
                <Menu.CheckboxItem
                  key={value.key}
                  className={s.item}
                  aria-label={`${value.label}, ${value.count} ${value.count === 1 ? "row" : "rows"}`}
                  checked={filter[column.id]?.includes(value.key) ?? false}
                  onCheckedChange={(on) => toggle(column.id, value.key, on)}
                >
                  <ItemCheck />
                  <span className={s.itemText}>{value.label}</span>
                  <span className={s.itemCount}>{value.count}</span>
                </Menu.CheckboxItem>
              ))}
            </Menu.Group>
          ))}
        {active > 0 && (
          <>
            <Menu.Separator className={s.separator} />
            <MenuItem icon={<IconX aria-hidden="true" />} onClick={() => onChange({})}>
              Clear filters
            </MenuItem>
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
  columns: readonly TableColumn<Row>[];
  sort: TableSort | null;
  onChange: (sort: TableSort | null) => void;
}) {
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={sort ? "Sort, 1 active" : "Sort"}
        render={<Button variant="secondary" size="sm" className={s.collapsible} title="Sort" />}
      >
        <ToolLabel icon={<IconArrowsSort aria-hidden="true" />} label="Sort" count={sort ? 1 : 0} />
      </Menu.Trigger>
      <MenuPopup label="Sort rows">
        <Menu.Group>
          <Menu.GroupLabel className={s.groupLabel}>Sort by</Menu.GroupLabel>
          <Menu.RadioGroup
            value={sort?.columnId ?? null}
            onValueChange={(columnId: string | null) => columnId && onChange({ columnId, direction: sort?.direction ?? "asc" })}
          >
            {columns
              .filter((column) => column.sortable !== false)
              .map((column) => (
                <Menu.RadioItem key={column.id} value={column.id} className={s.item}>
                  <ItemCheck radio />
                  <span className={s.itemText}>{column.header}</span>
                </Menu.RadioItem>
              ))}
          </Menu.RadioGroup>
        </Menu.Group>
        <Menu.Separator className={s.separator} />
        <Menu.Group>
          <Menu.GroupLabel className={s.groupLabel}>Order</Menu.GroupLabel>
          <Menu.RadioGroup
            value={sort?.direction ?? null}
            onValueChange={(direction: TableSort["direction"] | null) => sort && direction && onChange({ ...sort, direction })}
          >
            {(["asc", "desc"] as const).map((direction) => {
              const Icon = direction === "asc" ? IconArrowUp : IconArrowDown;
              return (
                <Menu.RadioItem key={direction} value={direction} disabled={!sort} className={s.item}>
                  <ItemCheck radio />
                  <span className={s.itemText}>{direction === "asc" ? "Ascending" : "Descending"}</span>
                  <Icon className={s.itemTrail} aria-hidden="true" />
                </Menu.RadioItem>
              );
            })}
          </Menu.RadioGroup>
        </Menu.Group>
        {sort && (
          <>
            <Menu.Separator className={s.separator} />
            <MenuItem icon={<IconX aria-hidden="true" />} onClick={() => onChange(null)}>
              Clear sort
            </MenuItem>
          </>
        )}
      </MenuPopup>
    </Menu.Root>
  );
}

function ColumnsMenu<Row>({
  columns,
  hidden,
  onChange,
}: {
  columns: readonly TableColumn<Row>[];
  hidden: ReadonlySet<string>;
  onChange: (hidden: ReadonlySet<string>) => void;
}) {
  const hiddenCount = columns.filter((column) => hidden.has(column.id)).length;
  const lastVisible = columns.length - hiddenCount === 1;
  const label = hiddenCount > 0 ? `Columns, ${hiddenCount} hidden` : "Columns";

  function toggle(columnId: string, on: boolean) {
    const next = new Set(hidden);
    if (on) next.delete(columnId);
    else next.add(columnId);
    onChange(next);
  }

  return (
    <Menu.Root>
      <Menu.Trigger render={<IconButton variant="secondary" size="sm" aria-label={label} title={label} />}>
        {hiddenCount > 0 ? <IconEyeOff aria-hidden="true" /> : <IconEye aria-hidden="true" />}
      </Menu.Trigger>
      <MenuPopup label="Columns" align="end">
        <Menu.Group>
          <Menu.GroupLabel className={s.groupLabel}>Columns</Menu.GroupLabel>
          {columns
            .filter((column) => column.hideable !== false)
            .map((column) => {
              const visible = !hidden.has(column.id);
              return (
                <Menu.CheckboxItem
                  key={column.id}
                  className={s.item}
                  checked={visible}
                  disabled={visible && lastVisible}
                  onCheckedChange={(on) => toggle(column.id, on)}
                >
                  <ItemCheck />
                  <span className={s.itemText}>{column.header}</span>
                </Menu.CheckboxItem>
              );
            })}
        </Menu.Group>
        <Menu.Separator className={s.separator} />
        <MenuItem icon={<IconEye aria-hidden="true" />} disabled={hiddenCount === 0} onClick={() => onChange(new Set())}>
          Show all columns
        </MenuItem>
      </MenuPopup>
    </Menu.Root>
  );
}

const DENSITIES: { value: TableDensity; label: string }[] = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
];

function MoreMenu({
  density,
  onDensityChange,
  onReset,
}: {
  density: TableDensity;
  onDensityChange: (density: TableDensity) => void;
  onReset: () => void;
}) {
  return (
    <Menu.Root>
      <Menu.Trigger render={<IconButton variant="secondary" size="sm" aria-label="More actions" title="More actions" />}>
        <IconDotsVertical aria-hidden="true" />
      </Menu.Trigger>
      <MenuPopup label="More actions" align="end">
        <Menu.Group>
          <Menu.GroupLabel className={s.groupLabel}>Density</Menu.GroupLabel>
          <Menu.RadioGroup value={density} onValueChange={(value: TableDensity) => onDensityChange(value)}>
            {DENSITIES.map(({ value, label }) => (
              <Menu.RadioItem key={value} value={value} className={s.item}>
                <ItemCheck radio />
                <span className={s.itemText}>{label}</span>
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Group>
        <Menu.Separator className={s.separator} />
        <MenuItem icon={<IconRotate aria-hidden="true" />} onClick={onReset}>
          Reset view
        </MenuItem>
      </MenuPopup>
    </Menu.Root>
  );
}
