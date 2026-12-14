import { IconLock } from "@tabler/icons-react";
import { PasswordField } from "@/components/pui/password-field/password-field";
import s from "./control-demo.module.css";

export function PasswordFieldDemo() {
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <PasswordField startAdornment={<IconLock aria-hidden="true" size="1em" />} label="Preview password" defaultValue="sample-only" autoComplete="off"
        description="Use the eye button to check the sample text." />
    </div>
  );
}
