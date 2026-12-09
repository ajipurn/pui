import { useState } from "react";
import { Sunburst } from "@/components/pui/sunburst/sunburst";
import { AUGUST, SEPTEMBER } from "./sunburst-data";

const MONTHS = {
  aug: { label: "Aug", name: "August 2026", data: AUGUST },
  sep: { label: "Sep", name: "September 2026", data: SEPTEMBER },
} as const;

type Month = keyof typeof MONTHS;

const formatSpend = (value: number) => (value >= 1000 ? `$${(value / 1000).toFixed(1)}K` : `$${Math.round(value)}`);

export function SunburstDemo() {
  const [month, setMonth] = useState<Month>("sep");
  const current = MONTHS[month];

  return (
    <section className="card card-wide" aria-labelledby="sunburst-title">
      <div className="head">
        <div>
          <h3 className="title" id="sunburst-title">
            Cloud spend
          </h3>
          <span className="meta">{current.name}</span>
        </div>
        <div className="periods" role="group" aria-label="Month">
          {(Object.keys(MONTHS) as Month[]).map((m) => (
            <button key={m} type="button" className="period" aria-pressed={month === m} onClick={() => setMonth(m)}>
              {MONTHS[m].label}
            </button>
          ))}
        </div>
      </div>

      <Sunburst data={current.data} label={`Cloud spend, ${current.name}`} formatValue={formatSpend} />
    </section>
  );
}
