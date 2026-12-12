import { Suspense, lazy, useEffect, useMemo, useState, type ComponentType } from "react";
import { ArrowLeft, ArrowRight, ArrowUp, ChevronRight, Code, Eye, Monitor, RotateCcw, Smartphone } from "lucide-react";
import { PuiTheme, type PuiThemeOptions } from "./components/pui/theme/theme";
import { ENTRIES, type Entry } from "./catalog";
import { CodeBlock, CopyButton } from "./code-block";
import { importFor, summaries } from "./reference";

type Section = { id: string; label: string };

/** Additional states and recipes for the current component. */
const EXAMPLE_DEMOS: Record<string, ComponentType> = Object.fromEntries(
  Object.entries(import.meta.glob<{ Examples: ComponentType }>("./demos/*-examples.tsx")).map(([path, load]) => [
    path.slice("./demos/".length, -"-examples.tsx".length),
    lazy(async () => ({ default: (await load()).Examples })),
  ]),
);

function sectionsFor(hasExamples: boolean): Section[] {
  return [{ id: "preview", label: "Preview" }, ...(hasExamples ? [{ id: "examples", label: "Examples" }] : []), { id: "import", label: "Import" }];
}

const TABS = [
  { id: "preview", label: "Preview", Icon: Eye },
  { id: "code", label: "Code", Icon: Code },
] as const;

export default function DocPage({ entry, Demo, settings }: { entry: Entry; Demo: ComponentType; settings: PuiThemeOptions }) {
  const Examples = EXAMPLE_DEMOS[entry.key];
  const sections = useMemo(() => sectionsFor(Boolean(Examples)), [Examples]);
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<"full" | "mobile">("full");
  const [run, setRun] = useState(0);
  const Source = useMemo(() => lazy(async () => (await import("./demo-source")).loadSource(entry.key)), [entry.key]);
  const importLine = importFor(entry.key);
  const folder = entry.kind === "component" ? "" : entry.kind + "s/";
  const index = ENTRIES.indexOf(entry);
  const prev = ENTRIES[index - 1];
  const next = ENTRIES[index + 1];

  return (
    <div className="doc" data-kind={entry.kind}>
      <main className="doc-main">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={`#${ENTRIES.find((e) => e.kind === entry.kind)!.key}`}>{entry.group}</a>
          <ChevronRight size={14} aria-hidden="true" />
          {entry.category && (
            <>
              <a href={`#${ENTRIES.find((e) => e.kind === entry.kind && e.category === entry.category)!.key}`}>{entry.category}</a>
              <ChevronRight size={14} aria-hidden="true" />
            </>
          )}
          <span aria-current="page">{entry.label}</span>
        </nav>
        <div className="doc-head">
          <div>
            <div className="doc-title-row">
              <h1 className="doc-title">{entry.label}</h1>
              <span className="doc-lead"><code>pui/{entry.key}</code></span>
            </div>
            <p className="doc-lead">{summaries[entry.key]}</p>
          </div>
          <CopyButton text={importLine} label="Copy import" />
        </div>

        <section id="preview" className="doc-section" aria-label="Preview">
          <div className="doc-tabs">
            <div
              role="tablist"
              aria-label="View"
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
                  <Icon size={15} aria-hidden="true" /> {label}
                </button>
              ))}
            </div>
            {tab === "preview" && (
              <div className="doc-tools">
                <button type="button" className="icon-btn" aria-label="Replay" title="Replay" onClick={() => setRun((n) => n + 1)}>
                  <RotateCcw size={16} />
                </button>
                <div className="viewport-switch" role="group" aria-label="Preview width">
                  <button type="button" className="icon-btn" aria-label="Full width" title="Full width" aria-pressed={viewport === "full"} onClick={() => setViewport("full")}>
                    <Monitor size={16} />
                  </button>
                  <button type="button" className="icon-btn" aria-label="Phone width" title="Phone width" aria-pressed={viewport === "mobile"} onClick={() => setViewport("mobile")}>
                    <Smartphone size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
          <div id="doc-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
            {tab === "preview" ? (
              <PuiTheme className="stage" data-viewport={viewport} {...settings}>
                <div className="stage-frame">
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
            <PuiTheme className="stage" {...settings}>
              <div className="stage-frame">
                <Suspense fallback={null}>
                  <Examples />
                </Suspense>
              </div>
            </PuiTheme>
          </section>
        )}

        <section id="import" className="doc-section">
          <h2>Import</h2>
          <CodeBlock title="app.tsx" code={importLine} />
          <p className="source-path">Source <code>src/components/pui/{folder}{entry.key}/{entry.key}.tsx</code></p>
        </section>

        <nav className="pager" aria-label="Previous and next">
          {prev ? (
            <a href={`#${prev.key}`}>
              <span>
                <ArrowLeft size={13} aria-hidden="true" /> Previous
              </span>
              {prev.label}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a href={`#${next.key}`} className="pager-next">
              <span>
                Next <ArrowRight size={13} aria-hidden="true" />
              </span>
              {next.label}
            </a>
          )}
        </nav>
        <footer className="doc-foot">pui · {ENTRIES.length} entries</footer>
      </main>
      <Toc sections={sections} />
    </div>
  );
}

/**
 * "On this page": the last section whose top has passed just under the top bar is current.
 * Pages are often too short for the last section to get there, so reaching the bottom selects it.
 */
function Toc({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState<string>(sections[0].id);
  useEffect(() => {
    const elements = sections.map(({ id }) => document.getElementById(id));
    const update = () => {
      const root = document.documentElement;
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 4;
      let current: string = sections[0].id;
      for (const element of elements) {
        if (!element || element.getBoundingClientRect().top > 120) break;
        current = element.id;
      }
      setActive(atBottom ? sections[sections.length - 1].id : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);

  return (
    <aside className="toc" aria-label="On this page">
      <p className="toc-title">On this page</p>
      <ul>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <button type="button" aria-current={active === id ? "true" : undefined} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}>
              {label}
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="toc-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        Back to top <ArrowUp size={12} aria-hidden="true" />
      </button>
    </aside>
  );
}
