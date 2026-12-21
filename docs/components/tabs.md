# Tabs

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/pui/tabs/tabs";

<Tabs defaultValue="draft" size="sm">
  <TabsList aria-label="Release">
    <TabsTrigger value="draft">Draft</TabsTrigger>
    <TabsTrigger value="checks" disabled>Checks</TabsTrigger>
    <TabsTrigger value="history">History</TabsTrigger>
  </TabsList>
  <TabsContent value="draft" forceMount><Editor /></TabsContent>
  <TabsContent value="history"><History /></TabsContent>
</Tabs>
```

Pair each trigger with a panel by `value` and give the list an accessible name. Each part forwards its ref and Radix Tabs props. Supply `value` and `onValueChange` to control selection. `defaultValue` sets the initial tab for local state.

- `size` on the root accepts `xs`, `sm`, `md` (default) and `lg`.
- Arrow keys move focus and skip disabled tabs. Use `activationMode="manual"` to require Enter or Space for activation. Set `orientation="vertical"` for a column.
- `forceMount` preserves a panel's child state. Inactive panels remain hidden. Inputs inside a mounted panel still belong to the surrounding form.
- The list scrolls horizontally when space is limited. Target the `tabs`, `tabs-list`, `tab` and `tab-panel` slots or pass `className` to each part.
