# Pagination

```tsx
import { Pagination } from "pui/pagination";

<Pagination label="Project pages" page={page} pageCount={Math.ceil(total / 20)}
  size="sm" onPageChange={setPage} />
```

`page` is one-based. `onPageChange` receives the new page number. The displayed page is clamped to the valid range. With zero pages, the navigation landmark contains no controls. Previous and Next are disabled at the edges.

The control shows up to five numbered buttons, with `aria-current="page"` on the current one. The number strip can scroll independently at narrow widths. Use `className` on the navigation landmark, `size` for its buttons and `messages.previous`, `messages.next` and `messages.page(number)` to localize their names. Provide different `label` values for multiple pagers.
