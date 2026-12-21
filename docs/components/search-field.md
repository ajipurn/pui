# Search field

```tsx
import { SearchField } from "@/components/pui/search-field/search-field";

<SearchField label="Find files" hideLabel size="sm" placeholder="Find files"
  value={query} onValueChange={setQuery} />
<SearchField label="Search runs" name="q" defaultValue="nightly" />
```

`SearchField` renders a native search input with a search icon and a clear button. It shares [Input](input.md) sizing, error messages, classes and label behavior. The ref targets the input.

- Use `value` with `onValueChange(text)` for a controlled search. Use `defaultValue` for local state.
- Native `onChange(event)` receives typing and clearing. The clear action keeps focus in the field. `clearLabel` defaults to "Clear search".
- Escape clears a nonempty, editable field. Prevent the keyboard event in `onKeyDown` to override this behavior. A second Escape can dismiss a surrounding popup.
- The clear button is hidden for empty, disabled and read-only fields. An uncontrolled input follows its form's reset.
