# model-picker

A pill that opens a menu of AI models. Featured models come first, an Effort submenu sets how long the selected model thinks, and More models lists the rest by provider. Under the pill, a summary shows the selected model's description, context window, prices and effort. The menu is pui's DropdownMenu, so it looks, highlights and moves like pui's other menus, and the submenus open beside it on every screen width. Arrow keys move between rows, Right arrow or Enter opens a submenu and Left arrow closes it, a typed letter jumps to the next row whose name starts with it, and Escape closes the menu and puts focus back on the pill. The app passes its models and providers and can hold the selected model, the effort and the open state. With `searchable`, a field at the top of the menu finds any model by name, id or provider, and with `allowCustom` it also offers a typed id the list doesn't have.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `models` | `PickerModel[]` | required | Every model the picker offers. At least one. |
| `providers` | `PickerProvider[]` | required | The providers the models belong to. More models groups by them, in this order. |
| `featured` | `string[]` | first four model ids | Ids of the models listed first, in order. The rest go under More models. |
| `value` | `string` | – | The selected model id. Controlled: pair it with `onValueChange`. |
| `defaultValue` | `string` | first featured model | The model selected first when `value` is not set. |
| `onValueChange` | `(id: string, model: PickerModel) => void` | – | The reader picked another model. |
| `effort` | `Effort` | – | The effort level. Controlled: pair it with `onEffortChange`. A level the model does not accept shows as the nearest one it does. |
| `defaultEffort` | `Effort` | the model's `effort.default` | The effort first shown when `effort` is not set. |
| `onEffortChange` | `(effort: Effort) => void` | – | The reader picked a level, or a newly picked model does not accept the current one and the picker moved it to the nearest level. |
| `open` | `boolean` | – | Whether the menu is open. Controlled: pair it with `onOpenChange`. |
| `defaultOpen` | `boolean` | `false` | |
| `onOpenChange` | `(open: boolean) => void` | – | |
| `showSummary` | `boolean` | `true` | The description, facts and note under the pill. |
| `note` | `ReactNode` | `"Prices per million tokens"` | The line under the facts. Pass `null` to hide it. |
| `searchable` | `boolean` | `false` | A search field at the top of the menu. While it has text, the menu lists every model whose name, id or provider name contains it. Enter picks the first match. |
| `layout` | `"showcase" \| "field" \| "inline"` | `"showcase"` | `showcase` centres the picker on a stage at least 460px tall with a confirmation line under the summary. `field` fits it into a form: full width, no stage height or padding, the pill and the summary at the start, the menu aligned to the pill's start, and no confirmation line (the status message still announces the change). `inline` is the pill alone for a row of controls, such as PromptStudio's `modelPicker` slot: as wide as its text, with no stage, summary or container query. It is a quiet secondary button like PromptStudio's version chip (a hairline, no bevel), shows the model's `shortName` and a short effort word ("Med", "XHigh"), and opens its menu aligned to its end. `showSummary` has no effect. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"`, `"sm"` inline | The pill's height, corners, inset and text on the control ramp, so it lines up with buttons and fields of the same size. Its corners are the theme's: round only when the theme's radius is full. |
| `label` | `string` | `"Model"` | Names the pill as "Model: Claude Opus 5.5 High effort" when nothing else names it. |
| `id` | `string` | – | The pill's id. A `<label htmlFor>` pointing at it names the pill, as a form field's label does. |
| `aria-labelledby` | `string` | – | Names the pill by a label elsewhere on the page. |
| `aria-describedby` | `string` | – | Hint or error text for the pill. |
| `disabled` | `boolean` | – | The pill can't be focused or opened. |
| `placeholder` | `string` | `"Choose a model"` | The pill's text while `value` is `""`. Until a model is chosen there is no summary, and nothing is checked in the menu. |
| `allowCustom` | `boolean` | `false` | With `searchable`, a `Use "…"` row picks a typed id the list doesn't have. `onValueChange` receives that id and a model named after it, with no provider, prices or context. The picker keeps it listed and checked after the featured models, and a controlled `value` can hold it. |
| `className` | `string` | – | Added to the root. |

## Types

Exported from `model-picker.tsx`.

```ts
type Effort = "low" | "medium" | "high" | "xhigh" | "max";

interface MarkProps {
  className?: string; // sizes the mark
  style?: CSSProperties; // carries the tint as `color`
}
type PickerMark = ComponentType<MarkProps>;

interface PickerProvider {
  id: string;
  name: string; // the group label under More models
  mark: PickerMark;
  color?: string; // tints the mark of every model of this provider without a mark of its own
}

interface PickerModel {
  id: string; // what onValueChange reports
  name: string;
  shortName?: string; // the pill's name in layout "inline", such as "Opus 5.5"; defaults to name
  provider: string; // a provider id
  blurb?: string; // the short line under the name in the menu
  description?: string; // the sentence in the summary
  context?: number; // context window, in tokens; without it the summary says "Unknown"
  price?: { input?: number; output?: number }; // USD per million tokens; a missing price shows as "Unpriced", never $0.00
  tag?: string; // a badge beside the name under More models, such as "Fast"
  effort?: { levels: Effort[]; default: Effort }; // without it the model has no Effort row and the summary says "Fixed"; when no model has effort, the summary has no Effort fact
  mark?: PickerMark; // the model's own mark, else the provider's
  color?: string; // the tint of the model's own mark
}
```

The description line keeps one height across models only when some model has a description, so a lineup without descriptions leaves no gap.

A mark draws in `currentColor`, so `color` tints it. Marks that carry their own colours ignore it. A model with no mark of its own and no provider mark, such as a typed id, shows a plain box.

[`model-marks`](../components/model-marks.md) has logos for the common model makers and platforms, and `modelMark(id)` picks a model's maker from its id.

## Usage

```tsx
import { ModelPicker, type PickerModel, type PickerProvider } from "@/components/pui/blocks/model-picker/model-picker";

const providers: PickerProvider[] = [{ id: "acme", name: "Acme AI", mark: AcmeMark }];

function ComposerModel({ models, settings, save }: { models: PickerModel[]; settings: { model: string }; save: (s: { model: string }) => void }) {
  return (
    <ModelPicker
      models={models}
      providers={providers}
      featured={["acme-large", "acme-fast"]}
      value={settings.model}
      onValueChange={(model) => save({ model })}
      note="Prices per million tokens, billed to your workspace"
    />
  );
}
```

## Breaking changes from v0.3.0

- `models` and `providers` are required. They defaulted to a sample lineup, which moved to `src/demos/data/model-picker.ts`. `sampleModels` and `sampleProviders` are no longer exported.
- The brand marks (`ClaudeMark`, `OpenAIMark`, `GeminiMark` and the rest) moved out of the block into `src/demos/model-picker-marks.tsx`. Pass your own `mark` components. `MarkProps` and `PickerMark` are now exported from `model-picker.tsx`.
- `PickerModel.maxOutput` and `PickerModel.released` are gone. The picker never showed them.
- With no `featured`, the picker lists the first four models first. Only the sample lineup had its own default.
- The note under the facts is the `note` prop. The "Non-Anthropic prices are sample values" sentence only showed for the sample lineup and is gone.
- The pill's height reads `--pui-control-height-md`, and the facts box reads `--pui-radius-control`.
- The menu is pui's DropdownMenu and takes its panel, rows, highlight and motion. The block's own menu, with its gliding highlight and fixed widths, is gone.
- On phones, Effort and More models open as pui submenus. Where there is no room beside the menu, the submenu opens over it, 12px from the screen edges. They no longer open as pages with a Back row.
- The menu is modal: while it is open the page does not scroll, and a click outside only closes the menu.
- `onValueChange` and `onEffortChange` run after the menu has closed and focus is back on the pill.
- The More models row is left out when every model is featured. It used to open an empty submenu.
