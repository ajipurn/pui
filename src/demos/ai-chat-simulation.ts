// The preview's model: scripted replies streamed the way a real API sends them (reasoning, tool updates, sources, then
// text in uneven deltas), stopping as soon as the block aborts the signal.
import type { ChatRespond, ChatStreamEvent, ChatTool } from "@/components/pui/blocks/ai-chat/ai-chat";
import { BACKFILL_ANSWER, MIGRATION_ANSWER, migrationSources, queryTool, searchTool } from "./data/ai-chat";

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason);
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal.addEventListener("abort", onAbort, { once: true });
  });

/** Splits text into deltas of two to five words, as a model's stream arrives. Seeded, so a reply streams the same way each time. */
function split(text: string, seed: number) {
  const parts: string[] = [];
  const words = text.match(/\S+\s*/g) ?? [];
  let s = seed % 2147483646 + 1;
  for (let i = 0; i < words.length; ) {
    s = (s * 16807) % 2147483647;
    const n = 2 + (s % 4);
    parts.push(words.slice(i, i + n).join(""));
    i += n;
  }
  return parts;
}

interface Script {
  reasoning: string;
  seconds: number;
  tool?: ChatTool;
  toolMs?: number;
  sources?: typeof migrationSources;
  text: string;
  error?: string;
}

const GENERIC = `Here's a short plan for that.

1. **Measure first.** Capture the current numbers, so you can tell whether a change helped.
2. **Change one thing at a time,** and keep each step small enough to roll back.
3. **Watch the effect** on latency, errors and replication lag before you take the next step.

Tell me the table sizes and the traffic you expect, and I can make this specific.`;

const asked = new Map<string, number>();

function scriptFor(question: string): Script {
  const q = question.toLowerCase();
  const times = (asked.get(q) ?? 0) + 1;
  asked.set(q, times);
  if (/backfill/.test(q) && /5,?000|batch/.test(q))
    return {
      reasoning: "40,213,880 rows at 5,000 per batch is 8,043 batches. Each batch is a short indexed UPDATE plus a pause for the replicas, about 170 ms in all.",
      seconds: 2,
      tool: queryTool,
      toolMs: 900,
      text: times > 1 ? BACKFILL_ANSWER.replace(/^About 23 minutes\. [^\n]*/, "Just under 23 minutes, at about 170 ms for each of the 8,043 batches.") : BACKFILL_ANSWER,
    };
  if (/not null|non-null|region/.test(q))
    return {
      reasoning: "A bare ADD COLUMN is catalog-only. The slow part is SET NOT NULL, which can skip its scan when a validated CHECK already proves there are no nulls.",
      seconds: 4,
      tool: searchTool,
      toolMs: 1100,
      sources: migrationSources,
      text: MIGRATION_ANSWER,
    };
  if (/\b(error|fail)/.test(q))
    return { reasoning: "Looking into it.", seconds: 1, text: "", error: "The model is overloaded. Try again in a moment." };
  return { reasoning: "A general question: give a short, safe plan and ask for the numbers that would make it specific.", seconds: 1, text: GENERIC };
}

/** Streams a scripted reply to the last message. */
export const simulateRespond: ChatRespond = async function* (messages, { signal }): AsyncGenerator<ChatStreamEvent> {
  const question = messages.at(-1)?.content ?? "";
  const script = scriptFor(question);
  const seed = question.length + 7;
  for (const delta of split(script.reasoning, seed)) {
    await wait(55, signal);
    yield { type: "reasoning", delta };
  }
  await wait(300, signal);
  yield { type: "reasoning-end", seconds: script.seconds };
  if (script.error) {
    await wait(400, signal);
    yield { type: "error", message: script.error };
    return;
  }
  if (script.tool) {
    const { id, label, doneLabel, icon } = script.tool;
    yield { type: "tool", tool: { id, label, doneLabel, icon, status: "running" } };
    await wait(script.toolMs ?? 800, signal);
    yield { type: "tool", tool: script.tool };
  }
  if (script.sources) yield { type: "sources", sources: script.sources };
  await wait(250, signal);
  for (const delta of split(script.text, seed)) {
    await wait(36, signal);
    yield { type: "text", delta };
  }
};
