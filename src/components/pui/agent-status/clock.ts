import { useEffect, useRef, useState } from "react";
import { toMs } from "./model";
import type { AgentRunStatus } from "./types";

const TICK_MS = 250;
const LIVE = new Set<AgentRunStatus>(["working", "needs-input"]);
const HELD = new Set<AgentRunStatus>(["paused", "failed"]);
const ENDED = new Set<AgentRunStatus>(["done", "stopped"]);

/**
 * Milliseconds the run has been live. It leaves out time spent paused or failed, so it never jumps on resume, and
 * stops at endedAt (or the moment the run turned done or stopped). It ticks four times a second only while live.
 * Returns the run time and the run's own current time.
 */
export function useRunClock(status: AgentRunStatus, startedAt?: number | Date, endedAt?: number | Date) {
  const start = toMs(startedAt);
  const [now, setNow] = useState(() => Date.now());
  const run = useRef({ start, held: 0, heldSince: null as number | null, endedAt: null as number | null, changedAt: 0, status });

  // Bookkeeping happens during render so the first frame of a new state already reads right.
  const r = run.current;
  if (r.start !== start) Object.assign(r, { start, held: 0, heldSince: null, endedAt: null });
  if (r.status !== status) {
    const t = Date.now();
    if (HELD.has(r.status) && r.heldSince != null && !HELD.has(status)) {
      r.held += t - r.heldSince;
      r.heldSince = null;
    }
    if (HELD.has(status) && r.heldSince == null) r.heldSince = t;
    r.endedAt = ENDED.has(status) ? t : null;
    r.changedAt = t;
    r.status = status;
  }

  useEffect(() => {
    if (!LIVE.has(status)) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), TICK_MS);
    return () => clearInterval(id);
  }, [status]);

  // The run's own "now": frozen while held or ended, so live step times freeze with the timer.
  const at = toMs(endedAt) ?? r.endedAt ?? r.heldSince ?? Math.max(now, r.changedAt);
  return { runMs: r.start == null ? 0 : Math.max(0, at - r.start - r.held), at };
}
