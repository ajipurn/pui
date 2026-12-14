import { IconPencil, IconStack2 } from "@tabler/icons-react";
import { useState } from "react";
import { Button } from "@/components/pui/button/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/pui/dialog/dialog";
import { Input } from "@/components/pui/input/input";
import { Select } from "@/components/pui/select/select";
import s from "./control-demo.module.css";

export function DialogDemo() {
  const [name, setName] = useState("Orbit");
  const [access, setAccess] = useState("team");
  const [open, setOpen] = useState(false);
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <div className={s.row}>
        <span className={s.item}><IconStack2 size="1.1em" aria-hidden />{name} · {access === "team" ? "Team" : "Private"}</span>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button variant="secondary" size="sm"><IconPencil size="1em" aria-hidden /> Edit project</Button></DialogTrigger>
          <DialogContent title="Edit project" description="Manage the project name and visibility."
            footer={<>
              <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
              <Button form="project-form" type="submit">Save changes</Button>
            </>}>
            <form id="project-form" style={{ display: "grid", gap: "var(--pui-space-4)" }} onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              setName(String(data.get("name")).trim());
              setAccess(String(data.get("access")));
              setOpen(false);
            }}>
              <Input name="name" label="Name" defaultValue={name} maxLength={30} required pattern=".*\S.*" />
              <Select name="access" label="Visibility" defaultValue={access}
                options={[{ value: "team", label: "Team" }, { value: "private", label: "Private" }]} />
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
