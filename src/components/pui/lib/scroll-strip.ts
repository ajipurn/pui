import { useLayoutEffect, useRef } from "react";

// Reveal in the strip only. scrollIntoView can move a surrounding dialog or the entire page.
export function useScrollStrip() {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const strip = ref.current;
    if (!strip) return;
    function sync() {
      if (!strip) return;
      const focused = strip.querySelector<HTMLElement>(":focus");
      const selected = focused ?? strip.querySelector<HTMLElement>('[aria-selected="true"], [aria-pressed="true"], [aria-current="page"]');
      if (selected && strip.scrollWidth > strip.clientWidth) {
        const bounds = strip.getBoundingClientRect();
        const item = selected.getBoundingClientRect();
        const shift = item.left < bounds.left ? item.left - bounds.left - 4 :
          item.right > bounds.right ? item.right - bounds.right + 4 : 0;
        if (shift) strip.scrollLeft += shift;
      }
    }
    sync();
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(sync);
    resize?.observe(strip);
    const selection = new MutationObserver(sync);
    selection.observe(strip, { subtree: true, childList: true, attributeFilter: ["aria-selected", "aria-pressed", "aria-current"] });
    strip.addEventListener("focusin", sync);
    return () => {
      resize?.disconnect();
      selection.disconnect();
      strip.removeEventListener("focusin", sync);
    };
  }, []);
  return ref;
}
