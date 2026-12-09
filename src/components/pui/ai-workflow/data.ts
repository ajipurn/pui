import type { ReactNode } from "react";

export type AppId = "gmail" | "slack" | "linear" | "claude" | "notion" | "sheets" | "hubspot" | "zendesk" | "github" | "stripe" | "branch";
export type WorkflowApp = AppId | { name: string; mark: ReactNode };
export type StepKind = "trigger" | "ai" | "action" | "branch";

export type WorkflowOutput =
  | { type: "email"; from: string; address?: string; subject: string; preview: string }
  | { type: "label"; label: string; confidence?: number; reason?: string }
  | { type: "route"; pathId: string; note?: string }
  | { type: "message"; channel: string; author: string; text: string }
  | { type: "record"; id: string; title: string; meta?: string }
  | { type: "text"; text: string };

export interface WorkflowPath {
  id: string;
  label: string;
  steps: WorkflowStep[];
}

export interface WorkflowStep {
  id: string;
  kind: StepKind;
  app: WorkflowApp;
  title: string;
  detail?: string;
  /** The shimmering line shown while the step runs. */
  activity?: string;
  /** Sample output used by simulated runs. */
  output?: WorkflowOutput;
  durationMs?: number;
  /** A simulated run fails this step on its first attempt with this message. */
  error?: string;
  /** Branches only; a branch must be the last top-level step. */
  paths?: WorkflowPath[];
}

export type WorkflowCatalogItem = Omit<WorkflowStep, "id">;

export const workflowSampleSteps: WorkflowStep[] = [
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

export const workflowSampleCatalog: WorkflowCatalogItem[] = [
  { kind: "trigger", app: "gmail", title: "New email in Gmail", detail: "support@northwind.dev", activity: "Fetching the latest email", durationMs: 420, output: workflowSampleSteps[0].output },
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
export const workflowFailingSteps: WorkflowStep[] = workflowSampleSteps.map((s) =>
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
