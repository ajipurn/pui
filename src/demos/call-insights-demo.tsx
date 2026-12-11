import { CallInsights } from "@/components/pui/blocks/call-insights/call-insights";
import { call, moments, nextSteps, speakers, summary, summaryIcon, summaryModel } from "./data/call-insights";
import { loadClip } from "./call-insights-simulation";

/** The sample Ramp call, playing its summary and clip tour; the wrapper matches the docs preview frame. */
export function CallInsightsDemo() {
  return (
    <div style={{ width: "min(523.25px, 100%)" }}>
      <CallInsights
        call={call}
        speakers={speakers}
        moments={moments}
        summary={summary}
        summaryModel={summaryModel}
        summaryIcon={summaryIcon}
        nextSteps={nextSteps}
        loadClip={loadClip}
        autoPlay
      />
    </div>
  );
}
