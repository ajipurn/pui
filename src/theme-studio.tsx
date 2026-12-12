import { useState, type ReactNode } from "react";
import { ArrowRight, Check, CheckCheck, Code2, Copy, Layers, RotateCcw } from "lucide-react";
import { Button } from "./components/pui/button/button";
import { Checkbox } from "./components/pui/checkbox/checkbox";
import { Dialog, DialogClose, DialogContent } from "./components/pui/dialog/dialog";
import { Input } from "./components/pui/input/input";
import { Select } from "./components/pui/select/select";
import { Switch } from "./components/pui/switch/switch";
import { PuiTheme, type PuiThemeOptions } from "./components/pui/theme/theme";
import { WorkspacePreview } from "./workspace-preview";
import { UsagePreview } from "./usage-preview";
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
            {children ? children(value) : value}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const accessLevels = [
  { value: "private", label: "Private", description: "Only invited members" },
  { value: "team", label: "Team", description: "Everyone in this workspace" },
  { value: "", label: "Public", description: "Anyone with the link" },
];

function ProjectPreview() {
  const [project, setProject] = useState("Orbit");
  const [access, setAccess] = useState("team");
  const [updates, setUpdates] = useState(true);
  const [readme, setReadme] = useState(true);
  const [review, setReview] = useState(false);
  const [created, setCreated] = useState(false);
  const invalid = !project.trim();
  const visibility = accessLevels.find((level) => level.value === access)?.label;

  return (
    <form className={s.project} aria-label="Project preview" onSubmit={(event) => {
      event.preventDefault();
      if (!invalid) setReview(true);
    }}>
      <div className={s.art} aria-hidden>
        <svg viewBox="0 0 400 84" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 45 }, (_, n) => (
            <path key={n} d={`M -10 ${83 + n * 1.6} C 106 ${148 - n * 3.8}, 115 ${-61 + n * 5.2}, 231 ${33 + n * 1.65} S 349 ${-110 + n * 3.8}, 434 ${7 + n * 2.8}`}
              stroke="currentColor" fill="none" strokeWidth=".9" />
          ))}
        </svg>
        <span><Layers size="1.4em" strokeWidth={1.7} /></span>
      </div>
      <div className={s.projectBody}>
        <h2>{created ? "Project created" : "New project"}</h2>
        {created ? (
          <>
            <p role="status">{project.trim()} is ready in this preview. No data was sent.</p>
            <Button variant="secondary" onClick={() => setCreated(false)}>Edit project</Button>
          </>
        ) : (
          <>
            <Input label="Project name" value={project} onChange={(e) => setProject(e.target.value)}
              error={invalid ? "Enter a project name." : undefined} maxLength={60} />
            <Select label="Visibility" options={accessLevels} value={access} onValueChange={setAccess} />
            <Checkbox label="Add a README" checked={readme} onCheckedChange={setReadme} />
            <div className={s.toggle}>
              <label htmlFor="project-updates">Email updates</label>
              <Switch id="project-updates" size="sm" checked={updates} onCheckedChange={setUpdates} />
            </div>
            <Button type="submit" disabled={invalid}>Review project <ArrowRight size="1.1em" aria-hidden /></Button>
          </>
        )}
      </div>
      <Dialog open={review} onOpenChange={setReview}>
        <DialogContent title="Review project" description="This project stays in the preview."
          footer={<>
            <DialogClose asChild><Button variant="secondary">Back</Button></DialogClose>
            <Button onClick={() => { setReview(false); setCreated(true); }}>Create project</Button>
          </>}>
          <dl className={s.review}>
            <dt>Project</dt><dd>{project.trim()}</dd>
            <dt>Visibility</dt><dd>{visibility}</dd>
            <dt>README</dt><dd>{readme ? "Included" : "None"}</dd>
            <dt>Email updates</dt><dd>{updates ? "On" : "Off"}</dd>
          </dl>
        </DialogContent>
      </Dialog>
    </form>
  );
}

function ThemeCode({ settings, appearance }: { settings: Settings; appearance: PuiThemeOptions["appearance"] }) {
  const [status, setStatus] = useState("");
  const snippet = `import { PuiTheme } from "pui/theme";

<PuiTheme
  appearance="${appearance}" accent="${settings.accent}"
  scale={${settings.scale}} density="${settings.density}"
  radius="${settings.radius}" motion="${settings.motion}"
>
  <App />
</PuiTheme>`;
  return (
    <section className={s.code}>
      <header>
        <Code2 size={16} aria-hidden /> Theme code
        <Button variant="ghost" size="sm" onClick={async () => {
          try {
            await navigator.clipboard.writeText(snippet);
            setStatus("Copied");
          } catch {
            setStatus("Select the code to copy");
          }
        }}>
          {status === "Copied" ? <CheckCheck size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
          <span aria-live="polite">{status || "Copy code"}</span>
        </Button>
      </header>
      <pre><code>{snippet}</code></pre>
    </section>
  );
}

export function ThemeStudio({ settings, appearance, onChange }: { settings: Settings; appearance: PuiThemeOptions["appearance"]; onChange: (next: Settings) => void }) {
  const [preview, setPreview] = useState("project");
  const percent = Math.round(settings.scale * 100);
  return (
    <main className={s.studio}>
      <div className={s.intro}>
        <div>
          <h1>Theme studio</h1>
          <p>Adjust the preview, then explore the catalog with your theme.</p>
        </div>
        <Button variant="secondary" size="sm" onClick={() => onChange(studioDefaults)}>
          <RotateCcw size={14} aria-hidden /> Reset
        </Button>
      </div>
      <div className={s.layout}>
        <section className={s.settings} aria-label="Theme settings">
          <Choices label="Accent" current={settings.accent} values={["graphite", "iris", "blue", "jade", "amber", "rose"]}
            onPick={(accent) => onChange({ ...settings, accent })}>
            {(value) => <span data-pui-accent={value}>{value === settings.accent && <Check size={16} strokeWidth={2.5} />}</span>}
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
          <Choices label="Radius" current={settings.radius} values={["none", "small", "medium", "large", "full"]}
            onPick={(radius) => onChange({ ...settings, radius })}>
            {(radius) => <span className={s.corner} data-radius={radius} />}
          </Choices>
          <div className={s.motion}>
            <label htmlFor="studio-motion">Reduce motion</label>
            <Switch id="studio-motion" size="sm" checked={settings.motion === "reduced"}
              onCheckedChange={(reduced) => onChange({ ...settings, motion: reduced ? "reduced" : "system" })} />
          </div>
        </section>
        <PuiTheme {...settings} className={s.canvas} role="region" aria-label="Live preview">
          <SegmentedControl size="sm" label="Preview example" value={preview} onValueChange={setPreview}
            options={[{ value: "project", label: "Project" }, { value: "workspace", label: "Workspace" },
              { value: "usage", label: "Usage" }]} />
          {preview === "project" && <ProjectPreview />}
          {preview === "workspace" && <WorkspacePreview />}
          {preview === "usage" && <UsagePreview />}
        </PuiTheme>
      </div>
      <ThemeCode settings={settings} appearance={appearance} key={JSON.stringify([settings, appearance])} />
    </main>
  );
}
