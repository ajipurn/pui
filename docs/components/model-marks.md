# Model marks

```tsx
import { BedrockMark, ClaudeMark, MODEL_MARKS, modelMark, modelVendor } from "@/components/pui/model-marks/model-marks";
```

Logos for model makers and the platforms that serve their models. Use them as ModelPicker marks or anywhere a model or provider needs its logo. Each mark is a `PickerMark`: a component that takes `className` and `style` and draws a 24 × 24 SVG. Give it a size through `className` or `style`.

| Key | Component | Marks |
| --- | --- | --- |
| `claude` | `ClaudeMark` | Anthropic's Claude models, in Claude orange |
| `anthropic` | `AnthropicMark` | Anthropic, in `currentColor` |
| `openai` | `OpenAIMark` | OpenAI's models, in `currentColor` |
| `gemini` | `GeminiMark` | Google's Gemini models |
| `grok` | `GrokMark` | xAI's Grok models, in `currentColor` |
| `mistral` | `MistralMark` | Mistral's models |
| `deepseek` | `DeepSeekMark` | DeepSeek's models |
| `meta` | `MetaMark` | Meta's Llama models |
| `qwen` | `QwenMark` | Alibaba's Qwen models |
| `bedrock` | `BedrockMark` | Amazon Bedrock |
| `workers-ai` | `WorkersAIMark` | Cloudflare Workers AI |
| `azure-ai` | `AzureAIMark` | Microsoft Foundry (Azure AI) |
| `vertex-ai` | `VertexAIMark` | Google Cloud Vertex AI |
| `ai-studio` | `AIStudioMark` | Google AI Studio, in `currentColor` |

Marks drawn in brand colours keep them. The monochrome marks (Anthropic, OpenAI, Grok and AI Studio) use `currentColor`, so they follow the text colour on light and dark surfaces. A ModelPicker provider's `color` tints only those.

Every mark is decorative: `aria-hidden`, with no title. Name the model or provider in text beside it. The SVG carries `data-mark="<key>"`.

## Lookup

`MODEL_MARKS` holds every mark by key. `modelVendor(id)` reads a model's maker from its id, and `modelMark(id)` returns that maker's mark. Both return `undefined` for an id they don't recognise. They match the model's own name anywhere in the id, so a model served through a platform keeps its maker: `us.anthropic.claude-sonnet-5-5` on Bedrock is `claude`, and `@cf/meta/llama-3.1-8b-instruct` on Workers AI is `meta`.

| Maker | Matches |
| --- | --- |
| `claude` | `claude` |
| `openai` | `gpt`, `chatgpt` and `o1`–`o9` at the start of a name, `davinci`, `dall-e`, `whisper`, `text-embedding`, `codex` |
| `gemini` | `gemini`, `gemma` |
| `grok` | `grok` |
| `mistral` | `mistral`, `mixtral`, `codestral`, `ministral`, `magistral`, `devstral`, `pixtral` |
| `deepseek` | `deepseek` |
| `meta` | `llama` |
| `qwen` | `qwen`, `qwq` |

## With ModelPicker

Mark each model by its maker and each provider group by the platform it runs on:

```tsx
const providers: PickerProvider[] = [
  { id: "bedrock", name: "Amazon Bedrock", mark: BedrockMark },
  { id: "workers-ai", name: "Workers AI", mark: MODEL_MARKS["workers-ai"] },
];
const models: PickerModel[] = served.map((m) => ({ id: m.id, name: m.name, provider: m.platform, mark: modelMark(m.id) }));
```

A model with no mark of its own wears its provider's, so an id `modelMark` doesn't recognise shows the platform's mark.

## Source

The marks are generated from Lobe Icons (`@lobehub/icons-static-svg`, MIT) by `scripts/model-marks.mjs`; see THIRD_PARTY_NOTICES.md. The logos are their owners' trademarks. To add a mark, add a row to the script's `MARKS` and run it on the package's `icons` folder.
