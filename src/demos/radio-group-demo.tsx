import { useState } from "react";
import { RadioGroup } from "@/components/pui/radio-group/radio-group";
import s from "./control-demo.module.css";

export function RadioGroupDemo() {
  const [value, setValue] = useState("daily");
  return (
    <div className={s.stack}>
      <RadioGroup name="updates" label="Project updates" value={value} onValueChange={setValue}
        options={[
          { value: "live", label: "Immediately", description: "One email for each update" },
          { value: "daily", label: "Daily digest", description: "A summary every morning" },
          { value: "off", label: "Never" },
        ]} />
    </div>
  );
}
