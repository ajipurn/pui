import { useState } from "react";
import type { CSSProperties } from "react";
import { Textarea } from "@/components/pui/textarea/textarea";

const root: CSSProperties = { display: "grid", gap: "var(--pui-space-8)", width: "min(420px, 100%)", fontSize: "var(--pui-text-md)", letterSpacing: "var(--pui-tracking-body)", lineHeight: "var(--pui-leading-body)" };
const section: CSSProperties = { display: "grid", gap: "var(--pui-space-3)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-muted)", fontSize: "var(--pui-text-xs)" };
const LIMIT = 120;

/** A controlled note with a running count: past the limit, the count gives way to an error and the field turns invalid. */
function SystemMessage() {
  const [value, setValue] = useState("Answer in plain words. Keep replies short.");
  const over = value.length > LIMIT;
  return (
    <Textarea
      label="System message"
      name="system"
      rows={4}
      required
      value={value}
      onChange={(event) => setValue(event.target.value)}
      description={over ? undefined : `${value.length} of ${LIMIT} characters`}
      error={over ? `Shorten it by ${value.length - LIMIT} characters.` : undefined}
    />
  );
}

export function Examples() {
  return (
    <div style={root}>
      <div style={section}>
        <p style={caption}>hideLabel keeps the label for screen readers only, for a composer whose placeholder says what to write.</p>
        <Textarea label="Message" hideLabel rows={3} placeholder="Write a message" />
      </div>
      <div style={section}>
        <p style={caption}>value, onChange, name, rows and required reach the textarea; description gives way to error, which sets aria-invalid.</p>
        <SystemMessage />
      </div>
      <div style={section}>
        <p style={caption}>disabled.</p>
        <Textarea label="Archived note" rows={2} defaultValue="This project is archived." disabled />
      </div>
    </div>
  );
}
