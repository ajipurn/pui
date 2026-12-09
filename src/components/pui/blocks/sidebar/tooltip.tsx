import { cloneElement, useEffect, useId, useLayoutEffect, useRef, useState, type ReactElement, type Ref } from "react";
import { createPortal } from "react-dom";
import styles from "./tooltip.module.css";

const OPEN_DELAY = 300;
/** Once one tooltip has shown, its neighbours open at once while the pointer moves along the rail. */
let warmUntil = 0;

interface TooltipProps {
  label: string;
  /** Only shows while true, so a full-width row with a visible label skips its tooltip. */
  enabled?: boolean;
  side?: "right" | "top";
  offset?: number;
  children: ReactElement<{ ref?: Ref<HTMLElement>; "aria-describedby"?: string }>;
}

/** A short label beside a trigger, shown on hover and keyboard focus, portalled above every clip. */
export function Tooltip({ label, enabled = true, side = "right", offset = 14, children }: TooltipProps) {
  const id = useId();
  const trigger = useRef<HTMLElement | null>(null);
  const tip = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const openRef = useRef(open);
  openRef.current = open;
  const [scheme, setScheme] = useState<string>();
  const timer = useRef(0);

  useEffect(() => {
    const el = trigger.current;
    if (!el || !enabled) return;
    const show = (instant: boolean) => {
      clearTimeout(timer.current);
      if (instant || performance.now() < warmUntil) setOpen(true);
      else
        timer.current = window.setTimeout(() => {
          timer.current = 0;
          setOpen(true);
        }, OPEN_DELAY);
    };
    const hide = () => {
      clearTimeout(timer.current);
      timer.current = 0;
      setOpen((was) => {
        if (was) warmUntil = performance.now() + 300;
        return false;
      });
    };
    // Like Radix, only real pointer movement opens it, so content sliding under a still pointer stays quiet.
    // A press keeps it closed until the pointer leaves.
    let pressed = false;
    const enter = () => {
      if (!pressed && !timer.current && !openRef.current) show(false);
    };
    const press = () => {
      pressed = true;
      hide();
    };
    const leave = () => {
      pressed = false;
      hide();
    };
    const focus = () => {
      if (el.matches(":focus-visible")) show(true);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
    };
    el.addEventListener("pointermove", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", press);
    el.addEventListener("focus", focus);
    el.addEventListener("blur", hide);
    el.addEventListener("keydown", key);
    // Focus that arrived while the tooltip was disabled, such as a menu handing focus back, still counts.
    if (document.activeElement === el && el.matches(":focus-visible")) show(true);
    return () => {
      clearTimeout(timer.current);
      el.removeEventListener("pointermove", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", press);
      el.removeEventListener("focus", focus);
      el.removeEventListener("blur", hide);
      el.removeEventListener("keydown", key);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) setOpen(false);
  }, [enabled]);

  // Place against the trigger before paint, and carry its colour scheme into the portal.
  useLayoutEffect(() => {
    const el = trigger.current;
    const t = tip.current;
    if (!open || !el || !t) return;
    setScheme(getComputedStyle(el).colorScheme);
    const r = el.getBoundingClientRect();
    const x = side === "right" ? r.right + offset : r.left + r.width / 2 - t.offsetWidth / 2;
    const y = side === "right" ? r.top + r.height / 2 - t.offsetHeight / 2 : r.top - offset - t.offsetHeight;
    t.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  }, [open, side, offset]);

  // Keep the trigger's own ref working alongside ours.
  const own = children.props.ref;
  const child = cloneElement(children, {
    ref: (el: HTMLElement | null) => {
      trigger.current = el;
      if (typeof own === "function") own(el);
      else if (own) (own as { current: HTMLElement | null }).current = el;
    },
    "aria-describedby": open ? id : undefined,
  });

  return (
    <>
      {child}
      {open &&
        createPortal(
          <div ref={tip} className={styles.wrapper} style={{ colorScheme: scheme }}>
            <div id={id} role="tooltip" className={styles.tip} data-side={side}>
              {label}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
