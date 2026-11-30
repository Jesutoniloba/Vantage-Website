/**
 * Format an integer amount stored in minor units (for example, kobo) for
 * display. Never pass a major-unit float to this function.
 */
export function formatMoney(
  amountMinor: number,
  currency: string,
  locale = "en-NG",
): string {
  if (!Number.isSafeInteger(amountMinor)) {
    throw new TypeError("Money amounts must be safe integers in minor units.");
  }

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amountMinor / 100);
}

/**
 * Parse a user-entered major-unit amount into minor units.
 *
 * Accepts plain numbers ("1250.50") and grouped numbers ("1,250.50").
 * Rejects negative values, more than two decimal places, and malformed
 * grouping such as "1,2,3".
 */
export function parseMoneyToMinorUnits(input: string): number | null {
  const value = input.trim();
  const plainNumber = /^\d+(\.\d{1,2})?$/;
  const groupedNumber = /^\d{1,3}(,\d{3})+(\.\d{1,2})?$/;

  if (!plainNumber.test(value) && !groupedNumber.test(value)) {
    return null;
  }

  const [whole, fraction = ""] = value.replace(/,/g, "").split(".");
  const minor = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));

  return Number.isSafeInteger(minor) ? minor : null;
}
