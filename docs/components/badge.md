# Badge

```tsx
import { Badge } from "@/components/pui/badge/badge";

<Badge size="sm" outline>Draft</Badge>
<Badge tone="success" dot pill>Published</Badge>
```

Use a short text label. The default is a neutral `md` badge. Choose `sm`, `md` or `lg` and one of the `neutral`, `success`, `info`, `warning` or `danger` tones. The optional `color` takes precedence over `tone` and accepts `teal`, `sky`, `orchid`, `violet`, `rose` or `amber`.

`icon` takes precedence over `dot`. Both are decorative. `outline` uses a transparent background. `pill` rounds the ends. Native span props and the ref reach the `badge` slot. To style a group, set `--pui-badge-color` and `--pui-badge-background` on its ancestor.
