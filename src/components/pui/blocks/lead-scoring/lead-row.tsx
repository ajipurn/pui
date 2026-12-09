import { useLayoutEffect, useRef, useState, type KeyboardEvent, type Ref } from "react";
import { Button } from "./button";
import { AlertIcon, CheckIcon, ChevronIcon, CompanyMark, CrmLogo, SignalIcon } from "./icons";
import { CRM_NAMES, FIT_WORDS, bandOf, type Lead, type LeadCrmId, type LeadFactor } from "./lead-data";
import { Spring, Ticker } from "./motion";
import { ScoreRing } from "./score-ring";
import { TextShimmer } from "./text-shimmer";
import { useTooltip } from "./tooltip";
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
      const springs = factors.map(() => new Spring(0, 0.0005));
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

function PickerOption({ crm, checked, onSelect, onKeyDown }: { crm: LeadCrmId; checked: boolean; onSelect: () => void; onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void }) {
  const { trigger, tooltip } = useTooltip<HTMLButtonElement>(CRM_NAMES[crm]);
  return (
    <>
      <button
        {...trigger}
        type="button"
        role="radio"
        aria-checked={checked}
        aria-label={CRM_NAMES[crm]}
        tabIndex={checked ? 0 : -1}
        data-crm={crm}
        className={styles.pickerOption}
        onClick={onSelect}
        onKeyDown={onKeyDown}
      >
        <CrmLogo crm={crm} size={16} />
      </button>
      {tooltip}
    </>
  );
}

/** The destination picker: a radio group with roving focus; arrows switch and wrap. */
function CrmPicker({ crms, value, onChange }: { crms: LeadCrmId[]; value: LeadCrmId; onChange: (crm: LeadCrmId) => void }) {
  const group = useRef<HTMLDivElement>(null);
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (crms.indexOf(value) + step + crms.length) % crms.length;
    onChange(crms[next]);
    group.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
  };
  return (
    <div ref={group} className={styles.picker} role="radiogroup" aria-label="Destination">
      {crms.map((c) => (
        <PickerOption key={c} crm={c} checked={c === value} onSelect={() => onChange(c)} onKeyDown={onKeyDown} />
      ))}
    </div>
  );
}

function Footer({ lead, crms, crm, onCrmChange, push, onPush, reduced }: Pick<LeadRowProps, "lead" | "crms" | "crm" | "onCrmChange" | "push" | "onPush" | "reduced">) {
  const name = CRM_NAMES[crm];
  const status =
    push === "done" ? (
      <span key={`done-${crm}`} className={cx(styles.swap, styles.statusDone)}>
        <CheckIcon />
        Contact and deal created in {name}
      </span>
    ) : push === "error" ? (
      <span key={`error-${crm}`} className={cx(styles.swap, styles.statusError)}>
        <AlertIcon />
        Couldn&rsquo;t push to {name}
      </span>
    ) : (
      <span key={push === "pushing" ? `pushing-${crm}` : "idle"} className={styles.swap}>
        {push === "pushing" ? `Creating contact and deal in ${name}` : "Creates a contact and an open deal"}
      </span>
    );
  const [labelKey, label] =
    push === "done"
      ? [`in-${crm}`, <><CheckIcon />In {name}</>]
      : push === "pushing"
        ? ["pushing", "Pushing"]
        : push === "error"
          ? ["retry", "Retry"]
          : [`push-${crm}`, `Push to ${name}`];
  const settled = push === "done" || push === "pushing";
  return (
    <div className={styles.footer}>
      <p className={styles.status}>{status}</p>
      <div className={styles.actions}>
        {crms.length > 1 && <CrmPicker crms={crms} value={crm} onChange={onCrmChange} />}
        <Button
          variant={push === "done" ? "secondary" : "primary"}
          label={label}
          labelKey={labelKey}
          loading={push === "pushing"}
          reduced={reduced}
          disabled={lead.scoring}
          aria-disabled={settled || undefined}
          onClick={() => {
            if (!settled) onPush();
          }}
        />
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
  crms: LeadCrmId[];
  crm: LeadCrmId;
  onCrmChange: (crm: LeadCrmId) => void;
  push: PushState | undefined;
  syncedTo: LeadCrmId | null;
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
      const spring = new Spring(0, 0.05);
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
        <span className={styles.mark}>
          <CompanyMark mark={lead.mark} company={lead.company} monogramClass={styles.monogram} />
        </span>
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
                  <CrmLogo crm={syncedTo} size={14} />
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
              {lead.scoring ? <TextShimmer>Scoring fit and intent</TextShimmer> : lead.reason}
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
            <Footer {...props} />
          </div>
        </div>
      )}
    </li>
  );
}
