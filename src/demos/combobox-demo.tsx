import { useState } from "react";
import { Combobox } from "@/components/pui/combobox/combobox";
import s from "./control-demo.module.css";

const offices = [
  { value: "jkt", label: "Jakarta", keywords: ["Indonesia", "JKT"] },
  { value: "kul", label: "Kuala Lumpur", disabled: true, keywords: ["Malaysia", "KUL"] },
  { value: "sin", label: "Singapore", keywords: ["SIN"] },
  { value: "tyo", label: "Tokyo", keywords: ["Japan", "TYO"] },
];

export function ComboboxDemo() {
  const [office, setOffice] = useState("jkt");
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <Combobox label="Office" value={office} options={offices} onValueChange={setOffice}
        description="Search by city, country or office code." placeholder="Choose an office" />
    </div>
  );
}
