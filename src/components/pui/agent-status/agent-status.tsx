import "../lib/pui-foundation.css";
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { Button, IconButton } from "../button/button";
import { Spring, Ticker } from "../lib/spring";
import { useCrossfade } from "../lib/swap";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { useRunClock } from "./clock";
import { CheckIcon, PauseIcon, PlayIcon, RotateCcwIcon, SquareIcon, XIcon } from "./icons";
import { announcement, formatClock, pillName, pillView, type PillView } from "./model";
import { MORPH, SMOOTH } from "./motion";
import { Orb } from "./orb";
import { Panel, type PanelAction } from "./panel";
import type { AgentRunStatus, AgentStatusProps } from "./types";
import styles from "./agent-status.module.css";

export type * from "./types";

const ROW_H = 40;
const PANEL_W = 384;
/** Below this much room the inline actions become icon buttons and the timer steps aside for them. */
const COMPACT_BELOW = 400;
const FADE = "24px";
/** The panel content's fade-out before it leaves. */
const BODY_EXIT_MS = 120;

/**
 * A compact live status pill for a running AI agent: the agent's mark in a live ring, the current activity and an
 * elapsed timer, opening in place into the latest steps and the run's controls. The app reports the run through
 * props; every control calls back.
 */
export function AgentStatus(props: AgentStatusProps) {
  return <StatusPill {...props} />;
}

/** True once a done or stopped run has stayed that way for settleAfter ms. A new status starts over. */
function useSettled(status: AgentRunStatus, settleAfter: number | null) {
  const [settled, setSettled] = useState({ status, done: false });
  if (settled.status !== status) setSettled({ status, done: false });
  useEffect(() => {
    if ((status !== "done" && status !== "stopped") || settleAfter == null) return;
    const t = setTimeout(() => setSettled({ status, done: true }), settleAfter);
    return () => clearTimeout(t);
  }, [status, settleAfter]);
  return settled.status === status && settled.done;
}

/** The width the pill may use: its parent's content box. */
function useAvailableWidth(root: RefObject<HTMLElement | null>) {
  const [width, setWidth] = useState(Infinity);
  useLayoutEffect(() => {
    const parent = root.current?.parentElement;
    if (!parent) return;
    const measure = () => {
      const cs = getComputedStyle(parent);
      setWidth(parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    return () => ro.disconnect();
  }, [root]);
  return width;
}

interface SizeRefs {
  root: RefObject<HTMLDivElement | null>;
  surface: RefObject<HTMLDivElement | null>;
  ghost: RefObject<HTMLDivElement | null>;
  body: RefObject<HTMLDivElement | null>;
  slot: RefObject<HTMLSpanElement | null>;
}

/**
 * Springs the surface between the pill's natural width (read from a hidden measuring row, so nothing measures
 * mid-animation) and the open panel's footprint. Width between activities follows the morph spring; opening and
 * closing follow the smooth spring. The root keeps the closed width so nothing below moves.
 */
function usePillSize(refs: SizeRefs, expanded: boolean, available: number, reduced: boolean) {
  const latest = useRef({ expanded, available, reduced });
  latest.current = { expanded, available, reduced };
  const engine = useRef<{ w: Spring; h: Spring; r: Spring; ticker: Ticker; placed: boolean; expanded: boolean } | null>(null);
  if (!engine.current) {
    const w = new Spring(0, { omega: MORPH, eps: 0.3 });
    const h = new Spring(ROW_H, { omega: SMOOTH, eps: 0.3 });
    const r = new Spring(0, { omega: MORPH, eps: 0.3 });
    const ticker = new Ticker((dt) => {
      w.step(dt);
      h.step(dt);
      r.step(dt);
      draw();
      return !(w.resting && h.resting && r.resting);
    });
    engine.current = { w, h, r, ticker, placed: false, expanded };
  }

  const draw = () => {
    const { surface, root, slot } = refs;
    const e = engine.current!;
    if (!surface.current || !root.current) return;
    surface.current.style.width = `${Math.min(e.w.x, latest.current.available)}px`;
    surface.current.style.height = `${e.h.x}px`;
    root.current.style.width = `${e.r.x}px`;
    const s = slot.current;
    surface.current.style.setProperty("--fade", s && s.scrollWidth > s.clientWidth + 0.5 ? FADE : "0px");
  };

  const update = () => {
    const { ghost, body, surface } = refs;
    const e = engine.current!;
    const { expanded, available, reduced } = latest.current;
    // Wait for the parent measurement before placing a long activity label.
    if (!ghost.current || !surface.current || !Number.isFinite(available)) return;
    const closedW = Math.min(ghost.current.offsetWidth, available);
    const openW = Math.max(Math.min(PANEL_W, available), closedW);
    // The content spans the open panel, so a pill wider than 384px opens into a panel as wide.
    surface.current.style.setProperty("--panel-w", `${openW - 2}px`);
    const openH = ROW_H + (body.current?.offsetHeight ?? 0);
    const toggled = e.expanded !== expanded;
    e.expanded = expanded;
    e.w.tune({ omega: toggled || expanded ? SMOOTH : MORPH });
    e.w.target = expanded ? openW : closedW;
    e.h.target = expanded && body.current ? openH : ROW_H;
    e.r.target = closedW;
    if (!e.placed || reduced) {
      e.placed = true;
      e.w.snap();
      e.h.snap();
      e.r.snap();
      draw();
      return;
    }
    e.ticker.kick();
  };

  useLayoutEffect(update);
  // Late size changes (fonts, wrapping steps) arrive through the observer.
  const hasBody = expanded;
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => update());
    if (refs.ghost.current) ro.observe(refs.ghost.current);
    if (refs.body.current) ro.observe(refs.body.current);
    return () => ro.disconnect();
  }, [hasBody]);
  useEffect(() => () => engine.current?.ticker.stop(), []);
}

function LabelUnit({ view, phase, onExit }: { view: PillView; phase?: string; onExit?: () => void }) {
  const Icon = view.icon;
  return (
    <span
      className={styles.labelUnit}
      data-tone={view.tone}
      data-phase={phase}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && phase === "exit") onExit?.();
      }}
    >
      {Icon && <Icon className={styles.labelIcon} />}
      <span className={styles.labelText}>
        {view.text}
        {view.count && <span className={styles.count}>{view.count}</span>}
      </span>
    </span>
  );
}

type InlineAction = { key: "deny" | "approve" | "retry"; label: string; icon: ReactNode; accent: boolean; run: () => void };

function StatusPill({
  status,
  activity,
  steps = [],
  startedAt,
  endedAt,
  agent = { name: "Agent" },
  onPause,
  onResume,
  onStop,
  onApprove,
  onDeny,
  onRetry,
  onOpenRun,
  settleAfter = 4000,
  align = "center",
  expanded: controlled,
  defaultExpanded = false,
  onExpandedChange,
  maxSteps = 5,
  notice,
  className,
}: AgentStatusProps) {
  const reduced = useReducedMotion();
  const bodyId = useId();
  const root = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const focused = useRef<Element | null>(null);

  const [inner, setInner] = useState(defaultExpanded);
  const expanded = controlled ?? inner;
  const setExpanded = (next: boolean) => {
    if (controlled === undefined) setInner(next);
    onExpandedChange?.(next);
  };
  const [bodyMounted, setBodyMounted] = useState(expanded);
  if (expanded && !bodyMounted) setBodyMounted(true);

  const settled = useSettled(status, settleAfter);
  const { runMs, at } = useRunClock(status, startedAt, endedAt);
  const view = pillView(status, activity, settled, runMs);
  const available = useAvailableWidth(root);
  const compact = available < COMPACT_BELOW;
  const name = agent.name;
  const mark = agent.mark ?? <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="5" /></svg>;

  const inline: InlineAction[] = [];
  if (view.state === "needs-input") {
    if (onDeny) inline.push({ key: "deny", label: "Deny", icon: <XIcon />, accent: false, run: onDeny });
    if (onApprove) inline.push({ key: "approve", label: "Approve", icon: <CheckIcon />, accent: true, run: onApprove });
  } else if (view.state === "failed" && onRetry) inline.push({ key: "retry", label: "Retry", icon: <RotateCcwIcon />, accent: true, run: onRetry });
  // The measured pill keeps its inline actions even while the panel hides them, so the panel opens as wide.
  const hasInline = inline.length > 0;
  const showInline = !expanded && hasInline;
  const showTimer = view.timer && !(compact && showInline);
  const ghostTimer = view.timer && !(compact && hasInline);

  usePillSize({ root, surface, ghost, body, slot }, expanded && bodyMounted, available, reduced);
  // Closing, the content fades out fast and leaves; the surface springs shut on its own.
  useEffect(() => {
    if (expanded || !bodyMounted) return;
    const t = setTimeout(() => setBodyMounted(false), reduced ? 0 : BODY_EXIT_MS);
    return () => clearTimeout(t);
  }, [expanded, bodyMounted, reduced]);

  const units = useCrossfade(`${view.state}|${view.text}|${view.icon?.name ?? ""}`, view, reduced);
  const timer = useCrossfade(showTimer ? "on" : "off", showTimer, reduced);
  const actions = useCrossfade(showInline ? inline.map((a) => a.key).join() : "", showInline && inline.length > 0 ? inline : null, reduced);

  // A focused control that disappears (or starts to leave) with a state change hands focus to the pill, not the page.
  useLayoutEffect(() => {
    const el = focused.current;
    if (!el || el === pill.current) return;
    const gone = !el.isConnected ? document.activeElement === document.body || document.activeElement === null : document.activeElement === el && !!el.closest('[data-phase="exit"]');
    if (gone) pill.current?.focus({ preventScroll: true });
  });

  useEffect(() => {
    if (!expanded) return;
    const onDown = (e: PointerEvent) => {
      if (!surface.current?.contains(e.target as Node)) setExpanded(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  });

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && expanded) {
      e.preventDefault();
      setExpanded(false);
      pill.current?.focus();
    }
  };

  const live = view.state === "working" || view.state === "paused" || view.state === "needs-input" || view.state === "failed";
  let primary: PanelAction | undefined;
  let secondary: PanelAction | undefined;
  const stop = onStop && { key: "stop", label: "Stop", icon: <SquareIcon />, variant: "secondary" as const, run: onStop };
  if (view.state === "working") {
    primary = onPause && { key: "pause", label: "Pause", icon: <PauseIcon />, variant: "secondary", run: onPause };
    secondary = stop;
  } else if (view.state === "paused") {
    primary = onResume && { key: "resume", label: "Resume", icon: <PlayIcon />, variant: "primary", run: onResume };
    secondary = stop;
  } else if (view.state === "needs-input") {
    primary = onApprove && { key: "approve", label: "Approve", icon: <CheckIcon />, variant: "primary", run: onApprove };
    secondary = onDeny && { key: "deny", label: "Deny", icon: <XIcon />, variant: "secondary", run: onDeny };
  } else if (view.state === "failed") {
    primary = onRetry && { key: "retry", label: "Retry", icon: <RotateCcwIcon />, variant: "primary", run: onRetry };
  }

  const inlineButtons = (list: InlineAction[], ghostCopy: boolean) =>
    list.map((a) => {
      const shared = {
        variant: a.accent ? ("primary" as const) : ("secondary" as const),
        size: "sm" as const,
        className: a.accent ? `${styles.action} ${styles.accentButton}` : styles.action,
        tabIndex: ghostCopy ? -1 : undefined,
        onClick: ghostCopy ? undefined : () => a.run(),
      };
      return compact ? (
        <IconButton key={a.key} {...shared} className={shared.className.replace(styles.action, styles.iconAction)} aria-label={a.label}>
          {a.icon}
        </IconButton>
      ) : (
        <Button key={a.key} {...shared}>
          {a.key === "retry" && a.icon}
          {a.label}
        </Button>
      );
    });

  return (
    <div
      ref={root}
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-align={align}
      onFocusCapture={(e) => {
        focused.current = e.target;
      }}
      onKeyDown={onKeyDown}
    >
      <div ref={surface} className={styles.surface} data-expanded={expanded} data-state={view.state} style={{ "--panel-w": `${PANEL_W - 2}px` } as CSSProperties}>
        <div className={styles.row}>
          <button
            ref={pill}
            type="button"
            className={styles.head}
            aria-expanded={expanded}
            aria-controls={bodyMounted ? bodyId : undefined}
            aria-label={pillName(name, view, runMs, showTimer)}
            data-actions={showInline ? "" : undefined}
            onClick={() => setExpanded(!expanded)}
          >
            <Orb state={view.state} glyph={view.glyph} mark={mark} reduced={reduced} />
            <span ref={slot} className={styles.labelSlot}>
              {units.layers.map((u) => (
                <LabelUnit key={u.id} view={u.value} phase={u.phase} onExit={() => units.drop(u.id)} />
              ))}
            </span>
            {timer.layers
              .filter((t) => t.value)
              .map((t) => (
                <span
                  key={t.id}
                  className={styles.timer}
                  data-phase={t.phase}
                  onAnimationEnd={(e) => {
                    if (e.target === e.currentTarget && t.phase === "exit") timer.drop(t.id);
                  }}
                >
                  {formatClock(runMs)}
                </span>
              ))}
          </button>
          {actions.layers.map(
            (a) =>
              a.value && (
                <span
                  key={a.id}
                  className={styles.actions}
                  data-phase={a.phase}
                  onAnimationEnd={(e) => {
                    if (e.target === e.currentTarget && a.phase === "exit") actions.drop(a.id);
                  }}
                >
                  {inlineButtons(a.value, false)}
                </span>
              ),
          )}
        </div>
        {bodyMounted && (
            <Panel
              ref={body}
              id={bodyId}
              open={expanded}
              name={name}
              steps={steps}
              activity={activity}
              live={live}
              working={view.state === "working"}
              at={at}
              maxSteps={maxSteps}
              primary={primary}
              secondary={secondary}
              onOpenRun={onOpenRun}
              compact={compact}
            />
        )}
      </div>
      <div className={styles.ghosts} aria-hidden="true" inert>
        <div ref={ghost} className={styles.ghost}>
          <span className={styles.head} data-actions={hasInline ? "" : undefined}>
            <span className={styles.orbSpace} />
            <span className={styles.labelSlot}>
              <LabelUnit view={view} />
            </span>
            {ghostTimer && <span className={styles.timer}>{formatClock(runMs)}</span>}
          </span>
          {hasInline && <span className={styles.actions}>{inlineButtons(inline, true)}</span>}
        </div>
      </div>
      <span className={styles.srOnly} role="status">
        {announcement(name, view, activity, runMs, notice)}
      </span>
    </div>
  );
}
