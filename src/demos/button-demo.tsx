import { useEffect, useState, type CSSProperties } from "react";
import { ArrowRight, Check, Ellipsis, Plus } from "lucide-react";
import { Button, IconButton } from "@/components/pui/button/button";

// The layout of the Button preview on uiarc.dev: three labelled rows straight on the stage.
const examples: CSSProperties = {
  display: "grid",
  gap: 20,
  width: "min(580px, 100%)",
  letterSpacing: "-0.15px",
};
const example: CSSProperties = {
  display: "grid",
  gap: 9,
  justifyItems: "center",
};
const row: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
};
const label: CSSProperties = {
  color: "var(--pui-text-secondary)",
  fontSize: 13,
  lineHeight: 1.4,
};

const CopyGlyph = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="9" y="9" width="12" height="12" rx="2.5" />
    <path d="M15 9V5.5A2.5 2.5 0 0 0 12.5 3h-7A2.5 2.5 0 0 0 3 5.5v7A2.5 2.5 0 0 0 5.5 15H9" />
  </svg>
);

/** True for a moment after `flash()`, for "Copied" and similar confirmations. */
function useFlash(ms: number) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const id = setTimeout(() => setOn(false), ms);
    return () => clearTimeout(id);
  }, [on, ms]);
  return [on, () => setOn(true)] as const;
}

/** Copies the page address where the clipboard is available, and confirms either way so the demo always answers. */
function copyLink(confirm: () => void) {
  void navigator.clipboard?.writeText(location.href).catch(() => {});
  confirm();
}

/** Every variant, the three sizes with icons, and a label that morphs, a spinner, and a disabled state. */
export function ButtonDemo() {
  const [copied, flashCopied] = useFlash(1600);
  const [iconCopied, flashIconCopied] = useFlash(1600);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!uploading) return;
    const id = setTimeout(() => setUploading(false), 1600);
    return () => clearTimeout(id);
  }, [uploading]);

  return (
    <div style={examples}>
      <div style={example}>
        <span style={label}>Styles</span>
        <div style={row}>
          <Button variant="primary">Save changes</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Delete</Button>
        </div>
      </div>

      <div style={example}>
        <span style={label}>Icons and sizes</span>
        <div style={row}>
          <Button variant="secondary" size="sm">
            <Plus size={16} aria-hidden="true" /> Add item
          </Button>
          <Button variant="primary">
            Continue <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <IconButton
            variant="ghost"
            size="sm"
            aria-label="More options"
            title="More options"
          >
            <Ellipsis size={18} aria-hidden="true" />
          </IconButton>
          <Button variant="secondary" size="lg">
            Large
          </Button>
        </div>
      </div>

      <div style={example}>
        <span style={label}>Feedback and states</span>
        <div style={row}>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => copyLink(flashCopied)}
          >
            {copied ? (
              <>
                <Check size={16} aria-hidden="true" /> Copied
              </>
            ) : (
              <>
                <CopyGlyph /> Copy link
              </>
            )}
          </Button>
          <IconButton
            variant="secondary"
            size="sm"
            aria-label={iconCopied ? "Copied" : "Copy link"}
            onClick={() => copyLink(flashIconCopied)}
          >
            {iconCopied ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <CopyGlyph />
            )}
          </IconButton>
          <Button
            variant="secondary"
            size="sm"
            loading={uploading}
            onClick={() => setUploading(true)}
          >
            Upload file
          </Button>
          <Button variant="secondary" size="sm" disabled>
            Disabled
          </Button>
        </div>
      </div>
    </div>
  );
}
