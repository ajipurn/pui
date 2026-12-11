import type { AgentModel, AgentTask, ChangedFile, ChecksState, Repository, TaskStatus } from "@/components/pui/blocks/agent-tasks/agent-tasks";

export const sampleRepositories: Repository[] = [
  { name: "pui/web", branches: ["main", "release/2026-10", "next"], defaultBranch: "main" },
  { name: "pui/api", branches: ["main", "staging"], defaultBranch: "main" },
  { name: "pui/billing", branches: ["main", "stripe-migration"], defaultBranch: "main" },
  { name: "pui/docs", branches: ["main"], defaultBranch: "main" },
];

export const sampleModels: AgentModel[] = [
  { id: "claude-opus-5-5", name: "Claude Opus 5.5", short: "Opus 5.5", provider: "anthropic" },
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", short: "Sonnet 5.5", provider: "anthropic" },
  { id: "claude-fable-5-1", name: "Claude Fable 5.1", short: "Fable 5.1", provider: "anthropic" },
  { id: "gpt-6-1-sol", name: "GPT-6.1 Sol", short: "GPT-6.1 Sol", provider: "openai" },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", short: "Gemini 4 Argon", provider: "google" },
];

const done = (text: string, seconds: number) => ({ text, state: "done" as const, seconds });
const file = (path: string, change: ChangedFile["change"], additions: number, deletions: number): ChangedFile => ({ path, change, additions, deletions });

/** The preview's five tasks, timed relative to `now`: one mid-run, two waiting for review, one failed, one merged. */
export function seedTasks(now: number): AgentTask[] {
  const finished = (startedAgo: number, took: number) => ({ startedAt: now - startedAgo * 1000, finishedAt: now - (startedAgo - took) * 1000 });
  return [
    {
      id: "task-flaky-checkout",
      title: "Fix the flaky checkout test in CI",
      repo: "pui/web",
      branch: "fix/flaky-checkout-test",
      baseBranch: "main",
      model: "claude-opus-5-5",
      status: "running",
      startedAt: now - 112_000,
      step: "Reading src/checkout/payment.test.ts",
      steps: [
        done("Cloned pui/web at main", 4),
        done("Installed dependencies with pnpm", 38),
        done("Searched for waitForPayment", 2),
        done("Read src/checkout/payment.ts", 6),
        { text: "Reading src/checkout/payment.test.ts", state: "active" },
      ],
    },
    {
      id: "task-rate-limit",
      title: "Add rate limiting to the public API",
      repo: "pui/api",
      branch: "feat/api-rate-limit",
      baseBranch: "main",
      model: "claude-sonnet-5-5",
      status: "ready",
      ...finished(1_500, 400),
      steps: [
        done("Cloned pui/api at main", 3),
        done("Installed dependencies with pnpm", 41),
        done("Read src/server.ts and src/middleware", 9),
        done("Added a sliding window limiter keyed by API key", 132),
        done("Wrote 12 tests for limits and headers", 96),
        done("Ran pnpm test, 148 passed", 64),
        done("Ran pnpm lint and typecheck", 55),
      ],
      files: [
        file("src/middleware/rate-limit.ts", "added", 68, 0),
        file("src/middleware/rate-limit.test.ts", "added", 31, 0),
        file("src/server.ts", "modified", 6, 2),
        file("src/config/limits.ts", "added", 11, 0),
        file("src/routes/public/index.ts", "modified", 4, 9),
        file("src/lib/redis.ts", "modified", 3, 7),
        file("docs/api/rate-limits.md", "modified", 2, 0),
      ],
      checks: "passed",
    },
    {
      id: "task-zod-upgrade",
      title: "Upgrade zod to v4 and fix the schema types",
      repo: "pui/web",
      branch: "chore/zod-v4",
      baseBranch: "main",
      model: "gpt-6-1-sol",
      status: "ready",
      ...finished(5_400, 860),
      steps: [
        done("Cloned pui/web at main", 4),
        done("Installed dependencies with pnpm", 39),
        done("Bumped zod from 3.25 to 4.1", 12),
        done("Fixed 31 type errors across 19 schemas", 488),
        done("Ran pnpm test, 412 passed", 211),
        done("Ran pnpm typecheck", 106),
      ],
      files: [
        file("package.json", "modified", 1, 1),
        file("pnpm-lock.yaml", "modified", 18, 22),
        file("src/schemas/checkout.ts", "modified", 46, 51),
        file("src/schemas/account.ts", "modified", 38, 40),
        file("src/schemas/invoice.ts", "modified", 29, 33),
        file("src/lib/forms/resolver.ts", "modified", 22, 17),
        file("src/schemas/errors.ts", "added", 64, 0),
        file("src/schemas/legacy-messages.ts", "deleted", 0, 58),
      ],
      checks: "passed",
      pullRequest: { number: 479, state: "open" },
    },
    {
      id: "task-webhook-retry",
      title: "Retry failed webhook deliveries with backoff",
      repo: "pui/billing",
      branch: "feat/webhook-backoff",
      baseBranch: "main",
      model: "gemini-4-argon",
      status: "failed",
      ...finished(9_000, 410),
      steps: [
        done("Cloned pui/billing at main", 3),
        done("Installed dependencies with pnpm", 44),
        done("Added exponential backoff to the delivery queue", 174),
        { text: "Ran pnpm test", state: "failed", seconds: 188, detail: "sender.test.ts: retries a 503 within 30 seconds timed out after 5000 ms" },
      ],
      files: [file("packages/webhooks/src/sender.ts", "modified", 52, 14), file("packages/webhooks/src/backoff.ts", "added", 27, 0)],
      error: "2 of 148 tests failed in packages/webhooks",
    },
    {
      id: "task-invoices-v1",
      title: "Remove the deprecated invoices v1 endpoint",
      repo: "pui/api",
      branch: "chore/remove-invoices-v1",
      baseBranch: "main",
      model: "claude-opus-5-5",
      status: "merged",
      ...finished(86_400, 540),
      steps: [
        done("Cloned pui/api at main", 3),
        done("Installed dependencies with pnpm", 40),
        done("Found 6 callers of /v1/invoices", 18),
        done("Removed the route, handlers and fixtures", 241),
        done("Ran pnpm test, 139 passed", 72),
      ],
      files: [
        file("src/routes/v1/invoices.ts", "deleted", 0, 318),
        file("src/routes/v1/invoices.test.ts", "deleted", 0, 204),
        file("src/routes/index.ts", "modified", 2, 9),
        file("test/fixtures/invoices-v1.json", "deleted", 0, 96),
        file("docs/api/changelog.md", "modified", 10, 0),
      ],
      checks: "passed",
      pullRequest: { number: 476, state: "merged" },
    },
  ];
}

/** One step of a simulated run: the live line while it works, the log line once done, and how long it takes. */
export interface ScriptStep {
  active: string;
  done: string;
  ms: number;
  status: TaskStatus;
}

export interface RunScript {
  /** Time spent queued before the first step; omitted when the run is already under way. */
  queuedMs?: number;
  steps: ScriptStep[];
  files: ChangedFile[];
  checks: ChecksState;
}

/** The rest of the seeded run, picking up at its live step. */
export const FLAKY_RUN: RunScript = {
  steps: [
    { active: "Reading src/checkout/payment.test.ts", done: "Read src/checkout/payment.test.ts", ms: 1300, status: "running" },
    { active: "Replacing the fixed timeout with a polled assertion", done: "Replaced the fixed timeout with a polled assertion", ms: 1600, status: "running" },
    { active: "Running tests 20 times in a row", done: "Ran the checkout tests 20 times, all passed", ms: 1300, status: "running" },
    { active: "Running lint and typecheck", done: "Ran pnpm lint and typecheck", ms: 1700, status: "running" },
  ],
  files: [
    file("src/checkout/payment.test.ts", "modified", 14, 9),
    file("src/test/wait-for.ts", "added", 19, 0),
    file("vitest.config.ts", "modified", 1, 1),
  ],
  checks: "passed",
};

/** Every started or retried task in the preview runs this script. */
export function standardRun(repo: string, base: string): RunScript {
  return {
    queuedMs: 1100,
    steps: [
      { active: `Cloning ${repo}`, done: `Cloned ${repo} at ${base}`, ms: 900, status: "setting-up" },
      { active: "Installing dependencies", done: "Installed dependencies with pnpm", ms: 1500, status: "setting-up" },
      { active: "Reading the repository layout", done: "Read the repository layout", ms: 1150, status: "running" },
      { active: "Reading src/billing/invoice.ts", done: "Read src/billing/invoice.ts", ms: 1550, status: "running" },
      { active: "Editing src/billing/invoice.ts", done: "Edited src/billing/invoice.ts", ms: 1250, status: "running" },
      { active: "Running tests", done: "Ran pnpm test, all passed", ms: 1600, status: "running" },
      { active: "Running lint and typecheck", done: "Ran pnpm lint and typecheck", ms: 1300, status: "running" },
    ],
    files: [file("src/billing/invoice.ts", "modified", 34, 11), file("src/billing/invoice.test.ts", "modified", 22, 3)],
    checks: "passed",
  };
}

/** Simulated pull requests count up from here. */
export const FIRST_PR = 482;
/** How long the simulated pull request takes to open. */
export const PR_MS = 1100;

/** The Examples section's second team: other repositories and models, and one name long enough to wrap. */
export const exampleRepositories: Repository[] = [
  { name: "northwind/mobile-app", branches: ["develop", "main"], defaultBranch: "develop" },
  { name: "northwind/payments-reconciliation-service-for-enterprise-customers", branches: ["main"], defaultBranch: "main" },
];

export const exampleModels: AgentModel[] = [
  { id: "gpt-6-1-sol", name: "GPT-6.1 Sol", short: "GPT-6.1 Sol", provider: "openai" },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", short: "Gemini 4 Argon", provider: "google" },
];

export function exampleTasks(now: number): AgentTask[] {
  return [
    {
      id: "nw-queued",
      title: "Translate the onboarding screens into Brazilian Portuguese",
      repo: "northwind/mobile-app",
      branch: "agent/translate-onboarding-pt-br",
      baseBranch: "develop",
      model: "gemini-4-argon",
      status: "queued",
      startedAt: now - 8_000,
    },
    {
      id: "nw-long",
      title:
        "Reconcile every settlement report from the acquiring bank against the ledger and flag mismatches above one cent for the finance team's weekly review",
      repo: "northwind/payments-reconciliation-service-for-enterprise-customers",
      branch: "agent/reconcile-settlement-reports-against-ledger-and-flag-mismatches",
      baseBranch: "main",
      model: "gpt-6-1-sol",
      status: "ready",
      startedAt: now - 4_000_000,
      finishedAt: now - 1_200_000,
      steps: [done("Cloned northwind/payments-reconciliation-service-for-enterprise-customers at main", 6), done("Ran the reconciliation suite, 1,204 passed", 412)],
      files: [file("src/reconciliation/settlement/acquirer/parsers/fixed-width-settlement-report-parser.ts", "added", 1_284, 0)],
      checks: "pending",
    },
  ];
}
