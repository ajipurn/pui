import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Button } from "./button";
import { ClaudeMark, RotateIcon } from "./icons";
import {
  CRM_NAMES,
  MODEL,
  leadScore,
  leadScoringSamples,
  type Lead,
  type LeadCrmId,
  type LeadSort,
} from "./lead-data";
import { LeadRow, type PushState } from "./lead-row";
import { Spring, Ticker, useReducedMotion } from "./motion";
import { SegmentedControl } from "./segmented-control";
import { useTooltip } from "./tooltip";
import styles from "./lead-scoring.module.css";

export type { Lead, LeadCompanyMarkId, LeadCrmId, LeadFactor, LeadSignal, LeadSignalKind, LeadSort } from "./lead-data";
export { leadScoringSamples } from "./lead-data";

export interface LeadScoringProps {
  /** Leads to show, newest first. */
  leads?: Lead[];
  title?: string;
  /** Line under the title. Defaults to the scoring model and the lead count. */
  description?: ReactNode;
  /** Controlled sort. Newest keeps the array order. */
  sort?: LeadSort;
  defaultSort?: LeadSort;
  onSortChange?: (sort: LeadSort) => void;
  /** CRMs a lead can be pushed to. The first is the default destination; one entry hides the picker. */
  crms?: LeadCrmId[];
  /** Creates the contact and deal. Resolve for done, reject for the error state. Without it pushes are simulated. */
  onPush?: (lead: Lead, crm: LeadCrmId, signal: AbortSignal) => Promise<void>;
  /** Shows a rescore button. */
  onRescore?: () => void;
  /** Plays the intro once when the card scrolls into view. Defaults to true for sample data. */
  autoPlay?: boolean;
  defaultExpandedId?: string | null;
  className?: string;
}

const SORT_OPTIONS = [
  { value: "score", label: "Score" },
  { value: "newest", label: "Newest" },
] as const;

const DEFAULT_CRMS: LeadCrmId[] = ["hubspot", "salesforce"];

/** Simulated scoring and the intro, in ms. Measured against the docs preview. */
const TIMING = {
  introLand: 642,
  rescoreLand: 700,
  landStagger: 34,
  rescoreAnnounce: 680,
  introSort: 930,
  introOpen: 800,
  introPush: 1100,
  simulatedPush: 900,
};

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

type Pushes = Record<string, Partial<Record<LeadCrmId, PushState>>>;

export function LeadScoring({
  leads: leadsProp,
  title = "Inbound leads",
  description,
  sort: sortProp,
  defaultSort,
  onSortChange,
  crms = DEFAULT_CRMS,
  onPush,
  onRescore,
  autoPlay: autoPlayProp,
  defaultExpandedId = null,
  className,
}: LeadScoringProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const sample = leadsProp === undefined;
  const source = leadsProp ?? leadScoringSamples;
  const autoPlay = autoPlayProp ?? sample;

  // Leads this card is scoring itself: the intro and the sample rescore.
  const [simScoring, setSimScoring] = useState<ReadonlySet<string>>(() => new Set(autoPlay ? source.map((l) => l.id) : []));
  const leads = useMemo(() => source.map((l) => (simScoring.has(l.id) && !l.scoring ? { ...l, scoring: true } : l)), [source, simScoring]);
  const scores = useMemo(() => new Map(leads.map((l) => [l.id, leadScore(l)])), [leads]);
  const anyScoring = leads.some((l) => l.scoring);

  const [innerSort, setInnerSort] = useState<LeadSort>(defaultSort ?? (autoPlay ? "newest" : "score"));
  const sort = sortProp ?? innerSort;
  const setSort = (next: LeadSort) => {
    if (sortProp === undefined) setInnerSort(next);
    onSortChange?.(next);
  };
  const ordered = useMemo(
    () => (sort === "newest" ? leads : [...leads].sort((a, b) => scores.get(b.id)! - scores.get(a.id)!)),
    [leads, scores, sort],
  );

  const [expandedId, setExpandedId] = useState<string | null>(defaultExpandedId);
  const [picked, setCrm] = useState<LeadCrmId>(crms[0]);
  const crm = crms.includes(picked) ? picked : crms[0];
  const [pushes, setPushes] = useState<Pushes>({});
  const [syncedVia, setSyncedVia] = useState<Record<string, LeadCrmId>>({});
  const [live, setLive] = useState("");

  const root = useRef<HTMLElement>(null);
  const items = useRef(new Map<string, HTMLLIElement>());
  const rows = useRef(new Map<string, HTMLButtonElement>());
  const timers = useRef(new Set<number>());
  const aborts = useRef(new Set<AbortController>());
  const touched = useRef(false);
  const latest = useRef({ ordered, scores, crm });
  latest.current = { ordered, scores, crm };

  const later = (ms: number, fn: () => void) => {
    const t = window.setTimeout(() => {
      timers.current.delete(t);
      fn();
    }, ms);
    timers.current.add(t);
  };

  useEffect(
    () => () => {
      for (const t of timers.current) clearTimeout(t);
      for (const a of aborts.current) a.abort();
    },
    [],
  );

  const pushStateOf = (lead: Lead, target: LeadCrmId): PushState | undefined =>
    pushes[lead.id]?.[target] ?? (lead.pushedTo?.includes(target) ? "done" : undefined);

  const setPush = (leadId: string, target: LeadCrmId, state: PushState) =>
    setPushes((p) => ({ ...p, [leadId]: { ...p[leadId], [target]: state } }));

  const push = (lead: Lead, target: LeadCrmId) => {
    const name = CRM_NAMES[target];
    setPush(lead.id, target, "pushing");
    setLive(`Pushing ${lead.name} to ${name}`);
    const done = () => {
      setPush(lead.id, target, "done");
      setSyncedVia((s) => ({ ...s, [lead.id]: target }));
      setLive(`${lead.name} added to ${name} with an open deal.${onPush ? "" : " Simulated, nothing was sent."}`);
    };
    const fail = () => {
      setPush(lead.id, target, "error");
      setLive(`Couldn't push ${lead.name} to ${name}. Retry from the row.`);
    };
    if (!onPush) return later(TIMING.simulatedPush, done);
    const ac = new AbortController();
    aborts.current.add(ac);
    onPush(lead, target, ac.signal).then(
      () => !ac.signal.aborted && done(),
      () => !ac.signal.aborted && fail(),
    );
  };

  /** Lands the given self-scored leads one after another, in the order they are shown. */
  const land = (first: number, ids: ReadonlySet<string>) => {
    const queue = latest.current.ordered.filter((l) => ids.has(l.id)).map((l) => l.id);
    queue.forEach((leadId, i) =>
      later(first + TIMING.landStagger * i, () =>
        setSimScoring((s) => {
          const next = new Set(s);
          next.delete(leadId);
          return next;
        }),
      ),
    );
    return first + TIMING.landStagger * Math.max(0, queue.length - 1);
  };

  // The intro: scores land, the list sorts by score, the top lead opens and goes to the first CRM.
  useEffect(() => {
    const el = root.current;
    if (!autoPlay || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        let t = land(TIMING.introLand, simScoring);
        const step = (ms: number, fn: () => void) => {
          t += ms;
          later(t, () => !touched.current && fn());
        };
        const top = () => [...source].sort((a, b) => latest.current.scores.get(b.id)! - latest.current.scores.get(a.id)!)[0];
        step(TIMING.introSort, () => setSort("score"));
        step(TIMING.introOpen, () => setExpandedId(top()?.id ?? null));
        step(TIMING.introPush, () => {
          const lead = top();
          if (lead) push(lead, crms[0]);
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
    // The intro plays once, for the leads and settings the card mounted with.
  }, []);

  // External rescoring: announce when the caller has cleared every scoring flag again.
  const awaitingRescore = useRef(false);
  useEffect(() => {
    if (!awaitingRescore.current || anyScoring || simScoring.size) return;
    awaitingRescore.current = false;
    setLive("Leads rescored.");
  }, [anyScoring, simScoring]);

  const rescore = () => {
    touched.current = true;
    setLive("Rescoring leads");
    if (onRescore) {
      awaitingRescore.current = true;
      onRescore();
      return;
    }
    const all = new Set(source.map((l) => l.id));
    setSimScoring(all);
    const last = land(TIMING.rescoreLand, all);
    later(last + TIMING.rescoreAnnounce, () => setLive("Leads rescored. Simulated with sample data."));
  };

  // Pause the scoring spinners while the card is off screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => el.toggleAttribute("data-offscreen", !entry?.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Re-sorting glides each row from where it was to its new place; heights are read now, so an open
  // panel mid-spring is accounted for. A glide already running continues from where it is.
  const order = ordered.map((l) => l.id);
  const orderKey = order.join("|");
  const glide = useRef<{ prev: string[]; springs: Map<string, Spring>; ticker: Ticker } | null>(null);
  if (!glide.current) {
    const springs = new Map<string, Spring>();
    const ticker = new Ticker((dt) => {
      let moving = false;
      for (const [leadId, s] of springs) {
        s.step(dt);
        const el = items.current.get(leadId);
        if (el) el.style.transform = s.resting ? "" : `translateY(${s.x}px)`;
        if (!s.resting) moving = true;
      }
      return moving;
    });
    glide.current = { prev: order, springs, ticker };
  }
  useLayoutEffect(() => {
    const g = glide.current!;
    const prev = g.prev;
    g.prev = order;
    if (prev.join("|") === orderKey || reduced) return;
    const heights = new Map(order.map((leadId) => [leadId, items.current.get(leadId)?.offsetHeight ?? 0]));
    const tops = (ids: string[]) => {
      let y = 0;
      return new Map(ids.map((leadId) => {
        const top = y;
        y += heights.get(leadId) ?? 0;
        return [leadId, top];
      }));
    };
    const before = tops(prev.filter((leadId) => heights.has(leadId)));
    const after = tops(order);
    for (const leadId of order) {
      const from = before.get(leadId);
      if (from === undefined) continue;
      const s = g.springs.get(leadId) ?? new Spring(0, 0.05);
      g.springs.set(leadId, s);
      s.snap(from - after.get(leadId)! + (s.resting ? 0 : s.x));
      s.target = 0;
      const el = items.current.get(leadId);
      if (el && !s.resting) el.style.transform = `translateY(${s.x}px)`;
    }
    g.ticker.kick();
  }, [orderKey, reduced]);
  useLayoutEffect(() => () => glide.current?.ticker.stop(), []);

  const onRowKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = order.length - 1;
    const next =
      e.key === "ArrowDown" ? Math.min(last, index + 1) : e.key === "ArrowUp" ? Math.max(0, index - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    rows.current.get(order[next])?.focus();
  };

  const rescoreTip = useTooltip<HTMLButtonElement>("Rescore");
  const meta = description ?? (anyScoring ? `Scoring ${plural(leads.length, "lead")} with ${MODEL}` : `${leads.length} new today, scored by ${MODEL}`);

  return (
    <section
      ref={root}
      className={className ? `${styles.root} ${className}` : styles.root}
      aria-label={title}
      onPointerDownCapture={() => (touched.current = true)}
      onKeyDownCapture={() => (touched.current = true)}
    >
      <header className={styles.head}>
        <div className={styles.headText}>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.meta}>
            {description === undefined && <ClaudeMark className={styles.metaMark} />}
            <span className={styles.metaText}>
              <span className={styles.swap}>{meta}</span>
            </span>
          </p>
        </div>
        <div className={styles.headActions}>
          <SegmentedControl label="Sort leads" options={SORT_OPTIONS} value={sort} onValueChange={setSort} reduced={reduced} />
          {(onRescore || sample) && (
            <>
              <Button
                {...rescoreTip.trigger}
                variant="ghost"
                className={styles.iconButton}
                label={<RotateIcon />}
                labelKey="rescore"
                reduced={reduced}
                aria-label="Rescore leads"
                disabled={anyScoring}
                onClick={rescore}
              />
              {rescoreTip.tooltip}
            </>
          )}
        </div>
      </header>
      <ul className={styles.list}>
        {ordered.map((lead, index) => {
          const done = crms.filter((c) => pushStateOf(lead, c) === "done");
          const via = syncedVia[lead.id];
          return (
            <LeadRow
              key={lead.id}
              lead={lead}
              score={scores.get(lead.id)!}
              open={expandedId === lead.id}
              panelId={`${id}-${lead.id}`}
              onToggle={() => setExpandedId((cur) => (cur === lead.id ? null : lead.id))}
              onRowKeyDown={(e) => onRowKeyDown(e, index)}
              crms={crms}
              crm={crm}
              onCrmChange={setCrm}
              push={pushStateOf(lead, crm)}
              syncedTo={via && done.includes(via) ? via : (done[0] ?? null)}
              onPush={() => push(lead, crm)}
              reduced={reduced}
              itemRef={(el) => {
                if (el) items.current.set(lead.id, el);
                else items.current.delete(lead.id);
              }}
              rowRef={(el) => {
                if (el) rows.current.set(lead.id, el);
                else rows.current.delete(lead.id);
              }}
            />
          );
        })}
      </ul>
      <p className={styles.srOnly} aria-live="polite">
        {live}
      </p>
    </section>
  );
}
