import { PiiRedaction } from "@/components/pui/pii-redaction/pii-redaction";

/** The simulated support conversation on its loop, centred in the docs preview width. */
export function PiiRedactionDemo() {
  return (
    <div style={{ display: "flex", justifyContent: "center", width: "min(744px, 100%)" }}>
      <PiiRedaction />
    </div>
  );
}
