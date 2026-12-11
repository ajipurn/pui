import { PiiRedaction } from "@/components/pui/pii-redaction/pii-redaction";
import { exampleMessage, exampleModel, exampleReply, exampleUser } from "./data/pii-redaction";
import { failingSend, simulatedSend } from "./pii-redaction-simulation";

const sendExample = simulatedSend(exampleReply);
const sendFailing = failingSend("The model is unavailable. Try again in a minute.");

/** An order note with a very long email, a model with a long name and no mark, and a person without an avatar; then an empty card whose model fails. */
export function Examples() {
  return (
    <div style={{ display: "grid", gap: 12, justifyItems: "center", width: "min(560px, 100%)" }}>
      <PiiRedaction defaultMessage={exampleMessage} model={exampleModel} user={exampleUser} onSend={sendExample} />
      <PiiRedaction model={exampleModel} user={exampleUser} onSend={sendFailing} />
    </div>
  );
}
