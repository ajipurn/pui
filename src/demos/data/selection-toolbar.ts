/** Sample rows for the selection-toolbar gallery: the preview's projects and the examples' files. */
export interface SampleRow {
  id: string;
  name: string;
  meta: string;
}

export const PROJECTS: SampleRow[] = [
  { id: "atlas", name: "Atlas redesign", meta: "Updated 2 hours ago" },
  { id: "spring", name: "Spring launch site", meta: "Updated yesterday" },
  { id: "billing", name: "Billing migration", meta: "Updated 3 days ago" },
  { id: "onboarding", name: "Onboarding emails", meta: "Updated last week" },
];

export const FILES: SampleRow[] = [
  { id: "q3", name: "Q3 board deck.pdf", meta: "2.4 MB" },
  {
    id: "contract",
    name: "Master services agreement between Northwind Logistics and Contoso Freight, final signed copy (v14).pdf",
    meta: "880 KB",
  },
  { id: "logo", name: "logo.svg", meta: "12 KB" },
];
