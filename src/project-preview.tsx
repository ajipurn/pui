import { useState } from "react";
import { IconArrowRight, IconStack2 } from "@tabler/icons-react";
import { Button } from "./components/pui/button/button";
import { Checkbox } from "./components/pui/checkbox/checkbox";
import { Dialog, DialogClose, DialogContent } from "./components/pui/dialog/dialog";
import { Input } from "./components/pui/input/input";
import { Select } from "./components/pui/select/select";
import { Switch } from "./components/pui/switch/switch";
import s from "./theme-studio.module.css";

const accessLevels = [
  { value: "private", label: "Private", description: "Only invited members" },
  { value: "team", label: "Team", description: "Everyone in this workspace" },
  { value: "", label: "Public", description: "Anyone with the link" },
];

export function ProjectPreview() {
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
        <span><IconStack2 aria-hidden="true" size="var(--pui-icon-xl)" strokeWidth="var(--pui-icon-stroke, 2)" /></span>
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
            <Button type="submit" disabled={invalid}>Review project <IconArrowRight aria-hidden /></Button>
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
