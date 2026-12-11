import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Badge } from "../../badge/badge";
import { Button } from "../../button/button";
import { SearchField } from "../../search-field/search-field";
import { Avatar } from "./avatar";
import { Icon, PanelIcon } from "./icons";
import type { SidebarPerson } from "./model";
import { Spring, Ticker, useReducedMotion } from "./motion";
import { useControllable, useFoldShortcut, useHeightToggle } from "./shared";
import { Swap, TextSwap } from "./swap";
import { Tip } from "./tip";
import s from "./docs-sidebar.module.css";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Below this width the navigation starts folded to its rail, and folds again when the frame shrinks past it. */
const AUTO_FOLD = 880;

/** The colour classes a code token can take; untyped text draws in the body colour. */
export type DocsToken = "punctuation" | "keyword" | "string" | "function" | "number" | "comment";
/** Running text, or a span of inline code. */
export type DocsInline = string | { code: string };
/** One block of a section: a paragraph, an info note, numbered steps, or a highlighted code sample. */
export type DocsBlock =
  | { kind: "p"; text: DocsInline[] }
  | { kind: "note"; text: DocsInline[] }
  | { kind: "steps"; items: DocsInline[][] }
  /** `title` is the file name in the header; "Source code" names the block by its language instead. */
  | { kind: "code"; title: string; lang: string; tokens: [DocsToken | null, string][] };

export interface DocsPage {
  id: string;
  title: string;
  /** Exists only in the latest version, and carries a New badge. */
  isNew?: boolean;
  lede: string;
  author: SidebarPerson;
  /** Shown as "Updated {updated}". */
  updated: string;
  /** Each section is a heading in the article and an entry in On this page. A page needs at least one. */
  sections: { id: string; title: string; blocks: DocsBlock[] }[];
}

export interface DocsGroup {
  id: string;
  title: string;
  icon: ReactNode;
  pages: DocsPage[];
  /** Starts open. The group holding the active page opens whatever this says. */
  defaultOpen?: boolean;
}

export interface DocsBrand {
  name: string;
  /** The lighter word after the name, such as "docs". */
  suffix?: string;
}

export interface DocsSidebarProps {
  brand: DocsBrand;
  /** Accessible name of the whole layout. Default "Documentation". */
  label?: string;
  /** The nav tree. Page ids must be unique across groups. */
  groups: DocsGroup[];
  /** Newest first. Leave it out to hide the version menu. */
  versions?: string[];
  version?: string;
  /** Default: the newest, `versions[0]`. */
  defaultVersion?: string;
  onVersionChange?: (version: string) => void;
  /** What the newest version adds, told to readers of an older one: "Version 4.12 adds disputes and the Go SDK." */
  latestNote?: string;
  /** The open page. */
  activeId?: string;
  /** Default: the first page. */
  defaultActiveId?: string;
  /** Called when the reader opens a page, including the page a version switch lands on. */
  onActiveIdChange?: (id: string, page: DocsPage) => void;
  /** The address "Copy link" copies. Without it there is no Copy link button. */
  pageUrl?: (page: DocsPage) => string;
  /** The line under "No pages match …". Default: "Check the spelling, or try a broader word." */
  searchHint?: string;
  /** Start with the navigation collapsed to its icon rail. */
  defaultCollapsed?: boolean;
  /** Called when the navigation collapses or expands, from the toggle or the [ shortcut. */
  onCollapsedChange?: (collapsed: boolean) => void;
  className?: string;
}

interface Match {
  page: string;
  title: string;
  /** The first section title that matched, shown under the page name. */
  section?: string;
}

function search(groups: DocsGroup[], query: string): Match[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  // A page matches by its own title, its group's title, or one of its section headings; only a heading match is shown.
  return groups.flatMap((g) =>
    g.pages.flatMap((p) => {
      const named = p.title.toLowerCase().includes(q) || g.title.toLowerCase().includes(q);
      const section = named ? undefined : p.sections.find((x) => x.title.toLowerCase().includes(q))?.title;
      return named || section ? [{ page: p.id, title: p.title, section }] : [];
    }),
  );
}

/**
 * A docs layout with a filterable nav tree, version switcher, page content with code blocks, and an
 * on this page outline that tracks scroll. The app passes the tree, pages, and versions.
 */
export function DocsSidebar({
  brand,
  label = "Documentation",
  groups,
  versions,
  version: versionProp,
  defaultVersion,
  onVersionChange,
  latestNote,
  activeId,
  defaultActiveId,
  onActiveIdChange,
  pageUrl,
  searchHint = "Check the spelling, or try a broader word.",
  defaultCollapsed = false,
  onCollapsedChange,
  className,
}: DocsSidebarProps) {
  const reduced = useReducedMotion();
  const ids = useId();
  const pages = groups.flatMap((g) => g.pages);
  const groupOf = (id: string) => groups.find((g) => g.pages.some((p) => p.id === id))!;
  const latest = versions?.[0];
  const [current, setOwnCurrent] = useControllable(activeId, defaultActiveId ?? pages[0].id);
  const [version, setOwnVersion] = useControllable(versionProp, defaultVersion ?? latest);
  /** Pages marked New exist only in the latest version. */
  const visible = (p: DocsPage) => version === latest || !p.isNew;
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.filter((g) => g.defaultOpen || g.pages.some((p) => p.id === current)).map((g) => [g.id, true])),
  );
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [query, setQuery] = useState("");
  /** Groups folded by hand while a filter is on; every matching group starts open. */
  const [shut, setShut] = useState<Record<string, boolean>>({});
  /** Why the reader landed on this page after a version switch, shown until they move on. */
  const [moved, setMoved] = useState<{ page: string; text: string } | null>(null);
  const [filterStatus, setFilterStatus] = useState("");
  const [status, setStatus] = useState("");
  /** The section in view, measured by the scroll spy; a page it hasn't measured starts at its first section. */
  const [spy, setSpy] = useState<{ page: string; section: string } | null>(null);
  const root = useRef<HTMLElement>(null);
  const sidebar = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const page = pages.find((p) => p.id === current)!;
  const active = spy?.page === current ? spy.section : page.sections[0].id;
  const matches = search(groups, query);
  const filtering = query.trim() !== "";

  // Whoever opens a page, the reader or the app, its group unfolds and the article starts at the top.
  const [shown, setShown] = useState(current);
  if (shown !== current) {
    setShown(current);
    setOpen((o) => ({ ...o, [groupOf(current).id]: true }));
  }
  useLayoutEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [current]);

  const width = useRef<{ spring: Spring; ticker: Ticker } | null>(null);
  if (!width.current) {
    const spring = new Spring(defaultCollapsed ? 0 : 1, 0.0005);
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      sidebar.current?.style.setProperty("--open", String(Math.round(spring.x * 10000) / 10000));
      return !spring.resting;
    });
    width.current = { spring, ticker };
  }
  useLayoutEffect(() => {
    const { spring, ticker } = width.current!;
    spring.target = collapsed ? 0 : 1;
    if (reduced || !root.current?.dataset.ready) {
      ticker.stop();
      spring.snap();
      sidebar.current?.style.setProperty("--open", String(spring.x));
      return;
    }
    ticker.kick();
  }, [collapsed, reduced]);
  useLayoutEffect(() => () => width.current?.ticker.stop(), []);

  // The frame folds the navigation on narrow widths, as a person would.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let wide = el.offsetWidth >= AUTO_FOLD;
    if (!wide) setCollapsed(true);
    const ro = new ResizeObserver(() => {
      const now = el.offsetWidth >= AUTO_FOLD;
      if (now !== wide) setCollapsed(!now);
      wide = now;
    });
    ro.observe(el);
    requestAnimationFrame(() => (el.dataset.ready = "1"));
    return () => ro.disconnect();
  }, []);

  const toggle = useCallback(() => {
    const next = !collapsed;
    setCollapsed(next);
    setStatus(next ? "Sidebar collapsed" : "Sidebar expanded");
    onCollapsedChange?.(next);
  }, [collapsed, onCollapsedChange]);

  useFoldShortcut(root, toggle);

  const go = (id: string) => {
    const to = pages.find((p) => p.id === id)!;
    setMoved(null);
    setOwnCurrent(id);
    setStatus(to.title);
    onActiveIdChange?.(id, to);
  };

  // An older version drops the pages it lacks; reading one of them moves you to its group's first page.
  const pickVersion = (v: string) => {
    setOwnVersion(v);
    onVersionChange?.(v);
    const inV = (p: DocsPage) => v === latest || !p.isNew;
    if (inV(page)) {
      setMoved(null);
      return setStatus(`Showing ${v}`);
    }
    const fallback = groupOf(current).pages.find(inV) ?? pages.find(inV)!;
    go(fallback.id);
    const why = `${page.title} isn't part of ${v}, so you're on ${fallback.title}.`;
    setMoved({ page: fallback.id, text: why });
    setStatus(`Showing ${v}. ${why}`);
  };

  const filter = (value: string) => {
    setQuery(value);
    setShut({});
    const n = search(groups, value).length;
    setFilterStatus(value.trim() ? (n ? `${n} ${n === 1 ? "page matches" : "pages match"} ${value.trim()}` : `No pages match ${value.trim()}`) : "");
  };

  // Scroll spy: one measurement per frame while the article scrolls.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const top = el.getBoundingClientRect().top + 80;
      let id = page.sections[0].id;
      for (const sec of page.sections) {
        const h = el.querySelector<HTMLElement>(`[data-section="${sec.id}"]`);
        if (h && h.getBoundingClientRect().top <= top) id = sec.id;
      }
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) id = page.sections[page.sections.length - 1].id;
      setSpy({ page: page.id, section: id });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [page]);

  const jump = (id: string) => {
    const el = scroller.current;
    const h = el?.querySelector<HTMLElement>(`[data-section="${id}"]`);
    if (!el || !h) return;
    el.scrollTo({ top: h.offsetTop - 36, behavior: reduced ? "auto" : "smooth" });
    h.querySelector("h3")?.focus({ preventScroll: true });
  };

  const order = pages.filter(visible);
  const index = order.findIndex((p) => p.id === current);
  const prev = order[index - 1];
  const next = order[index + 1];

  return (
    <section ref={root} data-fold-shortcut="" className={className ? `${s.docs} ${className}` : s.docs} aria-label={label}>
      <div className={s.frame}>
        <div ref={sidebar} className={s.sidebar} data-rail={collapsed || undefined}>
          <div className={s.brand} data-rail-hidden="" inert={collapsed || undefined}>
            <span className={s.wordmark}>
              {brand.name}
              {brand.suffix && (
                <>
                  {" "}
                  <span>{brand.suffix}</span>
                </>
              )}
            </span>
            {versions && version && (
              <div className={s.brandActions}>
                <VersionMenu versions={versions} version={version} reduced={reduced} onSelect={pickVersion} />
              </div>
            )}
          </div>
          <div className={s.navPanel}>
            <div className={s.navInner}>
              <div className={s.searchRow}>
                <div className={s.searchClip} data-rail-hidden="" inert={collapsed || undefined}>
                  <SearchField
                    id={`${ids}-search`}
                    label="Search docs"
                    hideLabel
                    size="sm"
                    placeholder="Search docs"
                    aria-controls={`${ids}-tree`}
                    autoComplete="off"
                    value={query}
                    onValueChange={filter}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        if (matches[0]) go(matches[0].page);
                      } else if (e.key === "Escape" && query) {
                        e.preventDefault();
                        filter("");
                      } else if (e.key === "ArrowDown") {
                        e.preventDefault();
                        root.current?.querySelector<HTMLElement>("[data-nav-item]")?.focus();
                      }
                    }}
                  />
                </div>
                <Tip label={collapsed ? "Expand sidebar" : "Collapse sidebar"} enabled={collapsed}>
                  <button
                    type="button"
                    className={s.railToggle}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-expanded={!collapsed}
                    aria-keyshortcuts="["
                    onClick={toggle}
                  >
                    <PanelIcon folded={collapsed} />
                  </button>
                </Tip>
              </div>
              <Tree
                id={`${ids}-tree`}
                groups={groups}
                current={current}
                open={open}
                rail={collapsed}
                matches={filtering ? matches : null}
                visible={visible}
                query={query}
                searchHint={searchHint}
                reduced={reduced}
                onOpen={go}
                shut={shut}
                onToggle={(g, value) =>
                  filtering ? setShut((o) => ({ ...o, [g]: value === undefined ? !o[g] : !value })) : setOpen((o) => ({ ...o, [g]: value ?? !o[g] }))
                }
                onExpand={() => setCollapsed(false)}
                onClear={() => filter("")}
              />
            </div>
          </div>
          <p className={s.srOnly} role="status" aria-live="polite">
            {filterStatus}
          </p>
        </div>
        <div className={s.main}>
          <Outline ids={ids} page={current} sections={page.sections} active={active} reduced={reduced} onJump={jump} />
          <div ref={scroller} className={s.scroller}>
            <Swap swapKey={current} reduced={reduced}>
              <article key={current} className={s.article} aria-labelledby={`${ids}-${current}-title`} data-swap-item="0">
                {latest && version !== latest && (
                  <aside className={s.versionNote}>
                    <Icon name="info" />
                    <p>
                      {moved?.page === current && <span className={s.moved}>{moved.text}</span>}
                      You're reading {version}.{latestNote && ` ${latestNote}`}
                    </p>
                    <Button size="sm" variant="secondary" onClick={() => pickVersion(latest)}>
                      Use {latest}
                    </Button>
                  </aside>
                )}
                <h2 id={`${ids}-${current}-title`} tabIndex={-1}>
                  {page.title}
                </h2>
                <p className={s.lede}>{page.lede}</p>
                <div className={s.byline}>
                  <Avatar person={page.author} />
                  <span className={s.bylineText}>
                    <strong>{page.author.name}</strong>
                    <span>Updated {page.updated}</span>
                  </span>
                  {pageUrl && <CopyButton label="Copy link" plain text={pageUrl(page)} />}
                </div>
                {page.sections.map((sec) => (
                  <section key={sec.id} className={s.section} data-section={sec.id} aria-labelledby={`${ids}-${current}-${sec.id}`}>
                    <h3 id={`${ids}-${current}-${sec.id}`} tabIndex={-1}>
                      {sec.title}
                    </h3>
                    {sec.blocks.map((b, i) => (
                      <BlockView key={i} block={b} />
                    ))}
                  </section>
                ))}
                <nav className={s.pager} aria-label="Previous and next page">
                  {prev && (
                    <button type="button" className={s.pagerLink} onClick={() => go(prev.id)}>
                      <span>
                        <Icon name="chevron-left" size={14} />
                        Previous
                      </span>
                      <strong>{prev.title}</strong>
                    </button>
                  )}
                  {next && (
                    <button type="button" className={`${s.pagerLink} ${s.pagerNext}`} onClick={() => go(next.id)}>
                      <span>
                        Next
                        <Icon name="chevron-right" size={14} />
                      </span>
                      <strong>{next.title}</strong>
                    </button>
                  )}
                </nav>
              </article>
            </Swap>
          </div>
        </div>
      </div>
      <p className={s.srOnly} role="status" aria-live="polite">
        {status}
      </p>
    </section>
  );
}

function InlineText({ parts }: { parts: DocsInline[] }) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          part
        ) : (
          <code key={i} className={s.inlineCode}>
            {part.code}
          </code>
        ),
      )}
    </>
  );
}

function BlockView({ block }: { block: DocsBlock }) {
  if (block.kind === "p")
    return (
      <p>
        <InlineText parts={block.text} />
      </p>
    );
  if (block.kind === "note")
    return (
      <aside className={s.note}>
        <Icon name="info" />
        <p>
          <InlineText parts={block.text} />
        </p>
      </aside>
    );
  if (block.kind === "steps")
    return (
      <ol className={s.steps}>
        {block.items.map((item, i) => (
          <li key={i}>
            <InlineText parts={item} />
          </li>
        ))}
      </ol>
    );
  const source = block.tokens.map((t) => t[1]).join("");
  return (
    <div className={s.code}>
      <section className={s.codeBlock} aria-label={`${block.title === "Source code" ? block.lang : block.title} source code`}>
        <header className={s.codeHeader}>
          <div className={s.codeFile}>
            <Icon name="file-code-corner" />
            <span className={s.filename}>
              <span aria-hidden="true">{block.title}</span>
              <span className={s.srOnly}>{block.title}</span>
            </span>
            <span className={s.language}>{block.lang}</span>
          </div>
          <CopyButton label="Copy code" text={source} />
        </header>
        <pre className={s.pre} tabIndex={0} aria-label="Selectable source code">
          <code>
            {block.tokens.map(([type, text], i) =>
              type ? (
                <span key={i} className={s[type]}>
                  {text}
                </span>
              ) : (
                text
              ),
            )}
          </code>
        </pre>
      </section>
    </div>
  );
}

/** Copies on click and swaps its word to Copied for a moment; the result is announced. */
function CopyButton({ label, text, plain }: { label: string; text: string; plain?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      ok = false;
    }
    setState(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1600);
  };
  const word = state === "copied" ? "Copied" : state === "failed" ? "Failed" : label;
  return (
    <>
      <button type="button" className={`${s.copy}${plain ? ` ${s.copyPlain}` : ""}`} aria-label={label} data-copy-state={state} onClick={copy}>
        <span className={s.copyGlyph} aria-hidden="true">
          <Icon name={state === "copied" ? "check" : "copy"} />
        </span>
        <span className={s.copyWord} aria-hidden="true">
          {word}
        </span>
      </button>
      <span className={s.srOnly} role="status" aria-live="polite">
        {state === "idle" ? "" : `${label}: ${word}`}
      </span>
    </>
  );
}

interface TreeProps {
  id: string;
  groups: DocsGroup[];
  current: string;
  open: Record<string, boolean>;
  rail: boolean;
  matches: Match[] | null;
  visible: (page: DocsPage) => boolean;
  shut: Record<string, boolean>;
  query: string;
  searchHint: string;
  reduced: boolean;
  onOpen: (page: string) => void;
  onToggle: (group: string, value?: boolean) => void;
  onExpand: () => void;
  onClear: () => void;
}

/** The nav tree: arrows move between visible rows, Left and Right fold and unfold groups. */
function Tree({ id, groups, current, open, rail, matches, visible, shut, query, searchHint, reduced, onOpen, onToggle, onExpand, onClear }: TreeProps) {
  const nav = useRef<HTMLElement>(null);
  const onKey = (e: ReactKeyboardEvent) => {
    const items = [...(nav.current?.querySelectorAll<HTMLElement>("[data-nav-item]") ?? [])].filter((el) => !el.closest("[inert]"));
    const at = items.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    const el = items[at];
    const group = el.dataset.group;
    let next: HTMLElement | undefined;
    if (e.key === "ArrowDown") next = items[at + 1];
    else if (e.key === "ArrowUp") next = items[at - 1];
    else if (e.key === "Home") next = items[0];
    else if (e.key === "End") next = items[items.length - 1];
    else if (e.key === "ArrowLeft") {
      if (group && el.getAttribute("aria-expanded") === "true") onToggle(group, false);
      else if (!group) next = el.closest("[data-group-wrap]")?.querySelector<HTMLElement>("[data-group]") ?? undefined;
    } else if (e.key === "ArrowRight") {
      if (group && el.getAttribute("aria-expanded") === "false") onToggle(group, true);
      else if (group) next = items[at + 1];
    } else return;
    e.preventDefault();
    next?.focus();
  };

  if (matches && matches.length === 0)
    return (
      <nav ref={nav} className={s.nav} id={id} aria-label="Documentation">
        <div className={s.empty}>
          <p>No pages match “{query.trim()}”</p>
          <span>{searchHint}</span>
          <Button size="sm" variant="secondary" className={s.emptyAction} onClick={onClear}>
            Clear search
          </Button>
        </div>
      </nav>
    );

  return (
    <nav ref={nav} className={s.nav} id={id} aria-label="Documentation" onKeyDown={onKey}>
      {groups.map((g) => {
        const pages = (matches ? g.pages.filter((p) => matches.some((m) => m.page === p.id)) : g.pages).filter(visible);
        if (pages.length === 0) return null;
        const holds = g.pages.some((p) => p.id === current);
        const expanded = matches ? !shut[g.id] : !!open[g.id];
        return (
          <Group
            key={g.id}
            id={`${id}-${g.id}`}
            group={g.id}
            title={g.title}
            icon={g.icon}
            expanded={expanded && !rail}
            lit={holds && (!expanded || rail)}
            rail={rail}
            reduced={reduced}
            onToggle={() => {
              if (rail) {
                onExpand();
                onToggle(g.id, true);
              } else onToggle(g.id);
            }}
          >
            {pages.map((p) => {
              const m = matches?.find((x) => x.page === p.id);
              return (
                <li key={p.id}>
                  <button type="button" className={s.page} data-nav-item="true" data-page={p.id} aria-current={current === p.id ? "page" : undefined} onClick={() => onOpen(p.id)}>
                    {current === p.id && <span className={s.pageHighlight} />}
                    <span className={s.pageText}>
                      <span className={s.pageTitle}>
                        <Mark text={p.title} query={query} />
                      </span>
                      {m?.section && (
                        <span className={s.pageSection}>
                          <Mark text={m.section} query={query} />
                        </span>
                      )}
                    </span>
                    {p.isNew && (
                      <Badge tone="info" size="sm">
                        New
                      </Badge>
                    )}
                  </button>
                </li>
              );
            })}
          </Group>
        );
      })}
    </nav>
  );
}

function Mark({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  const at = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className={s.mark}>{text.slice(at, at + q.length)}</mark>
      {text.slice(at + q.length)}
    </>
  );
}

interface GroupProps {
  id: string;
  group: string;
  title: string;
  icon: ReactNode;
  expanded: boolean;
  lit: boolean;
  rail: boolean;
  reduced: boolean;
  onToggle: () => void;
  children: ReactNode;
}

function Group({ id, group, title, icon, expanded, lit, rail, reduced, onToggle, children }: GroupProps) {
  const body = useRef<HTMLDivElement>(null);
  // A folded group drops its pages from the DOM once it has closed.
  const [mounted, setMounted] = useState(expanded);
  if (expanded && !mounted) setMounted(true);
  useHeightToggle(body, expanded, reduced, 420, (open) => !open && setMounted(false));
  return (
    <div className={s.groupInner} data-group-wrap="">
      <Tip label={title} enabled={rail}>
        <button
          type="button"
          className={s.groupButton}
          data-nav-item="true"
          data-group={group}
          aria-expanded={expanded}
          aria-controls={expanded ? id : undefined}
          onClick={onToggle}
        >
          {lit && <span className={s.groupHighlight} />}
          <span className={s.groupIcon} aria-hidden="true">
            {icon}
          </span>
          <span className={s.groupLabel}>{title}</span>
          {lit && (
            <>
              <span className={s.activeDot} />
              <span className={s.srOnly}>Contains the current page</span>
            </>
          )}
          <Icon name="chevron-right" size={14} className={s.chevron} />
        </button>
      </Tip>
      <div ref={body}>
        {mounted && (
          <ul className={s.pages} id={id}>
            {children}
          </ul>
        )}
      </div>
    </div>
  );
}

interface OutlineProps {
  ids: string;
  page: string;
  sections: { id: string; title: string }[];
  active: string;
  reduced: boolean;
  onJump: (id: string) => void;
}

/** On this page: the indicator glides to the section in view; below 740px it folds into a bar above the article. */
function Outline({ ids, page, sections, active, reduced, onJump }: OutlineProps) {
  const body = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const placed = useRef(false);
  const current = sections.find((x) => x.id === active) ?? sections[0];

  useLayoutEffect(() => {
    const link = body.current?.querySelector<HTMLElement>(`[data-outline="${active}"]`);
    const ind = indicator.current;
    if (!link || !ind) return;
    const y = link.offsetTop;
    const h = link.offsetHeight;
    if (!placed.current || reduced) {
      ind.style.transform = y ? `translateY(${y}px)` : "none";
      ind.style.height = `${h}px`;
      placed.current = true;
      return;
    }
    const from = getComputedStyle(ind);
    ind.animate([{ transform: from.transform, height: from.height }, { transform: `translateY(${y}px)`, height: `${h}px` }], { duration: 360, easing: EASE });
    ind.style.transform = y ? `translateY(${y}px)` : "none";
    ind.style.height = `${h}px`;
  }, [active, page, reduced]);

  return (
    <div className={s.outline}>
      <button type="button" className={s.outlineToggle} aria-expanded={open} aria-controls={`${ids}-outline`} aria-label={`On this page, ${current.title}`} onClick={() => setOpen((o) => !o)}>
        <Icon name="table-of-contents" />
        <span className={s.togglePrefix} aria-hidden="true">
          On this page
        </span>
        <span className={s.currentSection} aria-hidden="true">
          <TextSwap text={current.title} reduced={reduced} />
        </span>
        <Icon name="chevron-down" className={s.toggleChevron} />
      </button>
      <div className={s.outlinePanel} id={`${ids}-outline`} data-open={open}>
        <nav className={s.outlineNav} aria-label="On this page">
          <p className={s.outlineTitle} aria-hidden="true">
            On this page
          </p>
          <div ref={body} className={s.outlineBody}>
            <span ref={indicator} className={s.indicator} aria-hidden="true" />
            <ol className={s.outlineList}>
              {sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${ids}-${page}-${sec.id}`}
                    data-outline={sec.id}
                    aria-current={sec.id === active ? "location" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      onJump(sec.id);
                    }}
                  >
                    {sec.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
      </div>
    </div>
  );
}

/** The version switcher: a small menu of builds with the current one checked. */
function VersionMenu({ versions, version, reduced, onSelect }: { versions: string[]; version: string; reduced: boolean; onSelect: (v: string) => void }) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scheme, setScheme] = useState<string>();
  useLayoutEffect(() => {
    const m = menu.current;
    const b = button.current;
    if (!open || !m || !b) return;
    setScheme(getComputedStyle(b).colorScheme);
    const r = b.getBoundingClientRect();
    m.style.left = `${Math.round(r.right - m.offsetWidth)}px`;
    m.style.top = `${Math.round(r.bottom + 6)}px`;
    m.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    if (!reduced) m.animate([{ opacity: 0, transform: "translateY(-4px) scale(0.97)" }, { opacity: 1, transform: "none" }], { duration: 200, easing: EASE });
  }, [open, reduced]);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node) && !button.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  const onKey = (e: ReactKeyboardEvent) => {
    const items = [...(menu.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])];
    const at = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") items[(at + 1) % items.length]?.focus();
    else if (e.key === "ArrowUp") items[at <= 0 ? items.length - 1 : at - 1]?.focus();
    else if (e.key === "Escape") close();
    else if (e.key === "Tab") setOpen(false);
    else if ((e.key === "Enter" || e.key === " ") && at >= 0) items[at].click();
    else return;
    if (e.key !== "Tab") e.preventDefault();
  };
  return (
    <div role="group" aria-label="Documentation version">
      <button ref={button} type="button" className={s.versionTrigger} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen((o) => !o)}>
        <span className={s.versionLabel}>
          <TextSwap text={version} reduced={reduced} />
        </span>
        <Icon name="chevron-down" size={15} strokeWidth={1.8} className={s.versionChevron} />
      </button>
      {open &&
        createPortal(
          <div ref={menu} id={id} className={s.menu} role="menu" aria-label="Documentation version" tabIndex={-1} style={{ colorScheme: scheme }} onKeyDown={onKey}>
            {versions.map((v) => (
              <div
                key={v}
                role="menuitemradio"
                aria-checked={v === version}
                tabIndex={-1}
                className={s.menuItem}
                onPointerMove={(e) => e.currentTarget.focus()}
                onClick={() => {
                  close();
                  if (v !== version) onSelect(v);
                }}
              >
                <span>{v}</span>
                {v === version && <Icon name="check" />}
              </div>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
}
