import { useState } from "react";
import type { CSSProperties } from "react";
import { SearchField } from "@/components/pui/search-field/search-field";
import styles from "./search-field-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };

/** A project search: typing shows the clear button, and clearing or Escape empties the field. */
export function SearchFieldDemo() {
  const [query, setQuery] = useState("");
  return (
    <div className={styles.preview} style={type}>
      <div className={styles.surface}>
        <SearchField label="Search projects" placeholder="Search by name" value={query} onValueChange={setQuery} />
      </div>
      <div className={styles.status} role="status" />
    </div>
  );
}
