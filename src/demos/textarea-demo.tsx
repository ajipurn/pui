import { Textarea } from "@/components/pui/textarea/textarea";
import styles from "./textarea-demo.module.css";

/** A project note with helper copy, resizable downward. */
export function TextareaDemo() {
  return (
    <div className={styles.demo}>
      <div className={styles.surface}>
        <Textarea label="Project note" defaultValue="Keep the final pass calm and focused." description="Visible to everyone on the project." />
      </div>
      <div className={styles.status} role="status" />
    </div>
  );
}
