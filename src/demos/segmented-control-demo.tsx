import { useState, type CSSProperties, type ReactNode } from "react";
import { SegmentedControl, type SegmentedOption } from "@/components/pui/primitives/segmented-control/segmented-control";

type Range = "day" | "week" | "month" | "year";
type View = "list" | "board" | "calendar";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const RANGES: readonly SegmentedOption<Range>[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
];

const VIEWS: readonly SegmentedOption<View>[] = [
  {
    value: "list",
    label: (
      <>
        <Icon>
          <path d="M5.5 4h8M5.5 8h8M5.5 12h8M2.5 4h.01M2.5 8h.01M2.5 12h.01" />
        </Icon>
        List
      </>
    ),
  },
  {
    value: "board",
    label: (
      <>
        <Icon>
          <rect x="2.5" y="2.5" width="4" height="11" rx="1.25" />
          <rect x="9.5" y="2.5" width="4" height="7" rx="1.25" />
        </Icon>
        Board
      </>
    ),
  },
  {
    value: "calendar",
    label: (
      <>
        <Icon>
          <rect x="2.5" y="3.5" width="11" height="10" rx="2" />
          <path d="M2.5 7h11M5.5 2v3M10.5 2v3" />
        </Icon>
        Calendar
      </>
    ),
  },
];

const stack: CSSProperties = { display: "grid", gap: 20 };
const section: CSSProperties = { display: "grid", gap: 8, justifyItems: "start" };
const caption: CSSProperties = { margin: 0 };

/** A text-only control and one whose options pair an icon with text. */
export function SegmentedControlDemo() {
  const [range, setRange] = useState<Range>("week");
  const [view, setView] = useState<View>("board");

  return (
    <div className="card">
      <div className="head">
        <h2 className="title">Segmented control</h2>
        <span className="meta">pui/segmented-control</span>
      </div>
      <div style={stack}>
        <section style={section}>
          <p className="meta" style={caption}>
            Text · <span data-testid="range-value">{range}</span>
          </p>
          <SegmentedControl label="Range" options={RANGES} value={range} onValueChange={setRange} />
        </section>
        <section style={section}>
          <p className="meta" style={caption}>
            Icon and text · <span data-testid="view-value">{view}</span>
          </p>
          <SegmentedControl label="View" options={VIEWS} value={view} onValueChange={setView} />
        </section>
      </div>
    </div>
  );
}
