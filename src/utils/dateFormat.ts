const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** Format an ISO YYYY-MM-DD date string as "27 November, 2026". */
export function formatDateForDocument(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;

  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);

  if (!year || monthIndex < 0 || monthIndex > 11 || !day) {
    return isoDate;
  }

  return `${day} ${MONTHS[monthIndex]}, ${year}`;
}

/** Parse "27 November, 2026" back into ISO YYYY-MM-DD when valid. */
export function parseDocumentDateToIso(displayDate: string): string | null {
  const match = displayDate.trim().match(/^(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})$/);
  if (!match) return null;

  const day = Number(match[1]);
  const monthIndex = MONTHS.findIndex((m) => m.toLowerCase() === match[2].toLowerCase());
  const year = Number(match[3]);

  if (monthIndex === -1 || day < 1 || day > 31) return null;

  const mm = String(monthIndex + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}
