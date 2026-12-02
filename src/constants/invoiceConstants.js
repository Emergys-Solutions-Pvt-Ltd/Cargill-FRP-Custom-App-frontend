// Invoice constants shared by the invoice list and the invoice details page (all modules: rso, fp, lfp).

// ─── Modules (list page title and columns) ───────────────────────────────────────

// What the invoice list shows for each module (keyed by app id, see APPS in utils/appHelper.js).
// `columns` are keys of INVOICE_COLUMNS (components/invoices/invoiceColumns.jsx), in display order.
export const INVOICE_MODULES = {
  rso: {
    titleKey: 'rsoRequestsTitle',
    columns: ['invoiceId', 'emailReceptionDate', 'status', 'firstInvoiceNumber', 'secondInvoiceNumber', 'countryStation', 'vendorName', 'cuit'],
  },
  fp: {
    titleKey: 'fpRequestsTitle',
    columns: ['invoiceId', 'receptionDate', 'emailReceptionDate', 'firstInvoiceNumber', 'secondInvoiceNumber', 'countryStation', 'vendorName', 'cuit', 'status'],
  },
  lfp: {
    titleKey: 'lfpRequestsTitle',
    columns: ['invoiceId', 'emailReceptionDate', 'status', 'firstInvoiceNumber', 'secondInvoiceNumber', 'countryBusiness', 'vendorName', 'taxId'],
  },
};

// ─── List filters ────────────────────────────────────────────────────────────────

// Filters of the invoice list (Rosario GO, Freight Processing, LATAM).
// The status options come from the API (fetchFilterOptions); an empty list means "All" (no filter).

/** Starting filter values, sent as they are in the get-invoices request. */
export const DEFAULT_INVOICE_FILTERS = { status: [] };

// ─── Status pill colors ──────────────────────────────────────────────────────────

// Invoice status (exactly as the API sends it) → StatusBadge color. Statuses not listed here show as grey (neutral).
export const INVOICE_STATUS_COLORS = {
  // From the Figma status pills
  Pending: 'warning',
  Validated: 'warning',
  Included: 'included',
  'CS ERP Approved': 'info',
  // TODO: temporary colors for the statuses in the current test data; revisit when connected to the real data
  Settled: 'success',
  'In Progress': 'neutral',
  Received: 'included',
};

// ─── Details tab fields ──────────────────────────────────────────────────────────

// Fields of the invoice Details tab, in screen order. `key` is the field in the get-invoice-details response,
// `labelKey` the locale key, `type` how the value is shown (see formatFieldValue in utils/fieldUtils.js),
// and `modules` the invoice modules (rso, fp, lfp) that show the field. Add a module, or a new field, as needed.
// A field whose position differs between modules is listed once per position (e.g. invoiceNoOfLines).
export const INVOICE_DETAIL_FIELDS = [
  { key: 'invoiceId', labelKey: 'invoiceId', type: 'text', modules: ['rso', 'fp'] },
  { key: 'firstInvoiceNumber', labelKey: 'firstInvoiceNumber', type: 'text', modules: ['rso', 'fp'] },
  { key: 'secondInvoiceNumber', labelKey: 'secondInvoiceNumber', type: 'text', modules: ['rso', 'fp'] },
  { key: 'cuit', labelKey: 'cuit', type: 'text', modules: ['rso', 'fp'] },
  { key: 'vendorLegalName', labelKey: 'vendorLegalName', type: 'text', modules: ['rso', 'fp'] },
  { key: 'invoiceDate', labelKey: 'invoiceDate', type: 'date', modules: ['rso', 'fp'] },
  { key: 'expiryDays', labelKey: 'expiryDays', type: 'text', modules: ['fp'] },
  { key: 'invoiceExpiryDate', labelKey: 'invoiceExpiryDate', type: 'dateTime', modules: ['rso', 'fp'] },
  { key: 'supportTeam', labelKey: 'supportTeam', type: 'boolean', modules: ['fp'] },
  { key: 'preSettlementNumber', labelKey: 'preSettlementNumber', type: 'number', modules: ['fp'] },
  { key: 'creditNote', labelKey: 'creditNote', type: 'boolean', modules: ['rso', 'fp'] },
  { key: 'invoiceNoOfLines', labelKey: 'invoiceNoOfLines', type: 'number', modules: ['rso'] },
  { key: 'invoiceSubtotal', labelKey: 'invoiceSubtotal', type: 'number', modules: ['rso', 'fp'] },
  { key: 'invoiceSubtotalWithTax', labelKey: 'invoiceSubtotalWithTax', type: 'number', modules: ['rso', 'fp'] },
  { key: 'code', labelKey: 'code', type: 'number', modules: ['fp'] },
  { key: 'invoiceNoOfLines', labelKey: 'invoiceNoOfLines', type: 'number', modules: ['fp'] },
  { key: 'countryStation', labelKey: 'countryStation', type: 'text', modules: ['rso', 'fp'] },
  { key: 'stage', labelKey: 'stage', type: 'text', modules: ['rso', 'fp'] },
  { key: 'status', labelKey: 'status', type: 'text', modules: ['rso', 'fp'] },
  { key: 'highPriority', labelKey: 'highPriority', type: 'boolean', modules: ['rso', 'fp'] },
  { key: 'totalPrice', labelKey: 'totalPrice', type: 'number', modules: ['rso', 'fp'] },
  { key: 'receptionObservation', labelKey: 'receptionObservation', type: 'text', modules: ['rso', 'fp'] },
  { key: 'inclusionDate', labelKey: 'inclusionDate', type: 'dateTime', modules: ['fp'] },
  { key: 'csErpApprovalDate', labelKey: 'csErpApprovalDate', type: 'dateTime', modules: ['fp'] },
  { key: 'validateDate', labelKey: 'validateDate', type: 'dateTime', modules: ['fp'] },
  { key: 'analysedDate', labelKey: 'analysedDate', type: 'dateTime', modules: ['rso'] },
  { key: 'settlementNumber', labelKey: 'settlementNumber', type: 'number', modules: ['rso'] },
  { key: 'settlementDate', labelKey: 'settlementDate', type: 'dateTime', modules: ['rso'] },
  { key: 'vipDate', labelKey: 'vipDate', type: 'dateTime', modules: ['rso'] },
  { key: 'changeOwner', labelKey: 'changeOwner', type: 'text', modules: ['rso', 'fp'] },
  { key: 'fce', labelKey: 'fce', type: 'boolean', modules: ['fp'] },
  { key: 'commercial', labelKey: 'commercial', type: 'boolean', modules: ['rso'] },
];

// ─── CCPPs tab columns ───────────────────────────────────────────────────────────

// Columns of the invoice CCPPs tab, in Figma order. `key` is the field in the get-ccpp response, `labelKey` the
// locale key, and `modules` the invoice modules (rso, fp, lfp) that show the column. Add a module, or a new column, as needed.
export const INVOICE_CCPP_COLUMNS = [
  { key: 'cuit', labelKey: 'cuit', modules: ['rso'] },
  { key: 'ccpp', labelKey: 'ccpp', modules: ['rso'] },
  { key: 'countryStation', labelKey: 'countryStation', modules: ['rso'] },
  { key: 'tpDoc', labelKey: 'tpDoc', modules: ['rso'] },
  { key: 'nroDoc', labelKey: 'nroDoc', modules: ['rso'] },
  { key: 'dtDeparture', labelKey: 'dtDeparture', modules: ['rso'] },
  { key: 'dtRecep', labelKey: 'dtRecep', modules: ['rso'] },
  { key: 'origin', labelKey: 'noOrigin', modules: ['rso'] },
  { key: 'destination', labelKey: 'noDestination', modules: ['rso'] },
  { key: 'product', labelKey: 'noProd', modules: ['rso'] },
  { key: 'carrier', labelKey: 'noCarrier', modules: ['rso'] },
  { key: 'truckLicensePlate', labelKey: 'truckLicensePlate', modules: ['rso'] },
  { key: 'trailerLicensePlate', labelKey: 'trailerLicensePlate', modules: ['rso'] },
  { key: 'kmSoe', labelKey: 'kmSoe', modules: ['rso'] },
  { key: 'tnSoe', labelKey: 'tnSoe', modules: ['rso'] },
  { key: 'unitPriceSoe', labelKey: 'unitPriceSoe', modules: ['rso'] },
  { key: 'kmFc', labelKey: 'kmFc', modules: ['rso'] },
  { key: 'tnFc', labelKey: 'tnFc', modules: ['rso'] },
  { key: 'unitPriceFc', labelKey: 'unitPriceFc', modules: ['rso'] },
  { key: 'observation', labelKey: 'observation', modules: ['rso'] },
  { key: 'cbsObservation', labelKey: 'cbsObservation', modules: ['rso'] },
  { key: 'cbsObsQuestion', labelKey: 'cbsObsQuestion', modules: ['rso'] },
  { key: 'transfer', labelKey: 'transfer', modules: ['rso'] },
  { key: 'subtotalLine', labelKey: 'subtotalLine', modules: ['rso'] },
  { key: 'kmDifference', labelKey: 'kmDifference', modules: ['rso'] },
  { key: 'tnDifference', labelKey: 'tnDifference', modules: ['rso'] },
  { key: 'priceDifference', labelKey: 'priceDifference', modules: ['rso'] },
  { key: 'cbsQuestionAnswers', labelKey: 'cbsQuestionAnswers', modules: ['rso'] },
  { key: 'adminObservation', labelKey: 'adminObservation', modules: ['rso'] },
  { key: 'commercialObservation', labelKey: 'commercialObservation', modules: ['rso'] },
];
