import type { Invoice, PaymentMethod } from "./billing-data";
interface InvoicesProps {
    invoices: Invoice[];
    payment: PaymentMethod;
    currency: string;
    onDownload?: (invoice: Invoice) => Promise<void> | void;
    reduced: boolean;
}
export declare function InvoiceTable({ invoices, payment, currency, onDownload, reduced }: InvoicesProps): import("react").JSX.Element;
export {};
