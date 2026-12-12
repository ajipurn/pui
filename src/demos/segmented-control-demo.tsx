import { useState } from "react";
import { SegmentedControl } from "@/components/pui/segmented-control/segmented-control";
import { Badge } from "@/components/pui/badge/badge";
import s from "./control-demo.module.css";

const stages = [
  { value: "draft", label: "Drafts", accessory: <Badge size="sm">2</Badge> },
  { value: "review", label: "In review" },
  { value: "done", label: "Approved" },
] as const;
const results = { draft: "Icon library, Spacing guide", review: "Keyboard shortcuts", done: "Release notes" };

export function SegmentedControlDemo() {
  const [stage, setStage] = useState<keyof typeof results>("draft");
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <SegmentedControl label="Stage" fullWidth options={stages} value={stage} onValueChange={setStage} />
      <span role="status">{results[stage]}</span>
    </div>
  );
}
