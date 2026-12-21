# prompt-studio

One card for editing, testing and shipping a prompt template. The header holds the version chip and its menu, the draft's save state, Publish, and your model picker. Below sit the System and User editors with `{{variable}}` chips, a field per variable, the test cases, and a run panel that streams the reply from your model with the stats it reports. The app owns the versions, the production pointer, the model and every run. A published version is read-only; editing it starts a draft. The block never invents a reply, a token count or a price.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `name` | `string` | required | The prompt's name in the header. |
| `versions` | `PromptVersion[]` | required | Every version, newest first, at least one. At most one is a `"draft"`. |
| `productionId` | `string \| null` | required | The version production serves. |
| `onRun` | `PromptRunHandler` | required | Run and Mod+Enter. Thinking shows until the result arrives, then the text streams in. Return a string, an `AsyncIterable<string>`, or `{ text, stats }`, where `stats` may be a Promise that settles when the stream ends. A throw or rejection shows the error with Retry. `signal` aborts on Stop. |
| `versionId` | `string` | – | The open version, controlled. |
| `defaultVersionId` | `string` | the draft, else production, else the newest | The open version when uncontrolled. |
| `onVersionIdChange` | `(versionId: string) => void` | – | Open in the version menu, Open draft, and a draft opening after Edit as new draft. |
| `testCases` | `PromptTestCase[]` | `[]` | Saved inputs, shown as a segmented control; the first is loaded on mount. Without them the fields start empty. |
| `variables` | `string[]` | order of appearance | Colour and field order. The fields themselves always follow the `{{placeholders}}` in the open text. |
| `modelPicker` | `ReactNode` | – | Your model picker, at the right of the header. `<ModelPicker layout="inline">` fits it and matches the version chip. The block does not know the model; `onRun` does. |
| `idleOutput` | `"placeholder" \| "hidden"` | `"placeholder"` | Before a run, `placeholder` shows the reply frame with "Run the prompt to see the reply here." `hidden` leaves the frame out until a run starts. |
| `saveState` | `PromptSaveState` | – | The open draft's autosave, next to the version chip: Unsaved changes, Saving, Saved, Not saved. Hidden on a published version. |
| `countTokens` | `(text: string) => number` | – | Counts the open part's tokens with its values filled in. Without it no count shows. |
| `now` | `string \| number \| Date` | `Date.now()` | Reference moment for the version menu's relative dates. |
| `onTemplateChange` | `(template: PromptTemplate, versionId: string) => void` | – | Every edit to the open draft. Save it and update the draft in `versions`. |
| `onStartDraft` | `(fromVersionId: string) => void` | – | Edit as new draft, under a published version's text. Add a draft with that text to `versions`; it opens as soon as it appears. When a draft already exists the button reads Open draft and opens it instead. |
| `onPublish` | `(draft: PromptVersion, options: PromptPublishOptions) => void \| Promise<void>` | – | Shows Publish while a draft is open. `draft` carries the current text. The popover stays pending until the Promise settles; fulfilled closes it, rejected keeps it open with the note. Mark the version `"published"`, and point `productionId` at it when `options.activate` is true. |
| `onDiscardDraft` | `(draft: PromptVersion) => void \| Promise<void>` | – | Discard draft in the version menu while a draft is open. Drop it from `versions`; the block falls back to production. |
| `onPromote` | `(versionId: string, previousId: string \| null) => void` | – | Promote to production in the version menu, and its Undo, which promotes the previous version again. Point `productionId` at `versionId`. |
| `className` | `string` | – | Added to the root. |

Every control in the block, the version chip, Run, the test cases and the System and User tabs included, takes the theme's control corners. They are round only when the theme's radius is full. The production and draft markers and the avatars stay round.

## Types

All exported from `prompt-studio.tsx`.

```ts
interface PromptTemplate { system: string; user: string }
type PromptPart = "system" | "user";
type PromptVersionStatus = "draft" | "published";

interface PromptVersion extends PromptTemplate {
  id: string;
  label: string;                 // "v4"
  status: PromptVersionStatus;
  message: string;               // the change note; a draft's note starts the Publish form
  author: { name: string; avatar?: string };
  createdAt: string;             // ISO date
}

interface PromptTestCase { id: string; label: string; values: Record<string, string> }

interface PromptRunRequest {
  template: PromptTemplate;
  rendered: PromptTemplate;      // placeholders with a value filled in
  values: Record<string, string>;
  versionId: string;
  testCaseId?: string;
}

interface PromptRunStats {
  latencyMs: number;
  inputTokens: number;
  outputTokens: number;
  cachedTokens?: number;
  costUsd: number | null;        // null reads "unpriced"
}

type PromptRunText = string | AsyncIterable<string>;
type PromptRunResult = PromptRunText | { text: PromptRunText; stats?: PromptRunStats | Promise<PromptRunStats> };
type PromptRunHandler = (request: PromptRunRequest, signal: AbortSignal) => PromptRunResult | Promise<PromptRunResult>;

type PromptSaveState = "unsaved" | "saving" | "saved" | "error";
interface PromptPublishOptions { message: string; activate: boolean }
```

Placeholders are `{{name}}`, with optional spaces inside the braces (`{{ name }}`); a name starts with a letter or underscore and may hold letters, digits, `_`, `.` and `-`. Every edit writes the draft's placeholders as `{{name}}`, without the inner spaces, so `onTemplateChange` can return `{{ name }}` as `{{name}}`. Both forms match the same pattern.

## Usage

```tsx
import { PromptStudio, type PromptRunHandler } from "@/components/pui/blocks/prompt-studio/prompt-studio";

function PromptDetail({ promptKey }: { promptKey: string }) {
  const prompt = usePrompt(promptKey); // your store
  const draft = useDraft(promptKey);   // debounced autosave of the open draft
  const [model, setModel] = useState("claude-sonnet-5-5");

  const onRun: PromptRunHandler = async (request, signal) => {
    const res = await api.run({ model, system: request.rendered.system, user: request.rendered.user }, { signal });
    return { text: res.text, stats: { latencyMs: res.latency_ms, inputTokens: res.input_tokens, outputTokens: res.output_tokens, cachedTokens: res.cached_tokens, costUsd: res.cost_usd } };
  };

  return (
    <PromptStudio
      name={prompt.name}
      versions={prompt.versions}
      productionId={prompt.activeVersionId}
      testCases={prompt.testCases}
      saveState={draft.state}
      modelPicker={<ModelPicker layout="inline" models={models} providers={providers} value={model} onValueChange={setModel} />}
      onRun={onRun}
      onTemplateChange={(template) => draft.change(template)}
      onStartDraft={(fromId) => api.startDraft(promptKey, fromId)}
      onPublish={(version, { message, activate }) => draft.flush().then(() => api.publish(promptKey, version.id, { message, activate }))}
      onDiscardDraft={(version) => api.discardDraft(promptKey, version.id)}
      onPromote={(id) => api.activate(promptKey, id)}
    />
  );
}
```

## For the template

How the fstack template's prompt detail page maps onto the props.

| The template has | Pass |
| --- | --- |
| `p.versions` with `status: "draft" \| "published"`, `version`, `note` | `versions`, each `{ id, label: \`v${version}\`, status, message: note, author, createdAt: published_at ?? created_at, system, user: user_template }` |
| `p.active_version_id` | `productionId` |
| The selected version in the version list | `versionId` and `onVersionIdChange`, or leave both out: the draft opens first, then the active version |
| `useStartDraft(key).mutate(version.id)` | `onStartDraft(fromVersionId)` |
| `useDraft(...).change({ system, user_template })` | `onTemplateChange(template, versionId)`; map `user` to `user_template` |
| `SaveState` (`saved`, `dirty`, `saving`, `error`) | `saveState` (`saved`, `unsaved`, `saving`, `error`) |
| The Publish dialog: change note and Activate immediately | `onPublish(draft, { message, activate })`; flush the autosave first, then publish with `message` as the note. Return the Promise so the form stays pending. |
| `useDiscardDraft(key).mutateAsync()` | `onDiscardDraft(draft)` |
| `useActivate(key).mutate(id)` | `onPromote(versionId, previousId)` |
| The ModelPicker on pui's Combobox | `modelPicker`; keep the chosen model in your state and use it in `onRun` |
| The playground's run response with usage and cost | `onRun` returns `{ text, stats: { latencyMs, inputTokens, outputTokens, cachedTokens, costUsd } }`; `costUsd: null` for a model without a price |
| Variables from `/\{\{\s*([a-z][a-z0-9_]*)\s*\}\}/g` | Nothing: the block finds the same placeholders, so the fields appear without `testCases` |

The template's Changes view diffs lines; the block diffs words against the version picked in the version menu (Compare with).

## Breaking changes from v0.3.0

- `name`, `versions`, `productionId` and `onRun` are required. With no props the block used to show Fernwood's sample prompt and simulate runs; the sample data now lives in `src/demos/data/prompt-studio.ts` and the simulation in `src/demos/prompt-studio-simulation.ts`. The exports `sampleCases`, `sampleVersions` and `studioModels` are gone.
- `PromptVersion` has a required `status`. A published version is read-only; edit it through `onStartDraft`.
- `onRun` replaces `RunFn`: it may return `{ text, stats }`, and the footer shows only what `stats` reports. The block no longer estimates tokens or cost, measures latency, labels runs "Simulated", or fails the past-window case on purpose.
- The model chip, its menu and the effort control are gone, with the `models`, `defaultModel` and `defaultEffort` props and the `PromptModel` and `Effort` types. Put your own picker in `modelPicker`. `PromptRunRequest` no longer carries `model` or `effort`, and `testCaseId` is optional.
- The editor's token count shows only with `countTokens`.
- `template` is gone: the editor opens the open version's text. `onTemplateChange` fires only for a draft and gets the version id as a second argument.
- `productionId` is controlled. Promote no longer moves production by itself; update `productionId` from `onPromote`.
- `versionId` is now controlled, with `defaultVersionId` and `onVersionIdChange`; the version menu gains Open, and Discard draft while a draft is open.
- `testCases` defaults to none. The fields come from the placeholders, and the run panel reads "Run the prompt to see the reply here."
- The System and User switch is pui's Tabs, the test cases are pui's SegmentedControl, the variable fields are pui's Input, and the chips and buttons are pui's Button.
