import { Brand } from "@/components/pui/blocks/agent-run/icons";
import type { AgentRunModel, AgentRunState, ChangedFile, DiffLine } from "@/components/pui/blocks/agent-run/agent-run";
import type { RunScript } from "../agent-run-simulation";

/** Numbers a unified diff written as lines that start with "+", "-" or " ". */
export function diff(path: string, status: ChangedFile["status"], source: string[]): ChangedFile {
  let oldNo = 1;
  let newNo = 1;
  const lines = source.map((row): DiffLine => {
    const text = row.slice(1);
    if (row[0] === "+") return { type: "add", new: newNo++, text };
    if (row[0] === "-") return { type: "del", old: oldNo++, text };
    return { type: "ctx", old: oldNo++, new: newNo++, text };
  });
  return { path, status, lines };
}

const limiter = (limit: string, health: boolean) =>
  diff("src/middleware/rate-limit.ts", "added", [
    '+import type { RequestHandler } from "express";',
    '+import { redis } from "../lib/redis";',
    "+",
    "+const WINDOW = 60; // seconds",
    `+const LIMIT = ${limit};`,
    "+",
    "+export const rateLimit: RequestHandler = async (req, res, next) => {",
    ...(health ? ['+  if (req.path === "/health") return next();'] : []),
    "+  const key = `rate:${req.apiKey ?? req.ip}`;",
    "+  const count = await redis.incr(key);",
    "+  if (count === 1) await redis.expire(key, WINDOW);",
    '+  res.set("RateLimit-Remaining", String(Math.max(0, LIMIT - count)));',
    "+  if (count <= LIMIT) return next();",
    '+  res.set("Retry-After", String(WINDOW));',
    '+  res.status(429).json({ error: "Too many requests" });',
    "+};",
  ]);

const routes = diff("src/api/routes.ts", "modified", [
  ' import { Router } from "express";',
  ' import { requireApiKey } from "../middleware/auth";',
  '+import { rateLimit } from "../middleware/rate-limit";',
  ' import { orders } from "./orders";',
  ' import { products } from "./products";',
  " ",
  " export const api = Router();",
  " ",
  "-api.use(requireApiKey);",
  "+api.use(requireApiKey, rateLimit);",
  ' api.use("/orders", orders);',
  ' api.use("/products", products);',
]);

export const sampleTask = "Add rate limiting to the public API";

export const sampleModel: AgentRunModel = { name: "Claude Sonnet 5.5", mark: <Brand name="claude" /> };

/** The sample run: read the code, propose a two-file change, then write it, check types and run the tests. */
export const sampleScript: RunScript = {
  steps: [
    {
      id: "plan",
      mark: "think",
      verb: "Planning the change",
      doneVerb: "Planned the change",
      ms: 1200,
      text: "The public API has no rate limiting yet. I'll check how the routes are mounted, look for existing middleware, and see whether Redis is available so a limit holds across every instance.",
    },
    {
      id: "routes",
      mark: "read",
      verb: "Reading",
      doneVerb: "Read",
      target: "src/api/routes.ts",
      doneTarget: "src/api/routes.ts",
      ms: 900,
      io: {
        input: "read_file src/api/routes.ts",
        output: ['import { Router } from "express";', "…", "export const api = Router();", "api.use(requireApiKey);", 'api.use("/orders", orders);'],
      },
    },
    {
      id: "search",
      mark: "search",
      verb: "Searching for",
      doneVerb: "Searched for",
      target: "rate limit middleware",
      doneTarget: "rate limit middleware",
      ms: 1000,
      io: { input: 'grep -rni "rate.\\?limit" src', output: ["No matches"] },
    },
    {
      id: "package",
      mark: "read",
      verb: "Reading",
      doneVerb: "Read",
      target: "package.json",
      doneTarget: "package.json",
      ms: 700,
      io: { input: "read_file package.json", output: ['"express": "^5.1.0",', '"ioredis": "^5.4.1",', '"zod": "^4.1.5"'] },
    },
    {
      id: "redis",
      mark: "read",
      verb: "Reading",
      doneVerb: "Read",
      target: "src/lib/redis.ts",
      doneTarget: "src/lib/redis.ts",
      ms: 700,
      io: { input: "read_file src/lib/redis.ts", output: ['import Redis from "ioredis";', "export const redis = new Redis(process.env.REDIS_URL!);"] },
    },
    {
      id: "auth",
      mark: "search",
      verb: "Searching for",
      doneVerb: "Searched for",
      target: "the API key on requests",
      doneTarget: "the API key on requests",
      ms: 900,
      io: { input: 'grep -rn "req.apiKey" src', output: ["src/middleware/auth.ts:14:  req.apiKey = key.id;", "src/types/express.d.ts:6:    apiKey?: string;"] },
    },
    {
      id: "review",
      mark: "review",
      verb: "Preparing",
      doneVerb: "Approved",
      target: "changes",
      doneTarget: "changes to 2 files",
      ms: 800,
      change: {
        id: "rate-limit",
        summary: "Add a Redis rate limiter, 60 requests a minute per API key, and put it in front of every API route.",
        files: [limiter("60", false), routes],
      },
      revise: {
        summary:
          "Every /api route except /health now goes through a Redis rate limiter: 120 requests a minute per API key by default, set with RATE_LIMIT. Responses carry RateLimit-Remaining, and a client over the limit gets a 429 with Retry-After. Types check and all 12 API tests pass.",
        steps: [
          {
            id: "revise",
            mark: "think",
            verb: "Revising the change",
            doneVerb: "Revised the change",
            ms: 1300,
            text: (reason) =>
              `“${reason}” Taking the note on board: the limit should be easy to change per environment, and load balancer health checks should never be limited.`,
          },
          {
            id: "review-2",
            mark: "review",
            verb: "Preparing",
            doneVerb: "Approved",
            target: "revised changes",
            doneTarget: "revised changes to 2 files",
            ms: 700,
            change: {
              id: "rate-limit-2",
              summary: "Read the limit from RATE_LIMIT with a default of 120 a minute, and let health checks through.",
              files: [limiter("Number(process.env.RATE_LIMIT ?? 120)", true), routes],
            },
          },
        ],
      },
    },
    {
      id: "write",
      mark: "edit",
      verb: "Writing",
      doneVerb: "Wrote",
      target: "src/middleware/rate-limit.ts",
      doneTarget: "src/middleware/rate-limit.ts",
      ms: 900,
      io: { input: "write_file src/middleware/rate-limit.ts", output: ["Created the file"] },
    },
    {
      id: "wire",
      mark: "edit",
      verb: "Editing",
      doneVerb: "Edited",
      target: "src/api/routes.ts",
      doneTarget: "src/api/routes.ts",
      ms: 700,
      io: { input: "edit_file src/api/routes.ts", output: ["Applied 1 hunk, +2 −1"] },
    },
    {
      id: "types",
      mark: "typescript",
      verb: "Checking types",
      doneVerb: "Checked types",
      doneTarget: "no errors",
      ms: 1100,
      io: { input: "$ npx tsc --noEmit", output: ["Found 0 errors."] },
    },
    {
      id: "tests",
      mark: "npm",
      verb: "Running tests",
      doneVerb: "Ran tests",
      doneTarget: "12 passed",
      ms: 2600,
      total: 12,
      io: {
        input: "$ npm test -- src/api",
        output: [
          "✓ orders › lists orders for the key's account",
          "✓ products › paginates with a cursor",
          "✓ rate-limit › allows requests under the limit",
          "✓ rate-limit › returns 429 with Retry-After",
          "Tests  12 passed (12)",
        ],
      },
    },
    {
      id: "summary",
      mark: "think",
      verb: "Writing the summary",
      doneVerb: "Wrote the summary",
      ms: 700,
      text: "The limiter is in, types check and the API suite passes, including two new rate limit tests.",
    },
  ],
  result: {
    summary:
      "Every /api route now goes through a Redis rate limiter: 60 requests a minute per API key, falling back to the IP. Responses carry RateLimit-Remaining, and a client over the limit gets a 429 with Retry-After. Types check and all 12 API tests pass.",
    tests: { passed: 12, total: 12 },
    checks: ["No type errors"],
  },
};

/* The examples: a second task on a model without a mark, a long task title and a deep file path. */

export const exampleTask =
  "Move every billing webhook handler from the legacy payments client to the typed event router, then delete the old adapters and their fixtures";

export const exampleModel: AgentRunModel = { name: "GPT-6 Luna" };

const handler = diff("services/billing/src/webhooks/handlers/subscription-lifecycle/invoice-payment-failed.handler.ts", "modified", [
  ' import { router } from "../../events/router";',
  '-import { legacy } from "../../legacy/payments-client";',
  " ",
  '-legacy.on("invoice.payment_failed", async (raw) => {',
  "-  const invoice = legacy.parse(raw);",
  '+router.on("invoice.payment_failed", async (invoice) => {',
  "   await dunning.schedule(invoice.customerId);",
  " });",
]);

/** A finished run: every step done, one file changed, the tests green. */
export const exampleDoneRun: AgentRunState = {
  status: "done",
  elapsedMs: 41_000,
  steps: [
    { id: "plan", mark: "think", verb: "Planning", doneVerb: "Planned", doneTarget: "the move", status: "done", elapsedMs: 2100, text: "One handler still listens on the legacy client." },
    {
      id: "find",
      mark: "search",
      verb: "Searching for",
      doneVerb: "Searched for",
      target: "legacy.on",
      doneTarget: "legacy.on",
      status: "done",
      elapsedMs: 1400,
      io: { input: 'grep -rn "legacy.on" services/billing', output: [`${handler.path}:4`] },
    },
    {
      id: "review",
      mark: "review",
      verb: "Preparing",
      doneVerb: "Approved",
      target: "changes",
      doneTarget: "changes to 1 file",
      status: "done",
      elapsedMs: 900,
      change: { id: "router", summary: "Listen on the typed router instead of the legacy client.", files: [handler], outcome: { decision: "approved" } },
    },
    { id: "tests", mark: "npm", verb: "Running tests", doneVerb: "Ran tests", doneTarget: "48 passed", status: "done", elapsedMs: 9800 },
  ],
  result: {
    summary: "The last webhook handler now listens on the typed event router. The legacy payments client has no callers left, so its adapters and fixtures are gone. All 48 billing tests pass.",
    files: [{ path: handler.path, additions: 1, deletions: 3 }],
    tests: { passed: 48, total: 48 },
  },
};

/** The run before it starts: no steps yet. */
export const exampleIdleRun: AgentRunState = { status: "idle", elapsedMs: 0, steps: [] };

export const exampleIdleTask = "Upgrade the design tokens package";

/** What the idle example shows once started: the first step running. */
export const exampleStartedRun: AgentRunState = {
  status: "working",
  elapsedMs: 0,
  steps: [{ id: "read", mark: "read", verb: "Reading", doneVerb: "Read", target: "package.json", doneTarget: "package.json", status: "running" }],
};

export const exampleFailedTask = "Summarize the incident log for the weekly report";

/** A run the provider rejected: it ends in an error, not a stop, and Run again starts it over. */
export const exampleFailedRun: AgentRunState = {
  status: "failed",
  elapsedMs: 4200,
  steps: [
    { id: "read", mark: "read", verb: "Reading", doneVerb: "Read", target: "logs/incidents.log", doneTarget: "logs/incidents.log", status: "done", elapsedMs: 1300 },
    { id: "plan", mark: "think", verb: "Planning", doneVerb: "Planned", doneTarget: "the summary", status: "done", elapsedMs: 2900, text: "Group the incidents by service, then by severity." },
  ],
  result: {
    summary: "The provider rejected the request. Error code: 400. The prompt is longer than the model's context window.",
    files: [],
  },
};
