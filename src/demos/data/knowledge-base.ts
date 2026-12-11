// The knowledge base preview's sample company: its sources, embedding models, what Add source brings in, and the
// corpus and scripted answers the demo's retriever searches. Reconstructed from the public demo's visible output.
import type { EmbeddingModel, KnowledgeSource, KnowledgeSuggestion, SourceKind } from "@/components/pui/blocks/knowledge-base/knowledge-base";

/** One chunk of a sample document, as the demo's retriever indexes it. */
export interface SampleChunk {
  id: string;
  sourceId: string;
  /** Orders chunks inside a source, so neighbours can be found. */
  index: number;
  location: string;
  text: string;
}

export const SAMPLE_TITLE = "Support knowledge base";

export const SAMPLE_MODELS: EmbeddingModel[] = [
  { value: "general-v2", label: "General embed v2, 1,024 dims" },
  { value: "general-v2-large", label: "General embed v2 large, 3,072 dims" },
  { value: "multilingual-v2", label: "Multilingual embed v2, 1,024 dims" },
  { value: "compact-v2", label: "Compact embed v2, 384 dims" },
];

/** The sample company's sources: three indexed, one failed mid-embed, one crawl still parsing. */
export const SAMPLE_SOURCES: KnowledgeSource[] = [
  { id: "refunds", name: "Refund and cancellation policy.pdf", kind: "pdf", pages: 12, chunks: 45, tokens: 19_800, status: "indexed", note: "Uploaded Oct 14" },
  { id: "soc2", name: "SOC 2 Type II report summary.pdf", kind: "pdf", pages: 38, chunks: 159, tokens: 71_200, status: "indexed", note: "Uploaded Oct 9" },
  { id: "onboarding", name: "Employee onboarding guide", kind: "notion", pages: 24, chunks: 82, tokens: 36_500, status: "indexed", note: "Synced 2h ago" },
  {
    id: "questionnaire",
    name: "Security questionnaire answers",
    kind: "drive",
    pages: 18,
    chunks: 68,
    tokens: 30_100,
    status: "failed",
    failedStep: "embed",
    progress: 0.6,
    error: "Embedding timed out after 41 of 68 chunks",
  },
  { id: "help-center", name: "help.copperline.dev", kind: "web", pages: 86, chunks: 296, tokens: 132_450, status: "parse", progress: 0.7 },
];

/** What the Add source menu brings in, once per kind; uploads use the file's own name. Chunk counts follow from
    the tokens and the chunking settings in force when the source is added. */
export const SAMPLE_ADDS: Record<Exclude<SourceKind, "file">, Omit<KnowledgeSource, "status">> = {
  pdf: { id: "travel", name: "Travel and expense policy.pdf", kind: "pdf", pages: 9, chunks: 30, tokens: 13_400, note: "Uploaded just now" },
  notion: { id: "runbook", name: "Incident response runbook", kind: "notion", pages: 15, chunks: 50, tokens: 22_030, note: "Synced just now" },
  drive: { id: "pricing", name: "Q4 pricing FAQ", kind: "drive", pages: 6, chunks: 18, tokens: 7_800, note: "Synced just now" },
  web: { id: "changelog", name: "copperline.dev/changelog", kind: "web", pages: 40, chunks: 87, tokens: 38_700, note: "Crawled just now" },
};

export const UPLOAD_SAMPLE = { pages: 1, chunks: 4, tokens: 1_600, note: "Uploaded just now" };

export const UNSUPPORTED = "Unsupported file type. Use PDF, DOCX, Markdown or TXT";


export const SAMPLE_CHUNKS: SampleChunk[] = [
  { id: "refunds-0", sourceId: "refunds", index: 0, location: "p. 1", text: "Contents. 1 Scope. 2 Annual plans and refunds after 30 days. 3 Monthly plans. 4 Usage credits. 5 How to request a refund. 6 Chargebacks and disputes. Refund and cancellation policy, effective October 1, 2026." },
  { id: "refunds-2", sourceId: "refunds", index: 2, location: "p. 2", text: "Scope. This policy covers every Copperline subscription bought directly on copperline.dev, including monthly and annual plans, seat add-ons and usage credits. Purchases made through a reseller follow the reseller's own terms." },
  { id: "refunds-3", sourceId: "refunds", index: 3, location: "p. 3", text: "Annual plans. Annual plans can be refunded in full within 30 days of the original purchase date. After 30 days, we refund the unused months on a prorated basis when you cancel, minus any discount applied at checkout." },
  { id: "refunds-4", sourceId: "refunds", index: 4, location: "p. 3", text: "Monthly plans. Monthly plans are not refunded for partial months. When you cancel, your workspace stays active until the end of the current billing period and you will not be charged again." },
  { id: "refunds-5", sourceId: "refunds", index: 5, location: "p. 4", text: "Usage credits. Unused usage credits expire 12 months after purchase and are non-refundable, except where the law requires it. Credits granted as part of a promotion have no cash value." },
  { id: "refunds-6", sourceId: "refunds", index: 6, location: "p. 4", text: "Requesting a refund. Workspace owners can request a refund from Settings, Billing, Request refund, or by emailing billing@copperline.dev with the invoice number. Approved refunds reach the original payment method within 5 to 10 business days." },
  { id: "refunds-7", sourceId: "refunds", index: 7, location: "p. 5", text: "Chargebacks and disputes. If you open a chargeback while a refund request is pending, we pause the request until the dispute closes. Workspaces with an open dispute switch to read only." },
  { id: "help-center-0", sourceId: "help-center", index: 0, location: "/docs/billing/cancel", text: "Cancel your subscription. Workspace owners can cancel from Settings, Billing. Your plan stays active until the end of the billing period. For refunds after 30 days, see the refund policy." },
  { id: "help-center-1", sourceId: "help-center", index: 1, location: "/docs/billing/invoices", text: "Download invoices. Every invoice is listed under Settings, Billing, Invoices as a PDF. Add a VAT number or a billing address before the next renewal and it appears on future invoices." },
  { id: "help-center-3", sourceId: "help-center", index: 3, location: "/docs/security/encryption", text: "Encryption. Copperline encrypts customer data at rest and in transit. Enterprise workspaces can request the latest SOC 2 report and the security questionnaire from the trust center." },
  { id: "help-center-5", sourceId: "help-center", index: 5, location: "/docs/api-keys", text: "Rotate an API key. Open Settings, API keys and choose Rotate next to the key. The old key keeps working for 24 hours, so you can deploy the new one without downtime." },
  { id: "help-center-6", sourceId: "help-center", index: 6, location: "/docs/api-keys", text: "Restrict an API key. Keys can be limited to read only scopes or to a list of IP ranges. A restricted key returns a 403 error with the reason when a request falls outside its scope." },
  { id: "soc2-0", sourceId: "soc2", index: 0, location: "p. 2", text: "Glossary. Encryption at rest: data encrypted while it is stored. Encryption in transit: data encrypted while it moves between systems. Customer data: any data a customer uploads to or creates in Copperline." },
  { id: "soc2-2", sourceId: "soc2", index: 2, location: "p. 6", text: "System description. Copperline runs in two cloud regions, one in the United States and one in the European Union. Customer data is stored in managed PostgreSQL databases and object storage, with nightly snapshots kept for 35 days." },
  { id: "soc2-3", sourceId: "soc2", index: 3, location: "p. 7", text: "Control CC6.1, encryption. Customer data is encrypted at rest with AES-256, using keys held in a managed key service and rotated every 365 days. Data in transit is protected with TLS 1.2 or higher." },
  { id: "soc2-4", sourceId: "soc2", index: 4, location: "p. 7", text: "Control CC6.6, access. Production access requires single sign-on with a hardware security key and is granted just in time for up to 4 hours. Every session is logged and reviewed weekly by the security team." },
  { id: "soc2-5", sourceId: "soc2", index: 5, location: "p. 8", text: "Control CC7.2, monitoring. Security events are centralized and page the on-call engineer within 5 minutes. The auditor tested 25 sampled alerts and found no exceptions." },
  { id: "soc2-6", sourceId: "soc2", index: 6, location: "p. 8", text: "Exceptions noted. For 2 of 25 sampled leavers, access was removed after the 24 hour target, at 36 and 41 hours. Management has since automated deprovisioning from the HR system." },
  { id: "questionnaire-0", sourceId: "questionnaire", index: 0, location: "Q13", text: "Q13. Do you hold a current SOC 2 Type II report? Yes. Our latest report covers April 1 to September 30, 2026 and is available under NDA from the trust center." },
  { id: "questionnaire-1", sourceId: "questionnaire", index: 1, location: "Q14", text: "Q14. Do you encrypt customer data at rest? Yes. All customer data, including backups, is encrypted at rest with AES-256. Keys are managed in a cloud key service and rotated yearly." },
  { id: "questionnaire-2", sourceId: "questionnaire", index: 2, location: "Q15", text: "Q15. Do you support customer managed encryption keys? Not today. Customer managed keys are planned for the Enterprise plan in the first half of 2027." },
  { id: "questionnaire-3", sourceId: "questionnaire", index: 3, location: "Q16", text: "Q16. Where is customer data stored? Customers choose a US or EU region when they create a workspace. Data stays in that region, and backups stay in the same jurisdiction." },
  { id: "onboarding-0", sourceId: "onboarding", index: 0, location: "Welcome", text: "Welcome to Copperline. This guide covers your first weeks: what happens before day one, your first week, the accounts and laptop you get, and who to ask. We update it every quarter." },
  { id: "onboarding-1", sourceId: "onboarding", index: 1, location: "Before day one", text: "Before day one. IT ships your laptop to arrive two business days before your start date. Sign in with the temporary password from your welcome email, then register your hardware security key." },
  { id: "onboarding-2", sourceId: "onboarding", index: 2, location: "Week one", text: "Week one. Day 1 is setup and a team lunch. Day 2 is a product walkthrough with your onboarding buddy. On day 3 you shadow two customer calls, and by day 5 you ship your first small change." },
  { id: "onboarding-3", sourceId: "onboarding", index: 3, location: "Equipment", text: "Equipment. Engineers choose a 14 or 16 inch laptop; everyone else gets a 14 inch. Need a new laptop, a second monitor or a different keyboard? Ask in #it-help. Your manager approves anything over $500." },
  { id: "onboarding-4", sourceId: "onboarding", index: 4, location: "Accounts", text: "Accounts. Slack, Notion, Linear, Google Workspace and the HR portal are ready on day one. Production access is requested separately and needs the security training completed first." },
  { id: "onboarding-5", sourceId: "onboarding", index: 5, location: "First 30 days", text: "Your first 30 days. By day 30 you should know the product end to end, have met everyone on your team one to one, and agreed on 90 day goals with your manager." },
  { id: "travel-0", sourceId: "travel", index: 0, location: "p. 1", text: "Contents. 1 Booking travel. 2 Hotel limits by city. 3 Meals and per diem. 4 Submitting expenses. Travel and expense policy, effective November 1, 2026." },
  { id: "travel-1", sourceId: "travel", index: 1, location: "p. 2", text: "Booking travel. Book flights and hotels through the travel portal at least 14 days ahead. Economy class for flights under 6 hours; premium economy above that." },
  { id: "travel-2", sourceId: "travel", index: 2, location: "p. 3", text: "Hotel limits. Nightly limits are $250 in most US cities and $325 in New York, San Francisco and London. Anything above the limit needs your manager's approval before you book." },
  { id: "travel-3", sourceId: "travel", index: 3, location: "p. 4", text: "Meals. The daily meal allowance is $75 when you travel overnight. Alcohol is not reimbursed except at approved client dinners." },
  { id: "travel-4", sourceId: "travel", index: 4, location: "p. 5", text: "Submitting expenses. Submit receipts in the expense tool within 30 days. Reimbursements are paid with the next payroll run." },
  { id: "runbook-0", sourceId: "runbook", index: 0, location: "Overview", text: "Incident response runbook. Use this page when something is broken for customers: how to grade severity, who to page, and how to communicate until the incident is resolved." },
  { id: "runbook-1", sourceId: "runbook", index: 1, location: "Severity", text: "Severity levels. SEV1: customer data at risk or a full outage. SEV2: a core feature down for many customers. SEV3: degraded performance, or a workaround exists." },
  { id: "runbook-2", sourceId: "runbook", index: 2, location: "Paging", text: "Paging. For SEV1 and SEV2, page the on-call engineer through the paging tool and open a channel named #inc-date-topic. Post the first customer update within 30 minutes." },
  { id: "runbook-3", sourceId: "runbook", index: 3, location: "Review", text: "After the incident. Write the review within 5 business days. Reviews are blameless and list the follow-up tasks with an owner and a due date." },
  { id: "pricing-0", sourceId: "pricing", index: 0, location: "p. 1", text: "Q4 pricing FAQ. Answers for the sales and support teams about the new plans announced on October 15, 2026. Share the public version with customers, not this document." },
  { id: "pricing-1", sourceId: "pricing", index: 1, location: "p. 2", text: "What changes? The Team plan moves from $12 to $14 per seat per month. Business stays at $24. Usage credits now roll over for 12 months instead of 6." },
  { id: "pricing-2", sourceId: "pricing", index: 2, location: "p. 2", text: "Do existing customers keep their price? Yes. Annual plans keep their current price until renewal. Monthly plans move to the new price on January 1, 2027, with 60 days notice." },
  { id: "pricing-3", sourceId: "pricing", index: 3, location: "p. 3", text: "Discounts. Nonprofits and schools keep 50% off. Startup credits stay available through the partner program." },
  { id: "changelog-0", sourceId: "changelog", index: 0, location: "/changelog", text: "Changelog. Everything we shipped, newest first. Subscribe to the RSS feed or the monthly email to hear about releases." },
  { id: "changelog-1", sourceId: "changelog", index: 1, location: "/changelog/2026-10", text: "October 2026. Workspace exports now include comments and attachments, and large exports run in the background with an email when they are ready." },
  { id: "changelog-2", sourceId: "changelog", index: 2, location: "/changelog/2026-10", text: "Also in October. Restricted API keys, SAML single sign-on for the Business plan, and a new audit log that keeps 400 days of history." },
  { id: "changelog-3", sourceId: "changelog", index: 3, location: "/changelog/2026-09", text: "September 2026. Faster search across projects, keyboard shortcuts for every view, and a redesigned billing page." },
];

/** Each sample source's question, offered once that source is indexed. */
export const SAMPLE_QUESTIONS: KnowledgeSuggestion[] = [
  { sourceId: "refunds", question: "Can I get a refund after 30 days?" },
  { sourceId: "soc2", question: "Is customer data encrypted at rest?" },
  { sourceId: "onboarding", question: "Who approves a new laptop?" },
  { sourceId: "help-center", question: "How do I rotate an API key?" },
  { sourceId: "travel", question: "What is the hotel limit in New York?" },
  { sourceId: "runbook", question: "Who do I page for a SEV2?" },
  { sourceId: "pricing", question: "Do existing customers keep their price?" },
  { sourceId: "changelog", question: "What shipped in October?" },
];

/** The sample questions' candidates as [chunk id, similarity, reranker relevance, keyword-only similarity], in similarity order. */
export const SAMPLE_ANSWERS: Record<string, [string, number, number, number][]> = {
  "Can I get a refund after 30 days?": [["refunds-0", 0.9, 0.08, 0.86], ["help-center-0", 0.87, 0.47, 0.82], ["refunds-3", 0.84, 0.96, 0.79], ["refunds-6", 0.77, 0.61, 0.76], ["refunds-4", 0.75, 0.22, 0.8], ["refunds-5", 0.67, 0.12, 0.71], ["refunds-2", 0.6, 0.05, 0.68], ["refunds-7", 0.6, 0.04, 0.62]],
  "Is customer data encrypted at rest?": [["soc2-0", 0.92, 0.11, 0.88], ["help-center-3", 0.86, 0.52, 0.81], ["soc2-3", 0.85, 0.97, 0.8], ["questionnaire-1", 0.82, 0.95, 0.77], ["soc2-2", 0.79, 0.27, 0.82], ["questionnaire-3", 0.76, 0.31, 0.78], ["questionnaire-2", 0.68, 0.4, 0.69], ["soc2-4", 0.62, 0.09, 0.7]],
  "Who approves a new laptop?": [["onboarding-3", 0.81, 0.95, 0.75], ["onboarding-0", 0.78, 0.06, 0.84], ["onboarding-1", 0.78, 0.33, 0.83], ["onboarding-4", 0.67, 0.07, 0.76], ["onboarding-2", 0.62, 0.04, 0.71], ["onboarding-5", 0.58, 0.1, 0.66]],
  "How do I rotate an API key?": [["help-center-6", 0.86, 0.18, 0.87], ["help-center-5", 0.84, 0.97, 0.79], ["soc2-3", 0.8, 0.06, 0.8], ["questionnaire-1", 0.72, 0.04, 0.7], ["soc2-4", 0.68, 0.05, 0.72]],
  "What is the hotel limit in New York?": [["travel-2", 0.86, 0.96, 0.81], ["travel-0", 0.79, 0.07, 0.82], ["travel-3", 0.65, 0.11, 0.74], ["travel-4", 0.62, 0.05, 0.7]],
  "Who do I page for a SEV2?": [["runbook-2", 0.85, 0.94, 0.8], ["runbook-0", 0.8, 0.09, 0.83], ["runbook-1", 0.77, 0.38, 0.79], ["runbook-3", 0.6, 0.07, 0.68]],
  "Do existing customers keep their price?": [["pricing-2", 0.85, 0.95, 0.8], ["pricing-0", 0.79, 0.1, 0.84], ["pricing-1", 0.67, 0.3, 0.77], ["pricing-3", 0.61, 0.06, 0.66]],
  "What shipped in October?": [["changelog-0", 0.82, 0.12, 0.85], ["changelog-2", 0.78, 0.93, 0.8], ["changelog-1", 0.76, 0.44, 0.78], ["changelog-3", 0.62, 0.2, 0.7]],
};

/** The examples' second knowledge base: an engineering handbook with one very long file name, mid-ingestion. */
export const HANDBOOK_TITLE = "Platform engineering handbook";

export const HANDBOOK_MODELS: EmbeddingModel[] = [{ value: "multilingual-v3", label: "Multilingual embed v3, 1,024 dims" }];

export const HANDBOOK_SOURCES: KnowledgeSource[] = [
  {
    id: "reliability",
    name: "Site reliability engineering handbook, incident response, on-call rotations, escalation policies and postmortem templates, 2026 edition.pdf",
    kind: "pdf",
    pages: 214,
    chunks: 1_208,
    tokens: 612_400,
    status: "indexed",
    note: "Uploaded Mar 3",
  },
  { id: "adr", name: "Architecture decision records", kind: "notion", pages: 61, chunks: 240, tokens: 118_000, status: "embed", progress: 0.42 },
];

export const HANDBOOK_QUESTIONS: KnowledgeSuggestion[] = [{ question: "Who is on call for the payments service?", sourceId: "reliability" }];

export const EMPTY_TITLE = "New knowledge base";
