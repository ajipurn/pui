import { ModelPicker } from "@/components/pui/blocks/model-picker/model-picker";

// The docs preview canvas the block is shown on: its width, padding, height and fill at both breakpoints.
const CANVAS = `
.mp-demo-canvas {
  display: grid;
  place-items: center;
  width: min(627.625px, 100%);
  min-height: 560px;
}
@media (max-width: 639.98px) {
  .mp-demo-canvas { min-height: 480px; }
}
`;

/** The block with no props shows the sample lineup, as in the docs preview. */
export function ModelPickerDemo() {
  return (
    <div className="mp-demo-canvas">
      <style>{CANVAS}</style>
      <ModelPicker />
    </div>
  );
}
