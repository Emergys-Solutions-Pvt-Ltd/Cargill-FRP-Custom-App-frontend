// Filters of the invoice list (Rosario GO, Freight Processing, LATAM).
// The status options are defined here for now; they may later come from the backend.

/** Starting filter values; `null` means "All" (no filter). */
export const DEFAULT_INVOICE_FILTERS = { status: null };

export const INVOICE_STATUS_OPTIONS = [
  { labelKey: 'statusOpen', value: 'Open' },
  { labelKey: 'statusPending', value: 'Pending' },
  { labelKey: 'statusCompleted', value: 'Completed' },
];
