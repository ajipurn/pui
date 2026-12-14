import type { Invoice, PaymentMethod } from "./model";
interface InvoicesProps {
    invoices: Invoice[];
    payment: PaymentMethod;
    currency: string;
    /** Without it the rows have no download button. */
    onDownload?: (invoice: Invoice) => Promise<void> | void;
}
export declare function InvoiceTable({ invoices, payment, currency, onDownload }: InvoicesProps): import("react").JSX.Element;
export {};
