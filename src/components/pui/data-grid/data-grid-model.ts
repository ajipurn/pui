/* Pure data helpers for DataGrid: types, formatting, parsing, filtering, sorting, totals, clipboard, fill. */

export type DataGridValue = string | number | null;
export type DataGridRow = { id: string; [key: string]: DataGridValue };
export type DataGridColumnType = "text" | "number" | "currency" | "percent" | "select" | "date";
export type DataGridAggregate = "sum" | "average" | "min" | "max" | "count" | "none";
export type DataGridDensity = "compact" | "standard" | "comfortable";
export type DataGridSort = { key: string; dir: "asc" | "desc" };
export type DataGridFilters = Record<string, string | string[]>;
export type DataGridExportFormat = "csv" | "xlsx";

export interface DataGridColumn {
  key: string;
  label: string;
  width?: number;
  minWidth?: number;
  type?: DataGridColumnType;
  dateFormat?: Intl.DateTimeFormatOptions;
  decimals?: number;
  editable?: boolean;
  options?: string[];
  pinned?: boolean;
  hidden?: boolean;
  aggregate?: DataGridAggregate;
  sortable?: boolean;
  filterable?: boolean;
  groupable?: boolean;
}

export type DataGridExportNode = DataGridRow | { label: string; children: DataGridExportNode[] };

export type ParseResult = { ok: true; value: DataGridValue } | { ok: false };

const MINUS = "\u2212";
const DAY_MS = 86_400_000;
const DEFAULT_DATE_FORMAT: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
const numberFormats = new Map<number, Intl.NumberFormat>();
const dateFormats = new Map<string, Intl.DateTimeFormat>();

export function isNumericType(type: DataGridColumnType | undefined): boolean {
  return type === "number" || type === "currency" || type === "percent";
}

export function isEmptyValue(value: DataGridValue | undefined): value is null | undefined | "" {
  return value === null || value === undefined || value === "";
}

export function format(value: DataGridValue | undefined, column: DataGridColumn): string {
  if (isEmptyValue(value)) return "";
  if (typeof value === "number" && isNumericType(column.type)) {
    const body = formatNumber(Math.abs(value), column.decimals ?? 0);
    const sign = value < 0 && /[1-9]/.test(body) ? MINUS : "";
    return `${sign}${column.type === "currency" ? "$" : ""}${body}${column.type === "percent" ? "%" : ""}`;
  }
  if (column.type === "date" && isIsoDay(value)) return formatDay(value, column.dateFormat);
  return String(value);
}

function formatNumber(value: number, decimals: number): string {
  let formatter = numberFormats.get(decimals);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    numberFormats.set(decimals, formatter);
  }
  return formatter.format(value);
}

export function parse(text: string, column: DataGridColumn, options?: string[]): ParseResult {
  const trimmed = text.trim();
  const type = column.type ?? "text";
  if (type === "text") return { ok: true, value: trimmed };
  if (trimmed === "") return { ok: true, value: null };
  if (isNumericType(type)) {
    const value = parseNumber(trimmed);
    return value === null ? { ok: false } : { ok: true, value };
  }
  if (type === "date") {
    const value = parseDay(trimmed);
    return value === null ? { ok: false } : { ok: true, value };
  }
  const choices = options ?? column.options;
  if (!choices?.length) return { ok: true, value: trimmed };
  const lower = trimmed.toLowerCase();
  const match = choices.find(choice => choice.toLowerCase() === lower);
  return match === undefined ? { ok: false } : { ok: true, value: match };
}

function parseNumber(text: string): number | null {
  let body = text.replace(/[\s,$%]/g, "").replace(/\u2212/g, "-");
  const accounting = /^\((.*)\)$/.exec(body);
  if (accounting) body = accounting[1];
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(body)) return null;
  const value = Number(body);
  if (!Number.isFinite(value)) return null;
  return accounting ? -value : value;
}

export function parseDay(text: string): string | null {
  const trimmed = text.trim();
  const numeric = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(trimmed);
  if (numeric) return toDay(+numeric[1], +numeric[2], +numeric[3]);
  const monthFirst = /^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})$/i.exec(trimmed);
  if (monthFirst) return toDay(+monthFirst[3], monthNumber(monthFirst[1]), +monthFirst[2]);
  const dayFirst = /^(\d{1,2})\s+([a-z]+)\.?,?\s+(\d{4})$/i.exec(trimmed);
  if (dayFirst) return toDay(+dayFirst[3], monthNumber(dayFirst[2]), +dayFirst[1]);
  return null;
}

function monthNumber(name: string): number {
  const lower = name.toLowerCase();
  return lower.length < 3 ? 0 : MONTHS.findIndex(month => month.startsWith(lower)) + 1;
}

function toDay(year: number, month: number, day: number): string | null {
  return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month) ? isoOf(year, month, day) : null;
}

function isoOf(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function daysInMonth(year: number, month: number): number {
  if (month === 2) return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28;
  return month === 4 || month === 6 || month === 9 || month === 11 ? 30 : 31;
}

function splitDay(iso: string): [number, number, number] {
  const [year, month, day] = iso.split("-").map(Number);
  return [year, month, day];
}

function utcDate(iso: string): Date {
  const [year, month, day] = splitDay(iso);
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return date;
}

export function dayNumber(iso: string): number {
  return utcDate(iso).getTime() / DAY_MS;
}

function dayFromNumber(days: number): string {
  const date = new Date(days * DAY_MS);
  return isoOf(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
}

export function formatDay(iso: string, options?: Intl.DateTimeFormatOptions): string {
  if (!isIsoDay(iso)) return iso;
  const key = JSON.stringify(options ?? null);
  let formatter = dateFormats.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", { ...(options ?? DEFAULT_DATE_FORMAT), timeZone: "UTC" });
    dateFormats.set(key, formatter);
  }
  return formatter.format(utcDate(iso));
}

export function isIsoDay(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = splitDay(value);
  return toDay(year, month, day) !== null;
}

type Span<T> = [low: T, high: T];

function spanFilter<T extends number | string>(
  expression: string,
  read: (text: string) => Span<T> | null,
): ((value: T) => boolean) | null | "invalid" {
  const text = expression.trim();
  if (!text) return null;
  const ends = text.split("..");
  if (ends.length === 2) {
    const from = read(ends[0]);
    const to = read(ends[1]);
    if (!from || !to) return "invalid";
    const low = from[0] < to[0] ? from[0] : to[0];
    const high = from[1] > to[1] ? from[1] : to[1];
    return value => value >= low && value <= high;
  }
  const [, operator = "=", operand] = /^(>=|<=|!=|>|<|=)?([^]*)$/.exec(text)!;
  const span = read(operand);
  if (!span) return "invalid";
  const [low, high] = span;
  switch (operator) {
    case ">": return value => value > high;
    case ">=": return value => value >= low;
    case "<": return value => value < low;
    case "<=": return value => value <= high;
    case "!=": return value => value < low || value > high;
    default: return value => value >= low && value <= high;
  }
}

export function numberFilter(expression: string): ((value: number) => boolean) | null | "invalid" {
  return spanFilter<number>(expression, text => {
    const value = parseNumber(text.trim());
    return value === null ? null : [value, value];
  });
}

export function dateFilter(expression: string): ((iso: string) => boolean) | null | "invalid" {
  return spanFilter<string>(expression, readPeriod);
}

function readPeriod(text: string): Span<string> | null {
  const trimmed = text.trim();
  if (/^\d{4}$/.test(trimmed)) return [`${trimmed}-01-01`, `${trimmed}-12-31`];
  const month = /^(\d{4})[-/](\d{1,2})$/.exec(trimmed);
  if (month) {
    const [year, number] = [+month[1], +month[2]];
    if (number < 1 || number > 12) return null;
    return [isoOf(year, number, 1), isoOf(year, number, daysInMonth(year, number))];
  }
  const day = parseDay(trimmed);
  return day ? [day, day] : null;
}

function fold(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function textFilter(expression: string): ((text: string) => boolean) | null {
  const trimmed = expression.trim();
  const mode = trimmed[0] === "=" || trimmed[0] === "!" ? trimmed[0] : "";
  const needle = fold(trimmed.slice(mode.length).trim());
  if (!needle) return null;
  if (mode === "=") return text => fold(text) === needle;
  if (mode === "!") return text => !fold(text).includes(needle);
  return text => fold(text).includes(needle);
}

function cellFilter(column: DataGridColumn, filter: string | string[]): ((value: DataGridValue | undefined) => boolean) | null {
  if (Array.isArray(filter)) {
    if (!filter.length) return null;
    const keep = new Set(filter);
    return value => keep.has(isEmptyValue(value) ? "" : String(value));
  }
  if (isNumericType(column.type)) {
    const test = numberFilter(filter);
    return typeof test === "function" ? value => typeof value === "number" && test(value) : null;
  }
  if (column.type === "date") {
    const test = dateFilter(filter);
    return typeof test === "function" ? value => isIsoDay(value) && test(value) : null;
  }
  const test = textFilter(filter);
  return test ? value => test(format(value, column)) : null;
}

export function rowMatcher(
  columns: DataGridColumn[],
  filters: DataGridFilters,
  search: string,
  searchColumns: DataGridColumn[] = columns,
): ((row: DataGridRow) => boolean) | null {
  const tests: ((row: DataGridRow) => boolean)[] = [];
  for (const column of columns) {
    const filter = filters[column.key];
    const test = filter === undefined ? null : cellFilter(column, filter);
    if (test) tests.push(row => test(row[column.key]));
  }
  const words = fold(search).split(/\s+/).filter(Boolean);
  if (words.length) {
    tests.push(row => {
      const text = fold(searchColumns.map(column => format(row[column.key], column)).join(" "));
      return words.every(word => text.includes(word));
    });
  }
  if (!tests.length) return null;
  return row => tests.every(test => test(row));
}

type Compare = (a: string | number, b: string | number) => number;

function comparator(column: DataGridColumn): Compare {
  if (column.type === "select" && column.options) {
    const rank = new Map(column.options.map((option, index) => [option, index]));
    return (a, b) =>
      (rank.get(String(a)) ?? Infinity) - (rank.get(String(b)) ?? Infinity) || collator.compare(String(a), String(b));
  }
  if (column.type === "date") return (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  return (a, b) => (typeof a === "number" && typeof b === "number" ? a - b : collator.compare(String(a), String(b)));
}

export function sortRows(rows: DataGridRow[], sort: DataGridSort[], columns: DataGridColumn[]): DataGridRow[] {
  const keys = sort.flatMap(({ key, dir }) => {
    const column = columns.find(candidate => candidate.key === key);
    return column ? [{ key, sign: dir === "desc" ? -1 : 1, compare: comparator(column) }] : [];
  });
  return [...rows].sort((a, b) => {
    for (const { key, sign, compare } of keys) {
      const x = a[key];
      const y = b[key];
      const xEmpty = isEmptyValue(x);
      const yEmpty = isEmptyValue(y);
      if (xEmpty || yEmpty) {
        if (xEmpty !== yEmpty) return xEmpty ? 1 : -1;
        continue;
      }
      const order = compare(x, y);
      if (order) return order * sign;
    }
    return 0;
  });
}

export function defaultAggregate(column: DataGridColumn): DataGridAggregate {
  if (column.aggregate) return column.aggregate;
  if (column.type === "number" || column.type === "currency") return "sum";
  return column.type === "percent" ? "average" : "none";
}

export function aggregate(rows: DataGridRow[], column: DataGridColumn, kind: DataGridAggregate): number | null {
  if (kind === "none") return null;
  const values = rows.map(row => row[column.key]);
  if (kind === "count") return values.filter(value => !isEmptyValue(value)).length;
  const numbers = values.filter((value): value is number => typeof value === "number" && Number.isFinite(value));
  if (!numbers.length) return null;
  if (kind === "min") return numbers.reduce((low, value) => Math.min(low, value));
  if (kind === "max") return numbers.reduce((high, value) => Math.max(high, value));
  const sum = numbers.reduce((total, value) => total + value, 0);
  return kind === "average" ? sum / numbers.length : sum;
}

function quoteCell(cell: string, special: RegExp): string {
  return special.test(cell) ? `"${cell.replace(/"/g, '""')}"` : cell;
}

export function toTsv(matrix: string[][]): string {
  return matrix.map(row => row.map(cell => quoteCell(cell, /[\t\n\r"]/)).join("\t")).join("\n");
}

export function parseTsv(text: string): string[][] {
  const source = text.replace(/\r\n?/g, "\n").replace(/\n$/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let i = 0;
  for (;;) {
    let cell = "";
    if (source[i] === '"') {
      i++;
      while (i < source.length) {
        if (source[i] === '"') {
          if (source[i + 1] !== '"') {
            i++;
            break;
          }
          i++;
        }
        cell += source[i++];
      }
    }
    while (i < source.length && source[i] !== "\t" && source[i] !== "\n") cell += source[i++];
    row.push(cell);
    if (source[i] === "\t") {
      i++;
      continue;
    }
    rows.push(row);
    if (i >= source.length) return rows;
    row = [];
    i++;
  }
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function toHtml(matrix: string[][]): string {
  const rows = matrix.map(row => {
    const cells = row.map(cell => `<td>${escapeHtml(cell).replace(/\r?\n/g, '<br style="mso-data-placement:same-cell">')}</td>`);
    return `<tr>${cells.join("")}</tr>`;
  });
  return `<meta charset="utf-8"><table><tbody>${rows.join("")}</tbody></table>`;
}

function cellText(node: Node): string {
  let text = "";
  node.childNodes.forEach(child => {
    if (child.nodeType === Node.TEXT_NODE) text += (child.textContent ?? "").replace(/\s+/g, " ");
    else if (child.nodeName === "BR") text += "\n";
    else if (child.nodeType === Node.ELEMENT_NODE && child.nodeName !== "STYLE" && child.nodeName !== "SCRIPT") text += cellText(child);
  });
  return text;
}

export function parseHtmlTable(html: string): string[][] | null {
  if (typeof DOMParser === "undefined") return null;
  const table = new DOMParser().parseFromString(html, "text/html").querySelector("table");
  if (!table) return null;
  return Array.from(table.rows, row =>
    Array.from(row.cells, cell =>
      cellText(cell)
        .split("\n")
        .map(line => line.trim())
        .join("\n"),
    ),
  );
}

export function toCsv(columns: DataGridColumn[], rows: DataGridRow[]): string {
  const lines = [
    columns.map(column => column.label),
    ...rows.map(row => columns.map(column => String(row[column.key] ?? ""))),
  ];
  return `\uFEFF${lines.map(line => line.map(field => quoteCell(field, /[",\r\n]/)).join(",")).join("\r\n")}`;
}

type Series = (position: number) => DataGridValue;

function numberSeries(source: DataGridValue[]): Series | null {
  if (source.length < 2 || !source.every((value): value is number => typeof value === "number")) return null;
  const first = source[0];
  const step = source[1] - first;
  const even = source.every((value, i) => Math.abs(value - (first + i * step)) <= 1e-9 * Math.max(1, Math.abs(value)));
  return even ? position => Number((first + position * step).toPrecision(15)) : null;
}

function daySeries(source: DataGridValue[]): Series | null {
  if (source.length < 2 || !source.every(isIsoDay)) return null;
  const parts = source.map(splitDay);
  const months = parts.map(([year, month]) => year * 12 + month - 1);
  const monthStep = months[1] - months[0];
  const sharedDay = parts.every(([, , day]) => day === parts[0][2]) ? parts[0][2] : 0;
  const monthEnds = parts.every(([year, month, day]) => day === daysInMonth(year, month));
  const day = sharedDay || (monthEnds ? 31 : 0);
  if (day && months.every((month, i) => month === months[0] + i * monthStep)) {
    return position => {
      const index = months[0] + position * monthStep;
      const year = Math.floor(index / 12);
      const month = index - year * 12 + 1;
      return isoOf(year, month, Math.min(day, daysInMonth(year, month)));
    };
  }
  const days = source.map(dayNumber);
  const step = days[1] - days[0];
  return days.every((value, i) => value === days[0] + i * step) ? position => dayFromNumber(days[0] + position * step) : null;
}

export function extend(
  source: DataGridValue[],
  count: number,
  forward: boolean,
  type?: DataGridColumnType,
): DataGridValue[] {
  const length = source.length;
  if (!length || count <= 0) return [];
  const series =
    (type === "date" ? daySeries(source) : numberSeries(source)) ??
    ((position: number) => source[((position % length) + length) % length]);
  const start = forward ? length : -count;
  return Array.from({ length: count }, (_, i) => series(start + i));
}
