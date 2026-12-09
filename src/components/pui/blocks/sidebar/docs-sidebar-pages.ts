// Generated from the rendered original by /tmp/scripts/sidebar-docs-gen.py; edit the generator, not this file.
import type { DocPage } from "./docs-sidebar-data";

export const PAGES: Record<string, DocPage> = {
  "introduction": {
    title: "Introduction",
    lede: "Halden is a commerce API for catalogs, orders, and payments. Every object is a REST resource with a predictable URL and a JSON response.",
    author: "Emma Collins",
    updated: "Aug 4, 2026",
    sections: [
      {
        id: "base-url",
        title: "Base URL",
        blocks: [
          { kind: "p", text: ["All requests go to ", { code: "https://api.halden.example/v4" }, " over HTTPS. Calls over plain HTTP are refused rather than redirected, so a leaked key never travels unencrypted."] },
        ],
      },
      {
        id: "modes",
        title: "Test and live mode",
        blocks: [
          { kind: "p", text: ["Every account has a sandbox. Keys that start with ", { code: "sk_test_" }, " only touch test data, so you can build and demo a full checkout without moving money."] },
        ],
      },
    ],
  },
  "quickstart": {
    title: "Quickstart",
    lede: "Make your first request in about five minutes: create a key, install the SDK, and list your products.",
    author: "Marcus Johnson",
    updated: "Sep 9, 2026",
    sections: [
      {
        id: "create-key",
        title: "Create an API key",
        blocks: [
          { kind: "p", text: ["Open Developers → API keys and choose Create secret key. Copy it right away, because Halden shows a secret key only once."] },
        ],
      },
      {
        id: "install",
        title: "Install the SDK",
        blocks: [
          { kind: "p", text: ["The Node SDK supports Node 18 and later. The Python and Go clients use the same method names."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "npm"], [null, " "], [null, "install"], [null, " @"], [null, "halden"], ["punctuation", "/"], [null, "node"]] },
        ],
      },
      {
        id: "first-request",
        title: "Make your first request",
        blocks: [
          { kind: "p", text: ["Lists come back newest first, with a cursor you pass as ", { code: "starting_after" }, " to fetch the next page."] },
          { kind: "code", title: "list-products.ts", lang: "ts", tokens: [["keyword", "import"], [null, " "], ["punctuation", "{"], [null, " "], [null, "Halden"], [null, " "], ["punctuation", "}"], [null, " "], ["keyword", "from"], [null, " "], ["string", "\"@halden/node\""], ["punctuation", ";"], [null, "\n\n"], ["keyword", "const"], [null, " "], [null, "halden"], [null, " "], ["punctuation", "="], [null, " "], ["keyword", "new"], [null, " "], ["function", "Halden"], ["punctuation", "("], [null, "process"], ["punctuation", "."], [null, "env"], ["punctuation", "."], [null, "HALDEN_SECRET_KEY"], ["punctuation", "!"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n"], ["keyword", "const"], [null, " "], [null, "products"], [null, " "], ["punctuation", "="], [null, " "], ["keyword", "await"], [null, " "], [null, "halden"], ["punctuation", "."], [null, "products"], ["punctuation", "."], ["function", "list"], ["punctuation", "("], ["punctuation", "{"], [null, " "], [null, "limit"], ["punctuation", ":"], [null, " "], ["number", "3"], [null, " "], ["punctuation", "}"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n\n"], [null, "console"], ["punctuation", "."], ["function", "log"], ["punctuation", "("], [null, "products"], ["punctuation", "."], [null, "data"], ["punctuation", "."], ["function", "map"], ["punctuation", "("], ["punctuation", "("], [null, "product"], ["punctuation", ")"], [null, " "], ["punctuation", "="], ["punctuation", ">"], [null, " "], [null, "product"], ["punctuation", "."], [null, "name"], ["punctuation", ")"], ["punctuation", ")"], ["punctuation", ";"]] },
        ],
      },
      {
        id: "go-live",
        title: "Go live",
        blocks: [
          { kind: "p", text: ["Swap your ", { code: "sk_test_" }, " key for an ", { code: "sk_live_" }, " key and register a production webhook endpoint. Nothing else in your code changes."] },
        ],
      },
    ],
  },
  "authentication": {
    title: "Authentication",
    lede: "Authenticate every request with a secret key in the Authorization header.",
    author: "Jasmine Brooks",
    updated: "Aug 26, 2026",
    sections: [
      {
        id: "key-types",
        title: "Secret and publishable keys",
        blocks: [
          { kind: "p", text: ["Secret keys can read and write everything in your account and must stay on your server. Publishable keys start with ", { code: "pk_" }, " and can only create checkout sessions from the browser."] },
        ],
      },
      {
        id: "send",
        title: "Send the key",
        blocks: [
          { kind: "p", text: ["Pass the key as a bearer token. Requests without a valid key return 401 with the code ", { code: "invalid_api_key" }, "."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "curl"], [null, " "], [null, "https"], ["punctuation", ":"], ["comment", "//api.halden.example/v4/orders \\"], [null, "\n  "], ["punctuation", "-"], [null, "H"], [null, " "], ["string", "\"Authorization: Bearer sk_test_51Hq2Lx8vYc\""]] },
        ],
      },
      {
        id: "restricted",
        title: "Restricted keys",
        blocks: [
          { kind: "p", text: ["Give each service only what it needs. A restricted key for your warehouse can read orders and update inventory, and nothing else."] },
        ],
      },
      {
        id: "rotate",
        title: "Rotate a key",
        blocks: [
          { kind: "p", text: ["Rolling a key issues a new one and keeps the old key valid for up to 7 days, so you can deploy the change without downtime."] },
        ],
      },
    ],
  },
  "rate-limits": {
    title: "Rate limits",
    lede: "Each live key can make 100 read and 50 write requests per second.",
    author: "Jasmine Brooks",
    updated: "Jul 30, 2026",
    sections: [
      {
        id: "429",
        title: "Handle 429 responses",
        blocks: [
          { kind: "p", text: ["Over the limit, the API answers with 429 and a ", { code: "Retry-After" }, " header in seconds. Wait that long, then retry with the same idempotency key."] },
        ],
      },
      {
        id: "headroom",
        title: "Watch your headroom",
        blocks: [
          { kind: "p", text: ["Every response carries ", { code: "RateLimit-Remaining" }, " and ", { code: "RateLimit-Reset" }, ", so a busy import can slow down before it reaches the limit."] },
        ],
      },
    ],
  },
  "products": {
    title: "Products",
    lede: "A product is something you sell, with a variant for each size, color, or material.",
    author: "Sofia Ramirez",
    updated: "Sep 2, 2026",
    sections: [
      {
        id: "variants",
        title: "Variants and prices",
        blocks: [
          { kind: "p", text: ["Each variant has its own SKU, stock count, and a price in every currency you sell in."] },
        ],
      },
      {
        id: "archive",
        title: "Archive instead of delete",
        blocks: [
          { kind: "p", text: ["Products that appear on past orders can't be deleted. Archive them to hide them from your storefront and keep order history intact."] },
        ],
      },
    ],
  },
  "orders": {
    title: "Orders",
    lede: "An order records what a customer bought, what they paid, and where it ships.",
    author: "Marcus Johnson",
    updated: "Aug 21, 2026",
    sections: [
      {
        id: "lifecycle",
        title: "Order lifecycle",
        blocks: [
          { kind: "p", text: ["Orders move from ", { code: "pending" }, " to ", { code: "paid" }, ", ", { code: "fulfilled" }, ", and ", { code: "delivered" }, ". A refund can happen at any point after payment."] },
        ],
      },
      {
        id: "expand",
        title: "Expand related objects",
        blocks: [
          { kind: "p", text: ["Pass ", { code: "expand[]=customer" }, " to receive the full customer in the same response instead of an ID."] },
        ],
      },
    ],
  },
  "customers": {
    title: "Customers",
    lede: "Customers keep contact details, saved addresses, and payment methods for returning buyers.",
    author: "Sofia Ramirez",
    updated: "Jul 14, 2026",
    sections: [
      {
        id: "find",
        title: "Find a customer",
        blocks: [
          { kind: "p", text: ["Search by email with ", { code: "GET /v4/customers?email=" }, ". Matching is exact and ignores case."] },
        ],
      },
      {
        id: "erase",
        title: "Erase personal data",
        blocks: [
          { kind: "p", text: ["Erasing a customer removes their personal data within 30 days. Their past orders keep only the country and totals."] },
        ],
      },
    ],
  },
  "payment-intents": {
    title: "Payment intents",
    lede: "A payment intent tracks one attempt to collect money, from authorization to capture.",
    author: "Emma Collins",
    updated: "Sep 11, 2026",
    sections: [
      {
        id: "confirm",
        title: "Confirm on the client",
        blocks: [
          { kind: "p", text: ["Create the intent on your server, then confirm it in the browser with its client secret. If the bank asks for authentication, it happens in between."] },
        ],
      },
      {
        id: "capture",
        title: "Capture later",
        blocks: [
          { kind: "p", text: ["Set ", { code: "capture_method" }, " to ", { code: "manual" }, " to hold funds and capture when the order ships. Uncaptured authorizations expire after 7 days."] },
        ],
      },
    ],
  },
  "refunds": {
    title: "Refunds",
    lede: "Refund all or part of a payment. Money returns to the original payment method in 5 to 10 business days.",
    author: "Ava Mitchell",
    updated: "Aug 18, 2026",
    sections: [
      {
        id: "partial",
        title: "Partial refunds",
        blocks: [
          { kind: "p", text: ["Pass an ", { code: "amount" }, " in the smallest currency unit. You can issue several partial refunds until the payment is fully refunded."] },
        ],
      },
      {
        id: "reasons",
        title: "Refund reasons",
        blocks: [
          { kind: "p", text: ["Set ", { code: "reason" }, " to ", { code: "duplicate" }, ", ", { code: "fraudulent" }, ", or ", { code: "requested_by_customer" }, ". Fraudulent refunds also block the card for future payments."] },
        ],
      },
    ],
  },
  "disputes": {
    title: "Disputes",
    lede: "When a customer disputes a payment with their bank, Halden opens a dispute and holds the amount.",
    author: "Ava Mitchell",
    updated: "Sep 18, 2026",
    sections: [
      {
        id: "evidence",
        title: "Submit evidence",
        blocks: [
          { kind: "p", text: ["Upload receipts, shipping confirmation, and customer messages before the due date. You can submit once, so send everything together."] },
        ],
      },
      {
        id: "outcomes",
        title: "Dispute outcomes",
        blocks: [
          { kind: "p", text: ["Banks usually decide within 60 to 75 days. A won dispute returns the held amount and the dispute fee."] },
        ],
      },
    ],
  },
  "webhooks-overview": {
    title: "Overview",
    lede: "Webhooks tell your server when something happens in your account, such as a paid order or a new refund.",
    author: "Marcus Johnson",
    updated: "Sep 2, 2026",
    sections: [
      {
        id: "register",
        title: "Register an endpoint",
        blocks: [
          { kind: "p", text: ["Add an HTTPS URL under Developers → Webhooks and choose the events it should receive. Each endpoint gets its own signing secret."] },
        ],
      },
      {
        id: "respond",
        title: "Respond quickly",
        blocks: [
          { kind: "p", text: ["Return a 2xx status within 10 seconds, then do slow work in a background job. Slow responses count as failures and are retried."] },
        ],
      },
    ],
  },
  "verify-signatures": {
    title: "Verify signatures",
    lede: "Every webhook request is signed, so you can confirm it came from Halden and wasn't changed on the way.",
    author: "Ava Mitchell",
    updated: "Sep 18, 2026",
    sections: [
      {
        id: "how",
        title: "How signing works",
        blocks: [
          { kind: "p", text: ["Each request carries a ", { code: "Halden-Signature" }, " header with a timestamp and an HMAC-SHA256 signature. The signature covers the timestamp and the raw request body, computed with your endpoint's signing secret."] },
          { kind: "code", title: "Request header", lang: "http", tokens: [[null, "Halden-Signature"], ["punctuation", ":"], [null, " "], [null, "t"], ["punctuation", "="], ["number", "1758451200"], ["punctuation", ","], [null, "v1"], ["punctuation", "="], [null, "5257a869e7ecebeda32affa62cdca3fa51cad7e77a0e56ff536d0ce8e108d8bd"]] },
        ],
      },
      {
        id: "secret",
        title: "Find your signing secret",
        blocks: [
          { kind: "p", text: ["Each endpoint has its own secret that starts with ", { code: "whsec_" }, ". You'll find it under Developers → Webhooks, in the endpoint's details."] },
          { kind: "p", text: ["Rolling a secret keeps the previous one valid for 24 hours, so events sent during a deploy still verify."] },
        ],
      },
      {
        id: "sdk",
        title: "Verify with the SDK",
        blocks: [
          { kind: "p", text: ["Pass the raw body, not parsed JSON. Parsing and serializing again changes the whitespace, and the signature no longer matches."] },
          { kind: "code", title: "app/webhooks/route.ts", lang: "ts", tokens: [["keyword", "import"], [null, " "], ["punctuation", "{"], [null, " "], [null, "verifyWebhook"], [null, " "], ["punctuation", "}"], [null, " "], ["keyword", "from"], [null, " "], ["string", "\"@halden/node\""], ["punctuation", ";"], [null, "\n\n"], ["keyword", "const"], [null, " "], [null, "secret"], [null, " "], ["punctuation", "="], [null, " "], [null, "process"], ["punctuation", "."], [null, "env"], ["punctuation", "."], [null, "HALDEN_WEBHOOK_SECRET"], ["punctuation", "!"], ["punctuation", ";"], [null, "\n\n"], ["keyword", "export"], [null, " "], ["keyword", "async"], [null, " "], ["keyword", "function"], [null, " "], ["function", "POST"], ["punctuation", "("], [null, "request"], ["punctuation", ":"], [null, " "], [null, "Request"], ["punctuation", ")"], [null, " "], ["punctuation", "{"], [null, "\n  "], ["keyword", "const"], [null, " "], [null, "body"], [null, " "], ["punctuation", "="], [null, " "], ["keyword", "await"], [null, " "], [null, "request"], ["punctuation", "."], ["function", "text"], ["punctuation", "("], ["punctuation", ")"], ["punctuation", ";"], [null, "\n  "], ["keyword", "const"], [null, " "], [null, "event"], [null, " "], ["punctuation", "="], [null, " "], ["function", "verifyWebhook"], ["punctuation", "("], [null, "body"], ["punctuation", ","], [null, " "], [null, "request"], ["punctuation", "."], [null, "headers"], ["punctuation", ","], [null, " "], [null, "secret"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n\n  "], ["keyword", "if"], [null, " "], ["punctuation", "("], [null, "event"], ["punctuation", "."], ["keyword", "type"], [null, " "], ["punctuation", "="], ["punctuation", "="], ["punctuation", "="], [null, " "], ["string", "\"order.paid\""], ["punctuation", ")"], [null, " "], ["keyword", "await"], [null, " "], ["function", "fulfil"], ["punctuation", "("], [null, "event"], ["punctuation", "."], [null, "data"], ["punctuation", "."], [null, "order"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n  "], ["keyword", "return"], [null, " "], ["keyword", "new"], [null, " "], ["function", "Response"], ["punctuation", "("], ["keyword", "null"], ["punctuation", ","], [null, " "], ["punctuation", "{"], [null, " "], [null, "status"], ["punctuation", ":"], [null, " "], ["number", "204"], [null, " "], ["punctuation", "}"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n"], ["punctuation", "}"]] },
          { kind: "note", text: ["Test locally with ", { code: "halden listen --forward-to localhost:3000/webhooks" }, ". The CLI signs each event with a temporary secret it prints on start."] },
        ],
      },
      {
        id: "manual",
        title: "Verify without the SDK",
        blocks: [
          { kind: "p", text: ["If there's no SDK for your language, verification takes four steps."] },
          { kind: "steps", items: [["Split the header on commas and read ", { code: "t" }, " and ", { code: "v1" }, "."], ["Join ", { code: "t" }, ", a period, and the raw body into one string."], ["Compute an HMAC-SHA256 of that string with your signing secret."], ["Compare the result with ", { code: "v1" }, "."]] },
        ],
      },
      {
        id: "constant-time",
        title: "Compare signatures in constant time",
        blocks: [
          { kind: "p", text: ["Use ", { code: "timingSafeEqual" }, " or your language's equivalent. A plain string comparison stops at the first byte that differs, which can reveal how much of a forged signature was right."] },
          { kind: "code", title: "verify.ts", lang: "ts", tokens: [["keyword", "import"], [null, " "], ["punctuation", "{"], [null, " "], [null, "createHmac"], ["punctuation", ","], [null, " "], [null, "timingSafeEqual"], [null, " "], ["punctuation", "}"], [null, " "], ["keyword", "from"], [null, " "], ["string", "\"node:crypto\""], ["punctuation", ";"], [null, "\n\n"], ["keyword", "const"], [null, " "], [null, "expected"], [null, " "], ["punctuation", "="], [null, " "], ["function", "createHmac"], ["punctuation", "("], ["string", "\"sha256\""], ["punctuation", ","], [null, " "], [null, "secret"], ["punctuation", ")"], ["punctuation", "."], ["function", "update"], ["punctuation", "("], ["string", "`${t}.${body}`"], ["punctuation", ")"], ["punctuation", "."], ["function", "digest"], ["punctuation", "("], ["punctuation", ")"], ["punctuation", ";"], [null, "\n"], ["keyword", "const"], [null, " "], [null, "valid"], [null, " "], ["punctuation", "="], [null, " "], ["function", "timingSafeEqual"], ["punctuation", "("], [null, "expected"], ["punctuation", ","], [null, " "], [null, "Buffer"], ["punctuation", "."], ["keyword", "from"], ["punctuation", "("], [null, "v1"], ["punctuation", ","], [null, " "], ["string", "\"hex\""], ["punctuation", ")"], ["punctuation", ")"], ["punctuation", ";"]] },
        ],
      },
      {
        id: "replay",
        title: "Reject old events",
        blocks: [
          { kind: "p", text: ["Refuse requests whose timestamp is more than 5 minutes old, so a captured request can't be replayed later. The SDKs use a 300 second tolerance; pass ", { code: "tolerance" }, " to change it."] },
        ],
      },
    ],
  },
  "retries": {
    title: "Retries and backoff",
    lede: "If your endpoint doesn't answer with a 2xx status, Halden retries with growing delays for up to 72 hours.",
    author: "Marcus Johnson",
    updated: "Sep 4, 2026",
    sections: [
      {
        id: "schedule",
        title: "Retry schedule",
        blocks: [
          { kind: "p", text: ["Each attempt carries the same event ID and a fresh signature timestamp."] },
          { kind: "steps", items: [["After 1 minute"], ["After 5 minutes"], ["After 30 minutes"], ["After 2 hours"], ["Then every 8 hours until 72 hours have passed"]] },
        ],
      },
      {
        id: "idempotent",
        title: "Make handlers idempotent",
        blocks: [
          { kind: "p", text: ["Store each event ID once you've handled it and skip duplicates. Retries and network timeouts can deliver the same event twice."] },
          { kind: "code", title: "handle-event.ts", lang: "ts", tokens: [["keyword", "if"], [null, " "], ["punctuation", "("], ["keyword", "await"], [null, " "], [null, "db"], ["punctuation", "."], [null, "events"], ["punctuation", "."], ["function", "has"], ["punctuation", "("], [null, "event"], ["punctuation", "."], [null, "id"], ["punctuation", ")"], ["punctuation", ")"], [null, " "], ["keyword", "return"], [null, " "], ["keyword", "new"], [null, " "], ["function", "Response"], ["punctuation", "("], ["keyword", "null"], ["punctuation", ","], [null, " "], ["punctuation", "{"], [null, " "], [null, "status"], ["punctuation", ":"], [null, " "], ["number", "200"], [null, " "], ["punctuation", "}"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n\n"], ["keyword", "await"], [null, " "], ["function", "handle"], ["punctuation", "("], [null, "event"], ["punctuation", ")"], ["punctuation", ";"], [null, "\n"], ["keyword", "await"], [null, " "], [null, "db"], ["punctuation", "."], [null, "events"], ["punctuation", "."], ["function", "add"], ["punctuation", "("], [null, "event"], ["punctuation", "."], [null, "id"], ["punctuation", ")"], ["punctuation", ";"]] },
        ],
      },
      {
        id: "disabled",
        title: "Disabled endpoints",
        blocks: [
          { kind: "p", text: ["An endpoint that fails every attempt for 3 days is turned off, and the account owner gets an email. Fix the endpoint, then turn it back on."] },
        ],
      },
      {
        id: "replay-missed",
        title: "Replay missed events",
        blocks: [
          { kind: "p", text: ["Open the endpoint in the dashboard, filter by failed, and choose Resend. Replays are signed with the current secret."] },
        ],
      },
    ],
  },
  "event-types": {
    title: "Event types",
    lede: "Every event has a type in the form resource.action, like order.paid or refund.created.",
    author: "Sofia Ramirez",
    updated: "Aug 12, 2026",
    sections: [
      {
        id: "order-events",
        title: "Order events",
        blocks: [
          { kind: "p", text: [{ code: "order.created" }, ", ", { code: "order.paid" }, ", ", { code: "order.fulfilled" }, ", and ", { code: "order.cancelled" }, " cover the full order lifecycle."] },
        ],
      },
      {
        id: "wildcards",
        title: "Subscribe with wildcards",
        blocks: [
          { kind: "p", text: ["Use ", { code: "order.*" }, " to receive every order event, including ones added in later versions."] },
        ],
      },
    ],
  },
  "node": {
    title: "Node.js",
    lede: "The official Node client is written in TypeScript, with full types for every resource.",
    author: "Jasmine Brooks",
    updated: "Sep 16, 2026",
    sections: [
      {
        id: "node-install",
        title: "Install",
        blocks: [
          { kind: "p", text: ["Supports Node 18 and later, Bun, and Deno."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "npm"], [null, " "], [null, "install"], [null, " @"], [null, "halden"], ["punctuation", "/"], [null, "node"]] },
        ],
      },
      {
        id: "node-retries",
        title: "Network retries",
        blocks: [
          { kind: "p", text: ["The client retries failed network calls twice with backoff. Set ", { code: "maxNetworkRetries" }, " to change it."] },
        ],
      },
    ],
  },
  "python": {
    title: "Python",
    lede: "A typed client for Python 3.9 and later, with sync and async interfaces.",
    author: "Emma Collins",
    updated: "Aug 29, 2026",
    sections: [
      {
        id: "python-install",
        title: "Install",
        blocks: [
          { kind: "p", text: ["Wheels are published for every supported Python version."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "pip"], [null, " "], [null, "install"], [null, " "], [null, "halden"]] },
        ],
      },
      {
        id: "python-async",
        title: "Async client",
        blocks: [
          { kind: "p", text: ["Import ", { code: "AsyncHalden" }, " to call the same methods with ", { code: "await" }, " inside asyncio applications."] },
        ],
      },
    ],
  },
  "go": {
    title: "Go",
    lede: "A Go module with context support on every call and typed errors you can match with errors.As.",
    author: "Marcus Johnson",
    updated: "Sep 18, 2026",
    sections: [
      {
        id: "go-install",
        title: "Install",
        blocks: [
          { kind: "p", text: ["Requires Go 1.22 or later."] },
          { kind: "code", title: "Source code", lang: "bash", tokens: [[null, "go"], [null, " "], ["keyword", "get"], [null, " "], [null, "github"], ["punctuation", "."], [null, "com"], ["punctuation", "/"], [null, "halden"], ["punctuation", "/"], [null, "halden-go"], ["punctuation", "/"], [null, "v4"]] },
        ],
      },
      {
        id: "go-errors",
        title: "Handle errors",
        blocks: [
          { kind: "p", text: ["API errors return ", { code: "*halden.Error" }, " with the HTTP status, a code like ", { code: "card_declined" }, ", and the request ID for support."] },
        ],
      },
    ],
  },
};
