import { useLayoutEffect, useRef, useState, type ReactNode, type TransitionEvent } from "react";
import s from "./fold.module.css";

interface FoldProps {
  open: boolean;
  reduced: boolean;
  id?: string;
  /** Called once the block has folded shut, so a caller can drop its rows from the DOM. */
  onClosed?: () => void;
  /** One element: the block that opens and closes. */
  children: ReactNode;
}

/**
 * Opens and closes its child by `grid-template-rows: 0fr → 1fr`. The first render and reduced motion
 * snap; a toggle mid-flight reverses from where it stands. A closed block stays mounted but inert.
 */
export function Fold({ open, reduced, id, onClosed, children }: FoldProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(open);
  if (!open && shown) setShown(false);
  const closed = useRef(onClosed);
  closed.current = onClosed;
  const settle = () => (open ? setShown(true) : closed.current?.());

  // With no transition to wait for (reduced motion, or zero durations), settle at once.
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && (reduced || !parseFloat(getComputedStyle(el).transitionDuration))) settle();
  }, [open, reduced]);

  const onTransitionEnd = (e: TransitionEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && e.propertyName === "grid-template-rows") settle();
  };

  return (
    <div ref={ref} id={id} className={s.fold} data-open={open || undefined} data-shown={shown || undefined} inert={!open || undefined} onTransitionEnd={onTransitionEnd}>
      {children}
    </div>
  );
}
