import { useState } from "react";
import type { CSSProperties } from "react";
import { Combobox } from "@/components/pui/combobox/combobox";
import type { ComboboxOption } from "@/components/pui/combobox/combobox";
import styles from "./combobox-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };

// Keywords match too: "design" finds Emma, "engineering" Marcus, "research" Ava.
const people: ComboboxOption[] = [
  { value: "emma", label: "Emma Collins", keywords: ["design", "owner"] },
  { value: "marcus", label: "Marcus Johnson", keywords: ["engineering"] },
  { value: "ava", label: "Ava Mitchell", keywords: ["research"] },
];

/** A project's owner: Emma is set, typing filters by name or team, and clearing leaves the search open. */
export function ComboboxDemo() {
  const [owner, setOwner] = useState("emma");
  return (
    <div className={styles.preview} style={type}>
      <div className={styles.surface}>
        <Combobox label="Owner" value={owner} onValueChange={setOwner} options={people} placeholder="Search people" />
      </div>
      <div className={styles.status} role="status" />
    </div>
  );
}
