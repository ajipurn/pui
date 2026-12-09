import { FolderStack } from "@/components/pui/folder-stack/folder-stack";
import { MOODBOARD } from "./folder-stack-data";

/** The docs preview at its own width: a 520px stage. */
export function FolderStackDemo() {
  return (
    <div style={{ width: "min(520px, 100%)" }}>
      <FolderStack items={MOODBOARD} label="Moodboard" />
    </div>
  );
}
