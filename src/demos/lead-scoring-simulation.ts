// Gallery-only stand-in for an app's lead scoring: it plays the docs preview's intro (scores land, the queue sorts,
// the top lead opens and lands in the first CRM) and fakes the latency of pushes and rescores, all through the block's props.
import { useEffect, useMemo, useRef, useState } from "react";
import { leadScore, type Lead, type LeadCrm, type LeadScoringProps, type LeadSort } from "@/components/pui/blocks/lead-scoring/lead-scoring";

/** In ms, measured against the docs preview. */
const TIMING = {
  introLand: 642,
  rescoreLand: 700,
  landStagger: 34,
  introSort: 930,
  introOpen: 800,
  introPush: 1100,
  push: 900,
};

const byScore = (leads: Lead[]) => [...leads].sort((a, b) => leadScore(b) - leadScore(a));

/**
 * Drives LeadScoring's props over time. Spread `props` on the block and `wrapper` on the element around it:
 * the intro starts once the wrapper is on screen and its remaining steps stop at the first interaction.
 */
export function useLeadScoringSimulation(source: Lead[], crms: LeadCrm[], model: string) {
  const [scoring, setScoring] = useState<ReadonlySet<string>>(() => new Set(source.map((l) => l.id)));
  const [sort, setSort] = useState<LeadSort>("newest");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [synced, setSynced] = useState<Record<string, string[]>>({});
  const ref = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const timers = useRef(new Set<number>());
  const sortRef = useRef(sort);
  sortRef.current = sort;

  const later = (ms: number, fn: () => void) => {
    const t = window.setTimeout(() => {
      timers.current.delete(t);
      fn();
    }, ms);
    timers.current.add(t);
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const leads = useMemo(
    () => source.map((l) => ({ ...l, scoring: scoring.has(l.id) || undefined, pushedTo: [...(l.pushedTo ?? []), ...(synced[l.id] ?? [])] })),
    [source, scoring, synced],
  );

  /** Clears the scoring flags one after another, in the order the leads are shown. Returns when the last one lands. */
  const land = (first: number) => {
    const shown = sortRef.current === "newest" ? source : byScore(source);
    shown.forEach((lead, i) =>
      later(first + TIMING.landStagger * i, () =>
        setScoring((s) => {
          const next = new Set(s);
          next.delete(lead.id);
          return next;
        }),
      ),
    );
    return first + TIMING.landStagger * Math.max(0, shown.length - 1);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        let t = land(TIMING.introLand);
        const step = (ms: number, fn: () => void) => {
          t += ms;
          later(t, () => !touched.current && fn());
        };
        const top = byScore(source)[0];
        step(TIMING.introSort, () => setSort("score"));
        step(TIMING.introOpen, () => setExpandedId(top?.id ?? null));
        step(TIMING.introPush, () => top && crms[0] && setSynced((s) => ({ ...s, [top.id]: [crms[0].id] })));
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
    // The intro plays once, for the leads the demo mounted with.
  }, []);

  const onPush: LeadScoringProps["onPush"] = (lead, crm, signal) =>
    new Promise<void>((resolve, reject) => {
      const t = window.setTimeout(() => {
        setSynced((s) => ({ ...s, [lead.id]: [...(s[lead.id] ?? []), crm.id] }));
        resolve();
      }, TIMING.push);
      signal.addEventListener("abort", () => {
        clearTimeout(t);
        reject(signal.reason);
      });
    });

  const onRescore = () => {
    setScoring(new Set(source.map((l) => l.id)));
    land(TIMING.rescoreLand);
  };

  const count = `${source.length} lead${source.length === 1 ? "" : "s"}`;
  const props = {
    leads,
    crms,
    description: scoring.size ? `Scoring ${count} with ${model}` : `${source.length} new today, scored by ${model}`,
    sort,
    onSortChange: setSort,
    expandedId,
    onExpandedIdChange: setExpandedId,
    onPush,
    onRescore,
  } satisfies Partial<LeadScoringProps>;
  const wrapper = {
    ref,
    onPointerDownCapture: () => void (touched.current = true),
    onKeyDownCapture: () => void (touched.current = true),
  };
  return { props, wrapper };
}
