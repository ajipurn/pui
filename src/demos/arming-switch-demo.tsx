import { ArmingSwitch } from "@/components/pui/arming-switch/arming-switch";

/** A simulated deploy: the action resolves after 1.4s, as in the docs preview. */
const simulateDeploy = () => new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 1400));

const HINTS = {
  running: "Simulating the rollout to both regions.",
  done: "Simulated deploy finished. Lift the cover to run it again.",
  failed: "The rollout did not finish. Hold the lamp to retry.",
};

/** The docs preview at its own width. */
export function ArmingSwitchDemo() {
  return (
    <div style={{ display: "grid", width: "min(521.625px, 100%)" }}>
      <ArmingSwitch hints={HINTS} onConfirm={simulateDeploy} />
    </div>
  );
}
