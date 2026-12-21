# provider-connection

A form for adding or editing a connection to a model provider, for apps that let people bring their own provider. The app defines the kinds of connection and the fields each one needs. The form validates them, keeps stored secrets, tests the connection and lists its models, and saves. `ProviderConnection` puts it on a card; `ProviderConnectionDialog` makes it a dialog body with its own footer. The block holds no sample data: every kind, model list, test result and saved value comes from the app.

## Props

Both components take these.

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `kinds` | `readonly ConnectionKind[]` | required | The kinds the app supports. At least one. |
| `connection` | `StoredConnection` | – | The connection to edit. The kind is locked (shown read-only), the title reads "Edit <name>", and stored secrets show their hints. Without it the form adds a connection. |
| `defaultKind` | `string` | the first kind | The kind a new connection starts on. |
| `extraFields` | `readonly ConnectionField[]` | – | The app's own fields after every kind's, declared like them, such as a pricing catalog. Their values survive a change of kind. |
| `onTest` | `(draft, { signal }) => Promise<TestResult>` | – | Tests the draft. Without it there is no test button. The form validates the fields first, and aborts a test when a field changes or the form closes. A rejection shows as a failed test. |
| `onSave` | `(draft) => Promise<unknown> \| void` | required | Saves the draft after the fields pass validation. A rejection's message shows in the form, which stays open; the dialog closes when the promise fulfils. |
| `onCancel` | `() => void` | – | The card's Cancel button (left out without it). In the dialog, Cancel and any other dismissal close it and call this too. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | Every field and button on the control ramp. The Enabled switch uses `sm` for `xs`. |
| `children` | `ReactNode` | – | The app's own content under the fields, before Models. |
| `messages` | `Partial<ProviderConnectionMessages>` | English | Every string the form writes. |
| `className` | `string` | – | On the card, or on the dialog's panel. |

`ProviderConnectionDialog` adds `open`, `defaultOpen` and `onOpenChange`, `trigger` (a `DialogTrigger`, to skip managing `open`) and `width` (600 by default). Every opening starts a fresh form from the props. Nothing closes the dialog while it saves.

## Types

All exported from `provider-connection.tsx`.

```ts
type ConnectionValue = string | string[]; // a list for "tags"
type ConnectionValues = Record<string, ConnectionValue>;

interface ConnectionKind {
  id: string;
  label: string;
  description: string; // one line under the kind
  mark?: ReactNode;    // beside the card's title
  fields: readonly ConnectionField[];
  modelsField?: string; // a tags field holding typed models, for an API that can't list them
}

// Every field: id, label, description?, placeholder?, full? (both columns), required?,
// when?: { field, is } (shown only while another field holds that value or one of those values)
type ConnectionField =
  | { type: "text" | "url"; default?: string }
  | { type: "secret"; boundTo?: readonly string[] } // the fields the stored secret was saved with
  | { type: "select" | "segmented"; options: readonly ConnectionChoice[]; default?: string }
  | { type: "tags"; default?: readonly string[] };

interface StoredConnection {
  kind: string;
  name: string;
  enabled: boolean;
  values: ConnectionValues;         // saved values; secrets never come back
  secrets?: Record<string, string>; // a hint per stored secret, such as "sk-…3456"
  models?: readonly string[];       // the models last loaded
}

interface ConnectionDraft {
  kind: string;
  name: string;
  enabled: boolean;
  values: ConnectionValues; // the fields on screen; a kept secret is ""
  keep: string[];           // secret fields left blank to keep their stored values
  models: string[];         // loaded, or typed for a kind with modelsField
}

interface TestResult { ok: boolean; message: string; models?: readonly string[] }
```

## Behaviour

- Fields lay out in two columns, one in a form narrower than 460px. `full` spans both. A field whose `when` doesn't hold is hidden, left out of the draft and not validated.
- Validation runs on test (without the name) and on save. A required field that is empty, a URL that isn't `http` or `https`, and a missing name show under their fields, and the first one takes focus.
- A secret is masked, with show and hide. When editing, a stored one shows its hint as the placeholder and "Stored as <hint>. Leave blank to keep it." A blank field keeps it: the draft lists it in `keep`. Change a field in its `boundTo`, and the stored secret no longer applies, because a key is only sent where it was saved: the field asks for it again, and saving without it fails validation.
- Models: the stored models show first. A successful test's `models` replace them as chips under a count; a long list scrolls in its own focusable region. Changing one of the kind's fields drops the result and the list, which no longer match; the app's `extraFields` and the typed models don't. Before any list the section reads "Not loaded yet". A kind with `modelsField` shows that tags field there instead, and its button reads "Test key". The test's message shows under the section, green when `ok`, red otherwise, in a status region.
- The footer holds the Enabled switch at the start, then Cancel and Save. Save submits the form, so Enter in a field saves too.

## Usage

```tsx
import { ProviderConnectionDialog, type ConnectionKind } from "@/components/pui/blocks/provider-connection/provider-connection";
import { DialogTrigger } from "@/components/pui/dialog/dialog";
import { Button } from "@/components/pui/button/button";

const kinds: ConnectionKind[] = [
  {
    id: "openai-compatible",
    label: "OpenAI-compatible",
    description: "Any server that speaks the OpenAI API.",
    fields: [
      { id: "baseUrl", type: "url", label: "Base URL", required: true, full: true },
      { id: "apiKey", type: "secret", label: "API key", boundTo: ["baseUrl"] },
    ],
  },
];

<ProviderConnectionDialog
  size="sm"
  kinds={kinds}
  connection={editing}
  extraFields={[pricingCatalogField]}
  onTest={(draft, { signal }) => api.providers.test(draft, { signal })}
  onSave={(draft) => (editing ? api.providers.update(id, draft) : api.providers.create(draft))}
  trigger={<DialogTrigger asChild><Button size="sm">Add connection</Button></DialogTrigger>}
/>;
```
