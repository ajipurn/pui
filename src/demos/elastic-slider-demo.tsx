import { useState } from "react";
import { IconRun, IconSnail, IconVolume, IconVolume2 } from "@tabler/icons-react";
import { ElasticSlider } from "@/components/pui/elastic-slider/elastic-slider";
import styles from "./elastic-slider-demo.module.css";

const icon = { size: 20, strokeWidth: "var(--pui-icon-stroke, 2)" };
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
    <div className={styles.demo}>
      <ElasticSlider
        label="Volume"
        defaultValue={64}
        format={(value) => `${value}%`}
        startIcon={<IconVolume2 {...icon} />}
        endIcon={<IconVolume {...icon} />}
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
          startIcon={<IconSnail {...icon} />}
          endIcon={<IconRun {...icon} />}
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
