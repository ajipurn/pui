# Date range picker

```tsx
import { DateRangePicker, useToday, type DateRange } from "@/components/pui/date-range-picker/date-range-picker";
import { addDays } from "@/components/pui/calendar/calendar";

const today = useToday();
const [period, setPeriod] = useState<DateRange | null>(null);
<DateRangePicker label="Periode" placeholder="Pilih tanggal" locale="id-ID"
  value={period} onChange={setPeriod} weekStartsOn={1} maxDate={today}
  presets={[{ label: "7 hari terakhir", range: (day) => ({ start: addDays(day, -6), end: day }) }]}
  messages={{ apply: "Terapkan", cancel: "Batal", endDate: "Pilih tanggal akhir",
    previousMonth: "Bulan lalu", nextMonth: "Bulan depan" }} />
```

A range includes both local days. Use `value` with `onChange` or initialize internal state with `defaultValue`. Use `null` for no selection. The trigger displays `placeholder` until a range is applied.

1. Pick a start day and move the pointer or keyboard to preview an interval. Pick the other endpoint in either order. Press Apply after picking just one day to select that day alone, even if you have previewed another date.
2. Presets replace the draft. Each `range(today)` receives a fresh local date. The eight built-in presets are exported as `defaultDateRangePresets`. Pass `presets={[]}` to hide them.
3. Apply commits the ordered dates. Cancel, Escape and outside clicks discard the draft. Both days and presets respect inclusive `minDate` and `maxDate`.

`months="auto"` shows two months at 760px of available width and one below that. A `boundary` callback may return an element to constrain the popup. Force `1` or `2` for a fixed layout. The preset list scrolls horizontally in compact layouts.

`size`, `disabled` and `className` apply to the trigger. The popup mounts under its parent to preserve local styles, focus management and application event delegation. Set `container` to another element when an ancestor clips fixed descendants. [Calendar](calendar.md) documents navigation and date helpers.
