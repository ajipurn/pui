import { useState, type CSSProperties } from "react";
import { Archive, Download, Ellipsis, Pencil } from "lucide-react";
import { DropdownMenu, type DropdownItem } from "@/components/pui/dropdown-menu/dropdown-menu";
import styles from "./dropdown-menu-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };

/** Project actions behind one trigger; the status line names the last one taken. */
export function DropdownMenuDemo() {
  const [status, setStatus] = useState("");
  const items: DropdownItem[] = [
    { label: "Edit project", icon: <Pencil size={15} />, onSelect: () => setStatus("Edit opened") },
    { label: "Download brief", icon: <Download size={15} />, onSelect: () => setStatus("Brief queued") },
    { label: "Archive", icon: <Archive size={15} />, onSelect: () => setStatus("Project archived"), separatorBefore: true },
  ];

  return (
    <div className={styles.preview} style={type}>
      <div className={styles.surface}>
        <DropdownMenu label="Project actions" icon={<Ellipsis size={15} />} items={items} />
      </div>
      <div className={styles.status} role="status">
        {status}
      </div>
    </div>
  );
}
