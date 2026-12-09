import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent, type RefObject } from "react";
import { AnimatedCounter } from "./animated-counter";
import {
  INITIAL_CARD,
  INITIAL_INVOICES,
  INITIAL_SUBSCRIPTION,
  PLANS,
  RECIPIENT,
  TODAY,
  WORKSPACE,
  billedLabel,
  confirm,
  dollars,
  formatCode,
  formatExpiry,
  formatNumber,
  limitsLabel,
  longDate,
  meters,
  money,
  planOf,
  pricePerMonth,
  quote,
  shortDate,
  subscriptionNote,
  suggestedPlan,
  topPlan,
  unavailableReason,
  usagePeriodLabel,
  validateCard,
  type CardDraft,
  type CardErrors,
  type Invoice,
  type Meter,
  type Period,
  type PlanId,
} from "./billing-data";
import { Button } from "./button";
import emmaCollins from "./emma-collins.svg";
import { Field } from "./field";
import { CheckIcon, DownloadIcon } from "./icons";
import { Spring, Ticker, useIndicator, useLatest, useReducedMotion } from "./motion";
import { Badge, Digits, Fill, Presence, Reduced, Region, Swap, TextMorph, type Tone } from "./parts";
import { SegmentedControl } from "./segmented-control";
import styles from "./billing-overview.module.css";

const PERIODS = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
] as const;

const EMPTY_DRAFT: CardDraft = { number: "", expiry: "", code: "" };

/** How long each simulated provider call takes, and how long a download's check stays. */
const LATENCY = { confirm: 850, save: 900, pay: 900, download: 650, downloaded: 2200 };

const STATUS: Record<Invoice["status"], { tone: Tone; label: string }> = {
  paid: { tone: "success", label: "Paid" },
  failed: { tone: "danger", label: "Failed" },
  due: { tone: "warning", label: "Due" },
};

/** A running provider call, keyed "confirm", "save", "pay:<invoice>" or "download:<invoice>". */
type Jobs = Record<string, "busy" | "done">;

/**
 * A billing settings page: the plan card morphs into a picker with a monthly or yearly switch and a prorated
 * quote, usage meters fill when seen, the payment card edits in place and turns its digits when replaced, and
 * invoices can be downloaded or paid. Plan, usage, card and invoices are simulated.
 */
export function BillingOverview() {
  const id = useId();
  const reduced = useReducedMotion();
  const [sub, setSub] = useState(INITIAL_SUBSCRIPTION);
  const [card, setCard] = useState(INITIAL_CARD);
  const [invoices, setInvoices] = useState<Invoice[]>(() => [...INITIAL_INVOICES]);
  const [status, setStatus] = useState("");
  const [planView, setPlanView] = useState<"summary" | "picker">("summary");
  const [planNotice, setPlanNotice] = useState<string | null>(null);
  const [pick, setPick] = useState<{ plan: PlanId; period: Period }>({ plan: suggestedPlan(sub.plan), period: sub.period });
  const [cardView, setCardView] = useState<"none" | "form" | "notice">("none");
  const [cardNotice, setCardNotice] = useState("");
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [errors, setErrors] = useState<CardErrors>({});
  const [jobs, setJobs] = useState<Jobs>({});
  const latestCard = useLatest(card);

  const planButton = useRef<HTMLButtonElement>(null);
  const updateButton = useRef<HTMLButtonElement>(null);
  const radios = useRef<(HTMLButtonElement | null)[]>([]);
  const inputs = useRef<Record<keyof CardDraft, HTMLInputElement | null>>({ number: null, expiry: null, code: null });
  const downloads = useRef(new Map<string, HTMLButtonElement>());
  const serial = useRef(0);

  // Focus moves after the commit that renders its target.
  const focusNext = useRef<(() => HTMLElement | null | undefined) | null>(null);
  useLayoutEffect(() => {
    const target = focusNext.current;
    if (!target) return;
    focusNext.current = null;
    target()?.focus({ preventScroll: true });
  });

  const timers = useRef(new Set<number>());
  const later = (ms: number, fn: () => void) => {
    const t = window.setTimeout(() => {
      timers.current.delete(t);
      fn();
    }, ms);
    timers.current.add(t);
  };
  useEffect(() => {
    const pending = timers.current;
    return () => {
      for (const t of pending) clearTimeout(t);
      pending.clear();
    };
  }, []);
  const setJob = (key: string, state: "busy" | "done" | null) =>
    setJobs((cur) => {
      const next = { ...cur };
      if (state) next[key] = state;
      else delete next[key];
      return next;
    });

  const plan = planOf(sub.plan);
  const q = quote(sub, pick.plan, pick.period);
  const confirming = jobs.confirm === "busy";
  const saving = jobs.save === "busy";

  // ---- Plan ----

  const openPicker = () => {
    setPick({ plan: suggestedPlan(sub.plan), period: sub.period });
    setPlanNotice(null);
    setPlanView("picker");
    focusNext.current = () => radios.current.find((r) => r?.getAttribute("aria-checked") === "true");
  };

  const closePicker = () => {
    setPlanView("summary");
    focusNext.current = () => planButton.current;
  };

  const confirmPlan = () => {
    if (confirming || q.change === "none") return;
    const target = pick;
    const quoted = q;
    setJob("confirm", "busy");
    later(LATENCY.confirm, () => {
      const done = confirm(sub, target.plan, target.period, quoted, latestCard.current, ++serial.current);
      setSub(done.sub);
      if (done.invoice) setInvoices((list) => [done.invoice!, ...list]);
      setPlanNotice(done.message);
      setStatus(done.message);
      setPlanView("summary");
      setJob("confirm", null);
      focusNext.current = () => planButton.current;
    });
  };

  const onPlanKey = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || planView !== "picker" || confirming) return;
    e.preventDefault();
    closePicker();
  };

  const onRadioKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const enabled = PLANS.filter((p) => !unavailableReason(p));
    const at = enabled.findIndex((p) => p.id === pick.plan);
    const n = enabled.length;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (at + 1) % n
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (at - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    const target = enabled[next].id;
    setPick((p) => ({ ...p, plan: target }));
    radios.current[PLANS.findIndex((p) => p.id === target)]?.focus();
  };

  // ---- Card ----

  const openForm = () => {
    setDraft(EMPTY_DRAFT);
    setErrors({});
    setCardView("form");
    focusNext.current = () => inputs.current.number;
  };

  const cancelForm = () => {
    setCardView("none");
    focusNext.current = () => updateButton.current;
  };

  const edit = (key: keyof CardDraft, format: (s: string) => string) => (value: string) => {
    setDraft((d) => ({ ...d, [key]: format(value) }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const saveCard = (e: FormEvent) => {
    e.preventDefault();
    if (saving) return;
    const found = validateCard(draft);
    setErrors(found);
    const first = (["number", "expiry", "code"] as const).find((k) => found[k]);
    if (first) {
      inputs.current[first]?.focus();
      return;
    }
    const saved = { last4: draft.number.replace(/\D/g, "").slice(-4), expiry: draft.expiry };
    setJob("save", "busy");
    later(LATENCY.save, () => {
      const message = `Card ending ${saved.last4} saved. Renewals and retries now use it.`;
      setCard(saved);
      setCardNotice(message);
      setStatus(message);
      setCardView("notice");
      setJob("save", null);
      focusNext.current = () => updateButton.current;
    });
  };

  const onCardKey = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || cardView !== "form" || saving) return;
    e.preventDefault();
    cancelForm();
  };

  // ---- Invoices ----

  const pay = (inv: Invoice) => {
    const key = `pay:${inv.id}`;
    if (jobs[key]) return;
    setJob(key, "busy");
    later(LATENCY.pay, () => {
      const last4 = latestCard.current.last4;
      setInvoices((list) =>
        list.map((i) => (i.id === inv.id ? { ...i, status: "paid", detail: `Paid ${shortDate(TODAY)} with card ending ${last4}` } : i)),
      );
      setStatus(`${money(inv.cents)} invoice from ${longDate(inv.date)} paid with card ending ${last4}.`);
      setJob(key, null);
      focusNext.current = () => downloads.current.get(inv.id);
    });
  };

  const download = (inv: Invoice) => {
    const key = `download:${inv.id}`;
    if (jobs[key]) return;
    setJob(key, "busy");
    later(LATENCY.download, () => {
      setStatus(`Invoice from ${longDate(inv.date)} downloaded.`);
      setJob(key, "done");
      later(LATENCY.downloaded, () => setJob(key, null));
    });
  };

  // ---- Views ----

  const summary = (
    <div className={styles.planSummary}>
      <div className={styles.planFacts}>
        <p>Renews {longDate(sub.renews)}</p>
        <span>{limitsLabel(plan)}</span>
      </div>
      <Button ref={planButton} variant={topPlan(sub.plan) ? "secondary" : "primary"} onClick={openPicker}>
        {topPlan(sub.plan) ? "Change plan" : "Upgrade"}
      </Button>
      {planNotice && (
        <p className={styles.notice}>
          <CheckIcon size={14} />
          {planNotice}
        </p>
      )}
    </div>
  );

  const picker = (
    <div className={styles.picker}>
      <div className={styles.pickerHead}>
        <div>
          <h4 id={`${id}-picker`}>Change plan</h4>
          <p>Yearly billing saves 20%</p>
        </div>
        <SegmentedControl
          label="Billing period"
          options={PERIODS}
          value={pick.period}
          onValueChange={(period) => !confirming && setPick((p) => ({ ...p, period }))}
          reduced={reduced}
        />
      </div>
      <PlanOptions
        labelledBy={`${id}-picker`}
        current={sub.plan}
        pick={pick}
        reduced={reduced}
        radios={radios}
        onPick={(plan) => !confirming && setPick((p) => ({ ...p, plan }))}
        onKeyDown={onRadioKey}
      />
      <div className={styles.quote}>
        <div className={styles.quoteText} aria-live="polite">
          <Swap className={styles.quoteLabel} text={q.label} />
          <span className={styles.quoteAmount}>
            <span className={styles.num}>
              <AnimatedCounter value={money(Math.abs(q.cents))} reduced={reduced} />
            </span>
          </span>
          <Swap className={styles.quoteDetail} text={q.detail} />
        </div>
        <div className={styles.quoteActions}>
          <Button variant="ghost" disabled={confirming} onClick={closePicker}>
            Cancel
          </Button>
          <Button variant="primary" busy={confirming} disabled={q.change === "none"} onClick={confirmPlan}>
            {q.action}
          </Button>
        </div>
      </div>
    </div>
  );

  const form = (
    <form className={styles.cardForm} noValidate aria-label="New card" onSubmit={saveCard}>
      <Field
        label="Card number"
        inputMode="numeric"
        autoComplete="cc-number"
        placeholder="1234 1234 1234 1234"
        value={draft.number}
        error={errors.number}
        inputRef={(el) => {
          inputs.current.number = el;
        }}
        onChange={(e) => edit("number", formatNumber)(e.target.value)}
      />
      <div className={styles.formRow}>
        <Field
          label="Expiry"
          inputMode="numeric"
          autoComplete="cc-exp"
          placeholder="MM/YY"
          value={draft.expiry}
          error={errors.expiry}
          inputRef={(el) => {
            inputs.current.expiry = el;
          }}
          onChange={(e) => edit("expiry", formatExpiry)(e.target.value)}
        />
        <Field
          label="Security code"
          inputMode="numeric"
          autoComplete="cc-csc"
          placeholder="123"
          value={draft.code}
          error={errors.code}
          inputRef={(el) => {
            inputs.current.code = el;
          }}
          onChange={(e) => edit("code", formatCode)(e.target.value)}
        />
      </div>
      <div className={styles.formFoot}>
        <div className={styles.formActions}>
          <Button variant="ghost" disabled={saving} onClick={cancelForm}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" busy={saving}>
            Save card
          </Button>
        </div>
      </div>
    </form>
  );

  return (
    <Reduced.Provider value={reduced}>
      <section className={styles.billing} aria-labelledby={`${id}-title`} data-part="billing">
        <header className={styles.header}>
          <h2 id={`${id}-title`}>Billing</h2>
          <p>{WORKSPACE} workspace</p>
        </header>
        <div className={styles.top}>
          <section className={styles.panel} aria-labelledby={`${id}-plan`} onKeyDown={onPlanKey}>
            <div className={styles.panelHead}>
              <h3 id={`${id}-plan`}>Current plan</h3>
              <Swap className={styles.panelNote} text={subscriptionNote(sub)} />
            </div>
            <div className={styles.planLine}>
              <span className={styles.planName}>
                <TextMorph text={plan.name} />
              </span>
              <span className={styles.planPrice}>
                <span className={styles.num}>
                  <AnimatedCounter value={dollars(pricePerMonth(plan, sub.period))} reduced={reduced} />
                </span>
                <span className={styles.per}>/ month</span>
              </span>
            </div>
            <Region view={planView}>{planView === "picker" ? picker : summary}</Region>
          </section>
          <section className={styles.panel} aria-labelledby={`${id}-payment`} onKeyDown={onCardKey}>
            <div className={styles.panelHead}>
              <h3 id={`${id}-payment`}>Payment method</h3>
            </div>
            <div className={styles.cardRow}>
              <div className={styles.cardFace} aria-hidden="true">
                <span className={styles.cardTop}>
                  <span className={styles.chip} />
                  <span>Business</span>
                </span>
                <span className={styles.cardBottom}>
                  <span className={styles.cardHolder}>{WORKSPACE}</span>
                  <span className={styles.cardNumber}>
                    <span>••••</span>
                    <Digits text={card.last4} />
                  </span>
                  <span className={styles.cardExpiry}>
                    <Digits text={card.expiry} offset={card.last4.length} />
                  </span>
                </span>
              </div>
              <div className={styles.cardDetails}>
                <Swap className={styles.cardTitle} text={`Card ending ${card.last4}`} />
                <Swap className={styles.cardMeta} text={`Expires ${card.expiry}`} />
                <Button ref={updateButton} variant="secondary" disabled={cardView === "form"} onClick={openForm}>
                  Update
                </Button>
              </div>
            </div>
            <Region view={cardView}>
              {cardView === "form" ? (
                form
              ) : cardView === "notice" ? (
                <p className={`${styles.notice} ${styles.cardNotice}`}>
                  <CheckIcon size={14} />
                  {cardNotice}
                </p>
              ) : null}
            </Region>
          </section>
        </div>
        <section className={styles.panel} aria-labelledby={`${id}-usage`}>
          <div className={styles.panelHead}>
            <h3 id={`${id}-usage`}>Usage this period</h3>
            <span className={styles.panelNote}>{usagePeriodLabel}</span>
          </div>
          <div className={styles.meters}>
            {meters(plan).map((m, i) => (
              <MeterView key={m.id} meter={m} index={i} labelId={`${id}-${m.id}-label`} reduced={reduced} />
            ))}
          </div>
        </section>
        <section className={styles.panel} aria-labelledby={`${id}-invoices`}>
          <div className={styles.panelHead}>
            <h3 id={`${id}-invoices`}>Invoices</h3>
            <span className={styles.recipient}>
              <span className={styles.avatar} role="img" aria-label={RECIPIENT}>
                <img alt="" src={emmaCollins} loading="lazy" decoding="async" />
              </span>
              Sent to {RECIPIENT}
            </span>
          </div>
          <ul className={styles.invoices}>
            {invoices.map((inv) => (
              <InvoiceRow
                key={inv.id}
                invoice={inv}
                fresh={inv.id.startsWith("inv-new")}
                paying={jobs[`pay:${inv.id}`] === "busy"}
                download={jobs[`download:${inv.id}`]}
                reduced={reduced}
                onPay={() => pay(inv)}
                onDownload={() => download(inv)}
                downloadRef={(el) => {
                  if (el) downloads.current.set(inv.id, el);
                  else downloads.current.delete(inv.id);
                }}
              />
            ))}
          </ul>
        </section>
        <p className={styles.srOnly} role="status" aria-live="polite">
          {status}
        </p>
      </section>
    </Reduced.Provider>
  );
}

/** The plan radios; one highlight glides behind the selected plan. */
function PlanOptions({
  labelledBy,
  current,
  pick,
  reduced,
  radios,
  onPick,
  onKeyDown,
}: {
  labelledBy: string;
  current: PlanId;
  pick: { plan: PlanId; period: Period };
  reduced: boolean;
  radios: RefObject<(HTMLButtonElement | null)[]>;
  onPick: (plan: PlanId) => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  useIndicator(track, highlight, '[role="radio"]', PLANS.findIndex((p) => p.id === pick.plan), reduced, "y");
  return (
    <div ref={track} className={styles.options} role="radiogroup" aria-labelledby={labelledBy}>
      <span ref={highlight} className={styles.optionHighlight} aria-hidden="true" />
      {PLANS.map((p, i) => {
        const reason = unavailableReason(p);
        const checked = p.id === pick.plan;
        return (
          <button
            key={p.id}
            ref={(el) => {
              radios.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            disabled={!!reason}
            tabIndex={checked ? 0 : -1}
            className={styles.option}
            onClick={() => onPick(p.id)}
            onKeyDown={onKeyDown}
          >
            <span className={styles.radio} aria-hidden="true" />
            <span className={styles.optionName}>
              {p.name}
              {p.id === current && <span className={styles.optionCurrent}>Current</span>}
            </span>
            <span className={styles.optionMeta}>{reason ?? limitsLabel(p)}</span>
            <span className={styles.optionAmount}>
              <span className={styles.num}>
                <AnimatedCounter value={dollars(pricePerMonth(p, pick.period))} reduced={reduced} />
              </span>
              <span className={styles.per}>/mo</span>
            </span>
            <Swap className={styles.optionBilled} text={billedLabel(p, pick.period)} />
          </button>
        );
      })}
    </div>
  );
}

function MeterView({ meter: m, index, labelId, reduced }: { meter: Meter; index: number; labelId: string; reduced: boolean }) {
  return (
    <div className={styles.meter} data-near={m.near || undefined}>
      <div className={styles.meterHead}>
        <span id={labelId}>{m.label}</span>
        <Presence show={m.near} className={styles.nearBadge}>
          <Badge tone="warning" icon="alert" label="Near limit" />
        </Presence>
      </div>
      <p className={styles.meterValue}>
        <span className={styles.num}>
          <AnimatedCounter value={m.usedText} reduced={reduced} />
        </span>
        {m.unit && <span className={styles.meterUnit}>{m.unit}</span>}
        <span className={styles.meterOf}>
          {"of "}
          <span className={styles.num}>
            <AnimatedCounter value={m.limitText} reduced={reduced} />
          </span>
        </span>
      </p>
      <div
        className={styles.track}
        role="meter"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={m.limit}
        aria-valuenow={m.used}
        aria-valuetext={m.valueText}
      >
        <Fill percent={(m.used / m.limit) * 100} index={index} />
      </div>
      <Swap className={styles.meterCaption} text={m.caption} />
    </div>
  );
}

function InvoiceRow({
  invoice: inv,
  fresh,
  paying,
  download,
  reduced,
  onPay,
  onDownload,
  downloadRef,
}: {
  invoice: Invoice;
  fresh: boolean;
  paying: boolean;
  download: "busy" | "done" | undefined;
  reduced: boolean;
  onPay: () => void;
  onDownload: () => void;
  downloadRef: (el: HTMLButtonElement | null) => void;
}) {
  const row = useRef<HTMLLIElement>(null);
  // A new invoice opens its row on the shared spring while it fades in.
  useLayoutEffect(() => {
    const el = row.current;
    if (!el || !fresh || reduced) return;
    const spring = new Spring(0, 0.05);
    spring.target = el.offsetHeight;
    el.style.height = "0px";
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    const ticker = new Ticker((dt) => {
      spring.step(dt);
      el.style.height = spring.resting ? "" : `${spring.x}px`;
      return !spring.resting;
    });
    ticker.kick();
    return () => {
      ticker.stop();
      el.style.height = "";
    };
  }, []);
  const date = longDate(inv.date);
  const s = STATUS[inv.status];
  const done = download === "done";
  return (
    <li ref={row} className={styles.invoice}>
      <div className={styles.invoiceRow}>
        <span className={styles.invoiceText}>
          <span className={styles.invoiceTitle}>{inv.title}</span>
          <Swap className={styles.invoiceDetail} text={inv.detail} />
        </span>
        <span className={styles.invoiceAmount}>{money(inv.cents)}</span>
        <span className={styles.invoiceMeta}>
          <span className={styles.invoiceDate}>{date}</span>
          <span className={styles.invoiceStatus}>
            <Badge tone={s.tone} label={s.label} />
          </span>
        </span>
        <span className={styles.invoiceActions}>
          <Presence show={inv.status === "failed"} className={styles.payNow}>
            <Button variant="secondary" busy={paying} aria-label={`Pay ${money(inv.cents)} for ${inv.title}`} onClick={onPay}>
              Pay now
            </Button>
          </Presence>
          <Button
            ref={downloadRef}
            variant="ghost"
            className={styles.iconButton}
            busy={download === "busy"}
            labelKey={done ? "done" : "download"}
            aria-label={done ? `Invoice from ${date} downloaded` : `Download invoice from ${date}`}
            onClick={onDownload}
          >
            {done ? <CheckIcon size={16} className={styles.done} /> : <DownloadIcon />}
          </Button>
        </span>
      </div>
    </li>
  );
}
