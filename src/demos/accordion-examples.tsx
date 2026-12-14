import { useState, type CSSProperties } from "react";
import { IconTool } from "@tabler/icons-react";
import { Disclosure } from "@/components/pui/accordion/accordion";
import { Badge } from "@/components/pui/badge/badge";
import { Button } from "@/components/pui/button/button";

const root: CSSProperties = {
  display: "grid",
  gap: 28,
  width: "min(460px, 100%)",
  letterSpacing: "-0.15px",
  lineHeight: "var(--pui-leading-compact)",
};
// Columns that may shrink below their content, so the truncating title below cannot widen the page on phones.
const example: CSSProperties = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 10 };
const caption: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };
const toolTitle: CSSProperties = { display: "flex", minWidth: 0, alignItems: "center", gap: 8 };
const toolName: CSSProperties = { fontFamily: "var(--pui-font-mono)", fontSize: "var(--pui-text-xs)", letterSpacing: "normal" };
const summary: CSSProperties = { minWidth: 0, overflow: "hidden", color: "var(--pui-text-muted)", fontWeight: 400, textOverflow: "ellipsis", whiteSpace: "nowrap" };
const code: CSSProperties = { margin: 0, fontFamily: "var(--pui-font-mono)", fontSize: "var(--pui-text-xs)", letterSpacing: "normal", whiteSpace: "pre-wrap" };
const controls: CSSProperties = { display: "flex", alignItems: "center", gap: 10 };

/** pui's Disclosure: one collapsible section with any content as its title, uncontrolled or controlled. */
export function Examples() {
  const [open, setOpen] = useState(false);
  return (
    <div style={root}>
      <div style={example}>
        <Disclosure title="Advanced">
          Temperature and the output token limit use the model defaults until you change them here.
        </Disclosure>
        <span style={caption}>Uncontrolled and closed by default; defaultOpen starts it open.</span>
      </div>
      <div style={example}>
        <Disclosure
          defaultOpen
          title={
            <span style={toolTitle}>
              <IconTool size={14} aria-hidden="true" />
              <span style={toolName}>search_docs</span>
              <Badge tone="success" size="sm">ran</Badge>
              <span style={summary}>query “refund policy for annual plans”, 3 results</span>
            </span>
          }
        >
          <pre style={code}>{'{ "query": "refund policy for annual plans", "limit": 3 }'}</pre>
        </Disclosure>
        <span style={caption}>The title is any ReactNode: an icon, a name, a badge and a summary that truncates.</span>
      </div>
      <div style={example}>
        <Disclosure title="Arguments" open={open} onOpenChange={setOpen}>
          The agent wants to send a summary of this week's runs to the team channel.
        </Disclosure>
        <div style={controls}>
          <Button variant="secondary" size="sm" onClick={() => setOpen((now) => !now)}>
            {open ? "Collapse" : "Expand"}
          </Button>
          <span style={caption}>Controlled with open and onOpenChange.</span>
        </div>
      </div>
    </div>
  );
}
