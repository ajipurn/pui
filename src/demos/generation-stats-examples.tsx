import { GenerationStats } from "@/components/pui/generation-stats/generation-stats";

const usage = { inputTokens: 1840, outputTokens: 412, ttftMs: 380, durationMs: 4200 };

/** A model with a known provider draws its mark; a local or custom deployment leaves `provider` out and shows its name alone. */
export function Examples() {
  return (
    <div style={{ display: "grid", gap: 12, width: "min(521.625px, 100%)" }}>
      <GenerationStats status="done" model={{ name: "Claude Sonnet 5.5", provider: "anthropic" }} usage={usage} />
      <GenerationStats status="done" model={{ name: "mock-chat", id: "mock-chat" }} usage={usage} />
    </div>
  );
}
