export type SourceKind = "pdf" | "notion" | "drive" | "web" | "file";

/** The four ingestion steps, in order. */
export const STEPS = ["parse", "chunk", "embed", "index"] as const;
export type Step = (typeof STEPS)[number];

export type SourceStatus = "queued" | Step | "indexed" | "failed";

export interface KnowledgeSource {
  id: string;
  name: string;
  kind: SourceKind;
  pages: number;
  chunks: number;
  tokens: number;
  status: SourceStatus;
  /** 0 to 1 within the current step. */
  progress?: number;
  /** The step a failed source stopped at. */
  failedStep?: Step;
  error?: string;
  /** A short line after the counts, such as "Uploaded Oct 14". */
  note?: string;
  /** Whether search can use this source. Defaults to true once it is indexed; set it on a source that re-indexes to keep its current index searchable. */
  searchable?: boolean;
  /** Whether a failed source offers Retry. False offers Remove instead, for a failure a retry cannot fix, such as an unsupported file. Defaults to true. */
  retryable?: boolean;
}

/** A question offered before the first search. With `sourceId` it shows that source's mark and only while the source is searchable. */
export interface KnowledgeSuggestion {
  question: string;
  sourceId?: string;
}

export interface RetrievalSettings {
  chunkSize: number;
  overlap: number;
  topK: number;
  hybrid: boolean;
  rerank: boolean;
  embeddingModel: string;
}

export interface RetrievedChunk {
  id: string;
  sourceId: string;
  text: string;
  location?: string;
  similarity: number;
  relevance?: number;
  /** The chunk before this one in its source, shown when the result opens. */
  before?: string;
  beforeLocation?: string;
  /** The chunk after this one in its source. */
  after?: string;
  afterLocation?: string;
}

export interface EmbeddingModel {
  value: string;
  label: string;
}

export type View = "sources" | "retrieval";

/** What the Add source menu asks for: a kind to connect, or one uploaded file. */
export type AddSourceRequest = { kind: Exclude<SourceKind, "file"> } | { kind: "file"; file: File };

/** Chunking and search defaults; the embedding model defaults to the first one offered. */
export const DEFAULT_SETTINGS: Omit<RetrievalSettings, "embeddingModel"> = { chunkSize: 512, overlap: 64, topK: 4, hybrid: true, rerank: false };

export const ACCEPT = ".pdf,.doc,.docx,.md,.markdown,.txt,.html";

export const KIND_LABEL: Record<SourceKind, string> = {
  pdf: "PDF",
  notion: "Notion page",
  drive: "Google Drive doc",
  web: "Website crawl",
  file: "File",
};

export const MENU_ITEMS: { kind: Exclude<SourceKind, "file">; label: string }[] = [
  { kind: "pdf", label: "PDF document" },
  { kind: "notion", label: "Notion page" },
  { kind: "drive", label: "Google Drive doc" },
  { kind: "web", label: "Website crawl" },
];

export const isWorking = (s: KnowledgeSource) => s.status !== "indexed" && s.status !== "failed";
export const isSearchable = (s: KnowledgeSource) => s.searchable ?? s.status === "indexed";

export function stepIndex(s: KnowledgeSource) {
  if (s.status === "indexed") return STEPS.length;
  if (s.status === "failed") return STEPS.indexOf(s.failedStep ?? "parse");
  if (s.status === "queued") return 0;
  return STEPS.indexOf(s.status);
}

/** Overall ingestion share, 0 to 1: each step is a quarter. */
export function overall(s: KnowledgeSource, progress = s.progress ?? 0) {
  if (s.status === "indexed") return 1;
  if (s.status === "queued") return 0;
  return (stepIndex(s) + Math.min(1, Math.max(0, progress))) / STEPS.length;
}
