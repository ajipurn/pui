import { Suspense, lazy, useEffect, useMemo, useRef, useState, type ComponentType, type RefObject } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  Code,
  Copy,
  Eye,
  Menu,
  Monitor,
  Moon,
  RotateCcw,
  Search,
  Smartphone,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { PuiTheme, type PuiThemeOptions } from "./components/pui/theme/theme";
import { studioDefaults } from "./studio-settings";
import type { PartialOptions } from "overlayscrollbars";
import { OverlayScrollbarsComponent, useOverlayScrollbars } from "overlayscrollbars-react";

/** One scrollbar style for the page, the sidebar and code blocks; `.os-theme-pui` in app.css draws it. */
const SCROLLBARS: PartialOptions = {
  scrollbars: { theme: "os-theme-pui", autoHide: "scroll", autoHideDelay: 800, autoHideSuspend: true },
};

type Theme = "system" | "light" | "dark";

const THEMES: { value: Theme; label: string; Icon: LucideIcon }[] = [
  { value: "system", label: "System", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
];

/** Loads a demo on demand, so editing one component never reloads another component's page. */
function demo<M, K extends keyof M>(load: () => Promise<M>, name: K) {
  return lazy(async () => ({ default: (await load())[name] as unknown as ComponentType }));
}

const ThemeStudio = lazy(async () => ({ default: (await import("./theme-studio")).ThemeStudio }));

const DEMOS = {
  "theme": { kind: "foundation", label: "Theme studio", Demo: ThemeStudio },
  "button": { kind: "component", label: "Button", Demo: demo(() => import("./demos/button-demo"), "ButtonDemo") },
  "segmented-control": { kind: "component", label: "Segmented control", Demo: demo(() => import("./demos/segmented-control-demo"), "SegmentedControlDemo") },
  "lens-range": { kind: "component", label: "Lens range", Demo: demo(() => import("./demos/lens-range-demo"), "LensRangeDemo") },
  "sunburst": { kind: "component", label: "Sunburst", Demo: demo(() => import("./demos/sunburst-demo"), "SunburstDemo") },
  "data-grid": { kind: "component", label: "Data grid", Demo: demo(() => import("./demos/data-grid-demo"), "DataGridDemo") },
  "metric-explorer": { kind: "block", label: "Metric explorer", Demo: demo(() => import("./demos/metric-explorer-demo"), "MetricExplorerDemo") },
  "usage-forecast": { kind: "block", label: "Usage forecast", Demo: demo(() => import("./demos/usage-forecast-demo"), "UsageForecastDemo") },
  "model-picker": { kind: "block", label: "Model picker", Demo: demo(() => import("./demos/model-picker-demo"), "ModelPickerDemo") },
  "prompt-studio": { kind: "block", label: "Prompt studio", Demo: demo(() => import("./demos/prompt-studio-demo"), "PromptStudioDemo") },
  "call-insights": { kind: "block", label: "Call insights", Demo: demo(() => import("./demos/call-insights-demo"), "CallInsightsDemo") },
  "lead-scoring": { kind: "block", label: "Lead scoring", Demo: demo(() => import("./demos/lead-scoring-demo"), "LeadScoringDemo") },
  "agent-run": { kind: "block", label: "Agent run", Demo: demo(() => import("./demos/agent-run-demo"), "AgentRunDemo") },
  "agent-tasks": { kind: "block", label: "Agent tasks", Demo: demo(() => import("./demos/agent-tasks-demo"), "AgentTasksDemo") },
  "agent-orchestrator": { kind: "block", label: "Agent orchestrator", Demo: demo(() => import("./demos/agent-orchestrator-demo"), "AgentOrchestratorDemo") },
  "knowledge-base": { kind: "block", label: "Knowledge base", Demo: demo(() => import("./demos/knowledge-base-demo"), "KnowledgeBaseDemo") },
  "eval-suite": { kind: "block", label: "Eval suite", Demo: demo(() => import("./demos/eval-suite-demo"), "EvalSuiteDemo") },
  "sidebar": { kind: "block", label: "Sidebar", Demo: demo(() => import("./demos/sidebar-demo"), "SidebarDemo") },
  "ghost-mascot": { kind: "component", label: "Ghost mascot", Demo: demo(() => import("./demos/ghost-mascot-demo"), "GhostMascotDemo") },
  "generation-stats": { kind: "component", label: "Generation stats", Demo: demo(() => import("./demos/generation-stats-demo"), "GenerationStatsDemo") },
  "provider-keys": { kind: "component", label: "Provider keys", Demo: demo(() => import("./demos/provider-keys-demo"), "ProviderKeysDemo") },
  "ai-workflow": { kind: "component", label: "AI workflow", Demo: demo(() => import("./demos/ai-workflow-demo"), "AiWorkflowDemo") },
  "agent-status": { kind: "component", label: "Agent status", Demo: demo(() => import("./demos/agent-status-demo"), "AgentStatusDemo") },
  "arming-switch": { kind: "component", label: "Arming switch", Demo: demo(() => import("./demos/arming-switch-demo"), "ArmingSwitchDemo") },
  "undo-toast": { kind: "component", label: "Undo toast", Demo: demo(() => import("./demos/undo-toast-demo"), "UndoToastDemo") },
  "billing-overview": { kind: "block", label: "Billing overview", Demo: demo(() => import("./demos/billing-overview-demo"), "BillingOverviewDemo") },
  "usage-billing": { kind: "block", label: "Usage billing", Demo: demo(() => import("./demos/usage-billing-demo"), "UsageBillingDemo") },
  "team-members": { kind: "block", label: "Team members", Demo: demo(() => import("./demos/team-members-demo"), "TeamMembersDemo") },
  "import-wizard": { kind: "block", label: "Import wizard", Demo: demo(() => import("./demos/import-wizard-demo"), "ImportWizardDemo") },
  "selection-toolbar": { kind: "block", label: "Selection toolbar", Demo: demo(() => import("./demos/selection-toolbar-demo"), "SelectionToolbarDemo") },
  "metrics-dashboard": { kind: "screen", label: "Metrics dashboard", Demo: demo(() => import("./demos/metrics-dashboard-demo"), "MetricsDashboardDemo") },
  "liquid-tab-bar": { kind: "component", label: "Liquid tab bar", Demo: demo(() => import("./demos/liquid-tab-bar-demo"), "LiquidTabBarDemo") },
  "gooey-menu": { kind: "component", label: "Gooey menu", Demo: demo(() => import("./demos/gooey-menu-demo"), "GooeyMenuDemo") },
  "folder-stack": { kind: "component", label: "Folder stack", Demo: demo(() => import("./demos/folder-stack-demo"), "FolderStackDemo") },
  "voice-orb": { kind: "component", label: "Voice orb", Demo: demo(() => import("./demos/voice-orb-demo"), "VoiceOrbDemo") },
  "date-reel": { kind: "component", label: "Date reel", Demo: demo(() => import("./demos/date-reel-demo"), "DateReelDemo") },
  "sand-text": { kind: "component", label: "Sand text", Demo: demo(() => import("./demos/sand-text-demo"), "SandTextDemo") },
  "morph-loader": { kind: "component", label: "Morph loader", Demo: demo(() => import("./demos/morph-loader-demo"), "MorphLoaderDemo") },
  "skeleton-morph": { kind: "component", label: "Skeleton morph", Demo: demo(() => import("./demos/skeleton-morph-demo"), "SkeletonMorphDemo") },
  "celebrate-button": { kind: "component", label: "Celebrate button", Demo: demo(() => import("./demos/celebrate-button-demo"), "CelebrateButtonDemo") },
  "black-hole": { kind: "component", label: "Black hole", Demo: demo(() => import("./demos/black-hole-demo"), "BlackHoleDemo") },
  "padlock-toggle": { kind: "component", label: "Padlock toggle", Demo: demo(() => import("./demos/padlock-toggle-demo"), "PadlockToggleDemo") },
  "dot-matrix-loader": { kind: "component", label: "Dot matrix loader", Demo: demo(() => import("./demos/dot-matrix-loader-demo"), "DotMatrixLoaderDemo") },
  "agent-timeline": { kind: "component", label: "Agent timeline", Demo: demo(() => import("./demos/agent-timeline-demo"), "AgentTimelineDemo") },
  "pii-redaction": { kind: "component", label: "PII redaction", Demo: demo(() => import("./demos/pii-redaction-demo"), "PiiRedactionDemo") },
  "ai-mascot": { kind: "component", label: "AI mascot", Demo: demo(() => import("./demos/ai-mascot-demo"), "AiMascotDemo") },
  "observability-trace": { kind: "component", label: "Observability trace", Demo: demo(() => import("./demos/observability-trace-demo"), "ObservabilityTraceDemo") },
  "action-swap": { kind: "component", label: "Action swap", Demo: demo(() => import("./demos/action-swap-demo"), "ActionSwapDemo") },
  "badge": { kind: "component", label: "Badge", Demo: demo(() => import("./demos/badge-demo"), "BadgeDemo") },
  "inline-edit": { kind: "component", label: "Inline edit", Demo: demo(() => import("./demos/inline-edit-demo"), "InlineEditDemo") },
  "pagination": { kind: "component", label: "Pagination", Demo: demo(() => import("./demos/pagination-demo"), "PaginationDemo") },
  "rich-text-editor": { kind: "component", label: "Rich text editor", Demo: demo(() => import("./demos/rich-text-editor-demo"), "RichTextEditorDemo") },
  "sortable-data-table": { kind: "component", label: "Sortable data table", Demo: demo(() => import("./demos/sortable-data-table-demo"), "SortableDataTableDemo") },
  "user-menu": { kind: "component", label: "User menu", Demo: demo(() => import("./demos/user-menu-demo"), "UserMenuDemo") },
  "select": { kind: "component", label: "Select", Demo: demo(() => import("./demos/select-demo"), "SelectDemo") },
  "multi-select": { kind: "component", label: "Multi-select", Demo: demo(() => import("./demos/multi-select-demo"), "MultiSelectDemo") },
  "morph-select": { kind: "component", label: "Morph select", Demo: demo(() => import("./demos/morph-select-demo"), "MorphSelectDemo") },
  "combobox": { kind: "component", label: "Combobox", Demo: demo(() => import("./demos/combobox-demo"), "ComboboxDemo") },
  "dropdown-menu": { kind: "component", label: "Dropdown menu", Demo: demo(() => import("./demos/dropdown-menu-demo"), "DropdownMenuDemo") },
  "hold-to-confirm": { kind: "component", label: "Hold to confirm", Demo: demo(() => import("./demos/hold-to-confirm-demo"), "HoldToConfirmDemo") },
  "swipe-actions": { kind: "component", label: "Swipe actions", Demo: demo(() => import("./demos/swipe-actions-demo"), "SwipeActionsDemo") },
  "input": { kind: "component", label: "Input", Demo: demo(() => import("./demos/input-demo"), "InputDemo") },
  "textarea": { kind: "component", label: "Textarea", Demo: demo(() => import("./demos/textarea-demo"), "TextareaDemo") },
  "password-field": { kind: "component", label: "Password field", Demo: demo(() => import("./demos/password-field-demo"), "PasswordFieldDemo") },
  "password-strength": { kind: "component", label: "Password strength", Demo: demo(() => import("./demos/password-strength-demo"), "PasswordStrengthDemo") },
  "search-field": { kind: "component", label: "Search field", Demo: demo(() => import("./demos/search-field-demo"), "SearchFieldDemo") },
  "expanding-search": { kind: "component", label: "Expanding search", Demo: demo(() => import("./demos/expanding-search-demo"), "ExpandingSearchDemo") },
  "number-field": { kind: "component", label: "Number field", Demo: demo(() => import("./demos/number-field-demo"), "NumberFieldDemo") },
  "tag-input": { kind: "component", label: "Tag input", Demo: demo(() => import("./demos/tag-input-demo"), "TagInputDemo") },
  "chip-group": { kind: "component", label: "Chip group", Demo: demo(() => import("./demos/chip-group-demo"), "ChipGroupDemo") },
  "checkbox": { kind: "component", label: "Checkbox", Demo: demo(() => import("./demos/checkbox-demo"), "CheckboxDemo") },
  "radio-group": { kind: "component", label: "Radio group", Demo: demo(() => import("./demos/radio-group-demo"), "RadioGroupDemo") },
  "switch": { kind: "component", label: "Switch", Demo: demo(() => import("./demos/switch-demo"), "SwitchDemo") },
  "rating": { kind: "component", label: "Rating", Demo: demo(() => import("./demos/rating-demo"), "RatingDemo") },
  "toggle-group": { kind: "component", label: "Toggle group", Demo: demo(() => import("./demos/toggle-group-demo"), "ToggleGroupDemo") },
  "elastic-slider": { kind: "component", label: "Elastic slider", Demo: demo(() => import("./demos/elastic-slider-demo"), "ElasticSliderDemo") },
  "ruler-slider": { kind: "component", label: "Ruler slider", Demo: demo(() => import("./demos/ruler-slider-demo"), "RulerSliderDemo") },
  "date-picker": { kind: "component", label: "Date picker", Demo: demo(() => import("./demos/date-picker-demo"), "DatePickerDemo") },
  "date-range-picker": { kind: "component", label: "Date range picker", Demo: demo(() => import("./demos/date-range-picker-demo"), "DateRangePickerDemo") },
  "color-picker": { kind: "component", label: "Color picker", Demo: demo(() => import("./demos/color-picker-demo"), "ColorPickerDemo") },
  "calendar": { kind: "component", label: "Calendar", Demo: demo(() => import("./demos/calendar-demo"), "CalendarDemo") },
  "text-morph": { kind: "component", label: "Text morph", Demo: demo(() => import("./demos/text-morph-demo"), "TextMorphDemo") },
  "signature-pad": { kind: "component", label: "Signature pad", Demo: demo(() => import("./demos/signature-pad-demo"), "SignaturePadDemo") },
  "file-dropzone": { kind: "component", label: "File dropzone", Demo: demo(() => import("./demos/file-dropzone-demo"), "FileDropzoneDemo") },
  "breadcrumb": { kind: "component", label: "Breadcrumb", Demo: demo(() => import("./demos/breadcrumb-demo"), "BreadcrumbDemo") },
  "dialog": { kind: "component", label: "Dialog", Demo: demo(() => import("./demos/dialog-demo"), "DialogDemo") },
  "drawer": { kind: "component", label: "Drawer", Demo: demo(() => import("./demos/drawer-demo"), "DrawerDemo") },
  "tooltip": { kind: "component", label: "Tooltip", Demo: demo(() => import("./demos/tooltip-demo"), "TooltipDemo") },
  "tabs": { kind: "component", label: "Tabs", Demo: demo(() => import("./demos/tabs-demo"), "TabsDemo") },
  "progress": { kind: "component", label: "Progress", Demo: demo(() => import("./demos/progress-demo"), "ProgressDemo") },
  "accordion": { kind: "component", label: "Accordion", Demo: demo(() => import("./demos/accordion-demo"), "AccordionDemo") },
  "table": { kind: "component", label: "Table", Demo: demo(() => import("./demos/table-demo"), "TableDemo") },
  "app-sidebar": { kind: "block", label: "App sidebar", Demo: demo(() => import("./demos/app-sidebar-demo"), "AppSidebarDemo") },
  "resource-sidebar": { kind: "block", label: "Resource sidebar", Demo: demo(() => import("./demos/resource-sidebar-demo"), "ResourceSidebarDemo") },
  "crm-company": { kind: "screen", label: "CRM company", Demo: demo(() => import("./demos/crm-company-demo"), "CrmCompanyDemo") },
  "nav-sidebar": { kind: "component", label: "Nav sidebar", Demo: demo(() => import("./demos/nav-sidebar-demo"), "NavSidebarDemo") },
  "stat-card": { kind: "component", label: "Stat card", Demo: demo(() => import("./demos/stat-card-demo"), "StatCardDemo") },
} as const;

type DemoKey = keyof typeof DEMOS;

const GROUPS = [
  { label: "Foundations", kind: "foundation" },
  { label: "Components", kind: "component" },
  { label: "Blocks", kind: "block" },
  { label: "Screens", kind: "screen" },
] as const;

type Kind = (typeof GROUPS)[number]["kind"];

/** The demo keys of one kind, so a category can only file entries of its own kind. */
type KeyOfKind<K extends Kind> = { [P in DemoKey]: (typeof DEMOS)[P]["kind"] extends K ? P : never }[DemoKey];

/**
 * Categories inside each kind, in sidebar order. An entry no category lists lands in "More" at the end of its kind,
 * so a newly registered demo shows up before anyone files it. Kinds without categories list their entries directly.
 */
const CATEGORIES: { [K in Kind]?: { label: string; keys: KeyOfKind<K>[] }[] } = {
  component: [
    { label: "Buttons", keys: ["button", "action-swap", "celebrate-button", "hold-to-confirm", "swipe-actions", "arming-switch", "padlock-toggle"] },
    { label: "Text fields", keys: ["input", "textarea", "number-field", "password-field", "password-strength", "search-field", "expanding-search", "tag-input", "inline-edit", "rich-text-editor"] },
    { label: "Selects", keys: ["select", "multi-select", "morph-select", "combobox"] },
    { label: "Toggles and choices", keys: ["checkbox", "radio-group", "switch", "segmented-control", "toggle-group", "chip-group", "rating"] },
    { label: "Sliders", keys: ["lens-range", "elastic-slider", "ruler-slider"] },
    { label: "Pickers", keys: ["calendar", "date-picker", "date-range-picker", "date-reel", "color-picker"] },
    { label: "Inputs", keys: ["signature-pad", "file-dropzone"] },
    { label: "Menus and navigation", keys: ["breadcrumb", "dropdown-menu", "user-menu", "gooey-menu", "liquid-tab-bar", "pagination", "nav-sidebar"] },
    { label: "Overlays", keys: ["dialog", "drawer", "tooltip"] },
    { label: "Disclosure", keys: ["accordion", "tabs"] },
    { label: "Feedback", keys: ["progress", "badge", "undo-toast", "morph-loader", "dot-matrix-loader", "skeleton-morph"] },
    { label: "Data and charts", keys: ["sunburst", "data-grid", "sortable-data-table", "table", "stat-card"] },
    { label: "AI", keys: ["ai-workflow", "agent-status", "agent-timeline", "generation-stats", "provider-keys", "pii-redaction", "observability-trace"] },
    { label: "Characters and effects", keys: ["ai-mascot", "ghost-mascot", "voice-orb", "sand-text", "text-morph", "black-hole", "folder-stack"] },
  ],
  block: [
    { label: "Analytics", keys: ["metric-explorer", "usage-forecast", "call-insights", "lead-scoring"] },
    { label: "AI and agents", keys: ["model-picker", "prompt-studio", "agent-run", "agent-tasks", "agent-orchestrator", "knowledge-base", "eval-suite"] },
    { label: "Billing", keys: ["billing-overview", "usage-billing"] },
    { label: "Navigation", keys: ["sidebar", "app-sidebar", "resource-sidebar"] },
    { label: "Workspace", keys: ["team-members", "import-wizard", "selection-toolbar"] },
  ],
};

type Entry = { key: DemoKey; kind: Kind; group: string; category?: string; label: string };

/** Every demo in sidebar order: kind, then category. The sidebar, the header tabs and the previous/next links all read this list. */
const ENTRIES: Entry[] = GROUPS.flatMap((group) => {
  const categories: { label: string; keys: DemoKey[] }[] = CATEGORIES[group.kind] ?? [];
  const filed = new Set(categories.flatMap((category) => category.keys));
  const rest = (Object.keys(DEMOS) as DemoKey[]).filter((key) => DEMOS[key].kind === group.kind && !filed.has(key));
  const sections = rest.length ? [...categories, { label: categories.length ? "More" : "", keys: rest }] : categories;
  return sections.flatMap(({ label, keys }) =>
    keys.map((key) => ({ key, kind: group.kind, group: group.label, category: label || undefined, label: DEMOS[key].label })),
  );
});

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

// Lazy loaders, so a page fetches only its own demo source and component module.
const DEMO_SOURCES = import.meta.glob<string>("./demos/*-demo.tsx", { query: "?raw", import: "default" });
const COMPONENT_MODULES = import.meta.glob<Record<string, unknown>>([
  "./components/pui/{*,blocks/*,screens/*}/*.tsx",
  "!./components/pui/{theme,lib}/*.tsx",
]);

/** The component folder's entry file, `<folder>/<folder>.tsx`, whose folder name is the package path `pui/<folder>`. */
function componentFile(key: DemoKey) {
  return Object.keys(COMPONENT_MODULES).find((path) => path.endsWith(`/${key}/${key}.tsx`));
}

/** What a loader resolves to, or undefined while it loads. */
function useLoaded<T>(load: (() => Promise<T>) | undefined) {
  const [state, setState] = useState<{ load?: () => Promise<T>; value?: T }>({});
  useEffect(() => {
    if (!load) return;
    let live = true;
    load().then((value) => live && setState({ load, value }));
    return () => {
      live = false;
    };
  }, [load]);
  return state.load === load ? state.value : undefined;
}

function readTheme(): Theme {
  try {
    const t = localStorage.getItem("theme");
    return t === "light" || t === "dark" ? t : "system";
  } catch {
    return "system";
  }
}

function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove("light", "dark");
    if (theme !== "system") html.classList.add(theme);
    try {
      if (theme === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  return [theme, setTheme] as const;
}

function readDemo(): DemoKey {
  const key = location.hash.slice(1);
  return Object.hasOwn(DEMOS, key) ? (key as DemoKey) : "theme";
}

function useDemo() {
  const [demo, setDemo] = useState<DemoKey>(readDemo);
  useEffect(() => {
    const onHash = () => setDemo(readDemo());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return demo;
}

export function App() {
  const [theme, setTheme] = useTheme();
  const current = useDemo();
  const [settings, setSettings] = useState(studioDefaults);
  const entry = ENTRIES.find((e) => e.key === current)!;
  const [navOpen, setNavOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const [initBodyScrollbars] = useOverlayScrollbars({ options: SCROLLBARS, defer: true });

  // On the body, window.scrollTo and the sticky top bar keep working as with native scrolling.
  useEffect(() => {
    initBodyScrollbars(document.body);
  }, [initBodyScrollbars]);

  useEffect(() => {
    document.title = `${entry.label} · pui`;
    window.scrollTo(0, 0);
    setNavOpen(false);
  }, [entry]);

  // The search lives in the sidebar, which is a closed drawer only on narrow screens.
  const openSearch = () => {
    if (matchMedia(DRAWER_QUERY).matches) setNavOpen(true);
    requestAnimationFrame(() => searchRef.current?.select());
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      } else if (event.key === "Escape") {
        setNavOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="shell">
      <header className="topbar">
        <button type="button" className="icon-btn menu-btn" aria-label="Navigation" aria-expanded={navOpen} onClick={() => setNavOpen((open) => !open)}>
          <Menu size={18} />
        </button>
        <a className="brand" href={`#${ENTRIES[0].key}`}>
          <DuckLogo />
          pui
        </a>
        <nav className="topnav" aria-label="Sections">
          {GROUPS.map((group) => {
            const first = ENTRIES.find((e) => e.kind === group.kind);
            return first ? (
              <a key={group.kind} href={`#${first.key}`} aria-current={entry.kind === group.kind ? "true" : undefined}>
                {group.label}
              </a>
            ) : null;
          })}
        </nav>
        <div className="topbar-end">
          <div className="theme-switch" role="group" aria-label="Theme">
            {THEMES.map(({ value, label, Icon }) => (
              <button key={value} type="button" className="icon-btn" aria-label={label} title={label} aria-pressed={theme === value} onClick={() => setTheme(value)}>
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className="shell-body">
        <div className="scrim" hidden={!navOpen} onClick={() => setNavOpen(false)} />
        <Sidebar current={entry.key} open={navOpen} searchRef={searchRef} onNavigate={() => setNavOpen(false)} />
        {current === "theme" ? (
          <Suspense fallback={null}>
            <ThemeStudio appearance={theme} settings={settings} onChange={setSettings} />
          </Suspense>
        ) : (
          <DocPage key={entry.key} entry={entry} Demo={DEMOS[current].Demo} settings={settings} />
        )}
      </div>
    </div>
  );
}

/** The pui duck: beak, head and body, and a wing, floating on a wavy waterline. */
function DuckLogo() {
  return (
    <svg className="duck" viewBox="20 70 1050 820" width="30" height="24" aria-hidden="true">
      <g strokeWidth="52" strokeLinejoin="round" strokeLinecap="round">
        <path d="M305 275C230 230 120 190 80 260C50 320 110 400 200 410C250 415 290 420 305 420Z" />
        <path d="M228 800C228 700 245 630 290 540C315 490 305 470 300 430C290 330 330 200 420 130C520 70 660 110 705 220C745 320 720 430 690 530C760 580 900 620 955 680C950 730 930 770 905 800C865 760 830 760 790 800C750 840 715 840 675 800C635 760 600 760 560 800C520 840 485 840 445 800C405 760 370 760 330 800C290 840 255 840 228 800Z" />
        <path d="M640 600C600 560 700 545 820 550C920 555 1000 590 1025 625C960 680 850 710 740 705C660 700 615 660 640 600Z" />
        <path className="duck-water" d="M70 800C110 760 145 760 185 800M948 800C988 840 1023 840 1045 812" />
      </g>
      <circle cx="470" cy="280" r="30" fill="currentColor" />
    </svg>
  );
}

/** Matches `@media (max-width: 899px)` in app.css, where the sidebar becomes a drawer. */
const DRAWER_QUERY = "(max-width: 899px)";

type SidebarProps = {
  current: DemoKey;
  open: boolean;
  searchRef: RefObject<HTMLInputElement | null>;
  /** Closes the drawer; picking the page already shown changes no hash, so the hash listener can't. */
  onNavigate: () => void;
};

function Sidebar({ current, open, searchRef, onNavigate }: SidebarProps) {
  const [query, setQuery] = useState("");
  /** Collapsed categories, as `kind/category`. */
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(new Set());
  const activeRef = useRef<HTMLAnchorElement>(null);
  const q = query.trim().toLowerCase();
  const matches = q
    ? ENTRIES.filter((e) => e.label.toLowerCase().includes(q) || e.key.includes(q) || e.category?.toLowerCase().includes(q))
    : ENTRIES;

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [current]);

  const toggle = (id: string) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  const allCollapsed = CATEGORY_IDS.every((id) => collapsed.has(id));
  const foldLabel = allCollapsed ? "Expand all" : "Collapse all";

  const links = (entries: Entry[]) => (
    <ul>
      {entries.map((e) => (
        <li key={e.key}>
          <a
            ref={e.key === current ? activeRef : undefined}
            href={`#${e.key}`}
            className="nav-link"
            onClick={onNavigate}
            aria-current={e.key === current ? "page" : undefined}
          >
            {e.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <aside className="sidebar" data-open={open}>
      <div className="sidebar-tools">
        <label className="sidebar-search">
          <Search size={15} aria-hidden="true" />
          <input
            ref={searchRef}
            type="search"
            placeholder="Search by name"
            aria-label="Search components"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && matches[0]) {
                location.hash = matches[0].key;
                onNavigate();
              }
              if (event.key === "Escape") {
                event.stopPropagation();
                if (query) setQuery("");
                else event.currentTarget.blur();
              }
            }}
          />
          <kbd>⌘K</kbd>
        </label>
        {/* Search shows every match unfolded, so folding has nothing to do while a query is typed. */}
        <button
          type="button"
          className="icon-btn"
          aria-label={foldLabel}
          title={foldLabel}
          disabled={q !== ""}
          onClick={() => setCollapsed(allCollapsed ? new Set() : new Set(CATEGORY_IDS))}
        >
          {allCollapsed ? <ChevronsUpDown size={15} aria-hidden="true" /> : <ChevronsDownUp size={15} aria-hidden="true" />}
        </button>
      </div>
      <OverlayScrollbarsComponent element="nav" aria-label="Components" className="sidebar-scroll" options={SCROLLBARS} defer>
        {GROUPS.map((group) => {
          const items = matches.filter((e) => e.kind === group.kind);
          if (!items.length) return null;
          return (
            <section key={group.kind} className="nav-kind" aria-label={group.label}>
              <h2 className="nav-kind-head">
                {group.label}
                <span className="nav-count">{items.length}</span>
              </h2>
              {byCategory(items).map(({ category, entries }) => {
                if (!category) return <div key="all">{links(entries)}</div>;
                const id = `${group.kind}/${category}`;
                const expanded = q !== "" || !collapsed.has(id);
                return (
                  <div key={id} className="nav-group">
                    <button type="button" className="nav-group-head" aria-expanded={expanded} onClick={() => toggle(id)}>
                      <ChevronDown size={14} className="nav-chevron" aria-hidden="true" />
                      {category}
                      <span className="nav-count">{entries.length}</span>
                    </button>
                    {expanded && links(entries)}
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
}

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

function DocPage({ entry, Demo, settings }: { entry: Entry; Demo: ComponentType; settings: PuiThemeOptions }) {
  const Examples = EXAMPLE_DEMOS[entry.key];
  const sections = useMemo(() => sectionsFor(Boolean(Examples)), [Examples]);
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<"full" | "mobile">("full");
  const [run, setRun] = useState(0);
  const file = componentFile(entry.key);
  const source = useLoaded(tab === "code" ? DEMO_SOURCES[`./demos/${entry.key}-demo.tsx`] : undefined);
  const exports = useLoaded(file ? COMPONENT_MODULES[file] : undefined);
  const names = exports ? Object.keys(exports).filter((name) => /^[A-Z][a-z]/.test(name)) : [];
  const importLine = `import { ${names.length ? names.join(", ") : "…"} } from "pui/${entry.key}";`;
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
            <h1 className="doc-title">{entry.label}</h1>
            {file && (
              <p className="doc-lead">
                Ships as <code>pui/{entry.key}</code>, from <code>src/{file.slice(2, file.lastIndexOf("/"))}</code>.
              </p>
            )}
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
                  <RotateCcw size={15} />
                </button>
                <div className="viewport-switch" role="group" aria-label="Preview width">
                  <button type="button" className="icon-btn" aria-label="Full width" title="Full width" aria-pressed={viewport === "full"} onClick={() => setViewport("full")}>
                    <Monitor size={15} />
                  </button>
                  <button type="button" className="icon-btn" aria-label="Phone width" title="Phone width" aria-pressed={viewport === "mobile"} onClick={() => setViewport("mobile")}>
                    <Smartphone size={15} />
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
              <CodeBlock title={`src/demos/${entry.key}-demo.tsx`} code={source} tall />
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
    const update = () => {
      const root = document.documentElement;
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 4;
      let current: string = sections[0].id;
      for (const { id } of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
        if (top <= 120) current = id;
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

/** `navigator.clipboard` exists only on secure origins, so a phone opening the dev server over the LAN gets the older copy command. */
async function copyText(text: string) {
  if (navigator.clipboard) return navigator.clipboard.writeText(text);
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("Copy failed");
}

function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1400);
    return () => clearTimeout(id);
  }, [copied]);
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      className={label ? "btn" : "icon-btn"}
      aria-label={label ? undefined : "Copy"}
      title={label ? undefined : "Copy"}
      onClick={() => copyText(text).then(() => setCopied(true), () => {})}
    >
      <Icon size={15} aria-hidden="true" />
      {label && (copied ? "Copied" : label)}
    </button>
  );
}

function CodeBlock({ title, code, tall }: { title: string; code: string | undefined; tall?: boolean }) {
  return (
    <figure className="code" data-tall={tall || undefined}>
      <figcaption>
        <span>{title}</span>
        {code !== undefined && <CopyButton text={code} />}
      </figcaption>
      <OverlayScrollbarsComponent element="pre" options={SCROLLBARS} defer>
        <code>
          {code === undefined
            ? "Loading…"
            : code.replace(/\n$/, "").split("\n").map((line, i) => (
                <span key={i} className="code-line">
                  {line || " "}
                </span>
              ))}
        </code>
      </OverlayScrollbarsComponent>
    </figure>
  );
}
