import { ImportWizard } from "@/components/pui/blocks/import-wizard/import-wizard";

/** The block is its own demo; the wrapper matches the docs preview's frame width. */
export function ImportWizardDemo() {
  return (
    <div style={{ width: "min(760px, 100%)" }}>
      <ImportWizard />
    </div>
  );
}
