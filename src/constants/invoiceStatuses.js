// Invoice status (exactly as the API sends it) → StatusBadge color, from the Figma status pills.
// Statuses not listed here (e.g. "Settled") show as a grey (neutral) pill.
export const INVOICE_STATUS_COLORS = {
  Pending: 'warning',
  Validated: 'warning',
  Included: 'included',
  'CS ERP Approved': 'info',
};
