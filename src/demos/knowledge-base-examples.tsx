import { KnowledgeBase, type RetrievedChunk } from "@/components/pui/blocks/knowledge-base/knowledge-base";
import { EMPTY_TITLE, HANDBOOK_MODELS, HANDBOOK_QUESTIONS, HANDBOOK_SOURCES, HANDBOOK_TITLE } from "./data/knowledge-base";

const ONE_RESULT: RetrievedChunk[] = [
  {
    id: "reliability-12",
    sourceId: "reliability",
    location: "p. 41",
    text: "On-call rotations. Every service owner team runs a weekly rotation with a primary and a secondary engineer. Payments pages its primary first and the secondary after 5 minutes.",
    similarity: 0.83,
    relevance: 0.91,
  },
];

const ignore = () => {};

/** A second knowledge base mid-ingestion with a very long source name, and a new one with no sources yet. */
export function Examples() {
  return (
    <div style={{ display: "grid", gap: 24, width: "min(460px, 100%)" }}>
      <KnowledgeBase
        title={HANDBOOK_TITLE}
        sources={HANDBOOK_SOURCES}
        embeddingModels={HANDBOOK_MODELS}
        suggestions={HANDBOOK_QUESTIONS}
        queryPlaceholder="Ask what an engineer would ask"
        onQuery={() => ONE_RESULT}
        onAddSource={ignore}
        onRetrySource={ignore}
        onRemoveSource={ignore}
        onReindex={ignore}
      />
      <KnowledgeBase
        title={EMPTY_TITLE}
        sources={[]}
        embeddingModels={HANDBOOK_MODELS}
        onQuery={() => []}
        onAddSource={ignore}
        onRetrySource={ignore}
        onRemoveSource={ignore}
        onReindex={ignore}
      />
    </div>
  );
}
