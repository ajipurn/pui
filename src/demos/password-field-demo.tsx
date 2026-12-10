import type { CSSProperties } from "react";
import { PasswordField } from "@/components/pui/password-field/password-field";
import styles from "./password-field-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = {
  fontSize: 15,
  letterSpacing: "-0.15px",
  lineHeight: 1.4,
};

/** The uiarc preview: an access key, hidden until the eye is pressed, with a helper line under it. */
export function PasswordFieldDemo() {
  return (
    <div className={styles.preview} style={type}>
      <div className={styles.surface}>
        <PasswordField
          label="Access key"
          defaultValue="pui-library-secret"
          description="Use at least 8 characters."
        />
      </div>
      <div className={styles.status} role="status" />
    </div>
  );
}
