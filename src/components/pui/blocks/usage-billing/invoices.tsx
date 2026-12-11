import { useEffect, useId, useRef, useState } from "react";
import { IconButton } from "../../button/button";
import { CheckIcon, DownloadIcon } from "../../lib/icons";
import { formatMoney } from "../../lib/money";
import { shortDate } from "./billing-math";
import { CardIcon } from "./icons";
import type { Invoice, InvoiceStatus, PaymentMethod } from "./model";
import styles from "./usage-billing.module.css";

const STATUS: Record<InvoiceStatus, string> = { paid: "Paid", open: "Open", refunded: "Refunded", failed: "Failed" };

type DownloadState = "idle" | "loading" | "done";

/** How long the check stays after a download. */
const DONE_MS = 1800;

interface InvoicesProps {
  invoices: Invoice[];
  payment: PaymentMethod;
  currency: string;
  /** Without it the rows have no download button. */
  onDownload?: (invoice: Invoice) => Promise<void> | void;
}

export function InvoiceTable({ invoices, payment, currency, onDownload }: InvoicesProps) {
  const headingId = useId();
  return (
    <section className={`${styles.panel} ${styles.invoices}`} aria-labelledby={headingId}>
      <div className={styles.panelHead}>
        <h3 id={headingId}>Invoices</h3>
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
          {invoices.length === 0 && (
            <tr>
              <td colSpan={5} className={styles.emptyRow}>
                No invoices yet
              </td>
            </tr>
          )}
          {invoices.map((inv) => (
            <tr key={inv.id}>
              <td>
                <span className={styles.invoiceName}>{inv.period}</span>
                <span className={styles.invoiceNumber}>{inv.number}</span>
              </td>
              <td className={styles.issued}>{shortDate(inv.issued)}</td>
              <td className={styles.num}>
                {formatMoney(inv.amount, currency, 2)}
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
                {onDownload && <DownloadButton invoice={inv} onDownload={onDownload} />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/** The icon gives way to a spinner while the app fetches the file, then a check for a moment. */
function DownloadButton({ invoice, onDownload }: { invoice: Invoice; onDownload: NonNullable<InvoicesProps["onDownload"]> }) {
  const [state, setState] = useState<DownloadState>("idle");
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => void (alive.current = false);
  }, []);

  useEffect(() => {
    if (state !== "done") return;
    const id = setTimeout(() => setState("idle"), DONE_MS);
    return () => clearTimeout(id);
  }, [state]);

  const start = async () => {
    if (state !== "idle") return;
    setState("loading");
    try {
      await onDownload(invoice);
      if (alive.current) setState("done");
    } catch {
      if (alive.current) setState("idle");
    }
  };

  return (
    <IconButton
      variant="ghost"
      size="sm"
      className={styles.download}
      data-state={state}
      loading={state === "loading"}
      aria-label={state === "done" ? `${invoice.number} downloaded` : `Download ${invoice.number} as PDF`}
      onClick={start}
    >
      {state === "done" ? <CheckIcon size={15} /> : <DownloadIcon size={15} />}
    </IconButton>
  );
}
