import { useState, type CSSProperties } from "react";
import { Rabbit, Snail, Volume, Volume2 } from "lucide-react";
import { ElasticSlider } from "@/components/pui/elastic-slider/elastic-slider";
import styles from "./elastic-slider-demo.module.css";

// uiarc's page typography, which its preview inherits: 15px body text, tracking and leading.
const type: CSSProperties = {
  fontSize: "var(--pui-text-base)",
  letterSpacing: "-0.15px",
  lineHeight: 1.4,
};
const icon = { size: 20, strokeWidth: 1.75 };
// An episode that runs 42 minutes at 1×.
const EPISODE_MINUTES = 42;
const speedMarks = [0.5, 1, 1.5, 2].map((value) => ({
  value,
  label: `${value}×`,
}));

/** The Elastic slider preview from uiarc.dev: a volume slider, and a playback speed slider with detents that retimes an episode as it moves. */
export function ElasticSliderDemo() {
  const [speed, setSpeed] = useState(1);
  return (
    <div className={styles.demo} style={type}>
      <ElasticSlider
        label="Volume"
        defaultValue={64}
        format={(value) => `${value}%`}
        startIcon={<Volume {...icon} />}
        endIcon={<Volume2 {...icon} />}
      />
      <div className={styles.section}>
        <ElasticSlider
          label="Playback speed"
          value={speed}
          onValueChange={setSpeed}
          min={0.25}
          max={2.5}
          step={0.05}
          largeStep={0.25}
          marks={speedMarks}
          format={(value) => `${value}×`}
          startIcon={<Snail {...icon} />}
          endIcon={<Rabbit {...icon} />}
        />
        <p className={styles.result}>
          Episode 118 plays in{" "}
          <span className={styles.value}>
            {Math.round(EPISODE_MINUTES / speed)} min
          </span>{" "}
          at this speed
        </p>
      </div>
    </div>
  );
}
