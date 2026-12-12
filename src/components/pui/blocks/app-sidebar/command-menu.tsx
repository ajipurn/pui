import { usePuiPortalProps } from "../../theme/theme";
import { Dialog } from "@base-ui/react/dialog";
import { CornerDownLeft, FolderPlus, Search } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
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

/** A search box over every page, project and action. Typing filters by substring and always offers to create a project. */
export function CommandMenu({ open, onOpenChange, entries, onCreate, opener }: CommandMenuProps) {
  const portal = usePuiPortalProps();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  const typed = query.trim();
  const rows: Row[] = typed
    ? [
        ...entries.filter((entry) => entry.label.toLowerCase().includes(typed.toLowerCase())),
        { key: "create", group: "Create", label: `Create project “${typed}”`, icon: <FolderPlus />, run: () => onCreate(typed) },
      ]
    : [...entries];
  const selected = Math.min(active, rows.length - 1);

  useEffect(() => {
    document.getElementById(`${id}-${selected}`)?.scrollIntoView({ block: "nearest" });
  }, [id, selected]);

  const run = (row: Row) => {
    onOpenChange(false);
    row.run();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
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
            <Search />
            <input
              ref={input}
              className={p.input}
              role="combobox"
              aria-expanded="true"
              aria-controls={`${id}-list`}
              aria-activedescendant={rows.length ? `${id}-${selected}` : undefined}
              aria-label="Search commands"
              placeholder="Search or jump to…"
              autoComplete="off"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
            />
            <kbd className={p.esc}>Esc</kbd>
          </div>
          <ul id={`${id}-list`} role="listbox" aria-label="Commands" className={p.list}>
            {rows.map((row, i) => (
              <li key={row.key} role="presentation">
                {row.group !== rows[i - 1]?.group && <p className={p.group}>{row.group}</p>}
                <div
                  id={`${id}-${i}`}
                  role="option"
                  aria-selected={i === selected}
                  className={p.option}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(row)}
                >
                  {row.icon}
                  <span className={p.text}>{row.label}</span>
                  {row.kbd && <kbd>{row.kbd}</kbd>}
                  {i === selected && <CornerDownLeft className={p.enter} />}
                </div>
              </li>
            ))}
          </ul>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
