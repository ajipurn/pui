import { useState } from "react";
import type { CSSProperties } from "react";
import { SearchField } from "@/components/pui/search-field/search-field";

const root: CSSProperties = { display: "grid", gap: "var(--pui-space-8)", width: "min(420px, 100%)", fontSize: "var(--pui-text-md)", letterSpacing: "var(--pui-tracking-body)", lineHeight: "var(--pui-leading-body)" };
const section: CSSProperties = { display: "grid", gap: "var(--pui-space-3)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-muted)", fontSize: "var(--pui-text-xs)" };
const SIZES = ["xs", "sm", "md", "lg"] as const;

/** Uncontrolled: the field keeps its own text, and the native onChange hears typing, Escape and the clear button alike. */
function Uncontrolled() {
  const [heard, setHeard] = useState<string>();
  return (
    <>
      <SearchField
        label="Search runs"
        name="q"
        defaultValue="nightly"
        placeholder="Search runs"
        onChange={(event) => setHeard(event.target.value)}
      />
      <span style={caption} role="status">
        {heard === undefined ? "onChange has not fired yet." : `onChange heard "${heard}"`}
      </span>
    </>
  );
}

/** Controlled, with a hint and a minimum length that shows the error. */
function Filter() {
  const [query, setQuery] = useState("a");
  const short = query.length === 1;
  return (
    <SearchField
      label="Filter models"
      placeholder="Model id"
      value={query}
      onValueChange={setQuery}
      description={short ? undefined : "Matches ids and display names."}
      error={short ? "Type at least 2 characters." : undefined}
    />
  );
}

export function Examples() {
  return (
    <div style={root}>
      <div style={section}>
        <p style={caption}>size: xs, sm, md (default) and lg, from --pui-control-height-*. hideLabel keeps each label for screen readers only.</p>
        {SIZES.map((size) => (
          <SearchField key={size} label={`Search, size ${size}`} hideLabel size={size} placeholder={`size="${size}"`} defaultValue="Orbit" />
        ))}
      </div>
      <div style={section}>
        <p style={caption}>defaultValue, name and a native onChange: clear with the button or Escape and onChange still fires.</p>
        <Uncontrolled />
      </div>
      <div style={section}>
        <p style={caption}>description gives way to error, which sets aria-invalid.</p>
        <Filter />
      </div>
    </div>
  );
}
