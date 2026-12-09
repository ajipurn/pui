import { KnowledgeBase } from "@/components/pui/blocks/knowledge-base/knowledge-base";

/** With no props the block runs its sample ingestion and retriever; the wrapper is the docs preview's width. */
export function KnowledgeBaseDemo() {
  return (
    <div style={{ width: "min(523.25px, 100%)" }}>
      <KnowledgeBase />
    </div>
  );
}
