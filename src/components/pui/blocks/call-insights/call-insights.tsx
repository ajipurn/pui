"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Checkbox } from "../../checkbox/checkbox";
import { useReducedMotion } from "../../lib/use-reduced-motion";
import "../../lib/pui-foundation.css";
import styles from "./call-insights.module.css";
import { callTime, ClipPlayer, useClipPlayer } from "./clip-player";
import { CopyButton } from "./copy-button";
import { MOMENT_ICON, RISK_ICON } from "./icons";
import { useInView } from "./motion";
import { SummaryStream } from "./summary-stream";
import type { CallDetails, CallMoment, CallNextStep, CallSpeaker, DealRisk, MomentType } from "./types";

export type { CallDetails, CallMoment, CallNextStep, CallSide, CallSpeaker, DealRisk, MomentType } from "./types";

const TYPE_LABEL: Record<MomentType, string> = { pricing: "Pricing", competitor: "Competitor", objection: "Objection" };
const TYPE_ORDER: MomentType[] = ["pricing", "competitor", "objection"];
const RISK_LABEL: Record<DealRisk, string> = { high: "High risk", medium: "Medium risk", low: "Low risk" };
const RISK_ORDER: DealRisk[] = ["high", "medium", "low"];

/** Tour pacing: the first clip waits this long once the card is on screen, then each clip after its selection. */
const TOUR_START_MS = 1600;
const TOUR_GAP_MS = 600;

/**
 * The deal risk the card shows when `risk` is omitted: every risk step open (two or more) is high,
 * some open is medium, none open is low.
 */
export function deriveRisk(steps: CallNextStep[], doneIds: Iterable<string>): DealRisk {
  const done = new Set(doneIds);
  const risky = steps.filter((s) => s.risk !== false);
  const open = risky.filter((s) => !done.has(s.id)).length;
  if (open === 0) return "low";
  return open === risky.length && open >= 2 ? "high" : "medium";
}

export interface CallInsightsProps {
  call: CallDetails;
  /** Everyone on the call, your team and theirs. Talk time lists your team first. */
  speakers: CallSpeaker[];
  /** Flagged moments, in any order; the rail sorts them by time. None hides the section. */
  moments: CallMoment[];
  /** The call summary. An empty string shows "No summary for this call yet." */
  summary: string;
  /** The model that wrote the summary, shown after the heading. */
  summaryModel?: string;
  /** A 14px mark before the Summary heading, such as the model's logo. */
  summaryIcon?: ReactNode;
  nextSteps: CallNextStep[];
  /** Ids of the next steps that are done (controlled). */
  doneStepIds?: readonly string[];
  /** Ids of the next steps done at first. */
  defaultDoneStepIds?: readonly string[];
  /** Called when a step is checked or unchecked, with every done id in step order and the step that changed. */
  onDoneStepIdsChange?: (ids: string[], step: CallNextStep) => void;
  /** The deal risk. Derived from the open next steps when omitted. */
  risk?: DealRisk;
  /** The selected moment's id (controlled). */
  momentId?: string;
  /** The moment selected at first. Defaults to the earliest. */
  defaultMomentId?: string;
  onMomentIdChange?: (id: string, moment: CallMoment) => void;
  /** Streams the summary in once the card is on screen, then plays each moment's clip in turn until the first interaction. */
  autoPlay?: boolean;
  /** Loads the moment's clip; resolve when it can play, reject for "Clip unavailable". Aborted when the user cancels or moves on. Without it the clip plays at once. */
  loadClip?: (moment: CallMoment, signal: AbortSignal) => Promise<void>;
  className?: string;
}

function Avatar({ speaker }: { speaker?: CallSpeaker }) {
  const initials = speaker?.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("") ?? "?";
  return (
    <span className={styles.mini} aria-hidden="true">
      {speaker?.avatar ? <img alt="" src={speaker.avatar} /> : initials}
    </span>
  );
}

/**
 * A sales call distilled into one card: talk time, key moments with playable quotes, an AI summary
 * and owned next steps that drive the deal risk.
 */
export function CallInsights({
  call,
  speakers,
  moments,
  summary,
  summaryModel,
  summaryIcon,
  nextSteps,
  doneStepIds,
  defaultDoneStepIds,
  onDoneStepIdsChange,
  risk,
  momentId,
  defaultMomentId,
  onMomentIdChange,
  autoPlay = false,
  loadClip,
  className,
}: CallInsightsProps) {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { inView, seen } = useInView(rootRef);
  const [live, setLive] = useState("");
  const [stopped, setStopped] = useState(false);
  const [innerDone, setInnerDone] = useState(defaultDoneStepIds ?? []);
  const doneIds = doneStepIds ?? innerDone;
  const done = new Set(doneIds);

  const byId = useMemo(() => new Map(speakers.map((s) => [s.id, s])), [speakers]);
  const level = risk ?? deriveRisk(nextSteps, done);
  const minutes = Math.round(call.duration / 60);

  const toggleStep = (step: CallNextStep, value: boolean) => {
    const next = nextSteps.filter((s) => (s.id === step.id ? value : done.has(s.id))).map((s) => s.id);
    if (doneStepIds === undefined) setInnerDone(next);
    const after = deriveRisk(nextSteps, next);
    const change = risk === undefined && after !== level ? ` Deal risk is now ${after}.` : "";
    setLive(`${value ? "Done" : "Reopened"}: ${step.label}.${change}`);
    onDoneStepIdsChange?.(next, step);
  };

  const stopTour = () => setStopped(true);
  const doneCount = nextSteps.filter((s) => done.has(s.id)).length;

  return (
    <section
      ref={rootRef}
      className={`${styles.root} ${className ?? ""}`}
      aria-label={`${call.company} call insights`}
      onPointerDownCapture={stopTour}
      onKeyDownCapture={stopTour}
    >
      <span className={styles.srOnly} role="status" aria-live="polite">
        {live}
      </span>

      <header className={`${styles.section} ${styles.header}`}>
        <span className={styles.logo} role="img" aria-label={call.company}>
          {call.logo ?? call.company.slice(0, 1)}
        </span>
        <div className={styles.headText}>
          <h2 className={styles.title}>{call.title}</h2>
          <p className={styles.meta}>
            <span className={styles.company}>
              {call.company}
              <span className={styles.dot} aria-hidden="true">
                ·
              </span>
            </span>
            {call.platformMark && (
              <span className={styles.platform} role="img" aria-label={call.platform}>
                {call.platformMark}
              </span>
            )}
            {call.platform && <span className={styles.platformName}>{call.platform}</span>}
            {(call.platform || call.platformMark) && (
              <span className={styles.dot} aria-hidden="true">
                ·
              </span>
            )}
            <span>{call.date}</span>
            <span className={styles.dot} aria-hidden="true">
              ·
            </span>
            <span className={styles.num}>{minutes} min</span>
          </p>
        </div>
        <div className={styles.headAside}>
          <span className={styles.risk} data-risk={level}>
            {RISK_ORDER.map((l) => {
              const Icon = RISK_ICON[l];
              return (
                <span key={l} className={styles.riskFace} data-active={l === level || undefined} aria-hidden={l !== level}>
                  <Icon />
                  <span>{RISK_LABEL[l]}</span>
                </span>
              );
            })}
          </span>
          <span className={styles.attendees} role="img" aria-label={`${speakers.length} attendees: ${speakers.map((s) => s.name).join(", ")}`}>
            {speakers.map((s) => (
              <Avatar key={s.id} speaker={s} />
            ))}
          </span>
        </div>
      </header>

      <TalkTime speakers={speakers} company={call.company} revealed={seen || reduced} />

      {moments.length > 0 && (
        <KeyMoments
          moments={moments}
          speakers={byId}
          call={call}
          momentId={momentId}
          defaultMomentId={defaultMomentId}
          loadClip={loadClip}
          onMomentIdChange={onMomentIdChange}
          touring={autoPlay && !reduced && !stopped}
          inView={inView}
          announce={setLive}
        />
      )}

      <div className={styles.section}>
        <div className={styles.sectionHead}>
          <h3 className={styles.sectionTitle}>
            {summaryIcon && (
              <span className={styles.titleMark} aria-hidden="true">
                {summaryIcon}
              </span>
            )}
            <span>Summary</span>
            {summaryModel && <span className={styles.model}>{summaryModel}</span>}
          </h3>
          {summary && (
            <div className={styles.sectionMeta}>
              <CopyButton text={summary} label="Copy summary" />
            </div>
          )}
        </div>
        <SummaryStream text={summary} label={`Summarizing ${minutes} min call`} start={seen} instant={reduced || !autoPlay} />
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHead}>
          <h3 className={styles.sectionTitle}>Next steps</h3>
          <div className={styles.sectionMeta}>
            <span className={styles.num}>
              {doneCount} of {nextSteps.length} done
            </span>
          </div>
        </div>
        <ul className={styles.steps}>
          {nextSteps.map((step) => {
            const owner = byId.get(step.ownerId);
            const ownerSr = owner ? `, owner ${owner.name}${owner.side === "external" ? `, ${call.company}` : ""}` : "";
            return (
              <li key={step.id} className={styles.step} data-done={done.has(step.id) || undefined}>
                <Checkbox className={styles.stepCheck} checked={done.has(step.id)} onCheckedChange={(v) => toggleStep(step, v)} aria-label={step.label} />
                <span className={styles.stepLabel}>{step.label}</span>
                <span className={styles.owner} title={owner?.name}>
                  <Avatar speaker={owner} />
                  <span className={styles.ownerName}>{owner?.name.split(" ")[0]}</span>
                  <span className={styles.srOnly}>{ownerSr}</span>
                </span>
                <span className={styles.due}>
                  <span className={styles.srOnly}>due </span>
                  {step.due}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** One bar split by speaker, your team first, with a legend; hovering a speaker dims the rest. */
function TalkTime({ speakers, company, revealed }: { speakers: CallSpeaker[]; company: string; revealed: boolean }) {
  const [hot, setHot] = useState<string | null>(null);
  const total = speakers.reduce((sum, s) => sum + s.talk, 0) || 1;
  const sides = (["internal", "external"] as const).map((side) => speakers.filter((s) => s.side === side));
  const rows = sides.flatMap((group, k) =>
    group.map((s, i) => {
      const series = `var(--pui-series-${k + 1})`;
      const mix = 100 - Math.round((50 * i) / Math.max(1, group.length - 1));
      return {
        speaker: s,
        share: Math.round((s.talk / total) * 100),
        color: i === 0 ? series : `color-mix(in oklab, ${series} ${mix}%, var(--pui-surface))`,
        sideBreak: k === 0 && i === group.length - 1 && sides[1].length > 0,
      };
    }),
  );
  const team = Math.round((sides[0].reduce((sum, s) => sum + s.talk, 0) / total) * 100);
  const dim = (id: string) => (hot && hot !== id ? true : undefined);

  return (
    <div className={styles.section}>
      <div className={styles.sectionHead}>
        <h3 className={`${styles.sectionTitle} ${styles.fixedTitle}`}>Talk time</h3>
        <div className={styles.sectionMeta}>
          <span className={styles.num}>Your team {team}%</span>
          <span className={styles.dot} aria-hidden="true">
            ·
          </span>
          <span className={styles.share}>
            <span className={styles.shareName}>{company}</span>
            <span className={styles.num}>{100 - team}%</span>
          </span>
        </div>
      </div>
      <div
        className={styles.bar}
        role="img"
        aria-label={rows.map((r) => `${r.speaker.name} ${r.share}%`).join(", ")}
        data-in={revealed || undefined}
        onPointerLeave={() => setHot(null)}
      >
        {rows.map((r) => (
          <span
            key={r.speaker.id}
            className={styles.segment}
            data-side-break={r.sideBreak || undefined}
            data-dim={dim(r.speaker.id)}
            style={{ flexGrow: r.share, background: r.color }}
            onPointerEnter={() => setHot(r.speaker.id)}
          />
        ))}
      </div>
      <ul className={styles.legend} onPointerLeave={() => setHot(null)}>
        {rows.map((r) => (
          <li key={r.speaker.id} className={styles.legendItem} data-dim={dim(r.speaker.id)} onPointerEnter={() => setHot(r.speaker.id)}>
            <span className={styles.swatch} aria-hidden="true" style={{ background: r.color }} />
            <span className={styles.legendName}>{r.speaker.name}</span>
            <span className={styles.legendShare}>{r.share}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface KeyMomentsProps {
  moments: CallMoment[];
  speakers: Map<string, CallSpeaker>;
  call: CallDetails;
  momentId?: string;
  defaultMomentId?: string;
  loadClip?: CallInsightsProps["loadClip"];
  onMomentIdChange?: CallInsightsProps["onMomentIdChange"];
  touring: boolean;
  inView: boolean;
  announce: (text: string) => void;
}

/** The moment rail, the quote well and the clip player, plus the tour that walks them. */
function KeyMoments({ moments, speakers, call, momentId, defaultMomentId, loadClip, onMomentIdChange, touring, inView, announce }: KeyMomentsProps) {
  const ordered = useMemo(() => [...moments].sort((a, b) => a.at - b.at), [moments]);
  const [innerId, setInnerId] = useState(defaultMomentId);
  const index = Math.max(0, ordered.findIndex((m) => m.id === (momentId ?? innerId)));
  const moment = ordered[index];
  const markerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tourTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const tourStarted = useRef(false);

  const select = (i: number) => {
    const m = ordered[i];
    if (m.id !== moment.id) {
      if (momentId === undefined) setInnerId(m.id);
      onMomentIdChange?.(m.id, m);
    }
  };

  const player = useClipPlayer({
    moment,
    speakerName: speakers.get(moment.speakerId)?.name ?? "",
    loadClip,
    announce,
    running: inView,
    // The player calls the latest render's onEnded, so these values are current.
    onEnded: () => {
      if (!touring || !inView) return;
      select((index + 1) % ordered.length);
      tourTimer.current = setTimeout(() => playerRef.current.play(), TOUR_GAP_MS);
    },
  });
  const playerRef = useRef(player);
  playerRef.current = player;

  // The tour waits while the card is off screen and ends for good at the first interaction.
  useEffect(() => {
    if (!touring || !inView) return;
    tourTimer.current = setTimeout(() => playerRef.current.play(), tourStarted.current ? TOUR_GAP_MS : TOUR_START_MS + TOUR_GAP_MS);
    tourStarted.current = true;
    return () => clearTimeout(tourTimer.current);
  }, [touring, inView]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = ordered.length - 1;
    const to: Record<string, number> = {
      ArrowRight: Math.min(last, index + 1),
      ArrowDown: Math.min(last, index + 1),
      ArrowLeft: Math.max(0, index - 1),
      ArrowUp: Math.max(0, index - 1),
      Home: 0,
      End: last,
    };
    if (!(e.key in to)) return;
    e.preventDefault();
    select(to[e.key]);
    markerRefs.current[to[e.key]]?.focus();
  };

  const types = TYPE_ORDER.filter((t) => ordered.some((m) => m.type === t));
  const fraction = (m: CallMoment) => Math.max(0, Math.min(1, m.at / call.duration));

  return (
    <div className={styles.section}>
      <div className={styles.sectionHead}>
        <h3 className={styles.sectionTitle}>Key moments</h3>
        <div className={styles.sectionMeta}>
          <span className={styles.num}>{ordered.length} flagged</span>
        </div>
      </div>
      <div className={styles.track}>
        <span className={styles.rail} aria-hidden="true" />
        <span className={styles.railFill} aria-hidden="true" style={{ transform: `scaleX(${fraction(moment)})` }} />
        <div className={styles.markers} role="radiogroup" aria-label="Key moments" onKeyDown={onKeyDown}>
          {ordered.map((m, i) => {
            const Icon = MOMENT_ICON[m.type];
            const on = i === index;
            return (
              <button
                key={m.id}
                ref={(el) => {
                  markerRefs.current[i] = el;
                }}
                type="button"
                role="radio"
                data-marker={m.id}
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                aria-label={`${TYPE_LABEL[m.type]} at ${callTime(m.at)}, ${speakers.get(m.speakerId)?.name ?? ""}`}
                className={styles.marker}
                style={{ left: `clamp(12px, ${fraction(m) * 100}%, 100% - 12px)` }}
                onClick={() => select(i)}
              >
                <Icon />
              </button>
            );
          })}
        </div>
      </div>
      <div className={styles.ticks} aria-hidden="true">
        <span className={styles.num}>{callTime(0)}</span>
        <span className={styles.types}>
          {types.map((t) => {
            const Icon = MOMENT_ICON[t];
            return (
              <span key={t} className={styles.type}>
                <Icon />
                {TYPE_LABEL[t]}
              </span>
            );
          })}
        </span>
        <span className={styles.num}>{callTime(call.duration)}</span>
      </div>

      <div className={styles.panel}>
        <div className={styles.quotes}>
          {ordered.map((m) => {
            const s = speakers.get(m.speakerId);
            const role = s?.side === "external" ? [s.title, call.company].filter(Boolean).join(", ") : s?.title;
            const Icon = MOMENT_ICON[m.type];
            const on = m.id === moment.id;
            return (
              <figure key={m.id} className={styles.quote} aria-hidden={!on} data-active={on || undefined}>
                <figcaption className={styles.quoteHead}>
                  <Avatar speaker={s} />
                  <span className={styles.quoteName}>{s?.name}</span>
                  {role && <span className={styles.quoteRole}>{role}</span>}
                  <span className={styles.quoteType}>
                    <Icon />
                    <span>{TYPE_LABEL[m.type]}</span>
                    <span className={styles.dot} aria-hidden="true">
                      ·
                    </span>
                    <span className={styles.num}>{callTime(m.at)}</span>
                  </span>
                </figcaption>
                <blockquote className={styles.quoteText}>“{m.quote}”</blockquote>
              </figure>
            );
          })}
        </div>
        <ClipPlayer player={player} moment={moment} />
      </div>
    </div>
  );
}
