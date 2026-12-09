import { Suspense, lazy, useEffect, useState, type ComponentType } from "react";

type Theme = "system" | "light" | "dark";

const THEMES: { value: Theme; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

/** Loads a demo on demand, so editing one component never reloads another component's page. */
function demo<M, K extends keyof M>(load: () => Promise<M>, name: K) {
  return lazy(async () => ({ default: (await load())[name] as unknown as ComponentType }));
}

const DEMOS = {
  "button": { kind: "primitive", label: "Button", Demo: demo(() => import("./demos/button-demo"), "ButtonDemo") },
  "segmented-control": { kind: "primitive", label: "Segmented control", Demo: demo(() => import("./demos/segmented-control-demo"), "SegmentedControlDemo") },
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
} as const;

type DemoKey = keyof typeof DEMOS;

const GROUPS = [
  { label: "Primitives", kind: "primitive" },
  { label: "Components", kind: "component" },
  { label: "Blocks", kind: "block" },
  { label: "Screens", kind: "screen" },
] as const;

const KEYS = Object.keys(DEMOS) as DemoKey[];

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
  return key in DEMOS ? (key as DemoKey) : "lens-range";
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
  const { Demo } = DEMOS[current];

  return (
    <main className="page">
      <nav className="sidebar" aria-label="Components">
        <p className="sidebar-title">pui</p>
        {GROUPS.map((group) => (
          <div key={group.kind} className="sidebar-group">
            <p className="sidebar-heading">{group.label}</p>
            <ul>
              {KEYS.filter((key) => DEMOS[key].kind === group.kind).map((key) => (
                <li key={key}>
                  <a href={`#${key}`} className="sidebar-link" aria-current={current === key ? "page" : undefined}>
                    {DEMOS[key].label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="periods theme" role="group" aria-label="Theme">
        {THEMES.map((t) => (
          <button key={t.value} type="button" className="period" aria-pressed={theme === t.value} onClick={() => setTheme(t.value)}>
            {t.label}
          </button>
        ))}
      </div>
      <Suspense fallback={null}>
        <Demo key={current} />
      </Suspense>
    </main>
  );
}
