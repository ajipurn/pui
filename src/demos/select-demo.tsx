import { Select } from "@/components/pui/select/select";
import s from "./control-demo.module.css";

export function SelectDemo() {
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <Select label="Default access" defaultValue="viewer" options={[
        { value: "editor", label: "Editor", description: "Can edit and publish projects" },
        { value: "viewer", label: "Viewer", description: "Can open projects and leave comments" },
        { value: "", label: "No access", description: "Requires a project invitation" },
        { value: "owner", label: "Owner", disabled: true },
      ]} />
    </div>
  );
}
