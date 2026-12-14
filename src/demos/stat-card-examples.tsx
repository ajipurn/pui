import { useState, type CSSProperties } from "react";
import { IconListCheck } from "@tabler/icons-react";
import { Button } from "@/components/pui/button/button";
import { StatCard } from "@/components/pui/stat-card/stat-card";

const root: CSSProperties = { display: "grid", gap: "var(--pui-space-8)", width: "min(248px, 100%)", lineHeight: "var(--pui-leading-compact)", letterSpacing: "var(--pui-tracking-body)" };
const example: CSSProperties = { display: "grid", gap: "var(--pui-space-3)" };
const row: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--pui-space-2)" };
const caption: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

type Tone = "success" | "warning" | "danger";

/** A status dot for the icon slot; the slot centres it in 16px, so its label lines up with icon rows. */
function Dot({ tone }: { tone: Tone }) {
  return <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: `var(--pui-${tone})` }} />;
}

/** What the API and its workers report, in the order the button steps through them. */
const STATUS: { tone: Tone; value: string }[] = [
  { tone: "danger", value: "offline" },
  { tone: "warning", value: "starting" },
  { tone: "success", value: "2 running" },
];

/** The fstack sidebar footer: a status row with a text value, a long label, and a counted number. */
export function Examples() {
  const [status, setStatus] = useState(2);
  const [queued, setQueued] = useState(12);
  const { tone, value } = STATUS[status];
  return (
    <div style={root}>
      <div style={example}>
        <StatCard aria-label="API and workers" icon={<Dot tone={tone} />} label="Development" value={value} />
        <div style={row}>
          <Button variant="secondary" size="sm" onClick={() => setStatus((s) => (s + 1) % STATUS.length)}>
            Next status
          </Button>
          <span style={caption}>A status dot and a text value. Screen readers announce each change.</span>
        </div>
      </div>
      <div style={example}>
        <StatCard
          icon={<Dot tone="warning" />}
          label="Background workers on the eu-west-1 staging cluster"
          value="1 of 3"
          title="Background workers on the eu-west-1 staging cluster: 1 of 3"
        />
        <span style={caption}>A long label ends in an ellipsis. The value keeps its full width.</span>
      </div>
      <div style={example}>
        <StatCard icon={<IconListCheck size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" aria-hidden="true" />} label="Jobs queued" value={queued} />
        <div style={row}>
          <Button variant="secondary" size="sm" onClick={() => setQueued((n) => n + 97)}>
            Queue 97
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setQueued(0)}>
            Drain
          </Button>
        </div>
        <span style={caption}>A number rolls to each new value. With reduced motion, it changes at once.</span>
      </div>
    </div>
  );
}
