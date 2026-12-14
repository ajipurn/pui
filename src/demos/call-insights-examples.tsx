import { useState, type CSSProperties } from "react";
import { CallInsights, type CallDetails, type CallMoment, type CallNextStep, type CallSpeaker } from "@/components/pui/blocks/call-insights/call-insights";

const root: CSSProperties = { display: "grid", gap: 8, width: "min(523px, 100%)" };
const caption: CSSProperties = { margin: 0, color: "var(--pui-text-secondary)", fontSize: "var(--pui-text-sm)" };

const call: CallDetails = {
  title: "Quarterly renewal check-in with the procurement and platform engineering working group",
  company: "Österreichische Bundesbahnen Infrastruktur",
  platform: "Google Meet",
  date: "Nov 3, 2026",
  duration: 1260,
};

const speakers: CallSpeaker[] = [
  { id: "lena", name: "Lena Okonkwo-Brandström", side: "internal", talk: 9 },
  { id: "jo", name: "Jo Park", title: "Head of procurement", side: "external", talk: 11 },
];

const moments: CallMoment[] = [
  { id: "a", type: "objection", at: 312, speakerId: "jo", clip: 4, quote: "We can't renew before legal signs off on the new data processing addendum, and that queue is about six weeks right now." },
  { id: "b", type: "pricing", at: 905, speakerId: "jo", clip: 3, quote: "Is the multi-year discount still on the table?" },
];

const nextSteps: CallNextStep[] = [
  { id: "dpa", label: "Send the signed data processing addendum, the subprocessor list and the 2026 penetration test summary to legal", ownerId: "lena", due: "Nov 5" },
  { id: "quote", label: "Requote at three years", ownerId: "lena", due: "Nov 7" },
];

/** The first clip loads after a beat; the second has no recording, so it shows "Clip unavailable". */
const loadClip = (moment: CallMoment, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const t = setTimeout(() => (moment.id === "b" ? reject(new Error("No recording")) : resolve()), 400);
    signal.addEventListener("abort", () => clearTimeout(t));
  });

/** A two-person call with no summary yet, clips without waveforms, long names, and the selected moment and done steps held by the app. */
export function Examples() {
  const [momentId, setMomentId] = useState("a");
  const [done, setDone] = useState<readonly string[]>(["quote"]);
  const [changed, setChanged] = useState<CallNextStep | null>(null);
  return (
    <div style={root}>
      <CallInsights
        call={call}
        speakers={speakers}
        moments={moments}
        summary=""
        nextSteps={nextSteps}
        momentId={momentId}
        onMomentIdChange={setMomentId}
        loadClip={loadClip}
        doneStepIds={done}
        onDoneStepIdsChange={(ids, step) => {
          setDone(ids);
          setChanged(step);
        }}
      />
      <p style={caption} data-testid="ci-app-state">
        The app holds moment {momentId}, done steps {done.length ? done.join(", ") : "none"}
        {changed && `, last changed ${changed.id}`}
      </p>
    </div>
  );
}
