// The preview's model: scripted replies streamed the way a real API sends them (reasoning, tool updates, sources, then
// text in uneven deltas), stopping as soon as the block aborts the signal.
import { IconBan, IconRocket } from "@tabler/icons-react";
import { createElement } from "react";
import type { ChatAttachment, ChatRespond, ChatStreamEvent, ChatTool } from "@/components/pui/blocks/ai-chat/ai-chat";
import type { GenerationUsage } from "@/components/pui/generation-stats/generation-stats";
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
      reasoning: "**Counting the batches**\n\n40,213,880 rows at 5,000 per batch is 8,043 batches. Each batch is a short indexed UPDATE plus a pause for the replicas, about 170 ms in all.",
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

// The workbench example: an agent that asks before it deploys and waits in a queue, image uploads, and usage per reply.

/** Uploads after a short wait and returns object URLs. Files over 8 MB fail, the way a real upload limit would. */
export async function simulateUpload(files: File[]): Promise<ChatAttachment[]> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  const large = files.find((file) => file.size > 8 * 1024 * 1024);
  if (large) throw new Error(`${large.name} is over the 8 MB limit`);
  return files.map((file) => ({
    id: `upl-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    size: file.size,
    type: file.type,
    url: URL.createObjectURL(file),
  }));
}

export type Decision = "approve" | "deny";

/** What the workbench shows under a finished reply, in the shapes GenerationStats takes. */
export interface ReplyStats {
  usage: GenerationUsage;
  speedSamples: number[];
}

export interface Workbench {
  respond: ChatRespond;
  /** Answers a tool waiting for approval. */
  decide: (toolId: string, decision: Decision) => void;
}

const rocket = createElement(IconRocket, { size: 14, strokeWidth: 1.8 });
const denied = createElement(IconBan, { size: 14, strokeWidth: 1.8 });

const DEPLOYED = `Deployed \`web@4f2c1a9\` to staging. The health checks passed and the error rate is flat.

- **Build:** 38 s, cached layers reused.
- **Rollout:** two of two pods ready.

Tell me when to promote it to production.`;

const NOT_DEPLOYED = "Okay, I left staging as it is. Say the word when you want me to deploy `web@4f2c1a9`.";

const tokens = (text: string) => Math.round((text.match(/\S+/g)?.length ?? 0) * 1.35);

/**
 * Streams the workbench's replies. A deploy asks for approval, then waits in the queue before it runs; an image is
 * described by its upload id; anything else gets the general plan. `record` gets each finished reply's stats.
 */
export function createWorkbench(record: (replyId: string, stats: ReplyStats) => void): Workbench {
  const waiting = new Map<string, (decision: Decision) => void>();
  const decision = (toolId: string, signal: AbortSignal) =>
    new Promise<Decision>((resolve, reject) => {
      if (signal.aborted) return reject(signal.reason);
      const onAbort = () => {
        waiting.delete(toolId);
        reject(signal.reason);
      };
      signal.addEventListener("abort", onAbort, { once: true });
      waiting.set(toolId, resolve);
    });

  const respond: ChatRespond = async function* (messages, { signal, replyId }): AsyncGenerator<ChatStreamEvent> {
    const started = performance.now();
    let firstText = 0;
    const last = messages.at(-1);
    const question = last?.content ?? "";
    const images = last?.attachments?.filter((file) => file.type?.startsWith("image/")) ?? [];
    let text = GENERIC;
    await wait(350, signal);
    if (/deploy/i.test(question)) {
      yield { type: "reasoning", delta: "The fix is merged on main as 4f2c1a9. A deploy changes a shared environment, so it needs a yes first." };
      yield { type: "reasoning-end", seconds: 1 };
      const id = `deploy-${replyId}`;
      const input = "deploy web --ref 4f2c1a9 --env staging";
      yield { type: "tool", tool: { id, label: "Deploy web to staging", status: "approval", icon: rocket, input } };
      if ((await decision(id, signal)) === "deny") {
        yield { type: "tool", tool: { id, label: "Deploy web to staging", doneLabel: "Deploy to staging", status: "done", icon: denied, summary: "Denied", input } };
        text = NOT_DEPLOYED;
      } else {
        yield { type: "status", text: "The worker is offline: runs wait in the queue" };
        await wait(1400, signal);
        yield { type: "status", text: null };
        yield { type: "tool", tool: { id, label: "Deploying web to staging", doneLabel: "Deployed web to staging", status: "running", icon: rocket, input } };
        await wait(900, signal);
        yield { type: "tool", tool: { id, label: "Deploying web to staging", doneLabel: "Deployed web to staging", status: "done", icon: rocket, summary: "38 s", input, output: "pods ready 2/2\nhealth checks passed" } };
        text = DEPLOYED;
      }
    } else if (images.length) {
      const list = images.map((file) => `**${file.name}** (\`${file.id ?? "no id"}\`)`).join(", ");
      text = `I can see ${list}. The upload reached me with its id, so I can refer back to it later in this chat.\n\nTell me what to look for and I'll go through it.`;
    }
    await wait(200, signal);
    const speedSamples: number[] = [];
    let sent = 0;
    for (const delta of split(text, question.length + 3)) {
      await wait(30, signal);
      firstText ||= performance.now();
      sent += tokens(delta);
      speedSamples.push(Math.round((sent / Math.max(1, performance.now() - firstText + 30)) * 1000));
      yield { type: "text", delta };
    }
    const prompt = messages.reduce((sum, message) => sum + tokens(message.content), 0);
    record(replyId, {
      usage: {
        inputTokens: 1200 + prompt,
        outputTokens: tokens(text),
        ttftMs: Math.round(firstText - started),
        durationMs: Math.round(performance.now() - started),
      },
      speedSamples,
    });
  };

  return {
    respond,
    decide: (toolId, value) => {
      waiting.get(toolId)?.(value);
      waiting.delete(toolId);
    },
  };
}
