import { TagInput } from "@/components/pui/tag-input/tag-input";
import styles from "./tag-input-demo.module.css";

/** The Tag input preview on uiarc.dev: one field with two tags and its hint, in the docs' input preview layout. */
export function TagInputDemo() {
  return (
    <div className={styles.preview}>
      <div className={styles.surface}>
        <div className={styles.field}>
          <TagInput label="Project tags" defaultValue={["release", "web"]} description="Press Enter to add a tag. Press Backspace twice to remove the last one." />
        </div>
      </div>
      {/* uiarc's input previews keep a status line under the field; it stays empty for the tag input but holds its 18px. */}
      <div className={styles.status} role="status" />
    </div>
  );
}
