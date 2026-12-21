# Button

```tsx
import { Button, ButtonLink, IconButton, buttonClass } from "@/components/pui/button/button";

<Button type="submit" loading={saving}>Save changes</Button>
<IconButton aria-label="Add project" variant="secondary"><Plus /></IconButton>
<ButtonLink href="/settings" variant="ghost">Settings</ButtonLink>
<a href="/export" download className={buttonClass({ size: "sm" })}>Export</a>
```

`Button` accepts native button attributes and a ref. Its type defaults to `button`. Use `submit` explicitly inside a form. `loading` keeps the label in the layout, sets `aria-busy` and `aria-disabled`, and blocks repeated clicks while retaining focus. Native `disabled` removes the button from the tab sequence.

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `primary`, `secondary`, `ghost`, `danger`, `ghost-danger` | `primary` |
| `size` | `xs`, `sm`, `md`, `lg` | `md` |
| `loading` | boolean | false |

`IconButton` is square and requires an accessible label. `ButtonLink` uses the nearest link adapter or an anchor. It accepts `href`, anchor attributes and `icon` for a square link. `buttonClass` returns the styles for `variant`, `size`, `icon` and `className`.

The button supports `--pui-button-background`, `--pui-button-hover`, `--pui-button-color` and `--pui-button-radius`. Its slots are `content` and `spinner`. Loading preserves width. Changing the actual label resizes the control immediately.
