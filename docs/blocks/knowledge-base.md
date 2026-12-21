# knowledge-base

One card for a retrieval knowledge base. The Sources view lists each source with its ingestion through parse, chunk, embed and index. The Test retrieval view sends a question to your retriever and shows which chunks come back, how reranking reorders them, and each chunk between its neighbours. The app owns the sources and the retriever: pass the sources as they are and update them as your pipeline reports progress. Every action calls back. The block animates the state it is given and never ingests or searches by itself.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `title` | `string` | required | Heading at the top of the card, and the card's accessible name. |
| `sources` | `KnowledgeSource[]` | required | The sources as your pipeline reports them. A source that is neither `"indexed"` nor `"failed"` shows its step and `progress`. |
| `embeddingModels` | `EmbeddingModel[]` | required | Options of the settings' embedding model select. The label's text before the first comma shows in the summary. |
| `onQuery` | `(query, settings) => RetrievedChunk[] \| Promise<RetrievedChunk[]>` | required | Runs a test query. Searching shows until the Promise settles; a rejection shows "The search did not finish" with its message. Return candidates in any order: the block sorts by `similarity`, or by `relevance` when rerank is on, and shows the top `settings.topK`. |
| `onAddSource` | `(request: AddSourceRequest) => void` | required | The Add source menu (`{ kind }`) and each dropped or picked file (`{ kind: "file", file }`). Add the new source to `sources`. |
| `onRetrySource` | `(id: string) => void` | required | Retry on a failed source. Move it back to a working step. |
| `onRemoveSource` | `(id: string) => void` | required | Remove on a failed source with `retryable: false`. Drop it from `sources`. |
| `onReindex` | `(settings: RetrievalSettings) => void` | required | Re-index, offered after chunk size, overlap or the embedding model changed. Rebuild with these settings; set `searchable: true` on sources whose old index search can still use. |
| `suggestions` | `KnowledgeSuggestion[]` | `[]` | Questions offered before the first search. One with a `sourceId` shows that source's mark and only while the source is searchable. |
| `settings` | `RetrievalSettings` | – | Controlled settings. |
| `defaultSettings` | `Partial<RetrievalSettings>` | chunk 512, overlap 64, top k 4, hybrid on, rerank off, first model | Starting settings when uncontrolled. |
| `onSettingsChange` | `(settings: RetrievalSettings) => void` | – | Every settings change. Overlap is clamped to half the chunk size. |
| `view` | `View` | – | Controlled view, `"sources"` or `"retrieval"`. |
| `defaultView` | `View` | `"sources"` | The view shown first when uncontrolled. |
| `onViewChange` | `(view: View) => void` | – | Every view change. |
| `accept` | `string` | `".pdf,.doc,.docx,.md,.markdown,.txt,.html"` | File types the upload picker offers. Dropped files are not filtered; reject them in `onAddSource`. |
| `uploadHint` | `ReactNode` | `"PDF, DOCX, Markdown or TXT"` | The line under the drop zone. |
| `queryPlaceholder` | `string` | `"Ask what a customer would ask"` | The test query field's placeholder. |
| `className` | `string` | – | Added to the root. |

The block announces sources that were added, finished indexing, failed or were removed, by comparing one `sources` with the next. A search run before a source finished indexing offers "Run again".

## Types

All exported from `knowledge-base.tsx`, with `DEFAULT_SETTINGS`, `STEPS` and `isWorking`.

```ts
type SourceKind = "pdf" | "notion" | "drive" | "web" | "file";
type Step = "parse" | "chunk" | "embed" | "index";
type SourceStatus = "queued" | Step | "indexed" | "failed";

interface KnowledgeSource {
  id: string;
  name: string;
  kind: SourceKind;
  pages: number;
  chunks: number;
  tokens: number;
  status: SourceStatus;
  progress?: number;      // 0 to 1 within the current step
  failedStep?: Step;      // where a failed source stopped
  error?: string;
  note?: string;          // "Uploaded Oct 14", after the counts
  searchable?: boolean;   // defaults to status === "indexed"; true keeps a re-indexing source searchable
  retryable?: boolean;    // false offers Remove instead of Retry; defaults to true
}

interface KnowledgeSuggestion { question: string; sourceId?: string }

interface RetrievalSettings { chunkSize: number; overlap: number; topK: number; hybrid: boolean; rerank: boolean; embeddingModel: string }

interface RetrievedChunk {
  id: string;
  sourceId: string;
  text: string;
  location?: string;       // "p. 3"
  similarity: number;      // 0 to 1
  relevance?: number;      // the reranker's score, 0 to 1
  before?: string;         // the neighbouring chunks, shown when the result opens
  beforeLocation?: string;
  after?: string;
  afterLocation?: string;
}

interface EmbeddingModel { value: string; label: string }
type View = "sources" | "retrieval";
type AddSourceRequest = { kind: "pdf" | "notion" | "drive" | "web" } | { kind: "file"; file: File };
```

## Usage

```tsx
import { KnowledgeBase, type RetrievalSettings } from "@/components/pui/blocks/knowledge-base/knowledge-base";

function SupportKnowledge({ baseId }: { baseId: string }) {
  const sources = useSources(baseId); // your store, updated from the ingestion pipeline's events
  const [settings, setSettings] = useState<RetrievalSettings>(() => loadSettings(baseId));
  return (
    <KnowledgeBase
      title="Support knowledge base"
      sources={sources}
      embeddingModels={[
        { value: "embed-v3", label: "Embed v3, 1,024 dims" },
        { value: "embed-v3-large", label: "Embed v3 large, 3,072 dims" },
      ]}
      suggestions={[{ question: "Can I get a refund after 30 days?", sourceId: "refunds" }]}
      settings={settings}
      onSettingsChange={setSettings}
      onQuery={(query, at) => api.retrieve(baseId, query, at)}
      onAddSource={(request) => (request.kind === "file" ? api.upload(baseId, request.file) : openConnector(request.kind))}
      onRetrySource={(id) => api.retry(baseId, id)}
      onRemoveSource={(id) => api.remove(baseId, id)}
      onReindex={(at) => api.reindex(baseId, at)}
    />
  );
}
```

## Breaking changes from v0.3.0

- `title`, `sources`, `embeddingModels`, `onQuery`, `onAddSource`, `onRetrySource`, `onRemoveSource` and `onReindex` are required. With no `sources` the block used to run a simulated ingestion of sample documents; it now shows only what it is given. The gallery's simulation lives in `src/demos/knowledge-base-simulation.ts` and its sample company in `src/demos/data/knowledge-base.ts`.
- The built-in retriever is gone, and with it the `chunks` prop, the `KnowledgeChunk` type and the `chunkCount` export. Every query goes to `onQuery`, which no longer gets a made-up 350 to 650 ms delay.
- Neighbour locations come from `RetrievedChunk.beforeLocation` and `afterLocation` instead of a lookup in `chunks`.
- `suggestions` takes `KnowledgeSuggestion[]` instead of `string[]`: `["How do I…"]` becomes `[{ question: "How do I…" }]`.
- `onAddSource` gets `AddSourceRequest`: `file` is always set for `kind: "file"` and absent otherwise. The menu no longer disables a kind after it is added once.
- Retry or Remove follows `KnowledgeSource.retryable` instead of guessing from a parse failure of an uploaded file.
- The drop zone's hint no longer says "Demo files stay in your browser"; pass `uploadHint` to say so.
- The view switch is pui's SegmentedControl, the settings' embedding model is pui's Select, the switches are pui's Switch, Add source is pui's DropdownMenu, the query field is pui's SearchField, and the buttons are pui's Button. Emptying the query field, by typing or with its clear button, goes back to the suggestions.
