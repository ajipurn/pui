import { useMemo } from "react";
import { ImportWizard } from "@/components/pui/blocks/import-wizard/import-wizard";
import { CONTACT_TARGETS, SAMPLE_CSV, SAMPLE_EXISTING, SAMPLE_NAME } from "./data/import-wizard";
import { simulateImport } from "./import-wizard-simulation";

const sampleFile = new File([SAMPLE_CSV], SAMPLE_NAME, { type: "text/csv" });

/** The contacts import from the docs preview, against a simulated endpoint; the wrapper matches the preview's frame width. */
export function ImportWizardDemo() {
  const onImportBatch = useMemo(() => simulateImport(SAMPLE_EXISTING), []);
  return (
    <div style={{ width: "min(760px, 100%)" }}>
      <ImportWizard
        targets={CONTACT_TARGETS}
        onImportBatch={onImportBatch}
        sampleFile={sampleFile}
        batchSize={5}
        noun={["contact", "contacts"]}
      />
    </div>
  );
}
