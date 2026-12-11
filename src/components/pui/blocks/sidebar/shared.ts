import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/** True when a key press belongs to a text field, a menu, or a dialog, so shortcuts stay out of the way. */
export function isTypingTarget(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el || !el.closest) return false;
  if (el.isContentEditable) return true;
  if (el.closest("input, textarea, select")) return true;
  return !!el.closest('[role="menu"], [role="menubar"], [role="listbox"], [role="dialog"]');
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Opens and closes a block by height. The first render and reduced motion snap; later changes
 * animate from the current height, so a toggle mid-flight reverses smoothly.
 */
export function useHeightToggle(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  reduced: boolean,
  duration = 420,
  /** Called once the block has fully opened or closed. */
  onSettled?: (open: boolean) => void,
) {
  const first = useRef(true);
  const anim = useRef<Animation | null>(null);
  const settled = useRef(onSettled);
  settled.current = onSettled;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // A closed block stays in the DOM for the next open, but inert: out of the tab order and the accessibility tree.
    el.inert = !open;
    const settle = () => {
      el.style.height = open ? "auto" : "0px";
      el.style.opacity = open ? "1" : "0";
      el.style.overflow = open ? "visible" : "hidden";
      settled.current?.(open);
    };
    if (first.current || reduced) {
      first.current = false;
      anim.current?.cancel();
      settle();
      return;
    }
    const from = el.getBoundingClientRect().height;
    const fromOpacity = getComputedStyle(el).opacity;
    anim.current?.cancel();
    el.style.height = "auto";
    const to = open ? el.scrollHeight : 0;
    el.style.overflow = "hidden";
    el.style.height = `${to}px`;
    el.style.opacity = open ? "1" : "0";
    const a = el.animate(
      [
        { height: `${from}px`, opacity: fromOpacity },
        { height: `${to}px`, opacity: open ? 1 : 0 },
      ],
      { duration, easing: EASE },
    );
    anim.current = a;
    a.onfinish = () => {
      anim.current = null;
      settle();
    };
  }, [open, reduced, duration, ref]);
}

/**
 * A value the app may own: while `value` is defined it wins; otherwise the component keeps its own copy,
 * starting at `initial`. The setter only moves the component's own copy; callers report changes themselves.
 */
export function useControllable<T>(value: T | undefined, initial: T) {
  const [own, setOwn] = useState(initial);
  return [value === undefined ? own : value, setOwn] as const;
}

/**
 * The "[" shortcut that folds a sidebar. It listens on the window, so with several sidebars on one page the
 * press goes to the one holding focus, else to the first on the page: one press folds one sidebar.
 */
export function useFoldShortcut(root: RefObject<HTMLElement | null>, fold: () => void, enabled = true) {
  const latest = useRef(fold);
  latest.current = fold;
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "[" || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || isTypingTarget(e.target)) return;
      const sidebars = [...document.querySelectorAll<HTMLElement>("[data-fold-shortcut]")];
      const owner = sidebars.find((el) => el.contains(document.activeElement)) ?? sidebars[0];
      if (owner !== root.current) return;
      e.preventDefault();
      latest.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [root, enabled]);
}
