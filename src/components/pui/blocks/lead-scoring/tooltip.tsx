import { useEffect, useId, useRef, useState, type FocusEvent } from "react";
import { createPortal } from "react-dom";
import styles from "./tooltip.module.css";

const DELAY_MS = 250;
const EXIT_MS = 150;

type Phase = "closed" | "open" | "closing";

/**
 * A short label above a trigger, after a hover delay or at once on keyboard focus. Spread `trigger`
 * on the element and render `tooltip` anywhere; it portals to the body so the card's clip can't cut it.
 */
export function useTooltip<T extends HTMLElement>(text: string) {
  const id = useId();
  const ref = useRef<T>(null);
  const [phase, setPhase] = useState<Phase>("closed");
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const timer = useRef(0);

  const show = () => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: r.left + r.width / 2, y: r.top });
    setPhase("open");
  };
  const hide = () => {
    clearTimeout(timer.current);
    setPhase((p) => (p === "open" ? "closing" : p));
  };

  useEffect(() => {
    if (phase !== "closing") return;
    const t = setTimeout(() => setPhase("closed"), EXIT_MS);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const trigger = {
    ref,
    "aria-describedby": phase === "open" ? id : undefined,
    onPointerEnter: (e: { pointerType: string }) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(timer.current);
      timer.current = window.setTimeout(show, DELAY_MS);
    },
    onPointerLeave: hide,
    onPointerDown: hide,
    onFocus: (e: FocusEvent<T>) => {
      if (e.currentTarget.matches(":focus-visible")) show();
    },
    onBlur: hide,
  };

  const tooltip =
    phase === "closed"
      ? null
      : createPortal(
          <div
            id={id}
            role="tooltip"
            className={styles.tooltip}
            data-state={phase}
            style={{ left: pos.x, top: pos.y }}
          >
            {text}
          </div>,
          document.body,
        );

  return { trigger, tooltip };
}
