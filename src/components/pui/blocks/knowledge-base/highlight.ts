const STOP = new Set(
  "a about after all also am an and any are as at be been before but by can could did do does for from get got had has have how i if in into is it its me my no not of on or our should so than that the their them then there these they this those to was we were what when where which who whom why will with would you your".split(
    " ",
  ),
);

const SUFFIXES = ["ations", "ation", "ions", "ion", "ings", "ing", "ables", "able", "ed", "es", "s"];

/** A light stemmer: "encrypted", "encryption" and "encrypts" all become "encrypt". */
export function stem(word: string) {
  let w = word.toLowerCase();
  for (const suffix of SUFFIXES) {
    if (w.length - suffix.length >= 3 && w.endsWith(suffix)) {
      w = w.slice(0, -suffix.length);
      break;
    }
  }
  return w.length > 3 && w.endsWith("e") ? w.slice(0, -1) : w;
}

export const WORD = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;

/** The query's searchable words, stemmed, without stop words. */
export function queryTerms(query: string) {
  const terms = new Set<string>();
  for (const [w] of query.matchAll(WORD)) {
    const lower = w.toLowerCase();
    if (lower.length < 2 || STOP.has(lower)) continue;
    terms.add(stem(lower));
  }
  return terms;
}

export interface Segment {
  text: string;
  hit: boolean;
}

/** Splits text into plain runs and matched runs; matched words separated only by spaces join one run. */
export function highlight(text: string, terms: Set<string>): Segment[] {
  const out: Segment[] = [];
  let at = 0;
  let open: { start: number; end: number } | null = null;
  const flush = (to: number) => {
    if (open) {
      if (open.start > at) out.push({ text: text.slice(at, open.start), hit: false });
      out.push({ text: text.slice(open.start, open.end), hit: true });
      at = open.end;
      open = null;
    }
    if (to > at) {
      out.push({ text: text.slice(at, to), hit: false });
      at = to;
    }
  };
  for (const m of text.matchAll(WORD)) {
    const start = m.index ?? 0;
    const end = start + m[0].length;
    const hit = terms.has(stem(m[0]));
    if (!hit) continue;
    if (open && /^\s+$/.test(text.slice(open.end, start))) {
      open.end = end;
      continue;
    }
    if (open) flush(open.end);
    open = { start, end };
  }
  if (open) flush(open.end);
  flush(text.length);
  return out;
}
