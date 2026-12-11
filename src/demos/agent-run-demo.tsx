import { useEffect, useRef, useState, type RefObject } from "react";
import { AgentRun } from "@/components/pui/blocks/agent-run/agent-run";
import { openSimulatedPullRequest, useSimulatedRun } from "./agent-run-simulation";
import { sampleModel, sampleScript, sampleTask } from "./data/agent-run";

function useInView(ref: RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

/** The simulation starts the sample run once the card is on screen and only ticks while it stays there; the wrapper matches the docs preview's card width. */
export function AgentRunDemo() {
  const frame = useRef<HTMLDivElement>(null);
  const inView = useInView(frame);
  const { state, start, restart, approve, reject } = useSimulatedRun(sampleScript, { running: inView });
  const started = useRef(false);
  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    start();
  }, [inView, start]);

  return (
    <div ref={frame} style={{ width: "min(523.25px, 100%)" }}>
      <AgentRun
        task={sampleTask}
        model={sampleModel}
        run={state}
        onApprove={approve}
        onReject={(_, reason) => reject(reason)}
        onOpenPullRequest={openSimulatedPullRequest}
        onRestart={restart}
      />
    </div>
  );
}
