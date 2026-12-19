const GiuntiApp = (window.GiuntiApp = window.GiuntiApp || {});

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
];

/**
 * Formatea un importe en euros con convención italiana determinista (ej. 1.250,00 €).
 */
function formatEuroIT(amount) {
  const numeric = Number(amount) || 0;
  const fixed = Math.max(0, numeric).toFixed(2);
  const parts = fixed.split(".");
  const withThousands = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return withThousands + "," + parts[1] + "\u00A0€";
}

/**
 * Formatea una fecha ISO (YYYY-MM-DD) en italiano (ej. 15 settembre 2026).
 */
function formatItalianDate(isoDate) {
  if (!isoDate || typeof isoDate !== "string") return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;

  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const monthName = ITALIAN_MONTHS[monthIndex];

  if (!year || !day || !monthName) return isoDate;
  return day + " " + monthName + " " + year;
}

/**
 * Calcula el porcentaje entero de ahorro entre precio original y con descuento.
 */
function getDiscountPercentage(originalPrice, discountedPrice) {
  const orig = Number(originalPrice) || 0;
  const disc = Number(discountedPrice) || 0;
  if (orig <= 0 || disc >= orig) return 0;
  return Math.round(((orig - disc) / orig) * 100);
}

/**
 * Normaliza cadenas para búsqueda insensible a mayúsculas y tildes (ej. "eta" encuentra "Età").
 */
function normalizeSearchText(value) {
  const raw = String(value || "");
  const normalized = raw.normalize
    ? raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    : raw;
  return $.trim(normalized.toLowerCase());
}

GiuntiApp.formatters = {
  formatEuroIT: formatEuroIT,
  formatItalianDate: formatItalianDate,
  getDiscountPercentage: getDiscountPercentage,
  normalizeSearchText: normalizeSearchText,
};
