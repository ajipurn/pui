import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Button } from "../button/button";
import type { StepKind, WorkflowApp, WorkflowCatalogItem } from "./model";
import { APP_MARKS, Plus, Search } from "./marks";
import { Fold } from "./motion";
import styles from "./ai-workflow.module.css";

const KIND_LABEL: Record<StepKind, string> = { trigger: "Trigger", ai: "AI step", action: "Action", branch: "Branch" };
const OFFSET = 6;
const appOf = (app: WorkflowApp) => (typeof app === "string" ? APP_MARKS[app] : app);

/**
 * The add step command menu: a search field that owns focus (a combobox pointing at the highlighted
 * option) over a listbox of compact rows with app marks and 1 to 9 shortcuts.
 */
export function AddMenu({ label, items, disabled, onAdd }: { label: string; items: WorkflowCatalogItem[]; disabled: boolean; onAdd: (item: WorkflowCatalogItem) => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();

  const q = query.trim().toLowerCase();
  const shown = q ? items.filter((i) => [i.title, appOf(i.app).name, i.detail ?? ""].some((t) => t.toLowerCase().includes(q))) : items;

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };
  const pick = (item: WorkflowCatalogItem | undefined) => {
    if (!item) return;
    onAdd(item);
    close();
  };

  useLayoutEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    input.current?.focus({ preventScroll: true });
  }, [open]);

  // Sits above the button, right edges aligned; flips below when there is no room above.
  useLayoutEffect(() => {
    const el = menu.current;
    const b = button.current;
    if (!open || !el || !b) return;
    let raf = 0;
    const place = () => {
      const r = b.getBoundingClientRect();
      const h = el.offsetHeight;
      const above = r.top - OFFSET - h >= 0;
      el.dataset.side = above ? "top" : "bottom";
      el.style.translate = `${Math.max(8, r.right - el.offsetWidth)}px ${above ? r.top - OFFSET - h : r.bottom + OFFSET}px`;
      raf = requestAnimationFrame(place);
    };
    place();
    return () => cancelAnimationFrame(raf);
  });

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menu.current?.contains(t) && !button.current?.contains(t)) close(false);
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (shown.length) setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      pick(shown[active]);
    } else if (!q && /^[1-9]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      pick(shown[Number(e.key) - 1]);
    } else if (e.key === "Tab") close(false);
  };

  return (
    <>
      <Button
        ref={button}
        type="button"
        variant="ghost"
        size="sm"
        className={styles.addButton}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-state={open ? "open" : "closed"}
        disabled={disabled}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <Plus />
        <span className={styles.addLabel}>{label}</span>
      </Button>
      {open &&
        createPortal(
          <div ref={menu} className={styles.menu} role="dialog" aria-label={label} onKeyDown={onKeyDown}>
            <div className={styles.search}>
              <Search />
              <input
                ref={input}
                className={styles.searchInput}
                placeholder="Search apps and actions"
                aria-label="Search steps"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={shown.length ? `${listId}-${active}` : undefined}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
              />
            </div>
            <Fold>
              <ul id={listId} className={styles.options} role="listbox" aria-label="Steps">
                {shown.map((item, i) => (
                  <li
                    key={item.title + item.detail}
                    id={`${listId}-${i}`}
                    className={styles.option}
                    role="option"
                    aria-selected={i === active}
                    data-active={i === active || undefined}
                    onPointerMove={() => setActive(i)}
                    onClick={() => pick(item)}
                  >
                    <span className={styles.mark}>{appOf(item.app).mark}</span>
                    <span className={styles.optionTitle}>{item.title}</span>
                    <span className={styles.optionMeta}>
                      {q ? KIND_LABEL[item.kind] : i < 9 ? <kbd className={styles.kbd}>{i + 1}</kbd> : null}
                    </span>
                  </li>
                ))}
                {shown.length === 0 && <li className={styles.noMatch}>No steps match</li>}
              </ul>
            </Fold>
          </div>,
          document.body,
        )}
    </>
  );
}
