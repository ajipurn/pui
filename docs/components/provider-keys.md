# provider-keys

A card that lists a workspace's API keys, one row per provider. A user can add, rotate, test, reveal, copy, and remove a key. The app runs every test and stores every change: the card calls `onTest`, `onSave`, and `onRemove`, and shows what they return. The key list is either app-owned (`keys`) or card-owned (`defaultKeys`). `onKeysChange` reports the whole list after each change.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `keys` | `ProviderKey[]` | – | The list, when the app owns it. One entry per provider at most. |
| `defaultKeys` | `ProviderKey[]` | `[]` | The first list, when the card owns it. |
| `onKeysChange` | `(keys: ProviderKey[]) => void` | – | Called with the whole list after a save, a test result, a removal, an undo, or a failed removal that puts the key back. |
| `providers` | `ProviderId[]` | all five | The rows, in order. A provider with no entry shows **Not set** and **Add key**. |
| `onTest` | `(request: KeyTestRequest) => Promise<KeyTestResult>` | required | Tests a key with its provider. The form sends the new key in `key`. The status chip sends no `key`, so test the stored key. Resolve `{ ok: false, error }` when the provider rejects the key. Reject when the provider cannot be reached. Abort the request when `request.signal` fires. |
| `onSave` | `(provider: ProviderId, key: string, mode: FormMode) => void \| Promise<void>` | required | Called with a key that passed its test. The form stays busy while the Promise runs. A rejection shows the error's `message` under the field and keeps the key in the field. On success the form shows **Saved** and the row takes the key. |
| `onRemove` | `(provider: ProviderId) => void \| Promise<void>` | required | Called when the undo window closes, or at once when the card unmounts inside the window. The row leaves the list when the user clicks **Remove**. A rejection puts the key back and announces the failure. |
| `onCopy` | `(provider: ProviderId) => void` | – | Called after the card copies a key to the clipboard. |
| `sampleKey` | `(provider: ProviderId) => string` | – | Shows **Use sample key** in the form, which fills the field with the returned key. For demos and tests. |
| `revealDuration` | `number` | `5000` | How long a revealed key stays visible, in ms. |
| `undoDuration` | `number` | `5000` | How long **Undo** stays after a removal, in ms. |
| `loading` | `boolean` | `false` | Shows skeleton rows. |
| `title` | `ReactNode` | `"Provider keys"` | The card's heading. |
| `description` | `ReactNode` | – | A line under the heading. |
| `footer` | `ReactNode` | – | A row under the list, for a note about how keys are stored. |
| `className` | `string` | – | Added to the root. |

The card derives a key's status from test results. A passing save stores the key as `connected` with `checkedAt` set to now. A failing test from the status chip sets `invalid` with the provider's `error`.

## Types

Exported from `provider-keys.tsx`.

```ts
type ProviderId = "anthropic" | "openai" | "google" | "mistral" | "xai";
type KeyStatus = "connected" | "invalid" | "unset";
type Moment = number | string | Date; // epoch ms, an ISO string, or a Date
type FormMode = "add" | "rotate";

interface ProviderKey {
	provider: ProviderId;
	status: KeyStatus;
	value?: string;      // the full key; enables reveal and copy
	last4?: string;      // for servers that never return full keys
	lastUsedAt?: Moment;
	checkedAt?: Moment;
	error?: string;      // why the provider rejected the key
}

interface KeyTestRequest {
	provider: ProviderId;
	key?: string;        // a new key from the form; absent when testing the stored key
	signal: AbortSignal;
}

type KeyTestResult = { ok: true; detail?: string } | { ok: false; error: string };
```

## Usage

```tsx
import { ProviderKeys } from "@/components/pui/provider-keys/provider-keys";

function Keys({ workspaceId }: { workspaceId: string }) {
	const { data: keys = [], refetch } = useProviderKeys(workspaceId); // your data layer
	return (
		<ProviderKeys
			keys={keys}
			onKeysChange={() => refetch()}
			onTest={({ provider, key, signal }) => api.testKey(workspaceId, { provider, key }, { signal })}
			onSave={(provider, key) => api.saveKey(workspaceId, provider, key)}
			onRemove={(provider) => api.deleteKey(workspaceId, provider)}
			description="Your own keys, used only by this workspace."
		/>
	);
}
```

## Breaking changes from v0.3.0

- `onTest` replaces `testKey` and is required. The card no longer simulates a test when it is missing, and no longer adds "Simulated, nothing was sent" to its announcements.
- `onSave` and `onRemove` are required. `onSave` runs after the test passes and before **Saved** shows, and a rejection keeps the form open. Before, the card stored the key first and called `onSave` afterwards without waiting.
- `onRemove` now also runs when the card unmounts inside the undo window, and a rejection puts the key back.
- With neither `keys` nor `defaultKeys`, the list starts empty. It used to show a sample workspace.
- `footer` has no default. The AES-256 note was product copy, so pass your own.
- **Use sample key** shows only when you pass `sampleKey`.
- The icon buttons, **Add key**, **Undo**, the form's field, **Cancel**, and **Save key** are pui's `IconButton`, `Button`, and `Input`, and the hints are pui's `Tooltip`. They take pui's sizes and radii. The copy button's tooltip stays open on click (`closeOnClick={false}`, v0.4.0), so it crossfades to **Copied**, next to the check mark and the screen reader announcement.
- The field no longer turns green when the format is right. The help line still says **Format looks right**.
