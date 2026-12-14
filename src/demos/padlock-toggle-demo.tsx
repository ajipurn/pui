import { PadlockToggle } from "@/components/pui/padlock-toggle/padlock-toggle";

/** The docs preview: one project-visibility padlock, unlocked, at the preview's 420px width and page type. */
export function PadlockToggleDemo() {
  return (
    <div data-demo="padlock-toggle" style={{ display: "grid", placeItems: "center", width: "min(420px, 100%)", padding: "20px 0", fontSize: "var(--pui-text-md)", letterSpacing: "-0.01em" }}>
      <PadlockToggle label="Private project" />
    </div>
  );
}
