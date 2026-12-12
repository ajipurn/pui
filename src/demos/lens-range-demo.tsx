import { useState } from "react";
import { LensRange, type RangeValue } from "@/components/pui/lens-range/lens-range";
import { SegmentedControl, type Segment } from "@/components/pui/segmented-control/segmented-control";
import styles from "./lens-range-demo.module.css";

const PRESETS = [
  { value: 62_000, label: "Entry" },
  { value: 82_000, label: "Median" },
  { value: 104_000, label: "Top quarter" },
];

// Offers for the role, modelled as a normal distribution of yearly salaries.
const MEAN = 82_000;
const SD = 17_000;

function cdf(x: number) {
  const z = (x - MEAN) / (SD * Math.SQRT2);
  // Abramowitz and Stegun 7.1.26
  const t = 1 / (1 + 0.3275911 * Math.abs(z));
  const erf =
    1 - t * Math.exp(-z * z) * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  return 0.5 * (1 + Math.sign(z) * erf);
}

type Period = "yearly" | "monthly";

const PERIODS: readonly Segment<Period>[] = [
  { value: "yearly", label: "Yearly" },
  { value: "monthly", label: "Monthly" },
];

const FORMAT: Record<Period, (v: number) => string> = {
  yearly: (v) => `€${Math.round(v / 1000)}k`,
  monthly: (v) => `€${(v / 12_000).toFixed(1)}k`,
};

export function LensRangeDemo() {
  const [band, setBand] = useState<RangeValue>([74_000, 96_000]);
  const [period, setPeriod] = useState<Period>("yearly");
  const beats = Math.round(cdf(band[1]) * 100);
  const covers = Math.round((cdf(band[1]) - cdf(band[0])) * 100);

  return (
    <div className="card">
      <div className="head">
        <div>
          <h3 className="title">Senior product designer</h3>
          <span className="meta">Berlin, full time</span>
        </div>
        <SegmentedControl label="Show salary" size="sm" options={PERIODS} value={period} onValueChange={setPeriod} />
      </div>

      <LensRange
        label="Salary range"
        min={40_000}
        max={160_000}
        step={1000}
        value={band}
        onValueChange={setBand}
        presets={PRESETS}
        format={FORMAT[period]}
        thumbLabels={["Minimum salary", "Maximum salary"]}
      />

      <p className={styles.note} aria-live="polite">
        The top of this band beats <span className="figure">{beats}%</span> of offers for this role and covers{" "}
        <span className="figure">{covers}%</span> of the market.
      </p>
    </div>
  );
}
