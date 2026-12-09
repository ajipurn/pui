import { useId, useState } from "react";
import { ForecastChart } from "./forecast-chart";
import {
  dateLabel,
  formatNumber,
  formatRange,
  formatValue,
  project,
  ruleStatus,
  statusText,
  summarize,
  unitLabel,
  type Projection,
} from "./forecast";
import { useReducedMotion } from "./motion";
import { SegmentedControl } from "./segmented-control";
import { Counter, Rise, TextMorph, Words } from "./text-motion";
import { ACCOUNT, METRICS, PERIOD, RULES, type MetricId } from "./usage-data";
import styles from "./usage-forecast.module.css";

const PROJECTIONS = Object.fromEntries(METRICS.map((m) => [m.id, project(m)])) as Record<MetricId, Projection>;
const OPTIONS = METRICS.map((m) => ({ value: m.id, label: m.label }));

function Kpi({ term, value, unit, foot, over }: { term: string; value: string; unit?: string; foot: string; over?: boolean }) {
  return (
    <div className={styles.kpi}>
      <dt>{term}</dt>
      <dd className={styles.value} data-tone={over ? "over" : undefined}>
        <span className={styles.num}>
          <Counter value={value} />
        </span>
        {unit && <Rise className={styles.unit} text={unit} />}
      </dd>
      <dd className={styles.foot}>
        <Rise text={foot} />
      </dd>
    </div>
  );
}

/**
 * A billing period usage chart with a forecast cone, a draggable budget line that dates the
 * crossing, and alert rules. Takes no props: readings and metrics are sample data in
 * usage-data.ts, and alert emails are simulated.
 */
export function UsageForecast() {
  const id = useId();
  const reduced = useReducedMotion();
  const [metricId, setMetricId] = useState<MetricId>(METRICS[0].id);
  const [budgets, setBudgets] = useState(
    () => Object.fromEntries(METRICS.map((m) => [m.id, m.budget.initial])) as Record<MetricId, number>,
  );
  const [rulesOn, setRulesOn] = useState(() => RULES.map((r) => r.on));

  const metric = METRICS.find((m) => m.id === metricId)!;
  const projection = PROJECTIONS[metricId];
  const budget = budgets[metricId];
  const s = summarize(metric, projection, budget);
  const { values, lower, upper } = projection;
  const { today, days } = PERIOD;
  const tableId = `${id}-table`;
  const noteId = `${id}-note`;
  const rules = RULES.map((r, i) => ({ share: r.share, on: rulesOn[i], status: statusText(ruleStatus(projection, budget * r.share)) }));

  return (
    <section className={styles.root} aria-labelledby={`${id}-title`}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.heading}>
            <h2 id={`${id}-title`}>Usage forecast</h2>
            <p>{ACCOUNT}</p>
          </div>
          <SegmentedControl label="Metric" options={OPTIONS} value={metricId} onChange={setMetricId} />
        </header>

        <div className={styles.story}>
          <p className={styles.headline}>
            <Words text={s.headline} />
          </p>
          <p className={styles.detail}>
            <Words text={s.detail} />
          </p>
          <p className={styles.srOnly} aria-live="polite">
            {s.live}
          </p>
        </div>

        <dl className={styles.kpis}>
          <Kpi term="Used so far" value={formatNumber(metric, values[today])} unit={unitLabel(metric)} foot={`${s.usedShare}% of budget`} />
          <Kpi
            term={`Projected by ${dateLabel(days)}`}
            value={formatNumber(metric, values[days])}
            unit={unitLabel(metric)}
            foot={`Likely ${formatRange(metric, lower[days], upper[days], "–")}`}
          />
          <Kpi term="Cost above budget" value={s.costLabel} foot={s.costNote} over={s.cost > 0} />
        </dl>

        <ForecastChart
          metric={metric}
          projection={projection}
          budget={budget}
          onBudget={(v) => setBudgets((b) => ({ ...b, [metricId]: v }))}
          rules={rules}
          label={s.label}
          tableId={tableId}
          noteId={noteId}
          reduced={reduced}
        />

        <footer className={styles.footer}>
          <div className={styles.rules} role="group" aria-label="Budget alerts" aria-describedby={noteId}>
            <span className={styles.rulesLabel}>Alert at</span>
            {rules.map((r, i) => {
              const pct = Math.round(r.share * 100);
              return (
                <button
                  key={r.share}
                  type="button"
                  className={styles.rule}
                  aria-pressed={r.on}
                  aria-label={`${pct}% of budget, ${r.status.toLowerCase()}`}
                  onClick={() => setRulesOn((on) => on.map((v, k) => (k === i ? !v : v)))}
                >
                  <span className={styles.check} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span className={styles.rulePct}>{pct}%</span>
                  <span className={styles.ruleWhen}>
                    <TextMorph text={r.status} />
                  </span>
                </button>
              );
            })}
          </div>
          <ul className={styles.legend} aria-label="Legend">
            <li>
              <svg width="16" height="8" aria-hidden="true">
                <line className={styles.actual} x1="1" x2="15" y1="4" y2="4" />
              </svg>
              Actual
            </li>
            <li>
              <svg width="16" height="8" aria-hidden="true">
                <line className={styles.forecast} x1="0" x2="16" y1="4" y2="4" />
              </svg>
              Forecast
            </li>
            <li>
              <svg width="12" height="10" aria-hidden="true">
                <rect className={styles.band} width="12" height="10" rx="2" />
              </svg>
              Likely range
            </li>
            <li>
              <svg width="16" height="8" aria-hidden="true">
                <line className={`${styles.actual} ${styles.over}`} x1="1" x2="15" y1="4" y2="4" />
              </svg>
              Over budget
            </li>
          </ul>
          <p className={styles.srOnly} id={noteId}>
            Drag the budget line or use the arrow keys.
          </p>
        </footer>

        <div className={styles.srOnly}>
          <table id={tableId}>
            <caption>
              {metric.label}, {dateLabel(1)} to {days}, {PERIOD.year}
            </caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Reading</th>
                <th scope="col">Likely range</th>
              </tr>
            </thead>
            <tbody>
              {values.slice(1).map((v, i) => {
                const d = i + 1;
                return (
                  <tr key={d}>
                    <th scope="row">{d <= today ? dateLabel(d) : `${dateLabel(d)} (forecast)`}</th>
                    <td>{formatValue(metric, v)}</td>
                    <td>{d <= today ? "Measured" : formatRange(metric, lower[d], upper[d], " to ")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
