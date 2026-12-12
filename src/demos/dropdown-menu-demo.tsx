import { useState } from "react";
import { Archive, Download, Ellipsis, Pencil } from "lucide-react";
import { DropdownMenu } from "@/components/pui/dropdown-menu/dropdown-menu";
import s from "./dropdown-menu-demo.module.css";

/** A project's actions behind one trigger; the line under it reports what the last choice did. */
export function DropdownMenuDemo() {
  const [status, setStatus] = useState("");
  return (
    <div className={s.demo}>
      <DropdownMenu label="Project actions" icon={<Ellipsis size={15} strokeWidth={2} />} items={[
        { label: "Edit project", icon: <Pencil size={15} strokeWidth={2} />, onSelect: () => setStatus("Editing project") },
        { label: "Download brief", icon: <Download size={15} strokeWidth={2} />, onSelect: () => setStatus("Brief queued") },
        { label: "Archive", icon: <Archive size={15} strokeWidth={2} />, separatorBefore: true, onSelect: () => setStatus("Project archived") },
      ]} />
      <p className={s.status} role="status">{status}</p>
    </div>
  );
}
