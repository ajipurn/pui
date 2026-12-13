# generation-stats (pui v0.3.0)

`GenerationModel.provider` is optional. With a provider pui knows (`anthropic`, `openai`, `google`, `xai`, `mistral`, `deepseek`, `meta`, `qwen`) the header draws its mark before the name; without one, the name shows alone.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | required | Model name in the header. |
| `provider` | `GenerationProvider` | – | Mark before the name. Leave it out for local or custom deployments. |
| `id` | `string` | – | API id, used in the copied JSON. |

```tsx
<GenerationStats status="done" model={{ name: "mock-chat", id: "mock-chat" }} usage={usage} />
```

## Cost

The cost comes from `usage.costUsd`, or from `pricing` (USD per million tokens) and the token counts. It reads with two decimals from $1 ($12.35), four below it ($0.0123), and two significant digits below a cent ($0.0012, $0.000038), so a short reply on a cheap model never reads as $0.0000. A free model, priced at zero, reads $0.00. The copied JSON keeps `costUsd` to ten decimals.

```tsx
<GenerationStats status="done" model={{ name: "GPT-6 Luna", provider: "openai" }}
  usage={{ inputTokens: 185, outputTokens: 39 }} pricing={{ input: 0.1, output: 0.5 }} />
```
