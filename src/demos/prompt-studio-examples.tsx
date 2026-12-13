import { PromptStudio, type PromptRunHandler } from "@/components/pui/blocks/prompt-studio/prompt-studio";
import { SAMPLE_NOW, TRIAGE_NAME, TRIAGE_VERSIONS } from "./data/prompt-studio";

/** A fixed reply with stats for a model that has no price, so the footer reads "unpriced". */
const triageRun: PromptRunHandler = () => ({
  text: "P2. The customer cannot export reports, but the workspace and its data are unaffected.",
  stats: { latencyMs: 820, inputTokens: 310, outputTokens: 24, cachedTokens: 0, costUsd: null },
});

/** A draft that is saving, with no test cases: the fields come from the {{ placeholders }}, no model picker, and no reply frame until the first run. */
export function Examples() {
  return (
    <div style={{ width: "min(640px, 100%)" }}>
      <PromptStudio
        name={TRIAGE_NAME}
        versions={TRIAGE_VERSIONS}
        productionId="triage-1"
        now={SAMPLE_NOW}
        saveState="saving"
        onRun={triageRun}
        onPublish={() => {}}
        onDiscardDraft={() => {}}
        idleOutput="hidden"
      />
    </div>
  );
}
