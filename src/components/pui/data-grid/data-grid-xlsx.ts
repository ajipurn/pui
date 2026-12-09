/* Minimal .xlsx writer for DataGrid exports: one sheet, stored (uncompressed) zip entries, no dependencies. */

import {
  aggregate,
  dayNumber,
  defaultAggregate,
  isEmptyValue,
  isIsoDay,
  isNumericType,
  type DataGridAggregate,
  type DataGridColumn,
  type DataGridExportNode,
  type DataGridRow,
  type DataGridValue,
} from "./data-grid-model";

export interface DataGridXlsxOptions {
  sheetName?: string;
  freezeColumns?: number;
  totals?: boolean;
  widths?: number[];
}

type Group = { label: string; children: DataGridExportNode[] };

const MAIN_NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
const REL_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const PACKAGE_REL_NS = "http://schemas.openxmlformats.org/package/2006/relationships";
const XML_HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const EXCEL_EPOCH_OFFSET = 25569;
const SUBTOTAL_CODES: Record<Exclude<DataGridAggregate, "none">, number> = { average: 1, count: 3, max: 4, min: 5, sum: 9 };

export function toXlsx(columns: DataGridColumn[], nodes: DataGridExportNode[], options: DataGridXlsxOptions = {}): Uint8Array {
  const styles = styleSheet();
  const sheet = worksheet(columns, nodes, options, styles);
  const sheetName = (options.sheetName ?? "").replace(/[\\/?*[\]:]/g, " ").trim().slice(0, 31) || "Sheet1";
  const encoder = new TextEncoder();
  const parts: [string, string][] = [
    [
      "[Content_Types].xml",
      `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
        `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
        `<Default Extension="xml" ContentType="application/xml"/>` +
        `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
        `<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
        `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>` +
        `</Types>`,
    ],
    [
      "_rels/.rels",
      `<Relationships xmlns="${PACKAGE_REL_NS}">` +
        `<Relationship Id="rId1" Type="${REL_NS}/officeDocument" Target="xl/workbook.xml"/>` +
        `</Relationships>`,
    ],
    [
      "xl/workbook.xml",
      `<workbook xmlns="${MAIN_NS}" xmlns:r="${REL_NS}">` +
        `<sheets><sheet name="${escapeXml(sheetName)}" sheetId="1" r:id="rId1"/></sheets>` +
        `<calcPr fullCalcOnLoad="1"/>` +
        `</workbook>`,
    ],
    [
      "xl/_rels/workbook.xml.rels",
      `<Relationships xmlns="${PACKAGE_REL_NS}">` +
        `<Relationship Id="rId1" Type="${REL_NS}/worksheet" Target="worksheets/sheet1.xml"/>` +
        `<Relationship Id="rId2" Type="${REL_NS}/styles" Target="styles.xml"/>` +
        `</Relationships>`,
    ],
    ["xl/styles.xml", styles.xml()],
    ["xl/worksheets/sheet1.xml", sheet],
  ];
  return zip(parts.map(([name, xml]) => ({ name, data: encoder.encode(XML_HEAD + xml) })));
}

function worksheet(
  columns: DataGridColumn[],
  nodes: DataGridExportNode[],
  options: DataGridXlsxOptions,
  styles: ReturnType<typeof styleSheet>,
): string {
  const kinds = columns.map(defaultAggregate);
  const labelColumn = Math.max(0, kinds.findIndex(kind => kind !== "count"));
  const rows: string[] = [];
  let next = 1;
  let maxLevel = 0;

  const addRow = (cells: string[], level: number) => {
    maxLevel = Math.max(maxLevel, level);
    rows.push(`<row r="${next}"${level ? ` outlineLevel="${level}"` : ""}>${cells.join("")}</row>`);
    next++;
  };

  const labelCells = (label: string) => columns.map((_, i) => (i === labelColumn ? textCell(cellRef(i, next), label, styles.id("General", true)) : ""));

  const summaryCells = (label: string, first: number, last: number, leaves: DataGridRow[]) =>
    columns.map((column, i) => {
      const kind = kinds[i];
      if (kind === "none") return i === labelColumn ? textCell(cellRef(i, next), label, styles.id("General", true)) : "";
      if (last < first) return "";
      const cached = aggregate(leaves, column, kind);
      const value = cached !== null && kind !== "count" && column.type === "percent" ? cached / 100 : cached;
      const style = styles.id(kind === "count" ? "#,##0" : numberFormat(column), true);
      const range = `${cellRef(i, first)}:${cellRef(i, last)}`;
      return `<c r="${cellRef(i, next)}" s="${style}"><f>SUBTOTAL(${SUBTOTAL_CODES[kind]},${range})</f>${value === null ? "" : `<v>${value}</v>`}</c>`;
    });

  const writeNodes = (list: DataGridExportNode[], level: number): DataGridRow[] =>
    list.flatMap(node => {
      if (!isGroup(node)) {
        addRow(columns.map((column, i) => valueCell(cellRef(i, next), node[column.key], column, styles)), level);
        return [node];
      }
      addRow(labelCells(node.label), level);
      const first = next;
      const leaves = writeNodes(node.children, level + 1);
      addRow(summaryCells(`${node.label} total`, first, next - 1, leaves), level);
      return leaves;
    });

  addRow(columns.map((column, i) => textCell(cellRef(i, 1), column.label, styles.id("General", true))), 0);
  const leaves = writeNodes(nodes, 0);
  if ((options.totals ?? true) && next > 2 && kinds.some(kind => kind !== "none")) addRow(summaryCells("Total", 2, next - 1, leaves), 0);

  const freeze = Math.max(0, options.freezeColumns ?? 0);
  const pane = `<pane${freeze ? ` xSplit="${freeze}"` : ""} ySplit="1" topLeftCell="${cellRef(freeze, 2)}" activePane="${freeze ? "bottomRight" : "bottomLeft"}" state="frozen"/>`;
  const widths = columns.map((column, i) => {
    const width = Math.round(((options.widths?.[i] ?? column.width ?? 140) / 7) * 100) / 100;
    return `<col min="${i + 1}" max="${i + 1}" width="${width}" customWidth="1"/>`;
  });
  return (
    `<worksheet xmlns="${MAIN_NS}" xmlns:r="${REL_NS}">` +
    `<sheetViews><sheetView workbookViewId="0">${pane}</sheetView></sheetViews>` +
    `<sheetFormatPr defaultRowHeight="15"${maxLevel ? ` outlineLevelRow="${maxLevel}"` : ""}/>` +
    (widths.length ? `<cols>${widths.join("")}</cols>` : "") +
    `<sheetData>${rows.join("")}</sheetData>` +
    `</worksheet>`
  );
}

function isGroup(node: DataGridExportNode): node is Group {
  return Array.isArray((node as { children?: unknown }).children);
}

function valueCell(ref: string, value: DataGridValue | undefined, column: DataGridColumn, styles: ReturnType<typeof styleSheet>): string {
  if (isEmptyValue(value)) return "";
  if (typeof value === "number" && Number.isFinite(value)) {
    if (!isNumericType(column.type)) return numberCell(ref, value, styles.id("General", false));
    return numberCell(ref, column.type === "percent" ? value / 100 : value, styles.id(numberFormat(column), false));
  }
  if (column.type === "date" && isIsoDay(value)) return numberCell(ref, dayNumber(value) + EXCEL_EPOCH_OFFSET, styles.id(numberFormat(column), false));
  return textCell(ref, String(value), 0);
}

function numberFormat(column: DataGridColumn): string {
  const decimals = column.decimals ?? 0;
  const fraction = decimals > 0 ? `.${"0".repeat(decimals)}` : "";
  switch (column.type) {
    case "number": return `#,##0${fraction}`;
    case "currency": return `"$"#,##0${fraction}`;
    case "percent": return `0${fraction}%`;
    case "date": return "mmm d, yyyy";
    default: return "General";
  }
}

function numberCell(ref: string, value: number, style: number): string {
  return `<c r="${ref}"${style ? ` s="${style}"` : ""}><v>${value}</v></c>`;
}

function textCell(ref: string, text: string, style: number): string {
  return `<c r="${ref}"${style ? ` s="${style}"` : ""} t="inlineStr"><is><t xml:space="preserve">${escapeXml(text)}</t></is></c>`;
}

function cellRef(column: number, row: number): string {
  let letters = "";
  for (let n = column + 1; n > 0; n = Math.floor((n - 1) / 26)) letters = String.fromCharCode(65 + ((n - 1) % 26)) + letters;
  return `${letters}${row}`;
}

function escapeXml(text: string): string {
  return text
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function styleSheet() {
  const xfs = [{ format: "General", bold: false }];
  const formats: string[] = [];
  const formatId = (format: string) => (format === "General" ? 0 : 164 + formats.indexOf(format));
  return {
    id(format: string, bold: boolean): number {
      const found = xfs.findIndex(xf => xf.format === format && xf.bold === bold);
      if (found >= 0) return found;
      if (format !== "General" && !formats.includes(format)) formats.push(format);
      return xfs.push({ format, bold }) - 1;
    },
    xml(): string {
      const numFmts = formats.map(format => `<numFmt numFmtId="${formatId(format)}" formatCode="${escapeXml(format)}"/>`);
      const cellXfs = xfs.map(
        xf => `<xf numFmtId="${formatId(xf.format)}" fontId="${xf.bold ? 1 : 0}" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>`,
      );
      return (
        `<styleSheet xmlns="${MAIN_NS}">` +
        (numFmts.length ? `<numFmts count="${numFmts.length}">${numFmts.join("")}</numFmts>` : "") +
        `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>` +
        `<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>` +
        `<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>` +
        `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>` +
        `<cellXfs count="${cellXfs.length}">${cellXfs.join("")}</cellXfs>` +
        `<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>` +
        `</styleSheet>`
      );
    },
  };
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of data) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function record(fields: [bytes: 2 | 4, value: number][], tail: Uint8Array = new Uint8Array()): Uint8Array {
  const size = fields.reduce((total, [bytes]) => total + bytes, 0);
  const out = new Uint8Array(size + tail.length);
  const view = new DataView(out.buffer);
  let at = 0;
  for (const [bytes, value] of fields) {
    if (bytes === 2) view.setUint16(at, value, true);
    else view.setUint32(at, value, true);
    at += bytes;
  }
  out.set(tail, size);
  return out;
}

function zip(files: { name: string; data: Uint8Array }[]): Uint8Array {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const directory: Uint8Array[] = [];
  let offset = 0;
  for (const file of files) {
    const name = encoder.encode(file.name);
    const crc = crc32(file.data);
    const size = file.data.length;
    const shared: [2 | 4, number][] = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 0x21], [4, crc], [4, size], [4, size], [2, name.length], [2, 0]];
    const local = record([[4, 0x04034b50], ...shared], name);
    directory.push(record([[4, 0x02014b50], [2, 20], ...shared, [2, 0], [2, 0], [2, 0], [4, 0], [4, offset]], name));
    chunks.push(local, file.data);
    offset += local.length + size;
  }
  const directorySize = directory.reduce((total, entry) => total + entry.length, 0);
  const end = record([[4, 0x06054b50], [2, 0], [2, 0], [2, files.length], [2, files.length], [4, directorySize], [4, offset], [2, 0]]);
  const all = [...chunks, ...directory, end];
  const out = new Uint8Array(all.reduce((total, chunk) => total + chunk.length, 0));
  let at = 0;
  for (const chunk of all) {
    out.set(chunk, at);
    at += chunk.length;
  }
  return out;
}
