import { useState } from "react";
import { Check, Copy, Plus, Save, RotateCcw, Trash2 } from "lucide-react";
import { Button, IconButton, type ButtonSize } from "@/components/pui/button/button";
import s from "./control-demo.module.css";

export function ButtonDemo() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [count, setCount] = useState(1);
  const sizes: ButtonSize[] = ["xs", "sm", "md", "lg"];
  return (
    <div className={`${s.actions} ${s.surface}`}>
      <section className={s.section}>
        <strong className={s.caption}>Draft actions</strong>
        <div className={s.row}>
          <Button loading={saving} onClick={() => {
            setSaving(true);
            setTimeout(() => { setSaved(true); setSaving(false); }, 900);
          }}>
            {saved ? <Check aria-hidden /> : <Save aria-hidden />} {saved ? "Saved" : "Save draft"}
          </Button>
          <Button variant="secondary" onClick={() => setCount((n) => n + 1)}><Copy aria-hidden /> Duplicate</Button>
          <Button variant="ghost" onClick={() => { setCount(1); setSaved(false); }}><RotateCcw aria-hidden /> Reset</Button>
        </div>
      </section>
      <section className={s.section}>
        <strong className={s.caption}>Button sizes</strong>
        <div className={s.row}>
          {sizes.map((size) => <Button key={size} size={size} variant="secondary" onClick={() => setCount((n) => n + 1)}>
            <Plus aria-hidden /> Add
          </Button>)}
        </div>
      </section>
      <section className={s.section}>
        <strong className={s.caption}>Remove drafts</strong>
        <div className={s.row}>
          <Button variant="danger" disabled={!count} onClick={() => setCount(0)}><Trash2 aria-hidden /> Clear {count} {count === 1 ? "draft" : "drafts"}</Button>
          <IconButton variant="ghost-danger" aria-label="Remove last draft" disabled={!count} onClick={() => setCount((n) => n - 1)}>
            <Trash2 aria-hidden />
          </IconButton>
        </div>
      </section>
    </div>
  );
}
