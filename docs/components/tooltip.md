# Tooltip

```tsx
import { Tooltip } from "@/components/pui/tooltip/tooltip";
import { IconButton } from "@/components/pui/button/button";

<Tooltip content={copied ? "Copied" : "Copy key"} closeOnClick={false}>
  <IconButton aria-label="Copy key" variant="ghost" onClick={copy}><Copy /></IconButton>
</Tooltip>
```

Wrap one focusable element that accepts a ref and passes DOM props through to its trigger. Give icon-only buttons a persistent accessible name. The tooltip describes its trigger through `aria-describedby`. Keep interactive controls in a menu or dialog.

- `content` accepts React content. `side` defaults to `top` and also accepts `bottom`, `left` or `right`. Radix adjusts the position near viewport edges.
- `delayDuration` controls the hover delay in milliseconds, initially 250. Keyboard focus opens immediately. Moving between triggers within 300 ms of closing a hint skips the delay.
- `disabled` hides the tooltip while leaving the trigger mounted. Use this while the trigger's menu is open.
- `closeOnClick` defaults to true. Set it to false for feedback that changes after a click. Escape, blur and pointer exit can still close it.
- `contentClassName` styles the popup. Override `--pui-tooltip-background` and `--pui-tooltip-color` through [theme tokens](../theme.md). Other trigger props and the ref pass to the child.

Each tooltip includes its Radix provider.
