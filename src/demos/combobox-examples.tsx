import { useState } from "react";
import type { CSSProperties } from "react";
import { Combobox } from "@/components/pui/combobox/combobox";
import type { ComboboxOption } from "@/components/pui/combobox/combobox";

const type: CSSProperties = { fontSize: "var(--pui-text-base)", letterSpacing: "var(--pui-tracking-body)", lineHeight: "var(--pui-leading-compact)" };

interface Model extends ComboboxOption {
  price: string;
}

const PROVIDERS = [
  ["openai", "OpenAI"],
  ["anthropic", "Anthropic"],
  ["google", "Google"],
  ["mistral", "Mistral"],
  ["meta", "Meta"],
  ["deepseek", "DeepSeek"],
  ["qwen", "Qwen"],
  ["cohere", "Cohere"],
  ["xai", "xAI"],
  ["nvidia", "NVIDIA"],
] as const;
const FAMILIES = ["astra", "luna", "nova", "orion", "vega", "lyra", "atlas", "sol", "terra", "iris"];
const VERSIONS = ["3", "3.5", "4", "4.1", "4.5", "5", "5.5", "6", "6.5", "7"];
// Dollars per million input and output tokens.
const TIERS = [
  ["nano", 0.05, 0.4],
  ["mini", 0.25, 2],
  ["base", 1, 4],
  ["pro", 3, 15],
  ["max", 15, 75],
] as const;

/** A generated catalogue of 5,000 models (10 providers × 10 families × 10 versions × 5 tiers). The id is a keyword, so typing it finds the model. */
const models: Model[] = PROVIDERS.flatMap(([provider, providerName]) =>
  FAMILIES.flatMap((family) =>
    VERSIONS.flatMap((version) =>
      TIERS.map(([tier, input, output]) => {
        const id = `${provider}/${family}-${version}-${tier}`;
        return {
          value: id,
          label: `${providerName} ${family[0]!.toUpperCase()}${family.slice(1)} ${version} ${tier}`,
          keywords: [id],
          price: `$${input} / $${output} per 1M`,
        };
      }),
    ),
  ),
);

const regions: ComboboxOption[] = [
  { value: "fra", label: "Frankfurt", keywords: ["eu-central", "germany"] },
  { value: "ams", label: "Amsterdam", keywords: ["eu-west", "netherlands"] },
  { value: "iad", label: "Virginia", keywords: ["us-east"] },
  { value: "sfo", label: "San Francisco", keywords: ["us-west"] },
  { value: "sin", label: "Singapore", keywords: ["ap-southeast"] },
  { value: "gru", label: "São Paulo", keywords: ["sa-east"], disabled: true },
];

const owners: ComboboxOption[] = [
  { value: "emma", label: "Emma Collins" },
  { value: "marcus", label: "Marcus Johnson" },
  { value: "ava", label: "Ava Mitchell" },
];

const SIZES = ["xs", "sm", "md", "lg"] as const;
const muted: CSSProperties = { color: "var(--pui-text-muted)", fontSize: "var(--pui-text-xs)" };

/** What pui adds: a 5,000-model catalogue with two-line rows, an error, the four sizes, and a hidden label in a toolbar. */
export function Examples() {
  const [model, setModel] = useState("anthropic/lyra-5-pro");
  const [region, setRegion] = useState("");
  return (
    <div style={{ ...type, display: "grid", gap: 28, width: "min(540px, 100%)" }}>
      <Combobox
        label="Model"
        name="model"
        options={models}
        value={model}
        onValueChange={setModel}
        placeholder="Search models"
        emptyMessage="No matching model"
        description="5,000 models. Type a name or an id; only the rows in view are drawn."
        renderOption={(option) => (
          <span style={{ display: "grid", gap: 2 }}>
            <span>{option.label}</span>
            <span style={muted}>
              {option.value} · {option.price}
            </span>
          </span>
        )}
      />
      <Combobox
        label="Region"
        options={regions}
        value={region}
        onValueChange={setRegion}
        placeholder="Search regions"
        description="Where new runs execute."
        error={region ? undefined : "Pick a region to deploy to."}
      />
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", alignItems: "start" }}>
        {SIZES.map((size) => (
          <Combobox key={size} label={`Size ${size}`} size={size} options={regions} defaultValue="fra" />
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, borderTop: "1px solid var(--pui-border)", paddingTop: 16 }}>
        <span style={{ ...muted, flex: "0 0 auto" }}>Runs owned by</span>
        <div style={{ width: 200 }}>
          <Combobox label="Owner" hideLabel size="xs" options={owners} placeholder="Anyone" />
        </div>
      </div>
    </div>
  );
}
