import { useId, useMemo, useState } from "react";
import { SegmentedControl } from "../../segmented-control/segmented-control";
import { TextMorph } from "../../text-morph/text-morph";
import { ForecastChart } from "./forecast-chart";
import {
  calendarOf,
  formatNumber,
  formatRange,
  formatValue,
  project,
  ruleStatus,
  statusText,
  summarize,
  unitLabel,
  type ForecastPeriod,
  type ForecastRule,
  type Metric,
} from "./forecast";
import { useReducedMotion } from "./motion";
import { Counter, Rise, Words } from "./text-motion";
import styles from "./usage-forecast.module.css";

export type { ForecastPeriod, ForecastRule, Metric } from "./forecast";

/** Alerts at half the budget, most of it and all of it; the last two start on. */
const DEFAULT_RULES: ForecastRule[] = [
  { share: 0.5, on: false },
  { share: 0.8, on: true },
  { share: 1, on: true },
];

export interface UsageForecastProps {
  /** Metered resources, in the order of the metric switch. Each has its readings up to today and its expected pace. */
  metrics: Metric[];
  /** The billing period the readings cover. */
  period: ForecastPeriod;
  /** One line under the title, such as the account, plan and renewal date. */
  subtitle?: string;
  /** The metric on show. Controlled with `onMetricIdChange`; leave it out to let the block keep it. */
  metricId?: string;
  /** The metric shown first when `metricId` is not set. Defaults to the first metric. */
  defaultMetricId?: string;
  onMetricIdChange?: (metricId: string) => void;
  /** Budget per metric id, in the metric's unit. Controlled with `onBudgetsChange`. */
  budgets?: Record<string, number>;
  /** Starting budgets when `budgets` is not set. A metric without one starts at its `budget.max`. */
  defaultBudgets?: Record<string, number>;
  /** Called as the budget line is dragged or stepped, with every metric's budget. */
  onBudgetsChange?: (budgets: Record<string, number>) => void;
  /** Alert thresholds as shares of the budget, and which are on. Controlled with `onRulesChange`. */
  rules?: ForecastRule[];
  /** Starting alerts when `rules` is not set. Defaults to 50% (off), 80% and 100% (on). */
  defaultRules?: ForecastRule[];
  /** Called when an alert is switched on or off, with every rule. */
  onRulesChange?: (rules: ForecastRule[]) => void;
  /** ISO currency code for the cost above budget. */
  currency?: string;
  className?: string;
}

function useControllable<T>(value: T | undefined, initial: T, onChange?: (next: T) => void) {
  const [own, setOwn] = useState(initial);
  const current = value ?? own;
  const set = (next: T) => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };
  return [current, set] as const;
}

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
 * crossing, and alert rules. The block projects each metric's readings to the end of the period
 * from its pace; budgets and alert rules are the app's to keep through the change callbacks.
 */
export function UsageForecast({
  metrics,
  period,
  subtitle,
  metricId: metricIdProp,
  defaultMetricId,
  onMetricIdChange,
  budgets: budgetsProp,
  defaultBudgets = {},
  onBudgetsChange,
  rules: rulesProp,
  defaultRules = DEFAULT_RULES,
  onRulesChange,
  currency = "USD",
  className,
}: UsageForecastProps) {
  const id = useId();
  const reduced = useReducedMotion();
  const [metricId, setMetricId] = useControllable(metricIdProp, defaultMetricId ?? metrics[0]?.id ?? "", onMetricIdChange);
  const [budgets, setBudgets] = useControllable(budgetsProp, defaultBudgets, onBudgetsChange);
  const [ruleList, setRules] = useControllable(rulesProp, defaultRules, onRulesChange);

  const calendar = useMemo(() => calendarOf(period), [period.start, period.days]);
  const metric = metrics.find((m) => m.id === metricId) ?? metrics[0];
  const projection = useMemo(() => project(metric, calendar), [metric, calendar]);
  const budget = budgets[metric.id] ?? metric.budget.max;
  const s = summarize(metric, projection, budget, calendar, currency);
  const { values, lower, upper, today, days } = projection;
  const dateLabel = calendar.label;
  const tableId = `${id}-table`;
  const noteId = `${id}-note`;
  const rules = ruleList.map((r) => ({ share: r.share, on: r.on, status: statusText(ruleStatus(projection, budget * r.share), calendar) }));

  return (
    <section className={[styles.root, className].filter(Boolean).join(" ")} aria-labelledby={`${id}-title`}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.heading}>
            <h2 id={`${id}-title`}>Usage forecast</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <SegmentedControl
            label="Metric"
            options={metrics.map((m) => ({ value: m.id, label: m.label }))}
            value={metric.id}
            onValueChange={setMetricId}
          />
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
          onBudget={(v) => setBudgets({ ...budgets, [metric.id]: v })}
          rules={rules}
          calendar={calendar}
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
                  onClick={() => setRules(ruleList.map((rule, k) => (k === i ? { ...rule, on: !rule.on } : rule)))}
                >
                  <span className={styles.check} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span className={styles.rulePct}>{pct}%</span>
                  <span className={styles.ruleWhen}>
                    <TextMorph>{r.status}</TextMorph>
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
              {metric.label}, {dateLabel(1)} to {dateLabel(days)}, {calendar.year}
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
