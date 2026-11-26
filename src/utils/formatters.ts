/**
 * Utility functions for Indonesian currency (Rupiah) and numerical formatting
 */

/**
 * Format number to Indonesian Rupiah standard with dot thousand separators and ,00 decimals
 * Example: formatRupiah(8000000) => "Rp 8.000.000,00"
 * Example: formatRupiah(8000000, false) => "8.000.000,00"
 */
export function formatRupiah(amount: number | string, withPrefix: boolean = true): string {
  const numeric = typeof amount === 'string' ? parseFloat(amount) || 0 : (amount || 0);
  const formatted = numeric.toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return withPrefix ? `Rp ${formatted}` : formatted;
}

/**
 * Parse a string with thousand separators or decimal comma into a raw number
 * Example: parseRupiahInput("8.000.000,00") => 8000000
 * Example: parseRupiahInput("8.000.000") => 8000000
 */
export function parseRupiahInput(value: string): number {
  if (!value) return 0;
  // If format is like "8.000.000,00", remove dots, replace comma with dot
  const clean = value.replace(/[^0-9,-]/g, '').replace(',', '.');
  const num = parseFloat(clean);
  return isNaN(num) ? 0 : num;
}
