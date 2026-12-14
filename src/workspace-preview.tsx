import { useMemo, useState } from "react";
import {
  IconAdjustmentsHorizontal, IconDots, IconFileText, IconFolder, IconSortAscendingLetters,
} from "@tabler/icons-react";
import { Badge } from "./components/pui/badge/badge";
import { Breadcrumb } from "./components/pui/breadcrumb/breadcrumb";
import { IconButton } from "./components/pui/button/button";
import { Disclosure } from "./components/pui/accordion/accordion";
import { Drawer, DrawerContent } from "./components/pui/drawer/drawer";
import { DropdownMenu } from "./components/pui/dropdown-menu/dropdown-menu";
import { FileDropzone } from "./components/pui/file-dropzone/file-dropzone";
import { Progress } from "./components/pui/progress/progress";
import { RadioGroup } from "./components/pui/radio-group/radio-group";
import { SearchField } from "./components/pui/search-field/search-field";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/pui/tabs/tabs";
import { Textarea } from "./components/pui/textarea/textarea";
import { Tooltip } from "./components/pui/tooltip/tooltip";
import s from "./theme-studio.module.css";

const initialFiles = ["Project brief.pdf", "Type scale.txt", "Release notes.md"];

export function WorkspacePreview() {
  const [files, setFiles] = useState(initialFiles);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(false);
  const [menu, setMenu] = useState(false);
  const [settings, setSettings] = useState(false);
  const [access, setAccess] = useState("Private");
  const visible = useMemo(() => {
    const matches = files.filter((name) => name.toLowerCase().includes(query.toLowerCase().trim()));
    return sort ? matches.sort((a, b) => a.localeCompare(b)) : matches;
  }, [files, query, sort]);

  return (
    <section className={s.workspace} aria-label="Workspace preview">
      <div className={s.workspaceHead}>
        <IconFolder size="1.2em" aria-hidden />
        <Breadcrumb ariaLabel="Current folder" items={[{ label: "Projects" }, { label: "Orbit" }]} />
        <DropdownMenu open={menu} onOpenChange={setMenu}
          trigger={
            <Tooltip content="Folder actions" disabled={menu}>
              <IconButton variant="ghost" size="sm" aria-label="Folder actions"><IconDots aria-hidden="true" size="1.3em" /></IconButton>
            </Tooltip>
          }
          items={[
            { type: "checkbox", label: "Sort by name", icon: <IconSortAscendingLetters aria-hidden="true" size={16} />, checked: sort, onCheckedChange: setSort },
            { label: "Access settings", icon: <IconAdjustmentsHorizontal aria-hidden="true" size={16} />, onSelect: () => setSettings(true) },
          ]}
        />
      </div>
      <Tabs defaultValue="files" size="sm">
        <TabsList aria-label="Project sections">
          <TabsTrigger value="files">Files <Badge size="sm">{files.length}</Badge></TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
        <TabsContent value="files" forceMount>
          <SearchField label="Find files" placeholder="Find files" hideLabel size="sm" value={query} onValueChange={setQuery} />
          <ul className={s.files} aria-label="Files">
            {visible.map((file) => <li key={file}><IconFileText size="1.1em" aria-hidden /><span>{file}</span></li>)}
            {!visible.length && <li>No matching files</li>}
          </ul>
          <Progress label="File slots" max={8} value={files.length} showValue valueLabel={files.length + " of 8"} />
        </TabsContent>
        <TabsContent value="notes" forceMount>
          <Textarea label="Team notes" rows={4} defaultValue="Check the type scale before sharing." />
        </TabsContent>
      </Tabs>
      <Disclosure title="Add files" size="sm" disabled={files.length === 8}>
        <FileDropzone label="Choose files" description="Only filenames appear in this preview."
          onFiles={(picked) => {
            setFiles((previous) => Array.from(new Set([...previous, ...picked.map((file) => file.name)])).slice(0, 8));
            setQuery("");
          }} />
      </Disclosure>
      <Drawer open={settings} onOpenChange={setSettings}>
        <DrawerContent title="Access settings" description="Preview changes only." width="24rem">
          <RadioGroup label="Folder access" value={access} onValueChange={setAccess}
            options={["Private", "Workspace", "Public link"].map((label) => ({ label, value: label }))} />
        </DrawerContent>
      </Drawer>
    </section>
  );
}
