# ai-chat

A full AI chat in one card. A slim header holds the chat menu, a model chip and a New chat button. The thread streams each reply as markdown, with a reasoning line that folds open, tool chips that open their sources or query, code blocks with Copy, and numbered citations that preview their source. People can copy, retry, rate, edit and stop replies; an edit or a retry adds a version of the turn, shown as a "2 / 2" switcher. The app streams replies through `respond`; the block owns the conversation tree, the reveal pacing and the scroll.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `respond` | `ChatRespond` | required | Streams one reply for the messages on screen, as an async iterable of events. The reply ends when the iterable finishes. Throw, or yield `{ type: "error", message }`, to fail it with a Retry. Stop, a new message and unmounting abort `signal`. |
| `models` | `ChatModel[]` | required | Models in the header menu; at least one. |
| `defaultModel` | `string` | first model | Id of the model selected first. |
| `initialMessages` | `AiChatMessage[]` | – | The open conversation, alternating user and assistant messages, read on mount. A trailing user message is answered once the block first scrolls into view. |
| `title` | `string` | first words of the first message | Title of the open conversation. |
| `history` | `AiChatHistoryItem[]` | – | Earlier conversations in the chat menu, read on mount and listed under their `group`. Each opens settled at its latest message and keeps its own scroll position. |
| `suggestions` | `ChatSuggestion[]` | – | Up to three prompts in the empty state. |
| `greeting` | `string` | `"What are we working on?"` | Heading of the empty state. |
| `placeholder` | `string` | `"Ask anything"` | Composer placeholder. |
| `onFeedback` | `(message: AiChatMessage, value: ChatFeedback) => void` | – | A reply was rated, or its rating cleared (`null`). |
| `onModelChange` | `(model: ChatModel) => void` | – | A model was picked. New replies use it; earlier replies keep the mark of the model that wrote them. |
| `onNewChat` | `() => void` | – | The New chat button or menu item was used. The block opens an empty chat itself. |
| `className` | `string` | – | Added to the root. |

The block fills its container's width and `var(--chat-height, 100dvh)` of height. Set `--chat-height` to embed it in a smaller area and `--chat-column` (default `760px`) for the width of the conversation column. The root draws a hairline border and the surface radius; override them through `className` to run it edge to edge.

## Types

All exported from `ai-chat.tsx`.

```ts
type ChatRole = "user" | "assistant";
interface ChatModel { id: string; name: string; note?: string; mark?: ReactNode }  // note: the provider, right-aligned in the menu

interface ChatSource { title: string; url: string; domain?: string; snippet?: string; mark?: ReactNode }

type ChatToolStatus = "running" | "done" | "error";
interface ChatTool {
  id: string;
  label: string;               // while it runs: "Searching the web"
  doneLabel?: string;          // once done: "Searched the web"
  status: ChatToolStatus;
  summary?: string;            // "4 sources", "40,213,880 rows"
  icon?: ReactNode;
  sources?: ChatSource[];      // a search lists its sources when opened
  input?: string;              // a query shows its input and output when opened
  output?: string;
}

interface ChatAttachment { name: string; size?: number; type?: string }
type ChatReplyStatus = "thinking" | "streaming" | "done" | "stopped" | "error";

interface AiChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  model?: string;              // assistant: id of the model that wrote it
  reasoning?: string;
  thoughtFor?: number;         // seconds
  tools?: ChatTool[];
  sources?: ChatSource[];      // 1-based targets for [n] citations
  status?: ChatReplyStatus;
  error?: string;
  attachments?: ChatAttachment[];
}

type ChatStreamEvent =
  | { type: "reasoning"; delta: string }
  | { type: "reasoning-end"; seconds?: number }
  | { type: "tool"; tool: ChatTool }               // upserted by id
  | { type: "sources"; sources: ChatSource[] }     // replaces the reply's sources
  | { type: "text"; delta: string }
  | { type: "error"; message: string };

type ChatRespond = (messages: AiChatMessage[], options: { signal: AbortSignal; model: ChatModel }) => AsyncIterable<ChatStreamEvent>;

interface AiChatHistoryItem { id: string; title: string; group?: string; messages: AiChatMessage[] }
interface ChatSuggestion { label: string; prompt?: string; icon?: ReactNode }  // sends prompt, or the label
type ChatFeedback = "up" | "down" | null;
```

## Usage

```tsx
import type { CSSProperties } from "react";
import { AiChat, type ChatModel, type ChatRespond } from "pui/ai-chat";

// Map your API's stream onto chat events. Text can arrive in any chunk size; the block paces it.
const respond: ChatRespond = async function* (messages, { signal, model }) {
  const response = await fetch("/api/chat", {
    method: "POST",
    body: JSON.stringify({ model: model.id, messages: messages.map(({ role, content }) => ({ role, content })) }),
    signal,
  });
  const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return;
    yield { type: "text", delta: value };
  }
};

export function SupportChat({ models }: { models: ChatModel[] }) {
  return (
    <div style={{ "--chat-height": "640px" } as CSSProperties}>
      <AiChat respond={respond} models={models} onFeedback={(message, value) => track("reply_feedback", { id: message.id, value })} />
    </div>
  );
}
```

## Behavior

- **Versions.** The conversation is a tree. An edit (new text) or a Retry (same text, new reply) adds a version of that turn and makes it active, with nothing after it yet. Later turns belong to the version they followed, so Previous brings them back. `respond` receives the visible branch only.
- **Streaming.** Each reply moves `thinking` → `streaming` → `done`, `stopped` or `error`. `reasoning` deltas append, `reasoning-end` sets "Thought for Ns" (measured when `seconds` is absent), `tool` upserts by id, `sources` replaces, `text` appends. Text that arrives faster than the reveal clock waits in a buffer.
- **Reveal.** A requestAnimationFrame clock shows three or four whole words every 34ms while a reply streams. Each chunk is its own span that fades in once over 150ms; list markers, code fences and inline code never show before their first word. The reply settles into plain text 240ms after its last chunk.
- **Stop.** The composer's send button becomes Stop while a reply streams; Escape in the composer stops it too. A stopped reply keeps the text that was on screen and ends with "Stopped". Sending a new message stops the reply on its way.
- **Markdown.** Paragraphs, ordered and bulleted lists, short headings, `**bold**`, `` `inline code` ``, fenced code blocks (with light colouring for SQL, JavaScript and TypeScript) and `[n]` citations into the reply's `sources`. A citation with no matching source shows as a plain number. Send sources before the text that cites them.
- **Scroll.** The thread scrolls inside the card and follows new text on a soft glide while it is at the bottom. Scrolling up releases it and shows Jump to latest. The last turn fills the view, so a new question starts at the top and its reply streams below it.
- **Chats.** The open chat and `history` are listed in the title menu under their groups; the open chat joins the first history group. Switching restores each chat's tree and scroll position and never replays a finished reply. New chat opens the empty state with the greeting and suggestions.
- **Keyboard.** Enter sends, Shift+Enter adds a line, Escape stops a reply or cancels an edit. The menus follow the pui dropdown menu: arrows move, Enter picks, Escape closes and returns focus to the chip.
- **Accessibility.** The card is a section named "AI chat"; each turn is an article, busy while its reply thinks or streams. A polite status line announces a reply starting, finishing, stopping or failing, model and chat changes, copies and ratings. The reasoning line and tool chips are disclosures with `aria-expanded`. Citations are links named "Source 2: title, domain" whose preview opens on hover or keyboard focus. The thumbs expose `aria-pressed`, and the version switcher is a group named "Version 2 of 2".
- **Motion.** Labels crossfade (100ms out, 150ms in from 2px) while their chip springs to the new width; reasoning, tool details and attachments fold open by height; switching chats fades the thread out and back in. Under reduced motion the fades, travel, smooth scrolling and the spinner stop; every state and announcement stays.
- **Touch and narrow cards.** Message actions show on hover, on keyboard focus and under the latest reply, and always on touch screens. Gutters, bubble width and the source list adapt to the card's own width; below 340px the model chip shows only its mark.
