import { useRef } from "react";
import { PiiRedaction, type PiiRedactionHandle } from "@/components/pui/pii-redaction/pii-redaction";
import { piiSampleMessage, piiSampleModel, piiSampleNames, piiSampleReply, piiSampleUser } from "./data/pii-redaction";
import { simulatedSend, usePiiTour } from "./pii-redaction-simulation";

const sendSample = simulatedSend(piiSampleReply);

/** The sample support conversation, toured on a loop until a person takes over, centred in the docs preview width. */
export function PiiRedactionDemo() {
  const card = useRef<PiiRedactionHandle>(null);
  const frame = useRef<HTMLDivElement>(null);
  const tour = usePiiTour(card, frame);
  return (
    <div
      ref={frame}
      style={{ display: "flex", justifyContent: "center", width: "min(744px, 100%)" }}
      onPointerDownCapture={tour.stop}
      onKeyDownCapture={(e) => e.key !== "Tab" && tour.stop()}
    >
      <PiiRedaction
        ref={card}
        defaultMessage={piiSampleMessage}
        names={piiSampleNames}
        model={piiSampleModel}
        user={piiSampleUser}
        onSend={sendSample}
        onPhaseChange={tour.onPhaseChange}
      />
    </div>
  );
}
