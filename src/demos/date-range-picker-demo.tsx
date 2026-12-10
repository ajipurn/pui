import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import { DateRangePicker, useToday } from "@/components/pui/date-range-picker/date-range-picker";
import type { DateRange } from "@/components/pui/date-range-picker/date-range-picker";
import styles from "./date-range-picker-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };

const lastSevenDays = (): DateRange => {
  const now = new Date();
  return { start: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6), end: new Date(now.getFullYear(), now.getMonth(), now.getDate()) };
};
// Whole days, rounded so a daylight-saving shift inside the range never miscounts.
const dayCount = ({ start, end }: DateRange) => Math.round((end.getTime() - start.getTime()) / 864e5) + 1;

/** The last seven days up to today, with later days blocked; the note under the trigger counts the applied range. */
export function DateRangePickerDemo() {
  const stage = useRef<HTMLDivElement>(null);
  const today = useToday();
  const [range, setRange] = useState(lastSevenDays);
  const days = dayCount(range);
  return (
    <div className={styles.canvas} style={type}>
      <div ref={stage} className={styles.stage}>
        <DateRangePicker value={range} onChange={setRange} maxDate={today} boundary={() => stage.current} />
        <p className={styles.note} aria-live="polite">{days} {days === 1 ? "day" : "days"} selected</p>
      </div>
    </div>
  );
}
