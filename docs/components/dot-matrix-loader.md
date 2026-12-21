# dot-matrix-loader

A 7 by 7 grid of dots. While the amount of work is unknown, the dots play a pattern. When `progress` arrives, they fill in the pattern's order. A `success` or `error` state draws a check or a cross in dots. The app owns the state and the progress. The loader only animates what it is given.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `variant` | `DotMatrixLoaderVariant` | `"wave"` | The pattern, and the order the dots fill in once progress arrives. |
| `state` | `DotMatrixLoaderState` | `"loading"` | `"success"` draws a check. `"error"` draws a cross with a short shake. |
| `progress` | `number` | – | From 0 to 1. Leave it out while the amount of work is unknown. |
| `size` | `number` | `48` | Width and height in px. |
| `accent` | `string` | – | Any CSS color for the dots while loading. Override `--dot-matrix-success` and `--dot-matrix-error` to recolor the results. |
| `label` | `string` | `"Loading"` | Accessible name of the progress bar while loading. |
| `successLabel` | `string` | `"Done"` | Announced, and the accessible name, when `state` becomes `"success"`. |
| `errorLabel` | `string` | `"Failed"` | Announced, and the accessible name, when `state` becomes `"error"`. |
| `decorative` | `boolean` | `false` | Hides the loader and its live region from assistive technology. Use it when another loader or text already announces the work. |
| `className` | `string` | – | Added to the root. |
| `style` | `CSSProperties` | – | Merged into the root's style. |

## Types

Exported from `dot-matrix-loader.tsx`.

```ts
type DotMatrixLoaderVariant = "wave" | "spiral" | "rain" | "ripple" | "snake" | "scan";
type DotMatrixLoaderState = "loading" | "success" | "error";
```

## Usage

```tsx
import { DotMatrixLoader } from "@/components/pui/dot-matrix-loader/dot-matrix-loader";

function UploadStatus({ upload }: { upload: { name: string; status: "uploading" | "done" | "failed"; fraction?: number } }) {
	return (
		<DotMatrixLoader
			variant="spiral"
			state={upload.status === "done" ? "success" : upload.status === "failed" ? "error" : "loading"}
			progress={upload.fraction}
			size={32}
			label={`Uploading ${upload.name}`}
			successLabel={`${upload.name} uploaded`}
			errorLabel={`${upload.name} failed to upload`}
		/>
	);
}
```

## Breaking changes from v0.3.0

None. The gallery's state picker moved out of the component folder into `src/demos` and uses pui's `SegmentedControl`. It was never part of the export.
