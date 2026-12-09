import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "./icons";
import { EASE_OUT } from "./motion";
import { ROLES, type Role } from "./team-data";
import { TextMorph } from "./text-morph";
import styles from "./role-select.module.css";

interface RoleSelectProps {
  value: Role;
  onValueChange: (role: Role) => void;
  "aria-label": string;
  /** The invite row's select is a bordered field; member rows use the quiet trigger. */
  field?: boolean;
  disabled?: boolean;
  reduced: boolean;
  /** Carries the block's colour tokens onto the portalled menu. */
  layerClass: string;
}

type Phase = "closed" | "open" | "closing";

/**
 * Hides everything but the kept elements (the menu and the page's live regions) from assistive tech, the way
 * Radix does: siblings along each kept element's path to the body get aria-hidden. Returns what it hid.
 */
function hideOthers(keep: (Element | null)[]) {
  const kept = keep.filter((el): el is Element => !!el);
  const hidden: Element[] = [];
  const walk = (parent: Element) => {
    for (const child of parent.children) {
      if (kept.includes(child)) continue;
      if (kept.some((k) => child.contains(k))) walk(child);
      else if (!child.hasAttribute("aria-hidden") && !["SCRIPT", "STYLE"].includes(child.tagName)) {
        child.setAttribute("aria-hidden", "true");
        hidden.push(child);
      }
    }
  };
  walk(document.body);
  return hidden;
}

/**
 * A role select in the shape of a Radix select: a combobox trigger whose label morphs between roles, and a
 * listbox portalled under it, aligned to its end. Focus moves onto the options; arrows, Home, End and typing a
 * letter move it, Enter or Space picks, Escape closes, and pointer presses outside close without passing through.
 */
export function RoleSelect({ value, onValueChange, field, disabled, reduced, layerClass, ...aria }: RoleSelectProps) {
  const listId = useId();
  const [phase, setPhase] = useState<Phase>("closed");
  const [active, setActive] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const options = useRef<(HTMLDivElement | null)[]>([]);
  const typed = useRef({ text: "", at: 0 });
  const current = ROLES.find((r) => r.value === value)!;
  const open = phase === "open";

  const show = () => {
    if (disabled) return;
    setActive(ROLES.findIndex((r) => r.value === value));
    setPhase("open");
  };

  const close = (refocus = true) => {
    setPhase((p) => (p === "open" ? (reduced ? "closed" : "closing") : p));
    if (refocus) trigger.current?.focus({ preventScroll: true });
  };

  const pick = (k: number) => {
    const role = ROLES[k];
    close();
    if (role && role.value !== value) onValueChange(role.value);
  };

  // Place the menu under the trigger, end-aligned, flipping above when there is no room below.
  useLayoutEffect(() => {
    if (phase === "closed") return;
    const place = () => {
      const t = trigger.current?.getBoundingClientRect();
      const w = wrapper.current;
      if (!t || !w) return;
      const below = t.bottom + 6;
      const above = t.top - 6 - w.offsetHeight;
      const flip = below + w.offsetHeight > innerHeight - 10 && above > 10;
      const x = Math.max(10, t.right - w.getBoundingClientRect().width);
      w.style.transform = `translate(${Math.round(x)}px, ${Math.round(flip ? above : below)}px)`;
      w.dataset.side = flip ? "top" : "bottom";
      list.current?.setAttribute("data-side", flip ? "top" : "bottom");
    };
    place();
    addEventListener("resize", place);
    addEventListener("scroll", place, true);
    return () => {
      removeEventListener("resize", place);
      removeEventListener("scroll", place, true);
    };
  }, [phase]);

  // Entrance: the menu drops in from a touch higher and smaller; the checked role's tick pops in after it.
  useLayoutEffect(() => {
    if (phase !== "open") return;
    options.current[active]?.focus({ preventScroll: true });
    if (reduced) return;
    list.current?.animate(
      [
        { opacity: 0, transform: "translateY(-6px) scale(0.97)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 200, easing: EASE_OUT },
    );
    list.current?.querySelector(`.${styles.roleCheck}`)?.animate(
      [
        { opacity: 0, transform: "scale(0.6)", filter: "blur(2px)" },
        { opacity: 1, transform: "none", filter: "blur(0px)" },
      ],
      { duration: 220, delay: 50, easing: EASE_OUT, fill: "backwards" },
    );
    // Keyed on the phase only: moving the highlight must not replay the entrance.
  }, [phase, reduced]);

  useLayoutEffect(() => {
    if (phase !== "closing") return;
    const a = list.current?.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-3px) scale(0.98)" },
      ],
      { duration: 120, easing: EASE_OUT, fill: "forwards" },
    );
    if (!a) return setPhase("closed");
    a.onfinish = () => setPhase((p) => (p === "closing" ? "closed" : p));
  }, [phase]);

  // Like a modal Radix select: the rest of the page is hidden from assistive tech and ignores the pointer while
  // the menu is open, and a press outside closes it.
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const before = body.style.pointerEvents;
    body.style.pointerEvents = "none";
    const hidden = hideOthers([wrapper.current, ...document.querySelectorAll("[aria-live]")]);
    const outside = (e: PointerEvent) => {
      if (wrapper.current?.contains(e.target as Node)) return;
      e.preventDefault();
      close();
    };
    document.addEventListener("pointerdown", outside, true);
    return () => {
      body.style.pointerEvents = before;
      for (const el of hidden) el.removeAttribute("aria-hidden");
      document.removeEventListener("pointerdown", outside, true);
    };
  }, [open]);

  const move = (k: number) => {
    const next = Math.max(0, Math.min(ROLES.length - 1, k));
    setActive(next);
    options.current[next]?.focus({ preventScroll: true });
  };

  const onListKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => move(active + 1),
      ArrowUp: () => move(active - 1),
      Home: () => move(0),
      End: () => move(ROLES.length - 1),
      Enter: () => pick(active),
      " ": () => pick(active),
      Escape: () => close(),
      Tab: () => {},
    };
    const run = keys[e.key];
    if (run) {
      e.preventDefault();
      e.stopPropagation();
      run();
      return;
    }
    if (e.key.length === 1 && /\S/.test(e.key)) {
      const now = performance.now();
      typed.current = { text: (now - typed.current.at < 1000 ? typed.current.text : "") + e.key.toLowerCase(), at: now };
      const hit = ROLES.findIndex((r) => r.label.toLowerCase().startsWith(typed.current.text));
      if (hit >= 0) move(hit);
    }
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        role="combobox"
        aria-controls={open ? listId : undefined}
        aria-expanded={open}
        aria-autocomplete="none"
        aria-label={aria["aria-label"]}
        dir="ltr"
        data-state={open ? "open" : "closed"}
        data-disabled={disabled ? "" : undefined}
        disabled={disabled}
        className={field ? `${styles.roleTrigger} ${styles.roleField}` : styles.roleTrigger}
        onClick={() => (open ? close() : show())}
        onKeyDown={(e) => {
          if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            show();
          }
        }}
      >
        <span className={styles.srOnly}>
          <span style={{ pointerEvents: "none" }}>{current.label}</span>
        </span>
        <span aria-hidden="true">
          <TextMorph text={current.label} reduced={reduced} />
        </span>
        <span aria-hidden="true" className={styles.roleChevron}>
          <ChevronDown />
        </span>
      </button>
      {phase !== "closed" &&
        createPortal(
          <div ref={wrapper} className={`${layerClass} ${styles.layer}`} dir="ltr">
            <div
              ref={list}
              id={listId}
              role="listbox"
              tabIndex={-1}
              dir="ltr"
              data-state={open ? "open" : "closed"}
              data-align="end"
              className={styles.roleMenu}
              onKeyDown={onListKey}
            >
              <div role="presentation">
                {ROLES.map((r, k) => {
                  const checked = r.value === value;
                  return (
                    <div
                      key={r.value}
                      ref={(el) => {
                        options.current[k] = el;
                      }}
                      role="option"
                      aria-labelledby={`${listId}-${r.value}`}
                      aria-selected={checked && k === active}
                      data-state={checked ? "checked" : "unchecked"}
                      data-highlighted={k === active ? "" : undefined}
                      tabIndex={-1}
                      className={styles.roleItem}
                      onPointerMove={() => k !== active && move(k)}
                      onClick={() => pick(k)}
                    >
                      <span className={styles.roleItemText}>
                        <span id={`${listId}-${r.value}`}>{r.label}</span>
                        <span className={styles.roleHint}>{r.hint}</span>
                      </span>
                      {checked && (
                        <span aria-hidden="true" className={styles.roleCheck}>
                          <Check />
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
