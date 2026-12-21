"use client";

import { command } from "../../lib/keyboard";
import { isComposing } from "@ui-sdk/core";
import { ScrollArea } from "@base-ui/react/scroll-area";
import {
  IconAdjustmentsHorizontal, IconChevronDown, IconCircleArrowUp, IconCommand, IconDots, IconLayoutSidebar, IconMoon,
  IconPlus, IconStack2, IconSun, IconUserCircle,
} from "@tabler/icons-react";
import { useEffect, useId, useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { CommandMenu, type CommandEntry } from "./command-menu";
import { Dropdown, Hint, type DropdownEntry } from "./hint";
import { Tour } from "./tour";
import "../../lib/pui-foundation.css";
import s from "./app-sidebar.module.css";
import theme from "./theme.module.css";

/** An icon component, such as a Tabler icon. The sidebar draws it beside a visible label and hides it from assistive tech. */
type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

/**
 * The five arrangements: the icon rail with the full panel, the panel alone, the rail with the panel folded to icons,
 * the rail alone, and the icon panel alone.
 */
export type AppSidebarLayout = "rail-panel" | "panel" | "rail-icons" | "rail" | "icons";

/** What each layout shows, and where the collapse button (or `[`) takes it. The rail alone has no collapse step. */
const LAYOUTS: Record<AppSidebarLayout, { rail: boolean; panel: "full" | "icons" | "none"; toggle?: AppSidebarLayout }> = {
  "rail-panel": { rail: true, panel: "full", toggle: "rail-icons" },
  panel: { rail: false, panel: "full", toggle: "icons" },
  "rail-icons": { rail: true, panel: "icons", toggle: "rail-panel" },
  rail: { rail: true, panel: "none" },
  icons: { rail: false, panel: "icons", toggle: "panel" },
};

export type AppSidebarTone = "blue" | "purple" | "green" | "cyan" | "orange" | "pink";

/** A destination in the icon rail. */
export interface AppSidebarSpace {
  id: string;
  label: string;
  icon: Icon;
  /** Opens the command menu instead of becoming the current space, and shows ⌘K in its tooltip. */
  command?: boolean;
}

/** A page nested under a panel row or a project. */
export interface AppSidebarSubpage {
  id: string;
  label: string;
  count?: number;
}

/** A row in the panel's top list or its Workspace section. Give it at most one of `count`, `add` and `children`. */
export interface AppSidebarPage {
  id: string;
  label: string;
  icon: Icon;
  count?: number;
  /** Shows a "New in …" button that opens the command menu. */
  add?: boolean;
  /** Folded under the row until the row or its chevron is pressed. */
  children?: readonly AppSidebarSubpage[];
}

export interface AppSidebarProject {
  id: string;
  label: string;
  icon: Icon;
  tone: AppSidebarTone;
  children?: readonly AppSidebarSubpage[];
}

export interface AppSidebarProps {
  /** Names in the workspace switcher; the first is the current workspace. */
  workspaces: readonly [string, ...string[]];
  spaces: readonly AppSidebarSpace[];
  pages: readonly AppSidebarPage[];
  workspacePages: readonly AppSidebarPage[];
  /** The starting project list. The sidebar keeps its own copy, since users sort it and create projects. */
  projects: readonly AppSidebarProject[];
  layout?: AppSidebarLayout;
  /** @default "rail-panel" */
  defaultLayout?: AppSidebarLayout;
  onLayoutChange?: (layout: AppSidebarLayout) => void;
  /** The rail's current space. */
  defaultSpace?: string;
  onSpaceChange?: (id: string) => void;
  /** The panel's current page, subpage or project. */
  defaultPage?: string;
  onPageChange?: (id: string) => void;
  /** Projects whose subpages start unfolded. */
  defaultOpenProjects?: readonly string[];
  onProjectCreate?: (name: string) => void;
  /** Picks the theme toggle's icon and label. @default "light" */
  colorScheme?: "light" | "dark";
  onColorSchemeChange?: (scheme: "light" | "dark") => void;
  /** Shows the product tour card and the Upgrade Plan link under the full panel. @default true */
  footer?: boolean;
  /** Listens on the window for `/` and ⌘K (command menu) and `[` (collapse). Turn off for all but one sidebar on a page. @default true */
  shortcuts?: boolean;
}

const TONES: Record<AppSidebarTone, string> = {
  blue: "var(--pui-tone-sky)",
  purple: "var(--pui-tone-orchid)",
  green: "var(--pui-tone-green)",
  cyan: "var(--pui-tone-teal)",
  orange: "var(--pui-tone-amber)",
  pink: "var(--pui-tone-rose)",
};

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

function Swatch({ project }: { project: Pick<AppSidebarProject, "icon" | "tone"> }) {
  return (
    <span className={s.swatch} style={{ "--tone": TONES[project.tone] } as CSSProperties} aria-hidden="true">
      <project.icon aria-hidden="true" />
    </span>
  );
}

/** Base UI's scroll area with Panelo's top fade, which deepens over the first 24px of scroll. */
function Scroller({ masked, children }: { masked: boolean; children: ReactNode }) {
  const fade = useRef<HTMLDivElement>(null);
  return (
    <ScrollArea.Root className={s.scroll} data-masked={masked || undefined}>
      <ScrollArea.Viewport
        className={s.viewport}
        onScroll={(event) => fade.current?.style.setProperty("--fade", String(Math.min(event.currentTarget.scrollTop / 24, 1)))}
      >
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      <div ref={fade} className={s.fade} aria-hidden="true">
        <div />
        <div />
        <div />
      </div>
      <ScrollArea.Scrollbar className={s.scrollbar}>
        <ScrollArea.Thumb className={s.thumb} />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}

/**
 * An icon rail and navigation panel in five layouts, with a command menu, collapsible sections and a project list.
 * The panel folds to icons with its toggle or `[`; the rail alone reopens it from its top button.
 */
export function AppSidebar({
  workspaces,
  spaces,
  pages,
  workspacePages,
  projects,
  layout: layoutProp,
  defaultLayout = "rail-panel",
  onLayoutChange,
  defaultSpace,
  onSpaceChange,
  defaultPage,
  onPageChange,
  defaultOpenProjects = [],
  onProjectCreate,
  colorScheme = "light",
  onColorSchemeChange,
  footer = true,
  shortcuts = true,
}: AppSidebarProps) {
  const id = useId();
  const [ownLayout, setOwnLayout] = useState(defaultLayout);
  const layout = layoutProp ?? ownLayout;
  const shape = LAYOUTS[layout];
  const [space, setSpace] = useState(defaultSpace);
  const [page, setPage] = useState(defaultPage);
  const [list, setList] = useState(projects);
  const [openProjects, setOpenProjects] = useState<ReadonlySet<string>>(() => new Set(defaultOpenProjects));
  const [openPages, setOpenPages] = useState<ReadonlySet<string>>(() => new Set());
  const [sections, setSections] = useState({ workspace: true, projects: true });
  const [adding, setAdding] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const opener = useRef<Element | null>(null);
  const created = useRef(0);
  const workspace = workspaces[0];
  const dark = colorScheme === "dark";
  const icons = shape.panel === "icons";

  const changeLayout = (next: AppSidebarLayout) => {
    setOwnLayout(next);
    onLayoutChange?.(next);
  };
  const openCommand = () => {
    opener.current = document.activeElement;
    setCommandOpen(true);
  };
  const togglePanel = () => {
    if (shape.toggle) changeLayout(shape.toggle);
  };
  const goTo = (next: string) => {
    setPage(next);
    onPageChange?.(next);
  };
  const chooseSpace = (next: string) => {
    setSpace(next);
    onSpaceChange?.(next);
  };
  const toggleTheme = () => onColorSchemeChange?.(dark ? "light" : "dark");
  const flip = (set: ReadonlySet<string>, key: string) => {
    const next = new Set(set);
    if (!next.delete(key)) next.add(key);
    return next;
  };
  // A new project borrows the look of the starting project at its position, cycling through them.
  const createProject = (label: string) => {
    const look = projects[list.length % projects.length] ?? { icon: IconStack2, tone: "blue" };
    const project: AppSidebarProject = { id: `${id}-new-${created.current++}`, label, icon: look.icon, tone: look.tone };
    setList([...list, project]);
    goTo(project.id);
    onProjectCreate?.(label);
  };

  // Subscribed again whenever the layout changes, so `togglePanel` always sees the current one.
  useEffect(() => {
    if (!shortcuts) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (isComposing(event)) return;
      if (event.defaultPrevented || event.altKey) return;
      if (command(event, "k")) {
        event.preventDefault();
        openCommand();
        return;
      }
      if (event.metaKey || event.ctrlKey || isTyping(event.target)) return;
      if (event.key === "/") {
        event.preventDefault();
        openCommand();
      } else if (event.key === "[" && LAYOUTS[layout].toggle) {
        event.preventDefault();
        togglePanel();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shortcuts, layout, onLayoutChange]);

  const commands: CommandEntry[] = [
    ...[...pages, ...workspacePages].map((entry): CommandEntry => ({
      key: entry.id,
      group: "Go to",
      label: entry.label,
      icon: <entry.icon aria-hidden="true" />,
      run: () => goTo(entry.id),
    })),
    ...list.map((project): CommandEntry => ({
      key: project.id,
      group: "Projects",
      label: project.label,
      icon: <Swatch project={project} />,
      run: () => goTo(project.id),
    })),
    { key: "theme", group: "Actions", label: `Switch to ${dark ? "light" : "dark"} mode`, icon: dark ? <IconSun aria-hidden="true" /> : <IconMoon aria-hidden="true" />, run: toggleTheme },
  ];
  if (shape.toggle) {
    commands.push({
      key: "panel",
      group: "Actions",
      label: icons ? "Expand sidebar" : "Collapse sidebar",
      icon: <IconLayoutSidebar aria-hidden="true" />,
      kbd: "[",
      run: togglePanel,
    });
  }

  const current = (key: string) => (page === key ? "page" : undefined);

  const subpages = (children: readonly AppSidebarSubpage[]) => (
    <ul className={s.subList}>
      {children.map((child) => (
        <li key={child.id}>
          <button type="button" className={s.subButton} aria-current={current(child.id)} onClick={() => goTo(child.id)}>
            <span className={s.label}>{child.label}</span>
            {child.count !== undefined && <span className={s.count}>{child.count}</span>}
          </button>
        </li>
      ))}
    </ul>
  );

  const pageRow = (entry: AppSidebarPage) => {
    const open = openPages.has(entry.id);
    const toggle = () => setOpenPages(flip(openPages, entry.id));
    return (
      <li key={entry.id}>
        <div className={s.row}>
          <button
            type="button"
            className={s.rowButton}
            aria-current={current(entry.id)}
            aria-expanded={entry.children ? open : undefined}
            onClick={entry.children ? toggle : () => goTo(entry.id)}
          >
            <entry.icon aria-hidden="true" />
            <span className={s.label}>{entry.label}</span>
          </button>
          {entry.count !== undefined && (
            <span className={s.trail}>
              <span className={s.count}>{entry.count}</span>
            </span>
          )}
          {entry.add && (
            <span className={s.trail}>
              <button type="button" className={s.mini} aria-label={`New in ${entry.label}`} onClick={openCommand}>
                <IconPlus aria-hidden="true" />
              </button>
            </span>
          )}
          {entry.children && (
            <span className={s.trail}>
              <button type="button" className={s.mini} aria-label={`${open ? "Fold" : "Unfold"} ${entry.label}`} onClick={toggle}>
                <IconChevronDown aria-hidden="true" className={s.chevron} />
              </button>
            </span>
          )}
        </div>
        {entry.children && open && subpages(entry.children)}
      </li>
    );
  };

  const projectRow = (project: AppSidebarProject) => {
    const open = openProjects.has(project.id);
    return (
      <li key={project.id}>
        <div className={s.row}>
          <button type="button" className={s.rowButton} aria-current={current(project.id)} onClick={() => goTo(project.id)}>
            <Swatch project={project} />
            <span className={s.label}>{project.label}</span>
          </button>
          {project.children && (
            <button
              type="button"
              className={`${s.mini} ${s.fold}`}
              aria-expanded={open}
              aria-label={`${open ? "Fold" : "Unfold"} ${project.label}`}
              onClick={() => setOpenProjects(flip(openProjects, project.id))}
            >
              <IconChevronDown aria-hidden="true" className={s.chevron} />
            </button>
          )}
        </div>
        {project.children && open && subpages(project.children)}
      </li>
    );
  };

  const section = (key: keyof typeof sections, title: string, menu: readonly DropdownEntry[], onAdd: () => void, rows: ReactNode) => (
    <section className={s.section} aria-labelledby={`${id}-${key}`}>
      <div className={s.sectionHead}>
        <button
          type="button"
          className={s.sectionTitle}
          aria-expanded={sections[key]}
          onClick={() => setSections({ ...sections, [key]: !sections[key] })}
        >
          <IconChevronDown aria-hidden="true" />
          <span id={`${id}-${key}`}>{title}</span>
        </button>
        <span className={s.sectionActions}>
          <Dropdown
            trigger={
              <button type="button" className={s.mini} aria-label={`${title} options`}>
                <IconDots aria-hidden="true" />
              </button>
            }
            entries={menu}
            side="bottom"
            align="end"
            width={160}
          />
          <button type="button" className={s.mini} aria-label={`Add to ${title}`} onClick={onAdd}>
            <IconPlus aria-hidden="true" />
          </button>
        </span>
      </div>
      {sections[key] && <ul className={s.sectionList}>{rows}</ul>}
    </section>
  );

  const folding = workspacePages.filter((entry) => entry.children).map((entry) => entry.id);

  const fullLists = (
    <>
      <ul className={s.topList}>{pages.map(pageRow)}</ul>
      {section(
        "workspace",
        "Workspace",
        [
          { label: "Expand all", onSelect: () => setOpenPages(new Set(folding)) },
          { label: "Collapse all", onSelect: () => setOpenPages(new Set()) },
        ],
        openCommand,
        workspacePages.map(pageRow),
      )}
      {section(
        "projects",
        "Projects",
        [
          { label: "Sort A–Z", onSelect: () => setList([...list].sort((a, b) => a.label.localeCompare(b.label))) },
          { label: "Fold all projects", onSelect: () => setOpenProjects(new Set()) },
        ],
        () => {
          setSections({ ...sections, projects: true });
          setAdding(true);
        },
        <>
          {list.map(projectRow)}
          {adding && (
            <li>
              <input
                autoFocus
                className={s.newProject}
                aria-label="New project name"
                placeholder="Project name, then Enter"
                onKeyDown={(event) => {
                  if (isComposing(event)) return;
                  if (event.key === "Escape") setAdding(false);
                  if (event.key !== "Enter") return;
                  const name = event.currentTarget.value.trim();
                  setAdding(false);
                  if (name) createProject(name);
                }}
                onBlur={() => setAdding(false)}
              />
            </li>
          )}
        </>,
      )}
    </>
  );

  const iconButton = (key: string, label: string, hint: string, glyph: ReactNode) => (
    <li key={key}>
      <Hint label={hint}>
        <button type="button" className={s.iconItem} aria-label={label} aria-current={current(key)} onClick={() => goTo(key)}>
          {glyph}
        </button>
      </Hint>
    </li>
  );
  const pageIcon = (entry: AppSidebarPage) =>
    iconButton(entry.id, entry.label, entry.count === undefined ? entry.label : `${entry.label} · ${entry.count}`, <entry.icon aria-hidden="true" />);

  const iconLists = (
    <>
      <ul className={s.topList}>{pages.map(pageIcon)}</ul>
      <div className={s.divider} aria-hidden="true" />
      <ul className={s.iconList}>{workspacePages.map(pageIcon)}</ul>
      <div className={s.divider} aria-hidden="true" />
      <ul className={s.iconList}>{list.map((project) => iconButton(project.id, project.label, project.label, <Swatch project={project} />))}</ul>
    </>
  );

  return (
    <aside className={`${theme.theme} ${s.root}`} aria-label={`${workspace} navigation`}>
      {shape.rail && (
        <nav className={s.rail} aria-label="Spaces">
          <div className={s.railTop}>
            {shape.panel === "none" ? (
              <Hint label="Show panel">
                <button type="button" className={s.railButton} aria-label="Show panel" onClick={() => changeLayout("rail-panel")}>
                  <IconStack2 aria-hidden="true" />
                </button>
              </Hint>
            ) : (
              <Hint label={workspace}>
                <button type="button" className={s.railButton} aria-label="Workspace home" onClick={() => spaces[0] && chooseSpace(spaces[0].id)}>
                  <IconStack2 aria-hidden="true" />
                </button>
              </Hint>
            )}
          </div>
          <ul className={s.railList}>
            {spaces.map((entry) => (
              <li key={entry.id}>
                <Hint label={entry.command ? `${entry.label} · ⌘K` : entry.label}>
                  <button
                    type="button"
                    className={s.railButton}
                    aria-label={entry.label}
                    aria-current={!entry.command && space === entry.id ? "page" : undefined}
                    onClick={entry.command ? openCommand : () => chooseSpace(entry.id)}
                  >
                    <entry.icon aria-hidden="true" />
                  </button>
                </Hint>
              </li>
            ))}
          </ul>
          <div className={s.railFoot}>
            <Hint label={dark ? "Light mode" : "Dark mode"}>
              <button type="button" className={s.railButton} aria-label={`Switch to ${dark ? "light" : "dark"} mode`} onClick={toggleTheme}>
                {dark ? <IconMoon aria-hidden="true" /> : <IconSun aria-hidden="true" />}
              </button>
            </Hint>
            <Dropdown
              trigger={
                <button type="button" className={s.railButton} aria-label="Account">
                  <IconUserCircle aria-hidden="true" />
                </button>
              }
              hint="Account"
              entries={[{ label: "Profile" }, { label: "Notifications" }, "separator", { label: "Sign out" }]}
              side="right"
              align="end"
              width={176}
            />
            <Hint label="Preferences">
              <a href="#preferences" className={s.railButton} aria-label="Preferences">
                <IconAdjustmentsHorizontal aria-hidden="true" />
              </a>
            </Hint>
            <span className={s.railAvatar} aria-hidden="true" />
          </div>
        </nav>
      )}
      {shape.panel !== "none" && (
        <div className={s.panel} data-collapsed={icons || undefined}>
          <div className={s.panelHead}>
            {!icons && (
              <Dropdown
                trigger={
                  <button type="button" className={s.workspace}>
                    <span className={s.avatar} aria-hidden="true" />
                    <span className={s.label}>{workspace}</span>
                    <IconChevronDown aria-hidden="true" />
                  </button>
                }
                entries={[...workspaces.map((name) => ({ label: name })), "separator", { label: "Create workspace" }]}
                side="bottom"
                align="start"
                width={208}
              />
            )}
            <Hint label={`${icons ? "Expand" : "Collapse"} sidebar · [`}>
              <button type="button" className={s.toggle} aria-label={`${icons ? "Expand" : "Collapse"} sidebar`} aria-expanded={!icons} onClick={togglePanel}>
                <IconLayoutSidebar aria-hidden="true" />
              </button>
            </Hint>
          </div>
          <div className={s.commandRow}>
            {icons ? (
              <Hint label="Command · /">
                <button type="button" className={`${s.iconItem} ${s.commandIcon}`} aria-label="Open command menu" onClick={openCommand}>
                  <IconCommand aria-hidden="true" />
                </button>
              </Hint>
            ) : (
              <button type="button" className={s.command} onClick={openCommand}>
                <IconCommand aria-hidden="true" />
                <span>Command</span>
                <kbd>/</kbd>
              </button>
            )}
          </div>
          <Scroller masked={!icons && footer}>
            <div className={s.content}>{icons ? iconLists : fullLists}</div>
          </Scroller>
          {!icons && footer && (
            <div className={s.footer}>
              <Tour workspace={workspace} />
              <a href="#upgrade" className={s.upgrade}>
                <IconCircleArrowUp aria-hidden="true" />
                Upgrade Plan
              </a>
            </div>
          )}
        </div>
      )}
      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} entries={commands} onCreate={createProject} opener={opener} />
    </aside>
  );
}
