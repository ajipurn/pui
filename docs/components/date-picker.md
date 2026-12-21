# Date picker

```tsx
import { DatePicker } from "@/components/pui/date-picker/date-picker";

const [review, setReview] = useState<Date>();
<DatePicker label="Review date" value={review} onChange={setReview}
  placeholder="Choose a day" description="Select a weekday." showToday
  disabledDates={(day) => [0, 6].includes(day.getDay())} />
```

This controlled field takes `value` and calls `onChange` with a local date on selection or `undefined` on Clear. Escape and Cancel dismiss without changing the value. Give it a `label` even when using `hideLabel`. `description` and `error` are linked to the trigger.

Use the [Calendar](calendar.md) date bounds, `weekStartsOn`, `locale`, `showToday`, `disabledDates` and navigation messages. `format` accepts `Intl.DateTimeFormatOptions`. `messages.clear` and `messages.cancel` translate the footer.

The trigger accepts native button props, a ref, `className` and PUI `size`. `rootClassName` styles the field wrapper. The popup inherits theme settings and mounts in the nearest dialog or the document body. Supply `container` to choose a different portal target. Serialize the selected day in your application when submitting a form.
