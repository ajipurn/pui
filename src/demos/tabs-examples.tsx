import { useState, type CSSProperties } from "react";
import { IconHistory, IconSettings } from "@tabler/icons-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/pui/tabs/tabs";

const root: CSSProperties = {
  display: "grid",
  gap: 10,
  justifyItems: "center",
  width: "min(420px, 100%)",
  letterSpacing: "-0.15px",
  lineHeight: "var(--pui-leading-compact)",
  textAlign: "center",
};
const caption: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };
const panel: CSSProperties = { margin: 0, fontSize: "var(--pui-text-xs)", lineHeight: "var(--pui-leading-body)" };
const dot: CSSProperties = { width: 6, height: 6, borderRadius: "50%", background: "var(--pui-warning)" };

type View = "runs" | "settings" | "danger";

export function Examples() {
  const [view, setView] = useState<View>("runs");
  return (
    <div style={root}>
      <Tabs value={view} onValueChange={(next) => setView(next as View)} style={{ width: "100%" }}>
        <TabsList aria-label="Agent">
          <TabsTrigger value="runs">
            <IconHistory size={15} aria-hidden="true" />
            Runs
          </TabsTrigger>
          <TabsTrigger value="settings">
            <IconSettings size={15} aria-hidden="true" />
            Settings
            <span style={dot} aria-label="Unsaved changes" role="img" />
          </TabsTrigger>
          <TabsTrigger value="danger" disabled>
            Danger zone
          </TabsTrigger>
        </TabsList>
        <TabsContent value="runs">
          <p style={panel}>12 runs this week, the last one 4 minutes ago.</p>
        </TabsContent>
        <TabsContent value="settings">
          <p style={panel}>The model and its prompt have unsaved changes.</p>
        </TabsContent>
        <TabsContent value="danger">
          <p style={panel}>Delete this agent and its run history.</p>
        </TabsContent>
      </Tabs>
      <span style={caption}>
        Controlled with value and onValueChange (now “{view}”). Arrow keys, Home and End move between tabs; the disabled one is skipped.
      </span>
    </div>
  );
}
