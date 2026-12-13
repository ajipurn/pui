import { useMemo, useRef, useState } from "react";
import { ModelPicker, type Effort, type PickerModel, type PickerProvider } from "@/components/pui/blocks/model-picker/model-picker";
import { PromptStudio, type PromptTemplate, type PromptVersion } from "@/components/pui/blocks/prompt-studio/prompt-studio";
import { SAMPLE_CASES, SAMPLE_MODELS, SAMPLE_NAME, SAMPLE_NOW, SAMPLE_VARIABLES, SAMPLE_VERSIONS } from "./data/prompt-studio";
import { ModelMark } from "./prompt-studio-marks";
import { createSimulatedRun, estimateTokens, useSimulatedAutosave } from "./prompt-studio-simulation";

/** The sample models as ModelPicker sees them: grouped by provider, each with a short name and every effort level. */
const PROVIDERS: PickerProvider[] = [
  { id: "claude", name: "Anthropic", mark: (props) => <ModelMark mark="claude" {...props} />, color: "rgb(217 119 87)" },
  { id: "openai", name: "OpenAI", mark: (props) => <ModelMark mark="openai" {...props} /> },
  { id: "gemini", name: "Google", mark: (props) => <ModelMark mark="gemini" {...props} /> },
];
const PICKER_MODELS: PickerModel[] = SAMPLE_MODELS.map((m) => ({
  id: m.id,
  name: m.name,
  shortName: m.short,
  provider: m.mark,
  price: m.unpriced ? undefined : { input: m.input, output: m.output },
  effort: { levels: ["low", "medium", "high", "xhigh", "max"], default: m.defaultEffort },
}));

/**
 * Fernwood's support reply prompt with its versions and test cases. Runs, autosave, publishing and promotion go
 * through the gallery's simulation; the wrapper matches the docs preview's width.
 */
export function PromptStudioDemo() {
  const [versions, setVersions] = useState<PromptVersion[]>(SAMPLE_VERSIONS);
  const [productionId, setProductionId] = useState<string | null>("v4");
  const [model, setModel] = useState(SAMPLE_MODELS[0]);
  const [effort, setEffort] = useState<Effort>(SAMPLE_MODELS[0].defaultEffort);
  const [saveState, touch] = useSimulatedAutosave();
  const latest = useRef({ model, effort });
  latest.current = { model, effort };
  const onRun = useMemo(() => createSimulatedRun(() => latest.current.model, () => latest.current.effort, SAMPLE_CASES), []);

  const onTemplateChange = (template: PromptTemplate, versionId: string) => {
    setVersions((list) => list.map((v) => (v.id === versionId ? { ...v, ...template } : v)));
    touch();
  };

  const onStartDraft = (fromId: string) =>
    setVersions((list) => {
      const from = list.find((v) => v.id === fromId);
      if (!from || list.some((v) => v.status === "draft")) return list;
      const label = `v${list.length + 1}`;
      const draft: PromptVersion = { id: label, label, status: "draft", message: "", author: { name: "You" }, createdAt: SAMPLE_NOW, system: from.system, user: from.user };
      return [draft, ...list];
    });

  const onPublish = async (draft: PromptVersion, { message, activate }: { message: string; activate: boolean }) => {
    await new Promise((r) => setTimeout(r, 700));
    setVersions((list) => list.map((v) => (v.id === draft.id ? { ...v, ...draft, status: "published", message: message || "No note" } : v)));
    if (activate) setProductionId(draft.id);
  };

  return (
    <div style={{ width: "min(784px, 100%)" }}>
      <PromptStudio
        name={SAMPLE_NAME}
        versions={versions}
        productionId={productionId}
        testCases={SAMPLE_CASES}
        variables={SAMPLE_VARIABLES}
        now={SAMPLE_NOW}
        saveState={saveState}
        countTokens={estimateTokens}
        modelPicker={
          <ModelPicker layout="inline" searchable models={PICKER_MODELS} providers={PROVIDERS}
            value={model.id} onValueChange={(id) => setModel(SAMPLE_MODELS.find((m) => m.id === id) ?? model)}
            effort={effort} onEffortChange={setEffort} />
        }
        onRun={onRun}
        onTemplateChange={onTemplateChange}
        onStartDraft={onStartDraft}
        onPublish={onPublish}
        onDiscardDraft={(draft) => setVersions((list) => list.filter((v) => v.id !== draft.id))}
        onPromote={(id) => setProductionId(id)}
      />
    </div>
  );
}
