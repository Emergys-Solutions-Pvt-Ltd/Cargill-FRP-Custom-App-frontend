// Filters of the invoice list (Rosario GO, Freight Processing, LATAM).
// The status options come from the API (fetchFilterOptions); an empty list means "All" (no filter).

/** Starting filter values, sent as they are in the get-invoices request. */
export const DEFAULT_INVOICE_FILTERS = { status: [] };
