import { IconDownload } from "@tabler/icons-react";
import { useState } from "react";
import { Button } from "@/components/pui/button/button";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@/components/pui/drawer/drawer";
import { Checkbox } from "@/components/pui/checkbox/checkbox";
import { SegmentedControl } from "@/components/pui/segmented-control/segmented-control";
import s from "./control-demo.module.css";

const edges = [
  { value: "left", label: "Left" }, { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" }, { value: "right", label: "Right" },
] as const;

export function DrawerDemo() {
  const [side, setSide] = useState<(typeof edges)[number]["value"]>("right");
  const [files, setFiles] = useState(true);
  const [notes, setNotes] = useState(false);
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <SegmentedControl fullWidth label="Drawer edge" size="sm" value={side} options={edges} onValueChange={setSide} />
      <Drawer>
        <DrawerTrigger asChild><Button variant="secondary"><IconDownload size="1em" aria-hidden />Export options</Button></DrawerTrigger>
        <DrawerContent side={side} title="Export project" description="Choose what goes in the archive."
          actions={<DrawerClose asChild><Button size="sm">Done</Button></DrawerClose>}>
          <div className={s.list}>
            <Checkbox label="Source files" checked={files} onCheckedChange={setFiles} />
            <Checkbox label="Review notes" checked={notes} onCheckedChange={setNotes} />
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
