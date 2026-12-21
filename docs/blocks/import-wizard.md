# import-wizard

A four-step CSV import: upload and preview a file, map its columns to your fields, fix invalid cells, then import in batches and read the summary. The wizard parses, matches, and validates in the browser. Your app does the import: `onImportBatch` receives each batch of cleaned records and reports how many it created and updated.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `targets` | `ImportTarget[]` | required | The fields to map to, with the header names that find each one and the rules its values follow. |
| `onImportBatch` | `(records: ImportRecord[]) => ImportBatchResult \| Promise<ImportBatchResult>` | required | Imports one batch. The progress waits for it. A rejection stops the run on that batch and shows your error's `message`; Retry sends the same batch again, and Back to review leaves the run. |
| `onComplete` | `(result: ImportResult) => void` | – | Called once the last batch settles, with the summed counts and the rows the wizard skipped. |
| `sampleFile` | `File` | – | Offered as "Use sample file" on the upload step, for example a template of your columns. No button without it. |
| `onDownloadSkipped` | `(skipped: SkippedRows) => void` | saves the CSV through the browser | Called by "Skipped rows CSV" on the summary. |
| `batchSize` | `number` | `100` | Records per `onImportBatch` call. |
| `noun` | `[string, string]` | `["record", "records"]` | Singular and plural, used in the copy ("Import 18 contacts"). |
| `className` | `string` | – | Added to the card. |

## Types

All exported from `import-wizard.tsx`.

```ts
interface ImportTarget {
  key: string;                // the record key
  label: string;
  required?: boolean;
  exact: string[];            // header names that match exactly (99%)
  synonyms?: string[];        // header names that usually mean this field (88%, 95% when the values fit)
  validate?: (value: string) => string | null;  // message when the value is not acceptable
  fix?: (value: string) => string | null;       // a safe cleaned value, or null
  sniff?: (value: string) => boolean;           // whether a value looks like this field
}
type ImportRecord = Record<string, string>;     // target key → cleaned value
interface ImportBatchResult { created: number; updated: number }
interface ImportResult extends ImportBatchResult { skipped: number }
interface SkippedRows { fileName: string; headers: string[]; rows: string[][]; csv: string }
```

## Usage

```tsx
import { ImportWizard, type ImportTarget } from "@/components/pui/blocks/import-wizard/import-wizard";

const targets: ImportTarget[] = [
  { key: "name", label: "Full name", required: true, exact: ["name", "full name"] },
  {
    key: "email",
    label: "Email",
    required: true,
    exact: ["email"],
    synonyms: ["e-mail address", "work email"],
    validate: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : "Not a valid email"),
    fix: (v) => v.trim().toLowerCase(),
  },
];

<ImportWizard
  targets={targets}
  noun={["contact", "contacts"]}
  sampleFile={new File([TEMPLATE_CSV], "contacts-template.csv", { type: "text/csv" })}
  onImportBatch={async (records) => {
    const res = await fetch("/api/contacts/import", { method: "POST", body: JSON.stringify(records) });
    if (!res.ok) throw new Error("The server could not save this batch.");
    return res.json(); // { created, updated }
  }}
  onComplete={(result) => toast(`${result.created + result.updated} contacts imported`)}
/>;
```

## Breaking changes from v0.3.0

- `targets` and `onImportBatch` are required. The contact fields (`CONTACT_TARGETS`) and the simulated import that ran without `onImportBatch` moved to the gallery.
- `existingEmails` is gone. `onImportBatch` returns `{ created, updated }` for each batch, and the summary shows the sums, so your import decides what counts as an update.
- The built-in sample file is gone. Pass `sampleFile` to keep the "Use sample file" button.
- `onImportBatch` may reject. The run stops on that batch with Retry, instead of hanging.
- `batchSize` defaults to `100` (was `5`), and `noun` defaults to `["record", "records"]` (was contacts).
- `ImportResult`, `ImportBatchResult`, and `SkippedRows` are new exports. "Skipped rows CSV" calls `onDownloadSkipped` when you pass it.
- The buttons, the column select, and the Issues / All rows filter are pui's `Button`, `Select`, and `SegmentedControl`, so they take pui's radius and sizes instead of pills. The private `select.tsx` is gone.
