import { useState, type CSSProperties } from "react";
import { ChevronDown, Copy, Ellipsis, LogOut, Pencil, Plug, Settings, Trash2, User } from "lucide-react";
import { Button, IconButton } from "@/components/pui/button/button";
import { Dialog, DialogContent } from "@/components/pui/dialog/dialog";
import { DropdownMenu, type DropdownItem } from "@/components/pui/dropdown-menu/dropdown-menu";

const root: CSSProperties = {
  display: "grid",
  gap: 14,
  justifyItems: "center",
  width: "min(520px, 100%)",
  letterSpacing: "-0.15px",
  lineHeight: 1.4,
};
const row: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: 12,
};
const caption: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: 13, minHeight: 18 };
const account: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  padding: "5px 12px 5px 5px",
  border: "1px solid var(--pui-border)",
  borderRadius: 999,
  background: "var(--pui-surface)",
  color: "var(--pui-foreground)",
  font: "inherit",
  fontSize: 13,
  fontWeight: 500,
  letterSpacing: "inherit",
  cursor: "pointer",
};
const avatar: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: 28,
  height: 28,
  borderRadius: "50%",
  background: "var(--pui-surface-muted)",
  color: "var(--pui-text-secondary)",
  fontSize: 11,
  fontWeight: 600,
};

/**
 * The custom trigger pui adds: an IconButton, a Button, or any element in place of Arc's label and icon, plus side and align.
 * The last menu opens a Dialog from an item; closing the dialog returns focus to the menu's trigger.
 */
export function Examples() {
  const [last, setLast] = useState("");
  const [editing, setEditing] = useState(false);
  const actions = (scope: string): DropdownItem[] => [
    { label: "Rename", icon: <Pencil size={15} />, onSelect: () => setLast(`${scope}: Rename`) },
    { label: "Duplicate", icon: <Copy size={15} />, onSelect: () => setLast(`${scope}: Duplicate`) },
    { label: "Delete", icon: <Trash2 size={15} />, destructive: true, separatorBefore: true, onSelect: () => setLast(`${scope}: Delete`) },
  ];
  return (
    <div style={root}>
      <div style={row}>
        <DropdownMenu
          trigger={
            <IconButton variant="ghost" size="sm" aria-label="Row actions">
              <Ellipsis size={16} />
            </IconButton>
          }
          items={actions("Row")}
        />
        <DropdownMenu
          align="start"
          trigger={
            <Button variant="secondary" size="sm">
              Actions <ChevronDown size={14} />
            </Button>
          }
          items={actions("Project")}
        />
        <DropdownMenu
          side="top"
          align="start"
          trigger={
            <button type="button" style={account}>
              <span style={avatar} aria-hidden="true">
                MK
              </span>
              Mara Kim
            </button>
          }
          items={[
            { label: "Profile", icon: <User size={15} />, onSelect: () => setLast("Account: Profile") },
            { label: "Settings", icon: <Settings size={15} />, onSelect: () => setLast("Account: Settings") },
            { label: "Sign out", icon: <LogOut size={15} />, separatorBefore: true, onSelect: () => setLast("Account: Sign out") },
          ]}
        />
        <DropdownMenu
          trigger={
            <IconButton variant="secondary" size="sm" aria-label="Connection actions">
              <Plug size={16} />
            </IconButton>
          }
          items={[
            { label: "Edit connection", icon: <Pencil size={15} />, onSelect: () => setEditing(true) },
            { label: "Disconnect", icon: <LogOut size={15} />, destructive: true, separatorBefore: true, onSelect: () => setLast("Connection: Disconnect") },
          ]}
        />
      </div>
      <Dialog open={editing} onOpenChange={setEditing}>
        <DialogContent
          title="Edit connection"
          description="Opened from a menu item."
          footer={
            <Button variant="primary" size="sm" onClick={() => setEditing(false)}>
              Done
            </Button>
          }
        />
      </Dialog>
      <span style={caption} role="status">
        {last ? `Last action: ${last}` : "trigger: IconButton, Button, or a plain button opening upward"}
      </span>
    </div>
  );
}
