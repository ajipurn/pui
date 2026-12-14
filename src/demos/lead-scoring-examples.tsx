import { useRef, useState, type CSSProperties } from "react";
import { LeadScoring, type Lead, type LeadCrm } from "@/components/pui/blocks/lead-scoring/lead-scoring";

const root: CSSProperties = { display: "grid", gap: 16, width: "min(480px, 100%)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

const crms: LeadCrm[] = [{ id: "pipedrive", name: "Pipedrive" }];

const leads: Lead[] = [
  {
    id: "w",
    name: "Wilhelmina Vandenberg-Oyelaran",
    title: "Director of revenue operations and partner enablement",
    company: "Københavns Kommune Digitalisering",
    received: "Yesterday",
    reason: "Asked for a quote covering 2,400 seats across eleven municipal departments, with on-premises hosting",
    signals: [
      { kind: "pricing", label: "Asked for a quote" },
      { kind: "security", label: "On-premises hosting" },
    ],
    score: 71,
  },
  { id: "k", name: "Ko", title: "Founder", company: "Ko", received: "3d ago", reason: "Signed up, no activity since", score: 12 },
  { id: "s", name: "Sam Rivera", title: "CTO", company: "Fieldwork", received: "4d ago", reason: "Waiting on enrichment", scoring: true },
];

/** A single CRM (no picker), leads with no marks or breakdown, one still scoring, a push that fails once, and an empty queue. */
export function Examples() {
  const attempts = useRef(0);
  const [last, setLast] = useState("nothing pushed yet");
  const onPush = (lead: Lead, crm: LeadCrm, signal: AbortSignal) =>
    new Promise<void>((resolve, reject) => {
      const fail = attempts.current++ === 0;
      setLast(`pushing ${lead.id} to ${crm.id}`);
      const t = setTimeout(() => {
        setLast(`${fail ? "failed" : "pushed"} ${lead.id} to ${crm.id}`);
        if (fail) reject(new Error("Pipedrive is down"));
        else resolve();
      }, 700);
      signal.addEventListener("abort", () => clearTimeout(t));
    });
  return (
    <div style={root}>
      <LeadScoring title="Public sector pipeline" leads={leads} crms={crms} onPush={onPush} defaultExpandedId="w" />
      <p style={caption} data-testid="ls-app-state">
        The first push fails, so Retry shows; the second goes through. App: {last}
      </p>
      <LeadScoring title="Partner referrals" leads={[]} empty="No referrals this week" />
    </div>
  );
}
