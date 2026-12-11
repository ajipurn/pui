import type { WorkflowCatalogItem, WorkflowOutput, WorkflowRun, WorkflowStep } from "@/components/pui/ai-workflow/ai-workflow";

/** What the gallery's simulated run does with a step: how long it takes, what it produces, and how its first attempt fails. */
export interface StepScript {
  output?: WorkflowOutput;
  durationMs?: number;
  /** The first attempt fails with this message; a retry passes. */
  error?: string;
}
export type ScriptedStep = WorkflowStep & StepScript & { paths?: { id: string; label: string; steps: ScriptedStep[] }[] };
export type ScriptedCatalogItem = WorkflowCatalogItem & StepScript;

export const WORKFLOW_TITLE = "Escalate urgent support email";
export const WORKFLOW_DESCRIPTION = "Runs on every new email to support@northwind.dev";

export const WORKFLOW_STEPS: ScriptedStep[] = [
  {
    id: "gmail",
    kind: "trigger",
    app: "gmail",
    title: "New email in Gmail",
    detail: "support@northwind.dev",
    activity: "Fetching the latest email",
    durationMs: 420,
    output: {
      type: "email",
      from: "Maya Chen",
      address: "maya.chen@ledgerline.io",
      subject: "SSO sign-in broken for our whole team since this morning",
      preview: "Since the 2.14 update none of our 42 seats can sign in through Okta. We demo to our board on Thursday, can someone look today?",
    },
  },
  {
    id: "classify",
    kind: "ai",
    app: "claude",
    title: "Classify with Claude Sonnet 5.5",
    detail: "Urgent, billing, question or feedback",
    activity: "Reading the email",
    durationMs: 1080,
    output: {
      type: "label",
      label: "Urgent",
      confidence: 0.96,
      reason: "Full team lockout after the 2.14 release, 42 seats affected and a board demo on Thursday. Route to on-call now.",
    },
  },
  {
    id: "route",
    kind: "branch",
    app: "branch",
    title: "Route by label",
    detail: "If label is Urgent",
    activity: "Checking the rule",
    durationMs: 260,
    output: { type: "route", pathId: "urgent", note: "Label is Urgent, so the email took the Urgent path." },
    paths: [
      {
        id: "urgent",
        label: "Urgent",
        steps: [
          {
            id: "slack",
            kind: "action",
            app: "slack",
            title: "Post to #support in Slack",
            detail: "As Triage bot, mentions @oncall",
            activity: "Posting the message",
            durationMs: 620,
            output: {
              type: "message",
              channel: "#support",
              author: "Triage bot",
              text: "Urgent from Ledgerline: SSO sign-in fails for all 42 seats since 2.14. Maya Chen is waiting on a reply. @oncall",
            },
          },
          {
            id: "linear",
            kind: "action",
            app: "linear",
            title: "Create Linear issue",
            detail: "Support team, priority Urgent",
            activity: "Creating the issue",
            durationMs: 700,
            output: { type: "record", id: "SUP-482", title: "SSO sign-in fails for Ledgerline after 2.14", meta: "Urgent · Assigned to Priya Raman" },
          },
        ],
      },
      {
        id: "else",
        label: "Everything else",
        steps: [
          {
            id: "notion",
            kind: "action",
            app: "notion",
            title: "Add to Support backlog in Notion",
            detail: "Database: Inbound, status Triage",
            activity: "Adding the page",
            durationMs: 540,
            output: { type: "record", id: "Inbound", title: "SSO sign-in broken for our whole team", meta: "Status Triage" },
          },
        ],
      },
    ],
  },
];

export const WORKFLOW_CATALOG: ScriptedCatalogItem[] = [
  { kind: "trigger", app: "gmail", title: "New email in Gmail", detail: "support@northwind.dev", activity: "Fetching the latest email", durationMs: 420, output: WORKFLOW_STEPS[0].output },
  { kind: "trigger", app: "zendesk", title: "New ticket in Zendesk", detail: "Group: Tier 1", activity: "Fetching the latest ticket", durationMs: 380, output: { type: "record", id: "#20417", title: "SSO sign-in broken for our whole team", meta: "Tier 1 · High" } },
  { kind: "trigger", app: "stripe", title: "Failed payment in Stripe", detail: "Live mode, all products", activity: "Fetching the latest event", durationMs: 360, output: { type: "record", id: "in_1Q8x", title: "Payment failed for Ledgerline, $1,260.00", meta: "Card declined · Retry in 3 days" } },
  { kind: "trigger", app: "github", title: "New issue in GitHub", detail: "northwind/app", activity: "Fetching the latest issue", durationMs: 400, output: { type: "record", id: "#1893", title: "SSO redirect loops after 2.14", meta: "Opened by mchen · bug" } },
  {
    kind: "ai",
    app: "claude",
    title: "Draft reply with Claude Sonnet 5.5",
    detail: "Tone: calm, specific, no promises",
    activity: "Writing the draft",
    durationMs: 1200,
    output: { type: "text", text: "Hi Maya, thanks for the detail. We have reproduced the Okta sign-in failure from 2.14 and the on-call engineer is on it now. I will update you within the hour." },
  },
  { kind: "action", app: "slack", title: "Message the account owner in Slack", detail: "Direct message to the owner", activity: "Sending the message", durationMs: 540, output: { type: "message", channel: "Direct message", author: "Triage bot", text: "Ledgerline reported an urgent SSO lockout. The issue is with on-call now." } },
  { kind: "action", app: "linear", title: "Create Linear issue", detail: "Support team, priority High", activity: "Creating the issue", durationMs: 700, output: { type: "record", id: "SUP-483", title: "SSO sign-in fails for Ledgerline after 2.14", meta: "High · Unassigned" } },
  { kind: "action", app: "hubspot", title: "Update company in HubSpot", detail: "Property: health score", activity: "Updating the record", durationMs: 480, output: { type: "record", id: "Ledgerline", title: "Health score set to At risk", meta: "Company · 42 seats" } },
  { kind: "action", app: "sheets", title: "Append row to Support log", detail: "Sheet: Q4 inbound", activity: "Appending the row", durationMs: 420, output: { type: "record", id: "Row 318", title: "Ledgerline, Urgent, SSO", meta: "Q4 inbound" } },
  { kind: "action", app: "notion", title: "Add page to Incidents in Notion", detail: "Database: Incidents", activity: "Adding the page", durationMs: 520, output: { type: "record", id: "INC-77", title: "SSO lockout after 2.14", meta: "Incidents · Open" } },
];

/** The sample flow with Create Linear issue failing on its first attempt. */
export const WORKFLOW_FAILING_STEPS: ScriptedStep[] = WORKFLOW_STEPS.map((s) =>
  s.paths
    ? {
        ...s,
        paths: s.paths.map((p) => ({
          ...p,
          steps: p.steps.map((x) => (x.id === "linear" ? { ...x, error: "Linear rejected the request: the Support team needs a project for Urgent issues." } : x)),
        })),
      }
    : s,
);

/** The examples' flow: a billing follow-up, read-only, shown with a run that failed at the CRM update. */
export const BILLING_STEPS: WorkflowStep[] = [
  { id: "payment", kind: "trigger", app: "stripe", title: "Failed payment in Stripe", detail: "Live mode, Team plan" },
  { id: "draft", kind: "ai", app: "claude", title: "Draft a dunning email with Claude", detail: "Tone: friendly, one link" },
  {
    id: "crm",
    kind: "action",
    app: { name: "Acme CRM", mark: <span style={{ display: "block", width: 14, height: 14, borderRadius: 4, background: "oklch(0.62 0.17 35)" }} /> },
    title: "Flag the account in Acme CRM as at risk of churning before the renewal date",
    detail: "Field: renewal_risk",
  },
];

export const BILLING_RUN: WorkflowRun = {
  status: "failed",
  steps: {
    payment: { status: "done", durationMs: 310, output: { type: "record", id: "in_9Zk2", title: "Payment failed for Fjordline, €2,400.00", meta: "Card expired" } },
    draft: { status: "done", durationMs: 1840, output: { type: "text", text: "Hi Ingrid, your card ending 4242 expired, so the December invoice did not go through." } },
    crm: {
      status: "error",
      durationMs: 960,
      error: "Acme CRM answered 422: the field renewal_risk only accepts low, medium or high, and the workflow sent at_risk_of_churning_before_renewal.",
    },
  },
};
