import type { ComponentType } from "react";
import { ClaudeMark, DeepSeekMark, GeminiMark, GrokMark, MetaMark, MistralMark, OpenAIMark, QwenMark, type MarkProps } from "./marks";

export type Effort = "low" | "medium" | "high" | "xhigh" | "max";

/** Every effort level, lightest first; snapping and labels follow this order. */
export const EFFORTS: readonly Effort[] = ["low", "medium", "high", "xhigh", "max"];

export const EFFORT_INFO: Record<Effort, { label: string; blurb: string }> = {
  low: { label: "Low", blurb: "Quickest answers" },
  medium: { label: "Medium", blurb: "Balanced speed and depth" },
  high: { label: "High", blurb: "Thinks longer" },
  xhigh: { label: "Extra high", blurb: "Thinks much longer" },
  max: { label: "Max", blurb: "Deepest thinking, slowest" },
};

export type PickerMark = ComponentType<MarkProps>;

export interface PickerProvider {
  id: string;
  name: string;
  mark: PickerMark;
  color?: string;
}

export interface PickerModel {
  /** The API id the picker reports. */
  id: string;
  name: string;
  /** A provider id from `providers`. */
  provider: string;
  /** The short menu line under the name. */
  blurb: string;
  /** The longer sentence in the review. */
  description: string;
  /** Context window, in tokens. */
  context: number;
  /** Longest reply, in tokens. */
  maxOutput: number;
  /** USD per 1M tokens. */
  price: { input: number; output: number };
  /** ISO date. */
  released: string;
  tag?: string;
  effort?: { levels: Effort[]; default: Effort };
  mark?: PickerMark;
  color?: string;
}

const CLAUDE = "#D97757";

export const sampleProviders: PickerProvider[] = [
  { id: "anthropic", name: "Anthropic", mark: ClaudeMark, color: CLAUDE },
  { id: "openai", name: "OpenAI", mark: OpenAIMark },
  { id: "google", name: "Google", mark: GeminiMark },
  { id: "xai", name: "xAI", mark: GrokMark },
  { id: "mistral", name: "Mistral", mark: MistralMark },
  { id: "deepseek", name: "DeepSeek", mark: DeepSeekMark },
  { id: "meta", name: "Meta", mark: MetaMark },
  { id: "qwen", name: "Qwen", mark: QwenMark },
];

const ALL: Effort[] = ["low", "medium", "high", "xhigh", "max"];
const THREE: Effort[] = ["low", "medium", "high"];

/**
 * The docs' sample lineup. Ids, names, tags, descriptions, context windows, prices and effort levels
 * are the ones the live preview shows. The preview never shows maxOutput, released, or the blurbs of
 * the models under More models, so those are placeholder values.
 */
export const sampleModels: PickerModel[] = [
  {
    id: "claude-opus-5-5",
    name: "Claude Opus 5.5",
    provider: "anthropic",
    blurb: "Complex coding, agents and analysis",
    description: "The default flagship for complex coding, long agent runs and careful analysis. Effort sets how long it thinks.",
    context: 1_000_000,
    maxOutput: 128_000,
    price: { input: 4, output: 20 },
    released: "2026-11-01",
    effort: { levels: ALL, default: "medium" },
  },
  {
    id: "claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    provider: "anthropic",
    blurb: "Smart and efficient for everyday work",
    description: "Everyday coding and agents at a lower price, with strong tool use across a full 1M token context.",
    context: 1_000_000,
    maxOutput: 64_000,
    price: { input: 2, output: 10 },
    released: "2026-11-01",
    effort: { levels: ALL, default: "high" },
  },
  {
    id: "gpt-6.1-sol",
    name: "GPT-6.1 Sol",
    provider: "openai",
    blurb: "General reasoning across text and images",
    description: "A general reasoning model for coding, analysis and multimodal work, tuned for long tool loops.",
    context: 1_000_000,
    maxOutput: 128_000,
    price: { input: 5, output: 30 },
    released: "2026-10-01",
    effort: { levels: THREE, default: "medium" },
  },
  {
    id: "gemini-4-argon",
    name: "Gemini 4 Argon",
    provider: "google",
    blurb: "Long context, reads whole repositories",
    description: "A long context reasoning model that reads whole repositories, videos and document sets in one pass.",
    context: 2_000_000,
    maxOutput: 64_000,
    price: { input: 3.5, output: 21 },
    released: "2026-09-01",
    effort: { levels: THREE, default: "medium" },
  },
  {
    id: "claude-fable-5-1",
    name: "Claude Fable 5.1",
    provider: "anthropic",
    blurb: "The most capable widely released Claude",
    description: "The most capable widely released Claude. Thinking is always on, for the hardest research, coding and agent work.",
    context: 1_000_000,
    maxOutput: 128_000,
    price: { input: 10, output: 50 },
    released: "2026-08-01",
    tag: "Most capable",
    effort: { levels: ALL, default: "high" },
  },
  {
    id: "claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    provider: "anthropic",
    blurb: "Fastest and cheapest",
    description: "The fastest and cheapest Claude, for high volume work, sub-agents and quick replies.",
    context: 1_000_000,
    maxOutput: 64_000,
    price: { input: 0.1, output: 0.5 },
    released: "2026-11-01",
    tag: "Fast",
    effort: { levels: ALL, default: "medium" },
  },
  {
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    provider: "openai",
    blurb: "Small and quick",
    description: "A small, quick model for classification, extraction and chat that has to feel instant.",
    context: 400_000,
    maxOutput: 32_000,
    price: { input: 0.4, output: 2 },
    released: "2026-06-01",
    tag: "Fast",
  },
  {
    id: "gemini-3.8-flash",
    name: "Gemini 3.8 Flash",
    provider: "google",
    blurb: "Fast multimodal pipelines",
    description: "A fast multimodal model for high volume pipelines, with light thinking when it helps.",
    context: 1_000_000,
    maxOutput: 64_000,
    price: { input: 0.3, output: 2.5 },
    released: "2026-07-01",
    tag: "Fast",
    effort: { levels: THREE, default: "medium" },
  },
  {
    id: "grok-4.7",
    name: "Grok 4.7",
    provider: "xai",
    blurb: "Reasoning with live search",
    description: "A reasoning model with live search tools, for research and fast moving topics.",
    context: 512_000,
    maxOutput: 64_000,
    price: { input: 3, output: 15 },
    released: "2026-08-01",
    effort: { levels: THREE, default: "medium" },
  },
  {
    id: "mistral-large-4",
    name: "Mistral Large 4",
    provider: "mistral",
    blurb: "Multilingual generalist",
    description: "A strong multilingual generalist for European languages, documents and agents.",
    context: 256_000,
    maxOutput: 32_000,
    price: { input: 1.5, output: 6 },
    released: "2026-05-01",
  },
  {
    id: "deepseek-v4.1-flash",
    name: "DeepSeek V4.1 Flash",
    provider: "deepseek",
    blurb: "Low cost reasoning",
    description: "A low cost reasoning model you can also run on your own hardware.",
    context: 256_000,
    maxOutput: 32_000,
    price: { input: 0.14, output: 0.56 },
    released: "2026-07-01",
    tag: "Open weights",
    effort: { levels: THREE, default: "medium" },
  },
  {
    id: "muse-spark-1.3",
    name: "Muse Spark 1.3",
    provider: "meta",
    blurb: "Multimodal assistant",
    description: "A multimodal assistant model for chat, images and everyday writing.",
    context: 1_000_000,
    maxOutput: 32_000,
    price: { input: 0.6, output: 2.4 },
    released: "2026-06-01",
  },
  {
    id: "qwen3.8-max",
    name: "Qwen3.8 Max",
    provider: "qwen",
    blurb: "Code, math and many languages",
    description: "A large reasoning model with strong code and math, and wide language coverage.",
    context: 1_000_000,
    maxOutput: 64_000,
    price: { input: 1.2, output: 6 },
    released: "2026-09-01",
    effort: { levels: THREE, default: "medium" },
  },
];

export const DEFAULT_FEATURED = ["claude-opus-5-5", "claude-sonnet-5-5", "gpt-6.1-sol", "gemini-4-argon"];
