import { useMemo, useState, type CSSProperties } from "react";
import { ImportWizard } from "@/components/pui/blocks/import-wizard/import-wizard";
import { PRODUCTS_CSV, PRODUCTS_NAME, PRODUCT_TARGETS } from "./data/import-wizard";
import { simulateImport } from "./import-wizard-simulation";

const root: CSSProperties = { display: "grid", gap: 12, width: "min(560px, 100%)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)", lineHeight: "var(--pui-leading-compact)" };
const productsFile = new File([PRODUCTS_CSV], PRODUCTS_NAME, { type: "text/csv" });

/** A product catalog import with one row per batch. Its endpoint fails the second batch once, so the Retry state shows. */
export function Examples() {
  const onImportBatch = useMemo(() => simulateImport(new Set(), { failOnce: 2 }), []);
  const [received, setReceived] = useState("Your app receives onComplete and onDownloadSkipped here.");
  return (
    <div style={root}>
      <p style={caption}>
        Products instead of contacts, one row per batch, and an endpoint that rejects the second batch once. The long file name and
        product title show how the layout holds.
      </p>
      <ImportWizard
        targets={PRODUCT_TARGETS}
        onImportBatch={onImportBatch}
        sampleFile={productsFile}
        batchSize={1}
        noun={["product", "products"]}
        onComplete={(result) => setReceived(`onComplete: ${result.created} created, ${result.updated} updated, ${result.skipped} skipped`)}
        onDownloadSkipped={(skipped) => setReceived(`onDownloadSkipped: ${skipped.fileName}, ${skipped.rows.length} ${skipped.rows.length === 1 ? "row" : "rows"}`)}
      />
      <p style={caption} role="status">
        {received}
      </p>
    </div>
  );
}
