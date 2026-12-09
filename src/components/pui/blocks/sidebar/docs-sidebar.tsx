import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Avatar } from "./avatar";
import { Badge } from "./badge";
import { GROUPS, ORDER, VERSIONS, type Block, type Inline } from "./docs-sidebar-data";
import { PAGES } from "./docs-sidebar-pages";
import { Icon, PanelIcon } from "./icons";
import { Spring, Ticker, useReducedMotion } from "./motion";
import { isTypingTarget, useHeightToggle } from "./shared";
import { Swap, TextSwap } from "./swap";
import { Tooltip } from "./tooltip";
import s from "./docs-sidebar.module.css";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Below this width the navigation starts folded to its rail, and folds again when the frame shrinks past it. */
const AUTO_FOLD = 880;

export interface DocsSidebarProps {
  /** Start with the navigation collapsed to its icon rail. */
  defaultCollapsed?: boolean;
  /** Called when the navigation collapses or expands, from the toggle or the [ shortcut. */
  onCollapsedChange?: (collapsed: boolean) => void;
}

interface Match {
  page: string;
  title: string;
  /** The first section title that matched, shown under the page name. */
  section?: string;
}

const LATEST = VERSIONS[0];

/** Pages marked New exist only in the latest version. */
const inVersion = (page: { isNew?: boolean }, version: string) => version === LATEST || !page.isNew;

function search(query: string): Match[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  // A page matches by its own title, its group's title, or one of its section headings; only a heading match is shown.
  return GROUPS.flatMap((g) =>
    g.pages.flatMap((p) => {
      const named = p.title.toLowerCase().includes(q) || g.title.toLowerCase().includes(q);
      const section = named ? undefined : PAGES[p.id].sections.find((x) => x.title.toLowerCase().includes(q))?.title;
      return named || section ? [{ page: p.id, title: p.title, section }] : [];
    }),
  );
}

/**
 * A docs layout with a filterable nav tree, version switcher, page content with code blocks, and an
 * on this page outline that tracks scroll. The tree, pages, and versions are sample content.
 */
export function DocsSidebar({ defaultCollapsed = false, onCollapsedChange }: DocsSidebarProps) {
  const reduced = useReducedMotion();
  const ids = useId();
  const [current, setCurrent] = useState("verify-signatures");
  const [open, setOpen] = useState<Record<string, boolean>>({ start: true, webhooks: true });
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [query, setQuery] = useState("");
  /** Groups folded by hand while a filter is on; every matching group starts open. */
  const [shut, setShut] = useState<Record<string, boolean>>({});
  const [version, setVersion] = useState(VERSIONS[0]);
  /** Why the reader landed here after a version switch, shown until they move on. */
  const [moved, setMoved] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [status, setStatus] = useState("");
  const [active, setActive] = useState(PAGES["verify-signatures"].sections[0].id);
  const root = useRef<HTMLElement>(null);
  const sidebar = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const page = PAGES[current];
  const matches = search(query);
  const filtering = query.trim() !== "";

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "[" || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || isTypingTarget(e.target)) return;
      e.preventDefault();
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const go = (id: string) => {
    setMoved("");
    setCurrent(id);
    setActive(PAGES[id].sections[0].id);
    setStatus(PAGES[id].title);
    const group = GROUPS.find((g) => g.pages.some((p) => p.id === id))!;
    setOpen((o) => ({ ...o, [group.id]: true }));
    scroller.current?.scrollTo({ top: 0 });
  };

  // An older version drops the pages it lacks; reading one of them moves you to its group's first page.
  const pickVersion = (v: string) => {
    setVersion(v);
    const group = GROUPS.find((g) => g.pages.some((p) => p.id === current))!;
    const here = group.pages.find((p) => p.id === current)!;
    if (inVersion(here, v)) {
      setMoved("");
      return setStatus(`Showing ${v}`);
    }
    const fallback = group.pages.find((p) => inVersion(p, v))!;
    go(fallback.id);
    const why = `${here.title} isn't part of ${v}, so you're on ${fallback.title}.`;
    setMoved(why);
    setStatus(`Showing ${v}. ${why}`);
  };

  const filter = (value: string) => {
    setQuery(value);
    setShut({});
    const n = search(value).length;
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
      setActive(id);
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

  const order = ORDER.filter((p) => inVersion(p, version));
  const index = order.findIndex((p) => p.id === current);
  const prev = order[index - 1];
  const next = order[index + 1];

  return (
    <section ref={root} className={s.docs} aria-label="Halden API documentation">
      <div className={s.frame}>
        <div ref={sidebar} className={s.sidebar} data-rail={collapsed || undefined}>
          <div className={s.brand} data-rail-hidden="" inert={collapsed || undefined}>
            <span className={s.wordmark}>
              Halden <span>docs</span>
            </span>
            <div className={s.brandActions}>
              <VersionMenu version={version} reduced={reduced} onSelect={pickVersion} />
            </div>
          </div>
          <div className={s.navPanel}>
            <div className={s.navInner}>
              <div className={s.searchRow}>
                <div className={s.searchClip} data-rail-hidden="" inert={collapsed || undefined}>
                  <SearchField
                    id={`${ids}-search`}
                    tree={`${ids}-tree`}
                    value={query}
                    onChange={filter}
                    onEnter={() => matches[0] && go(matches[0].page)}
                    onDown={() => root.current?.querySelector<HTMLElement>("[data-nav-item]")?.focus()}
                  />
                </div>
                <Tooltip label={collapsed ? "Expand sidebar" : "Collapse sidebar"} enabled={collapsed}>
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
                </Tooltip>
              </div>
              <Tree
                id={`${ids}-tree`}
                current={current}
                open={open}
                rail={collapsed}
                matches={filtering ? matches : null}
                version={version}
                query={query}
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
                {version !== LATEST && (
                  <aside className={s.versionNote}>
                    <Icon name="info" />
                    <p>
                      {moved && <span className={s.moved}>{moved}</span>}
                      You're reading {version}. Version {LATEST.slice(1)} adds disputes and the Go SDK.
                    </p>
                    <button type="button" className={s.secondary} onClick={() => pickVersion(LATEST)}>
                      Use {LATEST}
                    </button>
                  </aside>
                )}
                <h2 id={`${ids}-${current}-title`} tabIndex={-1}>
                  {page.title}
                </h2>
                <p className={s.lede}>{page.lede}</p>
                <div className={s.byline}>
                  <Avatar person={page.author} />
                  <span className={s.bylineText}>
                    <strong>{page.author}</strong>
                    <span>Updated {page.updated}</span>
                  </span>
                  <CopyButton label="Copy link" plain text={`https://docs.halden.dev/${current}`} />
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

function InlineText({ parts }: { parts: Inline[] }) {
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

function BlockView({ block }: { block: Block }) {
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

interface SearchProps {
  id: string;
  tree: string;
  value: string;
  onChange: (v: string) => void;
  onEnter: () => void;
  onDown: () => void;
}

function SearchField({ id, tree, value, onChange, onEnter, onDown }: SearchProps) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className={s.field}>
      <label className={s.srOnly} htmlFor={id}>
        Search docs
      </label>
      <div className={s.fieldShell}>
        <Icon name="search" size={18} strokeWidth={2} />
        <input
          ref={input}
          id={id}
          className={s.input}
          type="search"
          placeholder="Search docs"
          aria-controls={tree}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onEnter();
            } else if (e.key === "Escape" && value) {
              e.preventDefault();
              onChange("");
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              onDown();
            }
          }}
        />
        <span className={s.clearSlot}>
          {value && (
            <button
              type="button"
              className={s.clear}
              aria-label="Clear search"
              onClick={() => {
                onChange("");
                input.current?.focus();
              }}
            >
              <Icon name="x" strokeWidth={2} />
            </button>
          )}
        </span>
      </div>
    </div>
  );
}

interface TreeProps {
  id: string;
  current: string;
  open: Record<string, boolean>;
  rail: boolean;
  matches: Match[] | null;
  version: string;
  shut: Record<string, boolean>;
  query: string;
  reduced: boolean;
  onOpen: (page: string) => void;
  onToggle: (group: string, value?: boolean) => void;
  onExpand: () => void;
  onClear: () => void;
}

/** The nav tree: arrows move between visible rows, Left and Right fold and unfold groups. */
function Tree({ id, current, open, rail, matches, version, shut, query, reduced, onOpen, onToggle, onExpand, onClear }: TreeProps) {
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
          <span>Check the spelling, or try a broader word like orders or refunds.</span>
          <button type="button" className={s.secondary} onClick={onClear}>
            Clear search
          </button>
        </div>
      </nav>
    );

  return (
    <nav ref={nav} className={s.nav} id={id} aria-label="Documentation" onKeyDown={onKey}>
      {GROUPS.map((g) => {
        const pages = (matches ? g.pages.filter((p) => matches.some((m) => m.page === p.id)) : g.pages).filter((p) => inVersion(p, version));
        if (matches && pages.length === 0) return null;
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
                    {p.isNew && <Badge tone="info">New</Badge>}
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
  icon: (typeof GROUPS)[number]["icon"];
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
      <Tooltip label={title} enabled={rail}>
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
          <Icon name={icon} className={s.groupIcon} />
          <span className={s.groupLabel}>{title}</span>
          {lit && (
            <>
              <span className={s.activeDot} />
              <span className={s.srOnly}>Contains the current page</span>
            </>
          )}
          <Icon name="chevron-right" size={14} className={s.chevron} />
        </button>
      </Tooltip>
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
function VersionMenu({ version, reduced, onSelect }: { version: string; reduced: boolean; onSelect: (v: string) => void }) {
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
            {VERSIONS.map((v) => (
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
