# Pagination

```tsx
import { Pagination } from "@/components/pui/pagination/pagination";

<Pagination label="Project pages" page={page} pageCount={Math.ceil(total / pageSize)}
  size="sm" onPageChange={setPage} total={total}
  pageSize={pageSize} pageSizes={[10, 25, 50]} onPageSizeChange={setPageSize} />
```

`page` is one-based. `onPageChange` receives the new page number. The displayed page is clamped to the valid range. With zero pages, the navigation landmark contains no controls. Previous and Next are disabled at the edges.

Up to seven pages are all shown. With more, the control shows the first page, the last page and the pages around the current one, with `…` for each hidden run, so the strip always takes seven slots. The current page has `aria-current="page"` and a tinted marker that glides between pages. Below about 340px, the number strip can scroll independently.

Each `…` is a Go to page button. It opens a number field in its place: Enter goes to the typed page, clamped to the valid range, and focuses it. Escape or leaving the field puts the `…` back without changing the page.

Pass `total` (the number of items) with `pageSize` to show the visible range, such as "41–60 of 156", before the pager. The range reserves the width of its longest value, so the pager does not move between pages. The pager has no surface of its own; give it a full width with `className` to place the range and the pager at either end.

Pass `pageSize` and `onPageSizeChange` together to show a rows-per-page select after the range. `pageSizes` lists its choices (default `[10, 25, 50, 100]`; the current size is added when missing). Changing the size calls `onPageSizeChange` and then `onPageChange` with the page that keeps the first row of the current page in view. Recompute `pageCount` from the new size.

`disabled` turns off every control, for example while the next page loads. Use `className` on the navigation landmark and `size` for its buttons and select. Localize names with `messages.previous`, `messages.next`, `messages.page(number)`, `messages.goTo` (the gap and its field), `messages.range(first, last, total)`, `messages.pageSize` (the select's label) and `messages.perPage(size)` (each choice). Provide different `label` values for multiple pagers.
