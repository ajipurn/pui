import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { CommandMenu, type CommandEntry } from "../src/components/pui/blocks/app-sidebar/command-menu";
import { DataGrid } from "../src/components/pui/data-grid/data-grid";
import { HoldToConfirm } from "../src/components/pui/hold-to-confirm/hold-to-confirm";
import { MorphSelect } from "../src/components/pui/morph-select/morph-select";
import { SegmentedControl } from "../src/components/pui/segmented-control/segmented-control";
import { RichTextEditor } from "../src/components/pui/rich-text-editor/rich-text-editor";
import { SignaturePad } from "../src/components/pui/signature-pad/signature-pad";
import { TagInput } from "../src/components/pui/tag-input/tag-input";

const mount = document.createElement("div");
mount.id = "sdk-fixture";
mount.style.cssText = "position:fixed;inset:0;overflow:auto;background:white;z-index:9999;padding:16px";
document.body.append(mount);
const root = createRoot(mount);
const options = Array.from({ length: 1000 }, (_, i) => "Site " + i);

const commands: CommandEntry[] = options.map((label, index) => ({
  key: label, label, group: index === 0 ? "Go to" : "Projects", icon: null,
  run: () => { mount.dataset.command = label; },
}));

function Example() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const [segment, setSegment] = useState("a");
  const [confirmations, setConfirmations] = useState(0);
  return (
    <>
      <TagInput label="Languages" />
      <div dir="rtl">
        <SegmentedControl value={segment} onValueChange={setSegment} label="Section" options={[
          { value: "a", label: "One" }, { value: "b", label: "Two", disabled: true },
          { value: "c", label: "Three" }, { value: "d", label: "Four" },
        ]} />
      </div>
      <MorphSelect label="Dessert" searchable={false} items={[
        { value: "one", label: "Éclair" }, { value: "two", label: "Étoile" },
      ]} />
      <HoldToConfirm label="Hold to save" duration={350} onConfirm={() => setConfirmations(n => n + 1)} />
      <output>{confirmations}</output>
      <DataGrid label="Locations" columns={[{ key: "site", label: "Site", width: 240, type: "select", options }, { key: "notes", label: "Notes" }]}
        defaultRows={[{ id: "one", site: options[0] }]} />
      <RichTextEditor aria-label="Draft" />
      <SignaturePad label="Sign here" />
      <button ref={opener} type="button" onClick={() => setOpen(true)}>Browse projects</button>
      <CommandMenu open={open} onOpenChange={setOpen} entries={commands} opener={opener} onCreate={() => {}} />
    </>
  );
}

root.render(<Example />);
export function unmount() {
  root.unmount();
  mount.remove();
}
