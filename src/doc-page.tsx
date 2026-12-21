import { Suspense, lazy, useEffect, useMemo, useRef, useState, type ComponentType, type CSSProperties, type RefObject } from "react";
import { version } from "../package.json";
import {
  IconArrowLeft, IconArrowRight, IconArrowUp, IconChevronRight, IconCode, IconDeviceDesktop, IconDeviceMobile, IconEye,
  IconRotate,
} from "@tabler/icons-react";
import { PuiTheme, type PuiThemeOptions } from "./components/pui/theme/theme";
import { ENTRIES, type Entry } from "./catalog";
import { CodeBlock, CopyButton } from "./code-block";
import { importFor, installFor, summaries } from "./reference";

type Section = { id: string; label: string };

/** Additional states and recipes for the current component. */
const EXAMPLE_DEMOS: Record<string, ComponentType> = Object.fromEntries(
  Object.entries(import.meta.glob<{ Examples: ComponentType }>("./demos/*-examples.tsx")).map(([path, load]) => [
    path.slice("./demos/".length, -"-examples.tsx".length),
    lazy(async () => ({ default: (await load()).Examples })),
  ]),
);

function sectionsFor(hasExamples: boolean): Section[] {
  return [{ id: "preview", label: "Preview" }, ...(hasExamples ? [{ id: "examples", label: "Examples" }] : []), { id: "install", label: "Install" }];
}

const TABS = [
  { id: "preview", label: "Preview", Icon: IconEye },
  { id: "code", label: "Code", Icon: IconCode },
] as const;

export default function DocPage({ entry, Demo, settings }: { entry: Entry; Demo: ComponentType; settings: PuiThemeOptions }) {
  const Examples = EXAMPLE_DEMOS[entry.key];
  const sections = useMemo(() => sectionsFor(Boolean(Examples)), [Examples]);
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<"full" | "mobile">("full");
  const [run, setRun] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  useSpecimenSize(frameRef, measureRef, tab === "preview");
  const Source = useMemo(() => lazy(async () => (await import("./demo-source")).loadSource(entry.key)), [entry.key]);
  const installLine = installFor(entry.key);
  const folder = entry.kind === "component" ? "" : entry.kind + "s/";
  const index = ENTRIES.indexOf(entry);
  const prev = ENTRIES[index - 1];
  const next = ENTRIES[index + 1];

  return (
    <div className="doc" data-kind={entry.kind}>
      <main className="doc-main">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={`#${ENTRIES.find((e) => e.kind === entry.kind)!.key}`}>{entry.group}</a>
          <IconChevronRight size={14} aria-hidden="true" />
          {entry.category && (
            <>
              <a href={`#${ENTRIES.find((e) => e.kind === entry.kind && e.category === entry.category)!.key}`}>{entry.category}</a>
              <IconChevronRight size={14} aria-hidden="true" />
            </>
          )}
          <span aria-current="page">{entry.label}</span>
        </nav>
        <div className="doc-head">
          <div>
            <div className="doc-title-row">
              <h1 className="doc-title">{entry.label}</h1>
              <span className="doc-lead"><code>ajipurn/pui/{entry.key}</code></span>
            </div>
            <p className="doc-lead">{summaries[entry.key]}</p>
          </div>
          <CopyButton text={installLine} label="Copy command" />
        </div>

        <section id="preview" className="doc-section specimen" aria-label="Preview">
          <div className="specimen-bar">
            <div
              role="tablist"
              aria-label="View"
              className="seg"
              style={{ "--i": TABS.findIndex((t) => t.id === tab) } as CSSProperties}
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                const step = event.key === "ArrowRight" ? 1 : -1;
                const next = TABS[(TABS.findIndex((t) => t.id === tab) + step + TABS.length) % TABS.length].id;
                setTab(next);
                document.getElementById(`tab-${next}`)?.focus();
              }}
            >
              {TABS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  id={`tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  aria-controls="doc-panel"
                  tabIndex={tab === id ? 0 : -1}
                  onClick={() => setTab(id)}
                >
                  <Icon size={14} aria-hidden="true" /> {label}
                </button>
              ))}
            </div>
            {tab === "preview" && (
              <div className="doc-tools">
                <span className="measure" ref={measureRef} title="Rendered size of the demo" />
                <button type="button" className="icon-btn" aria-label="Replay" title="Replay" onClick={() => setRun((n) => n + 1)}>
                  <IconRotate aria-hidden="true" size={16} />
                </button>
                <div className="seg" role="group" aria-label="Preview width" style={{ "--i": viewport === "full" ? 0 : 1 } as CSSProperties}>
                  <button type="button" aria-label="Full width" title="Full width" aria-pressed={viewport === "full"} onClick={() => setViewport("full")}>
                    <IconDeviceDesktop aria-hidden="true" size={16} />
                  </button>
                  <button type="button" aria-label="Phone width" title="Phone width" aria-pressed={viewport === "mobile"} onClick={() => setViewport("mobile")}>
                    <IconDeviceMobile aria-hidden="true" size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
          <div id="doc-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
            {tab === "preview" ? (
              <PuiTheme className="stage marks" data-viewport={viewport} {...settings}>
                <div className="stage-frame" ref={frameRef}>
                  <Suspense fallback={null}>
                    <Demo key={run} />
                  </Suspense>
                </div>
              </PuiTheme>
            ) : (
              <Suspense fallback={<div className="loading" role="status" aria-label="Loading source" />}>
                <Source />
              </Suspense>
            )}
          </div>
        </section>

        {Examples && (
          <section id="examples" className="doc-section">
            <h2>Examples</h2>
            <PuiTheme className="stage marks" {...settings}>
              <div className="stage-frame">
                <Suspense fallback={null}>
                  <Examples />
                </Suspense>
              </div>
            </PuiTheme>
          </section>
        )}

        <section id="install" className="doc-section">
          <h2>Install</h2>
          <CodeBlock title="Terminal" code={installLine} />
          <CodeBlock title="app.tsx" code={importFor(entry.key)} />
          <p className="source-path">Source <code>src/components/pui/{folder}{entry.key}/{entry.key}.tsx</code></p>
        </section>

        <nav className="pager" aria-label="Previous and next">
          {prev ? (
            <a href={`#${prev.key}`}>
              <span>
                <IconArrowLeft size={13} aria-hidden="true" /> Previous
              </span>
              {prev.label}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a href={`#${next.key}`} className="pager-next">
              <span>
                Next <IconArrowRight size={13} aria-hidden="true" />
              </span>
              {next.label}
            </a>
          )}
        </nav>
        <footer className="doc-foot">
          <span>pui {version}</span>
          <span>{index + 1} of {ENTRIES.length}</span>
        </footer>
      </main>
      <Toc sections={sections} />
    </div>
  );
}

/**
 * Writes the demo's rendered size ("320 × 48") straight into the readout, so a demo that animates its size
 * never re-renders the page. Fragments are measured as the union of their element roots.
 */
function useSpecimenSize(frameRef: RefObject<HTMLDivElement | null>, outRef: RefObject<HTMLSpanElement | null>, active: boolean) {
  useEffect(() => {
    const frame = frameRef.current;
    if (!active || !frame) return;
    const write = (entries: ResizeObserverEntry[] = []) => {
      const roots = [...frame.children];
      const out = outRef.current;
      if (!out) return;
      if (!roots.length) { out.textContent = ""; return; }
      // One root, the common case: the observer already measured it, so read nothing from layout.
      const own = roots.length === 1 ? entries.find((entry) => entry.target === roots[0])?.borderBoxSize[0] : undefined;
      let width = own?.inlineSize ?? 0;
      let height = own?.blockSize ?? 0;
      if (!own) {
        const boxes = roots.map((root) => root.getBoundingClientRect());
        width = Math.max(...boxes.map((b) => b.right)) - Math.min(...boxes.map((b) => b.left));
        height = Math.max(...boxes.map((b) => b.bottom)) - Math.min(...boxes.map((b) => b.top));
      }
      const text = `${Math.round(width)} × ${Math.round(height)}`;
      if (out.textContent !== text) out.textContent = text;
    };
    const sizes = new ResizeObserver(write);
    const observe = () => {
      sizes.disconnect();
      sizes.observe(frame);
      for (const root of frame.children) sizes.observe(root);
    };
    const roots = new MutationObserver(observe);
    roots.observe(frame, { childList: true });
    observe();
    return () => { sizes.disconnect(); roots.disconnect(); };
  }, [frameRef, outRef, active]);
}

/**
 * "On this page": the last section whose top has passed the line under the top bar is current.
 * Pages are often too short for the last section to get there, so reaching the bottom selects it.
 */
function Toc({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const elements = sections.map(({ id }) => document.getElementById(id));
    const sentinel = document.createElement("div");
    sentinel.style.cssText = "height:1px;pointer-events:none";
    document.querySelector(".doc-main")?.append(sentinel);
    let band = 0;
    let atBottom = false;
    const show = () => setActive(atBottom ? sections.length - 1 : band);
    // A 1px band 120px below the viewport top: whichever section spans it is current; gaps keep the last one.
    let line: IntersectionObserver | undefined;
    const watchLine = () => {
      line?.disconnect();
      line = new IntersectionObserver((entries) => {
        for (const entry of entries) if (entry.isIntersecting) band = elements.indexOf(entry.target as HTMLElement);
        show();
      }, { rootMargin: `-120px 0px -${Math.max(0, window.innerHeight - 121)}px 0px` });
      elements.forEach((element) => element && line!.observe(element));
    };
    // The end of the page selects the last section; on a page that starts at its end, the first scroll does.
    let endVisible = false;
    const bottom = new IntersectionObserver(([entry]) => {
      endVisible = entry.isIntersecting;
      atBottom = endVisible && window.scrollY > 0;
      show();
    });
    const onScroll = () => {
      if (!endVisible || atBottom === window.scrollY > 0) return;
      atBottom = window.scrollY > 0;
      show();
    };
    watchLine();
    bottom.observe(sentinel);
    window.addEventListener("resize", watchLine);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      line?.disconnect();
      bottom.disconnect();
      sentinel.remove();
      window.removeEventListener("resize", watchLine);
      window.removeEventListener("scroll", onScroll);
    };
  }, [sections]);

  return (
    <aside className="toc" aria-label="On this page">
      <p className="toc-title">On this page</p>
      <ul style={{ "--i": active } as CSSProperties}>
        {sections.map(({ id, label }, i) => (
          <li key={id}>
            <button type="button" aria-current={active === i ? "true" : undefined} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}>
              {label}
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="toc-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        Back to top <IconArrowUp size={12} aria-hidden="true" />
      </button>
    </aside>
  );
}
