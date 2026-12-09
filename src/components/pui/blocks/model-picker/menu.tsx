import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { EASE, SNAPPY, SOFT, Spring, Ticker } from "./motion";
import styles from "./model-picker.module.css";

export type MenuState = "open" | "closed";

/** Keeps a menu mounted through its 100 ms exit; reduced motion unmounts at once. */
export function usePresence(open: boolean, reduced: boolean): MenuState | null {
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  useEffect(() => {
    if (open || !mounted) return;
    if (reduced) return setMounted(false);
    const t = setTimeout(() => setMounted(false), 110);
    return () => clearTimeout(t);
  }, [open, mounted, reduced]);
  return mounted ? (open ? "open" : "closed") : null;
}

const EDGE = 12;
const OFFSET = 8;

interface Placement {
  x: number;
  y: number;
  side: "top" | "bottom" | "left" | "right";
  availableHeight: number;
  availableWidth: number;
  origin: string;
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(v, hi));
const snapPx = (v: number) => Math.round(v * devicePixelRatio) / devicePixelRatio;

/**
 * Below the pill, centred, flipping above when it does not fit; or beside a row, its first item
 * level with the row, flipping to the left when it does not fit. Both stay 12px inside the viewport.
 */
function place(anchor: DOMRect, w: number, h: number, beside: boolean): Placement {
  const vw = document.documentElement.clientWidth;
  const vh = document.documentElement.clientHeight;
  if (!beside) {
    const below = vh - EDGE - (anchor.bottom + OFFSET);
    const above = anchor.top - OFFSET - EDGE;
    const side = h <= below ? "bottom" : h <= above ? "top" : below >= above ? "bottom" : "top";
    const availableHeight = side === "bottom" ? below : above;
    const height = Math.min(h, availableHeight);
    const cx = anchor.left + anchor.width / 2;
    const x = clamp(cx - w / 2, EDGE, vw - EDGE - w);
    return {
      x,
      y: side === "bottom" ? anchor.bottom + OFFSET : anchor.top - OFFSET - height,
      side,
      availableHeight,
      availableWidth: vw - 2 * EDGE,
      origin: `${cx - x}px ${side === "bottom" ? 0 : height}px`,
    };
  }
  const right = vw - EDGE - (anchor.right + OFFSET);
  const left = anchor.left - OFFSET - EDGE;
  const side = w <= right ? "right" : w <= left ? "left" : right >= left ? "right" : "left";
  const availableHeight = vh - 2 * EDGE;
  return {
    x: side === "right" ? anchor.right + OFFSET : anchor.left - OFFSET - w,
    // The list's padding and the border line the first item up with the row.
    y: clamp(anchor.top - 7, EDGE, vh - EDGE - Math.min(h, availableHeight)),
    side,
    availableHeight,
    availableWidth: side === "right" ? right : left,
    origin: side === "right" ? "0px 0px" : "100% 0px",
  };
}

interface SurfaceProps {
  state: MenuState;
  /** Beside a row (a submenu) instead of below the pill. */
  beside?: boolean;
  anchor: () => HTMLElement | null;
  /** The element whose colour scheme and font the portalled menu takes on. */
  host: () => HTMLElement | null;
  menuRef: RefObject<HTMLDivElement | null>;
  className: string;
  id: string;
  label?: string;
  labelledBy: string;
  /** The main menu's page; set, it adds the auto-height wrapper and slides between pages. */
  page?: string;
  /** +1 when moving into a page, -1 when going back. */
  direction?: number;
  reduced: boolean;
  /** True while the last input was the pointer: the highlight then glides instead of jumping. */
  pointer: RefObject<boolean>;
  /** Lets the parent ignore pointer moves on their way into a submenu. */
  ignorePointer?: (e: PointerEvent) => boolean;
  onItemHover?: (item: HTMLElement) => void;
  onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => void;
  children: ReactNode;
}

/** One menu surface: positioned, animated in and out, with a single highlight that follows focus. */
export function Surface(props: SurfaceProps) {
  const { state, menuRef, page, pointer } = props;
  const wrap = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const auto = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const pageEl = useRef<HTMLDivElement>(null);
  const latest = useRef(props);
  latest.current = props;

  // Position: before paint, then on every size, scroll or viewport change.
  useLayoutEffect(() => {
    const menu = menuRef.current!;
    const host = latest.current.host();
    if (host) {
      const cs = getComputedStyle(host);
      menu.style.colorScheme = cs.colorScheme;
      menu.style.fontFamily = cs.fontFamily;
    }
    const update = () => {
      const a = latest.current.anchor();
      if (!a || !wrap.current) return;
      const p = place(a.getBoundingClientRect(), menu.offsetWidth, menu.offsetHeight, !!latest.current.beside);
      wrap.current.style.transform = `translate(${snapPx(p.x)}px, ${snapPx(p.y)}px)`;
      menu.dataset.side = p.side;
      menu.style.setProperty("--mp-origin", p.origin);
      menu.style.setProperty("--mp-available-height", `${p.availableHeight}px`);
      menu.style.setProperty("--mp-available-width", `${p.availableWidth}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(menu);
    addEventListener("resize", update);
    addEventListener("scroll", update, true);
    return () => {
      ro.disconnect();
      removeEventListener("resize", update);
      removeEventListener("scroll", update, true);
    };
  }, [menuRef]);

  // The highlight: one element per surface, moved with transforms. It glides on the snappy spring
  // for the pointer, jumps for the keyboard, and fades when focus leaves the items.
  const hl = useRef<{ show: (item: HTMLElement) => void; hide: () => void } | null>(null);
  useLayoutEffect(() => {
    const el = highlight.current!;
    const y = new Spring(0, SNAPPY, 0.05);
    const h = new Spring(0, SNAPPY, 0.05);
    let shown = false;
    let lit: HTMLElement | null = null;
    const light = (item: HTMLElement | null) => {
      lit?.removeAttribute("data-highlighted");
      item?.setAttribute("data-highlighted", "");
      lit = item;
    };
    const write = () => {
      el.style.transform = `translateY(${y.x}px)`;
      el.style.height = `${h.x}px`;
    };
    const ticker = new Ticker((dt) => {
      y.step(dt);
      h.step(dt);
      write();
      return !(y.resting && h.resting);
    });
    hl.current = {
      show(item) {
        // Sum up to the list: a page mid-slide has a transform and becomes the item's offsetParent.
        let top = 0;
        for (let e: HTMLElement | null = item; e && e !== list.current; e = e.offsetParent as HTMLElement | null) top += e.offsetTop;
        const height = item.offsetHeight;
        if (!shown || latest.current.reduced || !pointer.current) {
          ticker.stop();
          y.snap(top);
          h.snap(height);
          write();
        } else {
          y.target = top;
          h.target = height;
          ticker.kick();
        }
        shown = true;
        el.style.opacity = "1";
        light(item);
      },
      hide() {
        shown = false;
        el.style.opacity = "0";
        light(null);
      },
    };
    const root = list.current!;
    const onIn = (e: FocusEvent) => {
      const item = (e.target as HTMLElement).closest<HTMLElement>("[data-item]");
      if (item && root.contains(item)) hl.current?.show(item);
    };
    const onOut = (e: FocusEvent) => {
      const next = e.relatedTarget as HTMLElement | null;
      if (!next?.closest("[data-item]") || !root.contains(next)) hl.current?.hide();
    };
    root.addEventListener("focusin", onIn);
    root.addEventListener("focusout", onOut);
    return () => {
      ticker.stop();
      root.removeEventListener("focusin", onIn);
      root.removeEventListener("focusout", onOut);
    };
  }, [pointer]);

  // Phone pages: the new page slides in a few pixels and the menu height springs to it.
  const height = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  const lastPage = useRef(page);
  useLayoutEffect(() => {
    if (page === undefined) return;
    const box = auto.current!;
    const content = inner.current!;
    if (!height.current) {
      const spring = new Spring(content.offsetHeight, SOFT, 0.1);
      const ticker = new Ticker((dt) => {
        spring.step(dt);
        box.style.height = `${spring.x}px`;
        return !spring.resting;
      });
      height.current = { spring, ticker };
    }
    const { spring, ticker } = height.current;
    const turned = lastPage.current !== page;
    lastPage.current = page;
    if (turned) hl.current?.hide();
    if (turned && !latest.current.reduced) {
      spring.target = content.offsetHeight;
      ticker.kick();
      const dx = 12 * (latest.current.direction ?? 1);
      pageEl.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: EASE });
      pageEl.current?.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: 170, easing: EASE });
    } else {
      ticker.stop();
      spring.snap(content.offsetHeight);
      box.style.height = `${spring.x}px`;
    }
  }, [page]);

  useLayoutEffect(() => {
    if (page === undefined) return;
    const ro = new ResizeObserver(() => {
      const h = height.current;
      if (!h || !inner.current || !h.spring.resting) return;
      h.spring.snap(inner.current.offsetHeight);
      auto.current!.style.height = `${h.spring.x}px`;
    });
    ro.observe(inner.current!);
    return () => {
      ro.disconnect();
      height.current?.ticker.stop();
    };
  }, [page === undefined]);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || state !== "open") return;
    if (latest.current.ignorePointer?.(e)) return;
    pointer.current = true;
    const menu = menuRef.current!;
    const item = (e.target as HTMLElement).closest<HTMLElement>("[data-item]");
    if (item && menu.contains(item)) {
      if (document.activeElement !== item) item.focus({ preventScroll: true });
      latest.current.onItemHover?.(item);
    } else if (menu.contains(document.activeElement) && document.activeElement !== menu) {
      menu.focus({ preventScroll: true });
    }
  };

  const onPointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || state !== "open") return;
    if (latest.current.ignorePointer?.(e)) return;
    const menu = menuRef.current!;
    if (menu.contains(document.activeElement) && document.activeElement !== menu) menu.focus({ preventScroll: true });
  };

  const body = (
    <div ref={list} className={styles.list} data-page={page}>
      <span ref={highlight} className={styles.highlight} aria-hidden="true" />
      {page === undefined ? (
        props.children
      ) : (
        <div ref={pageEl} key={page} className={styles.page}>
          {props.children}
        </div>
      )}
    </div>
  );

  return createPortal(
    <div ref={wrap} className={styles.popper}>
      <div
        ref={menuRef}
        role="menu"
        aria-orientation="vertical"
        aria-label={props.label}
        aria-labelledby={props.labelledBy}
        id={props.id}
        tabIndex={-1}
        data-state={state}
        className={props.className}
        onKeyDown={(e) => {
          pointer.current = false;
          props.onKeyDown(e);
        }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {page === undefined ? (
          body
        ) : (
          <div ref={auto} className={styles.autoHeight}>
            <div ref={inner}>{body}</div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
