import { useState } from "react";
import { Switch } from "@/components/pui/switch/switch";
import styles from "./switch-demo.module.css";

/** The uiarc.dev preview: a "Weekly digest" switch that starts on, above the preview's empty status row. */
export function SwitchDemo() {
  const [digest, setDigest] = useState(true);

  return (
    <div className={styles.demo}>
      <div className={styles.surface}>
        <Switch label="Weekly digest" checked={digest} onCheckedChange={setDigest} />
      </div>
      <div className={styles.status} role="status" />
    </div>
  );
}
