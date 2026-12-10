import { useState, type CSSProperties } from "react";
import { Button } from "@/components/pui/button/button";
import { Progress } from "@/components/pui/progress/progress";

const root: CSSProperties = {
  display: "grid",
  gap: 28,
  width: "min(380px, 100%)",
  letterSpacing: "-0.15px",
  lineHeight: 1.4,
};
const example: CSSProperties = { display: "grid", gap: 10 };
const row: CSSProperties = { display: "flex", alignItems: "center", gap: 10 };
const caption: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: 13 };

const ROWS = 120;

/** What pui adds to Arc's Progress: an indeterminate state (value null), valueLabel, and an aria-label when there is no visible label. */
export function Examples() {
  const [imported, setImported] = useState<number | null>(null);
  const done = imported !== null && imported >= ROWS;
  const step = () => setImported((rows) => (rows === null ? 0 : rows >= ROWS ? null : Math.min(ROWS, rows + 30)));
  return (
    <div style={root}>
      <div style={example}>
        <Progress
          label={imported === null ? "Waiting for the worker" : "Importing rows"}
          value={imported}
          max={ROWS}
          valueLabel={imported === null ? undefined : `${imported} of ${ROWS}`}
          showValue
        />
        <div style={row}>
          <Button variant="secondary" size="sm" onClick={step}>
            {imported === null ? "Start" : done ? "Reset" : "Import 30"}
          </Button>
          <span style={caption}>value null slides a stripe; valueLabel replaces the percentage.</span>
        </div>
      </div>
      <div style={example}>
        <Progress aria-label="Syncing calendars" value={null} />
        <span style={caption}>No label: aria-label names the bar, and nothing shows above it.</span>
      </div>
    </div>
  );
}
