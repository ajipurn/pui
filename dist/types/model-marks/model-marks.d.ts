import type { MarkProps, PickerMark } from "../blocks/model-picker/model";
export type { MarkProps, PickerMark } from "../blocks/model-picker/model";
/** Anthropic's Claude models, in Claude orange. */
export declare function ClaudeMark({ className, style }: MarkProps): import("react").JSX.Element;
/** Anthropic, in currentColor. */
export declare function AnthropicMark({ className, style }: MarkProps): import("react").JSX.Element;
/** OpenAI's models, in currentColor. */
export declare function OpenAIMark({ className, style }: MarkProps): import("react").JSX.Element;
/** Google's Gemini models. */
export declare function GeminiMark({ className, style }: MarkProps): import("react").JSX.Element;
/** xAI's Grok models, in currentColor. */
export declare function GrokMark({ className, style }: MarkProps): import("react").JSX.Element;
/** Mistral's models. */
export declare function MistralMark({ className, style }: MarkProps): import("react").JSX.Element;
/** DeepSeek's models. */
export declare function DeepSeekMark({ className, style }: MarkProps): import("react").JSX.Element;
/** Meta's Llama models. */
export declare function MetaMark({ className, style }: MarkProps): import("react").JSX.Element;
/** Alibaba's Qwen models. */
export declare function QwenMark({ className, style }: MarkProps): import("react").JSX.Element;
/** Amazon Bedrock. */
export declare function BedrockMark({ className, style }: MarkProps): import("react").JSX.Element;
/** Cloudflare Workers AI. */
export declare function WorkersAIMark({ className, style }: MarkProps): import("react").JSX.Element;
/** Microsoft Foundry (Azure AI). */
export declare function AzureAIMark({ className, style }: MarkProps): import("react").JSX.Element;
/** Google Cloud Vertex AI. */
export declare function VertexAIMark({ className, style }: MarkProps): import("react").JSX.Element;
/** Google AI Studio, in currentColor. */
export declare function AIStudioMark({ className, style }: MarkProps): import("react").JSX.Element;
/** The model makers whose marks pui draws. */
export type ModelVendor = "claude" | "openai" | "gemini" | "grok" | "mistral" | "deepseek" | "meta" | "qwen";
/** The makers and the platforms that serve them. */
export type ModelMarkKey = "claude" | "anthropic" | "openai" | "gemini" | "grok" | "mistral" | "deepseek" | "meta" | "qwen" | "bedrock" | "workers-ai" | "azure-ai" | "vertex-ai" | "ai-studio";
/** Every mark by key, for a provider group or a lookup. */
export declare const MODEL_MARKS: Record<ModelMarkKey, PickerMark>;
/** The maker of a model, read from its id; undefined for an id pui doesn't know. */
export declare function modelVendor(modelId: string): ModelVendor | undefined;
/** The mark of a model's maker, read from its id; undefined for an id pui doesn't know. */
export declare function modelMark(modelId: string): PickerMark | undefined;
