import { useState, type CSSProperties } from "react";
import { Check, CircleAlert, CircleDashed, Info, TriangleAlert } from "lucide-react";
import { Badge, type BadgeColor, type BadgeTone } from "@/components/pui/badge/badge";
import { Button } from "@/components/pui/button/button";

// The layout of the Badge preview on uiarc.dev: four rows of badges, then a button that approves the review.
const demo: CSSProperties = { display: "grid", gap: 20, justifyItems: "center", letterSpacing: "-0.15px", lineHeight: 1.4 };
const rows: CSSProperties = { display: "grid", gap: 14, justifyItems: "center" };
const row: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 8 };
const methodTag: CSSProperties = { fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace', letterSpacing: "normal" };

const TONES: BadgeTone[] = ["neutral", "info", "success", "warning", "danger"];
const LARGE = ["Design system", "Beta", "Paid", "Trial ends soon", "Overdue"];
const SMALL = ["Archived", "Syncing", "Live", "Delayed", "Down"];
const METHODS: [string, BadgeColor][] = [
  ["GET", "teal"],
  ["POST", "sky"],
  ["PUT", "orchid"],
  ["PATCH", "violet"],
  ["DELETE", "rose"],
];

/** Tones in three sizes, with icons and dots, categorical method tags, and a label that morphs when the review is approved. */
export function BadgeDemo() {
  const [approved, setApproved] = useState(false);

  return (
    <div style={demo}>
      <div style={rows}>
        <div style={row} role="group" aria-label="Large">
          {LARGE.map((label, i) => (
            <Badge key={label} tone={TONES[i]} size="lg">
              {label}
            </Badge>
          ))}
        </div>
        <div style={row} role="group" aria-label="Medium">
          <Badge tone="neutral" icon={<CircleDashed />}>
            Draft
          </Badge>
          <Badge tone={approved ? "success" : "info"} icon={approved ? <Check /> : <Info />}>
            {approved ? "Approved" : "In review"}
          </Badge>
          <Badge tone="success" icon={<Check />}>
            Ready
          </Badge>
          <Badge tone="warning" icon={<TriangleAlert />}>
            Needs attention
          </Badge>
          <Badge tone="danger" icon={<CircleAlert />}>
            Failed
          </Badge>
        </div>
        <div style={row} role="group" aria-label="Small">
          {SMALL.map((label, i) => (
            <Badge key={label} tone={TONES[i]} size="sm" dot>
              {label}
            </Badge>
          ))}
        </div>
        <div style={row} role="group" aria-label="Method tags">
          {METHODS.map(([method, color]) => (
            <Badge key={method} color={color} style={methodTag}>
              {method}
            </Badge>
          ))}
        </div>
      </div>
      <Button variant="secondary" size="sm" aria-pressed={approved} onClick={() => setApproved((v) => !v)}>
        {approved ? "Reopen review" : "Approve review"}
      </Button>
    </div>
  );
}
