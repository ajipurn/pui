import { useState } from "react";
import { Textarea } from "@/components/pui/textarea/textarea";
import s from "./control-demo.module.css";

export function TextareaDemo() {
  const [notes, setNotes] = useState("Updated the navigation and added keyboard shortcuts.");
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <Textarea label="Release notes" rows={4} maxLength={240} value={notes}
        onChange={(event) => setNotes(event.target.value)} description={notes.length + " / 240 characters"}
        error={!notes.trim() ? "Add a short summary before publishing." : undefined} />
    </div>
  );
}
