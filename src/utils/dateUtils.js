// Date formats from the Figma screens: invoice lists use day/month ("9/7/2026 07:14 AM"),
// the invoice Details tab uses month/day with two digits ("08/21/2020", "01/09/2020 05:00 PM").
// Every function returns '' for an empty or invalid value, so the caller can show its own placeholder.

const padTwo = (number) => String(number).padStart(2, '0');

/** Parses an ISO date-time; null when empty or invalid. Shown in the user's time zone. */
const toDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

/** "07:14 AM" (12-hour clock). */
const formatTime = (date) => {
  const hours = date.getHours();
  return `${padTwo(hours % 12 || 12)}:${padTwo(date.getMinutes())} ${hours < 12 ? 'AM' : 'PM'}`;
};

/** Lists: ISO date-time → "9/7/2026 07:14 AM" (day/month/year). */
export const formatDateTime = (value) => {
  const date = toDate(value);
  return date ? `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()} ${formatTime(date)}` : '';
};

/**
 * Details: date-only value ("2020-08-21") → "08/21/2020" (month/day/year). Read as text, not as a Date,
 * so the time zone can't move it to the day before.
 */
export const formatDateMonthFirst = (value) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value ?? '');
  if (!match) return '';
  const [, year, month, day] = match;
  return `${month}/${day}/${year}`;
};

/** Details: ISO date-time → "01/09/2020 05:00 PM" (month/day/year). */
export const formatDateTimeMonthFirst = (value) => {
  const date = toDate(value);
  return date ? `${padTwo(date.getMonth() + 1)}/${padTwo(date.getDate())}/${date.getFullYear()} ${formatTime(date)}` : '';
};
