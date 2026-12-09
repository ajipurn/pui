/** A field records can be mapped to, with the header names that find it and the rules its values follow. */
export interface ImportTarget {
  key: string;
  label: string;
  required?: boolean;
  /** Header names that match exactly (99% confidence). */
  exact: string[];
  /** Header names that usually mean this field (88%, or 95% when the values also look right). */
  synonyms?: string[];
  /** Returns a message when the value is not acceptable. */
  validate?: (value: string) => string | null;
  /** Returns a safe cleaned value, or null when the value cannot be fixed without a person. */
  fix?: (value: string) => string | null;
  /** Says whether a value looks like this field, which raises a synonym match. */
  sniff?: (value: string) => boolean;
}

/** One record ready to import: target key to cleaned value. */
export type ImportRecord = Record<string, string>;

export interface ParsedFile {
  name: string;
  size: number;
  headers: string[];
  rows: string[][];
}

export type Level = "Exact" | "Likely" | "Check";

/** How a source column was matched: automatically with a score, by hand, or not at all. */
export type Match = { kind: "auto"; score: number; level: Level } | { kind: "manual" } | { kind: "none" };

export interface ColumnMapping {
  target: string | null;
  match: Match;
}

/* Parsing */

const MAX_ROWS = 5000;
const NO_DATA = "That file has no header row or no data. Export it as CSV with column names in the first row.";
const TOO_MANY = "That file has more than 5,000 rows. Split it into smaller files and import them one at a time.";

/** Splits CSV text into rows of cells. Quoted fields may hold commas, quotes ("") and line breaks. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const src = text.replace(/^﻿/, "");
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

/** Parses a file's text into headers and padded rows, or returns the message to show. */
export function readFile(name: string, size: number, text: string): ParsedFile | string {
  const [head, ...body] = parseCsv(text);
  if (!head || head.length < 2 || !body.length) return NO_DATA;
  if (body.length > MAX_ROWS) return TOO_MANY;
  const headers = head.map((h) => h.trim());
  const rows = body.map((r) => headers.map((_, k) => r[k] ?? ""));
  return { name, size, headers, rows };
}

export const formatSize = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;

/* Matching */

const normalize = (h: string) => h.toLowerCase().replace(/[-_.]/g, "").replace(/\s+/g, " ").trim();

const levelOf = (score: number): Level => (score >= 0.9 ? "Exact" : score >= 0.75 ? "Likely" : "Check");

/** Scores a header against a target: exact name, synonym (raised when most values look right), or a partial name. */
function scoreColumn(header: string, values: string[], target: ImportTarget): number {
  const h = normalize(header);
  if (!h) return 0;
  const exact = target.exact.map(normalize);
  const synonyms = (target.synonyms ?? []).map(normalize);
  if (exact.includes(h)) return 0.99;
  if (synonyms.includes(h)) {
    const filled = values.filter((v) => v.trim());
    const fits = target.sniff ? filled.filter((v) => target.sniff!(v)).length : 0;
    return filled.length && fits / filled.length >= 0.6 ? 0.95 : 0.88;
  }
  if (h.length >= 3 && [...exact, ...synonyms].some((name) => name.includes(h) || h.includes(name))) return 0.64;
  return 0;
}

/** Gives every column its best free target, strongest matches first; each target is used once. */
export function autoMap(file: ParsedFile, targets: ImportTarget[]): ColumnMapping[] {
  const scores: { col: number; t: number; score: number }[] = [];
  file.headers.forEach((header, col) => {
    const values = file.rows.map((r) => r[col]);
    targets.forEach((target, t) => {
      const score = scoreColumn(header, values, target);
      if (score > 0) scores.push({ col, t, score });
    });
  });
  scores.sort((a, b) => b.score - a.score || a.col - b.col || a.t - b.t);
  const mapping: ColumnMapping[] = file.headers.map(() => ({ target: null, match: { kind: "none" } }));
  const used = new Set<number>();
  for (const { col, t, score } of scores) {
    if (mapping[col].target !== null || used.has(t)) continue;
    used.add(t);
    mapping[col] = { target: targets[t].key, match: { kind: "auto", score, level: levelOf(score) } };
  }
  return mapping;
}

/** First two filled values of a column, shown under its name while mapping. */
export const examples = (file: ParsedFile, col: number) =>
  file.rows
    .map((r) => r[col])
    .filter((v) => v.trim())
    .slice(0, 2)
    .join(", ");

/* Default targets: contact fields */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s().-]+$/;
const digits = (v: string) => v.replace(/\D/g, "").length;
const isPhone = (v: string) => PHONE.test(v.trim()) && digits(v) >= 7 && digits(v) <= 15;

const COUNTRIES = [
  "Australia", "Brazil", "Canada", "France", "Germany", "India", "Ireland", "Italy", "Japan", "Mexico",
  "Netherlands", "Portugal", "Spain", "Sweden", "Switzerland", "United Kingdom", "United States",
];
const COUNTRY_ALIASES: Record<string, string> = {
  us: "United States",
  usa: "United States",
  "united states of america": "United States",
  uk: "United Kingdom",
  gb: "United Kingdom",
  "great britain": "United Kingdom",
  deutschland: "Germany",
  de: "Germany",
  espana: "Spain",
  españa: "Spain",
  italia: "Italy",
  nippon: "Japan",
};
const countryAlias = (v: string) => COUNTRY_ALIASES[v.trim().toLowerCase().replace(/\./g, "")] ?? null;

const PLANS = ["Free", "Pro", "Business"];
const planFix = (v: string) => PLANS.find((p) => p.toLowerCase() === v.trim().toLowerCase()) ?? null;

export const CONTACT_TARGETS: ImportTarget[] = [
  {
    key: "name",
    label: "Full name",
    required: true,
    exact: ["name", "full name"],
    synonyms: ["contact", "contact name", "person"],
    validate: (v) => (v.trim() ? null : "Name is missing"),
  },
  {
    key: "email",
    label: "Email",
    required: true,
    exact: ["email", "email address"],
    synonyms: ["mail", "work email", "contact email"],
    validate: (v) => {
      if (!v.trim()) return "Email is missing";
      if (v !== v.trim().toLowerCase() && EMAIL.test(v.trim().toLowerCase())) return "Has spaces or capitals";
      return EMAIL.test(v) ? null : "Not a valid email";
    },
    fix: (v) => (EMAIL.test(v.trim().toLowerCase()) ? v.trim().toLowerCase() : null),
    sniff: (v) => EMAIL.test(v.trim().toLowerCase()),
  },
  {
    key: "company",
    label: "Company",
    exact: ["company", "company name"],
    synonyms: ["org", "organization", "employer", "account"],
  },
  {
    key: "title",
    label: "Job title",
    exact: ["job title", "role"],
    synonyms: ["position", "job role"],
  },
  {
    key: "phone",
    label: "Phone",
    exact: ["phone", "phone number"],
    synonyms: ["mobile", "cell", "telephone"],
    validate: (v) => (!v.trim() || isPhone(v) ? null : "Not a phone number"),
    sniff: isPhone,
  },
  {
    key: "country",
    label: "Country",
    exact: ["country"],
    synonyms: ["country name"],
    validate: (v) => {
      if (!v.trim() || COUNTRIES.includes(v)) return null;
      return countryAlias(v) ? "Use the full country name" : "Unknown country";
    },
    fix: countryAlias,
    sniff: (v) => COUNTRIES.includes(v) || countryAlias(v) !== null,
  },
  {
    key: "plan",
    label: "Plan",
    exact: ["plan"],
    synonyms: ["tier", "plan tier", "subscription"],
    validate: (v) => {
      if (!v.trim() || PLANS.includes(v)) return null;
      return planFix(v) ? "Plan names are capitalized" : "Use Free, Pro, or Business";
    },
    fix: planFix,
  },
];

/** Emails that already exist in the sample workspace; matching rows count as updates. */
export const SAMPLE_EXISTING = new Set(["olivia@lumen.io", "d.kim@parcel.dev", "ava@brightline.co", "nathan@kestrel.ai"]);

export const SAMPLE_NAME = "contacts-september.csv";

export const SAMPLE_CSV = `Name,E-mail address,Org,Title,Mobile,Country,Plan tier,Notes
Emma Collins,emma@northwind.studio,Northwind Studio,Product designer,+49 30 1234 5678,Germany,Business,Renewal in March
Olivia Bennett,olivia@lumen.io,Lumen,Platform engineer,+1 415 555 0142,United States,Pro,
Priya Shah,priya.shah@@lumen.io,Lumen,Data lead,+1 415 555 0178,United States,Pro,Asked about SSO
Daniel Kim,d.kim@parcel.dev,Parcel,Backend engineer,+81 3 5550 0199,Japan,Free,
Sofia Ramirez,sofia@alto.es,Alto,Operations lead,+34 91 555 0101,Spain,Pro,
Ryan Sullivan,ryan@fieldwork.io,Fieldwork,Account executive,+1 646 555 0110,United States,Business,Champion
Marco Rossi," Marco.Rossi@Fieldwork.IT ",Fieldwork,Sales engineer,+39 02 555 0133,Italy,Pro,
Hannah Walsh,hannah@brightline.co,Brightline,Customer success,+44 20 5550 1234,United Kingdom,Pro,
,chloe@brightline.co,Brightline,Data analyst,+44 20 5550 9876,United Kingdom,Free,Name missing in CRM
Ava Mitchell,ava@brightline.co,Brightline,Marketing manager,+44 20 5550 4567,United Kingdom,Business,
Jordan Reyes,jordan@kestrel.ai,Kestrel,Support specialist,+1 512 555 0166,USA,Pro,
Mateo Alvarez,mateo@alto.es,Alto,Mobile engineer,+34 93 555 0122,Spain,Free,
Tyler Hayes,tyler@kestrel.ai,Kestrel,Sales lead,call me,United States,Pro,Prefers email
Andre Williams,andre@parcel.dev,Parcel,Finance partner,+1 312 555 0188,United States,"pro ",
Nathan Cole,nathan@kestrel.ai,Kestrel,Engineering manager,+1 512 555 0144,United States,Business,
Diane Foster,diane@lumen.io,Lumen,Chief operating officer,+1 415 555 0111,United States,Business,Exec sponsor
Hana Sato,hana.sato@kumo,Kumo,Designer,+81 3 5550 1212,Japan,Pro,
Lukas Weber,lukas@feld.de,Feld,Frontend engineer,+49 89 5550 2211,Germany,Free,
Chloe Martin,chloe@maison.fr,Maison,Product manager,+33 1 5550 3344,France,Pro,
Oliver Grant,oliver@harbor.co.uk,Harbor,Head of data,+44 161 555 0100,U.K.,Business,
Leo Park,LEO@NORTHWIND.STUDIO,Northwind Studio,Engineer,+49 30 1234 9999,Germany,Pro,
Isabel Costa,isabel@praia.pt,Praia,Founder,+351 21 555 0123,Portugal,Business,
`;

/* Review */

export interface CellIssue {
  message: string;
  fix: string | null;
}

/** Checks one cell; a fix counts only when its result passes the same check. */
export function checkCell(target: ImportTarget | undefined, value: string): CellIssue | null {
  const message = target?.validate?.(value) ?? null;
  if (!message) return null;
  const fixed = target?.fix?.(value) ?? null;
  return { message, fix: fixed !== null && fixed !== value && !target?.validate?.(fixed) ? fixed : null };
}

/** Escapes one CSV cell. */
const csvCell = (v: string) => (/[",\n\r]/.test(v) || v !== v.trim() ? `"${v.replace(/"/g, '""')}"` : v);

export const toCsv = (headers: string[], rows: string[][]) => [headers, ...rows].map((r) => r.map(csvCell).join(",")).join("\n") + "\n";
