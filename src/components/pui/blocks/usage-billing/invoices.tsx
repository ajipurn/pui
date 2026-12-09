import { useEffect, useLayoutEffect, useRef, useState, type ReactElement } from "react";
import type { Invoice, InvoiceStatus, PaymentMethod } from "./billing-data";
import { money, shortDate } from "./billing-math";
import { CardIcon, CheckIcon, DownloadIcon } from "./icons";
import { EASE } from "./motion";
import styles from "./usage-billing.module.css";

const STATUS: Record<InvoiceStatus, string> = { paid: "Paid", open: "Open", refunded: "Refunded", failed: "Failed" };

type DownloadState = "idle" | "loading" | "done";

const SIMULATED_MS = 600;
const DONE_MS = 1800;

interface InvoicesProps {
  invoices: Invoice[];
  payment: PaymentMethod;
  currency: string;
  onDownload?: (invoice: Invoice) => Promise<void> | void;
  reduced: boolean;
}

export function InvoiceTable({ invoices, payment, currency, onDownload, reduced }: InvoicesProps) {
  return (
    <section className={`${styles.panel} ${styles.invoices}`} aria-labelledby="usage-billing-invoices">
      <div className={styles.panelHead}>
        <h3 id="usage-billing-invoices">Invoices</h3>
        <span className={styles.muted}>
          <CardIcon />
          {payment.brand} ending {payment.last4}
        </span>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Invoice</th>
            <th scope="col" className={styles.issued}>
              Issued
            </th>
            <th scope="col" className={styles.num}>
              Amount
            </th>
            <th scope="col" className={styles.statusCol}>
              Status
            </th>
            <th scope="col">
              <span className={styles.srOnly}>Download</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.id}>
              <td>
                <span className={styles.invoiceName}>{inv.period}</span>
                <span className={styles.invoiceNumber}>{inv.number}</span>
              </td>
              <td className={styles.issued}>{shortDate(inv.issued)}</td>
              <td className={styles.num}>
                {money(inv.amount, currency)}
                <span className={`${styles.status} ${styles.statusInline}`} data-status={inv.status} aria-hidden="true">
                  {STATUS[inv.status]}
                </span>
              </td>
              <td className={styles.statusCol}>
                <span className={styles.status} data-status={inv.status}>
                  {STATUS[inv.status]}
                </span>
              </td>
              <td className={styles.action}>
                <DownloadButton invoice={inv} onDownload={onDownload} reduced={reduced} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const ICONS: Record<DownloadState, () => ReactElement> = {
  idle: () => <DownloadIcon />,
  loading: () => <span className={styles.spinner} />,
  done: () => <CheckIcon size={15} />,
};

/** The icon swaps for a spinner, then a check, inside a fixed box so the row never shifts. */
function DownloadButton({ invoice, onDownload, reduced }: { invoice: Invoice; onDownload?: InvoicesProps["onDownload"]; reduced: boolean }) {
  const [state, setState] = useState<DownloadState>("idle");
  const [leaving, setLeaving] = useState<{ state: DownloadState; key: number } | null>(null);
  const prev = useRef(state);
  const entering = useRef<HTMLSpanElement>(null);
  const exiting = useRef<HTMLSpanElement>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => void (alive.current = false);
  }, []);

  if (prev.current !== state) {
    setLeaving({ state: prev.current, key: Date.now() });
    prev.current = state;
  }

  useLayoutEffect(() => {
    if (!leaving) return;
    const hidden = { opacity: 0, transform: "scale(0.6)", filter: "blur(2px)" };
    const shown = { opacity: 1, transform: "none", filter: "blur(0px)" };
    const duration = reduced ? 120 : 260;
    const motion = (from: Keyframe, to: Keyframe) => (reduced ? [{ opacity: from.opacity }, { opacity: to.opacity }] : [from, to]);
    entering.current?.animate(motion(hidden, shown), { duration, easing: EASE });
    const out = exiting.current?.animate(motion(shown, hidden), { duration: duration * 0.8, easing: EASE, fill: "forwards" });
    if (out) out.onfinish = () => setLeaving(null);
  }, [leaving, reduced]);

  useEffect(() => {
    if (state !== "done") return;
    const id = setTimeout(() => setState("idle"), DONE_MS);
    return () => clearTimeout(id);
  }, [state]);

  const start = async () => {
    if (state !== "idle") return;
    setState("loading");
    try {
      if (onDownload) await onDownload(invoice);
      else await new Promise((r) => setTimeout(r, SIMULATED_MS));
      if (alive.current) setState("done");
    } catch {
      if (alive.current) setState("idle");
    }
  };

  const Icon = ICONS[state];
  const Old = leaving ? ICONS[leaving.state] : null;
  return (
    <button
      type="button"
      className={styles.download}
      data-state={state}
      aria-label={state === "done" ? `${invoice.number} downloaded` : `Download ${invoice.number} as PDF`}
      onClick={start}
    >
      {Old && (
        <span key={`out-${leaving!.key}`} ref={exiting} className={styles.downloadIcon} aria-hidden="true">
          <Old />
        </span>
      )}
      <span key={state} ref={entering} className={styles.downloadIcon} aria-hidden="true">
        <Icon />
      </span>
    </button>
  );
}
