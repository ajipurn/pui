import { SAMPLE_ANSWERS } from "./sample-corpus";
import type { KnowledgeChunk, RetrievalSettings, RetrievedChunk } from "./types";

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

const WORD = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;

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

export const normalizeQuestion = (q: string) => q.trim().toLowerCase().replace(/\s+/g, " ").replace(/[?.!]+$/, "");

const ANSWERS = new Map(Object.entries(SAMPLE_ANSWERS).map(([q, rows]) => [normalizeQuestion(q), rows]));

const round2 = (x: number) => Math.round(Math.min(0.99, Math.max(0, x)) * 100) / 100;

/**
 * The built-in retriever over the sample corpus. Sample questions return the candidates the demo was
 * written with; any other query is scored by plain string matching, with a small boost for words that
 * appear early in the chunk when hybrid search is on. Neighbours come from the chunk index.
 */
export function retrieve(query: string, settings: RetrievalSettings, chunks: KnowledgeChunk[], searchable: Set<string>): RetrievedChunk[] {
  const byId = new Map(chunks.map((c) => [c.id, c]));
  const scripted = ANSWERS.get(normalizeQuestion(query));
  const withContext = (c: KnowledgeChunk, similarity: number, relevance: number): RetrievedChunk => {
    const near = (d: number) => chunks.find((x) => x.sourceId === c.sourceId && x.index === c.index + d);
    return {
      id: c.id,
      sourceId: c.sourceId,
      text: c.text,
      location: c.location,
      similarity,
      relevance,
      before: near(-1)?.text,
      after: near(1)?.text,
    };
  };
  if (scripted) {
    return scripted
      .map(([id, sim, rel, keywordSim]) => ({ c: byId.get(id), sim: settings.hybrid ? sim : keywordSim, rel }))
      .filter((x): x is { c: KnowledgeChunk; sim: number; rel: number } => !!x.c && searchable.has(x.c.sourceId))
      .sort((a, b) => b.sim - a.sim)
      .map(({ c, sim, rel }) => withContext(c, sim, rel));
  }
  const terms = queryTerms(query);
  if (!terms.size) return [];
  const scored: RetrievedChunk[] = [];
  for (const c of chunks) {
    if (!searchable.has(c.sourceId)) continue;
    const words = [...c.text.matchAll(WORD)].map((m) => stem(m[0]));
    const matched = new Set(words.filter((w) => terms.has(w)));
    if (!matched.size) continue;
    const coverage = matched.size / terms.size;
    const hits = words.filter((w) => terms.has(w)).length;
    const early = words.slice(0, 8).some((w) => terms.has(w)) ? 1 : 0;
    const keyword = 0.4 + 0.34 * coverage + 0.12 * Math.min(1, hits / 5);
    const similarity = settings.hybrid ? keyword + 0.06 * early : keyword;
    const relevance = coverage ** 2 * 0.9 + 0.05 * early;
    scored.push(withContext(c, round2(similarity), round2(relevance)));
  }
  return scored.sort((a, b) => b.similarity - a.similarity).slice(0, 20);
}
