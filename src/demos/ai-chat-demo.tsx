import type { CSSProperties } from "react";
import { AiChat } from "@/components/pui/blocks/ai-chat/ai-chat";
import { sampleHistory, sampleMessages, sampleModels, sampleSuggestions } from "./data/ai-chat";
import { simulateRespond } from "./ai-chat-simulation";

/** The preview's replies are simulated: `simulateRespond` streams scripted answers. The wrapper sets the block's size. Ratings have nowhere to go here, but `onFeedback` keeps the thumbs. */
export function AiChatDemo() {
  return (
    <div style={{ width: "min(864px, 100%)", "--chat-height": "720px" } as CSSProperties}>
      <AiChat
        respond={simulateRespond}
        models={sampleModels}
        defaultModel="claude-opus-5-5"
        title="Add region to orders"
        initialMessages={sampleMessages}
        history={sampleHistory}
        suggestions={sampleSuggestions}
        onFeedback={() => {}}
      />
    </div>
  );
}
