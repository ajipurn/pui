import { KnowledgeBase } from "@/components/pui/blocks/knowledge-base/knowledge-base";
import { SAMPLE_MODELS, SAMPLE_QUESTIONS, SAMPLE_SOURCES, SAMPLE_TITLE } from "./data/knowledge-base";
import { useKnowledgeBaseSimulation } from "./knowledge-base-simulation";

/** The sample company's knowledge base, ingesting and answering through the gallery's simulation; the wrapper is the docs preview's width. */
export function KnowledgeBaseDemo() {
  const simulation = useKnowledgeBaseSimulation(SAMPLE_SOURCES);
  return (
    <div style={{ width: "min(523.25px, 100%)" }}>
      <KnowledgeBase
        title={SAMPLE_TITLE}
        embeddingModels={SAMPLE_MODELS}
        suggestions={SAMPLE_QUESTIONS}
        uploadHint="PDF, DOCX, Markdown or TXT. Demo files stay in your browser"
        {...simulation}
      />
    </div>
  );
}
