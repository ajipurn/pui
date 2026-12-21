# ai-chat

A full AI chat in one card. A slim header holds the chat menu, a model chip and a New chat button. The thread streams each reply as markdown, with a reasoning line that folds open, tool chips that open their sources or query, code blocks with Copy, and numbered citations that preview their source. People can copy, retry, rate, edit and stop replies; an edit or a retry adds a version of the turn, shown as a "2 / 2" switcher. The app streams replies through `respond`; the block owns the conversation tree, the reveal pacing and the scroll.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `respond` | `ChatRespond` | required | Streams one reply for the messages on screen, as an async iterable of events. The reply ends when the iterable finishes. Throw, or yield `{ type: "error", message }`, to fail it with a Retry. Stop, a new message and unmounting abort `signal`. |
| `models` | `ChatModel[]` | – | Models in the header's model menu. The block also uses them to name and mark the model of each reply. Without models and without `modelPicker`, the header has no model control. |
| `model` | `string` | – | Id of the selected model. Controlled: pair it with `onModelChange`, or with your own `modelPicker`. |
| `defaultModel` | `string` | first model | Id of the model selected first when `model` is not set. |
| `modelPicker` | `ReactNode` | – | Takes the place of the model chip and its menu, such as a pui `ModelPicker` with `layout="inline"` and `size="sm"`. |
| `chatId` | `string` | – | Identifies the open conversation. When it changes, the block drops all of its state, the composer draft included, and loads `initialMessages` and `title` again. You don't need a React `key`. |
| `initialMessages` | `AiChatMessage[]` | – | The open conversation, alternating user and assistant messages, read on mount and when `chatId` changes. A trailing user message is answered once the block first scrolls into view. |
| `title` | `string` | first words of the first message | Title of the open conversation. |
| `history` | `AiChatHistoryItem[]` | – | Earlier conversations in the chat menu, read on mount and listed under their `group`. Each opens settled at its latest message and keeps its own scroll position. Without `history`, the title is plain text with no menu. `history={[]}` keeps the menu with only New chat. |
| `suggestions` | `ChatSuggestion[]` | – | Up to three prompts in the empty state. |
| `greeting` | `string` | `"What are we working on?"` | Heading of the empty state. |
| `placeholder` | `string` | `"Ask anything"` | Composer placeholder. |
| `onAttach` | `(files: File[]) => Promise<ChatAttachment[]>` | – | Stores the files from one pick, drop or paste. The chips show a spinner until it resolves, then become the attachments it returns. A rejection marks the chips as failed and announces the reason. |
| `accept` | `string` | – | File types the composer takes, in the file input's `accept` format: MIME types, `type/*` wildcards and `.extensions`. The block passes it to the file input and filters dropped and pasted files with it. It announces each refused file. |
| `onMessagesChange` | `(messages: AiChatMessage[]) => void` | – | The visible branch each time it settles. See [Saving conversations](#saving-conversations). |
| `renderMeta` | `(message: AiChatMessage) => ReactNode` | – | Content at the end of a settled reply's actions row, such as pui `GenerationStats` or a link to the run. It is always visible and in the tab order. |
| `onFeedback` | `(message: AiChatMessage, value: ChatFeedback) => void` | – | A reply was rated, or its rating cleared (`null`). Without it, the thumbs are not shown. |
| `onModelChange` | `(model: ChatModel) => void` | – | A model was picked in the model menu. New replies use it; earlier replies keep the mark of the model that wrote them. |
| `onNewChat` | `() => void` | – | The New chat button or menu item was used. The block opens an empty chat itself. |
| `onApprove` | `(tool: ChatTool, message: AiChatMessage) => void` | – | A tool in `"approval"` was approved. `message` is the reply that holds the tool. |
| `onDeny` | `(tool: ChatTool, message: AiChatMessage) => void` | – | A tool in `"approval"` was denied. Pass `onApprove` and `onDeny` together to show the buttons. |
| `composer` | `boolean` | `true` | Draws the composer. With `false`, the app sends through `ref`, and the empty state shows the greeting without suggestions. See [One composer for several chats](#one-composer-for-several-chats). |
| `onBusyChange` | `(busy: boolean) => void` | – | A reply started, or settled once its text is all on screen. A reply stopped, a new `chatId` and unmounting also end it. |
| `ref` | `Ref<AiChatHandle>` | – | `send(text, attachments?)` sends in the open chat as the composer does, stopping a reply still on its way. `stop()` stops it. |
| `label` | `string` | `"AI chat"` | Accessible name of the card. Name each card when a page holds several. |
| `fill` | `boolean` | `false` | The root takes `height: 100%` instead of `var(--chat-height, 100dvh)`. See [Size](#size). |
| `className` | `string` | – | Added to the root. |

### Size

The block fills its container's width. By default its height is `var(--chat-height, 100dvh)`; set `--chat-height` to embed it in a smaller area. With `fill`, the root takes `height: 100%` and `min-height: 0`, so it fills a parent that has a height, or the room left in a flex column (it can shrink below its content). Set `--chat-column` (default `760px`) for the width of the conversation column. The root draws a hairline border and the surface radius; override them through `className` to run it edge to edge.

## Types

All exported from `ai-chat.tsx`.

```ts
type ChatRole = "user" | "assistant";
interface ChatModel { id: string; name: string; note?: string; mark?: ReactNode }  // note: the provider, right-aligned in the menu

interface ChatSource { title: string; url: string; domain?: string; snippet?: string; mark?: ReactNode }

type ChatToolStatus = "running" | "approval" | "done" | "error";
interface ChatTool {
  id: string;
  label: string;               // while it runs or waits for approval: "Searching the web"
  doneLabel?: string;          // once done: "Searched the web"
  status: ChatToolStatus;
  summary?: string;            // "4 sources", "40,213,880 rows"
  icon?: ReactNode;
  sources?: ChatSource[];      // a search lists its sources when opened
  input?: string;              // a query shows its input and output when opened
  output?: string;
}

interface ChatAttachment {
  id?: string;                 // the app's id for the stored file, from onAttach
  name: string;
  size?: number;
  type?: string;               // MIME type: "image/*" with a url shows as a thumbnail
  url?: string;                // where the stored file can be shown, from onAttach
}
type ChatReplyStatus = "thinking" | "streaming" | "done" | "stopped" | "error";

interface AiChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  model?: string;              // assistant: id of the model that wrote it
  reasoning?: string;          // markdown, like content
  thoughtFor?: number;         // seconds
  tools?: ChatTool[];
  sources?: ChatSource[];      // 1-based targets for [n] citations
  status?: ChatReplyStatus;
  error?: string;
  statusText?: string;         // the status line while the reply thinks or streams
  attachments?: ChatAttachment[];
}

type ChatStreamEvent =
  | { type: "reasoning"; delta: string }
  | { type: "reasoning-end"; seconds?: number }
  | { type: "tool"; tool: ChatTool }               // upserted by id
  | { type: "sources"; sources: ChatSource[] }     // replaces the reply's sources
  | { type: "text"; delta: string }
  | { type: "status"; text: string | null }       // sets the status line; null clears it
  | { type: "error"; message: string };

interface ChatRespondOptions {
  signal: AbortSignal;
  model: ChatModel | undefined;  // the selected model, when `models` has it
  replyId: string;               // id of the reply being written, the one renderMeta and onMessagesChange see
}
type ChatRespond = (messages: AiChatMessage[], options: ChatRespondOptions) => AsyncIterable<ChatStreamEvent>;

interface AiChatHistoryItem { id: string; title: string; group?: string; messages: AiChatMessage[] }
interface ChatSuggestion {
  label: string;
  prompt?: string;             // sent instead of the label
  icon?: ReactNode;
  onSelect?: () => void;       // runs right before the prompt is sent
}
type ChatFeedback = "up" | "down" | null;

interface AiChatHandle {
  send: (text: string, attachments?: ChatAttachment[]) => void;
  stop: () => void;
}
interface ChatComposerProps {
  busy: boolean;               // a reply is on its way: the send button stops it
  onSend: (text: string, attachments: ChatAttachment[]) => void;
  onStop: () => void;
  placeholder?: string;        // defaults to "Ask anything"
  onAttach?: (files: File[]) => Promise<ChatAttachment[]>;
  accept?: string;
  className?: string;
}
```

## Usage

```tsx
import type { CSSProperties } from "react";
import { AiChat, type ChatModel, type ChatRespond } from "@/components/pui/blocks/ai-chat/ai-chat";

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

## Workbench and agents

A playground or an agent page embeds the block in a panel of its own. The workbench in [the examples](../../src/demos/ai-chat-examples.tsx) uses each part of this section.

```tsx
import { useState } from "react";
import { AiChat, type ChatRespond } from "@/components/pui/blocks/ai-chat/ai-chat";
import { GenerationStats } from "@/components/pui/generation-stats/generation-stats";
import { ModelPicker } from "@/components/pui/blocks/model-picker/model-picker";

export function Playground({ conversation, respond }: { conversation: Conversation; respond: ChatRespond }) {
  const [model, setModel] = useState(conversation.model);
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <Toolbar onClear={conversation.clear} />
      <AiChat
        fill
        chatId={conversation.id}
        initialMessages={conversation.messages}
        respond={respond}
        model={model}
        modelPicker={<ModelPicker layout="inline" size="sm" models={models} providers={providers} value={model} onValueChange={setModel} />}
        onAttach={(files) => uploadAll(files)}
        accept="image/png,image/jpeg,image/gif,image/webp"
        onMessagesChange={conversation.save}
        renderMeta={(message) => conversation.usage[message.id] && <GenerationStats variant="inline" status="done" usage={conversation.usage[message.id]} />}
        onApprove={(tool) => runs.approve(tool.id)}
        onDeny={(tool) => runs.deny(tool.id)}
      />
    </div>
  );
}
```

### Model picker

Pass your picker as `modelPicker` and hold its value in `model`. The block then shows no model chip. `respond` gets `model` as a `ChatModel` only when `models` holds that id, so pass `models` too if you want each reply's head to show the mark of the model that wrote it. A reply records `model` whenever the block knows the selected id. A reply whose model is not in `models` shows no mark, and its head lines up with the reply text. The head shows only with a label ("Thinking", "Thought for Ns" or "Reasoning"), so a reply with no reasoning starts with its tool chips or text, and the mark never stands alone.

### Attachments

The **Attach files** button, a file dropped on the composer, and a pasted file all go through `onAttach`. The composer highlights while a file is dragged over it.

- While `onAttach` runs, each chip shows a spinner and the file name. **Send** is disabled, and its tooltip says why.
- When it resolves, the chips become the attachments it returns, in order.
- When it rejects, the chips show an error with **Remove**, and the block announces the reason. **Send** stays disabled until you remove them.
- Without `onAttach`, the chips keep `{ name, size, type }`, and `url` stays unset. Images get a local preview URL for the composer only. The block revokes it when the chip goes, when the message is sent, and on unmount.

An image (`type` starts with `image/`) shows as a thumbnail: in the composer from `url` or the local preview, and in the sent message from `url`. Sent images sit in a row above the bubble; other files show as chips. An image whose `url` fails to load shows as a chip. The user message that `respond` receives carries `attachments`, ids included.

### Saving conversations

`onMessagesChange` receives the visible branch, the same list `respond` gets. The block calls it when a message is sent, when a reply finishes (`done`, `stopped` or `error`), after an edit, a retry, a version switch or a chat switch, and with `[]` after New chat. It never calls it per streamed chunk. A reply still on its way is left out, so a saved conversation that ends in a question is answered again when it loads.

Messages are plain data, except for `ChatTool.icon` and `ChatSource.mark`, which are React nodes. Leave those out when you store messages, for example with a `JSON.stringify` replacer that drops values `isValidElement` accepts. Once reloaded, those tool chips show the default icon.

To tie your own data to a reply, such as usage for `GenerationStats` or the id of an agent run, key it by `options.replyId` in `respond`. That id is the `id` of the message that `renderMeta` and `onMessagesChange` see. To start over, give the block a new `chatId` and the messages to load.

### Meta under a reply

`renderMeta` renders at the end of a settled reply's actions row, after Copy, Retry and the thumbs. It is muted, takes the rest of the row and ends at its end. Below a 560px card it moves to its own line under the actions. The actions show on hover, but the meta is always visible and stays in the tab order, so a link to the run's page is always reachable. It renders for done, stopped and failed replies.

### Approvals and the status line

A tool in `"approval"` shows its `label`, an "Awaiting approval" note, and **Approve** and **Deny** buttons that call `onApprove` and `onDeny`. After a click, the clicked button shows a spinner, and both wait until the stream upserts the tool with another status. Without both callbacks, the chip shows the note and no buttons. A stopped or failed reply shows no buttons, because its stream is gone. The block announces "Approval needed: label" when a tool enters approval.

```ts
yield { type: "tool", tool: { id: "deploy", label: "Deploy web to staging", status: "approval", input: "deploy web --env staging" } };
await approvals.wait("deploy", signal); // resolved from onApprove or onDeny
yield { type: "status", text: "The worker is offline: runs wait in the queue" };
await queue.ready(signal);
yield { type: "status", text: null };
yield { type: "tool", tool: { id: "deploy", label: "Deploying web to staging", doneLabel: "Deployed web to staging", status: "running" } };
```

A `status` event sets the reply's `statusText`: a muted line with a clock under the reply head (or at the top of a reply with no head), shown while the reply thinks or streams. `null` clears it, and a reply that settles drops it.

### Suggestions

`onSelect` runs right before the suggestion's prompt is sent. State it sets, such as the selected model, applies to that prompt.

### One composer for several chats

A compare view sends one message to two chats, each with its own model and `respond`. Draw the chats with `composer={false}` and one `ChatComposer` under them. `ChatComposer` is the block's composer on its own: the same field, attachments, drop zone and Send/Stop button, at its parent's width. It announces refused and failed files itself; each chat announces its own replies.

```tsx
import { AiChat, ChatComposer, type AiChatHandle } from "@/components/pui/blocks/ai-chat/ai-chat";

function Compare({ models, respondA, respondB }: CompareProps) {
  const a = useRef<AiChatHandle>(null);
  const b = useRef<AiChatHandle>(null);
  const [busyA, setBusyA] = useState(false);
  const [busyB, setBusyB] = useState(false);
  return (
    <div className="compare">
      <div className="pair">
        <AiChat ref={a} label="Chat A" composer={false} fill respond={respondA} models={models} onBusyChange={setBusyA} />
        <AiChat ref={b} label="Chat B" composer={false} fill respond={respondB} models={models} onBusyChange={setBusyB} />
      </div>
      <ChatComposer
        busy={busyA || busyB}
        onSend={(text, attachments) => {
          a.current?.send(text, attachments);
          b.current?.send(text, attachments);
        }}
        onStop={() => {
          a.current?.stop();
          b.current?.stop();
        }}
      />
    </div>
  );
}
```

`onSend` gets the attachments after their uploads finish, so both chats share the same stored files. Give each card its own `label`, so screen readers tell the two regions apart.

## Behavior

- **Versions.** The conversation is a tree. An edit (new text) or a Retry (same text, new reply) adds a version of that turn and makes it active, with nothing after it yet. Later turns belong to the version they followed, so Previous brings them back. `respond` receives the visible branch only.
- **Streaming.** Each reply moves `thinking` → `streaming` → `done`, `stopped` or `error`. `reasoning` deltas append, `reasoning-end` sets "Thought for Ns" (measured when `seconds` is absent), `tool` upserts by id, `sources` replaces, `text` appends. Text that arrives faster than the reveal clock waits in a buffer.
- **Reveal.** A requestAnimationFrame clock shows three or four whole words every 34ms while a reply streams. Each chunk is its own span that fades in once over 150ms; list markers, code fences and inline code never show before their first word. The reply settles into plain text 240ms after its last chunk.
- **Stop.** The composer's send button becomes Stop while a reply streams; Escape in the composer stops it too. A stopped reply keeps the text that was on screen and ends with "Stopped". Sending a new message stops the reply on its way.
- **Markdown.** Paragraphs, ordered and bulleted lists, short headings, `**bold**`, `` `inline code` ``, fenced code blocks (with light colouring for SQL, JavaScript and TypeScript) and `[n]` citations into the reply's `sources`. A citation with no matching source shows as a plain number. Send sources before the text that cites them. The opened reasoning renders the same markdown in its muted style; bold part titles and headings stand out at the text's size.
- **Scroll.** The thread scrolls inside the card and follows new text on a soft glide while it is at the bottom. Scrolling up releases it and shows Jump to latest. The last turn fills the view, so a new question starts at the top and its reply streams below it.
- **Chats.** The open chat and `history` are listed in the title menu under their groups; the open chat joins the first history group. Switching restores each chat's tree and scroll position and never replays a finished reply. New chat opens the empty state with the greeting and suggestions.
- **Keyboard.** Enter sends, Shift+Enter adds a line, Escape stops a reply or cancels an edit. The menus follow the pui dropdown menu: arrows move, Enter picks, Escape closes and returns focus to the chip.
- **Accessibility.** The card is a section named "AI chat"; each turn is an article, busy while its reply thinks or streams. A polite status line announces a reply starting, finishing, stopping or failing, model and chat changes, copies and ratings, attached, refused and failed files, and tools that need approval. The reasoning line and tool chips are disclosures with `aria-expanded`. Citations are links named "Source 2: title, domain" whose preview opens on hover or keyboard focus. The thumbs expose `aria-pressed`, and the version switcher is a group named "Version 2 of 2".
- **Motion.** Labels crossfade (100ms out, 150ms in from 2px) while their chip springs to the new width; reasoning, tool details, the status line and attachments fold open by height; switching chats fades the thread out and back in. Under reduced motion the fades, travel, smooth scrolling and the spinner stop; every state and announcement stays.
- **Touch and narrow cards.** Message actions show on hover, on keyboard focus and under the latest reply, and always on touch screens. Gutters, bubble width and the source list adapt to the card's own width; below 340px the model chip shows only its mark.

## Changed in v0.5.2

- `composer={false}`, a `ref` with `send` and `stop`, and `onBusyChange` let the app send from outside the block. `ChatComposer` draws the block's composer on its own, so one composer can send to two chats side by side.
- `label` names the card. It defaults to "AI chat", as before.
- An empty chat no longer shows a scrollbar for the 4px its opening animation moved.

## Changed in v0.5.1

- A reply's head shows only with a "Thinking", "Thought for Ns" or "Reasoning" label. Before, a reply whose model was in `models` kept a head with the mark alone above the answer when its provider sent no reasoning.
- A reply's reasoning renders as markdown, like its content. Reasoning summaries that open each part with a bold title no longer show the asterisks.

## Changed in v0.5.0

- The header's chat menu, model chip and New chat button are `--pui-control-height-sm` tall with `--pui-radius-sm` corners, so a `modelPicker` sized `sm` lines up with them. They are pills only when the theme's radius is full.
