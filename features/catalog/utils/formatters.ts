const ITALIAN_MONTHS = [
  "gennaio",
  "febbraio",
  "marzo",
  "aprile",
  "maggio",
  "giugno",
  "luglio",
  "agosto",
  "settembre",
  "ottobre",
  "novembre",
  "dicembre",
] as const;

/**
 * Formatea un importe en euros con convención italiana determinista (ej. 1.250,00 €).
 * Evita diferencias de implementación de Intl entre Node y navegadores durante SSR/hidratación.
 */
export function formatEuroIT(amount: number): string {
  const fixed = Math.max(0, amount).toFixed(2);
  const [intPart, decPart] = fixed.split(".");
  const withThousands = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${withThousands},${decPart}\u00A0€`;
}

/**
 * Formatea una fecha ISO (YYYY-MM-DD) en italiano sin desfase de zona horaria (ej. 15 settembre 2026).
 */
export function formatItalianDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;

  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);

  const monthName = ITALIAN_MONTHS[monthIndex];
  if (!year || !day || !monthName) return isoDate;

  return `${day} ${monthName} ${year}`;
}

/**
 * Calcula el porcentaje entero de ahorro entre precio original y precio con descuento.
 */
export function getDiscountPercentage(
  originalPrice: number,
  discountedPrice: number
): number {
  if (originalPrice <= 0 || discountedPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
}

/**
 * Normaliza cadenas para búsqueda insensible a mayúsculas y tildes (ej. "eta" encuentra "Età").
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
