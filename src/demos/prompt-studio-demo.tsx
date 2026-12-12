import { useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { PromptStudio, type PromptTemplate, type PromptVersion } from "@/components/pui/blocks/prompt-studio/prompt-studio";
import { Button } from "@/components/pui/button/button";
import { DropdownMenu } from "@/components/pui/dropdown-menu/dropdown-menu";
import { EFFORTS, SAMPLE_CASES, SAMPLE_MODELS, SAMPLE_NAME, SAMPLE_NOW, SAMPLE_VARIABLES, SAMPLE_VERSIONS, type SampleModel } from "./data/prompt-studio";
import { ModelMark } from "./prompt-studio-marks";
import { createSimulatedRun, estimateTokens, useSimulatedAutosave } from "./prompt-studio-simulation";
import s from "./prompt-studio-demo.module.css";

/** The gallery's model picker: pui's DropdownMenu behind a chip that shows the model and its effort. */
export function SampleModelPicker({ model, onModelChange }: { model: SampleModel; onModelChange: (model: SampleModel) => void }) {
  const effort = EFFORTS.find((e) => e.id === model.defaultEffort)?.short;
  return (
    <DropdownMenu
      align="end"
      trigger={
        <Button variant="secondary" size="sm" className={s.model} aria-label={`Model ${model.name}, ${effort} effort. Change model`}>
          <ModelMark mark={model.mark} className="ps-demo-mark" />
          {model.short}
          <span className={s.effort}>{effort}</span>
          <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" />
        </Button>
      }
      items={[
        {
          type: "radio",
          label: "Model",
          value: model.id,
          onValueChange: (id) => onModelChange(SAMPLE_MODELS.find((m) => m.id === id) ?? model),
          options: SAMPLE_MODELS.map((m) => ({ value: m.id, label: m.name, icon: <ModelMark mark={m.mark} className="ps-demo-mark" /> })),
        },
      ]}
    />
  );
}

/**
 * Fernwood's support reply prompt with its versions and test cases. Runs, autosave, publishing and promotion go
 * through the gallery's simulation; the wrapper matches the docs preview's width.
 */
export function PromptStudioDemo() {
  const [versions, setVersions] = useState<PromptVersion[]>(SAMPLE_VERSIONS);
  const [productionId, setProductionId] = useState<string | null>("v4");
  const [model, setModel] = useState(SAMPLE_MODELS[0]);
  const [saveState, touch] = useSimulatedAutosave();
  const latest = useRef(model);
  latest.current = model;
  const onRun = useMemo(() => createSimulatedRun(() => latest.current, () => latest.current.defaultEffort, SAMPLE_CASES), []);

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
      <style>{".ps-demo-mark { width: 14px; height: 14px; flex: none; } .ps-demo-mark[data-brand='claude'] { color: rgb(217 119 87); }"}</style>
      <PromptStudio
        name={SAMPLE_NAME}
        versions={versions}
        productionId={productionId}
        testCases={SAMPLE_CASES}
        variables={SAMPLE_VARIABLES}
        now={SAMPLE_NOW}
        saveState={saveState}
        countTokens={estimateTokens}
        modelPicker={<SampleModelPicker model={model} onModelChange={setModel} />}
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
