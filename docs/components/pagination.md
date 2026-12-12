# Pagination

```tsx
import { Pagination } from "pui/pagination";

<Pagination label="Project pages" page={page} pageCount={Math.ceil(total / pageSize)}
  size="sm" onPageChange={setPage}
  pageSize={pageSize} pageSizes={[10, 25, 50]} onPageSizeChange={setPageSize} />
```

`page` is one-based. `onPageChange` receives the new page number. The displayed page is clamped to the valid range. With zero pages, the navigation landmark contains no controls. Previous, Next and the five-page jumps are disabled at the edges; a jump that would pass the first or last page stops there.

Up to seven pages are all shown. With more, the control shows the first page, the last page and the pages around the current one, with `…` for each hidden run, so the strip always takes seven slots. The current page has `aria-current="page"`. On screens 480px wide or narrower, the five-page jumps are hidden so the numbers fit on a phone. Below about 340px, the number strip can scroll independently.

Pass `pageSize` and `onPageSizeChange` together to show a rows-per-page select before the pager. `pageSizes` lists its choices (default `[10, 25, 50, 100]`; the current size is added when missing). Changing the size calls `onPageSizeChange` and then `onPageChange` with the page that keeps the first row of the current page in view. Recompute `pageCount` from the new size.

`disabled` turns off every control, for example while the next page loads. Use `className` on the navigation landmark and `size` for its buttons and select. Localize names with `messages.previous`, `messages.next`, `messages.back`, `messages.forward`, `messages.page(number)`, `messages.pageSize` (the select's label) and `messages.perPage(size)` (each choice). Provide different `label` values for multiple pagers.
