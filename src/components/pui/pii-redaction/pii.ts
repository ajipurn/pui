// Pure helpers behind the card, safe to run on the server: find personal data, swap it for numbered placeholders,
// and put the values back into a reply.

export type PiiType = "name" | "email" | "phone" | "card";

/** A span of personal data with an exclusive end. */
export interface PiiMatch {
  type: PiiType;
  start: number;
  end: number;
}

export interface PiiEntity extends PiiMatch {
  value: string;
  /** The placeholder that replaced the value, such as [EMAIL_1]. */
  token: string;
}

export const PII_TYPES: readonly PiiType[] = ["name", "email", "phone", "card"];

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
/** 13 to 19 digits, optionally grouped by spaces or dashes. */
const CARD = /(?<![\d])\d(?:[ -]?\d){12,18}(?![\d])/g;
/** An optional country code and area code, then two or more digit groups; never part of a longer digit run. */
const PHONE = /(?<![\w+]|\d[\s.-])(?:\+\d{1,3}[\s.-]?)?(?:\(\d{1,4}\)[\s.-]?)?\d{2,4}(?:[\s.-]\d{2,4}){1,4}(?![\s.-]?\d|\w)/g;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
/** "I'm Ana", "this is Sofia Ramirez", "my name is John Smith": up to three capitalized words. */
const INTRO = /\b(?:[Ii]['’]m|[Ii] am|[Tt]his is|[Mm]y name is)\s+([A-Z][\p{L}'-]+(?:\s+[A-Z][\p{L}'-]+){0,2})/gu;

const digits = (s: string) => s.replace(/\D/g, "");

function luhn(n: string) {
  let sum = 0;
  for (let i = 0; i < n.length; i++) {
    let d = Number(n[n.length - 1 - i]);
    if (i % 2) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return sum % 10 === 0;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Finds emails, card numbers (13 to 19 digits that pass Luhn), phone numbers (7 to 15 digits) and names: every name
 * in `names`, plus simple introductions. Spans come back in text order, without overlaps.
 */
export function detectPii(text: string, { names = [] }: { names?: string[] } = {}): PiiMatch[] {
  const found: PiiMatch[] = [];
  for (const m of text.matchAll(EMAIL)) found.push({ type: "email", start: m.index!, end: m.index! + m[0].length });
  for (const m of text.matchAll(CARD)) {
    const d = digits(m[0]);
    if (d.length >= 13 && d.length <= 19 && luhn(d)) found.push({ type: "card", start: m.index!, end: m.index! + m[0].length });
  }
  for (const m of text.matchAll(PHONE)) {
    const n = digits(m[0]).length;
    if (n >= 7 && n <= 15 && !DATE.test(m[0])) found.push({ type: "phone", start: m.index!, end: m.index! + m[0].length });
  }
  for (const name of names.filter(Boolean)) {
    for (const m of text.matchAll(new RegExp(`(?<![\\p{L}])${escape(name)}(?![\\p{L}])`, "gu"))) found.push({ type: "name", start: m.index!, end: m.index! + name.length });
  }
  for (const m of text.matchAll(INTRO)) {
    const start = m.index! + m[0].length - m[1].length;
    found.push({ type: "name", start, end: start + m[1].length });
  }
  return dropOverlaps(found);
}

function dropOverlaps(matches: PiiMatch[]) {
  const sorted = [...matches].sort((a, b) => a.start - b.start || b.end - a.end);
  const out: PiiMatch[] = [];
  for (const m of sorted) if (m.end > m.start && (!out.length || m.start >= out[out.length - 1].end)) out.push(m);
  return out;
}

/** Swaps each span for a numbered placeholder per type; a repeated value keeps its first token. */
export function redactPii(text: string, matches: PiiMatch[]): { prompt: string; entities: PiiEntity[] } {
  const counts: Record<PiiType, number> = { name: 0, email: 0, phone: 0, card: 0 };
  const tokens = new Map<string, string>();
  const entities: PiiEntity[] = [];
  let prompt = "";
  let at = 0;
  for (const m of dropOverlaps(matches)) {
    if (m.start < 0 || m.end > text.length) continue;
    const value = text.slice(m.start, m.end);
    const key = `${m.type}:${value}`;
    let token = tokens.get(key);
    if (!token) {
      token = `[${m.type.toUpperCase()}_${++counts[m.type]}]`;
      tokens.set(key, token);
    }
    entities.push({ ...m, value, token });
    prompt += text.slice(at, m.start) + token;
    at = m.end;
  }
  return { prompt: prompt + text.slice(at), entities };
}

/** Puts the original values back in place of their placeholders; unknown placeholders stay as they are. */
export function restorePii(reply: string, entities: PiiEntity[]) {
  const values = new Map(entities.map((e) => [e.token, e.value]));
  return reply.replace(/\[(?:NAME|EMAIL|PHONE|CARD)_\d+\]/g, (t) => values.get(t) ?? t);
}

/** Text split into plain runs and placeholder tokens, for rendering. */
export function splitTokens(text: string) {
  const parts: { text: string; type?: PiiType }[] = [];
  let at = 0;
  for (const m of text.matchAll(/\[(NAME|EMAIL|PHONE|CARD)_\d+\]/g)) {
    if (m.index! > at) parts.push({ text: text.slice(at, m.index) });
    parts.push({ text: m[0], type: m[1].toLowerCase() as PiiType });
    at = m.index! + m[0].length;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });
  return parts;
}
