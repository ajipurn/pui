import { ModelPicker } from "@/components/pui/blocks/model-picker/model-picker";
import { featured, models, providers } from "./data/model-picker";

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

/** The docs preview's lineup: eight providers, four featured models and the rest under More models. */
export function ModelPickerDemo() {
  return (
    <div className="mp-demo-canvas">
      <style>{CANVAS}</style>
      <ModelPicker
        models={models}
        providers={providers}
        featured={featured}
        note="Prices per million tokens. Non-Anthropic prices are sample values"
      />
    </div>
  );
}
