import { useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { Button } from "@/components/pui/button/button";
import { Select } from "@/components/pui/select/select";

const root: CSSProperties = { display: "grid", gap: 32, width: "min(420px, 100%)", fontSize: "var(--pui-text-md)", letterSpacing: "var(--pui-tracking-body)", lineHeight: "var(--pui-leading-compact)" };
const section: CSSProperties = { display: "grid", gap: 12 };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-muted)", fontSize: "var(--pui-text-xs)" };
const SIZES = ["xs", "sm", "md", "lg"] as const;
const TEAMS = [
  { value: "design", label: "Design" },
  { value: "engineering", label: "Engineering" },
  { value: "research", label: "Research" },
  { value: "legal", label: "Legal", disabled: true },
];
const PROVIDERS = [
  { value: "primary", label: "Primary", description: "12 models" },
  { value: "fallback", label: "Fallback", description: "3 models" },
  { value: "local", label: "Local", description: "no models loaded" },
];
const PROMPTS = [
  { value: "none", label: "None" },
  { value: "summarize", label: "Summarize", description: "v3" },
  { value: "triage", label: "Triage", description: "v12" },
];

/** A required pick in a form: name and required reach Radix's form select, and submitting with none shows the error. */
function OwnerForm() {
  const [team, setTeam] = useState("");
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState<string>();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!team) {
      setError("Choose the team that owns this work.");
      setSent(undefined);
      return;
    }
    setSent(`team=${new FormData(event.currentTarget).get("team")}`);
  }
  return (
    <form noValidate onSubmit={submit} style={section}>
      <Select
        label="Owner"
        name="team"
        required
        placeholder="Choose a team"
        options={TEAMS}
        value={team}
        onValueChange={(next) => {
          setTeam(next);
          setError(undefined);
        }}
        error={error}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Button type="submit" size="sm">
          Save
        </Button>
        <span style={caption} role="status">
          {sent ? `Submitted ${sent}` : null}
        </span>
      </div>
    </form>
  );
}

/** PUI Select examples include a hidden label, sizes, an error, and option descriptions. */
export function Examples() {
  return (
    <div style={root}>
      <div style={section}>
        <p style={caption}>size: xs, sm, md (default) and lg, from --pui-control-height-*. hideLabel keeps each label for screen readers only.</p>
        {SIZES.map((size) => (
          <Select key={size} label={`Team, size ${size}`} hideLabel size={size} placeholder={`size="${size}"`} options={TEAMS} />
        ))}
      </div>
      <div style={section}>
        <p style={caption}>An option's description is a muted second line in the list. The trigger shows the label only, and typeahead and screen readers take the label as the option's name.</p>
        <Select label="Provider" defaultValue="primary" options={PROVIDERS} />
        <Select label="Start from a prompt" size="sm" defaultValue="none" options={PROMPTS} />
      </div>
      <div style={section}>
        <p style={caption}>Controlled value with name and required; error sets aria-invalid on the trigger. Save with no team to see it.</p>
        <OwnerForm />
      </div>
      <div style={section}>
        <p style={caption}>disabled.</p>
        <Select label="Team" defaultValue="design" options={TEAMS} disabled />
      </div>
    </div>
  );
}
