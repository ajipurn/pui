import { useRef, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { Button } from "@/components/pui/button/button";
import { Input } from "@/components/pui/input/input";

const root: CSSProperties = { display: "grid", gap: "var(--pui-space-8)", width: "min(420px, 100%)", fontSize: "var(--pui-text-md)", letterSpacing: "var(--pui-tracking-body)", lineHeight: "var(--pui-leading-body)" };
const section: CSSProperties = { display: "grid", gap: "var(--pui-space-3)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-muted)", fontSize: "var(--pui-text-xs)" };
const SIZES = ["xs", "sm", "md", "lg"] as const;

/** A number field: min, max and step reach the input, and a value out of range shows the error. */
function Temperature() {
  const [value, setValue] = useState("0.7");
  const number = Number(value);
  const outOfRange = value !== "" && (number < 0 || number > 2);
  return (
    <Input
      label="Temperature"
      type="number"
      min={0}
      max={2}
      step={0.1}
      placeholder="Model default"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      description={outOfRange ? undefined : "From 0 to 2, in steps of 0.1."}
      error={outOfRange ? "Use a value from 0 to 2." : undefined}
    />
  );
}

/** A sign-in form: name, type, autoComplete and required reach the inputs; on submit the browser's own validity drives the error and the ref moves focus. */
function SignIn() {
  const email = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState<string>();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = email.current;
    if (field && !field.checkValidity()) {
      setError(field.validationMessage);
      setSent(undefined);
      field.focus();
      return;
    }
    setError(undefined);
    const data = [...new FormData(event.currentTarget)];
    setSent(data.map(([name, value]) => `${name}=${name === "key" ? "•".repeat(String(value).length) : value}`).join(", "));
  }
  return (
    <form noValidate onSubmit={submit} style={section}>
      <Input
        ref={email}
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder="you@company.com"
        error={error}
        onChange={() => setError(undefined)}
      />
      <Input label="Access key" name="key" type="password" autoComplete="current-password" defaultValue="secret" />
      <div style={{ display: "flex", alignItems: "center", gap: "var(--pui-space-3)" }}>
        <Button type="submit" size="sm">
          Sign in
        </Button>
        <span style={caption} role="status">
          {sent ? `Submitted ${sent}` : null}
        </span>
      </div>
    </form>
  );
}

/** PUI Input examples include a hidden label, sizes, and every native input prop. */
export function Examples() {
  return (
    <div style={root}>
      <div style={section}>
        <p style={caption}>size: xs, sm, md (default) and lg, from --pui-control-height-*. hideLabel keeps each label for screen readers only.</p>
        {SIZES.map((size) => (
          <Input key={size} label={`Size ${size}`} hideLabel size={size} placeholder={`size="${size}"`} />
        ))}
      </div>
      <div style={section}>
        <p style={caption}>type="number" with min, max and step; description gives way to error, which sets aria-invalid.</p>
        <Temperature />
      </div>
      <div style={section}>
        <p style={caption}>name, type, autoComplete, required and ref reach the input. Submit empty to see the browser's message as the error.</p>
        <SignIn />
      </div>
      <div style={section}>
        <p style={caption}>disabled and readOnly.</p>
        <Input label="Workspace" defaultValue="acme" disabled />
        <Input label="Workspace ID" defaultValue="ws_01HV3K" readOnly />
      </div>
    </div>
  );
}
