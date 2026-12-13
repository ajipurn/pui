// The prompt studio preview's sample prompt: Fernwood's support reply, its four versions, three test cases, the
// sample models the gallery's model picker offers, and the replies the demo's simulated runs write.
import type { PromptTestCase, PromptVersion } from "@/components/pui/blocks/prompt-studio/prompt-studio";
import type { ModelVendor } from "@/components/pui/model-marks/model-marks";
import danielKim from "../prompt-studio-avatars/daniel-kim.svg";
import hannahWalsh from "../prompt-studio-avatars/hannah-walsh.svg";
import jordanReyes from "../prompt-studio-avatars/jordan-reyes.svg";

export type Effort = "low" | "medium" | "high" | "xhigh" | "max";

/** A model the gallery's picker offers. Prices are dollars per million tokens and illustrative. */
export interface SampleModel {
  id: string;
  name: string;
  /** Chip label. */
  short: string;
  mark: ModelVendor;
  input: number;
  output: number;
  /** Dollars per million cached input tokens; absent prices nothing. */
  cached?: number;
  /** The run has no price, so the footer reads "unpriced". */
  unpriced?: boolean;
  defaultEffort: Effort;
}

export const SAMPLE_NAME = "Support reply";

export const EFFORTS: readonly { id: Effort; short: string; long: string }[] = [
  { id: "low", short: "Low", long: "Low" },
  { id: "medium", short: "Med", long: "Medium" },
  { id: "high", short: "High", long: "High" },
  { id: "xhigh", short: "XHigh", long: "Extra high" },
  { id: "max", short: "Max", long: "Max" },
];

/** How long a simulated run thinks before it writes, by effort. */
export const THINKING_MS: Record<Effort, number> = { low: 500, medium: 640, high: 800, xhigh: 980, max: 1180 };

const SYSTEM_V4 = `You are a support agent for Fernwood, an online home goods store. Write a warm, specific reply in under 120 words.

Follow this policy exactly: {{policy}}

- Greet {{customer_name}} by first name, once.
- Quote order {{order_id}} so they can find it.
- Never promise a date the carrier has not confirmed.
- If the policy does not cover the request, offer to escalate to a team lead.`;

const SYSTEM_V3 = `You are a support agent for Fernwood, an online home goods store. Write a warm, specific reply in under 150 words.

Follow this policy exactly: {{policy}}

- Greet {{customer_name}} by first name, once.
- Quote order {{order_id}} so they can find it.
- Never promise a date the carrier has not confirmed.`;

const SYSTEM_V2 = `You are a support agent for Fernwood, an online home goods store. Reply politely and help with the order.

Follow this policy exactly: {{policy}}

- Greet {{customer_name}} by first name, once.
- Never promise a date the carrier has not confirmed.`;

const SYSTEM_V1 = `You are a support agent for Fernwood, an online home goods store. Answer the customer politely.

Refund policy: {{policy}}`;

const HANNAH = { name: "Hannah Walsh", avatar: hannahWalsh };

export const SAMPLE_VERSIONS: PromptVersion[] = [
  {
    id: "v4",
    label: "v4",
    status: "published",
    message: "Escalate when the policy falls short",
    author: HANNAH,
    createdAt: "2026-10-16T15:20:00Z",
    system: SYSTEM_V4,
    user: "Reply to the latest message from {{customer_name}} about order {{order_id}}. Sign off as Fernwood Support.",
  },
  {
    id: "v3",
    label: "v3",
    status: "published",
    message: "Shorter replies that quote the order",
    author: { name: "Jordan Reyes", avatar: jordanReyes },
    createdAt: "2026-10-11T10:05:00Z",
    system: SYSTEM_V3,
    user: "Reply to the latest message from {{customer_name}} about order {{order_id}}.",
  },
  {
    id: "v2",
    label: "v2",
    status: "published",
    message: "Greet by name, no promised dates",
    author: { name: "Daniel Kim", avatar: danielKim },
    createdAt: "2026-10-04T09:40:00Z",
    system: SYSTEM_V2,
    user: "Reply to the latest message from {{customer_name}} about order {{order_id}}.",
  },
  {
    id: "v1",
    label: "v1",
    status: "published",
    message: "First draft from the support macros",
    author: HANNAH,
    createdAt: "2026-09-28T16:00:00Z",
    system: SYSTEM_V1,
    user: "Reply to {{customer_name}}.",
  },
];

/** The sample prompt's colour order. */
export const SAMPLE_VARIABLES = ["customer_name", "order_id", "policy"];

/** The sample versions are dated relative to this moment so the demo never ages. */
export const SAMPLE_NOW = "2026-10-20T12:00:00Z";

export const SAMPLE_CASES: PromptTestCase[] = [
  {
    id: "late-order",
    label: "Late order",
    values: {
      customer_name: "Priya Raman",
      order_id: "FW-48213",
      policy: "Orders more than 5 business days late get their shipping fee refunded.",
    },
  },
  {
    id: "damaged",
    label: "Damaged",
    values: {
      customer_name: "Lukas Brandt",
      order_id: "FW-48377",
      policy: "Damaged items are replaced or refunded, whichever the customer prefers.",
    },
  },
  {
    id: "past-window",
    label: "Past window",
    values: {
      customer_name: "Ana Souza",
      order_id: "FW-46902",
      policy: "Returns are accepted within 30 days of delivery.",
    },
  },
];

export const SAMPLE_MODELS: SampleModel[] = [
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", short: "Sonnet 5.5", mark: "claude", input: 2, output: 10, cached: 0.2, defaultEffort: "high" },
  { id: "claude-opus-5-5", name: "Claude Opus 5.5", short: "Opus 5.5", mark: "claude", input: 4, output: 20, defaultEffort: "medium" },
  { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", short: "Haiku 5.5", mark: "claude", input: 0.1, output: 0.5, defaultEffort: "medium" },
  { id: "gpt-6-1-sol", name: "GPT-6.1 Sol", short: "GPT-6.1 Sol", mark: "openai", input: 5, output: 30, defaultEffort: "medium" },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", short: "Gemini 4 Argon", mark: "gemini", input: 3.5, output: 21, unpriced: true, defaultEffort: "medium" },
];

/** The sample case whose first simulated run fails, so the retry path can be seen. */
export const FLAKY_CASE = "past-window";

/** Simulated replies for the sample cases, filled from the case's values. */
const SAMPLE_REPLIES: Record<string, (first: string, order: string) => string> = {
  "late-order": (first, order) => `Hi ${first},

Thanks for flagging this, and I'm sorry the wait has dragged on. I checked order ${order}: it left our warehouse on time, but the carrier hasn't posted a scan since Tuesday. I've opened a trace and will email you as soon as they confirm where it is.

Because the order is now more than 5 business days late, I've refunded your shipping fee. It should reach your card within 3 to 5 days.

Fernwood Support`,
  damaged: (first, order) => `Hi ${first},

I'm sorry your order arrived damaged. That's not how anything from Fernwood should reach you. I've set up a free replacement for order ${order}, and it ships as soon as the carrier collects it.

There's no need to send the damaged item back. If you'd rather have a refund instead, reply to this email and I'll switch it over today.

Fernwood Support`,
  "past-window": (first, order) => `Hi ${first},

Thanks for getting in touch about order ${order}. Our policy accepts returns within 30 days of delivery, and this order arrived in August, so it falls outside the standard window.

I don't want to leave you without options, so I've asked a team lead to review your request. You'll hear back from them within one business day.

Fernwood Support`,
};

export function sampleReply(testCase: PromptTestCase | undefined, values: Record<string, string>): string {
  const first = (values.customer_name ?? "").trim().split(/\s+/)[0] || "there";
  const order = values.order_id?.trim() || "{{order_id}}";
  const sample = testCase && SAMPLE_REPLIES[testCase.id];
  if (sample) return sample(first, order);
  return `This is a simulated reply${testCase ? ` for the ${testCase.label} case` : ""}.\n\nIn an app, onRun sends the rendered prompt to the model and streams its reply here.`;
}

/** The examples' second prompt: a triage classifier with a long name, a draft open and no saved test cases. */
export const TRIAGE_NAME = "Enterprise support queue ticket triage and severity classifier";

export const TRIAGE_VERSIONS: PromptVersion[] = [
  {
    id: "triage-2",
    label: "v2",
    status: "draft",
    message: "",
    author: { name: "Mei Tanaka" },
    createdAt: "2026-10-19T09:00:00Z",
    system: "Classify the ticket for the {{ queue_name }} queue. Answer with one of P1, P2, P3 and a one line reason.",
    user: "Subject: {{ ticket_subject }}\n\n{{ ticket_body }}",
  },
  {
    id: "triage-1",
    label: "v1",
    status: "published",
    message: "First triage rules",
    author: { name: "Mei Tanaka" },
    createdAt: "2026-09-02T09:00:00Z",
    system: "Classify the ticket. Answer with P1, P2 or P3.",
    user: "{{ ticket_body }}",
  },
];
