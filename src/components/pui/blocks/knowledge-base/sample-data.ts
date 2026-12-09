import type { EmbeddingModel, KnowledgeSource, RetrievalSettings, SourceKind } from "./types";

export const DEFAULT_TITLE = "Support knowledge base";

export const DEFAULT_SETTINGS: RetrievalSettings = {
  chunkSize: 512,
  overlap: 64,
  topK: 4,
  hybrid: true,
  rerank: false,
  embeddingModel: "general-v2",
};

export const SAMPLE_MODELS: EmbeddingModel[] = [
  { value: "general-v2", label: "General embed v2, 1,024 dims" },
  { value: "general-v2-large", label: "General embed v2 large, 3,072 dims" },
  { value: "multilingual-v2", label: "Multilingual embed v2, 1,024 dims" },
  { value: "compact-v2", label: "Compact embed v2, 384 dims" },
];

/** The sample company's sources: three indexed, one failed mid-embed, one crawl still parsing. */
export const SAMPLE_SOURCES: KnowledgeSource[] = [
  { id: "refunds", name: "Refund and cancellation policy.pdf", kind: "pdf", pages: 12, chunks: 45, tokens: 19_800, status: "indexed", note: "Uploaded Oct 14" },
  { id: "soc2", name: "SOC 2 Type II report summary.pdf", kind: "pdf", pages: 38, chunks: 159, tokens: 71_200, status: "indexed", note: "Uploaded Oct 9" },
  { id: "onboarding", name: "Employee onboarding guide", kind: "notion", pages: 24, chunks: 82, tokens: 36_500, status: "indexed", note: "Synced 2h ago" },
  {
    id: "questionnaire",
    name: "Security questionnaire answers",
    kind: "drive",
    pages: 18,
    chunks: 68,
    tokens: 30_100,
    status: "failed",
    failedStep: "embed",
    progress: 0.6,
    error: "Embedding timed out after 41 of 68 chunks",
  },
  { id: "help-center", name: "help.copperline.dev", kind: "web", pages: 86, chunks: 296, tokens: 132_450, status: "parse", progress: 0.7 },
];

/** What the Add source menu brings in, once per kind; uploads use the file's own name. Chunk counts follow from
    the tokens and the chunking settings in force when the source is added. */
export const SAMPLE_ADDS: Record<Exclude<SourceKind, "file">, Omit<KnowledgeSource, "status">> = {
  pdf: { id: "travel", name: "Travel and expense policy.pdf", kind: "pdf", pages: 9, chunks: 30, tokens: 13_400, note: "Uploaded just now" },
  notion: { id: "runbook", name: "Incident response runbook", kind: "notion", pages: 15, chunks: 50, tokens: 22_030, note: "Synced just now" },
  drive: { id: "pricing", name: "Q4 pricing FAQ", kind: "drive", pages: 6, chunks: 18, tokens: 7_800, note: "Synced just now" },
  web: { id: "changelog", name: "copperline.dev/changelog", kind: "web", pages: 40, chunks: 87, tokens: 38_700, note: "Crawled just now" },
};

export const UPLOAD_SAMPLE = { pages: 1, chunks: 4, tokens: 1_600, note: "Uploaded just now" };

export const ACCEPT = ".pdf,.doc,.docx,.md,.markdown,.txt,.html";
export const UNSUPPORTED = "Unsupported file type. Use PDF, DOCX, Markdown or TXT";

export function isSupported(name: string) {
  const ext = name.toLowerCase().match(/\.[a-z0-9]+$/)?.[0];
  return !!ext && ACCEPT.split(",").includes(ext);
}

export const KIND_LABEL: Record<SourceKind, string> = {
  pdf: "PDF",
  notion: "Notion page",
  drive: "Google Drive doc",
  web: "Website crawl",
  file: "File",
};

export const MENU_ITEMS: { kind: Exclude<SourceKind, "file">; label: string; added: string }[] = [
  { kind: "pdf", label: "PDF document", added: "PDF added" },
  { kind: "notion", label: "Notion page", added: "Notion page added" },
  { kind: "drive", label: "Google Drive doc", added: "Drive doc added" },
  { kind: "web", label: "Website crawl", added: "Website added" },
];
