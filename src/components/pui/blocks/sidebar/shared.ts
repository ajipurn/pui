import { isComposing, matchesShortcut } from "@ui-sdk/core";
import { useEffect, useRef, type RefObject } from "react";

/** True when a key press belongs to a text field, a menu, or a dialog, so shortcuts stay out of the way. */
export function isTypingTarget(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el || !el.closest) return false;
  if (el.isContentEditable) return true;
  if (el.closest("input, textarea, select")) return true;
  return !!el.closest('[role="menu"], [role="menubar"], [role="listbox"], [role="dialog"]');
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
      if (e.defaultPrevented || isComposing(e) || !matchesShortcut(e, "[") || isTypingTarget(e.target)) return;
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
