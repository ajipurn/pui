import { useState } from "react";
import type { CSSProperties } from "react";
import { addDays, startOfDay } from "@/components/pui/calendar/calendar";
import { DatePicker } from "@/components/pui/date-picker/date-picker";
import styles from "./date-picker-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };
const spoken = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" });

/** A launch date three days out: past days are blocked, Today jumps back, and the line below confirms each pick or clear. */
export function DatePickerDemo() {
  const [today] = useState(() => startOfDay(new Date()));
  const [launch, setLaunch] = useState<Date | undefined>(() => addDays(today, 3));
  const [status, setStatus] = useState("");
  const change = (date: Date | undefined) => {
    setLaunch(date);
    setStatus(date ? `Launch set for ${spoken.format(date)}` : "Launch date cleared");
  };
  return (
    <div className={styles.preview} style={type}>
      <div className={styles.surface}>
        <DatePicker label="Launch date" description="Pick the date for the review handoff." value={launch} onChange={change} minDate={today} showToday />
      </div>
      <div className={styles.status} role="status">{status}</div>
    </div>
  );
}
