import { useState } from "react";
import type { CSSProperties } from "react";
import { MultiSelect } from "@/components/pui/multi-select/multi-select";
import type { MultiSelectOption } from "@/components/pui/multi-select/multi-select";
import styles from "./multi-select-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };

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
    <div className={styles.preview} style={type}>
      <div className={styles.surface}>
        <MultiSelect label="Focus areas" value={focus} onValueChange={setFocus} options={areas} description="Pick the areas to include in the review." />
      </div>
      <div className={styles.status} role="status" />
    </div>
  );
}
