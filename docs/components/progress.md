# Progress

```tsx
import { Progress } from "@/components/pui/progress/progress";

<Progress label="Importing" value={done} max={total} valueLabel={done + " of " + total} showValue />
<Progress aria-label="Waiting for the server" value={null} />
```

`value` defaults to 0 and is clamped between 0 and `max` (default 100). An invalid or nonpositive maximum falls back to 100. For unknown progress, pass `null`. The bar then omits `aria-valuenow` and displays a moving indicator that stays still under reduced motion.

`label` is visible and names the progress bar. Supply `aria-label` for an unlabeled bar. The fallback is "Progress". `valueLabel` supplies `aria-valuetext` in place of the rounded percentage. `showValue` displays it next to the label, with a check when complete.

Native div attributes reach the `progress` slot. Target `data-complete` or `data-indeterminate` to customize states. The `indicator` inside `track` uses the theme accent throughout. Override `--pui-progress-color` and `--pui-progress-height` for individual bars.
