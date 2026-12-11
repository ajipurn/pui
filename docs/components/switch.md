# switch

Import: `@/components/pui/switch/switch`. Vendored from Arc UI's `switch` (Radix Switch).

## API
| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `checked` | `boolean` | | Controlled state; pair it with `onCheckedChange`. |
| `defaultChecked` | `boolean` | `false` | Uncontrolled start. |
| `onCheckedChange` | `(checked: boolean) => void` | | |
| `label` | `string` | | Text after the track; also the switch's `aria-label` when you give none. |
| `size` | `"sm" \| "md"` | `"md"` | pui (v0.4.0). `sm` is a 34 by 20 track with a 14px thumb on a `--pui-control-height-sm` (32px) row and an 8px gap to the label, for dense lists, popovers and toolbars. `md` is Arc's switch: a 42 by 24 track on a `--pui-control-height-md` row. |
| `disabled`, `id`, `name`, `value`, `required`, `className`, `ref` | | | Passed to Radix `Switch.Root`. |

## Usage
```tsx
<label htmlFor="original">Show original</label>
<Switch id="original" size="sm" checked={showOriginal} onCheckedChange={setShowOriginal} />
```
