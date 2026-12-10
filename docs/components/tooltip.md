# Tooltip (`pui/tooltip`)

Vendored from Arc UI's free `tooltip` registry item (Radix Tooltip). Exports: `Tooltip`, `TooltipProps`, default `Tooltip`.

## API

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `content` (required) | `ReactNode` | – | Strings and numbers crossfade and the bubble resizes when they change while open. |
| `children` (required) | `ReactElement` | – | The trigger, rendered with Radix `asChild`: it must take a ref (React 19 ref prop or `forwardRef`), spread props onto a DOM element, and be focusable. |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | Preferred side; Radix flips it near viewport edges. pui: `left`/`right` bubbles travel sideways from the trigger instead of rising. |

Behaviour: opens on hover after 250 ms and at once on keyboard focus; within 300 ms of another tooltip closing it opens with no delay and no travel. Escape, a click on the trigger, or leaving closes it. `role="tooltip"` content, linked to the trigger with `aria-describedby`. Reduced motion keeps only a short opacity fade. Each Tooltip brings its own Radix provider; no app wrapper.

## Usage

```tsx
import { Tooltip } from "pui/tooltip";
import { IconButton } from "pui/button";

<Tooltip content="Archive">
  <IconButton variant="ghost" size="sm" aria-label="Archive"><Archive /></IconButton>
</Tooltip>
```

## For the template

- Replaces react-aria's `TooltipTrigger`/`Tooltip` and the `Focusable` wrapper. A plain element trigger needs no wrapper: give it `tabIndex={0}` and a role or `aria-label` (`<span tabIndex={0} role="img" aria-label="Worker online: …">`).
- Delay is 250 ms (the kit used 350 ms with a 60 ms close delay); there is no delay prop.
- The bubble is dark on light and light on dark (`--pui-foreground` on `--pui-background`), 13 px body type, capped at 15rem.
- A click on the trigger closes the tooltip (Radix), so a "Copied" label set by that click only shows once the pointer comes back. Show copy confirmation on the button itself.
- pui's `Button` drops its press scale when it carries Radix `data-state`, which a Tooltip trigger does (see the report).
