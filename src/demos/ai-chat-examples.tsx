import { IconBug, IconRocket, IconScript } from "@tabler/icons-react";
import { createElement, isValidElement, useCallback, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AiChat, ChatComposer, type AiChatHandle, type AiChatMessage, type ChatModel, type ChatSuggestion } from "@/components/pui/blocks/ai-chat/ai-chat";
import { ModelPicker } from "@/components/pui/blocks/model-picker/model-picker";
import { Button } from "@/components/pui/button/button";
import { GenerationStats, type GenerationProvider } from "@/components/pui/generation-stats/generation-stats";
import { featured, models as pickerModels, providers } from "./data/model-picker";
import { createWorkbench, simulateRespond, simulateUpload, type ReplyStats } from "./ai-chat-simulation";

const STORE = "pui-ai-chat-workbench";
const ACCEPT = "image/png,image/jpeg,image/gif,image/webp";

const panel: CSSProperties = { display: "flex", flexDirection: "column", gap: 8, width: "min(864px, 100%)", height: 640 };
const stack: CSSProperties = { display: "flex", flexDirection: "column", gap: 40, width: "min(864px, 100%)" };
const pair: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 8, flex: "1 1 auto", minHeight: 0 };
const bar: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

interface Saved {
  messages: AiChatMessage[];
  /** By reply id, the one `respond` gets as `replyId`. */
  stats: Record<string, ReplyStats>;
}

function load(): Saved {
  try {
    const raw = localStorage.getItem(STORE);
    if (raw) return JSON.parse(raw) as Saved;
  } catch {
    // A store that can't be read starts empty.
  }
  return { messages: [], stats: {} };
}

/** Tool icons and source marks are React nodes, which JSON can't hold; once reloaded, the chips show their default icons. */
const plain = (messages: AiChatMessage[]): AiChatMessage[] =>
  JSON.parse(JSON.stringify(messages, (_, value: unknown) => (isValidElement(value) ? undefined : value)));

/** The picker's models as chat models, so each reply's head shows the mark of the model that wrote it. */
const chatModels: ChatModel[] = pickerModels.map((model) => {
  const provider = providers.find((p) => p.id === model.provider);
  const Mark = model.mark ?? provider?.mark;
  return {
    id: model.id,
    name: model.name,
    note: provider?.name,
    mark: Mark ? createElement(Mark, { style: { color: model.color ?? provider?.color } }) : undefined,
  };
});

/**
 * A workbench in a fixed-height panel, the way an app's playground or agent page embeds the block: `fill`, a
 * ModelPicker in the header, no chat menu, image uploads, usage and a trace link under each reply, a deploy that asks
 * for approval and waits in the queue, and the conversation saved in this browser until Clear.
 */
export function Examples() {
  return (
    <div style={stack}>
      <Workbench />
      <Compare />
    </div>
  );
}

function Workbench() {
  const [chat, setChat] = useState(() => ({ id: 0, saved: load() }));
  const stats = useRef(new Map(Object.entries(chat.saved.stats)));
  const [modelId, setModelId] = useState("claude-sonnet-5-5");
  const workbench = useMemo(() => createWorkbench((replyId, value) => stats.current.set(replyId, value)), []);

  const save = useCallback((messages: AiChatMessage[]) => {
    const kept = plain(messages);
    const byReply = Object.fromEntries(kept.flatMap((message) => (stats.current.has(message.id) ? [[message.id, stats.current.get(message.id)!]] : [])));
    localStorage.setItem(STORE, JSON.stringify({ messages: kept, stats: byReply } satisfies Saved));
  }, []);

  const clear = () => {
    localStorage.removeItem(STORE);
    stats.current.clear();
    setChat((current) => ({ id: current.id + 1, saved: { messages: [], stats: {} } }));
  };

  const renderMeta = useCallback((message: AiChatMessage): ReactNode => {
    const run = stats.current.get(message.id);
    const model = pickerModels.find((m) => m.id === message.model);
    const price = model?.price;
    return (
      <>
        {run && (
          <GenerationStats
            variant="inline"
            status="done"
            model={model && { name: model.shortName ?? model.name, provider: model.provider as GenerationProvider, id: model.id }}
            pricing={price?.input != null && price.output != null ? { input: price.input, output: price.output } : undefined}
            usage={run.usage}
            speedSamples={run.speedSamples}
          />
        )}
        <a href={`https://example.com/runs/${message.id}`} target="_blank" rel="noreferrer">
          Trace
        </a>
      </>
    );
  }, []);

  // Each suggestion picks the model that suits it before its prompt is sent.
  const suggestions = useMemo<ChatSuggestion[]>(
    () => [
      { label: "Deploy the fix to staging", icon: createElement(IconRocket, { strokeWidth: 1.8 }), onSelect: () => setModelId("claude-opus-5-5") },
      { label: "Draft release notes for 0.4.8", icon: createElement(IconScript, { strokeWidth: 1.8 }), onSelect: () => setModelId("claude-haiku-5-5") },
      { label: "Why does the build cache miss?", icon: createElement(IconBug, { strokeWidth: 1.8 }), onSelect: () => setModelId("gpt-6.1-sol") },
    ],
    [],
  );

  return (
    <div style={panel}>
      <div style={bar}>
        <span>Saved in this browser</span>
        <Button size="sm" variant="secondary" onClick={clear}>
          Clear
        </Button>
      </div>
      <AiChat
        fill
        chatId={`workbench-${chat.id}`}
        initialMessages={chat.saved.messages}
        respond={workbench.respond}
        models={chatModels}
        model={modelId}
        modelPicker={
          <ModelPicker
            layout="inline"
            size="sm"
            models={pickerModels}
            providers={providers}
            featured={featured}
            value={modelId}
            onValueChange={setModelId}
          />
        }
        greeting="What should we try?"
        suggestions={suggestions}
        onAttach={simulateUpload}
        accept={ACCEPT}
        onMessagesChange={save}
        renderMeta={renderMeta}
        onApprove={(tool) => workbench.decide(tool.id, "approve")}
        onDeny={(tool) => workbench.decide(tool.id, "deny")}
      />
    </div>
  );
}

const SIDES = [
  { label: "Chat A", model: "claude-opus-5-5" },
  { label: "Chat B", model: "gpt-6.1-sol" },
];

/**
 * A compare view: two chats side by side, each with its own model, and one ChatComposer under them. The chats draw
 * no composer; the page sends each message to both through their refs, and shows Stop while either still replies.
 */
function Compare() {
  const chats = useRef<(AiChatHandle | null)[]>([]);
  const [busy, setBusy] = useState(() => SIDES.map(() => false));
  const [modelIds, setModelIds] = useState(() => SIDES.map((side) => side.model));

  return (
    <div style={panel}>
      <div style={bar}>
        <span>Compare two models</span>
      </div>
      <div style={pair}>
        {SIDES.map((side, i) => (
          <AiChat
            key={side.label}
            ref={(handle) => {
              chats.current[i] = handle;
            }}
            label={side.label}
            fill
            composer={false}
            respond={simulateRespond}
            models={chatModels}
            model={modelIds[i]}
            onModelChange={(model) => setModelIds((ids) => ids.map((id, j) => (j === i ? model.id : id)))}
            greeting={chatModels.find((model) => model.id === modelIds[i])?.name}
            onBusyChange={(value) => setBusy((all) => all.map((was, j) => (j === i ? value : was)))}
          />
        ))}
      </div>
      <ChatComposer
        placeholder="Ask both models"
        busy={busy.some(Boolean)}
        onSend={(text, attachments) => chats.current.forEach((chat) => chat?.send(text, attachments))}
        onStop={() => chats.current.forEach((chat) => chat?.stop())}
      />
    </div>
  );
}
