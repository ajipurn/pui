import { useState, type CSSProperties } from "react";
import { History, Settings } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/pui/tabs/tabs";

const root: CSSProperties = {
  display: "grid",
  gap: 10,
  justifyItems: "center",
  width: "min(420px, 100%)",
  letterSpacing: "-0.15px",
  lineHeight: 1.4,
  textAlign: "center",
};
const caption: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: 13 };
const panel: CSSProperties = { margin: 0, fontSize: 12, lineHeight: 1.45 };
const dot: CSSProperties = { width: 6, height: 6, borderRadius: "50%", background: "var(--pui-warning)" };

type View = "runs" | "settings" | "danger";

/** What pui adds to Arc's Tabs: labels that hold an icon or a dot line up, and a clicked tab takes focus without a keyboard ring.
 *  Shown controlled, with a disabled tab, the way the template uses it. */
export function Examples() {
  const [view, setView] = useState<View>("runs");
  return (
    <div style={root}>
      <Tabs value={view} onValueChange={(next) => setView(next as View)} style={{ width: "100%" }}>
        <TabsList aria-label="Agent">
          <TabsTrigger value="runs">
            <History size={15} aria-hidden="true" />
            Runs
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings size={15} aria-hidden="true" />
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
