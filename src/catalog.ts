import { lazy, type ComponentType } from "react";

/** Loads a demo on demand, so editing one component never reloads another component's page. */
function demo<M, K extends keyof M>(load: () => Promise<M>, name: K) {
  return lazy(async () => ({ default: (await load())[name] as unknown as ComponentType }));
}

export const ThemeStudio = lazy(async () => ({ default: (await import("./theme-studio")).ThemeStudio }));

export const DEMOS = {
  "theme": { kind: "foundation", label: "Theme studio", Demo: ThemeStudio },
  "button": { kind: "component", label: "Button", Demo: demo(() => import("./demos/button-demo"), "ButtonDemo") },
  "segmented-control": { kind: "component", label: "Segmented control", Demo: demo(() => import("./demos/segmented-control-demo"), "SegmentedControlDemo") },
  "lens-range": { kind: "component", label: "Lens range", Demo: demo(() => import("./demos/lens-range-demo"), "LensRangeDemo") },
  "sunburst": { kind: "component", label: "Sunburst", Demo: demo(() => import("./demos/sunburst-demo"), "SunburstDemo") },
  "data-grid": { kind: "component", label: "Data grid", Demo: demo(() => import("./demos/data-grid-demo"), "DataGridDemo") },
  "metric-explorer": { kind: "block", label: "Metric explorer", Demo: demo(() => import("./demos/metric-explorer-demo"), "MetricExplorerDemo") },
  "usage-forecast": { kind: "block", label: "Usage forecast", Demo: demo(() => import("./demos/usage-forecast-demo"), "UsageForecastDemo") },
  "model-picker": { kind: "block", label: "Model picker", Demo: demo(() => import("./demos/model-picker-demo"), "ModelPickerDemo") },
  "provider-connection": { kind: "block", label: "Provider connection", Demo: demo(() => import("./demos/provider-connection-demo"), "ProviderConnectionDemo") },
  "prompt-studio": { kind: "block", label: "Prompt studio", Demo: demo(() => import("./demos/prompt-studio-demo"), "PromptStudioDemo") },
  "call-insights": { kind: "block", label: "Call insights", Demo: demo(() => import("./demos/call-insights-demo"), "CallInsightsDemo") },
  "lead-scoring": { kind: "block", label: "Lead scoring", Demo: demo(() => import("./demos/lead-scoring-demo"), "LeadScoringDemo") },
  "agent-run": { kind: "block", label: "Agent run", Demo: demo(() => import("./demos/agent-run-demo"), "AgentRunDemo") },
  "agent-tasks": { kind: "block", label: "Agent tasks", Demo: demo(() => import("./demos/agent-tasks-demo"), "AgentTasksDemo") },
  "agent-orchestrator": { kind: "block", label: "Agent orchestrator", Demo: demo(() => import("./demos/agent-orchestrator-demo"), "AgentOrchestratorDemo") },
  "knowledge-base": { kind: "block", label: "Knowledge base", Demo: demo(() => import("./demos/knowledge-base-demo"), "KnowledgeBaseDemo") },
  "eval-suite": { kind: "block", label: "Eval suite", Demo: demo(() => import("./demos/eval-suite-demo"), "EvalSuiteDemo") },
  "ai-chat": { kind: "block", label: "AI chat", Demo: demo(() => import("./demos/ai-chat-demo"), "AiChatDemo") },
  "sidebar": { kind: "block", label: "Sidebar", Demo: demo(() => import("./demos/sidebar-demo"), "SidebarDemo") },
  "ghost-mascot": { kind: "component", label: "Ghost mascot", Demo: demo(() => import("./demos/ghost-mascot-demo"), "GhostMascotDemo") },
  "generation-stats": { kind: "component", label: "Generation stats", Demo: demo(() => import("./demos/generation-stats-demo"), "GenerationStatsDemo") },
  "provider-keys": { kind: "component", label: "Provider keys", Demo: demo(() => import("./demos/provider-keys-demo"), "ProviderKeysDemo") },
  "model-marks": { kind: "component", label: "Model marks", Demo: demo(() => import("./demos/model-marks-demo"), "ModelMarksDemo") },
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

export type DemoKey = keyof typeof DEMOS;

export const GROUPS = [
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
    { label: "AI", keys: ["ai-workflow", "agent-status", "agent-timeline", "generation-stats", "provider-keys", "model-marks", "pii-redaction", "observability-trace"] },
    { label: "Characters and effects", keys: ["ai-mascot", "ghost-mascot", "voice-orb", "sand-text", "text-morph", "black-hole", "folder-stack"] },
  ],
  block: [
    { label: "Analytics", keys: ["metric-explorer", "usage-forecast", "call-insights", "lead-scoring"] },
    { label: "AI and agents", keys: ["ai-chat", "model-picker", "provider-connection", "prompt-studio", "agent-run", "agent-tasks", "agent-orchestrator", "knowledge-base", "eval-suite"] },
    { label: "Billing", keys: ["billing-overview", "usage-billing"] },
    { label: "Navigation", keys: ["sidebar", "app-sidebar", "resource-sidebar"] },
    { label: "Workspace", keys: ["team-members", "import-wizard", "selection-toolbar"] },
  ],
};

export type Entry = { key: DemoKey; kind: Kind; group: string; category?: string; label: string };

/** Every demo in sidebar order: kind, then category. The sidebar, the header tabs and the previous/next links all read this list. */
export const ENTRIES: Entry[] = GROUPS.flatMap((group) => {
  const categories: { label: string; keys: DemoKey[] }[] = CATEGORIES[group.kind] ?? [];
  const filed = new Set(categories.flatMap((category) => category.keys));
  const rest = (Object.keys(DEMOS) as DemoKey[]).filter((key) => DEMOS[key].kind === group.kind && !filed.has(key));
  const sections = rest.length ? [...categories, { label: categories.length ? "More" : "", keys: rest }] : categories;
  return sections.flatMap(({ label, keys }) =>
    keys.map((key) => ({ key, kind: group.kind, group: group.label, category: label || undefined, label: DEMOS[key].label })),
  );
});
