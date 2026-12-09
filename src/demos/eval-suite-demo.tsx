import { EvalSuite } from "@/components/pui/blocks/eval-suite/eval-suite";

/** The block runs its own sample suite; the wrapper matches the docs preview's card width. */
export function EvalSuiteDemo() {
  return (
    <div style={{ width: "min(523.25px, 100%)" }}>
      <EvalSuite />
    </div>
  );
}
