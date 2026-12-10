import { useState } from "react";
import { RadioGroup } from "@/components/pui/radio-group/radio-group";
import styles from "./radio-group-demo.module.css";

const modes = [
  { value: "focused", label: "Focused review", description: "One reviewer at a time." },
  { value: "open", label: "Open review", description: "Everyone can comment together." },
  { value: "async", label: "Async review", description: "Reviewers leave notes when they can." },
];

/** The uiarc.dev preview: three review modes with "Focused review" chosen, above the preview's empty status row. */
export function RadioGroupDemo() {
  const [mode, setMode] = useState("focused");

  return (
    <div className={styles.demo}>
      <div className={styles.surface}>
        <RadioGroup label="Review mode" options={modes} value={mode} onValueChange={setMode} />
      </div>
      <div className={styles.status} role="status" />
    </div>
  );
}
