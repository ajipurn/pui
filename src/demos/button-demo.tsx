import { useState } from "react";
import { Check, Copy, Plus, RotateCcw, Trash2 } from "lucide-react";
import { Button, IconButton, type ButtonSize } from "@/components/pui/button/button";
import s from "./control-demo.module.css";

export function ButtonDemo() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [count, setCount] = useState(1);
  const sizes: ButtonSize[] = ["xs", "sm", "md", "lg"];
  return (
    <div className={s.actions}>
      <div className={s.row}>
        <Button loading={saving} onClick={() => {
          setSaving(true);
          setTimeout(() => { setSaved(true); setSaving(false); }, 900);
        }}>
          {saved && <Check size="1em" aria-hidden />} {saved ? "Saved" : "Save draft"}
        </Button>
        <Button variant="secondary" onClick={() => setCount((n) => n + 1)}><Copy size="1em" aria-hidden /> Duplicate</Button>
        <Button variant="ghost" onClick={() => { setCount(1); setSaved(false); }}><RotateCcw size="1em" aria-hidden /> Reset</Button>
      </div>
      <div className={s.row}>
        {sizes.map((size) => <Button key={size} size={size} variant="secondary" onClick={() => setCount((n) => n + 1)}>
          <Plus size="1em" aria-hidden /> Add
        </Button>)}
      </div>
      <div className={s.row}>
        <Button variant="danger" disabled={!count} onClick={() => setCount(0)}>Clear {count} {count === 1 ? "draft" : "drafts"}</Button>
        <IconButton variant="ghost-danger" aria-label="Remove last draft" disabled={!count} onClick={() => setCount((n) => n - 1)}>
          <Trash2 size="1.15em" aria-hidden />
        </IconButton>
      </div>
    </div>
  );
}
