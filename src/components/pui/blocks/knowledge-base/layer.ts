import { useEffect, useLayoutEffect, type RefObject } from "react";

const EDGE = 8;

/** Places a fixed layer `gap` px under its anchor (over it when there is no room), aligned to the anchor's start or end edge. */
export function place(layer: HTMLElement, anchor: HTMLElement, align: "start" | "end", gap = 6) {
  const a = anchor.getBoundingClientRect();
  const w = layer.offsetWidth;
  const h = layer.offsetHeight;
  const below = a.bottom + gap;
  const above = a.top - gap - h;
  const top = below + h <= innerHeight - EDGE || above < EDGE ? below : above;
  const x = align === "start" ? a.left : a.right - w;
  layer.style.left = `${Math.max(EDGE, Math.min(x, innerWidth - w - EDGE))}px`;
  layer.style.top = `${top}px`;
  layer.dataset.side = top === below ? "bottom" : "top";
  layer.style.setProperty("--kb-origin", `${align === "start" ? "0%" : "100%"} ${top === below ? "0%" : "100%"}`);
}

/** Keeps an open layer placed against its anchor while the page scrolls or resizes. */
export function usePlacement(open: boolean, layer: RefObject<HTMLElement | null>, anchor: RefObject<HTMLElement | null>, align: "start" | "end", gap = 6) {
  useLayoutEffect(() => {
    const l = layer.current;
    const a = anchor.current;
    if (!open || !l || !a) return;
    const reposition = () => place(l, a, align, gap);
    reposition();
    const ro = new ResizeObserver(reposition);
    ro.observe(l);
    addEventListener("resize", reposition);
    addEventListener("scroll", reposition, true);
    return () => {
      ro.disconnect();
      removeEventListener("resize", reposition);
      removeEventListener("scroll", reposition, true);
    };
  }, [open, layer, anchor, align, gap]);
}

/** Calls `onOutside` for a pointer press outside every given element while `open`. */
export function useOutsidePress(open: boolean, refs: RefObject<HTMLElement | null>[], onOutside: () => void) {
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (refs.some((r) => r.current?.contains(t))) return;
      // A select or menu opened from inside the layer portals its list to the page; a press there stays inside.
      if (t instanceof Element && t.closest("[data-radix-popper-content-wrapper]")) return;
      onOutside();
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  });
}
