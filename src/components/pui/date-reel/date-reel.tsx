import { isComposing, isRTL, isTypeaheadKey } from "@ui-sdk/core";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "../lib/use-reduced-motion";
import { ReelEngine } from "./engine";
import {
  DEFAULT_LABELS,
  addDays,
  buildReels,
  dateOf,
  detail,
  headline,
  indicesOf,
  isDimmed,
  lastRealDay,
  startOfDay,
  type Calendar,
  type DateReelLabels,
  type DateReelMode,
} from "./reels";
import "../lib/pui-foundation.css";
import styles from "./date-reel.module.css";

export type { DateReelLabels, DateReelMode };

export interface DateReelPreset {
  label: string;
  value: Date | ((today: Date) => Date);
}

export interface DateReelProps {
  mode?: DateReelMode;
  value?: Date;
  defaultValue?: Date;
  /** Called once when the reels come to rest on a new moment, not on every frame. */
  onChange?: (value: Date) => void;
  /** Start of today, for the Today entry and relative words. */
  today?: Date;
  minDate?: Date;
  maxDate?: Date;
  minuteStep?: 1 | 5 | 10 | 15 | 30;
  hourCycle?: 12 | 24;
  locale?: string;
  presets?: DateReelPreset[] | false;
  title?: string;
  /** Adds a primary button. Return a promise to show pending, success and failure in place. */
  onConfirm?: (value: Date) => void | Promise<void>;
  labels?: DateReelLabels;
  intro?: boolean;
  speed?: number;
  paused?: boolean;
  accent?: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_VALUE = new Date(2026, 8, 24, 9, 30);

const at = (day: Date, hour: number) => new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour, 0);

const DEFAULT_PRESETS: DateReelPreset[] = [
  { label: "This evening", value: (today) => at(today, 18) },
  { label: "Tomorrow", value: (today) => at(addDays(today, 1), 9) },
  { label: "Monday", value: (today) => at(addDays(today, ((8 - today.getDay()) % 7) || 7), 9) },
];

type ConfirmState = "idle" | "pending" | "done" | "error";

const SPINNER = (
  <svg xmlns="http://www.w3.org/2000/svg" width="var(--pui-icon-md)" height="var(--pui-icon-md)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--pui-icon-stroke, 2)" strokeLinecap="round" strokeLinejoin="round" className={styles.spin} aria-hidden="true">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

const CHECK = (
  <svg xmlns="http://www.w3.org/2000/svg" width="var(--pui-icon-md)" height="var(--pui-icon-md)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="var(--pui-icon-stroke, 2)" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const SLOTS = Array.from({ length: 11 }, (_, i) => i);

/**
 * A 3D reel date and time picker, like the wheels on a phone. Each column is a drum laid on a cylinder: flick it and it
 * glides and snaps into a glass lens; a summary reads the moment back in words as the reels turn.
 */
export function DateReel({
  mode = "datetime",
  value: valueProp,
  defaultValue = DEFAULT_VALUE,
  onChange,
  today: todayProp,
  minDate,
  maxDate,
  minuteStep = 5,
  hourCycle = 12,
  locale = "en-US",
  presets = DEFAULT_PRESETS,
  title,
  onConfirm,
  labels: labelsProp,
  intro = true,
  speed = 1,
  paused = false,
  accent,
  label = "Date and time",
  className,
  style,
}: DateReelProps) {
  const reduced = useReducedMotion();
  const statusId = `${useId()}-status`;
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;

  const todayKey = startOfDay(todayProp ?? valueProp ?? defaultValue).getTime();
  const minKey = minDate?.getTime();
  const maxKey = maxDate?.getTime();
  // Keyed by content, so an inline labels object does not rebuild the reels on every render.
  const labelsKey = JSON.stringify(labelsProp ?? {});
  const labels = useMemo(() => ({ ...DEFAULT_LABELS, ...(JSON.parse(labelsKey) as DateReelLabels) }), [labelsKey]);
  const cal = useMemo<Calendar>(() => {
    const today = new Date(todayKey);
    const span = mode === "date" ? { back: 100, ahead: 10 } : null;
    const min = startOfDay(minKey !== undefined ? new Date(minKey) : span ? new Date(today.getFullYear() - span.back, 0, 1) : addDays(today, -30));
    const max = startOfDay(maxKey !== undefined ? new Date(maxKey) : span ? new Date(today.getFullYear() + span.ahead, 11, 31) : new Date(today.getFullYear() + 1, today.getMonth(), today.getDate()));
    return { mode, locale, today, min, max, minuteStep, hourCycle, labels };
  }, [mode, locale, todayKey, minKey, maxKey, minuteStep, hourCycle, labels]);
  const reels = useMemo(() => buildReels(cal), [cal]);
  const committed = useMemo(() => indicesOf(cal, reels, value), [cal, reels, value]);

  const [introPending, setIntroPending] = useState(intro);
  const introStarted = useRef(false);
  const [announce, setAnnounce] = useState("");
  const [confirm, setConfirm] = useState<ConfirmState>("idle");
  const [dragging, setDragging] = useState<number | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLSpanElement>(null);
  const detailRef = useRef<HTMLSpanElement>(null);
  const reelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sizerRef = useRef<HTMLSpanElement>(null);
  const typed = useRef({ reel: -1, text: "", at: 0 });
  const tapRef = useRef<{ reel: number; x: number; y: number; t: number; moved: boolean } | null>(null);

  // Everything the engine's callbacks read, kept current without re-creating the engine.
  const latest = useRef({ cal, reels, value, onChange, labels, intro, controlled: valueProp !== undefined });
  latest.current = { cal, reels, value, onChange, labels, intro, controlled: valueProp !== undefined };

  const writeSummary = (shown: number[]) => {
    const { cal, reels, value } = latest.current;
    const moment = dateOf(cal, reels, shown, value);
    const h = headline(cal, moment);
    const d = detail(cal, moment);
    if (headlineRef.current && headlineRef.current.textContent !== h) headlineRef.current.textContent = h;
    if (detailRef.current && detailRef.current.textContent !== d) detailRef.current.textContent = d;
  };

  const engineRef = useRef<ReelEngine>(null);
  engineRef.current ??= new ReelEngine({ onShown: () => {}, onRest: () => {} });
  const engine = engineRef.current;
  engine.setHooks({
    onShown: writeSummary,
    onRest: (indices) => {
      const { cal, reels, value, onChange, controlled } = latest.current;
      const fix = lastRealDay(cal, reels, indices);
      if (fix) {
        engine.jump(fix.reel, fix.index);
        return;
      }
      const next = dateOf(cal, reels, indices, value);
      if (next.getTime() === value.getTime()) return;
      if (!controlled) setInner(next);
      onChange?.(next);
      setAnnounce(`${headline(cal, next)}. ${detail(cal, next)}`);
      setConfirm((c) => (c === "pending" ? c : "idle"));
    },
    dim: (reel, entry, shown) => isDimmed(latest.current.cal, latest.current.reels, shown, reel, entry),
  });
  engine.instant = reduced || paused;
  engine.speed = speed;

  // A new set of reels (mode, range, locale) starts from the committed value.
  useLayoutEffect(() => {
    engine.setReels(reels, indicesOf(cal, reels, latest.current.value));
    writeSummary(indicesOf(cal, reels, latest.current.value));
  }, [reels]);

  // An outside value change spins every reel to it.
  const valueKey = value.getTime();
  useLayoutEffect(() => {
    const target = indicesOf(cal, reels, value);
    if (engine.resting && target.every((t, i) => t === engine.index(i))) return;
    engine.spinTo(target);
  }, [valueKey]);

  // The row height follows the container query; the drum's geometry follows the row.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => engine.setRow(sizerRef.current?.offsetHeight ?? 42);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // The intro runs the first time the picker is mostly in view; the loop sleeps while it is out of view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        engine.setVisible(entry.isIntersecting);
        if (entry.intersectionRatio >= 0.6 && !introStarted.current) {
          introStarted.current = true;
          if (latest.current.intro && !engine.instant) engine.intro(indicesOf(latest.current.cal, latest.current.reels, latest.current.value));
          setIntroPending(false);
        }
      },
      { threshold: [0, 0.6] },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      engine.stop();
    };
  }, []);

  // Wheel scrolling turns a reel; the listener is non-passive so the page does not scroll with it.
  useEffect(() => {
    const els = reelRefs.current.slice(0, reels.length);
    const handlers = els.map((el, i) => {
      if (!el) return null;
      const onWheel = (e: WheelEvent) => {
        if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
        e.preventDefault();
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientHeight : 1;
        engine.wheelBy(i, e.deltaY * unit);
      };
      el.addEventListener("wheel", onWheel, { passive: false });
      return () => el.removeEventListener("wheel", onWheel);
    });
    return () => handlers.forEach((off) => off?.());
  }, [reels]);

  const onReelKeyDown = (e: KeyboardEvent, i: number) => {
    if (isComposing(e)) return;
    const reel = reels[i];
    const step = isRTL(e.currentTarget) ? -1 : 1;
    const keys: Record<string, () => void> = {
      ArrowUp: () => engine.step(i, -1),
      ArrowDown: () => engine.step(i, 1),
      PageUp: () => engine.step(i, -reel.page),
      PageDown: () => engine.step(i, reel.page),
      Home: () => engine.jump(i, 0),
      End: () => engine.jump(i, reel.count - 1),
      ArrowLeft: () => reelRefs.current[i - step]?.focus(),
      ArrowRight: () => reelRefs.current[i + step]?.focus(),
    };
    const act = keys[e.key];
    if (act) {
      e.preventDefault();
      act();
      return;
    }
    if (!isTypeaheadKey(e.nativeEvent) || e.key === " ") return;
    // Typing jumps to the next entry that starts with what was typed; a pause starts a new word.
    const now = performance.now();
    const t = typed.current;
    // Each entry can have multiple aliases. Generate only the ones visited by this search.
    t.text = (t.reel === i && now - t.at <= 600 ? t.text : "") + e.key.toLowerCase();
    t.reel = i;
    t.at = now;
    const from = engine.index(i);
    const first = t.text.length === 1 ? 1 : 0;
    for (let k = first; k < reel.count + first; k++) {
      const entry = (from + k) % reel.count;
      if (reel.keys(entry).some((word) => word.startsWith(t.text))) {
        e.preventDefault();
        engine.jump(i, entry);
        return;
      }
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>, i: number) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    tapRef.current = { reel: i, x: e.clientX, y: e.clientY, t: e.timeStamp, moved: false };
    engine.pointerDown(i, e.clientY, e.timeStamp);
    setDragging(i);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>, i: number) => {
    const tap = tapRef.current;
    if (!tap || tap.reel !== i) return;
    if (Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 5) tap.moved = true;
    engine.pointerMove(i, e.clientY, e.timeStamp);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>, i: number) => {
    const tap = tapRef.current;
    if (!tap || tap.reel !== i) return;
    tapRef.current = null;
    setDragging(null);
    if (!tap.moved && e.timeStamp - tap.t < 500) {
      // A tap lands on the entry drawn under the pointer.
      const box = e.currentTarget.getBoundingClientRect();
      const row = sizerRef.current?.offsetHeight ?? 42;
      const radius = row / (2 * Math.sin(Math.PI / 18));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / radius));
      engine.pointerUp(i, e.timeStamp);
      engine.tap(i, Math.asin(dy) / (Math.PI / 9));
      return;
    }
    engine.pointerUp(i, e.timeStamp);
  };

  const presetList = useMemo(
    () => (presets === false ? [] : presets.map((p) => ({ label: p.label, value: typeof p.value === "function" ? p.value(cal.today) : p.value }))),
    [presets, cal.today],
  );

  const choose = (moment: Date) => {
    const target = indicesOf(cal, reels, moment);
    if (engine.instant) {
      engine.place(target);
      const next = dateOf(cal, reels, target, value);
      if (next.getTime() !== value.getTime()) {
        if (valueProp === undefined) setInner(next);
        onChange?.(next);
        setAnnounce(`${headline(cal, next)}. ${detail(cal, next)}`);
        setConfirm((c) => (c === "pending" ? c : "idle"));
      }
      return;
    }
    engine.spinTo(target);
  };

  const onConfirmClick = async () => {
    if (!onConfirm || confirm === "pending") return;
    const moment = value;
    const words = headline(cal, moment);
    try {
      const result = onConfirm(moment);
      if (result && typeof (result as Promise<void>).then === "function") {
        setConfirm("pending");
        await result;
      }
      setConfirm("done");
      setAnnounce(`${labels.done}. ${words}`);
    } catch {
      setConfirm("error");
      setAnnounce(`${labels.error}. ${words}`);
    }
  };

  const confirmLabels: [ConfirmState, ReactNode][] = [
    ["idle", labels.confirm],
    [
      "pending",
      <>
        {SPINNER}
        {labels.pending}
      </>,
    ],
    [
      "done",
      <>
        {CHECK}
        {labels.done}
      </>,
    ],
    ["error", labels.error],
  ];

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={label}
      className={className ? `${styles.root} ${className}` : styles.root}
      style={accent ? { ...style, ["--dr-accent" as string]: accent } : style}
      data-mode={mode}
      data-intro={introPending && intro && !reduced && !paused ? "" : undefined}
    >
      <div className={styles.body}>
        <div className={styles.header}>
          {title && <h3 className={styles.title}>{title}</h3>}
          <p className={styles.summary} aria-hidden="true">
            <span ref={headlineRef} className={styles.headline} />
            <span ref={detailRef} className={styles.detail} />
          </p>
        </div>
        <div className={styles.stage}>
          <div className={styles.lens} aria-hidden="true" />
          <div className={styles.reels}>
            {reels.map((reel, i) => (
              <div
                key={reel.kind}
                ref={(el) => void (reelRefs.current[i] = el)}
                className={styles.reel}
                data-align={reel.align}
                data-dragging={dragging === i ? "" : undefined}
                style={{ ["--dr-i" as string]: i }}
                role="spinbutton"
                tabIndex={0}
                aria-label={reel.label}
                aria-valuemin={0}
                aria-valuemax={reel.count - 1}
                aria-valuenow={committed[i]}
                aria-valuetext={reel.valueText(committed[i])}
                onKeyDown={(e) => onReelKeyDown(e, i)}
                onPointerDown={(e) => onPointerDown(e, i)}
                onPointerMove={(e) => onPointerMove(e, i)}
                onPointerUp={(e) => onPointerUp(e, i)}
                onPointerCancel={(e) => onPointerUp(e, i)}
              >
                <span ref={i === 0 ? sizerRef : undefined} className={styles.sizer} aria-hidden="true" data-row="true">
                  {reel.sizer.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </span>
                <Drum engine={engine} reel={i} />
              </div>
            ))}
          </div>
        </div>
        {(presetList.length > 0 || onConfirm) && (
          <div className={styles.footer}>
            {presetList.length > 0 && (
              <div className={styles.presets} role="group" aria-label={labels.presets}>
                {presetList.map((p) => (
                  <button key={p.label} type="button" className={styles.preset} aria-pressed={p.value.getTime() === value.getTime()} onClick={() => choose(p.value)}>
                    {p.label}
                  </button>
                ))}
              </div>
            )}
            {onConfirm && (
              <button type="button" className={styles.confirm} data-state={confirm} aria-disabled={confirm === "pending"} onClick={onConfirmClick}>
                <span className={styles.confirmStack}>
                  {confirmLabels.map(([state, content]) => (
                    <span key={state} data-show={state === confirm ? "true" : undefined} aria-hidden={state === confirm ? undefined : "true"}>
                      {content}
                    </span>
                  ))}
                </span>
              </button>
            )}
          </div>
        )}
      </div>
      <span id={statusId} className={styles.srOnly} role="status" aria-live="polite">
        {announce}
      </span>
    </div>
  );
}

/** Eleven recycled entries on the drum and eleven more clipped to the lens; the engine writes them. */
function Drum({ engine, reel }: { engine: ReelEngine; reel: number }) {
  const drum = useRef<(HTMLSpanElement | null)[]>([]);
  const lens = useRef<(HTMLSpanElement | null)[]>([]);
  useLayoutEffect(() => {
    engine.attach(reel, drum.current as HTMLElement[], lens.current as HTMLElement[]);
  }, [engine, reel]);
  return (
    <>
      <span className={styles.drum} aria-hidden="true">
        {SLOTS.map((k) => (
          <span key={k} ref={(el) => void (drum.current[k] = el)} className={styles.item} />
        ))}
      </span>
      <span className={styles.window} aria-hidden="true">
        {SLOTS.map((k) => (
          <span key={k} ref={(el) => void (lens.current[k] = el)} className={styles.lensItem} />
        ))}
      </span>
    </>
  );
}
