import { useState, type CSSProperties } from "react";
import { IconAlertTriangle, IconBooks, IconCirclePlay, IconInbox, IconLayoutGrid, IconUsers } from "@tabler/icons-react";
import { LiquidTabBar, type LiquidTab } from "@/components/pui/liquid-tab-bar/liquid-tab-bar";

/** A music app's three sections, every label shown. */
const MUSIC: LiquidTab[] = [
  { value: "listen", label: "Listen", icon: <IconCirclePlay stroke={1.75} aria-hidden="true" /> },
  { value: "browse", label: "Browse", icon: <IconLayoutGrid stroke={1.75} aria-hidden="true" /> },
  { value: "library", label: "Library", icon: <IconBooks stroke={1.75} aria-hidden="true" /> },
];

/** A support desk with a long section name, a two-digit count and a count past 99. */
const DESK: LiquidTab[] = [
  { value: "queue", label: "Queue", badge: 64, badgeLabel: "64 open tickets", icon: <IconInbox stroke={1.75} aria-hidden="true" /> },
  { value: "escalations", label: "Escalations awaiting review", icon: <IconAlertTriangle stroke={1.75} aria-hidden="true" /> },
  { value: "people", label: "People", badge: 128, badgeLabel: "128 people waiting", icon: <IconUsers stroke={1.75} aria-hidden="true" /> },
];

const root: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", justifyItems: "center", gap: 28, width: "min(480px, 100%)", fontSize: "var(--pui-text-md)", lineHeight: "var(--pui-leading-compact)", letterSpacing: "-0.01em" };

export function Examples() {
  const [music, setMusic] = useState("browse");
  const [desk, setDesk] = useState("escalations");
  return (
    <div style={root}>
      <LiquidTabBar tabs={MUSIC} value={music} onValueChange={setMusic} labels="always" label="Music" />
      <LiquidTabBar tabs={DESK} value={desk} onValueChange={setDesk} label="Support desk" />
    </div>
  );
}
