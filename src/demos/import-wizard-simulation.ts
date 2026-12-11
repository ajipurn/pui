import type { ImportBatchResult, ImportRecord } from "@/components/pui/blocks/import-wizard/import-wizard";

/** The preview's stand-in for an API call. */
const BATCH_MS = 400;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * A fake import endpoint for the gallery: each batch takes a moment, and a record whose email is already in
 * `existing` counts as an update. With `failOnce`, the call with that number (1-based) rejects, so a retry goes through.
 */
export function simulateImport(existing: ReadonlySet<string>, { failOnce }: { failOnce?: number } = {}) {
  let calls = 0;
  return async (records: ImportRecord[]): Promise<ImportBatchResult> => {
    calls += 1;
    const call = calls;
    await wait(BATCH_MS);
    if (call === failOnce) throw new Error("The server timed out. Nothing in this batch was saved.");
    const updated = records.filter((r) => r.email !== undefined && existing.has(r.email.toLowerCase())).length;
    return { created: records.length - updated, updated };
  };
}
