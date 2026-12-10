import type { CSSProperties } from "react";
import { Select } from "@/components/pui/select/select";
import styles from "./select-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };

const TEAMS = [
  { value: "design", label: "Design" },
  { value: "engineering", label: "Engineering" },
  { value: "research", label: "Research" },
];

/** A team picker: the chosen team rolls in from the direction of the list. */
export function SelectDemo() {
  return (
    <div className={styles.preview} style={type}>
      <div className={styles.surface}>
        <Select label="Team" description="Choose the team that owns this work." defaultValue="design" options={TEAMS} />
      </div>
      <div className={styles.status} role="status" />
    </div>
  );
}
