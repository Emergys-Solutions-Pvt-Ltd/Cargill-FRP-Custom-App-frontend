const padTwo = (number) => String(number).padStart(2, '0');

/**
 * ISO date-time from the API → "9/7/2026 07:14 AM" (day/month/year, 12-hour clock, the user's time zone).
 * Returns '' for an empty or invalid value, so tables can show "-".
 */
export const formatDateTime = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  const hours = date.getHours();
  const hour12 = hours % 12 || 12;
  const period = hours < 12 ? 'AM' : 'PM';
  return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()} ${padTwo(hour12)}:${padTwo(date.getMinutes())} ${period}`;
};
