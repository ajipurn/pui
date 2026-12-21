# Breadcrumb

```tsx
import { Breadcrumb } from "@/components/pui/breadcrumb/breadcrumb";

<Breadcrumb ariaLabel="Project path" items={[
  { label: "Workspace", href: "/projects" },
  { label: "Orbit", onClick: openProject },
  { label: "Design files" },
]} />
```

Each item has a text `label`. Items with an `href` use the link adapter from [PuiProvider](../theme.md). A standalone `onClick` renders a button. Omit both to render text. The last item gets `aria-current="page"`. An empty array renders nothing.

`ariaLabel` defaults to "Breadcrumb". Use distinct names for multiple navigation landmarks. `className` styles the `nav` element.
