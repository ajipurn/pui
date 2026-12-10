import { useState } from "react";
import { Checkbox } from "@/components/pui/checkbox/checkbox";
import styles from "./checkbox-demo.module.css";

/** The uiarc.dev preview: a checked "Include archived projects" field; each toggle announces the new state in the status row, which starts empty. */
export function CheckboxDemo() {
  const [included, setIncluded] = useState(true);
  const [status, setStatus] = useState("");

  return (
    <div className={styles.demo}>
      <div className={styles.surface}>
        <Checkbox
          label="Include archived projects"
          description="Show projects that are no longer active."
          checked={included}
          onCheckedChange={(next) => {
            const on = next === true;
            setIncluded(on);
            setStatus(on ? "Archived projects included" : "Archived projects hidden");
          }}
        />
      </div>
      <div className={styles.status} role="status">{status}</div>
    </div>
  );
}
