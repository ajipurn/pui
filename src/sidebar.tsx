import { ariaKeyshortcuts, formatShortcut, inputHints, isComposing } from "@ui-sdk/core";
import { memo, useEffect, useRef, useState, type RefObject } from "react";
import {
  IconAdjustmentsHorizontal, IconBox, IconBrainCircuit, IconCalendarEvent, IconChartBar, IconChartPie, IconChevronDown,
  IconClick, IconCreditCard, IconFilter, IconFold, IconFolder, IconForms, IconLayoutSidebar, IconLoader, IconMarquee2,
  IconPackages, IconPalette, IconSearch, IconSelector, IconSparkles, IconStack2, IconToggleLeft, IconUpload, IconX,
  type TablerIcon,
} from "@tabler/icons-react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { ENTRIES, GROUPS, type DemoKey, type Entry } from "./catalog";
import { SCROLLBARS } from "./scrollbars";

const categoryIcons: Record<string, TablerIcon> = {
  Buttons: IconClick, "Text fields": IconForms, Selects: IconFilter, "Toggles and choices": IconToggleLeft,
  Sliders: IconAdjustmentsHorizontal, Pickers: IconCalendarEvent, Inputs: IconUpload, "Menus and navigation": IconLayoutSidebar,
  Overlays: IconMarquee2, Disclosure: IconStack2, Feedback: IconLoader, "Data and charts": IconChartPie,
  AI: IconBrainCircuit, "Characters and effects": IconSparkles, Analytics: IconChartBar, "AI and agents": IconPackages,
  Billing: IconCreditCard, Navigation: IconLayoutSidebar, Workspace: IconFolder,
};

/** Every foldable category in the sidebar, as `kind/category`. */
const CATEGORY_IDS = [...new Set(ENTRIES.flatMap((e) => (e.category ? [`${e.kind}/${e.category}`] : [])))];

/** Runs of consecutive entries that share a category, in list order. */
function byCategory(entries: Entry[]) {
  const runs: { category?: string; entries: Entry[] }[] = [];
  for (const entry of entries) {
    const last = runs.at(-1);
    if (last && last.category === entry.category) last.entries.push(entry);
    else runs.push({ category: entry.category, entries: [entry] });
  }
  return runs;
}

type SidebarProps = {
  current: DemoKey;
  open: boolean;
  searchRef: RefObject<HTMLInputElement | null>;
  /** Closes the drawer; picking the page already shown changes no hash, so the hash listener can't. */
  onNavigate: () => void;
};

export const Sidebar = memo(function Sidebar({ current, open, searchRef, onNavigate }: SidebarProps) {
  const [query, setQuery] = useState("");
  /** Collapsed categories, as `kind/category`. */
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set(CATEGORY_IDS.slice(1)));
  const activeRef = useRef<HTMLAnchorElement>(null);
  const q = query.trim().toLowerCase();
  const matches = q
    ? ENTRIES.filter((e) => e.label.toLowerCase().includes(q) || e.key.includes(q) || e.category?.toLowerCase().includes(q))
    : ENTRIES;

  useEffect(() => {
    const active = activeRef.current;
    const group = active?.closest<HTMLElement>("[data-category]")?.dataset.category;
    if (group) setCollapsed((previous) => {
      if (!previous.has(group)) return previous;
      const next = new Set(previous);
      next.delete(group);
      return next;
    });
    const frame = requestAnimationFrame(() => active?.scrollIntoView({ block: "nearest" }));
    return () => cancelAnimationFrame(frame);
  }, [current, open]);

  const toggle = (id: string) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  const allCollapsed = CATEGORY_IDS.every((id) => collapsed.has(id));
  const foldLabel = allCollapsed ? "Expand all" : "Collapse all";

  function navigate() {
    setQuery("");
    onNavigate();
  }

  const links = (entries: Entry[]) => (
    <ul>
      {entries.map((e) => (
        <li key={e.key}>
          <a
            ref={e.key === current ? activeRef : undefined}
            href={`#${e.key}`}
            className="nav-link"
            onClick={navigate}
            aria-current={e.key === current ? "page" : undefined}
          >
            {e.key === "theme" && <IconPalette size={17} aria-hidden />}
            {e.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <aside className="sidebar" data-open={open}>
      <div className="sidebar-tools">
        <div className="sidebar-search">
          <IconSearch size={16} aria-hidden="true" />
          <input
            ref={searchRef}
            {...inputHints("search")}
            type="search"
            aria-keyshortcuts={ariaKeyshortcuts("meta+k ctrl+k")}
            placeholder="Search docs…"
            aria-label="Search components"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (isComposing(event)) return;
              if (event.key === "Enter" && matches[0]) {
                location.hash = matches[0].key;
                navigate();
              }
              if (event.key === "Escape") {
                event.stopPropagation();
                if (query) setQuery("");
                else event.currentTarget.blur();
              }
            }}
          />
          {query ? <button className="icon-btn" type="button" aria-label="Clear search" onClick={() => { setQuery(""); searchRef.current?.focus(); }}><IconX aria-hidden="true" size={14} /></button> : <kbd>{formatShortcut("mod+k")}</kbd>}
        </div>
      </div>
      <OverlayScrollbarsComponent element="nav" aria-label="Components" className="sidebar-scroll" options={SCROLLBARS}>
        {GROUPS.map((group) => {
          const items = matches.filter((e) => e.kind === group.kind);
          if (!items.length) return null;
          return (
            <section key={group.kind} className="nav-kind" aria-label={group.label}>
              <h2 className="nav-kind-head">
                {group.label}
                {items.length > 1 && <span className="nav-count">{items.length}</span>}
                {group.kind === "component" && !q && (
                  <button type="button" className="icon-btn" aria-label={foldLabel} title={foldLabel}
                    onClick={() => setCollapsed(allCollapsed ? new Set() : new Set(CATEGORY_IDS))}>
                    {allCollapsed ? <IconSelector aria-hidden="true" size={16} /> : <IconFold aria-hidden="true" size={16} />}
                  </button>
                )}
              </h2>
              {byCategory(items).map(({ category, entries }) => {
                if (!category) return <div key="all">{links(entries)}</div>;
                const id = `${group.kind}/${category}`;
                const Icon = categoryIcons[category] ?? IconBox;
                const expanded = q !== "" || !collapsed.has(id);
                return (
                  <div key={id} className="nav-group" data-category={id}>
                    <button type="button" className="nav-group-head" aria-label={`${category} (${entries.length})`} aria-expanded={expanded} onClick={() => toggle(id)}>
                      <Icon size={16} aria-hidden />
                      {category}
                      <IconChevronDown size={14} className="nav-chevron" aria-hidden />
                    </button>
                    <div hidden={!expanded}>{links(entries)}</div>
                  </div>
                );
              })}
            </section>
          );
        })}
        {!matches.length && <p className="nav-empty">Nothing matches “{query.trim()}”.</p>}
      </OverlayScrollbarsComponent>
    </aside>
  );
});
