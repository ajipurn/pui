# ghost-mascot

A small ghost drawn in SVG with a wavy hem and pill eyes. The app passes what the assistant is doing in `status`, and the ghost animates that state. Below 56px a compact drawing takes over, so it also works inline beside text.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `status` | `GhostStatus` | – | What the assistant is doing. Leave it out to play through every state on a loop, for an empty state or a marketing page. |
| `size` | `number` | `96` | Width and height in px. Below 56 the compact drawing takes over. |
| `tone` | `GhostTone` | `"accent"` | The sheet color from the theme. |
| `color` | `string` | – | Any CSS color for the sheet. Overrides `tone`. The eyes become a dark mix of it unless `eyeColor` is set. |
| `eyeColor` | `string` | – | Any CSS color for the eyes. |
| `ground` | `boolean` | `true` | The soft floating shadow, drawn at 56px and up. |
| `paused` | `boolean` | `false` | Freezes the current frame. |
| `name` | `string` | `"Assistant"` | Used in the accessible label. |
| `label` | `string` | – | Replaces the whole accessible label. |
| `announce` | `boolean` | `false` | Announces status changes in a polite live region. |
| `onStatusChange` | `(status: GhostStatus) => void` | – | Called when the loop moves to the next state. Only fires while `status` is left out. |
| `className` | `string` | – | Added to the root. |
| `style` | `CSSProperties` | – | Merged into the root's style. |

## Types

Exported from `ghost-mascot.tsx`.

```ts
type GhostStatus = "idle" | "listening" | "thinking" | "writing" | "done" | "error";
type GhostTone = "accent" | "sheet" | "ink";
```

## Usage

```tsx
import { GhostMascot } from "@/components/pui/ghost-mascot/ghost-mascot";

function DraftStatus({ draft }: { draft: { saving: boolean; error?: string } }) {
	return <GhostMascot size={32} name="Draft helper" status={draft.error ? "error" : draft.saving ? "writing" : "idle"} />;
}
```

## Breaking changes from v0.3.0

None. The gallery's showcase, its state picker, and its text shimmer moved out of the component folder into `src/demos`. The picker now uses pui's `SegmentedControl`, and Play and Pause use pui's `Button`. None of them was part of the export.
