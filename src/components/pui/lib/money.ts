const formats = new Map<string, Intl.NumberFormat>();

/** "$1,449" with no decimals or "€1,184.80" with two, in US English; formatters are cached per currency and precision. */
export function formatMoney(value: number, currency: string, decimals: 0 | 2) {
  const key = `${currency}:${decimals}`;
  let format = formats.get(key);
  if (!format) {
    format = new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    formats.set(key, format);
  }
  return format.format(value);
}
