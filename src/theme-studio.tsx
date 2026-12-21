import { lazy, Suspense, useState, type ReactNode } from "react";
import { IconAdjustmentsHorizontal, IconCheck, IconCode, IconRotate } from "@tabler/icons-react";
import { Button } from "./components/pui/button/button";
import { Switch } from "./components/pui/switch/switch";
import { CodeBlock, CopyButton } from "./code-block";
import { ProjectPreview } from "./project-preview";
import { PuiTheme, type PuiThemeOptions } from "./components/pui/theme/theme";
import { SegmentedControl } from "./components/pui/segmented-control/segmented-control";
import { studioDefaults, type Settings } from "./studio-settings";
import s from "./theme-studio.module.css";

function Choices<T extends string>({ label, values, current, onPick, children }: {
  label: string;
  values: readonly T[];
  current: T;
  onPick: (value: T) => void;
  children?: (value: T) => ReactNode;
}) {
  return (
    <fieldset className={s.setting}>
      <legend>{label}<span>{current}</span></legend>
      <div className={children ? s.swatches : s.segments}>
        {values.map((value) => (
          <label key={value} title={value}>
            <input type="radio" name={label} aria-label={value} value={value}
              checked={value === current} onChange={() => onPick(value)} />
            {children ? children(value) : <><span className={s.density} data-density={value} />{value}</>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const loadWorkspace = () => import("./workspace-preview");
const loadUsage = () => import("./usage-preview");
const WorkspacePreview = lazy(async () => ({ default: (await loadWorkspace()).WorkspacePreview }));
const UsagePreview = lazy(async () => ({ default: (await loadUsage()).UsagePreview }));
const previews = [
  { value: "project", label: "Project" },
  { value: "workspace", label: "Workspace" },
  { value: "usage", label: "Usage" },
];

type StudioProps = {
  settings: Settings;
  appearance: PuiThemeOptions["appearance"];
  onChange: (next: Settings) => void;
};

export function ThemeStudio({ settings, appearance, onChange }: StudioProps) {
  const [preview, setPreview] = useState("project");
  const percent = Math.round(settings.scale * 100);
  const snippet = `import { PuiTheme } from "@/components/pui/theme/theme";

<PuiTheme
  appearance="${appearance}" accent="${settings.accent}"
  scale={${settings.scale}} density="${settings.density}"
  radius="${settings.radius}" motion="${settings.motion}"
>
  <App />
</PuiTheme>`;
  return (
    <main className={s.studio}>
      <div className={s.intro}>
        <div>
          <h1 className="doc-title">Theme studio</h1>
          <p>Customize your theme and preview it across the component library.</p>
        </div>
        <CopyButton key={snippet} text={snippet} label="Copy theme" />
      </div>
      <div className={s.layout}>
        <section className={s.preview}>
          <header className={s.bar}>
            <h2><span className={s.live} />Live preview</h2>
            <SegmentedControl size="sm" label="Preview example" value={preview} onValueChange={setPreview}
              options={previews} onOptionIntent={(value) => {
                if (value === "usage") void loadUsage();
                if (value === "workspace") void loadWorkspace();
              }} />
          </header>
          <PuiTheme {...settings} className={`${s.canvas} marks`} role="region" aria-label="Live preview">
            <Suspense fallback={<span role="status">Loading preview…</span>}>
              {preview === "project" && <ProjectPreview />}
              {preview === "workspace" && <WorkspacePreview />}
              {preview === "usage" && <UsagePreview />}
            </Suspense>
          </PuiTheme>
        </section>
        <section className={s.settings} aria-label="Theme settings">
          <header className={s.bar}>
            <h2><IconAdjustmentsHorizontal size={15} aria-hidden /> Customize</h2>
            <Button variant="ghost" size="sm" onClick={() => onChange(studioDefaults)}>
              <IconRotate size={14} aria-hidden /> Reset
            </Button>
          </header>
          <Choices label="Accent color" current={settings.accent} values={["graphite", "iris", "blue", "jade", "amber", "rose"]}
            onPick={(accent) => onChange({ ...settings, accent })}>
            {(value) => <span data-pui-accent={value}>{value === settings.accent && <IconCheck aria-hidden="true" size={14} strokeWidth={2.5} />}</span>}
          </Choices>
          <label className={s.setting}>
            <span>Scale <output>{percent}%</output></span>
            <input type="range" aria-label="Scale" value={percent} min={80} max={120} step={5} aria-valuetext={percent + "%"}
              style={{ backgroundSize: ((percent - 80) * 2.5) + "% 4px, 100% 4px" }}
              onChange={(e) => onChange({ ...settings, scale: e.target.valueAsNumber / 100 })} />
            <span className={s.ticks}><span>80%</span><span>100%</span><span>120%</span></span>
          </label>
          <Choices label="Density" current={settings.density} values={["compact", "default", "comfortable"]}
            onPick={(density) => onChange({ ...settings, density })} />
          <Choices label="Corner radius" current={settings.radius} values={["none", "small", "medium", "large", "full"]}
            onPick={(radius) => onChange({ ...settings, radius })}>
            {(radius) => <span className={s.corner} data-radius={radius} />}
          </Choices>
          <div className={s.motion}>
            <label htmlFor="studio-motion">Reduce motion<small>Minimize animations in previews</small></label>
            <Switch aria-label="Reduce motion" id="studio-motion" size="sm" checked={settings.motion === "reduced"}
              onCheckedChange={(reduced) => onChange({ ...settings, motion: reduced ? "reduced" : "system" })} />
          </div>
        </section>
      </div>
      <section className={s.code}>
        <h2><IconCode size={18} aria-hidden /> Theme code</h2>
        <CodeBlock title="theme.tsx" code={snippet} />
      </section>
    </main>
  );
}
