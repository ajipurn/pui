import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AlertsEditor } from "./alerts";
import { AnimatedCounter } from "./animated-counter";
import {
  billingPeriod,
  currentPlan,
  dailySpend,
  invoices as sampleInvoices,
  meters as sampleMeters,
  paymentMethod,
  spendAlerts,
  upgradePlan,
  type BillingPeriod,
  type Invoice,
  type Meter,
  type PaymentMethod,
  type Plan,
  type SpendAlert,
} from "./billing-data";
import { meterView, money, offerLead, offerPerks, pace, periodDate, spendModel } from "./billing-math";
import { Button } from "./button";
import { AlertIcon, CheckIcon, MailIcon, SlackIcon } from "./icons";
import { InvoiceTable } from "./invoices";
import { MeterList } from "./meters";
import { EASE, useReducedMotion } from "./motion";
import { SpendChart } from "./spend-chart";
import { TextMorph } from "./text-morph";
import { UpgradeSheet } from "./upgrade-sheet";
import styles from "./usage-billing.module.css";

export type { BillingPeriod, Invoice, Meter, PaymentMethod, Plan, SpendAlert } from "./billing-data";

export interface UsageBillingProps {
  /** The current billing period and which day it is. */
  period?: BillingPeriod;
  /** Usage charges per day so far. Its length is the number of days elapsed. */
  daily?: number[];
  /** Monthly budget drawn on the chart. */
  budget?: number;
  /** Metered resources: id, name, unit, used, limit, and an overage price label. */
  meters?: Meter[];
  /** The current plan: name, monthly price, limits keyed by meter id, and perks. */
  plan?: Plan;
  /** The plan offered in the upgrade card. Pass null to hide the offer. */
  upgrade?: Plan | null;
  /** Initial alerts: amount, email, and slack. */
  defaultAlerts?: SpendAlert[];
  /** Called whenever alerts are added, edited, or removed. */
  onAlertsChange?: (alerts: SpendAlert[]) => void;
  /** Past invoices with number, period, issue date, amount, and status. */
  invoices?: Invoice[];
  /** Card shown on the plan card, the invoices header, and the confirm sheet. */
  payment?: PaymentMethod;
  /** Runs the upgrade. Resolve to switch plans, reject to show a declined message. Without it the upgrade is simulated. */
  onUpgrade?: (plan: Plan) => Promise<void> | void;
  /** Fetches an invoice PDF. Without it the download is simulated. */
  onDownloadInvoice?: (invoice: Invoice) => Promise<void> | void;
  /** ISO currency code for every amount. */
  currency?: string;
  className?: string;
}

/** Every digit of a figure as zero, so the spend counter can roll up from it on mount. */
const zeroed = (text: string) => text.replace(/\d/g, "0");

/**
 * A usage based billing dashboard: spend so far with a projected line and live alert rules on the chart,
 * per meter usage against limits with warning states, a spend alerts editor, invoice history with
 * downloads, and a plan card that grows into an upgrade confirm sheet.
 */
export function UsageBilling({
  period = billingPeriod,
  daily = dailySpend,
  budget = 2000,
  meters = sampleMeters,
  plan: initialPlan = currentPlan,
  upgrade: initialUpgrade = upgradePlan,
  defaultAlerts = spendAlerts,
  onAlertsChange,
  invoices = sampleInvoices,
  payment = paymentMethod,
  onUpgrade,
  onDownloadInvoice,
  currency = "EUR",
  className,
}: UsageBillingProps) {
  const reduced = useReducedMotion();
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const offer = useRef<HTMLDivElement>(null);
  const [alerts, setAlerts] = useState(defaultAlerts);
  const [plan, setPlan] = useState(initialPlan);
  const [upgraded, setUpgraded] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [live, setLive] = useState("");
  const [compact, setCompact] = useState(false);

  // Narrow blocks (under 520px) let the pace line wrap instead of morphing on one line.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCompact(el.getBoundingClientRect().width < 520));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const model = useMemo(() => spendModel(daily, period), [daily, period]);
  const views = meters.map((m) => meterView(m, plan.limits[m.id] ?? m.limit, period));
  const offerPlan = upgraded ? null : initialUpgrade;
  const status = pace(model, period, alerts, currency);
  const ids = { spend: `${uid}-spend`, plan: `${uid}-plan`, meters: `${uid}-meters`, alerts: `${uid}-alerts` };

  const changeAlerts = (next: SpendAlert[]) => {
    setAlerts(next);
    onAlertsChange?.(next);
  };

  const closeSheet = (didUpgrade: boolean) => {
    if (didUpgrade && initialUpgrade) {
      setPlan(initialUpgrade);
      setUpgraded(true);
    }
    setSheetOpen(false);
    returnFocus.current = true;
  };

  // Focus goes back to the plan card once it is visible again, not while the sheet still hides it.
  const returnFocus = useRef(false);
  useLayoutEffect(() => {
    if (sheetOpen || !returnFocus.current) return;
    returnFocus.current = false;
    card.current?.focus({ preventScroll: true });
  }, [sheetOpen]);

  // The offer area cross-fades when the upgrade lands.
  const firstOffer = useRef(true);
  useLayoutEffect(() => {
    if (firstOffer.current) {
      firstOffer.current = false;
      return;
    }
    offer.current?.animate([{ opacity: 0, filter: "blur(2px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: reduced ? 160 : 320, easing: EASE });
  }, [upgraded, reduced]);

  const spent = money(model.spent, currency);
  const renews = periodDate(period, period.days + 1);

  return (
    <div ref={root} className={[styles.root, className].filter(Boolean).join(" ")}>
      <header className={styles.header}>
        <div>
          <h2>Usage and billing</h2>
          <p>
            {periodDate(period, 1)} to {periodDate(period, period.days)} · day {period.today} of {period.days}
          </p>
        </div>
      </header>

      <div className={styles.grid}>
        <section className={styles.panel} aria-labelledby={ids.spend}>
          <div className={styles.spendHead}>
            <div className={styles.stat}>
              <h3 id={ids.spend}>Spend so far</h3>
              <span className={styles.big}>
                <AnimatedCounter value={spent} initial={zeroed(spent)} reduced={reduced} />
              </span>
            </div>
            <dl className={styles.substats}>
              <div>
                <dt>Projected</dt>
                <dd>{money(model.projected, currency)}</dd>
              </div>
              <div>
                <dt>Budget</dt>
                <dd>{money(budget, currency)}</dd>
              </div>
            </dl>
          </div>
          <SpendChart period={period} daily={daily} model={model} budget={budget} alerts={alerts} currency={currency} reduced={reduced} />
          <PaceLine tone={status.tone} text={status.text} compact={compact} reduced={reduced} />
        </section>

        <section ref={card} className={`${styles.panel} ${styles.plan}`} tabIndex={-1} aria-labelledby={ids.plan} data-flying={sheetOpen || undefined}>
          <div className={styles.planNow}>
            <h3 id={ids.plan}>Plan</h3>
            <p className={styles.planName}>
              <span>
                <TextMorph text={plan.name} reduced={reduced} />
              </span>
              <span className={styles.planPrice}>
                <span>
                  <TextMorph text={`${money(plan.price, currency, 0)} a month`} reduced={reduced} />
                </span>
              </span>
            </p>
            <p className={styles.muted}>
              Renews {renews} · {payment.brand} ending {payment.last4}
            </p>
          </div>
          <div ref={offer} className={styles.offer}>
            {offerPlan ? (
              <>
                <p className={styles.offerLead}>{offerLead(views, offerPlan)}</p>
                <Perks items={offerPerks(meters, plan.limits, offerPlan)} />
                <Button variant="primary" className={styles.offerButton} label={`Upgrade to ${offerPlan.name}`} labelKey="offer" reduced={reduced} onClick={() => setSheetOpen(true)} />
              </>
            ) : (
              <>
                {upgraded && <p className={styles.offerLead}>Every limit is raised for the rest of {period.label}.</p>}
                <Perks items={plan.perks} />
              </>
            )}
          </div>
        </section>

        <section className={styles.panel} aria-labelledby={ids.meters}>
          <div className={styles.panelHead}>
            <h3 id={ids.meters}>Usage</h3>
            <span className={styles.muted}>Resets {renews}</span>
          </div>
          <MeterList views={views} reduced={reduced} />
        </section>

        <section className={styles.panel} aria-labelledby={ids.alerts}>
          <div className={styles.panelHead}>
            <h3 id={ids.alerts}>Spend alerts</h3>
            <span className={styles.legend} aria-hidden="true">
              <MailIcon size={12} />
              Email
              <SlackIcon size={11} className={styles.slackMark} />
              Slack
            </span>
          </div>
          <AlertsEditor
            alerts={alerts}
            onChange={changeAlerts}
            model={model}
            period={period}
            budget={budget}
            currency={currency}
            reduced={reduced}
            announce={setLive}
          />
        </section>

        <InvoiceTable invoices={invoices} payment={payment} currency={currency} onDownload={onDownloadInvoice} reduced={reduced} />
      </div>

      {sheetOpen && offerPlan && (
        <UpgradeSheet
          root={root}
          card={card}
          plan={plan}
          upgrade={offerPlan}
          meters={meters}
          period={period}
          payment={payment}
          currency={currency}
          reduced={reduced}
          onUpgrade={onUpgrade}
          announce={setLive}
          onClosed={closeSheet}
        />
      )}

      <p className={styles.srOnly} role="status" aria-live="polite">
        {live}
      </p>
    </div>
  );
}

/**
 * The pace line morphs letter by letter on wide blocks; below 520px, where it may wrap, it is plain text
 * that fades between messages instead.
 */
function PaceLine({ tone, text, compact, reduced }: { tone: "ok" | "warning"; text: string; compact: boolean; reduced: boolean }) {
  const plain = useRef<HTMLSpanElement>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    plain.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduced ? 120 : 220, easing: EASE });
  }, [text, reduced]);

  return (
    <p className={styles.pace} data-tone={tone}>
      {tone === "warning" && <AlertIcon />}
      {compact ? (
        <span className={styles.paceText}>
          <span ref={plain}>{text}</span>
        </span>
      ) : (
        <span>
          <TextMorph text={text} reduced={reduced} />
        </span>
      )}
    </p>
  );
}

function Perks({ items }: { items: string[] }) {
  return (
    <ul className={styles.perks}>
      {items.map((p) => (
        <li key={p}>
          <CheckIcon />
          {p}
        </li>
      ))}
    </ul>
  );
}
