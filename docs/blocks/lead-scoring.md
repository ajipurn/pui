# lead-scoring

An inbound lead queue with a fit score per lead. Each row shows the lead, the reason for the score and a score ring. A row opens to show the signals, the weighted breakdown and a push to your CRM. The list sorts by score or by arrival, and re-sorting glides the rows to their new places. The app passes the leads and does the scoring: mark a lead `scoring` while a score is on its way, then pass the new score. Pushes and rescores call back to the app.

## Props

| Prop | Type | Default | Note |
| --- | --- | --- | --- |
| `leads` | `Lead[]` | required | Newest first. `sort="newest"` keeps this order. |
| `title` | `string` | `"Inbound leads"` | Also the section's accessible name. |
| `description` | `ReactNode` | lead count | The line under the title. Without it: "6 leads", or "Scoring 2 leads" while two leads are scoring. |
| `icon` | `ReactNode` | – | A 14px mark before the description, such as the scoring model's logo. |
| `sort` | `LeadSort` | – | Controlled: pair it with `onSortChange`. |
| `defaultSort` | `LeadSort` | `"score"` | The sort when `sort` is not set. |
| `onSortChange` | `(sort: LeadSort) => void` | – | |
| `expandedId` | `string \| null` | – | The open lead, or `null` for none. Controlled: pair it with `onExpandedIdChange`. |
| `defaultExpandedId` | `string \| null` | `null` | The open lead when `expandedId` is not set. |
| `onExpandedIdChange` | `(id: string \| null) => void` | – | |
| `crms` | `LeadCrm[]` | `[]` | CRMs a lead can go to. The first is the default destination. One CRM hides the picker. Also names the CRM in a lead's Synced badge. |
| `onPush` | `(lead: Lead, crm: LeadCrm, signal: AbortSignal) => Promise<void>` | – | Creates the contact and deal. The button shows Pushing until the promise settles: resolve for "In HubSpot", reject for the error status and Retry. The signal aborts when the card unmounts. Without it, or without `crms`, the details have no push action. |
| `onRescore` | `() => void` | – | Shows the rescore button. Set `scoring` on the leads while they are rescored, then pass their new scores. The button is disabled while any lead is scoring, and the card announces "Leads rescored." once none is. |
| `empty` | `ReactNode` | `"No leads yet"` | Shown in place of the list when `leads` is empty. |
| `className` | `string` | – | Added to the root `<section>`. |

## Types

Exported from `lead-scoring.tsx`, with `leadScore(lead)`, the score the card shows.

```ts
type LeadSort = "score" | "newest";
type LeadSignalKind = "pricing" | "team" | "hiring" | "email" | "demo" | "stack" | "docs" | "repo" | "security";

interface LeadSignal {
  kind: LeadSignalKind; // picks the chip's icon
  label: string;
}

interface LeadFactor {
  id: string;
  label: string;
  value: number; // 0 to 100
  weight: number; // a lead's weights add up to 1
}

interface LeadCrm {
  id: string;
  name: string;
  logo?: ReactNode; // drawn at 14 to 16px
}

interface Lead {
  id: string;
  name: string;
  title: string;
  company: string;
  mark?: ReactNode; // 20px company mark; the company's first letter without one
  received: string; // shown as given, such as "2m ago"
  reason: string;
  signals?: LeadSignal[];
  breakdown?: LeadFactor[];
  score?: number; // 0 to 100; defaults to the weighted breakdown
  scoring?: boolean; // spins the ring and empties the breakdown until cleared
  pushedTo?: string[]; // ids of the CRMs the lead is already in
}
```

## Usage

```tsx
import { LeadScoring, type LeadCrm } from "@/components/pui/blocks/lead-scoring/lead-scoring";

const crms: LeadCrm[] = [
  { id: "hubspot", name: "HubSpot", logo: <HubSpotLogo /> },
  { id: "salesforce", name: "Salesforce", logo: <SalesforceLogo /> },
];

function Inbox() {
  const { leads, rescore } = useLeads(); // marks leads `scoring` until the new scores arrive
  return (
    <LeadScoring
      leads={leads}
      icon={<ModelMark />}
      description={`${leads.length} new today, scored by Claude Sonnet 5.5`}
      crms={crms}
      onPush={(lead, crm, signal) => api.pushLead(lead.id, crm.id, { signal })}
      onRescore={rescore}
    />
  );
}
```

## Breaking changes from v0.3.0

- `leads` is required. It defaulted to a sample queue, which moved to `src/demos/data/lead-scoring.ts`. `leadScoringSamples` is no longer exported.
- `autoPlay` is gone, and with it the intro and the simulated scoring. The block never scores, sorts, opens or pushes on its own. The gallery plays the intro from `src/demos/lead-scoring-simulation.ts` through the props.
- Without `onPush` there is no push action. Pushes used to be simulated. Without `onRescore` there is no rescore button. It used to show for sample data and fake new scores.
- `crms` is a list of `LeadCrm` objects (was `LeadCrmId[]`, the union `"hubspot" | "salesforce"`) and has no default. `onPush` receives the `LeadCrm`. `Lead.pushedTo` holds CRM ids as strings.
- `Lead.mark` is a `ReactNode`. The built-in company marks by id (`"ramp"`, `"figma"`, and the rest) and `LeadCompanyMarkId` are gone.
- The description no longer names a model. Without `description` it reads "6 leads" or "Scoring 2 leads". The Claude mark is the `icon` prop.
- `defaultSort` defaults to `"score"`. It used to start on `"newest"` when the intro played.
- New: `expandedId` and `onExpandedIdChange` control the open row, and `empty` fills a queue with no leads.
- The sort control is pui's `SegmentedControl` (size `sm`, 32px), the push and rescore buttons are pui's `Button` and `IconButton`, the rescore tooltip is pui's `Tooltip`, and the CRM picker is pui's `ToggleGroup`. They take pui's look: the header is 6px shorter and the picker shows both CRM logos in colour. The card's corner and the signal chips read pui's radius and height tokens.
