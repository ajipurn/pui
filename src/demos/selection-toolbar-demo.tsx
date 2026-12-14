import { useState } from "react";
import { IconArchive, IconTrash } from "@tabler/icons-react";
import { Checkbox } from "@/components/pui/checkbox/checkbox";
import { SelectionToolbar } from "@/components/pui/blocks/selection-toolbar/selection-toolbar";
import { PROJECTS } from "./data/selection-toolbar";
import styles from "./selection-toolbar-demo.module.css";

/** The docs preview: a checkbox list of projects with the bar under it, and a status line for the last bulk action. */
export function SelectionToolbarDemo() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set(["atlas", "spring"]));
  const [status, setStatus] = useState("");

  const toggle = (id: string, checked: boolean) => {
    const next = new Set(selected);
    if (checked) next.add(id);
    else next.delete(id);
    setSelected(next);
  };
  const apply = (verb: string) => {
    setStatus(`${selected.size} project${selected.size === 1 ? "" : "s"} ${verb}`);
    setSelected(new Set());
  };

  return (
    <div className={styles.preview}>
      <div className={styles.demo}>
        <ul className={styles.list} aria-label="Projects">
          {PROJECTS.map((project) => (
            <li key={project.id} className={styles.row}>
              <Checkbox
                checked={selected.has(project.id)}
                onCheckedChange={(checked) => toggle(project.id, checked)}
                aria-label={`Select ${project.name}`}
              />
              <span className={styles.copy}>
                <span className={styles.name}>{project.name}</span>
                <span className={styles.meta}>{project.meta}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className={styles.slot}>
          <SelectionToolbar
            count={selected.size}
            noun="project"
            onClear={() => setSelected(new Set())}
            actions={[
              { label: "Archive", icon: <IconArchive aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />, onClick: () => apply("archived") },
              { label: "Delete", icon: <IconTrash aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />, onClick: () => apply("deleted"), destructive: true },
            ]}
          />
        </div>
      </div>
      <div className={styles.status} role="status">
        {status}
      </div>
    </div>
  );
}
