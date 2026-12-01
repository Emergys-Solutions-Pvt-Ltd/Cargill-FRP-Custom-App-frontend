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
