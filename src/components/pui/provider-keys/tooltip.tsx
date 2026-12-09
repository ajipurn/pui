import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Swap } from "./motion";
import styles from "./provider-keys.module.css";

const DELAY = 250;
const SKIP = 300;
const OFFSET = 8;
const EXIT = 100;

type Open = { id: string; el: HTMLElement };

/**
 * One tooltip for the whole card. Triggers carry `data-tip="<id>"`; the card delegates pointer and focus
 * events here, and `label(id)` names the current text, so a label that changes while open (Copy key to
 * Copied) crossfades in place. `forced` holds a tooltip open on its trigger, as after a copy.
 */
export function useTooltip(root: RefObject<HTMLElement | null>, label: (id: string) => string | null, forced: string | null) {
  const [open, setOpen] = useState<Open | null>(null);
  const timer = useRef(0);
  const closedAt = useRef(0);
  const pointerDown = useRef(false);
  const suppressed = useRef<HTMLElement | null>(null);
  const forcedRef = useRef(forced);
  forcedRef.current = forced;

  useEffect(() => {
    if (!forced) return;
    const el = root.current?.querySelector<HTMLElement>(`[data-tip="${forced}"]:not([inert] *)`);
    if (el) setOpen({ id: forced, el });
  }, [forced, root]);

  const trigger = (t: EventTarget | null) => {
    const el = (t as Element | null)?.closest?.<HTMLElement>("[data-tip]");
    return el && root.current?.contains(el) && !el.closest("[inert]") ? el : null;
  };
  const show = (el: HTMLElement) => {
    clearTimeout(timer.current);
    setOpen({ id: el.dataset.tip!, el });
  };
  const hide = () => {
    clearTimeout(timer.current);
    // A forced tooltip (Copied) ignores closes, and stays open on its trigger afterwards until the next one.
    if (forcedRef.current) return;
    setOpen((cur) => {
      if (cur) closedAt.current = performance.now();
      return null;
    });
  };

  useEffect(() => {
    const up = () => (pointerDown.current = false);
    document.addEventListener("pointerup", up);
    return () => {
      document.removeEventListener("pointerup", up);
      clearTimeout(timer.current);
    };
  }, []);

  const handlers = {
    onPointerOver(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const el = trigger(e.target);
      if (!el || el === open?.el || el === suppressed.current) return;
      clearTimeout(timer.current);
      if (open || performance.now() - closedAt.current < SKIP) show(el);
      else timer.current = window.setTimeout(() => show(el), DELAY);
    },
    onPointerOut(e: PointerEvent) {
      const el = trigger(e.target);
      if (!el || el.contains(e.relatedTarget as Node | null)) return;
      if (suppressed.current === el) suppressed.current = null;
      clearTimeout(timer.current);
      if (open?.el === el) hide();
    },
    onPointerDown(e: PointerEvent) {
      pointerDown.current = true;
      const el = trigger(e.target);
      if (!el || "tipKeep" in el.dataset) return;
      suppressed.current = el;
      hide();
    },
    onFocus(e: FocusEvent) {
      const el = trigger(e.target);
      if (el && !pointerDown.current) show(el);
    },
    onBlur(e: FocusEvent) {
      const el = trigger(e.target);
      if (el && open?.el === el) hide();
    },
    onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && open) hide();
    },
  };

  const forcedEl = forced ? root.current?.querySelector<HTMLElement>(`[data-tip="${forced}"]:not([inert] *)`) : null;
  const active: Open | null = forcedEl && forced ? { id: forced, el: forcedEl } : open && open.el.isConnected ? open : null;
  const text = active ? label(active.id) : null;
  const layer = <TooltipLayer anchor={text ? active!.el : null} text={text} />;
  return { handlers, layer };
}

function TooltipLayer({ anchor, text }: { anchor: HTMLElement | null; text: string | null }) {
  const [shown, setShown] = useState<{ anchor: HTMLElement; text: string; n: number } | null>(null);
  const [closing, setClosing] = useState(false);
  const tip = useRef<HTMLDivElement>(null);

  if (anchor && text && (shown?.anchor !== anchor || shown.text !== text || closing)) {
    setShown({ anchor, text, n: shown && shown.anchor === anchor && !closing ? shown.n : (shown?.n ?? 0) + 1 });
    if (closing) setClosing(false);
  } else if (!anchor && shown && !closing) setClosing(true);

  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(() => {
      setShown(null);
      setClosing(false);
    }, EXIT);
    return () => clearTimeout(t);
  }, [closing]);

  // Follows the anchor every frame while shown, so a row that grows or collapses under it carries it along.
  useLayoutEffect(() => {
    const el = tip.current;
    if (!el || !shown) return;
    let raf = 0;
    let last = "";
    const place = () => {
      const a = shown.anchor.getBoundingClientRect();
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const x = Math.min(Math.max(8, a.left + a.width / 2 - w / 2), innerWidth - w - 8);
      const y = a.top - OFFSET - h;
      const next = `${x}px ${y}px`;
      if (next !== last) el.style.translate = last = next;
      raf = requestAnimationFrame(place);
    };
    place();
    return () => cancelAnimationFrame(raf);
  });

  if (!shown) return null;
  return createPortal(
    <div key={shown.n} ref={tip} role="tooltip" className={styles.tooltip} data-closing={closing || undefined}>
      <Swap id={shown.text} className={styles.tooltipText}>
        {shown.text}
      </Swap>
    </div>,
    document.body,
  );
}
