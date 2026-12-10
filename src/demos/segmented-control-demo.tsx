import { useState } from "react";
import { SegmentedControl, type Segment } from "@/components/pui/segmented-control/segmented-control";

const VIEWS: Segment[] = [
  { value: "review", label: "Review" },
  { value: "activity", label: "Activity" },
  { value: "files", label: "Files" },
];

/** The Segmented control preview on uiarc.dev: one control straight on the stage. */
export function SegmentedControlDemo() {
  const [view, setView] = useState("review");
  return (
    <div style={{ letterSpacing: "-0.15px", lineHeight: 1.4 }}>
      <SegmentedControl label="Project view" options={VIEWS} value={view} onValueChange={setView} />
    </div>
  );
}
