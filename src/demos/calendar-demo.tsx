import { useState } from "react";
import { Calendar } from "@/components/pui/calendar/calendar";

export function CalendarDemo() {
  const [day, setDay] = useState(new Date(2028, 0, 31));
  return (
    <Calendar value={day} onChange={setDay} weekStartsOn={1}
      minDate={new Date(2028, 0, 1)} maxDate={new Date(2028, 2, 31)}
      disabledDates={(date) => date.getDay() === 0} />
  );
}
