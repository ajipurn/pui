// Stand-ins for the billing provider calls the gallery has no backend for: each resolves after the delay a real call might take.
const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/** Charges the prorated upgrade. */
export const chargeUpgrade = () => wait(1150);

/** Fetches an invoice PDF. */
export const fetchInvoicePdf = () => wait(600);
