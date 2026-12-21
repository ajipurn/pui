# Calendar

```tsx
import { Calendar, useToday } from "@/components/pui/calendar/calendar";

const today = useToday();
<Calendar value={day} onChange={setDay} minDate={today} showToday
  locale="id-ID" weekStartsOn={1} disabledDates={(date) => date.getDay() === 0}
  messages={{ today: "Hari ini", previousMonth: "Bulan lalu", nextMonth: "Bulan depan" }} />
```

`value` and `onChange` represent a selected local date. Navigation keeps its own month unless you supply `month` and `onMonthChange`. A controlled month should be updated in the callback, which receives the first day of the requested month.

- `minDate` and `maxDate` are inclusive. `disabledDates` rejects individual days. Unavailable days remain discoverable by arrow key but cannot be selected.
- `weekStartsOn` accepts Sunday (0, the default) or Monday (1). `locale` formats Gregorian dates and day names. English button labels can be translated through `messages`.
- The month and the year in the title are buttons. The month opens a grid of 12 months and the year opens a decade of years, both limited by `minDate` and `maxDate`. Picking one returns to the days of that month. DatePicker and DateRangePicker share this behaviour. Translate the extra labels with `chooseMonth`, `chooseYear`, `previousYear`, `nextYear`, `previousDecade` and `nextDecade`.
- The optional Today action selects the current local day when allowed. `useToday` returns `undefined` before hydration and updates at local midnight.
- Use `className` on the root, `--pui-calendar-width` for its width and `--pui-day-size` for row height. Style `[data-slot="day"]` within cells marked `aria-selected`, `data-start` or `data-end`.

## Keyboard

Arrows move one day or week. Home and End move to the edges of the week. Page Up and Page Down move by month, clamping to the last available calendar day. Add Shift to move by year. Enter or Space selects the focused date.

In the month or year grid, arrows move one cell or one row, Page Up and Page Down move by a year or a decade, Enter or Space picks the focused cell, and Escape returns to the days without closing a surrounding popup.

## Local date helpers

`startOfDay(date)`, `addDays(date, amount)` and `addMonths(date, amount)` return new dates. `addMonths` returns the **first** day of the destination month. `sameDay(a, b)` compares local calendar fields. Construct local dates with `new Date(year, monthIndex, day)` when working with calendar days.
