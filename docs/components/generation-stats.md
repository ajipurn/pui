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
