# segmented-control (v0.3.0)

Import: `@/components/pui/segmented-control/segmented-control`.

## Added
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"md"` | The control's outer height is `--pui-control-height-<size>`, the same as a Button of that size. The outer radius is `--pui-radius-<size>`. Segments fill it inside the 1px frame and the track padding (3px; 2px at xs) and take the outer radius minus that inset, so the corners stay concentric. xs uses 12px type. |

`md` is Arc's look: with pui's tokens it renders exactly as before (outer 40px, segments 32px). The segment height is now derived from `--pui-control-height-md - 8px` instead of `--pui-control-height-sm`, so a page that overrides the control heights gets a segmented control as tall as its md Button. With the template's tokens that is 32px (segments 24px), where Arc's rule gave 36px.

## Usage
```tsx
<SegmentedControl size="sm" label="Range" options={ranges} value={range} onValueChange={setRange} />
```

## For the template
- Replaces `Segmented` (react-aria `ToggleButtonGroup`): `onChange` becomes `onValueChange`, `aria-label` becomes `label`, and options take `label: string` plus an optional `accessory` node.
- Arrow keys, Home and End move the selection, like the old group; segments are `button`s with `aria-pressed` inside `role="group"`.
