// Sample data for the AI chat preview: a Postgres migration conversation, earlier chats, models and suggestions.
// The copy is written for pui; model names and marks are sample content.
import { IconActivity, IconBook, IconDatabase, IconGitBranch, IconSearch, IconStopwatch } from "@tabler/icons-react";
import { createElement } from "react";
import type { AiChatHistoryItem, AiChatMessage, ChatModel, ChatSource, ChatSuggestion, ChatTool } from "@/components/pui/blocks/ai-chat/ai-chat";
import { ClaudeMark, GeminiMark, MistralMark, OpenAIMark } from "@/components/pui/model-marks/model-marks";

export const sampleModels: ChatModel[] = [
  { id: "claude-opus-5-5", name: "Claude Opus 5.5", note: "Anthropic", mark: createElement(ClaudeMark) },
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", note: "Anthropic", mark: createElement(ClaudeMark) },
  { id: "gpt-6-1-sol", name: "GPT-6.1 Sol", note: "OpenAI", mark: createElement(OpenAIMark) },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", note: "Google", mark: createElement(GeminiMark) },
  { id: "mistral-large-4", name: "Mistral Large 4", note: "Mistral", mark: createElement(MistralMark) },
];

const docsMark = createElement(IconBook, { strokeWidth: 2, style: { color: "var(--pui-tone-sky)" } });
const repoMark = createElement(IconGitBranch, { strokeWidth: 2, style: { color: "var(--pui-foreground)" } });

export const migrationSources: ChatSource[] = [
  {
    title: "PostgreSQL 17: ALTER TABLE",
    url: "https://www.postgresql.org/docs/17/sql-altertable.html",
    domain: "postgresql.org",
    snippet: "A NOT VALID constraint is checked only for new rows. VALIDATE CONSTRAINT then scans the table without blocking writes, and SET NOT NULL can use a valid check instead of its own scan.",
    mark: docsMark,
  },
  {
    title: "PostgreSQL 17: Explicit locking",
    url: "https://www.postgresql.org/docs/17/explicit-locking.html",
    domain: "postgresql.org",
    snippet: "SHARE UPDATE EXCLUSIVE conflicts with schema changes and vacuum, but not with SELECT, INSERT, UPDATE or DELETE.",
    mark: docsMark,
  },
  {
    title: "Safe migrations playbook: NOT NULL on a large table",
    url: "https://github.com/",
    domain: "github.com",
    snippet: "Add the column, backfill in batches, add a NOT VALID check, validate it, then set NOT NULL and drop the check.",
    mark: repoMark,
  },
  {
    title: "PostgreSQL 17: Client connection defaults",
    url: "https://www.postgresql.org/docs/17/runtime-config-client.html",
    domain: "postgresql.org",
    snippet: "lock_timeout aborts any statement that waits longer than the given time to acquire a lock.",
    mark: docsMark,
  },
];

const searchIcon = createElement(IconSearch, { size: 14, strokeWidth: 1.8 });
const queryIcon = createElement(IconDatabase, { size: 14, strokeWidth: 1.8 });

export const searchTool: ChatTool = {
  id: "search",
  label: "Searching the web",
  doneLabel: "Searched the web",
  status: "done",
  summary: "4 sources",
  icon: searchIcon,
  sources: migrationSources,
};

export const queryTool: ChatTool = {
  id: "query",
  label: "Querying orders",
  doneLabel: "Queried orders",
  status: "done",
  summary: "40,213,880 rows",
  icon: queryIcon,
  input: "SELECT count(*) FROM orders;",
  output: "  count\n----------\n 40213880\n(1 row)",
};

export const MIGRATION_ANSWER = `Do it in four short steps, so no single statement holds a heavy lock for long.

1. **Add the column as nullable.** With no default, this only touches the catalog and returns at once.
2. **Backfill in batches** of about 5,000 rows, committing each batch so transactions stay short and autovacuum keeps up.
3. **Add a \`NOT VALID\` check, then validate it.** Validation scans the table under a \`SHARE UPDATE EXCLUSIVE\` lock, so reads and writes keep flowing. [1] [2]
4. **Set \`NOT NULL\`.** Postgres sees the validated check and skips the full scan, so this lock lasts milliseconds. [1] [3]

\`\`\`sql
ALTER TABLE orders ADD COLUMN region text;

ALTER TABLE orders ADD CONSTRAINT orders_region_not_null
  CHECK (region IS NOT NULL) NOT VALID;

ALTER TABLE orders VALIDATE CONSTRAINT orders_region_not_null;
ALTER TABLE orders ALTER COLUMN region SET NOT NULL;
ALTER TABLE orders DROP CONSTRAINT orders_region_not_null;
\`\`\`

Run each \`ALTER\` with a short \`lock_timeout\`, such as \`2s\`, so a statement stuck behind a long query gives up instead of queueing every write behind it. [4]`;

export const BACKFILL_QUESTION = "How long will the backfill take at 5,000 rows per batch?";

export const BACKFILL_ANSWER = `About 23 minutes. The table has 40,213,880 rows, so 5,000 rows per batch makes 8,043 batches.

- **Per batch:** about 120 ms for the update and a 50 ms pause so replicas keep up
- **Total:** 8,043 × 170 ms ≈ 1,367 s, or just under 23 minutes
- **Lag:** if replication lag passes 5 s, double the pause instead of shrinking the batch

Walk the primary key in ranges, so every batch uses the index and never rescans finished rows:

\`\`\`sql
UPDATE orders o
SET region = c.region
FROM customers c
WHERE c.id = o.customer_id
  AND o.id >= $1 AND o.id < $1 + 5000
  AND o.region IS NULL;
\`\`\``;

/** The open chat: a settled answer, then a question the preview answers once it scrolls into view. */
export const sampleMessages: AiChatMessage[] = [
  {
    id: "m1",
    role: "user",
    content: "We need a non-null `region` column on our 40M row `orders` table in Postgres 17. How do we add it without blocking writes?",
  },
  {
    id: "m2",
    role: "assistant",
    model: "claude-opus-5-5",
    status: "done",
    // Markdown, the way reasoning summaries arrive: each part opens with a bold title.
    reasoning:
      "**Avoiding a table rewrite**\n\nAdding a column with a volatile default rewrites the table, so add it bare.\n\n**Skipping the NOT NULL scan**\n\n`SET NOT NULL` normally scans every row under an `ACCESS EXCLUSIVE` lock, but Postgres 12 and later skip that scan when a validated CHECK already proves no nulls exist. So: add nullable, backfill in batches, add the check `NOT VALID`, validate it under a weaker lock, then set NOT NULL.",
    thoughtFor: 4,
    tools: [searchTool],
    sources: migrationSources,
    content: MIGRATION_ANSWER,
  },
  { id: "m3", role: "user", content: BACKFILL_QUESTION },
];

const settled = (id: string, model: string, content: string, extra: Partial<AiChatMessage> = {}): AiChatMessage => ({
  id,
  role: "assistant",
  model,
  status: "done",
  content,
  ...extra,
});

export const sampleHistory: AiChatHistoryItem[] = [
  {
    id: "partition-events",
    title: "Partition the events table",
    group: "Today",
    messages: [
      { id: "h1", role: "user", content: "Should we partition `events` by month? It's 1.2 TB and most queries hit the last 7 days." },
      settled(
        "h2",
        "claude-sonnet-5-5",
        `Yes. Range partitions by month fit that access pattern well.

- Queries on the last 7 days touch one or two partitions instead of the whole table.
- Dropping a month is a quick \`DETACH PARTITION\` instead of a long \`DELETE\`.
- Keep the partition count under a few hundred so planning stays fast.

Create next month's partition ahead of time with a scheduled job, so inserts never land in a missing range.`,
        { reasoning: "Time-ordered data, hot recent window, large table: classic monthly range partitioning.", thoughtFor: 2 },
      ),
    ],
  },
  {
    id: "slow-invoices",
    title: "Slow query on invoices",
    group: "Today",
    messages: [
      { id: "h3", role: "user", content: "This invoices query went from 40 ms to 3 s after yesterday's deploy. What should I look at first?" },
      settled(
        "h4",
        "gpt-6-1-sol",
        `Start with the plan, then the statistics.

1. Run \`EXPLAIN (ANALYZE, BUFFERS)\` and compare it with the plan from before the deploy.
2. If the row estimates are far off, run \`ANALYZE invoices\` and check again.
3. Look for a new filter or join that the existing indexes don't cover.`,
      ),
    ],
  },
  {
    id: "replica-lag",
    title: "Replica lag alerts",
    group: "Yesterday",
    messages: [
      { id: "h5", role: "user", content: "replica-eu-2 keeps alerting on lag during the nightly batch. Raise the threshold?" },
      settled(
        "h6",
        "claude-opus-5-5",
        "Not yet. Lag that tracks the nightly batch usually means the batch writes faster than the replica can replay. Throttle the batch first, then set the alert on sustained lag (5 minutes over 30 s) rather than a single spike.",
      ),
    ],
  },
  {
    id: "rotate-password",
    title: "Rotate the database password",
    group: "Yesterday",
    messages: [
      { id: "h7", role: "user", content: "How do I rotate the app's database password without downtime?" },
      settled(
        "h8",
        "mistral-large-4",
        "Use two roles. Create a second login role with the same grants, deploy the app with its credentials, then disable the old role once no connection uses it. Repeat the swap at the next rotation.",
      ),
    ],
  },
];

export const sampleSuggestions: ChatSuggestion[] = [
  { label: "Add a NOT NULL column without downtime", icon: createElement(IconDatabase, { strokeWidth: 1.8 }) },
  { label: "Estimate a backfill for 40M rows", icon: createElement(IconStopwatch, { strokeWidth: 1.8 }) },
  { label: "Check replication lag on replica-eu-2", icon: createElement(IconActivity, { strokeWidth: 1.8 }) },
];
