import { useState, type CSSProperties } from "react";
import { SegmentedControl, type Segment, type SegmentedControlProps } from "@/components/pui/segmented-control/segmented-control";

const root: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "auto minmax(0, 1fr)",
  alignItems: "center",
  gap: "16px 20px",
  width: "min(420px, 100%)",
  letterSpacing: "var(--pui-tracking-body)",
  lineHeight: "var(--pui-leading-compact)",
};
const caption: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

const VIEWS: Segment[] = [
  { value: "review", label: "Review" },
  { value: "activity", label: "Activity" },
  { value: "files", label: "Files" },
];

const SIZES: { size: NonNullable<SegmentedControlProps["size"]>; note: string }[] = [
  { size: "xs", note: "xs, 24px" },
  { size: "sm", note: "sm, 32px" },
  { size: "md", note: "md, 40px (default)" },
  { size: "lg", note: "lg, 48px" },
];

/** The size prop pui adds: one value shared by a control at every size, each as tall as a Button of that size. */
export function Examples() {
  const [view, setView] = useState("review");
  return (
    <div style={root}>
      {SIZES.map(({ size, note }) => (
        <div key={size} style={{ display: "contents" }}>
          <span style={caption}>{note}</span>
          <div>
            <SegmentedControl size={size} label={`Project view, ${size}`} options={VIEWS} value={view} onValueChange={setView} />
          </div>
        </div>
      ))}
    </div>
  );
}
