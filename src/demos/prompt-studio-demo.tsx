import { PromptStudio } from "@/components/pui/blocks/prompt-studio/prompt-studio";

/** The block renders its own sample prompt; the wrapper matches the docs preview's width. */
export function PromptStudioDemo() {
  return (
    <div style={{ width: "min(784px, 100%)" }}>
      <PromptStudio />
    </div>
  );
}
