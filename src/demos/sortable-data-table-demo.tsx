import { SortableDataTable } from "@/components/pui/sortable-data-table/sortable-data-table";
import s from "./control-demo.module.css";

const folders = [
  { name: "Brand assets", files: 31, size: 260 },
  { name: "Contracts", files: 9, size: 16 },
  { name: "Release notes", files: 12, size: 2 },
  { name: "Research", files: 24, size: 84 },
];

export function SortableDataTableDemo() {
  return (
    <div className={s.actions}>
      <SortableDataTable caption="Storage by folder" rows={folders} rowKey="name" selectable
        itemName={{ one: "folder", other: "folders" }} columns={[
          { key: "name", label: "Folder" },
          { key: "files", label: "Files" },
          { key: "size", label: "Storage", render: (value) => String(value) + " MB" },
        ]} />
    </div>
  );
}
