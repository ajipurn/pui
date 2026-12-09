import { ModelPicker } from "@/components/pui/blocks/model-picker/model-picker";

// The docs preview canvas the block is shown on: its width, padding, height and fill at both breakpoints.
const CANVAS = `
.mp-demo-canvas {
  display: grid;
  place-items: center;
  width: min(627.625px, calc(100vw - 36px));
  min-height: 680px;
  padding: 14px;
  border: 1px solid light-dark(oklch(0.935 0 0), oklch(0.29 0 0));
  border-radius: 20px;
  background: light-dark(oklch(0.978 0 0), oklch(0.26 0 0));
}
@media (max-width: 639.98px) {
  .mp-demo-canvas { min-height: 520px; padding: 16px; }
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
