import { useState } from "react";
import { Input } from "@/components/pui/input/input";
import styles from "./input-demo.module.css";

/** A project name field: clearing it, or leaving only spaces, swaps the helper copy for an error. */
export function InputDemo() {
  const [name, setName] = useState("Arc launch");
  const missing = !name.trim();

  return (
    <div className={styles.demo}>
      <div className={styles.surface}>
        <Input
          label="Project name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          description={missing ? undefined : "Use a short, descriptive name."}
          error={missing ? "Enter a project name." : undefined}
        />
      </div>
      <div className={styles.status} role="status" />
    </div>
  );
}
