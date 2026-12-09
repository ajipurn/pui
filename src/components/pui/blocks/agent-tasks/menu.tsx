import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "./icons";
import { Swap } from "./transitions";
import styles from "./menu.module.css";

export interface ChipOption {
  value: string;
  label: string;
  icon: ReactNode;
}

interface ChipMenuProps {
  /** Names the menu and prefixes the chip's label, as in "Repository: pui/web". */
  label: string;
  value: string;
  options: ChipOption[];
  onValueChange: (value: string) => void;
  reduced: boolean;
}

const EDGE = 8;

/** Places a fixed layer `gap` px under (or, without room, over) its anchor, kept inside the viewport. */
function place(layer: HTMLElement, anchor: HTMLElement, side: "bottom" | "top", align: "start" | "center", gap: number) {
  const a = anchor.getBoundingClientRect();
  const w = layer.offsetWidth;
  const h = layer.offsetHeight;
  const below = a.bottom + gap;
  const above = a.top - gap - h;
  const fitsBelow = below + h <= innerHeight - EDGE;
  const fitsAbove = above >= EDGE;
  const top = side === "bottom" ? (fitsBelow || !fitsAbove ? below : above) : fitsAbove || !(below + h <= innerHeight) ? above : below;
  const x = align === "start" ? a.left : a.left + a.width / 2 - w / 2;
  layer.style.left = `${Math.round(Math.max(EDGE, Math.min(x, innerWidth - w - EDGE)) * 100) / 100}px`;
  layer.style.top = `${top}px`;
  layer.dataset.side = top === below ? "bottom" : "top";
}

/**
 * A composer chip that opens a menu of radio items, behaving like a Radix dropdown: Enter, Space or
 * Arrow down open it on the first item, arrows move, Enter picks, Escape closes and refocuses the chip.
 */
export function ChipMenu({ label, value, options, onValueChange, reduced }: ChipMenuProps) {
  const id = useId();
  const triggerId = `${id}-trigger`;
  const menuId = `${id}-menu`;
  const [open, setOpen] = useState<null | "pointer" | "keyboard">(null);
  const [highlight, setHighlight] = useState(-1);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const typed = useRef({ text: "", at: 0 });
  const current = options.find((o) => o.value === value) ?? options[0];

  const close = (refocus: boolean) => {
    setOpen(null);
    setHighlight(-1);
    if (refocus) trigger.current?.focus();
  };

  const move = (to: number) => {
    const k = Math.max(0, Math.min(options.length - 1, to));
    setHighlight(k);
    items.current[k]?.focus();
  };

  useLayoutEffect(() => {
    const layer = menu.current;
    const anchor = trigger.current;
    if (!open || !layer || !anchor) return;
    const reposition = () => place(layer, anchor, "bottom", "start", 6);
    reposition();
    if (open === "keyboard") move(0);
    else layer.focus();
    addEventListener("resize", reposition);
    addEventListener("scroll", reposition, true);
    return () => {
      removeEventListener("resize", reposition);
      removeEventListener("scroll", reposition, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      const t = e.target as Node;
      if (menu.current?.contains(t) || trigger.current?.contains(t)) return;
      close(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const pick = (k: number) => {
    const option = options[k];
    if (option && option.value !== value) onValueChange(option.value);
    close(true);
  };

  const onTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault();
      setOpen("keyboard");
    }
  };

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const at = items.current.findIndex((el) => el === document.activeElement);
    const keys: Record<string, () => void> = {
      ArrowDown: () => move(at < 0 ? 0 : at + 1),
      ArrowUp: () => move(at < 0 ? options.length - 1 : at - 1),
      Home: () => move(0),
      End: () => move(options.length - 1),
      Enter: () => at >= 0 && pick(at),
      " ": () => at >= 0 && pick(at),
      Escape: () => close(true),
      Tab: () => {},
    };
    const run = keys[e.key];
    if (run) {
      e.preventDefault();
      e.stopPropagation();
      run();
      return;
    }
    if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const now = performance.now();
      typed.current = { text: (now - typed.current.at < 800 ? typed.current.text : "") + e.key.toLowerCase(), at: now };
      const q = typed.current.text;
      const order = options.map((_, i) => (Math.max(at, 0) + (q.length === 1 ? 1 : 0) + i) % options.length);
      const hit = order.find((i) => options[i].label.toLowerCase().startsWith(q));
      if (hit !== undefined) move(hit);
    }
  };

  const onItemMove = (k: number) => (e: ReactPointerEvent) => {
    if (e.pointerType === "touch" || highlight === k) return;
    move(k);
  };

  const onItemLeave = () => {
    setHighlight(-1);
    menu.current?.focus();
  };

  return (
    <>
      <button
        ref={trigger}
        id={triggerId}
        type="button"
        className={styles.chip}
        aria-haspopup="menu"
        aria-expanded={!!open}
        aria-controls={open ? menuId : undefined}
        data-state={open ? "open" : "closed"}
        aria-label={`${label}: ${current.label}`}
        onClick={(e) => {
          if (e.detail === 0) return;
          if (open) close(false);
          else setOpen("pointer");
        }}
        onKeyDown={onTriggerKeyDown}
      >
        <Swap k={current.value} reduced={reduced}>
          <span className={styles.chipValue}>
            {current.icon}
            <span className={styles.chipText}>{current.label}</span>
          </span>
        </Swap>
        <ChevronDown className={styles.chipChevron} />
      </button>
      {open &&
        createPortal(
          <div className={styles.layer}>
            <div
              ref={menu}
              id={menuId}
              role="menu"
              aria-orientation="vertical"
              aria-labelledby={triggerId}
              tabIndex={-1}
              className={styles.menu}
              data-state="open"
              data-reduced={reduced || undefined}
              onKeyDown={onMenuKeyDown}
            >
              <div className={styles.menuLabel}>{label}</div>
              <div role="group">
                {options.map((o, k) => (
                  <div
                    key={o.value}
                    ref={(el) => void (items.current[k] = el)}
                    role="menuitemradio"
                    aria-checked={o.value === value}
                    tabIndex={-1}
                    className={styles.menuItem}
                    data-state={o.value === value ? "checked" : "unchecked"}
                    data-highlighted={highlight === k ? "" : undefined}
                    onPointerMove={onItemMove(k)}
                    onPointerLeave={onItemLeave}
                    onFocus={() => setHighlight(k)}
                    onClick={() => pick(k)}
                  >
                    <span className={styles.menuIcon} aria-hidden="true">
                      {o.icon}
                    </span>
                    <span className={styles.menuText}>{o.label}</span>
                    {o.value === value && (
                      <span className={styles.menuCheck} data-state="checked">
                        <Check />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

/**
 * A tooltip for an icon button: opens after a short hover delay or at once on keyboard focus, sits
 * above its trigger, and describes it while shown.
 */
export function useTooltip(text: string) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLElement | null>(null);
  const layer = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useLayoutEffect(() => {
    if (open && layer.current && anchor.current) place(layer.current, anchor.current, "top", "center", 8);
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  const props = {
    "aria-describedby": open ? id : undefined,
    "data-state": open ? "delayed-open" : "closed",
    onPointerEnter: (e: ReactPointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return;
      anchor.current = e.currentTarget;
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setOpen(true), 500);
    },
    onPointerLeave: hide,
    onPointerDown: hide,
    onFocus: (e: ReactFocusEvent<HTMLElement>) => {
      anchor.current = e.currentTarget;
      if (e.currentTarget.matches(":focus-visible")) setOpen(true);
    },
    onBlur: hide,
    onKeyDown: (e: KeyboardEvent) => e.key === "Escape" && hide(),
  };

  const node = open
    ? createPortal(
        <div className={styles.layer}>
          <div ref={layer} id={id} role="tooltip" className={styles.tooltip}>
            {text}
          </div>
        </div>,
        document.body,
      )
    : null;

  return { props, node };
}
