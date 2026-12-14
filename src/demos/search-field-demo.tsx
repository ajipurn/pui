import { IconFileText } from "@tabler/icons-react";
import { useState } from "react";
import { SearchField } from "@/components/pui/search-field/search-field";
import s from "./control-demo.module.css";

const pages = ["Overview", "Release notes", "Project settings", "Workspace settings"];
export function SearchFieldDemo() {
  const [query, setQuery] = useState("");
  const matches = pages.filter((page) => page.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <SearchField label="Find a page" placeholder="Search pages" value={query} onValueChange={setQuery} />
      <div role="status" className={s.list}>
        {matches.length ? matches.map((title) => <span key={title} className={s.item}><IconFileText size="1em" aria-hidden />{title}</span>) : "No pages found"}
      </div>
    </div>
  );
}
