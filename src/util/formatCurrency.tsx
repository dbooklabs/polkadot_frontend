/**
 * Formats a number into USD currency string
 * @param amount - The numeric amount to format
 * @returns Formatted currency string (e.g. "$1,234.56")
 */
export function formatCurrency(amount: number, currencyCode: string = 'USD'): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(amount);
}