import { useState, type CSSProperties } from "react";
import { ModelPicker, type Effort, type MarkProps, type PickerModel, type PickerProvider } from "@/components/pui/blocks/model-picker/model-picker";

const root: CSSProperties = { display: "grid", gap: 8, width: "min(520px, 100%)" };
const stack: CSSProperties = { display: "grid", gap: 48, width: "min(520px, 100%)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)", textAlign: "center" };

/** A lettered disc, for in-house models that have no logo. */
const letter = (ch: string) =>
  function LetterMark({ className, style }: MarkProps) {
    return (
      <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.16" />
        <text x="12" y="16.5" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
          {ch}
        </text>
      </svg>
    );
  };

const providers: PickerProvider[] = [
  { id: "inhouse", name: "Northwind Labs", mark: letter("N"), color: "#2E9C84" },
  { id: "partner", name: "Partner models hosted in the EU region", mark: letter("P"), color: "#8B6CF6" },
];

const models: PickerModel[] = [
  {
    id: "nw-draft-2",
    name: "Northwind Draft 2",
    shortName: "Draft 2",
    provider: "inhouse",
    blurb: "Support replies in your brand voice",
    description: "Fine-tuned on two years of resolved tickets. Fast enough for live chat.",
    context: 128_000,
    price: { input: 0.25, output: 1 },
  },
  {
    id: "nw-research-extended-context-preview-2026-11",
    name: "Northwind Research Extended Context Preview (November 2026 build)",
    shortName: "Research XC",
    provider: "inhouse",
    blurb: "Reads whole contract archives and cites the clause it relied on, page by page",
    description:
      "A preview build with a very long context window for legal and compliance review. Expect slower first tokens on archives over a few thousand pages.",
    context: 4_000_000,
    price: { input: 12.5, output: 60 },
    effort: { levels: ["low", "high", "max"], default: "high" },
  },
  {
    id: "partner-small",
    name: "Partner Small",
    provider: "partner",
    blurb: "Classification and routing",
    description: "A small hosted model for tagging and routing inbound mail.",
    context: 32_000,
    price: { input: 0.05, output: 0.1 },
    tag: "EU only",
  },
];

const catalogProviders: PickerProvider[] = [
  { id: "inhouse", name: "Northwind Labs", mark: letter("N"), color: "#2E9C84" },
  { id: "selfhosted", name: "Self-hosted", mark: letter("S"), color: "#C2410C" },
];

/** A provider catalog as an app reads it: no effort anywhere, and self-hosted models without a price or a known context. */
const catalog: PickerModel[] = [
  { id: "nw-draft-2", name: "Northwind Draft 2", provider: "inhouse", blurb: "Support replies", context: 128_000, price: { input: 0.25, output: 1 } },
  { id: "nw-draft-2-mini", name: "Northwind Draft 2 Mini", provider: "inhouse", blurb: "Short answers", context: 64_000, price: { input: 0.08, output: 0.3 } },
  { id: "nw-research-1", name: "Northwind Research 1", provider: "inhouse", context: 1_000_000, price: { input: 3, output: 15 } },
  { id: "nw-embed-3", name: "Northwind Embed 3", provider: "inhouse", context: 8_000, price: { input: 0.02 } },
  { id: "llama-local-8b", name: "Llama 8B (local)", provider: "selfhosted", description: "Runs on the team's own GPU box. No price per token." },
  { id: "qwen-local-32b", name: "Qwen 32B (local)", provider: "selfhosted", context: 32_000 },
  { id: "mistral-local-7b", name: "Mistral 7B (local)", provider: "selfhosted" },
];

function CatalogPicker() {
  const [value, setValue] = useState("nw-draft-2");
  return (
    <div style={root}>
      <ModelPicker
        models={catalog}
        providers={catalogProviders}
        featured={["nw-draft-2", "nw-research-1", "llama-local-8b"]}
        value={value}
        onValueChange={setValue}
        searchable
        allowCustom
      />
      <p style={caption} data-testid="mp-catalog-state">
        The app holds {value}
      </p>
    </div>
  );
}

const field: CSSProperties = { display: "grid", gap: 6, width: "min(420px, 100%)", fontSize: "var(--pui-text-sm)" };
const hint: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-xs)" };

/** The picker as a form field: a label, a hint, no model chosen yet, and a lock that disables it. */
function FieldPicker() {
  const [value, setValue] = useState("");
  const [locked, setLocked] = useState(false);
  return (
    <div style={field}>
      <label htmlFor="mp-field" style={{ fontWeight: 500 }}>Agent model</label>
      <ModelPicker
        layout="field"
        id="mp-field"
        label="Agent model"
        aria-describedby="mp-field-hint"
        models={catalog}
        providers={catalogProviders}
        featured={["nw-draft-2", "nw-research-1", "llama-local-8b"]}
        value={value}
        onValueChange={setValue}
        disabled={locked}
        searchable
        allowCustom
      />
      <p id="mp-field-hint" style={hint}>The agent answers with this model.</p>
      <label style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <input type="checkbox" checked={locked} onChange={(event) => setLocked(event.target.checked)} />
        Lock the model
      </label>
      <p style={caption} data-testid="mp-field-state">The app holds {value || "no model"}</p>
    </div>
  );
}

/** An in-house lineup with no effort on most models, a very long model name, and the model and effort held by the app. */
function InHousePicker() {
  const [value, setValue] = useState("nw-research-extended-context-preview-2026-11");
  const [effort, setEffort] = useState<Effort>("high");
  const picked = models.find((m) => m.id === value);
  return (
    <div style={root}>
      <ModelPicker
        models={models}
        providers={providers}
        featured={["nw-draft-2", "nw-research-extended-context-preview-2026-11"]}
        value={value}
        onValueChange={setValue}
        effort={effort}
        onEffortChange={setEffort}
        note="Prices per million tokens, billed to the Support team"
      />
      <p style={caption} data-testid="mp-app-state">
        The app holds {picked?.id}, effort {picked?.effort ? effort : "fixed"}
      </p>
    </div>
  );
}

const headerRow: CSSProperties = {
  display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, width: "min(520px, 100%)",
  padding: "12px 16px", border: "1px solid var(--pui-border)", borderRadius: "var(--pui-radius-panel)", background: "var(--pui-surface)",
};

/** The pill alone at the end of a card's header, beside nothing but a title: as wide as its text, its menu at its end. */
function PillPicker() {
  const [value, setValue] = useState("nw-draft-2");
  return (
    <div style={headerRow}>
      <span style={{ fontWeight: 500 }}>Support reply</span>
      <ModelPicker layout="inline" models={models} providers={providers} value={value} onValueChange={setValue} searchable />
    </div>
  );
}

/** An in-house lineup held by the app, a searchable catalog that takes typed model ids, the picker as a form field, and the pill alone. */
export function Examples() {
  return (
    <div style={stack}>
      <InHousePicker />
      <CatalogPicker />
      <FieldPicker />
      <PillPicker />
    </div>
  );
}
