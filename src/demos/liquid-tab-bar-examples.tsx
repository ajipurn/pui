import { useState, type CSSProperties, type ReactNode } from "react";
import { LiquidTabBar, type LiquidTab } from "@/components/pui/liquid-tab-bar/liquid-tab-bar";

const icon = (children: ReactNode) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

/** A music app's three sections, every label shown. */
const MUSIC: LiquidTab[] = [
  { value: "listen", label: "Listen", icon: icon(<><circle cx="12" cy="12" r="10" /><path d="m10 8 6 4-6 4z" /></>) },
  { value: "browse", label: "Browse", icon: icon(<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>) },
  { value: "library", label: "Library", icon: icon(<><path d="m16 6 4 14" /><path d="M12 6v14" /><path d="M8 8v12" /><path d="M4 4v16" /></>) },
];

/** A support desk with a long section name, a two-digit count and a count past 99. */
const DESK: LiquidTab[] = [
  { value: "queue", label: "Queue", badge: 64, badgeLabel: "64 open tickets", icon: icon(<><path d="M22 12h-6l-2 3h-4l-2-3H2" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /></>) },
  { value: "escalations", label: "Escalations awaiting review", icon: icon(<><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></>) },
  { value: "people", label: "People", badge: 128, badgeLabel: "128 people waiting", icon: icon(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>) },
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
