import type { EmbeddingModel, KnowledgeSource, RetrievalSettings, SourceKind } from "./types";
export declare const DEFAULT_TITLE = "Support knowledge base";
export declare const DEFAULT_SETTINGS: RetrievalSettings;
export declare const SAMPLE_MODELS: EmbeddingModel[];
/** The sample company's sources: three indexed, one failed mid-embed, one crawl still parsing. */
export declare const SAMPLE_SOURCES: KnowledgeSource[];
/** What the Add source menu brings in, once per kind; uploads use the file's own name. Chunk counts follow from
    the tokens and the chunking settings in force when the source is added. */
export declare const SAMPLE_ADDS: Record<Exclude<SourceKind, "file">, Omit<KnowledgeSource, "status">>;
export declare const UPLOAD_SAMPLE: {
    pages: number;
    chunks: number;
    tokens: number;
    note: string;
};
export declare const ACCEPT = ".pdf,.doc,.docx,.md,.markdown,.txt,.html";
export declare const UNSUPPORTED = "Unsupported file type. Use PDF, DOCX, Markdown or TXT";
export declare function isSupported(name: string): boolean;
export declare const KIND_LABEL: Record<SourceKind, string>;
export declare const MENU_ITEMS: {
    kind: Exclude<SourceKind, "file">;
    label: string;
    added: string;
}[];
