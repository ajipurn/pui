import { useLayoutEffect, useRef, useState, type KeyboardEvent, type Ref } from "react";
import { Button } from "../../button/button";
import { Spring, Ticker } from "../../lib/spring";
import { TextShimmer } from "../../lib/text-shimmer";
import { ToggleGroup, ToggleGroupItem } from "../../toggle-group/toggle-group";
import { AlertIcon, CheckIcon, ChevronIcon, SignalIcon } from "./icons";
import { FIT_WORDS, bandOf, type Lead, type LeadCrm, type LeadFactor } from "./model";
import { ScoreRing } from "./score-ring";
import { OMEGA } from "./motion";
import styles from "./lead-scoring.module.css";

export type PushState = "pushing" | "done" | "error";

const BAR_STAGGER_MS = 30;

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

function rowLabel(lead: Lead, score: number) {
  const who = `${lead.name}, ${lead.title} at ${lead.company}`;
  return lead.scoring ? `${who}, scoring` : `${who}, score ${score}, ${FIT_WORDS[bandOf(score)]}. ${lead.reason}`;
}

/** Breakdown bars that grow one after another, and fall back to empty while the lead is rescored. */
function Factors({ factors, score, scoring, reduced }: { factors: LeadFactor[]; score: number; scoring: boolean; reduced: boolean }) {
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const anim = useRef<{ springs: Spring[]; starts: number[]; ticker: Ticker } | null>(null);

  useLayoutEffect(() => {
    const targets = factors.map((f) => (scoring ? 0 : f.value / 100));
    const write = (i: number, x: number) => {
      const el = fills.current[i];
      if (el) el.style.transform = `scaleX(${+x.toFixed(6)})`;
    };
    if (!anim.current) {
      const springs = factors.map(() => new Spring(0, { omega: OMEGA, eps: 0.0005 }));
      const starts: number[] = [];
      const ticker = new Ticker((dt) => {
        const now = performance.now();
        let moving = false;
        springs.forEach((s, i) => {
          if (now >= starts[i]) s.step(dt);
          write(i, s.x);
          if (!s.resting || now < starts[i]) moving = true;
        });
        return moving;
      });
      anim.current = { springs, starts, ticker };
    }
    const { springs, starts, ticker } = anim.current;
    const now = performance.now();
    springs.forEach((s, i) => {
      s.target = targets[i] ?? 0;
      starts[i] = now + BAR_STAGGER_MS * (i + 1);
      if (reduced) s.snap();
      write(i, s.x);
    });
    if (reduced) ticker.stop();
    else ticker.kick();
  }, [factors, scoring, reduced]);

  useLayoutEffect(() => () => anim.current?.ticker.stop(), []);

  return (
    <ul className={styles.factors} aria-label={`Score breakdown, ${score} of 100`}>
      {factors.map((f, i) => (
        <li key={f.id} className={styles.factor}>
          <span className={styles.factorLabel}>{f.label}</span>
          <span className={styles.bar} aria-hidden="true">
            <span
              ref={(el) => {
                fills.current[i] = el;
              }}
              className={styles.barFill}
              data-band={bandOf(f.value)}
              style={{ transform: "scaleX(0)" }}
            />
          </span>
          <span className={styles.factorValue}>{scoring ? "" : f.value}</span>
        </li>
      ))}
    </ul>
  );
}

/** The destination picker: one CRM at a time, by logo. */
function CrmPicker({ crms, value, onChange }: { crms: LeadCrm[]; value: LeadCrm; onChange: (crm: LeadCrm) => void }) {
  return (
    <ToggleGroup label="Destination" size="sm" value={value.id} onValueChange={(id) => onChange(crms.find((c) => c.id === id) ?? value)}>
      {crms.map((c) => (
        <ToggleGroupItem key={c.id} value={c.id} label={c.name}>
          {c.logo ?? c.name.charAt(0)}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

type FooterProps = Pick<LeadRowProps, "lead" | "crms" | "onCrmChange" | "push" | "onPush"> & { crm: LeadCrm };

function Footer({ lead, crms, crm, onCrmChange, push, onPush }: FooterProps) {
  const name = crm.name;
  const status =
    push === "done" ? (
      <span key={`done-${crm.id}`} className={cx(styles.swap, styles.statusDone)}>
        <CheckIcon />
        Contact and deal created in {name}
      </span>
    ) : push === "error" ? (
      <span key={`error-${crm.id}`} className={cx(styles.swap, styles.statusError)}>
        <AlertIcon />
        Couldn&rsquo;t push to {name}
      </span>
    ) : (
      <span key={push === "pushing" ? `pushing-${crm.id}` : "idle"} className={styles.swap}>
        {push === "pushing" ? `Creating contact and deal in ${name}` : "Creates a contact and an open deal"}
      </span>
    );
  const label =
    push === "done" ? (
      <>
        <CheckIcon />
        In {name}
      </>
    ) : push === "pushing" ? (
      "Pushing"
    ) : push === "error" ? (
      "Retry"
    ) : (
      `Push to ${name}`
    );
  const settled = push === "done" || push === "pushing";
  return (
    <div className={styles.footer}>
      <p className={styles.status}>{status}</p>
      <div className={styles.actions}>
        {crms.length > 1 && <CrmPicker crms={crms} value={crm} onChange={onCrmChange} />}
        <Button
          variant={push === "done" ? "secondary" : "primary"}
          size="sm"
          loading={push === "pushing"}
          disabled={lead.scoring}
          aria-disabled={settled || undefined}
          onClick={() => {
            if (!settled) onPush();
          }}
        >
          {label}
        </Button>
      </div>
    </div>
  );
}

interface LeadRowProps {
  lead: Lead;
  score: number;
  open: boolean;
  panelId: string;
  onToggle: () => void;
  onRowKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
  /** The CRMs a lead can go to; none hides the push footer. */
  crms: LeadCrm[];
  crm: LeadCrm | undefined;
  onCrmChange: (crm: LeadCrm) => void;
  push: PushState | undefined;
  syncedTo: LeadCrm | null;
  onPush: () => void;
  reduced: boolean;
  itemRef: Ref<HTMLLIElement>;
  rowRef: Ref<HTMLButtonElement>;
}

/** One lead: the row button, and below it the details panel whose height springs open and shut. */
export function LeadRow(props: LeadRowProps) {
  const { lead, score, open, panelId, onToggle, onRowKeyDown, syncedTo, reduced, itemRef, rowRef } = props;
  const band = bandOf(score);
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);

  const panel = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const height = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  /** The open state last laid out: only a change springs; a first render (or a StrictMode re-run) settles. */
  const laidOut = useRef<boolean | null>(null);

  useLayoutEffect(() => {
    const changed = laidOut.current !== null && laidOut.current !== open;
    laidOut.current = open;
    const el = panel.current;
    if (!el || !inner.current) return;
    if (!height.current) {
      const spring = new Spring(0, { omega: OMEGA, eps: 0.05 });
      const ticker = new Ticker((dt) => {
        spring.step(dt);
        const p = panel.current;
        if (!spring.resting) {
          if (p) p.style.height = `${spring.x}px`;
          return true;
        }
        if (spring.target === 0) setMounted(false);
        else if (p) p.style.height = "auto";
        return false;
      });
      height.current = { spring, ticker };
    }
    const { spring, ticker } = height.current;
    const to = open ? inner.current.offsetHeight : 0;
    const settle = () => {
      spring.snap(to);
      ticker.stop();
      if (to === 0) setMounted(false);
      else el.style.height = "auto";
    };
    if (!changed || reduced) {
      settle();
      return;
    }
    // At rest the panel either just mounted (opening from 0) or sits fully open (closing from its height).
    if (spring.resting) spring.snap(open ? 0 : el.getBoundingClientRect().height);
    spring.target = to;
    el.style.height = `${spring.x}px`;
    ticker.kick();
  }, [open, reduced]);

  useLayoutEffect(() => () => height.current?.ticker.stop(), []);

  return (
    <li ref={itemRef} className={styles.item} data-expanded={open || undefined}>
      <button
        ref={rowRef}
        type="button"
        className={styles.row}
        data-row=""
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={rowLabel(lead, score)}
        onClick={onToggle}
        onKeyDown={onRowKeyDown}
      >
        <span className={styles.mark}>{lead.mark ?? <span className={styles.monogram}>{lead.company.trim().charAt(0).toUpperCase()}</span>}</span>
        <span className={styles.text}>
          <span className={styles.line}>
            <span className={styles.name}>{lead.name}</span>
            <span className={styles.role}>
              <span className={styles.jobTitle}>{lead.title}, </span>
              {lead.company}
            </span>
            <span className={styles.when}>
              {syncedTo ? (
                <span key="synced" className={cx(styles.swap, styles.synced)}>
                  {syncedTo.logo && <span className={styles.syncedLogo}>{syncedTo.logo}</span>}
                  Synced
                </span>
              ) : (
                <span key="received" className={styles.swap}>
                  {lead.received}
                </span>
              )}
            </span>
          </span>
          <span className={styles.reason}>
            <span key={lead.scoring ? "scoring" : "reason"} className={styles.swap}>
              {lead.scoring ? <TextShimmer display="inline" pause={0} delay={150} reducedTone="muted">Scoring fit and intent</TextShimmer> : lead.reason}
            </span>
          </span>
        </span>
        <ScoreRing value={score} band={band} scoring={!!lead.scoring} reduced={reduced} />
        <ChevronIcon className={styles.chevron} />
      </button>
      {mounted && (
        <div ref={panel} id={panelId} role="region" aria-label={`${lead.name} score details`} className={styles.panel} data-open={open || undefined}>
          <div ref={inner} className={styles.panelInner}>
            {!!lead.signals?.length && (
              <ul className={styles.signals} aria-label="Signals">
                {lead.signals.map((s, i) => (
                  <li key={i} className={styles.chip}>
                    <SignalIcon kind={s.kind} />
                    {s.label}
                  </li>
                ))}
              </ul>
            )}
            {!!lead.breakdown?.length && <Factors factors={lead.breakdown} score={score} scoring={!!lead.scoring} reduced={reduced} />}
            {props.crm && <Footer {...props} crm={props.crm} />}
          </div>
        </div>
      )}
    </li>
  );
}
