import { useEffect, useId, useLayoutEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import styles from "./tooltip.module.css";

const OPEN_DELAY = 250;
const GAP = 8;

/**
 * A text tooltip for an icon button. Opens 250ms after the pointer arrives, at once on keyboard focus, and sits
 * above the trigger in a portal so the card's clipping never cuts it.
 */
export function useTooltip(label: string) {
  const id = useId();
  const [state, setState] = useState<"closed" | "delayed-open" | "instant-open">("closed");
  const trigger = useRef<HTMLElement | null>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  const open = (how: "delayed-open" | "instant-open") => setState(how);
  const close = () => {
    clearTimeout(timer.current);
    setState("closed");
  };

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (state === "closed") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onScroll = () => close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [state]);

  useLayoutEffect(() => {
    const t = trigger.current;
    const b = bubble.current;
    if (state === "closed" || !t || !b) return;
    const r = t.getBoundingClientRect();
    const w = b.offsetWidth;
    const h = b.offsetHeight;
    const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    const above = r.top - h - GAP;
    b.style.left = `${left}px`;
    b.style.top = `${above >= 8 ? above : r.bottom + GAP}px`;
    b.dataset.side = above >= 8 ? "top" : "bottom";
    requestAnimationFrame(() => b.setAttribute("data-shown", ""));
  }, [state]);

  const triggerProps = {
    ref: (el: HTMLElement | null) => {
      trigger.current = el;
    },
    "data-state": state,
    "aria-describedby": state === "closed" ? undefined : id,
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => open("delayed-open"), OPEN_DELAY);
    },
    onPointerLeave: close,
    onPointerDown: close,
    onFocus: (e: FocusEvent<HTMLElement>) => {
      if (e.currentTarget.matches(":focus-visible")) open("instant-open");
    },
    onBlur: close,
  };

  const tooltip =
    state === "closed" || typeof document === "undefined"
      ? null
      : createPortal(
          <div ref={bubble} role="tooltip" id={id} className={styles.tooltip} data-state={state}>
            <span className={styles.text}>{label}</span>
          </div>,
          document.body,
        );

  return { triggerProps, tooltip };
}
