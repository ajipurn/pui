import { useState } from "react";
import type { CSSProperties } from "react";
import { addDays, Calendar, startOfDay } from "@/components/pui/calendar/calendar";
import styles from "./calendar-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };
const spoken = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" });

/** A launch date three days out on an inline month: past days are blocked, Today jumps back, and the line below confirms each pick. */
export function CalendarDemo() {
  const [today] = useState(() => startOfDay(new Date()));
  const [launch, setLaunch] = useState<Date>(() => addDays(today, 3));
  const [status, setStatus] = useState("");
  const change = (date: Date) => {
    setLaunch(date);
    setStatus(`Launch set for ${spoken.format(date)}`);
  };
  return (
    <div className={styles.preview} style={type}>
      <div className={styles.surface}>
        <div className={styles.calendarDemoStage}>
          <div className={styles.calendarDemoFrame}>
            <div className={styles.calendarDemoCard}>
              <Calendar value={launch} onChange={change} minDate={today} showToday />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.status} role="status">{status}</div>
    </div>
  );
}
