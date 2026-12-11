# Tooltip (`pui/tooltip`)

Vendored from Arc UI's free `tooltip` registry item (Radix Tooltip). Exports: `Tooltip`, `TooltipProps`, default `Tooltip`.

## API

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `content` (required) | `ReactNode` | – | Strings and numbers crossfade and the bubble resizes when they change while open. |
| `children` (required) | `ReactElement` | – | The trigger, rendered with Radix `asChild`: it must take a ref (React 19 ref prop or `forwardRef`), spread props onto a DOM element, and be focusable. |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | Preferred side; Radix flips it near viewport edges. pui: `left`/`right` bubbles travel sideways from the trigger instead of rising. |
| `disabled` | `boolean` | `false` | pui (v0.4.0). Keeps the bubble shut, and closes it if it is open. The trigger stays mounted, so it keeps its focus when this flips. Use it for a label that is already visible (an expanded sidebar row) or while the trigger's own menu is open. |
| `closeOnClick` | `boolean` | `true` | pui (v0.4.0). `false` keeps the bubble open when the trigger is pressed, so content set by that press ("Copied") shows in it and crossfades from the old text. It still closes on Escape, blur and pointer leave. |
| other props, `ref` | trigger props | – | pui (v0.4.0). Passed through to the trigger, so a Tooltip can sit inside another `asChild` trigger, such as DropdownMenu's `trigger`. |

Behaviour: opens on hover after 250 ms and at once on keyboard focus (pui, v0.4.0: focus that comes from nowhere, such as a menu or dialog handing focus back to its trigger or the window regaining focus, leaves it shut); within 300 ms of another tooltip closing it opens with no delay and no travel. Escape, a click on the trigger, or leaving closes it. `role="tooltip"` content, linked to the trigger with `aria-describedby`. Reduced motion keeps only a short opacity fade. Each Tooltip brings its own Radix provider; no app wrapper.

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
- A click on the trigger closes the tooltip (Radix). For a "Copied" label, pass `closeOnClick={false}` and switch `content` in the click handler:

```tsx
<Tooltip content={copied ? "Copied" : "Copy key"} closeOnClick={false}>
  <IconButton variant="ghost" size="sm" aria-label="Copy key" onClick={copy}><Copy /></IconButton>
</Tooltip>
```
- pui's `Button` drops its press scale when it carries Radix `data-state`, which a Tooltip trigger does (see the report).
