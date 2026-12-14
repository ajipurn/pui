import { useOptionWindow } from "../../lib/use-option-window";
import { inputHints, isComposing } from "@ui-sdk/core";
import { usePuiPortalProps } from "../../theme/theme";
import { Dialog } from "@base-ui/react/dialog";
import { IconCornerDownLeft, IconFolderPlus, IconSearch } from "@tabler/icons-react";
import { useMemo, useId, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import p from "./popup.module.css";
import theme from "./theme.module.css";

export interface CommandEntry {
  key: string;
  group: "Go to" | "Projects" | "Actions";
  label: string;
  icon: ReactNode;
  /** A shortcut shown at the end of the row. */
  kbd?: string;
  run: () => void;
}

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entries: readonly CommandEntry[];
  /** Called with the typed name when the user picks "Create project". */
  onCreate: (name: string) => void;
  /** The element that had focus when the menu opened; focus goes back to it on close, or stays put when it was the page. */
  opener: RefObject<Element | null>;
}

type Row = Omit<CommandEntry, "group"> & { group: CommandEntry["group"] | "Create" };

// Headers occupy a row in the scroll window, but never count as commands.
function CommandList({ id, rows, selected, setActive, run }: {
  id: string;
  rows: readonly Row[];
  selected: number;
  setActive: (index: number) => void;
  run: (row: Row) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const { slots, positions } = useMemo(() => {
    const slots: (number | string)[] = [];
    const positions = rows.map((row, index) => {
      if (row.group !== rows[index - 1]?.group) slots.push(row.group);
      return slots.push(index) - 1;
    });
    return { slots, positions };
  }, [rows]);
  const { listStyle, mapOptions } = useOptionWindow(scroller, slots.length, positions[selected] ?? -1);

  return (
    <div ref={scroller} id={`${id}-list`} role="listbox" aria-label="Commands" className={p.list}>
      <div style={listStyle}>
        {mapOptions(slots, (slot, index, style) => {
          if (typeof slot === "string") {
            return <p key={`group-${index}`} className={p.group} style={style} aria-hidden>{slot}</p>;
          }
          const row = rows[slot];
          return (
            <div
              key={row.key}
              style={style}
              id={`${id}-${slot}`}
              role="option"
              aria-selected={slot === selected}
              aria-posinset={slot + 1}
              aria-setsize={rows.length}
              className={p.option}
              onMouseMove={() => setActive(slot)}
              onClick={() => run(row)}
            >
              {row.icon}
              <span className={p.text}>{row.label}</span>
              {row.kbd && <kbd>{row.kbd}</kbd>}
              {slot === selected && <IconCornerDownLeft aria-hidden="true" className={p.enter} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** A search box over every page, project and action. Typing filters by substring and always offers to create a project. */
export function CommandMenu({ open, onOpenChange, entries, onCreate, opener }: CommandMenuProps) {
  const portal = usePuiPortalProps();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  const typed = query.trim();
  const rows = useMemo<readonly Row[]>(() => {
    if (!typed) return entries;
    const needle = typed.toLowerCase();
    return [
      ...entries.filter(entry => entry.label.toLowerCase().includes(needle)),
      { key: "create", group: "Create", label: `Create project “${typed}”`, icon: <IconFolderPlus aria-hidden="true" />, run: () => onCreate(typed) },
    ];
  }, [entries, typed, onCreate]);
  const selected = Math.min(active, rows.length - 1);

  const run = (row: Row) => {
    onOpenChange(false);
    row.run();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (isComposing(event)) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive(Math.max(0, Math.min(rows.length - 1, selected + step)));
    } else if (event.key === "Enter" && rows[selected]) {
      event.preventDefault();
      run(rows[selected]);
    }
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(isOpen) => {
        if (isOpen) return;
        setQuery("");
        setActive(0);
      }}
    >
      <Dialog.Portal {...portal}>
        <Dialog.Backdrop className={p.backdrop} />
        <Dialog.Popup
          className={`${theme.theme} ${p.dialog} ${p.command}`}
          initialFocus={input}
          finalFocus={() => {
            const el = opener.current;
            return el instanceof HTMLElement && el.isConnected && el !== document.body ? el : false;
          }}
        >
          <Dialog.Title className={p.srOnly}>Command menu</Dialog.Title>
          <div className={p.search}>
            <IconSearch aria-hidden="true" />
            <input
              ref={input}
              className={p.input}
              role="combobox"
              aria-expanded="true"
              aria-controls={`${id}-list`}
              aria-activedescendant={rows.length ? `${id}-${selected}` : undefined}
              aria-label="Search commands"
              placeholder="Search or jump to…"
              {...inputHints("search")}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
            />
            <kbd className={p.esc}>Esc</kbd>
          </div>
          <CommandList id={id} rows={rows} selected={selected} setActive={setActive} run={run} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
