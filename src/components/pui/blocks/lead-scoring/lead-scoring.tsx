"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { IconButton } from "../../button/button";
import { Spring, Ticker } from "../../lib/spring";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import "../../lib/pui-foundation.css";
import { SegmentedControl, type Segment } from "../../segmented-control/segmented-control";
import { Tooltip } from "../../tooltip/tooltip";
import { RotateIcon } from "./icons";
import { leadScore, type Lead, type LeadCrm, type LeadSort } from "./model";
import { LeadRow, type PushState } from "./lead-row";
import { OMEGA } from "./motion";
import styles from "./lead-scoring.module.css";

export type { Lead, LeadCrm, LeadFactor, LeadSignal, LeadSignalKind, LeadSort } from "./model";
export { leadScore } from "./model";

export interface LeadScoringProps {
  /** Leads to show, newest first. */
  leads: Lead[];
  title?: string;
  /** Line under the title. Defaults to the lead count, or "Scoring N leads" while N leads are scoring. */
  description?: ReactNode;
  /** A 14px mark before the description, such as the scoring model's logo. */
  icon?: ReactNode;
  /** Controlled sort. Newest keeps the array order. */
  sort?: LeadSort;
  defaultSort?: LeadSort;
  onSortChange?: (sort: LeadSort) => void;
  /** The open lead's id, or null for none (controlled). */
  expandedId?: string | null;
  defaultExpandedId?: string | null;
  onExpandedIdChange?: (id: string | null) => void;
  /** CRMs a lead can be pushed to. The first is the default destination; one entry hides the picker. */
  crms?: LeadCrm[];
  /** Creates the contact and deal. The button shows Pushing until the promise settles: resolve for done, reject for the error state.
   *  Without it, or without crms, the details have no push action. */
  onPush?: (lead: Lead, crm: LeadCrm, signal: AbortSignal) => Promise<void>;
  /** Shows a rescore button. Mark the leads `scoring` while they are rescored, then pass their new scores. */
  onRescore?: () => void;
  /** Shown in place of the list when there are no leads. */
  empty?: ReactNode;
  className?: string;
}

const SORT_OPTIONS: Segment<LeadSort>[] = [
  { value: "score", label: "Score" },
  { value: "newest", label: "Newest" },
];

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

type Pushes = Record<string, Record<string, PushState>>;

export function LeadScoring({
  leads,
  title = "Inbound leads",
  description,
  icon,
  sort: sortProp,
  defaultSort = "score",
  onSortChange,
  expandedId: expandedProp,
  defaultExpandedId = null,
  onExpandedIdChange,
  crms = [],
  onPush,
  onRescore,
  empty = "No leads yet",
  className,
}: LeadScoringProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const scores = useMemo(() => new Map(leads.map((l) => [l.id, leadScore(l)])), [leads]);
  const anyScoring = leads.some((l) => l.scoring);

  const [innerSort, setInnerSort] = useState<LeadSort>(defaultSort);
  const sort = sortProp ?? innerSort;
  const setSort = (next: LeadSort) => {
    if (sortProp === undefined) setInnerSort(next);
    onSortChange?.(next);
  };
  const ordered = useMemo(
    () => (sort === "newest" ? leads : [...leads].sort((a, b) => scores.get(b.id)! - scores.get(a.id)!)),
    [leads, scores, sort],
  );

  const [innerExpanded, setInnerExpanded] = useState<string | null>(defaultExpandedId);
  const expandedId = expandedProp === undefined ? innerExpanded : expandedProp;
  const toggleExpanded = (leadId: string) => {
    const next = expandedId === leadId ? null : leadId;
    if (expandedProp === undefined) setInnerExpanded(next);
    onExpandedIdChange?.(next);
  };

  const pushable = onPush ? crms : [];
  const [picked, setCrm] = useState<string | undefined>(undefined);
  const crm = pushable.find((c) => c.id === picked) ?? pushable[0];
  const [pushes, setPushes] = useState<Pushes>({});
  const [syncedVia, setSyncedVia] = useState<Record<string, string>>({});
  const [live, setLive] = useState("");

  const root = useRef<HTMLElement>(null);
  const items = useRef(new Map<string, HTMLLIElement>());
  const rows = useRef(new Map<string, HTMLButtonElement>());
  const aborts = useRef(new Set<AbortController>());

  useEffect(() => () => aborts.current.forEach((a) => a.abort()), []);

  const pushStateOf = (lead: Lead, target: LeadCrm): PushState | undefined =>
    pushes[lead.id]?.[target.id] ?? (lead.pushedTo?.includes(target.id) ? "done" : undefined);

  const setPush = (leadId: string, target: LeadCrm, state: PushState) =>
    setPushes((p) => ({ ...p, [leadId]: { ...p[leadId], [target.id]: state } }));

  const push = (lead: Lead, target: LeadCrm) => {
    if (!onPush) return;
    setPush(lead.id, target, "pushing");
    setLive(`Pushing ${lead.name} to ${target.name}`);
    const ac = new AbortController();
    aborts.current.add(ac);
    const settle = () => aborts.current.delete(ac);
    onPush(lead, target, ac.signal).then(
      () => {
        settle();
        if (ac.signal.aborted) return;
        setPush(lead.id, target, "done");
        setSyncedVia((s) => ({ ...s, [lead.id]: target.id }));
        setLive(`${lead.name} added to ${target.name} with an open deal.`);
      },
      () => {
        settle();
        if (ac.signal.aborted) return;
        setPush(lead.id, target, "error");
        setLive(`Couldn't push ${lead.name} to ${target.name}. Retry from the row.`);
      },
    );
  };

  // Rescoring: announce when the caller has cleared every scoring flag again.
  const awaitingRescore = useRef(false);
  useEffect(() => {
    if (!awaitingRescore.current || anyScoring) return;
    awaitingRescore.current = false;
    setLive("Leads rescored.");
  }, [anyScoring]);

  const rescore = () => {
    if (!onRescore) return;
    setLive("Rescoring leads");
    awaitingRescore.current = true;
    onRescore();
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
      const s = g.springs.get(leadId) ?? new Spring(0, { omega: OMEGA, eps: 0.05 });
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

  const scoringCount = leads.filter((l) => l.scoring).length;
  const meta = description ?? (scoringCount ? `Scoring ${plural(scoringCount, "lead")}` : plural(leads.length, "lead"));

  return (
    <section ref={root} className={className ? `${styles.root} ${className}` : styles.root} aria-label={title}>
      <header className={styles.head}>
        <div className={styles.headText}>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.meta}>
            {icon && (
              <span className={styles.metaMark} aria-hidden="true">
                {icon}
              </span>
            )}
            <span className={styles.metaText}>
              <span className={styles.swap}>{meta}</span>
            </span>
          </p>
        </div>
        <div className={styles.headActions}>
          <SegmentedControl label="Sort leads" options={SORT_OPTIONS} value={sort} onValueChange={setSort} size="sm" />
          {onRescore && (
            <Tooltip content="Rescore">
              <IconButton variant="ghost" size="sm" aria-label="Rescore leads" disabled={anyScoring} onClick={rescore}>
                <RotateIcon />
              </IconButton>
            </Tooltip>
          )}
        </div>
      </header>
      {leads.length === 0 && <p className={styles.empty}>{empty}</p>}
      <ul className={styles.list} hidden={leads.length === 0}>
        {ordered.map((lead, index) => {
          const done = crms.filter((c) => pushStateOf(lead, c) === "done");
          const via = done.find((c) => c.id === syncedVia[lead.id]);
          return (
            <LeadRow
              key={lead.id}
              lead={lead}
              score={scores.get(lead.id)!}
              open={expandedId === lead.id}
              panelId={`${id}-${lead.id}`}
              onToggle={() => toggleExpanded(lead.id)}
              onRowKeyDown={(e) => onRowKeyDown(e, index)}
              crms={pushable}
              crm={crm}
              onCrmChange={(c) => setCrm(c.id)}
              push={crm && pushStateOf(lead, crm)}
              syncedTo={via ?? done[0] ?? null}
              onPush={() => crm && push(lead, crm)}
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
