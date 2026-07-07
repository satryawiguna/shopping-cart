/**
 * Format a number as NT$ currency string.
 * Example: formatMoney(2999) => "NT$ 2,999"
 */
export function formatMoney(amount: number): string {
  return `NT$ ${amount.toLocaleString("zh-TW")}`;
}
