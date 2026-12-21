# ai-mascot

A small assistant character drawn in SVG: a soft pebble with pill eyes and a companion dot. The app passes what the assistant is doing in `status`, and the mascot animates that state. Below 56px a compact drawing takes over, so it also works inline beside text.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `status` | `MascotStatus` | – | What the assistant is doing. Leave it out to play through every state on a loop, for an empty state or a marketing page. |
| `size` | `number` | `96` | Width and height in px. Below 56 the compact drawing takes over. |
| `tone` | `MascotTone` | `"accent"` | The body color from the theme. |
| `color` | `string` | – | Any CSS color for the body. Overrides `tone`. The eyes become a dark mix of it unless `eyeColor` is set. |
| `eyeColor` | `string` | – | Any CSS color for the eyes and brows. |
| `followPointer` | `boolean \| "page"` | `true` | The eyes follow the pointer over the mascot (`true`), anywhere on the page (`"page"`), or never (`false`). |
| `companion` | `boolean` | `true` | The companion dot that floats, orbits, writes, and becomes the done sparkle. |
| `ground` | `boolean` | `true` | The contact shadow and the writing line, drawn at 56px and up. |
| `paused` | `boolean` | `false` | Freezes the current frame. |
| `name` | `string` | `"Assistant"` | Used in the accessible label, for example "Atlas, thinking". |
| `label` | `string` | – | Replaces the whole accessible label. |
| `announce` | `boolean` | `false` | Announces status changes in a polite live region. |
| `onStatusChange` | `(status: MascotStatus) => void` | – | Called when the loop moves to the next state. Only fires while `status` is left out. |
| `className` | `string` | – | Added to the root. |
| `style` | `CSSProperties` | – | Merged into the root's style. |

## Types

Exported from `ai-mascot.tsx`.

```ts
type MascotStatus = "idle" | "listening" | "thinking" | "writing" | "done" | "error";
type MascotTone = "accent" | "ink" | "soft";
```

## Usage

```tsx
import { AiMascot, type MascotStatus } from "@/components/pui/ai-mascot/ai-mascot";

function AssistantHeader({ run }: { run: { phase: "waiting" | "streaming" | "complete" | "failed" } }) {
	const status: MascotStatus = { waiting: "thinking", streaming: "writing", complete: "done", failed: "error" }[run.phase];
	return <AiMascot size={64} name="Atlas" status={status} announce />;
}
```

## Breaking changes from v0.3.0

None. The gallery's showcase, its state picker, and its text shimmer moved out of the component folder into `src/demos`. The picker now uses pui's `SegmentedControl`, and Play and Pause use pui's `Button`. None of them was part of the export.
