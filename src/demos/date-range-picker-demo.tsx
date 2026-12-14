import { IconChartBar } from "@tabler/icons-react";
import { useState } from "react";
import { addDays } from "@/components/pui/calendar/calendar";
import { DateRangePicker, useToday, type DateRange } from "@/components/pui/date-range-picker/date-range-picker";
import s from "./control-demo.module.css";

export function DateRangePickerDemo() {
  const today = useToday();
  const [range, setRange] = useState<DateRange>();
  const period = range ?? (today && { start: addDays(today, -6), end: today });
  const days = period && 1 + Math.round((+period.end - +period.start) / 86400000);
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <div className={s.row}>
        <span className={s.item}><IconChartBar size="1em" aria-hidden />Usage report</span>
        <DateRangePicker value={period} onChange={setRange} label="Report period" maxDate={today} weekStartsOn={1} />
      </div>
      <span role="status">{days} {days === 1 ? "day" : "days"} selected</span>
    </div>
  );
}
