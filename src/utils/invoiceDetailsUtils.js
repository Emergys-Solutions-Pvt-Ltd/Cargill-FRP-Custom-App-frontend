// Helpers of the invoice details page (Details and CCPPs tabs, Received Email popup).
// Date formatters live in dateUtils.js, because the invoice list uses them too.
import { formatDateMonthFirst, formatDateTimeMonthFirst } from './dateUtils';

/** What an empty value shows as on the invoice Details tab (Figma). */
export const EMPTY_FIELD_VALUE = '--';

/**
 * Display text for one invoice Details field by its type: 'text' | 'number' | 'date' | 'dateTime' | 'boolean'.
 * Empty values (null, undefined, '') show as "--". `booleanLabels` are the translated { yes, no }.
 */
export const formatFieldValue = (value, type, booleanLabels) => {
  if (value === null || value === undefined || value === '') return EMPTY_FIELD_VALUE;
  if (type === 'date') return formatDateMonthFirst(value) || EMPTY_FIELD_VALUE;
  if (type === 'dateTime') return formatDateTimeMonthFirst(value) || EMPTY_FIELD_VALUE;
  if (type === 'boolean') return value ? booleanLabels.yes : booleanLabels.no;
  return String(value);
};

/**
 * Splits an email sender into name and address: "Facturación <facturacion@x.com>" → { name: 'Facturación',
 * address: 'facturacion@x.com' }. A bare address has no name: "a@x.com" → { name: '', address: 'a@x.com' }.
 */
export const parseEmailSender = (sender = '') => {
  const match = /^(.*)<([^>]+)>\s*$/.exec(sender);
  if (!match) return { name: '', address: sender.trim() };
  return { name: match[1].trim().replace(/^"|"$/g, ''), address: match[2].trim() };
};
