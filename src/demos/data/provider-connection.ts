// Sample kinds and a simulated test for the provider-connection gallery entry. The block itself holds no data.
import type { ConnectionDraft, ConnectionField, ConnectionKind, StoredConnection, TestResult } from "@/components/pui/blocks/provider-connection/provider-connection";

const REGIONS = ["us-east-1", "us-west-2", "eu-central-1", "ap-southeast-1"].map((value) => ({ value, label: value }));

export const KINDS: ConnectionKind[] = [
  {
    id: "openai",
    label: "OpenAI",
    description: "GPT models through the OpenAI API.",
    fields: [
      { id: "apiKey", type: "secret", label: "API key", placeholder: "sk-…", required: true, full: true },
      { id: "organization", type: "text", label: "Organization", placeholder: "org-…", description: "Optional. Bills a specific organization." },
    ],
  },
  {
    id: "openai-compatible",
    label: "OpenAI-compatible",
    description: "Any server that speaks the OpenAI API, such as vLLM or LiteLLM.",
    fields: [
      { id: "baseUrl", type: "url", label: "Base URL", placeholder: "https://llm.example.com/v1", required: true, full: true },
      { id: "apiKey", type: "secret", label: "API key", placeholder: "Optional for a local server", boundTo: ["baseUrl"] },
    ],
  },
  {
    id: "bedrock",
    label: "Amazon Bedrock",
    description: "Models on AWS, through Converse or a Mantle endpoint.",
    fields: [
      {
        id: "api", type: "segmented", label: "API", full: true, default: "converse",
        options: [{ value: "converse", label: "Converse" }, { value: "mantle", label: "Mantle" }],
      },
      { id: "accessKeyId", type: "text", label: "Access key ID", placeholder: "AKIA…", required: true, when: { field: "api", is: "converse" } },
      { id: "secretAccessKey", type: "secret", label: "Secret access key", required: true, when: { field: "api", is: "converse" } },
      { id: "region", type: "select", label: "Region", options: REGIONS, when: { field: "api", is: "converse" } },
      {
        id: "mantleUrl", type: "url", label: "Endpoint URL", placeholder: "https://bedrock-mantle.us-east-1.api.aws/v1",
        required: true, full: true, when: { field: "api", is: "mantle" },
      },
      { id: "mantleKey", type: "secret", label: "API key", required: true, boundTo: ["mantleUrl"], when: { field: "api", is: "mantle" } },
    ],
  },
  {
    id: "foundry",
    label: "Microsoft Foundry",
    description: "Deployments in an Azure AI Foundry resource.",
    modelsField: "deployments",
    fields: [
      { id: "endpoint", type: "url", label: "Endpoint", placeholder: "https://my-resource.openai.azure.com", required: true, full: true },
      { id: "apiKey", type: "secret", label: "API key", required: true, boundTo: ["endpoint"], full: true },
      {
        id: "deployments", type: "tags", label: "Deployments", placeholder: "Add a deployment name", required: true,
        description: "Foundry can't list them: type each deployment's name and press Enter.",
      },
    ],
  },
  {
    id: "ollama",
    label: "Ollama",
    description: "Models running on your own machine.",
    fields: [{ id: "baseUrl", type: "url", label: "Base URL", default: "http://localhost:11434", required: true, full: true }],
  },
];

/** A field of the app's own, after every kind's. */
export const PRICING: ConnectionField = {
  id: "pricing", type: "select", label: "Pricing catalog", full: true, default: "models-dev",
  description: "Where the app reads model prices from.",
  options: [{ value: "models-dev", label: "models.dev" }, { value: "none", label: "Don't price this connection" }],
};

export const STORED: StoredConnection[] = [
  {
    kind: "openai-compatible",
    name: "Team vLLM",
    enabled: true,
    values: { baseUrl: "https://llm.northwind.dev/v1", pricing: "none" },
    secrets: { apiKey: "nw-…7f21" },
    models: ["meta-llama/Llama-3.3-70B-Instruct", "Qwen/Qwen2.5-Coder-32B-Instruct", "mistralai/Mistral-Small-24B-Instruct-2501"],
  },
  {
    kind: "foundry",
    name: "Production Foundry",
    enabled: false,
    values: { endpoint: "https://northwind-prod.openai.azure.com", deployments: ["gpt-4o-prod", "o3-mini-eval"], pricing: "models-dev" },
    secrets: { apiKey: "…3456" },
  },
];

const LISTS: Record<string, string[]> = {
  openai: ["gpt-4.1", "gpt-4.1-mini", "gpt-4o", "gpt-4o-mini", "o3", "o3-mini", "o4-mini", "text-embedding-3-large", "text-embedding-3-small",
    "whisper-1", "tts-1", "dall-e-3", "gpt-image-1", "omni-moderation-latest"],
  "openai-compatible": ["meta-llama/Llama-3.3-70B-Instruct", "Qwen/Qwen2.5-Coder-32B-Instruct"],
  bedrock: ["anthropic.claude-sonnet-4", "meta.llama3-3-70b-instruct-v1:0", "amazon.nova-pro-v1:0", "mistral.mistral-large-2407-v1:0"],
  ollama: ["llama3.2:3b", "qwen2.5-coder:7b"],
};

const wait = (ms: number, signal: AbortSignal) => new Promise<void>((resolve, reject) => {
  const timer = setTimeout(resolve, ms);
  signal.addEventListener("abort", () => { clearTimeout(timer); reject(signal.reason); }, { once: true });
});

/** A simulated test: a key or URL containing "wrong" fails, as a real provider would reject it. */
export async function sampleTest(draft: ConnectionDraft, { signal }: { signal: AbortSignal }): Promise<TestResult> {
  await wait(900, signal);
  const rejected = Object.values(draft.values).some((value) => typeof value === "string" && value.includes("wrong"));
  if (rejected) return { ok: false, message: "401 Unauthorized: the provider rejected the key." };
  if (draft.kind === "foundry") return { ok: true, message: `The key works for ${draft.models.length} deployments.` };
  const models = LISTS[draft.kind] ?? [];
  return { ok: true, message: `Connected. The provider lists ${models.length} models.`, models };
}
