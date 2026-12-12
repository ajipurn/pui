import { useState } from "react";
import { DatePicker } from "@/components/pui/date-picker/date-picker";
import s from "./control-demo.module.css";

export function DatePickerDemo() {
  const [day, setDay] = useState<Date>();
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <DatePicker label="Review date" description="Reviews are available Monday to Friday."
        value={day} onChange={setDay} showToday disabledDates={(date) => [0, 6].includes(date.getDay())} />
    </div>
  );
}
