import { GenerationStats } from "@/components/pui/generation-stats/generation-stats";

const usage = { inputTokens: 1840, outputTokens: 412, ttftMs: 380, durationMs: 4200 };
const short = { inputTokens: 185, outputTokens: 39, ttftMs: 290, durationMs: 610 };

/**
 * A model with a known provider draws its mark; a local or custom deployment leaves `provider` out and shows its name
 * alone. A cheap model's short reply costs less than a hundredth of a cent and shows its significant digits
 * ($0.000038), while a free model reads $0.00.
 */
export function Examples() {
  return (
    <div style={{ display: "grid", gap: 12, width: "min(520px, 100%)" }}>
      <GenerationStats status="done" model={{ name: "Claude Sonnet 5.5", provider: "anthropic" }} usage={usage} />
      <GenerationStats status="done" model={{ name: "mock-chat", id: "mock-chat" }} usage={usage} />
      <GenerationStats status="done" model={{ name: "GPT-6 Luna", provider: "openai", id: "gpt-6-luna" }} usage={short}
        pricing={{ input: 0.1, output: 0.5 }} />
      <GenerationStats status="done" model={{ name: "Llama 8B (local)", id: "llama-local-8b" }} usage={short}
        pricing={{ input: 0, output: 0 }} />
    </div>
  );
}
