import type { CSSProperties } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { IconButton } from "@/components/pui/button/button";
import { Tooltip, type TooltipProps } from "@/components/pui/tooltip/tooltip";

const root: CSSProperties = {
  display: "grid",
  gap: 28,
  width: "min(480px, 100%)",
  letterSpacing: "-0.15px",
  lineHeight: 1.4,
};
const example: CSSProperties = { display: "grid", gap: 10, justifyItems: "center" };
const row: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 8 };
const caption: CSSProperties = { color: "var(--pui-text-secondary)", fontSize: 13, textAlign: "center" };
const pill: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  height: 24,
  padding: "0 10px",
  border: "1px solid var(--pui-border)",
  borderRadius: 999,
  color: "var(--pui-text-secondary)",
  fontSize: 12,
};
const dot: CSSProperties = { width: 6, height: 6, borderRadius: "50%", background: "var(--pui-success)" };

const SIDES: { side: NonNullable<TooltipProps["side"]>; label: string; Icon: typeof ArrowUp }[] = [
  { side: "top", label: "Above", Icon: ArrowUp },
  { side: "right", label: "To the right", Icon: ArrowRight },
  { side: "bottom", label: "Below", Icon: ArrowDown },
  { side: "left", label: "To the left", Icon: ArrowLeft },
];

/** What pui adds to Arc's Tooltip: bubbles beside their trigger travel sideways. Shown with what the template relies on: any focusable trigger. */
export function Examples() {
  return (
    <div style={root}>
      <div style={example}>
        <div style={row}>
          {SIDES.map(({ side, label, Icon }) => (
            <Tooltip key={side} content={label} side={side}>
              <IconButton variant="secondary" size="sm" aria-label={`Tooltip ${label.toLowerCase()}`}>
                <Icon size={16} aria-hidden="true" />
              </IconButton>
            </Tooltip>
          ))}
        </div>
        <span style={caption}>side: top, right, bottom or left. Move between them and the next opens at once.</span>
      </div>
      <div style={example}>
        <Tooltip content="2 online · 0 queued · 1 running" side="bottom">
          <span style={pill} tabIndex={0} role="img" aria-label="Worker online: 2 online, 0 queued, 1 running">
            <span style={dot} />
            Worker
          </span>
        </Tooltip>
        <span style={caption}>Any focusable element can be the trigger: give it a tabIndex and a label.</span>
      </div>
    </div>
  );
}
