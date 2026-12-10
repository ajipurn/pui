import { useState } from "react";
import type { CSSProperties } from "react";
import { FileText, FolderKanban } from "lucide-react";
import { ExpandingSearch } from "@/components/pui/expanding-search/expanding-search";
import type { ExpandingSearchItem } from "@/components/pui/expanding-search/expanding-search";
import styles from "./expanding-search-demo.module.css";

// uiarc's page typography, which its preview inherits.
const type: CSSProperties = { fontSize: 15, letterSpacing: "-0.15px", lineHeight: 1.4 };

const project = <FolderKanban width={16} height={16} strokeWidth={1.75} />;
const doc = <FileText width={16} height={16} strokeWidth={1.75} />;

// Projects come first, so their group heads the results. Keywords find a row by words its title and meta lack; they were recovered
// by typing every two-letter query into the uiarc preview and noting which rows matched only through a hidden word.
const items: ExpandingSearchItem[] = [
  { id: "billing-migration", title: "Billing migration", group: "Projects", meta: "Payments · Due Oct 14", icon: project, keywords: ["invoices"] },
  { id: "mobile-onboarding", title: "Mobile onboarding", group: "Projects", meta: "Growth · Due Nov 3", icon: project, keywords: ["signup", "ios", "android"] },
  { id: "q4-planning", title: "Q4 planning", group: "Projects", meta: "Leadership · 8 docs", icon: project, keywords: ["roadmap", "goals"] },
  { id: "customer-portal", title: "Customer portal", group: "Projects", meta: "Support · 5 open tasks", icon: project, keywords: ["help", "tickets"] },
  { id: "release-checklist", title: "Release checklist", group: "Docs", meta: "Engineering · Edited Sep 18", icon: doc, keywords: ["ship", "deploy", "launch"] },
  { id: "incident-runbook", title: "Incident response runbook", group: "Docs", meta: "Platform · Edited Sep 12", icon: doc, keywords: ["outage", "on call"] },
  { id: "pricing-copy", title: "Pricing page copy", group: "Docs", meta: "Marketing · Edited Sep 20", icon: doc, keywords: ["plans", "website"] },
  { id: "rate-limits", title: "API rate limits", group: "Docs", meta: "Platform · Edited Sep 3", icon: doc, keywords: ["throttle"] },
  { id: "billing-faq", title: "Billing FAQ for support", group: "Docs", meta: "Support · Edited Sep 19", icon: doc, keywords: ["refunds", "invoices"] },
];

const suggestions = ["release-checklist", "billing-migration", "pricing-copy"].map((id) => items.find((item) => item.id === id)!);

/** A header search: the icon opens to recent items, typing ranks projects and docs, and choosing one names it below. */
export function ExpandingSearchDemo() {
  const [opened, setOpened] = useState("");
  return (
    <div className={styles.stage} style={type}>
      <div className={styles.lane}>
        <ExpandingSearch label="Search projects and docs" items={items} suggestions={suggestions} maxResults={5} anchor="center"
          emptyHint="Try a project or doc title, like billing or checklist." onSelect={(item) => setOpened(item.title)} />
      </div>
      <p className={styles.status} role="status">{opened && `Opened ${opened}`}</p>
    </div>
  );
}
