import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Button, IconButton, type ButtonVariant } from "@/components/pui/primitives/button/button";

const VARIANTS: { variant: ButtonVariant; label: string }[] = [
  { variant: "primary", label: "Primary" },
  { variant: "secondary", label: "Secondary" },
  { variant: "ghost", label: "Ghost" },
  { variant: "danger", label: "Danger" },
];

const stack: CSSProperties = { display: "grid", gap: 20 };
const section: CSSProperties = { display: "grid", gap: 8, justifyItems: "start" };
const row: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 };
const caption: CSSProperties = { display: "flex", alignItems: "center", gap: 6, margin: 0 };

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const CopyIcon = () => (
  <Icon>
    <rect x="5.5" y="5.5" width="8" height="8" rx="2" />
    <path d="M10.5 3.5v-.25A1.25 1.25 0 0 0 9.25 2h-5A1.75 1.75 0 0 0 2.5 3.75v5a1.25 1.25 0 0 0 1.25 1.25H4" />
  </Icon>
);
const CheckIcon = () => (
  <Icon>
    <path d="m3.5 8.5 3 3 6-7" />
  </Icon>
);
const PlusIcon = () => (
  <Icon>
    <path d="M8 3.5v9M3.5 8h9" />
  </Icon>
);
const RefreshIcon = () => (
  <Icon>
    <path d="M13 8a5 5 0 1 1-1.5-3.55" />
    <path d="M13 2.75V5.5h-2.75" />
  </Icon>
);
const MoreIcon = () => (
  <Icon>
    <path d="M3.75 8h.01M8 8h.01M12.25 8h.01" strokeWidth="2.25" />
  </Icon>
);
const TrashIcon = () => (
  <Icon>
    <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8a1 1 0 0 0 1 .9h3.8a1 1 0 0 0 1-.9l.6-8" />
  </Icon>
);

/** Every variant, disabled, loading, icon-only, and a label that morphs. */
export function ButtonDemo() {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(id);
  }, [copied]);

  return (
    <div className="card">
      <div className="head">
        <h2 className="title">Button</h2>
        <span className="meta">pui/button</span>
      </div>
      <div style={stack}>
        <section style={section}>
          <p className="meta" style={caption}>
            Variants
          </p>
          <div style={row}>
            {VARIANTS.map(({ variant, label }) => (
              <Button key={variant} variant={variant}>
                {label}
              </Button>
            ))}
          </div>
        </section>

        <section style={section}>
          <p className="meta" style={caption}>
            Disabled
          </p>
          <div style={row}>
            {VARIANTS.map(({ variant, label }) => (
              <Button key={variant} variant={variant} disabled>
                {label}
              </Button>
            ))}
          </div>
        </section>

        <section style={section}>
          <label className="meta" style={caption}>
            <input type="checkbox" checked={loading} onChange={(e) => setLoading(e.target.checked)} />
            Loading
          </label>
          <div style={row}>
            <Button variant="primary" loading={loading}>
              Save changes
            </Button>
            <Button loading={loading}>Export</Button>
            <IconButton aria-label="Refresh" loading={loading}>
              <RefreshIcon />
            </IconButton>
          </div>
        </section>

        <section style={section}>
          <p className="meta" style={caption}>
            Icon only
          </p>
          <div style={row}>
            <IconButton variant="primary" aria-label="Add">
              <PlusIcon />
            </IconButton>
            <IconButton aria-label="Refresh">
              <RefreshIcon />
            </IconButton>
            <IconButton variant="ghost" aria-label="More">
              <MoreIcon />
            </IconButton>
            <IconButton variant="danger" aria-label="Delete">
              <TrashIcon />
            </IconButton>
          </div>
        </section>

        <section style={section}>
          <p className="meta" style={caption}>
            Label morph
          </p>
          <Button labelKey={copied ? "copied" : "copy"} onClick={() => setCopied(true)}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? "Copied" : "Copy"}
          </Button>
        </section>
      </div>
    </div>
  );
}
