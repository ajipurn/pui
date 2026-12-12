import { useState } from "react";
import { RulerSlider } from "@/components/pui/ruler-slider/ruler-slider";
import styles from "./ruler-slider-demo.module.css";

/** Centimetres to whole inches, then feet and the inches left over: 172 cm reads "5 ft 8 in", as on uiarc at every value from 120 to 220. */
const feetAndInches = (cm: number) => {
  const inches = Math.round(cm / 2.54);
  return `${Math.floor(inches / 12)} ft ${inches % 12} in`;
};

/** The Ruler slider preview from uiarc.dev: a height tape in centimetres that also reads out feet and inches, and a weight tape in half kilos. */
export function RulerSliderDemo() {
  const [height, setHeight] = useState(172);
  return (
    <div className={styles.demo}>
      <div className={styles.section}>
        <RulerSlider
          label="Height"
          unit="cm"
          min={120}
          max={220}
          value={height}
          onValueChange={setHeight}
        />
        <p className={styles.result}>
          That is <span className={styles.value}>{feetAndInches(height)}</span>
        </p>
      </div>
      <RulerSlider
        label="Weight"
        unit="kg"
        min={30}
        max={150}
        step={0.5}
        spacing={12}
        defaultValue={68.5}
      />
    </div>
  );
}
