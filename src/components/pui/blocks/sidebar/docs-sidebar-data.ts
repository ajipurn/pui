import type { IconName } from "./icons";
import type { Person } from "./people";

export type Token = "punctuation" | "keyword" | "string" | "function" | "number" | "comment";
export type Inline = string | { code: string };
export type Block =
  | { kind: "p"; text: Inline[] }
  | { kind: "note"; text: Inline[] }
  | { kind: "steps"; items: Inline[][] }
  | { kind: "code"; title: string; lang: string; tokens: [Token | null, string][] };

export interface DocPage {
  title: string;
  lede: string;
  author: Person;
  updated: string;
  sections: { id: string; title: string; blocks: Block[] }[];
}

export interface DocGroup {
  id: string;
  title: string;
  icon: IconName;
  pages: { id: string; title: string; isNew?: boolean }[];
}

export const GROUPS: DocGroup[] = [
  { id: "start", title: "Getting started", icon: "rocket", pages: [{ id: "introduction", title: "Introduction" }, { id: "quickstart", title: "Quickstart" }, { id: "authentication", title: "Authentication" }, { id: "rate-limits", title: "Rate limits" }] },
  { id: "resources", title: "Resources", icon: "boxes", pages: [{ id: "products", title: "Products" }, { id: "orders", title: "Orders" }, { id: "customers", title: "Customers" }] },
  { id: "payments", title: "Payments", icon: "credit-card", pages: [{ id: "payment-intents", title: "Payment intents" }, { id: "refunds", title: "Refunds" }, { id: "disputes", title: "Disputes", isNew: true }] },
  { id: "webhooks", title: "Webhooks", icon: "webhook", pages: [{ id: "webhooks-overview", title: "Overview" }, { id: "verify-signatures", title: "Verify signatures" }, { id: "retries", title: "Retries and backoff" }, { id: "event-types", title: "Event types" }] },
  { id: "sdks", title: "SDKs", icon: "code", pages: [{ id: "node", title: "Node.js" }, { id: "python", title: "Python" }, { id: "go", title: "Go", isNew: true }] },
];

/** Versions in the switcher, newest first. Only the first two are confirmed by the original; the rest are sample data. */
export const VERSIONS = ["v4.12", "v4.11", "v4.10"];

export const ORDER = GROUPS.flatMap((g) => g.pages);
