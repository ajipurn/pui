import { useState } from "react";
import { MultiSelect } from "@/components/pui/multi-select/multi-select";
import type { MultiSelectOption } from "@/components/pui/multi-select/multi-select";
import s from "./control-demo.module.css";

const areas: MultiSelectOption[] = [
  { value: "motion", label: "Motion" },
  { value: "accessibility", label: "Accessibility" },
  { value: "content", label: "Content" },
  { value: "research", label: "Research" },
];

/** A review's focus areas: Motion starts picked, and past two picks the rest roll into a +N count. */
export function MultiSelectDemo() {
  const [focus, setFocus] = useState(["motion"]);
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <MultiSelect label="Focus areas" value={focus} onValueChange={setFocus} options={areas} description="Pick the areas to include in the review." />
    </div>
  );
}
