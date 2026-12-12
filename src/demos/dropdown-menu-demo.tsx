import { useState } from "react";
import { Archive, FolderInput, Layers, Pencil, Star } from "lucide-react";
import { DropdownMenu } from "@/components/pui/dropdown-menu/dropdown-menu";
import { Button } from "@/components/pui/button/button";
import { Dialog, DialogContent } from "@/components/pui/dialog/dialog";
import { Input } from "@/components/pui/input/input";
import s from "./control-demo.module.css";

export function DropdownMenuDemo() {
  const [starred, setStarred] = useState(false);
  const [name, setName] = useState("Orbit");
  const [folder, setFolder] = useState("Personal");
  const [editing, setEditing] = useState(false);
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <div className={s.row}>
        <span className={s.item} role="status"><Layers size="1.1em" aria-hidden />{starred && <Star size={14} fill="currentColor" aria-label="Starred" />} {name} · {folder}</span>
        <DropdownMenu label="Manage" items={[
          { type: "checkbox", label: "Star project", icon: <Star size={16} />, checked: starred, onCheckedChange: setStarred },
          { label: "Rename", icon: <Pencil size={16} />, onSelect: () => setEditing(true) },
          { type: "submenu", label: "Move to", icon: <FolderInput size={16} />, items: [
            { type: "radio", label: "Folder", value: folder, onValueChange: setFolder,
              options: ["Personal", "Shared", "Archive"].map((label) => ({ value: label, label })) },
          ] },
          { label: "Archive project", separatorBefore: true, icon: <Archive size={16} />,
            disabled: folder === "Archive", onSelect: () => setFolder("Archive") },
        ]} />
      </div>
      <Dialog open={editing} onOpenChange={setEditing}>
        <DialogContent title="Rename project" footer={<Button type="submit" form="rename">Save name</Button>}>
          <form id="rename" onSubmit={(event) => {
            event.preventDefault();
            setName(String(new FormData(event.currentTarget).get("title")).trim());
            setEditing(false);
          }}>
            <Input label="Name" name="title" required pattern=".*\S.*" defaultValue={name} maxLength={30} />
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
