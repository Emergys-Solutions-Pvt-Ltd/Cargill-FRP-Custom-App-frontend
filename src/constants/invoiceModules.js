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
