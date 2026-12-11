// From Panelo UI (https://www.paneloui.com), MIT License. See THIRD_PARTY_NOTICES.md.
// pui: Tailwind classes, including the ones cn() computes, are plain CSS in resource-sidebar.module.css, with Panelo's theme tokens scoped to the sidebar as --rs-*;
// every list comes from props (the sample lists live in src/demos/data/resource-sidebar.ts); tooltips and the More flyout are pui's Tooltip and
// DropdownMenu; sizes follow pui's control scale; row ids are unique per sidebar.
"use client";

import { useEffect, useId, useRef, useState, type ComponentType, type KeyboardEvent, type PointerEvent, type ReactElement, type ReactNode, type SVGProps } from "react";
import { MoreHorizontal, PanelLeft, PanelLeftOpen, Plus } from "@keyline-icons/react";

import { DropdownMenu } from "../../dropdown-menu/dropdown-menu";
import { Tooltip } from "../../tooltip/tooltip";
import "../../lib/pui-foundation.css";
import { ScrollArea } from "./scroll-area";
import s from "./resource-sidebar.module.css";

/* -------------------------------------------------------------------------- */
/*  Resource sidebar: an icon rail for the app's spaces beside a panel for the */
/*  current one. The panel holds a title, the space's pages (with a "More"    */
/*  flyout for the rest), scrolling sections of entries and a footer action.  */
/*                                                                            */
/*  - Hide the panel from its header button, "[" or by choosing; bring it     */
/*    back from the rail (the top button, or any space).                      */
/*  - Drag its edge (or focus it and use the arrow keys) to resize it;        */
/*    double-click the edge to reset.                                         */
/*  - Below `overlayBelow` px of viewport (or with `layout="overlay"`) it     */
/*    floats over the page instead of pushing it, and closes on Escape, a     */
/*    click outside, or a choice.                                             */
/*  Every list, label and size is a prop; either half can be left out.        */
/* -------------------------------------------------------------------------- */

export type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** An icon on the rail: a space of the app, or an action like "New". */
export type RailItem = {
  id: string;
  label: string;
  icon: Icon;
  /** Shows a small unread dot. */
  dot?: boolean;
  /** Draws the icon on a round chip, for actions rather than spaces. */
  action?: boolean;
};

/** A page in the panel's main navigation. */
export type NavItem = { id: string; label: string; icon: Icon; count?: number };

/** An entry in a section: a name with an emoji (or any short text) or an icon, and an optional count. */
export type ListItem = { id: string; label: string; emoji?: string; icon?: Icon; count?: number };

/** A titled, scrolling group of entries under the pages. `onAdd` replaces the default "add an untitled entry". */
export type Section = { id: string; label: string; items: ListItem[]; addLabel?: string; onAdd?: () => void };

type PanelState = "open" | "hidden";

export type ResourceSidebarProps = {
  /** Panel heading. */
  title?: string;
  /** Extra buttons in the panel header, before the hide button. */
  headerActions?: ReactNode;
  /** Rail icons in groups (a gap goes between groups). Left out or `false`, there is no rail and the panel always shows. */
  rail?: RailItem[][] | false;
  /** Rail icons pinned to the bottom, above the account. */
  railFooter?: RailItem[];
  /** Runs for rail items marked `action` (like "New"). */
  onRailAction?: (id: string) => void;
  /** The mark at the top of the rail. While the panel is hidden, a "Show panel" button takes its place. */
  brand?: ReactNode;
  /** The account button at the foot of the rail. */
  account?: ReactNode;
  /** The panel's main pages. */
  nav?: NavItem[];
  /** Pages behind "More", in groups split by a rule. An empty array hides "More". */
  more?: NavItem[][];
  moreLabel?: string;
  /** Scrolling sections under the pages, or `false` for none. */
  sections?: Section[] | false;
  /** A pinned action under the sections, or `false`. */
  footer?: NavItem | false;
  onFooter?: () => void;
  /** Panel visibility, uncontrolled or controlled. */
  defaultPanel?: PanelState;
  panel?: PanelState;
  onPanelChange?: (panel: PanelState) => void;
  /** Show the header's hide button. With a rail it defaults to on. */
  collapsible?: boolean;
  /** The selected rail space. Defaults to the first rail item that isn't an action. */
  defaultSpace?: string;
  space?: string;
  onSpaceChange?: (id: string) => void;
  /** The selected page or entry. Defaults to the first page. */
  defaultActive?: string;
  active?: string;
  onActiveChange?: (id: string) => void;
  /** Panel width in px, uncontrolled or controlled. */
  defaultWidth?: number;
  width?: number;
  onWidthChange?: (width: number) => void;
  /** Let people drag the panel's edge to resize it, between `minWidth` and `maxWidth`. */
  resizable?: boolean;
  minWidth?: number;
  maxWidth?: number;
  /** `auto` docks the panel and floats it over the page below `overlayBelow`; `docked` and `overlay` force one. */
  layout?: "auto" | "docked" | "overlay";
  /** With `layout="auto"`, the viewport width (px) below which the panel floats over the page. */
  overlayBelow?: number;
  /** Row height: pui's sm control height (32px), or xs (24px) when compact. */
  density?: "default" | "compact";
  /** Listen for "[" to show and hide the panel. Give it to one sidebar per page. */
  shortcuts?: boolean;
  className?: string;
  railClassName?: string;
  panelClassName?: string;
};

const RAIL = 56;

/** Joins class names, skipping empty ones. */
const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");

/** Controlled when `value` is given, otherwise keeps its own state; either way `onChange` hears about it. */
function useControllable<T>(value: T | undefined, initial: T, onChange?: (next: T) => void) {
  const [own, setOwn] = useState(initial);
  const current = value ?? own;
  const set = (next: T) => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };
  return [current, set] as const;
}

/** True while the viewport is narrower than `below` px. */
function useNarrow(below: number | false) {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    if (below === false) return setNarrow(false);
    const query = window.matchMedia(`(max-width: ${below - 0.02}px)`);
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [below]);
  return narrow;
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function ResourceSidebar({
  title = "Resources",
  headerActions,
  rail = false,
  railFooter = [],
  onRailAction,
  brand = <BrandMark />,
  account = <AccountMark />,
  nav = [],
  more = [],
  moreLabel = "More",
  sections = false,
  footer = false,
  onFooter,
  defaultPanel = "open",
  panel: panelProp,
  onPanelChange,
  collapsible,
  defaultSpace,
  space: spaceProp,
  onSpaceChange,
  defaultActive,
  active: activeProp,
  onActiveChange,
  defaultWidth = 260,
  width: widthProp,
  onWidthChange,
  resizable = false,
  minWidth = 220,
  maxWidth = 400,
  layout = "auto",
  overlayBelow = 768,
  density = "default",
  shortcuts = false,
  className,
  railClassName,
  panelClassName,
}: ResourceSidebarProps) {
  const [panel, setPanel] = useControllable(panelProp, defaultPanel, onPanelChange);
  const [space, setSpace] = useControllable(spaceProp, defaultSpace ?? (rail ? rail.flat().find((item) => !item.action)?.id : undefined) ?? "", onSpaceChange);
  const [active, setActiveState] = useControllable(activeProp, defaultActive ?? nav[0]?.id ?? "", onActiveChange);
  const [width, setWidth] = useControllable(widthProp, defaultWidth, onWidthChange);
  const [added, setAdded] = useState<Record<string, ListItem[]>>({});
  const [dragging, setDragging] = useState(false);
  const root = useRef<HTMLElement>(null);
  // Row ids are per sidebar, so two sidebars with the same sections (like the preview's) never share one.
  const rowId = `resource-sidebar${useId()}`;
  const showButton = useRef<HTMLButtonElement>(null);

  const hasRail = rail !== false;
  const narrow = useNarrow(hasRail && layout === "auto" ? overlayBelow : false);
  // Without a rail nothing could bring a hidden panel back, so it always shows.
  const open = !hasRail || panel === "open";
  const overlay = hasRail && (layout === "overlay" || narrow);
  const canHide = hasRail && (collapsible ?? true);
  const w = clamp(width, minWidth, maxWidth);

  const show = () => setPanel("open");
  const hide = (refocus = false) => {
    setPanel("hidden");
    if (refocus) requestAnimationFrame(() => showButton.current?.focus());
  };
  // In overlay mode, choosing a page also puts the panel away, like a mobile menu.
  const setActive = (id: string) => {
    setActiveState(id);
    if (overlay) hide();
  };

  // Entering overlay mode starts closed, so a phone never opens on a page-covering panel.
  const wasNarrow = useRef(narrow);
  useEffect(() => {
    if (narrow && !wasNarrow.current && panel === "open") setPanel("hidden");
    wasNarrow.current = narrow;
  });

  // "[" toggles; in overlay mode Escape and a click outside close.
  useEffect(() => {
    if (!hasRail) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName));
      // A menu or tooltip open in the sidebar takes Escape first (Radix marks it handled).
      if (overlay && open && e.key === "Escape") return e.defaultPrevented ? undefined : hide(true);
      if (!shortcuts || typing || e.metaKey || e.ctrlKey || e.altKey || e.key !== "[") return;
      e.preventDefault();
      if (open) hide();
      else show();
    };
    const onPointer = (e: globalThis.PointerEvent) => {
      if (overlay && open && root.current && !root.current.contains(e.target as Node) && !(e.target as Element).closest?.('[role="menu"]')) hide();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  });

  // Edge drag: pointer capture keeps the drag going outside the handle; RTL flips the direction.
  const startResize = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const handle = e.currentTarget;
    handle.setPointerCapture(e.pointerId);
    const startX = e.clientX;
    const startW = w;
    const dir = getComputedStyle(handle).direction === "rtl" ? -1 : 1;
    setDragging(true);
    const move = (ev: globalThis.PointerEvent) => setWidth(clamp(startW + (ev.clientX - startX) * dir, minWidth, maxWidth));
    const end = () => {
      setDragging(false);
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", end);
      handle.removeEventListener("pointercancel", end);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  };
  const resizeKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1;
    const step = e.shiftKey ? 48 : 16;
    const next = { ArrowRight: w + step * dir, ArrowLeft: w - step * dir, Home: minWidth, End: maxWidth }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setWidth(clamp(next, minWidth, maxWidth));
  };

  const addTo = (section: Section) => {
    if (section.onAdd) return section.onAdd();
    const list = added[section.id] ?? [];
    const n = list.length + 1;
    const item: ListItem = { id: `${section.id}-untitled-${n}`, label: n > 1 ? `Untitled ${n}` : "Untitled", emoji: "📁" };
    setAdded((all) => ({ ...all, [section.id]: [...list, item] }));
    setActiveState(item.id);
    // Next frame, once the row exists: bring it into view at the end of its section.
    requestAnimationFrame(() => document.getElementById(`${rowId}-${item.id}`)?.scrollIntoView({ block: "nearest" }));
  };
  const moreActive = more.flat().find((item) => item.id === active);

  const body = (
    <>
      {/* Header */}
      <div className={s.header}>
        <h2 className={s.title}>{title}</h2>
        {headerActions}
        {canHide ? (
          <Tip label="Hide panel · [" side="bottom">
            <button type="button" aria-label="Hide panel" onClick={() => hide(true)} className={cx(s.iconButton, s.hideButton)}>
              <PanelLeft className={s.icon} aria-hidden />
            </button>
          </Tip>
        ) : null}
      </div>

      <ScrollArea fade="var(--rs-background)" className={s.scroll}>
        <div className={s.scrollBody}>
          <nav aria-label={title}>
            <ul className={s.list}>
              {nav.map((item) => (
                <li key={item.id}>
                  <Row icon={<item.icon className={s.icon} aria-hidden />} label={item.label} count={item.count} current={active === item.id} onSelect={() => setActive(item.id)} />
                </li>
              ))}
              {more.length ? (
                <li>
                  {/* Beside the row when there's room; under it in overlay mode, where the panel fills the screen. Not modal, so the list
                      keeps scrolling and the rail keeps its hover and tooltips while the flyout is open. */}
                  <DropdownMenu
                    side={overlay ? "bottom" : "right"}
                    align="start"
                    modal={false}
                    items={more.flatMap((group, i) =>
                      group.map((item, j) => ({
                        label: item.label,
                        icon: <item.icon className={s.icon} aria-hidden />,
                        current: active === item.id,
                        onSelect: () => setActive(item.id),
                        separatorBefore: i > 0 && j === 0,
                      })),
                    )}
                    trigger={
                      <button type="button" aria-label={moreActive ? `${moreLabel}, ${moreActive.label} selected` : moreLabel} className={cx(s.row, s.more, moreActive && s.moreSelected)}>
                        <Glyph>{moreActive ? <moreActive.icon className={s.icon} aria-hidden /> : <MoreHorizontal className={s.icon} aria-hidden />}</Glyph>
                        <span className={s.truncate}>{moreActive ? moreActive.label : moreLabel}</span>
                      </button>
                    }
                  />
                </li>
              ) : null}
            </ul>
          </nav>

          {(sections || []).map((section) => {
            const addLabel = section.addLabel ?? `Add to ${section.label}`;
            return (
              <section key={section.id} aria-label={section.label} className={s.section}>
                <div className={s.sectionHead}>
                  <h3 className={s.sectionTitle}>{section.label}</h3>
                  <Tip label={addLabel} side="bottom">
                    <button type="button" aria-label={addLabel} onClick={() => addTo(section)} className={cx(s.iconButton, s.addButton)}>
                      <Plus className={s.icon} aria-hidden />
                    </button>
                  </Tip>
                </div>
                <ul className={s.list}>
                  {[...section.items, ...(added[section.id] ?? [])].map((item) => (
                    <li key={item.id} id={`${rowId}-${item.id}`}>
                      <Row
                        icon={item.icon ? <item.icon className={s.icon} aria-hidden /> : <span className={s.emoji}>{item.emoji}</span>}
                        label={item.label}
                        count={item.count}
                        current={active === item.id}
                        onSelect={() => setActive(item.id)}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </ScrollArea>

      {footer ? (
        <div className={s.footer}>
          <button type="button" onClick={onFooter} className={cx(s.row, s.footerAction)}>
            <Glyph>
              <footer.icon className={s.icon} aria-hidden />
            </Glyph>
            <span className={s.truncate}>{footer.label}</span>
          </button>
        </div>
      ) : null}

      {resizable && !overlay ? (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize panel"
          aria-valuemin={minWidth}
          aria-valuemax={maxWidth}
          aria-valuenow={Math.round(w)}
          tabIndex={0}
          onPointerDown={startResize}
          onKeyDown={resizeKey}
          onDoubleClick={() => setWidth(defaultWidth)}
          className={s.resize}
        >
          <span aria-hidden className={cx(s.resizeLine, dragging && s.resizeLineDragging)} />
        </div>
      ) : null}
    </>
  );

  return (
    <aside ref={root} aria-label={`${title} navigation`} className={cx(s.root, density === "compact" && s.compact, !overlay && s.clipped, className)}>
      {hasRail ? (
        <nav aria-label="Spaces" style={{ width: RAIL }} className={cx(s.rail, railClassName)}>
          <div className={s.railTop}>
            {open ? (
              brand
            ) : (
              <Tip label={shortcuts ? "Show panel · [" : "Show panel"}>
                <button ref={showButton} type="button" aria-label="Show panel" aria-expanded={false} onClick={show} className={cx(s.iconButton, s.showButton)}>
                  <PanelLeftOpen className={s.icon} aria-hidden />
                </button>
              </Tip>
            )}
          </div>
          <div className={s.railGroups}>
            {rail.map((group, i) => (
              <ul key={i} className={s.railList}>
                {group.map((item) => (
                  <li key={item.id}>
                    <RailButton
                      item={item}
                      current={!item.action && space === item.id}
                      onSelect={() => {
                        if (item.action) return onRailAction?.(item.id);
                        // Choosing a space always shows its panel.
                        setSpace(item.id);
                        if (!open) show();
                      }}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <ul className={cx(s.railList, s.railFoot)}>
            {railFooter.map((item) => (
              <li key={item.id}>
                <RailButton
                  item={item}
                  current={!item.action && space === item.id}
                  onSelect={() => {
                    if (item.action) return onRailAction?.(item.id);
                    setSpace(item.id);
                    if (!open) show();
                  }}
                />
              </li>
            ))}
            <li>{account}</li>
          </ul>
        </nav>
      ) : null}

      {!hasRail ? (
        <div style={{ width: w }} className={cx(s.panel, s.panelAlone, panelClassName)}>
          {body}
        </div>
      ) : overlay ? (
        // Floats over the page from the rail's edge; kept mounted so it can animate, inert while closed.
        <div
          inert={!open}
          style={{ width: `min(${w}px, calc(100vw - ${RAIL + 16}px))`, insetInlineStart: RAIL }}
          className={cx(s.panel, s.railSurface, s.overlay, !open && s.overlayClosed, panelClassName)}
        >
          {body}
        </div>
      ) : (
        // Docked: the wrapper's width animates between 0 and the panel's; the clip lets the shadow fall on the rail.
        <div style={{ width: open ? w : 0 }} className={cx(s.dock, !dragging && s.dockAnimated)}>
          <div inert={!open} style={{ width: w }} className={cx(s.panel, s.railSurface, s.docked, panelClassName)}>
            {body}
          </div>
        </div>
      )}
    </aside>
  );
}

/* ---------------------------------- Parts ---------------------------------- */

/** The 18px slot every row's icon or emoji sits in, so labels line up whatever the glyph. */
function Glyph({ children }: { children: ReactNode }) {
  return <span className={s.glyph}>{children}</span>;
}

function Row({ icon, label, count, current, onSelect }: { icon: ReactNode; label: string; count?: number; current: boolean; onSelect: () => void }) {
  return (
    <button type="button" aria-current={current ? "page" : undefined} onClick={onSelect} className={s.row}>
      <Glyph>{icon}</Glyph>
      <span className={s.label}>{label}</span>
      {count !== undefined ? <span className={s.count}>{count}</span> : null}
    </button>
  );
}

function RailButton({ item, current, onSelect }: { item: RailItem; current: boolean; onSelect: () => void }) {
  return (
    <Tip label={item.label}>
      <button
        type="button"
        aria-label={item.dot ? `${item.label}, unread` : item.label}
        aria-current={current ? "page" : undefined}
        onClick={onSelect}
        className={cx(s.railButton, !item.action && s.railSpace)}
      >
        {item.action ? (
          <span className={s.chip}>
            <item.icon className={s.chipIcon} strokeWidth={2.25} aria-hidden />
          </span>
        ) : (
          <item.icon className={s.icon} aria-hidden />
        )}
        {item.dot ? <span aria-hidden className={s.dot} /> : null}
      </button>
    </Tip>
  );
}

function Tip({ label, side = "right", children }: { label: string; side?: "right" | "bottom"; children: ReactElement }) {
  return (
    <Tooltip content={label} side={side}>
      {children}
    </Tooltip>
  );
}

/** The default mark: a ring. Pass `brand` for your own. */
function BrandMark() {
  return <span aria-hidden className={s.brand} />;
}

/** The default account: a dark tile with a ring. Pass `account` for an avatar menu. */
function AccountMark() {
  return (
    <button type="button" aria-label="Account" className={s.account}>
      <span aria-hidden className={s.accountTile}>
        <span className={s.accountRing} />
      </span>
    </button>
  );
}
