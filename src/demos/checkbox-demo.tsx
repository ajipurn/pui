import { Checkbox } from "@/components/pui/checkbox/checkbox";
import s from "./control-demo.module.css";

export function CheckboxDemo() {
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <Checkbox defaultChecked label="Keep a local copy" description="Open files offline from this device." />
      <Checkbox label="Sync on mobile data" description="Downloads can use your data plan." />
    </div>
  );
}
