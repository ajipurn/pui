import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { CheckIcon, AlertIcon, CopyIcon } from "./icons";
import { EASE_IN, EASE_OUT, useReduced } from "./motion";
import { Swap } from "./parts";
import styles from "./agent-orchestrator.module.css";

/**
 * The Run / Stop / Run again button. The label crossfades and the button's width follows the new
 * label instead of jumping.
 */
export function RunButton({ id, variant, icon, label, onClick }: { id: string; variant: "primary" | "secondary"; icon: ReactNode; label: string; onClick: () => void }) {
  const reduced = useReduced();
  const slot = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLSpanElement>(null);
  const width = useRef<number | null>(null);

  useLayoutEffect(() => {
    const s = slot.current;
    const c = content.current;
    if (!s || !c) return;
    const next = (c.querySelector<HTMLElement>("[data-current]") ?? c).getBoundingClientRect().width;
    const prev = width.current;
    width.current = next;
    s.style.width = `${next}px`;
    if (prev === null || prev === next || reduced) return;
    const a = s.animate([{ width: `${prev}px` }, { width: `${next}px` }], { duration: 200, easing: EASE_IN });
    return () => a.cancel();
  }, [id, reduced]);

  return (
    <button type="button" className={styles.run} data-variant={variant} onClick={onClick}>
      <span ref={slot} className={styles.labelSlot}>
        <span ref={content} className={styles.labelContent}>
          <PhaseSwap id={id}>
            {icon}
            {label}
          </PhaseSwap>
        </span>
      </span>
    </button>
  );
}

function PhaseSwap({ id, children }: { id: string; children: ReactNode }) {
  const reduced = useReduced();
  const [layers, setLayers] = useState<{ id: string; node: ReactNode }[]>([]);
  const [shown, setShown] = useState(id);
  const last = useRef<{ id: string; node: ReactNode }>({ id, node: children });
  const mounted = useRef(false);
  if (shown !== id) {
    setShown(id);
    const old = last.current;
    if (!reduced) setLayers((ls) => [...ls.filter((l) => l.id !== id && l.id !== old.id), old]);
  }
  useLayoutEffect(() => {
    last.current = { id, node: children };
    mounted.current = true;
  });
  return (
    <>
      {layers.map((l) => (
        <Phase key={`out:${l.id}`} leaving onDone={() => setLayers((ls) => ls.filter((x) => x !== l))}>
          {l.node}
        </Phase>
      ))}
      <Phase key={id} enter={mounted.current && !reduced}>
        {children}
      </Phase>
    </>
  );
}

function Phase({ leaving, enter, onDone, children }: { leaving?: boolean; enter?: boolean; onDone?: () => void; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (leaving) {
      const a = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, easing: EASE_OUT, fill: "both" });
      a.onfinish = () => onDone?.();
      return () => a.cancel();
    }
    if (!enter) return;
    const a = el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: EASE_IN, fill: "backwards" });
    return () => a.cancel();
    // Animates once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <span ref={ref} className={styles.labelPhase} aria-hidden={leaving || undefined} data-current={leaving ? undefined : ""}>
      {children}
    </span>
  );
}

type CopyState = "idle" | "copied" | "failed";

const WORDS: Record<CopyState, string> = { idle: "Copy summary", copied: "Copied", failed: "Failed" };

/** Copies the summary as plain text and says so; returns to idle after a moment. */
export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = window.setTimeout(() => setState("idle"), 1600);
  };

  return (
    <>
      <button type="button" className={styles.copy} aria-label="Copy summary" data-copy-state={state} onClick={copy}>
        <span className={styles.copyGlyph} aria-hidden="true">
          <Swap id={state} className={styles.copyLayer}>
            {state === "copied" ? <CheckIcon /> : state === "failed" ? <AlertIcon /> : <CopyIcon />}
          </Swap>
        </span>
        <span className={styles.copyLabel} aria-hidden="true">
          {Object.values(WORDS).map((w) => (
            <span key={w} className={styles.copySizer}>
              {w}
            </span>
          ))}
          <Swap id={state} className={styles.copyWord}>
            {WORDS[state]}
          </Swap>
        </span>
      </button>
      <span className={styles.srOnly} role="status" aria-live="polite">
        {state === "copied" ? "Summary copied" : state === "failed" ? "Copy failed" : ""}
      </span>
    </>
  );
}
